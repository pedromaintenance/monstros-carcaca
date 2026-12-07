import { exactKeys } from "./carcaca-narrative-memory.mjs";
import { validText } from "./carcaca-narrative-continuity.mjs";
import { deriveChronicle } from "./carcaca-narrative-chronicle.mjs";
import { buildCriticalNotebook } from "./carcaca-narrative-critical.mjs";
import { buildInvestigation,investigationOptions,investigationApproaches } from "./carcaca-narrative-investigation.mjs";

const editorialCopy=x=>JSON.parse(JSON.stringify(x));
function validateEditorialWorkspace(w,catalog){
 if(!exactKeys(w,["formato","versao","canon","aplicado_ao_ledger","cronica","questoes","roteiros","rascunho_critico","rascunho_investigacao"])||w.formato!=="carcaca-oficina-editorial-cxiii"||w.versao!=="1.0.0"||w.canon!==false||w.aplicado_ao_ledger!==false)throw Error("Arquivo editorial incompatível");
 const d=deriveChronicle(w.cronica,catalog);
 if(!Array.isArray(w.questoes)||w.questoes.length>16||!Array.isArray(w.roteiros)||w.roteiros.length>8)throw Error("Limites de questões ou roteiros excedidos");
 if(w.questoes.length)buildCriticalNotebook(d.arquivo,catalog,w.questoes);
 if(w.roteiros.length)buildInvestigation(d.arquivo,catalog,w.questoes,w.roteiros);
 const c=w.rascunho_critico,i=w.rascunho_investigacao;
 if(!exactKeys(c,["titulo","pergunta","nota","lacunas","registros"])||!validText(c.titulo,100)||!validText(c.pergunta,500)||!validText(c.nota,1000)||!validText(c.lacunas,3600)||!Array.isArray(c.registros)||c.registros.length>12||new Set(c.registros.map(a=>a?.id)).size!==c.registros.length||c.registros.some(a=>!exactKeys(a,["id","posicao","interesses","dependencia","limites"])||!d.registros.some(r=>r.id===a.id)||["posicao","interesses","dependencia","limites"].some(k=>!validText(a[k],500))))throw Error("Rascunho crítico inválido");
 if(!exactKeys(i,["alvo","gancho","interesses","riscos","criterio","caminhos"])||["gancho","interesses","riscos","criterio"].some(k=>!validText(i[k],1000))||!Array.isArray(i.caminhos)||i.caminhos.length!==4||new Set(i.caminhos.map(a=>a?.tipo)).size!==4||i.caminhos.some(a=>!exactKeys(a,["tipo","selected","alvo","obstaculo","alternativa"])||!Object.hasOwn(investigationApproaches,a.tipo)||typeof a.selected!=="boolean"||["alvo","obstaculo","alternativa"].some(k=>!validText(a[k],500))))throw Error("Rascunho investigativo inválido");
 if(i.alvo!==null){
  const a=i.alvo;
  if(!exactKeys(a,["questao_id","origem","indice","texto"])||!w.questoes.length||!investigationOptions(d.arquivo,catalog,w.questoes).some(q=>q.questao_id===a.questao_id&&q.alvos.some(x=>x.origem===a.origem&&x.indice===a.indice&&x.texto===a.texto)))throw Error("Alvo de rascunho não corresponde à base");
 }
 const result=editorialCopy({...w,cronica:d.arquivo});
 if(JSON.stringify(result).length>2000000)throw Error("Arquivo editorial excede dois milhões de caracteres");
 return result;
}
function createEditorialWorkspace(book,catalog,questions,plans,criticalDraft,investigationDraft){
 return validateEditorialWorkspace({formato:"carcaca-oficina-editorial-cxiii",versao:"1.0.0",canon:false,aplicado_ao_ledger:false,cronica:book,questoes:questions,roteiros:plans,rascunho_critico:criticalDraft,rascunho_investigacao:investigationDraft},catalog);
}
function parseEditorialWorkspace(raw,catalog){
 if(typeof raw!=="string"||raw.length>2000000)throw Error("Arquivo editorial grande ou inválido");
 return validateEditorialWorkspace(JSON.parse(raw),catalog);
}

export {validateEditorialWorkspace,createEditorialWorkspace,parseEditorialWorkspace};
