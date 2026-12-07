import { exactKeys } from "./carcaca-narrative-memory.mjs";
import { validText } from "./carcaca-narrative-continuity.mjs";
import { deriveChronicle,chronicleKinds,chronicleReviews,chronicleRelations } from "./carcaca-narrative-chronicle.mjs";

function buildCriticalNotebook(book,catalog,questions){
 const d=deriveChronicle(book,catalog);
 if(!Array.isArray(questions)||questions.length<1||questions.length>16)throw Error("Selecione de 1 a 16 questões");
 const qs=questions.map((q,i)=>{
  if(!exactKeys(q,["titulo","pergunta","registros","lacunas","nota"])||!validText(q.titulo,100,true)||!validText(q.pergunta,500,true)||!validText(q.nota,1000)||!Array.isArray(q.registros)||q.registros.length<1||q.registros.length>12||!Array.isArray(q.lacunas)||q.lacunas.length>12||q.lacunas.some(x=>!validText(x,300,true)))throw Error("Questão inválida");
  const seen=new Set();
  const entries=q.registros.map(a=>{
   if(!exactKeys(a,["id","posicao","interesses","dependencia","limites"])||seen.has(a.id)||["posicao","interesses","dependencia","limites"].some(k=>!validText(a[k],500)))throw Error("Anotação inválida ou registro duplicado");
   const r=d.registros.find(x=>x.id===a.id);if(!r)throw Error("Registro desconhecido");seen.add(a.id);
   const s=d.sessoes.find(x=>x.id===r.sessao_id);
   return {registro:{...r},sessao:{id:s.id,titulo:s.titulo,natureza:s.natureza,data_ficcional:s.data_ficcional,trilhas:[...s.trilhas]},analise_declarada:{posicao:a.posicao,interesses:a.interesses,dependencia:a.dependencia,limites:a.limites}};
  });
  const internal=d.relacoes.filter(r=>seen.has(r.origem)&&seen.has(r.destino)),external=d.relacoes.filter(r=>seen.has(r.origem)!==seen.has(r.destino));
  const pairs=[];
  for(let j=0;j<entries.length;j++)for(let k=j+1;k<entries.length;k++){
   const a=entries[j].registro,b=entries[k].registro,rels=internal.filter(r=>(r.origem===a.id&&r.destino===b.id)||(r.origem===b.id&&r.destino===a.id));
   pairs.push({a:a.id,b:b.id,mesma_atribuicao_textual:a.fonte.trim().toLowerCase()===b.fonte.trim().toLowerCase(),naturezas_distintas:entries[j].sessao.natureza!==entries[k].sessao.natureza,relacoes:rels.map(r=>r.id),contradicao_declarada:rels.some(r=>r.relacao==="contradiz"),apoio_declarado:rels.some(r=>r.relacao==="apoia"),comparacao_sem_relacao:rels.length===0});
  }
  const classes=Object.fromEntries(Object.keys(chronicleKinds).map(k=>[k,entries.filter(e=>e.registro.classe===k).length]));
  const states=Object.fromEntries(["pendente",...Object.keys(chronicleReviews)].map(k=>[k,entries.filter(e=>e.registro.estado===k).length]));
  const prompts=[];
  if(entries.length===1)prompts.push("Que outra fonte poderia oferecer uma versão independente?");
  if(!classes.observacao)prompts.push("Nenhuma observação declarada neste recorte: que vestígios ou observações poderiam ser procurados?");
  if(entries.some(e=>!e.analise_declarada.dependencia.trim()))prompts.push("Quais relatos derivam de uma fonte comum? Independência ainda não estabelecida.");
  if(entries.some(e=>!e.analise_declarada.posicao.trim()||!e.analise_declarada.interesses.trim()))prompts.push("Que posições sociais e interesses precisam ser investigados, sem presumir intenções?");
  if(pairs.some(p=>p.contradicao_declarada))prompts.push("Que evidência permitiria distinguir as versões marcadas como contraditórias?");
  if(pairs.some(p=>p.comparacao_sem_relacao))prompts.push("Há pares sem relação registrada; isso não significa concordância nem divergência.");
  if(new Set(entries.map(e=>e.sessao.natureza)).size>1)prompts.push("O recorte mistura exercícios e mesa declarada; não tratar exercício como evidência da campanha.");
  if(states.reservada||states.rejeitada||states.pendente)prompts.push("Há registros não aceitos na crônica candidata; consultar as decisões antes de compartilhar.");
  return {id:"questao-"+(i+1),titulo:q.titulo,pergunta:q.pergunta,nota:q.nota,registros:entries,relacoes_internas:internal,relacoes_externas_quantidade:external.length,pares:pairs,lacunas_declaradas:[...q.lacunas],perguntas_de_investigacao:prompts,indicadores:{registros:entries.length,classes,estados:states,pares:pairs.length,pares_com_contradicao:pairs.filter(p=>p.contradicao_declarada).length,pares_sem_relacao:pairs.filter(p=>p.comparacao_sem_relacao).length},veredito:null};
 });
 return {formato:"carcaca-caderno-critico-cvii",versao:"0.7.0",canon:false,aplicado_ao_ledger:false,uso:"interno_do_mestre",nota:"Recorte explícito do arquivo CVI; inclui estados editoriais selecionados, inclusive rejeitados. Anotações são hipóteses do mestre, não perfil factual da fonte. Contagens não medem verdade, credibilidade ou independência.",questoes:qs};
}
function criticalMarkdown(c){
 const lines=["# Caderno crítico da Carcaça","","USO INTERNO DO MESTRE · NÃO CANÔNICO",c.nota];
 for(const q of c.questoes){
  lines.push("","## "+q.titulo,q.pergunta,"Nota: "+(q.nota||"—"),"");
  for(const e of q.registros){const r=e.registro,a=e.analise_declarada;lines.push("### "+r.id+" · "+chronicleKinds[r.classe],"Fonte: "+r.fonte,"Sessão: "+e.sessao.titulo+" | "+e.sessao.natureza+" | "+(e.sessao.data_ficcional||"sem data"),"Estado editorial: "+r.estado+" | "+(r.revisao?.justificativa||"pendente"),r.texto,"Contexto: "+(r.contexto||"—"),"Posição social (anotação): "+(a.posicao||"não investigada"),"Interesses (anotação): "+(a.interesses||"não investigados"),"Dependência entre fontes (anotação): "+(a.dependencia||"não estabelecida"),"Limites (anotação): "+(a.limites||"não registrados"),"");}
  lines.push("### Comparações",...q.pares.map(p=>"- "+p.a+" × "+p.b+": "+(p.comparacao_sem_relacao?"sem relação registrada":p.relacoes.join(", "))+(p.mesma_atribuicao_textual?" | mesma atribuição textual, não prova identidade":"")+(p.naturezas_distintas?" | naturezas distintas":"")),"","### Relações declaradas",...q.relacoes_internas.map(r=>"- "+r.origem+" → "+r.destino+" | "+chronicleRelations[r.relacao]+": "+r.justificativa),"Relações externas ao recorte: "+q.relacoes_externas_quantidade,"","### Lacunas indicadas pelo mestre",...q.lacunas_declaradas.map(x=>"- "+x),"","### Perguntas de investigação",...q.perguntas_de_investigacao.map(x=>"- "+x),"","Sem veredito automático.");
 }
 return lines.join("\n")+"\n";
}

export {buildCriticalNotebook,criticalMarkdown};
