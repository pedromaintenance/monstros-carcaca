import { exactKeys } from "./carcaca-narrative-memory.mjs";
import { validText } from "./carcaca-narrative-continuity.mjs";

const chronicleKinds={observacao:"Observação declarada",testemunho:"Testemunho atribuído",rumor:"Rumor em circulação",interpretacao:"Interpretação",hipotese:"Hipótese"};
const chronicleReviews={candidata:"Incluir na crônica candidata",reservada:"Reservar para investigação",rejeitada:"Não incluir"};
const chronicleRelations={apoia:"Apoia segundo o registrador",contradiz:"Contradiz segundo o registrador",contextualiza:"Contextualiza"};
function newChronicle(){return {formato:"carcaca-cronica-cvi",versao:"0.6.0",canon:false,aplicado_ao_ledger:false,eventos:[]};}
function deriveChronicle(book,catalog){
 if(!exactKeys(book,["formato","versao","canon","aplicado_ao_ledger","eventos"])||book.formato!=="carcaca-cronica-cvi"||book.versao!=="0.6.0"||book.canon!==false||book.aplicado_ao_ledger!==false||!Array.isArray(book.eventos)||book.eventos.length>448)throw Error("Arquivo inválido");
 const sessoes=[],registros=[],relacoes=[],eventos=[],trailIds=new Set(catalog.comunidades.flatMap(c=>c.trilhas.map(t=>t.id)));
 for(const [i,e] of book.eventos.entries()){
  const n=i+1;if(!e||e.ordem!==n)throw Error("Ordem inválida");
  if(e.tipo==="sessao"){
   if(!exactKeys(e,["ordem","tipo","id","titulo","data_ficcional","nota","trilhas","natureza"])||e.id!=="cronica-sessao-"+n||!validText(e.titulo,80,true)||!validText(e.data_ficcional,80)||!validText(e.nota,1000)||!["mesa_declarada","exercicio"].includes(e.natureza)||!Array.isArray(e.trilhas)||e.trilhas.length>8||new Set(e.trilhas).size!==e.trilhas.length||e.trilhas.some(x=>!trailIds.has(x))||sessoes.length>=32)throw Error("Sessão inválida");
   sessoes.push({...e,trilhas:[...e.trilhas]});eventos.push({...e,trilhas:[...e.trilhas]});
  }else if(e.tipo==="registro"){
   if(!exactKeys(e,["ordem","tipo","id","sessao_id","classe","fonte","texto","contexto"])||e.id!=="registro-"+n||!sessoes.some(s=>s.id===e.sessao_id)||!Object.hasOwn(chronicleKinds,e.classe)||!validText(e.fonte,160,true)||!validText(e.texto,1500,true)||!validText(e.contexto,500)||registros.length>=128)throw Error("Registro inválido");
   eventos.push({...e});registros.push({...e,estado:"pendente",revisao:null,canon:false});
  }else if(e.tipo==="relacao"){
   if(!exactKeys(e,["ordem","tipo","id","origem","destino","relacao","justificativa"])||e.id!=="relacao-"+n||e.origem===e.destino||!registros.some(r=>r.id===e.origem)||!registros.some(r=>r.id===e.destino)||!Object.hasOwn(chronicleRelations,e.relacao)||!validText(e.justificativa,500,true)||relacoes.length>=160||relacoes.some(r=>r.relacao===e.relacao&&((r.origem===e.origem&&r.destino===e.destino)||(e.relacao==="contradiz"&&r.origem===e.destino&&r.destino===e.origem))))throw Error("Relação inválida ou repetida");
   eventos.push({...e});relacoes.push({...e,confirmacao_factual:false});
  }else if(e.tipo==="revisao"){
   if(!exactKeys(e,["ordem","tipo","registro_id","decisao","justificativa"])||!Object.hasOwn(chronicleReviews,e.decisao)||!validText(e.justificativa,500,true))throw Error("Revisão inválida");
   const r=registros.find(r=>r.id===e.registro_id);if(!r||r.estado!=="pendente")throw Error("Registro ausente ou já revisado");
   r.estado=e.decisao;r.revisao={ordem:n,justificativa:e.justificativa};eventos.push({...e});
  }else throw Error("Evento desconhecido");
 }
 return {arquivo:{...newChronicle(),eventos},sessoes,registros,relacoes};
}
function appendChronicle(book,e,catalog){
 const b=deriveChronicle(book,catalog).arquivo;
 return deriveChronicle({...b,eventos:[...b.eventos,{...e,ordem:b.eventos.length+1}]},catalog).arquivo;
}
function chronicleSession(book,f,catalog){
 if(!exactKeys(f,["titulo","data_ficcional","nota","trilhas","natureza"]))throw Error("Campos inválidos");
 return appendChronicle(book,{...f,tipo:"sessao",id:"cronica-sessao-"+(book.eventos.length+1)},catalog);
}
function chronicleRecord(book,f,catalog){
 if(!exactKeys(f,["sessao_id","classe","fonte","texto","contexto"]))throw Error("Campos inválidos");
 return appendChronicle(book,{...f,tipo:"registro",id:"registro-"+(book.eventos.length+1)},catalog);
}
function chronicleRelation(book,f,catalog){
 if(!exactKeys(f,["origem","destino","relacao","justificativa"]))throw Error("Campos inválidos");
 return appendChronicle(book,{...f,tipo:"relacao",id:"relacao-"+(book.eventos.length+1)},catalog);
}
function chronicleReview(book,id,decisao,justificativa,catalog){return appendChronicle(book,{tipo:"revisao",registro_id:id,decisao,justificativa},catalog);}
function parseChronicle(raw,catalog){if(typeof raw!=="string"||raw.length>1000000)throw Error("Arquivo excede limite");return deriveChronicle(JSON.parse(raw),catalog).arquivo;}
function chronicleSummary(book,catalog,sessionId="todas"){
 const d=deriveChronicle(book,catalog);if(sessionId!=="todas"&&!d.sessoes.some(s=>s.id===sessionId))throw Error("Sessão desconhecida");
 const ss=d.sessoes.filter(s=>sessionId==="todas"||s.id===sessionId),ids=new Set(ss.map(s=>s.id)),rr=d.registros.filter(r=>ids.has(r.sessao_id)),ri=new Set(rr.map(r=>r.id));
 return {sessoes:ss,registros:rr,relacoes:d.relacoes.filter(r=>ri.has(r.origem)||ri.has(r.destino)),totais:{sessoes:ss.length,registros:rr.length,...Object.fromEntries(Object.keys(chronicleKinds).map(k=>[k,rr.filter(r=>r.classe===k).length])),...Object.fromEntries(["pendente",...Object.keys(chronicleReviews)].map(k=>[k,rr.filter(r=>r.estado===k).length]))}};
}
function exportChronicleCandidate(book,catalog,sessionId="todas"){
 const d=chronicleSummary(book,catalog,sessionId),accepted=d.registros.filter(r=>r.estado==="candidata"),ids=new Set(accepted.map(r=>r.id));
 return {formato:"carcaca-cronica-candidata-cvi",versao:"0.6.0",canon:false,aplicado_ao_ledger:false,escopo:sessionId,nota:"Aceite editorial não certifica verdade nem converte rumor em observação. Exercício e mesa declarada permanecem distintos. Relações são propostas, não confirmação.",sessoes:d.sessoes.filter(s=>accepted.some(r=>r.sessao_id===s.id)),registros:accepted,relacoes:d.relacoes.filter(r=>ids.has(r.origem)&&ids.has(r.destino)),relacoes_fora_do_recorte:d.relacoes.filter(r=>ids.has(r.origem)!==ids.has(r.destino)).length,excluidos:{pendentes:d.totais.pendente,reservados:d.totais.reservada,rejeitados:d.totais.rejeitada}};
}
function chronicleMarkdown(c){
 const out=["# Crônica candidata da Carcaça","","NÃO CANÔNICA · Não aplicada ao ledger.",c.nota,""];
 for(const s of c.sessoes){
  out.push("## "+s.titulo,"Natureza: "+s.natureza+" | Data ficcional: "+(s.data_ficcional||"não informada"),"Trilhas: "+(s.trilhas.join(", ")||"nenhuma"),"Nota: "+(s.nota||"—"),"");
  for(const r of c.registros.filter(r=>r.sessao_id===s.id))out.push("### "+r.id+" — "+chronicleKinds[r.classe],"Fonte declarada: "+r.fonte,r.texto,"Contexto: "+(r.contexto||"—"),"Revisão editorial: "+r.revisao.justificativa,"");
 }
 out.push("## Relações propostas",...c.relacoes.map(r=>"- "+r.origem+" → "+r.destino+" | "+chronicleRelations[r.relacao]+": "+r.justificativa),"","Relações com apenas uma ponta incluída: "+c.relacoes_fora_do_recorte,"Registros excluídos: "+JSON.stringify(c.excluidos));
 return out.join("\n")+"\n";
}

export {chronicleKinds,chronicleReviews,chronicleRelations,newChronicle,deriveChronicle,chronicleSession,chronicleRecord,chronicleRelation,chronicleReview,parseChronicle,chronicleSummary,exportChronicleCandidate,chronicleMarkdown};
