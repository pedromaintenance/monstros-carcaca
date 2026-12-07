import { exactKeys } from "./carcaca-narrative-memory.mjs";
import { validText } from "./carcaca-narrative-continuity.mjs";
import { deriveInvestigationDiary } from "./carcaca-narrative-diary.mjs";

const transmissionDecisions={candidata:"Encaminhar para avaliação autoral",reservada:"Reservar para investigação",rejeitada:"Não encaminhar"};
const transmissionKinds={achado:"Achado declarado",hipotese:"Avaliação de hipótese",contradicao:"Contradição remanescente",questao:"Questão emergente"};
const transmissionCopy=x=>JSON.parse(JSON.stringify(x));
function newTransmission(journal,catalog){
 return deriveTransmission({formato:"carcaca-transmissao-cx",versao:"1.0.0",canon:false,aplicado_ao_ledger:false,diario:deriveInvestigationDiary(journal,catalog).arquivo,revisoes:[]},catalog).arquivo;
}
function deriveTransmission(archive,catalog){
 if(!exactKeys(archive,["formato","versao","canon","aplicado_ao_ledger","diario","revisoes"])||archive.formato!=="carcaca-transmissao-cx"||archive.versao!=="1.0.0"||archive.canon!==false||archive.aplicado_ao_ledger!==false||!Array.isArray(archive.revisoes)||archive.revisoes.length>256)throw Error("Arquivo CX inválido");
 const d=deriveInvestigationDiary(archive.diario,catalog),items=[];
 for(const r of d.roteiros){
  for(const [tipo,entries] of [["achado",r.achados],["hipotese",r.hipoteses],["contradicao",r.contradicoes],["questao",r.questoes]]){
   for(const e of entries){
    const attempt=tipo==="achado"?r.tentativas.find(t=>t.id===e.tentativa_id):null;
    items.push({id:e.id,tipo,roteiro_id:r.roteiro.id,questao_id:r.roteiro.questao_id,titulo:r.roteiro.titulo,pergunta:r.roteiro.pergunta_historica,lacuna:r.roteiro.alvo.texto,natureza:d.arquivo.natureza,evento:transmissionCopy(e),tentativa:attempt?transmissionCopy(attempt):null,estado:"pendente",revisao:null});
   }
  }
 }
 items.sort((a,b)=>a.evento.ordem-b.evento.ordem);
 const revisoes=[];
 for(const [i,e] of archive.revisoes.entries()){
  const item=items.find(x=>x.id===e?.item_id);
  if(!exactKeys(e,["ordem","item_id","decisao","justificativa","ressalva"])||e.ordem!==i+1||!item||item.estado!=="pendente"||!Object.hasOwn(transmissionDecisions,e.decisao)||!validText(e.justificativa,1000,true)||!validText(e.ressalva,1000)||e.decisao==="candidata"&&!e.ressalva.trim())throw Error("Revisão inválida; candidata exige ressalva explícita");
  item.estado=e.decisao;item.revisao={...e};revisoes.push({...e});
 }
 const arquivo={...archive,diario:d.arquivo,revisoes};
 if(JSON.stringify(arquivo).length>3000000)throw Error("Arquivo CX excede três milhões de caracteres");
 return {arquivo,itens:items,roteiros:d.roteiros,totais:{itens:items.length,...Object.fromEntries(Object.keys(transmissionKinds).map(k=>[k,items.filter(x=>x.tipo===k).length])),...Object.fromEntries(["pendente",...Object.keys(transmissionDecisions)].map(k=>[k,items.filter(x=>x.estado===k).length]))}};
}
function reviewTransmission(archive,catalog,itemId,decisao,justificativa,ressalva){
 const b=deriveTransmission(archive,catalog).arquivo;
 return deriveTransmission({...b,revisoes:[...b.revisoes,{ordem:b.revisoes.length+1,item_id:itemId,decisao,justificativa,ressalva}]},catalog).arquivo;
}
function parseTransmission(raw,catalog){
 if(typeof raw!=="string"||raw.length>3000000)throw Error("Arquivo excede limite CX");
 return deriveTransmission(JSON.parse(raw),catalog).arquivo;
}
function exportTransmission(archive,catalog){
 const d=deriveTransmission(archive,catalog),accepted=d.itens.filter(x=>x.estado==="candidata"),ids=new Set(accepted.map(x=>x.id));
 const copyItem=x=>{
  const e=transmissionCopy(x.evento),refs=e.achados||[];
  if(Object.hasOwn(e,"achados"))e.achados=refs.filter(id=>ids.has(id));
  return {...x,evento:e,referencias_nao_encaminhadas:refs.filter(id=>!ids.has(id)).length,confirmacao_factual:false,classe_cvi_sugerida:x.tipo==="achado"&&["observacao","testemunho","rumor"].includes(e.classe)?e.classe:null};
 };
 const items=accepted.map(copyItem);
 const context=d.roteiros.filter(r=>accepted.some(x=>x.roteiro_id===r.roteiro.id)).map(r=>{
  const e=r.encerramento;
  return {roteiro_id:r.roteiro.id,titulo:r.roteiro.titulo,pergunta:r.roteiro.pergunta_historica,lacuna:r.roteiro.alvo.texto,trilhas_tematicas:r.roteiro.contextos_tematicos.map(x=>x.trilha_id),encerramento_declarado:e?{resultado:e.resultado,criterio:e.criterio,justificativa:e.justificativa,lacunas:e.lacunas,achados:e.achados.filter(id=>ids.has(id)),referencias_nao_encaminhadas:e.achados.filter(id=>!ids.has(id)).length}:null,contradicoes_nao_encaminhadas:r.contradicoes.filter(x=>!ids.has(x.id)).length,questoes_nao_encaminhadas:r.questoes.filter(x=>!ids.has(x.id)).length};
 });
 return {formato:"carcaca-contribuicoes-candidatas-cx",versao:"1.0.0",canon:false,aplicado_ao_ledger:false,uso:"avaliacao_autoral_interna",diario_titulo:d.arquivo.diario.titulo,natureza:d.arquivo.diario.natureza,nota:"Revisão editorial não comprova verdade. A natureza do diário não muda; exercícios não são fatos de campanha. IDs locais ao diário congelado. Documento e vestígio conservam a classe original; classificação CVI exige decisão humana. Este pacote não é importável como CVI. Textos livres e contexto de encerramento podem mencionar material não encaminhado: revisar antes de compartilhar.",contextos:context,contribuicoes:items.filter(x=>x.tipo==="achado"),avaliacoes:items.filter(x=>x.tipo==="hipotese"),contradicoes:items.filter(x=>x.tipo==="contradicao"),questoes:items.filter(x=>x.tipo==="questao"),excluidos:{pendentes:d.totais.pendente,reservados:d.totais.reservada,rejeitados:d.totais.rejeitada}};
}
function transmissionMarkdown(p){
 const lines=["# Contribuições candidatas — "+p.diario_titulo,"","AVALIAÇÃO AUTORAL INTERNA · NÃO CANÔNICA","Natureza: "+p.natureza,p.nota];
 for(const c of p.contextos){
  lines.push("","## "+c.roteiro_id+" — "+c.titulo,"Questão: "+c.pergunta,"Lacuna: "+c.lacuna,"Trilhas temáticas: "+(c.trilhas_tematicas.join(", ")||"nenhuma"));
  const e=c.encerramento_declarado;
  if(e)lines.push("Encerramento declarado: "+e.resultado,"Critério: "+e.criterio,"Justificativa: "+e.justificativa,"Lacunas remanescentes: "+(e.lacunas||"não declaradas"),"Achados citados: "+(e.achados.join(", ")||"nenhum encaminhado")+" | Referências não encaminhadas: "+e.referencias_nao_encaminhadas);
  else lines.push("Investigação em aberto no snapshot.");
  lines.push("Contradições não encaminhadas: "+c.contradicoes_nao_encaminhadas+" | Questões não encaminhadas: "+c.questoes_nao_encaminhadas);
  for(const [label,list] of [["Achados candidatos",p.contribuicoes],["Avaliações de hipóteses",p.avaliacoes],["Contradições",p.contradicoes],["Questões para futuras investigações",p.questoes]]){
   lines.push("","### "+label);
   for(const x of list.filter(x=>x.roteiro_id===c.roteiro_id)){
    const e=x.evento;lines.push("","#### "+x.id+" · "+transmissionKinds[x.tipo]);
    if(x.tipo==="achado")lines.push("Classe original: "+e.classe,"Fonte atribuída: "+e.fonte,e.conteudo,"Limites: "+e.limites,"Tentativa "+x.tentativa.id+": "+x.tentativa.abordagem+" | "+x.tentativa.situacao+" | "+x.tentativa.fonte+" | "+x.tentativa.acao+" | Limites: "+x.tentativa.limites,"Classe CVI sugerida: "+(x.classe_cvi_sugerida||"a avaliar pelo mestre"));
    else if(x.tipo==="hipotese")lines.push(e.enunciado,"Avaliação declarada: "+e.avaliacao,"Justificativa original: "+e.justificativa);
    else lines.push(e.texto);
    if(x.tipo!=="achado")lines.push("Achados encaminhados citados: "+(e.achados.join(", ")||"nenhum"),"Referências não encaminhadas: "+x.referencias_nao_encaminhadas);
    lines.push("Revisão: "+x.revisao.justificativa,"Ressalva: "+x.revisao.ressalva);
   }
  }
 }
 lines.push("","Excluídos: "+JSON.stringify(p.excluidos),"Nenhuma incorporação automática ao CVI, ledger ou cânone.");
 return lines.join("\n")+"\n";
}

export {transmissionDecisions,transmissionKinds,newTransmission,deriveTransmission,reviewTransmission,parseTransmission,exportTransmission,transmissionMarkdown};
