import { replay, exportScenario } from "./carcaca-narrative.mjs";

function exactKeys(o,keys){return o!==null&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.prototype.hasOwnProperty.call(o,k));}

function sameValue(a,b){
 if(a===b)return true;
 if(a===null||b===null||typeof a!=="object"||typeof b!=="object")return false;
 if(Array.isArray(a)!==Array.isArray(b))return false;
 const ka=Object.keys(a),kb=Object.keys(b);
 return ka.length===kb.length&&ka.every(k=>Object.prototype.hasOwnProperty.call(b,k)&&sameValue(a[k],b[k]));
}

function findTrail(catalog,id){
 const matches=catalog.comunidades.flatMap(c=>c.trilhas).filter(t=>t.id===id);
 if(matches.length!==1)throw Error("Trilha desconhecida ou ambígua");
 return matches[0];
}

function importSimulation(value,catalog){
 if(!exactKeys(value,["formato","versao","canon","campanha_real","estado"])||value.formato!=="carcaca-simulacao-ci"||value.versao!=="0.1.0"||value.canon!==false||value.campanha_real!==false)throw Error("Envelope CI inválido ou incompatível");
 const s=value.estado;
 if(!exactKeys(s,["schema_version","trilha_id","modo","evento_real","etapa","resultado","caminho","transferencia_necessaria","historico"])||s.schema_version!=="0.1.0"||s.modo!=="simulacao_nao_canonica"||s.evento_real!==false||!Array.isArray(s.historico)||s.historico.length>12)throw Error("Estado inválido");
 const trail=findTrail(catalog,s.trilha_id);
 if(s.historico.some(h=>!exactKeys(h,["ordem","etapa","escolha","descricao"])||typeof h.escolha!=="string"||typeof h.descricao!=="string"))throw Error("Escolha inválida");
 const rebuilt=replay(trail,s.historico.map(h=>h.escolha));
 if(!sameValue(s,rebuilt))throw Error("Estado ou histórico diverge da reprodução");
 return exportScenario(rebuilt,trail);
}

function parseMemory(text,catalog){
 if(typeof text!=="string"||text.length>1000000)throw Error("Arquivo excede o limite de 1 milhão de caracteres");
 const v=JSON.parse(text);
 if(v?.formato==="carcaca-simulacao-ci")return createMemory(importSimulation(v,catalog),catalog);
 return validateMemory(v,catalog);
}

function createMemory(active,catalog){return {formato:"carcaca-memoria-cii",versao:"0.2.0",canon:false,campanha_real:false,ativo:importSimulation(active,catalog),ramos:[]};}

function validateMemory(value,catalog){
 if(!exactKeys(value,["formato","versao","canon","campanha_real","ativo","ramos"])||value.formato!=="carcaca-memoria-cii"||value.versao!=="0.2.0"||value.canon!==false||value.campanha_real!==false||!Array.isArray(value.ramos)||value.ramos.length>32)throw Error("Memória CII inválida");
 const seen=new Set();
 const branches=value.ramos.map(b=>{
  if(!exactKeys(b,["id","nome","nota","simulacao"])||typeof b.id!=="string"||!/^ramo-[1-9][0-9]{0,5}$/.test(b.id)||seen.has(b.id)||typeof b.nome!=="string"||!b.nome.trim()||b.nome.length>80||typeof b.nota!=="string"||b.nota.length>500)throw Error("Ramo inválido ou duplicado");
  seen.add(b.id);
  return {id:b.id,nome:b.nome,nota:b.nota,simulacao:importSimulation(b.simulacao,catalog)};
 });
 return {...createMemory(value.ativo,catalog),ramos:branches};
}

function setActive(memory,active,catalog){const m=validateMemory(memory,catalog);return {...m,ativo:importSimulation(active,catalog)};}

function captureBranch(memory,active,nome,nota,catalog){
 const m=setActive(memory,active,catalog);
 if(m.ramos.length>=32)throw Error("Limite de 32 ramos; exporte ou remova um ramo");
 if(typeof nome!=="string"||!nome.trim()||nome.length>80||typeof nota!=="string"||nota.length>500)throw Error("Nome ou nota inválidos");
 const used=new Set(m.ramos.map(b=>b.id));let n=1;while(used.has("ramo-"+n))n++;
 return {...m,ramos:[...m.ramos,{id:"ramo-"+n,nome:nome.trim(),nota,simulacao:importSimulation(active,catalog)}]};
}

function removeBranch(memory,id,catalog){const m=validateMemory(memory,catalog);if(!m.ramos.some(b=>b.id===id))throw Error("Ramo desconhecido");return {...m,ramos:m.ramos.filter(b=>b.id!==id)};}

function forkBranch(memory,id,steps,catalog){
 const m=validateMemory(memory,catalog),b=m.ramos.find(x=>x.id===id);
 if(!b||!Number.isInteger(steps)||steps<0||steps>b.simulacao.estado.historico.length)throw Error("Ponto de retomada inválido");
 const t=findTrail(catalog,b.simulacao.estado.trilha_id),s=replay(t,b.simulacao.estado.historico.slice(0,steps).map(h=>h.escolha));
 return {...m,ativo:exportScenario(s,t)};
}

function summarizeConsequences(sim,catalog){
 const s=importSimulation(sim,catalog).estado,ids=s.historico.map(h=>h.escolha),has=x=>ids.includes(x);
 return {etapa:s.etapa,resultado:s.resultado,caminho:s.caminho,protecao:has("proteger")?"priorizada":"nao_registrada",autorizacao:has("autorizar")?"confirmada_no_cenario":has("restringir")?"restrita":"nao_conferida",evidencia:has("conferir")?"conferida_no_cenario":has("pendencia_evidencia")?"pendente":"nao_conferida",acordo:has("acordar")?"aceito_no_cenario":has("impasse")?"impasse":"nao_registrado",execucao:has("executar")?"confirmada_no_cenario":has("nao_executar")?"pendente":"nao_registrada",transferencia:s.transferencia_necessaria,recebimento:has("receber")?"confirmado_no_cenario":has("nao_receber")?"pendente_ou_nao_conforme":s.transferencia_necessaria===false?"nao_necessario":"nao_registrado",demanda:has("atender")?"atendida_no_cenario":has("parcial")?"parcial":"nao_verificada",canon:false};
}

function compareSimulations(a,b,catalog){
 const A=importSimulation(a,catalog),B=importSimulation(b,catalog);
 if(A.estado.trilha_id!==B.estado.trilha_id)throw Error("Compare somente ramos da mesma trilha");
 const left=A.estado.historico,right=B.estado.historico;let common=0;
 while(common<Math.min(left.length,right.length)&&left[common].escolha===right[common].escolha)common++;
 const ca=summarizeConsequences(A,catalog),cb=summarizeConsequences(B,catalog);
 return {trilha_id:A.estado.trilha_id,prefixo_comum:common,relacao:common===left.length&&common===right.length?"identicos":common===Math.min(left.length,right.length)?"continuacao":"divergentes",primeira_diferenca:{a:left[common]||null,b:right[common]||null},a:ca,b:cb,diferencas:Object.keys(ca).filter(k=>ca[k]!==cb[k]).map(k=>({campo:k,a:ca[k],b:cb[k]})),canon:false};
}

export {exactKeys, sameValue, findTrail, importSimulation, parseMemory, createMemory, validateMemory, setActive, captureBranch, removeBranch, forkBranch, summarizeConsequences, compareSimulations};
