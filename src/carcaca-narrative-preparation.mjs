import { exactKeys,findTrail,summarizeConsequences } from "./carcaca-narrative-memory.mjs";
import { deriveBoard,validText } from "./carcaca-narrative-continuity.mjs";
import { buildDashboard,snapshotStatus } from "./carcaca-narrative-dashboard.mjs";

const prepQuestions={
 ativacao:"A necessidade realmente se apresenta? Quem pede ajuda e em quais condições?",
 protecao:"Há risco de retaliação, coerção ou impossibilidade de recusar? Que proteção os afetados desejam?",
 autorizacao:"Quem pode autorizar a intervenção e qual é o escopo permitido?",
 caminho:"Qual alternativa interessa às partes, inclusive adiar ou recusar?",
 evidencia:"O que ainda precisa ser conferido? Que pista distingue as hipóteses?",
 oferta:"A oferta é viável neste cenário? Quem dispõe de recursos e competência?",
 solucao:"Qual avaliação demonstraria adequação da solução ao uso?",
 acordo:"As partes afetadas aceitam livremente? Quais divergências permanecem?",
 transferencia:"A solução exige transferência? Quais condições e autorizações são necessárias?",
 execucao:"O que permitiria verificar a execução sem presumir que ocorreu?",
 recebimento:"O destinatário confirmou recebimento conforme? O que falta verificar?",
 criterio:"Qual parte do critério original ainda precisa ser verificada?"
};
const outcomeQuestions={
 nao_ativada:["A condição continua ausente ou surgiu um novo pedido? Não presumir reativação."],
 protecao_sem_mediacao_imposta:[prepQuestions.protecao,"É melhor não retomar a mediação?"],
 acesso_restrito:[prepQuestions.autorizacao,"Existe alternativa fora do escopo restrito?"],
 divergencia_pendente:[prepQuestions.evidencia],
 oferta_pendente:[prepQuestions.oferta,prepQuestions.caminho],
 solucao_pendente:[prepQuestions.solucao],
 impasse_ou_proposta:[prepQuestions.acordo],
 acordo_sem_execucao:[prepQuestions.execucao],
 recebimento_pendente:[prepQuestions.recebimento],
 resolucao_parcial:[prepQuestions.criterio],
 adiada_ou_recusada:["O adiamento ou a recusa permanece? Há pedido espontâneo de retomada?"],
 atendimento_sintetico:["Há algum pedido novo ou efeito a investigar? O atendimento anterior vale apenas naquele cenário."]
};
function preparationQuestions(state){
 if(!state)return [prepQuestions.ativacao,prepQuestions.protecao];
 if(state.etapa==="encerrado"){
  if(!Object.hasOwn(outcomeQuestions,state.resultado))throw Error("Resultado desconhecido");
  return [...outcomeQuestions[state.resultado]];
 }
 if(!Object.hasOwn(prepQuestions,state.etapa))throw Error("Etapa desconhecida");
 return [prepQuestions[state.etapa]];
}
function buildPreparation(board,catalog,links,selection,meta={}){
 if(!Array.isArray(selection)||selection.length<1||selection.length>8)throw Error("Selecione de 1 a 8 trilhas");
 if(!exactKeys(meta,["titulo","nota"])||!validText(meta.titulo,80,true)||!validText(meta.nota,1000))throw Error("Título ou nota inválidos");
 const d=buildDashboard(board,catalog,links),raw=deriveBoard(board,catalog,links),rows=d.comunidades.flatMap(c=>c.trilhas),seen=new Set();
 const dossiers=selection.map(sel=>{
  if(!exactKeys(sel,["trilha_id","sessao_id"])||seen.has(sel.trilha_id))throw Error("Seleção inválida ou duplicada");
  seen.add(sel.trilha_id);
  const r=rows.find(x=>x.id===sel.trilha_id);if(!r)throw Error("Trilha desconhecida");
  const t=findTrail(catalog,r.id),s=sel.sessao_id===null?null:raw.sessoes.find(x=>x.id===sel.sessao_id&&x.simulacao.estado.trilha_id===r.id);
  if(sel.sessao_id!==null&&!s)throw Error("Snapshot ausente ou de outra trilha");
  const state=s?.simulacao.estado,questions=preparationQuestions(state);
  const possible=links.filter(l=>l.origem===r.id||l.destino===r.id).map(l=>{
   const other=rows.find(x=>x.id===(l.origem===r.id?l.destino:l.origem));
   if(!other)throw Error("Vínculo inconsistente");
   return {id:l.id,direcao:l.origem===r.id?"saida":"entrada",escopo:l.escopo,trilha_relacionada:other.id,nome:other.nome,comunidade:other.comunidade,possibilidade:l.possibilidade,condicao:l.condicao,contato_confirmado:false,efeito_automatico:false};
  });
  const proposals=d.propostas.filter(p=>p.origem===r.id||p.destino===r.id).map(p=>({...p,pode_citar_em_nova_sessao:p.estado==="aceita"&&p.destino===r.id}));
  return {trilha_id:r.id,demanda_id:t.demanda_id,comunidade:r.comunidade,comunidade_id:r.comunidade_id,setor:r.setor,nome:t.nome,ambiente:[...t.ambiente],base:s?{tipo:"snapshot_explicito",id:s.id,nome:s.nome,nota:s.nota,estado:snapshotStatus(state),etapa:state.etapa,resultado:state.resultado,continuidades:[...s.continuidades],historico:state.historico.map(x=>({...x})),consequencias:summarizeConsequences(s.simulacao,catalog)}:{tipo:"hipotese_sem_snapshot",id:null},ultimo_snapshot:r.ultima_sessao,abertura_candidata:t.abertura,obstaculo_candidato:t.obstaculo,criterio:t.criterio,perguntas:questions,contenda:JSON.parse(JSON.stringify(t.contenda)),alternativas:JSON.parse(JSON.stringify(t.alternativas)),cadeia:JSON.parse(JSON.stringify(t.cadeia)),logistica:JSON.parse(JSON.stringify(t.logistica)),vinculos_candidatos:possible,propostas_relacionadas:proposals,referencias:{...t.referencias}};
 });
 return {formato:"carcaca-preparacao-cv",versao:"0.5.0",canon:false,campanha_real:false,titulo:meta.titulo,nota:meta.nota,orientacao:"Pauta escolhida pelo mestre, não ordem de prioridade. Perguntas e hipóteses não são fatos; nenhuma proposta produz efeitos ou obriga retomada.",dossies:dossiers};
}
function preparationMarkdown(p){
 const lines=["# "+p.titulo,"","Preparação experimental — não canônica.",p.orientacao,"",p.nota];
 const add=(label,v)=>lines.push("",label+": "+String(v??"—"));
 for(const [i,d] of p.dossies.entries()){
  lines.push("","## "+(i+1)+". "+d.nome,"");
  add("Comunidade",d.comunidade+" · "+d.setor);add("Ambiente",d.ambiente.join(" / "));add("Base",d.base.id?d.base.id+" — "+d.base.nome+" | "+d.base.estado:"Hipótese sem snapshot");if(d.base.id){add("Nota da sessão",d.base.nota);add("Resultado",d.base.resultado);add("Escolhas",d.base.historico.map(x=>x.descricao).join(" → "));}add("Último snapshot disponível",d.ultimo_snapshot);
  add("Abertura candidata",d.abertura_candidata);add("Obstáculo candidato",d.obstaculo_candidato);add("Critério",d.criterio);
  lines.push("","### Perguntas abertas",...d.perguntas.map(x=>"- "+x),"","### Contenda candidata: "+d.contenda.nome,d.contenda.abertura,...d.contenda.partes.map(x=>"- "+x.papel+": "+x.interesse),"","Hipóteses não confirmadas:",...d.contenda.hipoteses.map(x=>"- "+x.tipo+": "+x.descricao),"","Pistas a conferir:",...d.contenda.pistas.map(x=>"- "+x),"","### Alternativas (sem resultado imposto)",...d.alternativas.map(x=>"- "+x.acao),"","Desfechos candidatos:",...d.contenda.desfechos.map(x=>"- "+x.acao+" — "+x.consequencia),"","### Trabalho e logística",...d.cadeia.etapas.map(x=>"- "+x.acao+" → "+x.saida+" | "+x.criterio),d.cadeia.gargalo,d.cadeia.alternativa,d.logistica.impedimento,d.logistica.alternativa,d.logistica.retorno,"","### Continuidade candidata",...d.vinculos_candidatos.map(x=>"- "+x.direcao+" · "+x.nome+" ("+x.escopo+"): "+x.possibilidade+" | "+x.condicao),"","Propostas registradas:",...d.propostas_relacionadas.map(x=>"- "+x.id+" ["+x.estado+"] "+x.nota+" | Revisão: "+(x.nota_revisao||"pendente")+" | "+(x.pode_citar_em_nova_sessao?"Elegível para citação explícita":"Não elegível para citação nesta trilha")), "", "Referências: "+d.trilha_id+" · "+d.demanda_id+" · "+d.referencias.contenda_id);
 }
 return lines.join("\n")+"\n";
}

export {preparationQuestions,buildPreparation,preparationMarkdown};
