function buildCatalog(index,dem,dis,prod,log){
 const map=(data,key)=>new Map(data.comunidades.flatMap(c=>c[key]).map(x=>[x.id,x]));
 const d=map(dem,"demandas"),c=map(dis,"contendas"),p=map(prod,"cadeias"),l=map(log,"fluxos"),names=new Map(index.indice_identificadores.map(x=>[x.id,x.nome]));
 const seen=new Set(),communities=index.comunidades.map(g=>({id:g.id,nome:g.nome,setor:g.setor,trilhas:g.trilhas.map(t=>{
  const q=d.get(t.demanda_id),x=c.get(t.contenda_id),a=p.get(t.cadeia_id),f=l.get(t.fluxo_id);
  if(!q||!x||!a||!f||seen.has(t.id)||x.referencias.demanda_id!==q.id||a.referencias.demanda.id!==q.id||f.referencias.demanda_id!==q.id||t.criterio_de_atendimento!==q.missao.objetivo_verificavel||q.alternativas.length!==3)throw Error("Trilha inconsistente: "+t.id);
  seen.add(t.id);
  return {id:t.id,nome:q.nome,demanda_id:q.id,ambiente:[names.get(t.espaco_id),names.get(t.zona_id)],modelo:names.get(t.modelo_id),oferta:names.get(t.oferta_id),aderencia:t.aderencia,abertura:q.necessidade_condicional,obstaculo:q.obstaculo_candidato,criterio:q.missao.objetivo_verificavel,alternativas:q.alternativas.map(z=>({tipo:z.tipo,acao:z.acao})),cadeia:{nome:a.nome,etapas:a.etapas.map(e=>({acao:e.acao,saida:e.saida.nome,criterio:e.criterio_de_passagem})),gargalo:a.gargalo_candidato,alternativa:a.alternativa_candidata},logistica:{nome:f.nome,tipo:f.tipo,impedimento:f.impedimento_candidato,alternativa:f.alternativa_sem_transferencia,retorno:f.retorno_ou_revisao.acao},contenda:{nome:x.nome,abertura:x.abertura_condicional,partes:x.partes.map(z=>({papel:z.papel,interesse:z.interesse_candidato})),hipoteses:x.hipoteses.map(z=>({tipo:z.tipo,descricao:z.descricao})),pistas:x.pistas.map(z=>z.descricao),desfechos:x.desfechos_candidatos.map(z=>({tipo:z.tipo,acao:z.acao,consequencia:z.consequencia_candidata}))},referencias:{...t}};
 })}));
 if(seen.size!==index.totais.trilhas_integradas)throw Error("Cobertura do índice");
 return {schema_version:"0.1.0",origem:index.id,modo:"simulacao_nao_canonica",comunidades:communities};
}

function classifyFixture(x){
 if(!x.ativada)return "nao_ativada";if(x.risco||!x.recusa_livre)return "protecao_sem_mediacao_imposta";if(!x.autorizacao)return "acesso_restrito";if(!x.evidencia)return "divergencia_pendente";if(x.caminho==="comercial"&&!x.oferta_viavel)return "oferta_pendente";if(!x.solucao_validada)return "solucao_pendente";if(!x.acordo)return "impasse_ou_proposta";if(!x.executada)return "acordo_sem_execucao";if(x.transferencia_necessaria&&!x.recebida)return "recebimento_pendente";if(!x.criterio)return "resolucao_parcial";return "atendimento_sintetico";
}

function startScenario(trail){
 if(!trail||typeof trail.id!=="string"||!Array.isArray(trail.alternativas)||trail.alternativas.length!==3)throw new TypeError("Trilha inválida");
 return {schema_version:"0.1.0",trilha_id:trail.id,modo:"simulacao_nao_canonica",evento_real:false,etapa:"ativacao",resultado:null,caminho:null,transferencia_necessaria:null,historico:[]};
}

function choices(state,trail){
 if(state.trilha_id!==trail.id||state.evento_real!==false||state.modo!=="simulacao_nao_canonica")throw Error("Estado incompatível");
 const a=(id,label)=>({id,label});
 switch(state.etapa){
 case "ativacao":return [a("ativar","O mestre confirma a condição e o pedido de ajuda"),a("nao_ativar","A condição não se apresenta")];
 case "protecao":return [a("livre","Há liberdade de recusa e não há risco identificado de retaliação"),a("proteger","Há risco, coerção ou liberdade de recusa indefinida")];
 case "autorizacao":return [a("autorizar","A intervenção e seu escopo foram autorizados"),a("restringir","Autorização ausente ou insuficiente")];
 case "evidencia":return [a("conferir","Evidência pertinente ao caminho escolhido foi conferida"),a("pendencia_evidencia","Evidência insuficiente ou divergente")];
 case "caminho":return [a("comercial",trail.alternativas[0].acao),a("local",trail.alternativas[1].acao),a("adiar",trail.alternativas[2].acao)];
 case "oferta":return [a("oferta_viavel","Recursos, competência e condições da oferta foram verificados"),a("oferta_pendente","Oferta indisponível ou não verificada")];
 case "solucao":return [a("validar_solucao","A solução proposta é compatível e foi avaliada"),a("solucao_pendente","A solução ainda não é adequada ou verificável")];
 case "acordo":return [a("acordar","As partes afetadas aceitam livremente"),a("impasse","Não há acordo livre")];
 case "transferencia":return [a("transferir","A solução exige transferência ou transmissão"),a("sem_transferencia","A solução não exige transferência")];
 case "execucao":return [a("executar","O mestre confirma a execução da solução neste cenário"),a("nao_executar","O acordo ainda não foi executado")];
 case "recebimento":return [a("receber","O destinatário confirma recebimento conforme"),a("nao_receber","Recebimento ausente ou não conforme")];
 case "criterio":return [a("atender","Critério original verificado: "+trail.criterio),a("parcial","O critério original não foi integralmente satisfeito")];
 case "encerrado":return [];
 default:throw Error("Etapa inválida");
 }
}

