import { exactKeys, findTrail, importSimulation } from "./carcaca-narrative-memory.mjs";

function buildLinks(index,recovery,catalog,local){
 const trails=index.comunidades.flatMap(c=>c.trilhas),byId=new Map(trails.map(t=>[t.id,t])),byCircuit=new Map(trails.map(t=>[t.circuito_id,t])),links=[];
 for(const [key,a,b,tipo,nota] of local){
  const origin=byId.get(`trilha:c:${key}:${a}`),dest=byId.get(`trilha:c:${key}:${b}`);
  if(!origin||!dest||origin.id===dest.id)throw Error("Vínculo local inválido");
  links.push({id:`vinculo:ciii:local:${key}`,tipo,escopo:"local",origem:origin.id,destino:dest.id,demanda_origem:origin.demanda_id,demanda_destino:dest.demanda_id,referencia_anterior:null,possibilidade:nota,condicao:"Revisão explícita pelo mestre, autorização e evidência pertinente ao novo cenário.",contato_confirmado:false,efeito_automatico:false});
 }
 for(const x of recovery.comparacoes){
  const a=byCircuit.get(x.origem_circuito),b=byCircuit.get(x.destino_circuito);
  if(!a||!b||a.id===b.id||!x.comparacao_editorial||x.transferencia_confirmada!==false)throw Error("Comparação inválida");
  links.push({id:`vinculo:ciii:regional:${x.id.split(":").at(-1)}`,tipo:a.trilha_logistica==="informacao"?"informacao":"material",escopo:"regional",origem:a.id,destino:b.id,demanda_origem:a.demanda_id,demanda_destino:b.demanda_id,referencia_anterior:x.id,possibilidade:x.recurso_candidato+" → "+x.uso_candidato,condicao:x.condicao+" Verificar autorização, meio e viabilidade; não pressupor contato ou transferência.",contato_confirmado:false,efeito_automatico:false});
 }
 const ids=new Set(),pairs=new Set();
 for(const l of links){const k=l.origem+"|"+l.destino;if(ids.has(l.id)||pairs.has(k)||findTrail(catalog,l.origem).demanda_id!==l.demanda_origem||findTrail(catalog,l.destino).demanda_id!==l.demanda_destino)throw Error("Vínculo duplicado ou inconsistente");ids.add(l.id);pairs.add(k);}
 return links;
}

function newBoard(){return {formato:"carcaca-continuidades-ciii",versao:"0.3.0",canon:false,campanha_real:false,eventos:[]};}

function validText(v,max,required=false){return typeof v==="string"&&v.length<=max&&(!required||v.trim().length>0);}

function resolveLink(links,id){const a=links.filter(l=>l.id===id);if(a.length!==1)throw Error("Vínculo desconhecido");return a[0];}

function deriveBoard(board,catalog,links){
 if(!exactKeys(board,["formato","versao","canon","campanha_real","eventos"])||board.formato!=="carcaca-continuidades-ciii"||board.versao!=="0.3.0"||board.canon!==false||board.campanha_real!==false||!Array.isArray(board.eventos)||board.eventos.length>192)throw Error("Quadro inválido ou incompatível");
 const sessions=[],proposals=[],events=[];
 for(const [i,e] of board.eventos.entries()){
  const seq=i+1;
  if(e?.ordem!==seq)throw Error("Ordem de evento inválida");
  if(e.tipo==="sessao"){
   if(!exactKeys(e,["ordem","tipo","id","nome","nota","simulacao","continuidades"])||e.id!==`sessao-${seq}`||!validText(e.nome,80,true)||!validText(e.nota,500)||!Array.isArray(e.continuidades)||e.continuidades.length>32||new Set(e.continuidades).size!==e.continuidades.length||sessions.length>=32)throw Error("Sessão inválida");
   const sim=importSimulation(e.simulacao,catalog);if(!sim.estado.historico.length)throw Error("Sessão sem escolhas");
   for(const id of e.continuidades){const p=proposals.find(p=>p.id===id);if(!p||p.estado!=="aceita"||p.destino!==sim.estado.trilha_id)throw Error("Continuidade não aceita, inexistente ou de outra trilha");}
   const normalized={ordem:seq,tipo:"sessao",id:e.id,nome:e.nome,nota:e.nota,simulacao:sim,continuidades:[...e.continuidades]};
   events.push(normalized);sessions.push(normalized);
  }else if(e.tipo==="proposta"){
   if(!exactKeys(e,["ordem","tipo","id","sessao_origem","vinculo_id","nota"])||e.id!==`proposta-${seq}`||!validText(e.nota,500,true)||proposals.length>=64)throw Error("Proposta inválida");
   const s=sessions.find(s=>s.id===e.sessao_origem),l=resolveLink(links,e.vinculo_id);
   if(!s||s.simulacao.estado.trilha_id!==l.origem||s.simulacao.estado.etapa!=="encerrado"||s.simulacao.estado.historico[0]?.escolha!=="ativar")throw Error("Origem deve ser sessão ativada e encerrada da trilha indicada");
   if(proposals.some(p=>p.sessao_origem===s.id&&p.vinculo_id===l.id))throw Error("Proposta duplicada para sessão e vínculo");
   events.push({...e});proposals.push({id:e.id,sessao_origem:s.id,vinculo_id:l.id,origem:l.origem,destino:l.destino,nota:e.nota,estado:"pendente",nota_revisao:null,revisao_ordem:null,canon:false});
  }else if(e.tipo==="revisao"){
   if(!exactKeys(e,["ordem","tipo","proposta_id","decisao","nota"])||!["aceita","rejeitada"].includes(e.decisao)||!validText(e.nota,500,true))throw Error("Revisão inválida");
   const p=proposals.find(p=>p.id===e.proposta_id);if(!p||p.estado!=="pendente")throw Error("Proposta inexistente ou já revisada");
   p.estado=e.decisao;p.nota_revisao=e.nota;p.revisao_ordem=seq;events.push({...e});
  }else throw Error("Tipo de evento desconhecido");
 }
 return {board:{...newBoard(),eventos:events},sessoes:sessions,propostas:proposals};
}

function appendBoard(board,event,catalog,links){
 const b=deriveBoard(board,catalog,links).board;
 return deriveBoard({...b,eventos:[...b.eventos,{...event,ordem:b.eventos.length+1}]},catalog,links).board;
}

function recordSession(board,sim,nome,nota,continuidades,catalog,links){
 return appendBoard(board,{tipo:"sessao",id:`sessao-${board.eventos.length+1}`,nome,nota,simulacao:sim,continuidades},catalog,links);
}

function proposeContinuity(board,sessionId,linkId,nota,catalog,links){
 return appendBoard(board,{tipo:"proposta",id:`proposta-${board.eventos.length+1}`,sessao_origem:sessionId,vinculo_id:linkId,nota},catalog,links);
}

function reviewContinuity(board,id,decisao,nota,catalog,links){return appendBoard(board,{tipo:"revisao",proposta_id:id,decisao,nota},catalog,links);}

function parseBoard(text,catalog,links){
 if(typeof text!=="string"||text.length>1000000)throw Error("Arquivo excede 1 milhão de caracteres");
 return deriveBoard(JSON.parse(text),catalog,links).board;
}

function availableContinuities(board,trailId,catalog,links){
 findTrail(catalog,trailId);return deriveBoard(board,catalog,links).propostas.filter(p=>p.estado==="aceita"&&p.destino===trailId);
}

export {buildLinks, newBoard, validText, resolveLink, deriveBoard, appendBoard, recordSession, proposeContinuity, reviewContinuity, parseBoard, availableContinuities};
