import { exactKeys } from "./carcaca-narrative-memory.mjs";
import { validText } from "./carcaca-narrative-continuity.mjs";
import { buildCriticalNotebook } from "./carcaca-narrative-critical.mjs";

const investigationApproaches={
 documental:{nome:"Arquivo e documentos",acao:"Buscar documentos pertinentes, se existentes, com acesso autorizado; comparar proveniência, conteúdo e contexto.",obstaculo:"Acesso restrito, lacunas de preservação ou dependência de cópias.",alternativa:"Consultar inventário autorizado, referências públicas ou outra via; preservar a lacuna se não houver acesso.",criterio:"Registrar proveniência, conteúdo observado e limites do documento, se localizado."},
 testemunhal:{nome:"Escuta e testemunhos",acao:"Convidar uma fonte disposta a relatar o que conhece; distinguir experiência direta de informação recebida.",obstaculo:"Recusa, memória parcial, dependência de terceiros ou risco de retaliação.",alternativa:"Interromper se houver risco; procurar outra fonte voluntária ou adiar.",criterio:"Atribuir o relato e suas condições de conhecimento, sem tratá-lo como prova automática."},
 material:{nome:"Vestígios e lugares",acao:"Examinar vestígios, objetos ou espaços pertinentes, se existentes e acessíveis com autorização.",obstaculo:"Perda de contexto, falta de acesso, dano ou interpretação ambígua.",alternativa:"Usar descrição autorizada, reprodução ou outro vestígio; não presumir o que não foi examinado.",criterio:"Documentar contexto, características observadas e limites da interpretação."},
 politico:{nome:"Instituições e interesses",acao:"Investigar decisões, distribuição de recursos e posições dos envolvidos por meios acessíveis e autorizados.",obstaculo:"Interesses conflitantes, controle de informação ou risco para fontes.",alternativa:"Comparar fontes públicas ou buscar mediação voluntária; suspender se houver coerção.",criterio:"Distinguir decisões documentadas de interesses atribuídos e hipóteses não verificadas."}
};
function investigationOptions(book,catalog,questions){
 return buildCriticalNotebook(book,catalog,questions).questoes.map(q=>({questao_id:q.id,titulo:q.titulo,pergunta:q.pergunta,alvos:[...q.lacunas_declaradas.map((texto,i)=>({origem:"lacuna_declarada",indice:i,texto})),...q.perguntas_de_investigacao.map((texto,i)=>({origem:"pergunta_sugerida",indice:i,texto}))]}));
}
function buildInvestigation(book,catalog,questions,plans){
 if(!Array.isArray(plans)||plans.length<1||plans.length>8)throw Error("Selecione de 1 a 8 lacunas");
 const critical=buildCriticalNotebook(book,catalog,questions),seen=new Set();
 const roteiros=plans.map((p,i)=>{
  if(!exactKeys(p,["questao_id","origem","indice","texto","gancho","interesses","riscos","criterio","abordagens"])||!["lacuna_declarada","pergunta_sugerida"].includes(p.origem)||!Number.isInteger(p.indice)||p.indice<0||!validText(p.texto,500,true)||["gancho","interesses","riscos","criterio"].some(k=>!validText(p[k],1000))||!Array.isArray(p.abordagens)||p.abordagens.length<1||p.abordagens.length>4)throw Error("Plano inválido");
  const q=critical.questoes.find(x=>x.id===p.questao_id),key=p.questao_id+"|"+p.origem+"|"+p.indice;
  if(!q||seen.has(key))throw Error("Questão ausente ou lacuna duplicada");seen.add(key);
  const text=(p.origem==="lacuna_declarada"?q.lacunas_declaradas:q.perguntas_de_investigacao)[p.indice];
  if(text!==p.texto)throw Error("Lacuna mudou ou não existe; selecione novamente");
  const types=new Set(),routes=p.abordagens.map(a=>{
   if(!exactKeys(a,["tipo","alvo","obstaculo","alternativa"])||!Object.hasOwn(investigationApproaches,a.tipo)||types.has(a.tipo)||["alvo","obstaculo","alternativa"].some(k=>!validText(a[k],500)))throw Error("Abordagem inválida ou repetida");
   types.add(a.tipo);const t=investigationApproaches[a.tipo];
   return {tipo:a.tipo,nome:t.nome,alvo_candidato:a.alvo||"A definir pelo mestre; nenhuma fonte ou vestígio localizado.",acao_candidata:t.acao,obstaculo_possivel:a.obstaculo||t.obstaculo,alternativa_candidata:a.alternativa||t.alternativa,criterio_de_registro:t.criterio,existencia_confirmada:false,resultado:null};
  });
  const refs=new Set(q.registros.flatMap(e=>e.sessao.trilhas));
  const context=catalog.comunidades.flatMap(c=>c.trilhas.filter(t=>refs.has(t.id)).map(t=>({trilha_id:t.id,comunidade:c.nome,nome:t.nome,ambiente:[...t.ambiente],pistas_candidatas:[...t.contenda.pistas],obstaculo_candidato:t.obstaculo,relacao_com_lacuna_confirmada:false})));
  return {id:"roteiro-"+(i+1),questao_id:q.id,titulo:q.titulo,pergunta_historica:q.pergunta,alvo:{origem:p.origem,indice:p.indice,texto:text},gancho_candidato:p.gancho||"Apresentar a dúvida aos personagens e verificar se desejam investigá-la.",interesses_a_investigar:p.interesses||"Consultar posições e interesses anotados sem presumir intenções.",riscos_possiveis:p.riscos||"Verificar acesso, consentimento, risco para fontes e preservação de vestígios.",criterio_especifico:p.criterio||"A definir pelo mestre antes de concluir a investigação.",base_documental:q.registros,relacoes_declaradas:q.relacoes_internas,contextos_tematicos:context,abordagens:routes,encerramentos_candidatos:[
   {tipo:"resposta_sustentada",condicao:"O mestre verifica evidências pertinentes ao critério e registra fontes e limites; não implica canonização."},
   {tipo:"resposta_parcial",condicao:"Parte da pergunta pode ser sustentada; explicitar o que permanece aberto."},
   {tipo:"inconclusiva",condicao:"Evidência insuficiente ou versões não distinguíveis; preservar a dúvida."},
   {tipo:"suspensa",condicao:"Risco, recusa, acesso insuficiente ou escolha dos participantes; não forçar continuidade."}
  ],resultado:null,evidencias_novas:[],canon:false};
 });
 return {formato:"carcaca-roteiros-investigacao-cviii",versao:"0.8.0",canon:false,aplicado_ao_ledger:false,uso:"interno_do_mestre",nota:"Planejamento, não evento. Fontes CVI mantêm classe, natureza e revisão; pistas temáticas e abordagens são possibilidades, não evidências descobertas.",roteiros};
}
function investigationMarkdown(doc){
 const lines=["# Roteiros de investigação da Carcaça","","USO INTERNO DO MESTRE · NÃO CANÔNICO",doc.nota];
 for(const r of doc.roteiros){
  lines.push("","## "+r.id+" — "+r.titulo,"Questão: "+r.pergunta_historica,"Lacuna ("+r.alvo.origem+"): "+r.alvo.texto,"","### Abertura de cena",r.gancho_candidato,"Interesses a investigar: "+r.interesses_a_investigar,"Riscos possíveis: "+r.riscos_possiveis,"","### Base documental existente");
  for(const e of r.base_documental){const a=e.analise_declarada,x=e.registro;lines.push("- "+x.id+" · "+x.classe+" · "+x.estado+" · "+e.sessao.natureza+" | "+x.fonte+": "+x.texto,"  Contexto: "+(x.contexto||"—")+" | Revisão: "+(x.revisao?.justificativa||"pendente"),"  Anotações do mestre: posição "+(a.posicao||"—")+"; interesses "+(a.interesses||"—")+"; dependência "+(a.dependencia||"—")+"; limites "+(a.limites||"—"));}
  lines.push("","Relações declaradas:",...r.relacoes_declaradas.map(x=>"- "+x.origem+" → "+x.destino+" | "+x.relacao+": "+x.justificativa),"","### Contexto temático opcional (pertinência não confirmada)");
  for(const t of r.contextos_tematicos)lines.push("- "+t.comunidade+" / "+t.nome+" ["+t.trilha_id+"]","  Pistas candidatas: "+t.pistas_candidatas.join(" | "),"  Obstáculo candidato: "+t.obstaculo_candidato);
  lines.push("","### Caminhos de investigação");
  for(const a of r.abordagens)lines.push("","#### "+a.nome,"Alvo candidato: "+a.alvo_candidato,"Ação: "+a.acao_candidata,"Obstáculo possível: "+a.obstaculo_possivel,"Alternativa: "+a.alternativa_candidata,"O que registrar: "+a.criterio_de_registro);
  lines.push("","### Encerramento",r.criterio_especifico,...r.encerramentos_candidatos.map(x=>"- "+x.tipo+": "+x.condicao),"","Resultado: em aberto. Nenhuma evidência nova estabelecida.");
 }
 return lines.join("\n")+"\n";
}

export {investigationApproaches,investigationOptions,buildInvestigation,investigationMarkdown};
