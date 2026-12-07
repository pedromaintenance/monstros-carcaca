import { replay, exportScenario } from "./carcaca-narrative.mjs";
import { findTrail, createMemory, captureBranch, compareSimulations } from "./carcaca-narrative-memory.mjs";
import { newBoard, recordSession, proposeContinuity, reviewContinuity } from "./carcaca-narrative-continuity.mjs";
import { buildDashboard, exportDashboard } from "./carcaca-narrative-dashboard.mjs";
import { buildPreparation, preparationMarkdown } from "./carcaca-narrative-preparation.mjs";
import { newChronicle, chronicleSession, chronicleRecord, chronicleRelation, chronicleReview, exportChronicleCandidate } from "./carcaca-narrative-chronicle.mjs";
import { buildCriticalNotebook, criticalMarkdown } from "./carcaca-narrative-critical.mjs";
import { buildInvestigation, investigationMarkdown } from "./carcaca-narrative-investigation.mjs";
import { newInvestigationDiary, appendInvestigationDiary, exportInvestigationDiary, diaryMarkdown } from "./carcaca-narrative-diary.mjs";
import { newTransmission, reviewTransmission, exportTransmission, transmissionMarkdown } from "./carcaca-narrative-transmission.mjs";

function consolidatedExample(catalog,links){
 const link=links.find(l=>l.id==="vinculo:ciii:local:corujas");
 if(!link)throw Error("Vínculo demonstrativo ausente");
 const a=findTrail(catalog,link.origem),b=findTrail(catalog,link.destino);
 const full=["ativar","livre","autorizar","local","conferir","validar_solucao","acordar","sem_transferencia","executar","atender"];
 const sim=(t,actions)=>exportScenario(replay(t,actions),t),initial=sim(a,full.slice(0,-1).concat("parcial")),other=sim(a,full),next=sim(b,["ativar","livre","autorizar","local","pendencia_evidencia"]);
 let memory=captureBranch(createMemory(initial,catalog),initial,"Bancada parcial","Exercício: avaliação parcial.",catalog);
 memory=captureBranch(memory,other,"Alternativa atendida","Contrafactual, não ocorrido.",catalog);
 const comparison=compareSimulations(initial,other,catalog);
 let board=recordSession(newBoard(),initial,"Bancada: avaliação parcial","Exercício, sem campanha real.",[],catalog,links);
 board=proposeContinuity(board,"sessao-1",link.id,"Verificar se a experiência da bancada orienta a avaliação do gaveteiro.",catalog,links);
 board=reviewContinuity(board,"proposta-2","aceita","Autorizar apenas a investigação candidata.",catalog,links);
 board=recordSession(board,next,"Gaveteiro: divergência pendente","Exercício: nenhuma recuperação presumida.",["proposta-2"],catalog,links);
 const dashboard=buildDashboard(board,catalog,links),preparation=buildPreparation(board,catalog,links,[{trilha_id:a.id,sessao_id:"sessao-1"},{trilha_id:b.id,sessao_id:"sessao-4"}],{titulo:"Oficina: o que falta conferir",nota:"Exercício; seleção explícita dos snapshots."});
 // A passagem CIII -> CVI é deliberadamente manual: os relatos são escritos, não derivados da simulação.
 let chronicle=chronicleSession(newChronicle(),{titulo:"Memória da oficina — exercício",data_ficcional:"",nota:"Relatos fictícios escritos para o exemplo. Referências temáticas, não vínculo automático CIII.",trilhas:[a.id,b.id],natureza:"exercicio"},catalog);
 const reg=(classe,fonte,texto,contexto)=>{chronicle=chronicleRecord(chronicle,{sessao_id:"cronica-sessao-1",classe,fonte,texto,contexto},catalog);};
 reg("testemunho","Aprendiz (papel fictício)","A etiqueta indicava que a apara servia à maquete.","Relato atribuído; não comprova a condição da peça.");
 reg("testemunho","Encarregado (papel fictício)","A etiqueta indicava que a apara servia à bancada.","Relato atribuído; não comprova a condição da peça.");
 chronicle=chronicleRelation(chronicle,{origem:"registro-2",destino:"registro-3",relacao:"contradiz",justificativa:"Os relatos divergem sobre a finalidade atribuída."},catalog);
 chronicle=chronicleReview(chronicle,"registro-2","candidata","Preservar como testemunho atribuído.",catalog);
 chronicle=chronicleReview(chronicle,"registro-3","reservada","Verificar a ficha anterior.",catalog);
 const questions=[{titulo:"A classificação das aparas",pergunta:"Qual finalidade a ficha anterior atribuía à apara?",registros:[{id:"registro-2",posicao:"Aprendiz, hipótese de acesso parcial",interesses:"Acesso a materiais para maquetes",dependencia:"Não verificada",limites:"Relato de memória"},{id:"registro-3",posicao:"Encarregado, hipótese de responsabilidade pela classificação",interesses:"Controle da classificação",dependencia:"Não verificada",limites:"Relato de memória"}],lacunas:["Conferir marca de finalidade na ficha anterior"],nota:"Nenhuma versão foi estabelecida como verdadeira."}];
 const critical=buildCriticalNotebook(chronicle,catalog,questions);
 const plans=[{questao_id:"questao-1",origem:"lacuna_declarada",indice:0,texto:questions[0].lacunas[0],gancho:"Pedir acesso autorizado à ficha anterior.",interesses:"Investigar se as finalidades foram confundidas, sem presumir manipulação.",riscos:"Não manusear material segregado sem autorização.",criterio:"Distinguir a inscrição da ficha da condição efetiva da peça.",abordagens:[{tipo:"documental",alvo:"Ficha anterior, se acessível",obstaculo:"Pode haver cópias divergentes",alternativa:"Consultar registro autorizado ou preservar a dúvida"},{tipo:"testemunhal",alvo:"Pessoas dispostas a esclarecer a classificação",obstaculo:"Memória parcial",alternativa:"Adiar se houver recusa"}]}];
 const investigation=buildInvestigation(chronicle,catalog,questions,plans);
 let diary=newInvestigationDiary(chronicle,catalog,questions,plans,"exercicio","A ficha das aparas — exercício");
 const add=e=>{diary=appendInvestigationDiary(diary,catalog,{roteiro_id:"roteiro-1",...e});};
 add({tipo:"tentativa",abordagem:"documental",fonte:"Ficha anterior (exercício)",acao:"Consultar uma cópia autorizada.",situacao:"parcial",limites:"Original não consultado."});
 add({tipo:"achado",tentativa_id:"diario-1",classe:"documento",fonte:"Cópia fictícia da ficha",conteudo:"A cópia consultada traz a marca de finalidade maquete.",limites:"Não verifica autenticidade, condição da peça ou quem alterou a etiqueta."});
 add({tipo:"tentativa",abordagem:"testemunhal",fonte:"Encarregado (papel fictício)",acao:"Solicitar esclarecimento voluntário.",situacao:"recusa",limites:"Não insistir; nada se conclui sobre intenção."});
 add({tipo:"hipotese",enunciado:"Pode ter havido confusão entre finalidades.",avaliacao:"fortalecida",achados:["diario-2"],justificativa:"A marca na cópia é compatível com essa possibilidade, sem excluir alternativas."});
 add({tipo:"contradicao",texto:"A classificação efetiva da peça ainda não foi verificada.",achados:["diario-2"]});
 add({tipo:"questao",texto:"Quem registrou a marca e em que condições?",achados:["diario-2"]});
 add({tipo:"encerramento",resultado:"resposta_parcial",criterio:plans[0].criterio,justificativa:"A cópia sugere uma finalidade; não comprova a condição da peça.",achados:["diario-2"],lacunas:"Original, condição da peça e autoria da marca ainda não verificados."});
 let transmission=newTransmission(diary,catalog);
 for(const id of ["diario-2","diario-5","diario-6"])transmission=reviewTransmission(transmission,catalog,id,"candidata","Encaminhar para avaliação interna do exercício.","Não comprova autenticidade ou manipulação; não é fato de campanha.");
 transmission=reviewTransmission(transmission,catalog,"diario-4","reservada","A hipótese exige confronto com o original.","");
 return {formato:"carcaca-exemplo-cxi",versao:"1.1.0",canon:false,campanha_real:false,nota:"Exercício escrito, não playtest. Todos os acontecimentos novos são fictícios. Nenhuma importação ou alteração automática de arquivos ativos.",trilhas:[a.id,b.id],simulacao:initial,memoria:memory,comparacao:comparison,quadro:board,painel:exportDashboard(dashboard),preparacao:preparation,cronica:chronicle,cronica_candidata:exportChronicleCandidate(chronicle,catalog),caderno:critical,investigacao:investigation,diario:diary,descobertas:exportInvestigationDiary(diary,catalog),transmissao:transmission,contribuicoes:exportTransmission(transmission,catalog)};
}
function consolidatedMarkdown(e){
 return ["# A ficha das aparas — percurso experimental CI–CX","","NÃO CANÔNICO · NÃO É PLAYTEST",e.nota,"","## CI–V: da demanda à preparação","Trilhas: "+e.trilhas.join(" / "),"Simulação parcial, ramo contrafactual atendido, continuidade aceita e citada explicitamente; a segunda trilha termina com evidência pendente.","",preparationMarkdown(e.preparacao),"","## CVI–VII: memória e crítica","Dois testemunhos fictícios em contradição; passagem manual do quadro à crônica.","",criticalMarkdown(e.caderno),"","## CVIII: roteiro","",investigationMarkdown(e.investigacao),"","## CIX: diário","",diaryMarkdown(e.descobertas),"","## CX: transmissão","",transmissionMarkdown(e.contribuicoes)].join("\n");
}

export {consolidatedExample,consolidatedMarkdown};