function applyChoice(state,trail,id){
 const selected=choices(state,trail).find(x=>x.id===id);if(!selected)throw new RangeError("Escolha inválida para a etapa atual");
 const next={...state,historico:[...state.historico,{ordem:state.historico.length+1,etapa:state.etapa,escolha:id,descricao:selected.label}]};
 const end=resultado=>{next.etapa="encerrado";next.resultado=resultado;};
 switch(id){
 case "ativar":next.etapa="protecao";break;
 case "nao_ativar":end("nao_ativada");break;
 case "livre":next.etapa="autorizacao";break;
 case "proteger":end("protecao_sem_mediacao_imposta");break;
 case "autorizar":next.etapa="caminho";break;
 case "restringir":end("acesso_restrito");break;
 case "comercial":case "local":next.caminho=id;next.etapa="evidencia";break;
 case "adiar":next.caminho=id;end("adiada_ou_recusada");break;
 case "conferir":next.etapa=next.caminho==="comercial"?"oferta":"solucao";break;
 case "pendencia_evidencia":end("divergencia_pendente");break;
 case "oferta_viavel":next.etapa="solucao";break;
 case "oferta_pendente":end("oferta_pendente");break;
 case "validar_solucao":next.etapa="acordo";break;
 case "solucao_pendente":end("solucao_pendente");break;
 case "acordar":next.etapa="transferencia";break;
 case "impasse":end("impasse_ou_proposta");break;
 case "transferir":case "sem_transferencia":next.transferencia_necessaria=id==="transferir";next.etapa="execucao";break;
 case "executar":next.etapa=next.transferencia_necessaria?"recebimento":"criterio";break;
 case "nao_executar":end("acordo_sem_execucao");break;
 case "receber":next.etapa="criterio";break;
 case "nao_receber":end("recebimento_pendente");break;
 case "atender":end("atendimento_sintetico");break;
 case "parcial":end("resolucao_parcial");break;
 default:throw Error("Transição não implementada");
 }
 return next;
}

function replay(trail,actionIds){
 if(!Array.isArray(actionIds)||actionIds.some(x=>typeof x!=="string"))throw TypeError("Histórico inválido");
 return actionIds.reduce((s,id)=>applyChoice(s,trail,id),startScenario(trail));
}

function undo(state,trail){if(state.trilha_id!==trail.id)throw Error("Trilha incompatível");return replay(trail,state.historico.slice(0,-1).map(x=>x.escolha));}

function exportScenario(state,trail){const verified=replay(trail,state.historico.map(x=>x.escolha));if(JSON.stringify(verified)!==JSON.stringify(state))throw Error("Estado não reproduzível");return {formato:"carcaca-simulacao-ci",versao:"0.1.0",canon:false,campanha_real:false,estado:verified};}

function fixtureActions(x){
 const a=[];a.push(x.ativada?"ativar":"nao_ativar");if(!x.ativada)return a;
 a.push(x.risco||!x.recusa_livre?"proteger":"livre");if(x.risco||!x.recusa_livre)return a;
 a.push(x.autorizacao?"autorizar":"restringir");if(!x.autorizacao)return a;
 a.push(x.caminho);a.push(x.evidencia?"conferir":"pendencia_evidencia");if(!x.evidencia)return a;
 if(x.caminho==="comercial"){a.push(x.oferta_viavel?"oferta_viavel":"oferta_pendente");if(!x.oferta_viavel)return a;}
 a.push(x.solucao_validada?"validar_solucao":"solucao_pendente");if(!x.solucao_validada)return a;
 a.push(x.acordo?"acordar":"impasse");if(!x.acordo)return a;
 a.push(x.transferencia_necessaria?"transferir":"sem_transferencia");a.push(x.executada?"executar":"nao_executar");if(!x.executada)return a;
 if(x.transferencia_necessaria){a.push(x.recebida?"receber":"nao_receber");if(!x.recebida)return a;}
 a.push(x.criterio?"atender":"parcial");return a;
}

export {buildCatalog, classifyFixture, startScenario, choices, applyChoice, replay, undo, exportScenario, fixtureActions};
