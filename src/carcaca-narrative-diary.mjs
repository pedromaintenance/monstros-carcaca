import { exactKeys } from "./carcaca-narrative-memory.mjs";
import { validText } from "./carcaca-narrative-continuity.mjs";
import { buildInvestigation } from "./carcaca-narrative-investigation.mjs";

const diaryAttempts={consultada:"Consulta realizada",parcial:"Consulta parcial",sem_acesso:"Sem acesso",recusa:"Recusa",suspensa:"Suspensa",sem_achado:"Nenhum achado declarado"};
const diaryEvidence={observacao:"Observação declarada",testemunho:"Testemunho atribuído",documento:"Documento descrito",vestigio:"Vestígio descrito",rumor:"Rumor atribuído"};
const diaryAssessments={fortalecida:"Fortalecida",enfraquecida:"Enfraquecida",indeterminada:"Indeterminada"};
const diaryClosures={resposta_sustentada:"Resposta sustentada",resposta_parcial:"Resposta parcial",inconclusiva:"Inconclusiva",suspensa:"Suspensa"};
const diaryCopy=x=>JSON.parse(JSON.stringify(x));
function newInvestigationDiary(book,catalog,questions,plans,natureza,titulo){
 return deriveInvestigationDiary({formato:"carcaca-diario-cix",versao:"0.9.0",canon:false,aplicado_ao_ledger:false,natureza,titulo,base:diaryCopy({book,questions,plans}),eventos:[]},catalog).arquivo;
}
function deriveInvestigationDiary(j,catalog){
 if(!exactKeys(j,["formato","versao","canon","aplicado_ao_ledger","natureza","titulo","base","eventos"])||j.formato!=="carcaca-diario-cix"||j.versao!=="0.9.0"||j.canon!==false||j.aplicado_ao_ledger!==false||!["mesa_declarada","exercicio"].includes(j.natureza)||!validText(j.titulo,100,true)||!exactKeys(j.base,["book","questions","plans"])||!Array.isArray(j.eventos)||j.eventos.length>256)throw Error("Diário inválido");
 const dossier=buildInvestigation(j.base.book,catalog,j.base.questions,j.base.plans),eventos=[];
 const roteiros=dossier.roteiros.map(r=>({roteiro:r,tentativas:[],achados:[],hipoteses:[],contradicoes:[],questoes:[],encerramento:null}));
 const text=(x,max=1000)=>validText(x,max,true);
 const refs=(x,r)=>Array.isArray(x)&&x.length<=16&&new Set(x).size===x.length&&x.every(id=>r.achados.some(a=>a.id===id));
 for(const [i,e] of j.eventos.entries()){
  const n=i+1,r=roteiros.find(x=>x.roteiro.id===e?.roteiro_id);
  if(!r||e.ordem!==n||e.id!=="diario-"+n||r.encerramento)throw Error("Evento inválido, roteiro ausente ou encerrado");
  const keys=["ordem","id","tipo","roteiro_id"];
  if(e.tipo==="tentativa"){
   if(!exactKeys(e,[...keys,"abordagem","fonte","acao","situacao","limites"])||!r.roteiro.abordagens.some(a=>a.tipo===e.abordagem)||!text(e.fonte,160)||!text(e.acao)||!Object.hasOwn(diaryAttempts,e.situacao)||!text(e.limites,500))throw Error("Tentativa inválida");
   r.tentativas.push({...e});
  }else if(e.tipo==="achado"){
   const t=r.tentativas.find(x=>x.id===e.tentativa_id);
   if(!exactKeys(e,[...keys,"tentativa_id","classe","fonte","conteudo","limites"])||!t||!["consultada","parcial"].includes(t.situacao)||!Object.hasOwn(diaryEvidence,e.classe)||!text(e.fonte,160)||!text(e.conteudo,1500)||!text(e.limites,500))throw Error("Achado exige tentativa consultada ou parcial do mesmo roteiro");
   r.achados.push({...e,verificacao_automatica:false,canon:false});
  }else if(e.tipo==="hipotese"){
   if(!exactKeys(e,[...keys,"enunciado","avaliacao","achados","justificativa"])||!text(e.enunciado,500)||!Object.hasOwn(diaryAssessments,e.avaliacao)||!refs(e.achados,r)||(e.avaliacao!=="indeterminada"&&!e.achados.length)||!text(e.justificativa))throw Error("Avaliação inválida; fortalecida/enfraquecida exige achado citado");
   r.hipoteses.push({...e,achados:[...e.achados],veredito_factual:false});
  }else if(e.tipo==="contradicao"||e.tipo==="questao"){
   if(!exactKeys(e,[...keys,"texto","achados"])||!text(e.texto)||!refs(e.achados,r))throw Error("Questão ou contradição inválida");
   (e.tipo==="contradicao"?r.contradicoes:r.questoes).push({...e,achados:[...e.achados]});
  }else if(e.tipo==="encerramento"){
   if(!exactKeys(e,[...keys,"resultado","criterio","justificativa","achados","lacunas"])||!Object.hasOwn(diaryClosures,e.resultado)||!text(e.criterio)||!text(e.justificativa)||!refs(e.achados,r)||(["resposta_sustentada","resposta_parcial"].includes(e.resultado)&&!e.achados.length)||!validText(e.lacunas,1000)||(["resposta_parcial","inconclusiva","suspensa"].includes(e.resultado)&&!e.lacunas.trim()))throw Error("Encerramento inválido: critério, razão, achados e lacunas conforme resultado");
   r.encerramento={...e,achados:[...e.achados],canon:false};
  }else throw Error("Tipo desconhecido");
  eventos.push(diaryCopy(e));
 }
 const arquivo={...j,base:diaryCopy(j.base),eventos};
 if(JSON.stringify(arquivo).length>2000000)throw Error("Arquivo excede 2 milhões de caracteres");
 return {arquivo,roteiros,totais:{roteiros:roteiros.length,encerrados:roteiros.filter(r=>r.encerramento).length,...Object.fromEntries(["tentativas","achados","hipoteses","contradicoes","questoes"].map(k=>[k,roteiros.reduce((n,r)=>n+r[k].length,0)]))}};
}
function appendInvestigationDiary(j,catalog,event){
 if(!event||Object.hasOwn(event,"id")||Object.hasOwn(event,"ordem"))throw Error("Identificadores gerados pelo diário");
 const b=deriveInvestigationDiary(j,catalog).arquivo,n=b.eventos.length+1;
 return deriveInvestigationDiary({...b,eventos:[...b.eventos,{...event,ordem:n,id:"diario-"+n}]},catalog).arquivo;
}
function parseInvestigationDiary(raw,catalog){
 if(typeof raw!=="string"||raw.length>2000000)throw Error("Arquivo excede limite");
 return deriveInvestigationDiary(JSON.parse(raw),catalog).arquivo;
}
function exportInvestigationDiary(j,catalog){
 const d=deriveInvestigationDiary(j,catalog);
 return {formato:"carcaca-relatorio-descobertas-cix",versao:"0.9.0",canon:false,aplicado_ao_ledger:false,uso:"interno_do_mestre",titulo:j.titulo,natureza:j.natureza,nota:"Achados, avaliações e encerramentos são declarações de mesa ou exercício. Não confirmam verdade automaticamente, não alteram a crônica CVI nem o cânone.",totais:d.totais,roteiros:d.roteiros};
}
function diaryMarkdown(report){
 const lines=["# "+report.titulo,"","USO INTERNO DO MESTRE · NÃO CANÔNICO","Natureza: "+report.natureza,report.nota];
 for(const r of report.roteiros){
  lines.push("","## "+r.roteiro.id+" — "+r.roteiro.titulo,"Questão: "+r.roteiro.pergunta_historica,"Lacuna: "+r.roteiro.alvo.texto,"Critério planejado: "+r.roteiro.criterio_especifico,"","### Tentativas",...r.tentativas.map(x=>"- "+x.id+" | "+x.abordagem+" | "+diaryAttempts[x.situacao]+" | "+x.fonte+": "+x.acao+" | Limites: "+x.limites),"","### Achados declarados",...r.achados.map(x=>"- "+x.id+" ("+x.tentativa_id+") | "+diaryEvidence[x.classe]+" | "+x.fonte+": "+x.conteudo+" | Limites: "+x.limites),"","### Hipóteses",...r.hipoteses.map(x=>"- "+x.enunciado+" | "+diaryAssessments[x.avaliacao]+" | "+x.justificativa+" | Achados: "+(x.achados.join(", ")||"nenhum")),"","### Contradições remanescentes",...r.contradicoes.map(x=>"- "+x.texto+" | Achados: "+(x.achados.join(", ")||"nenhum")),"","### Novas questões",...r.questoes.map(x=>"- "+x.texto+" | Achados: "+(x.achados.join(", ")||"nenhum")),"","### Encerramento");
  const e=r.encerramento;if(e)lines.push(diaryClosures[e.resultado],"Critério: "+e.criterio,"Justificativa: "+e.justificativa,"Achados citados: "+(e.achados.join(", ")||"nenhum"),"Lacunas: "+(e.lacunas||"não declaradas"));else lines.push("Em aberto.");
  lines.push("","Base anterior (não descoberta deste diário):",...r.roteiro.base_documental.map(x=>"- "+x.registro.id+" | "+x.registro.classe+" | "+x.registro.estado+" | "+x.sessao.natureza+" | "+x.registro.fonte+": "+x.registro.texto));
 }
 return lines.join("\n")+"\n";
}

export {diaryAttempts,diaryEvidence,diaryAssessments,diaryClosures,newInvestigationDiary,deriveInvestigationDiary,appendInvestigationDiary,parseInvestigationDiary,exportInvestigationDiary,diaryMarkdown};
