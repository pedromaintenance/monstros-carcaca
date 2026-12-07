async function browserChecks(){
 const out=[],test=async(nome,fn)=>{try{await fn();out.push({nome,passou:true})}catch(e){out.push({nome,passou:false,erro:String(e)})}},ok=(b,m="assertion")=>{if(!b)throw Error(m)},$=id=>{const n=document.getElementById(id);if(!n)throw Error("Elemento ausente: "+id);return n;},set=(id,val)=>{$(id).value=val;ok($(id).value===val,"Valor indisponível: "+id+" / "+val);$(id).dispatchEvent(new Event("change",{bubbles:true}));},click=id=>{const n=$(id);ok(!n.disabled,"Botão desabilitado: "+id);n.click();};
 const catalog=JSON.parse($("catalogo").textContent),links=JSON.parse($("links-ciii").textContent),e=consolidatedExample(catalog,links);
 let allow=true,blobs=[],prompts=[];
 const original={confirm:window.confirm,create:URL.createObjectURL,anchor:HTMLAnchorElement.prototype.click};
 window.confirm=m=>{prompts.push(m);return allow;};
 URL.createObjectURL=b=>{blobs.push(b);return original.create.call(URL,b);};
 HTMLAnchorElement.prototype.click=function(){if(!this.download)original.anchor.call(this);};
 const imp=async(id,o)=>{const n=$(id),d=new DataTransfer();d.items.add(new File([JSON.stringify(o)],"exercicio.json",{type:"application/json"}));n.files=d.files;await n.onchange();};
 const exported=async(id)=>{blobs=[];click(id);ok(blobs.length===1,"Blob não gerado");return JSON.parse(await blobs[0].text());};
 const eq=(a,b)=>ok(JSON.stringify(a)===JSON.stringify(b),"Objetos diferentes");
 try{
 await test("Inicialização e navegação",()=>{ok($("title").textContent.trim().length>0);ok(!$("cxi-json").disabled);const ids=[...document.querySelectorAll("[id]")].map(n=>n.id);ok(new Set(ids).size===ids.length);for(const a of document.querySelectorAll("#cxi-nav a"))ok(document.querySelector(a.getAttribute("href")));});
 await test("CI e CII: importar simulação e memória",async()=>{await imp("memory-import",e.simulacao);ok($("history").children.length===e.simulacao.estado.historico.length);await imp("memory-import",e.memoria);eq(await exported("memory-export"),e.memoria);});
 await test("CII: salvar e restaurar",async()=>{click("memory-save-local");await imp("memory-import",e.simulacao);click("memory-restore");eq(await exported("memory-export"),e.memoria);});
 await test("CIII e CIV: importar quadro e conferir resumo",async()=>{await imp("board-import",e.quadro);eq(await exported("board-export"),e.quadro);const d=await exported("dash-export");ok(d.indicadores_globais.sessoes===2&&d.indicadores_globais.aceitas_citadas===1);});
 await test("CIII: salvar e restaurar",async()=>{click("board-save");await imp("board-import",newBoard());click("board-restore");eq(await exported("board-export"),e.quadro);});
 await test("CV: selecionar snapshot explícito",async()=>{set("prep-community",catalog.comunidades.find(c=>c.trilhas.some(t=>t.id===e.trilhas[0])).id);set("prep-trail",e.trilhas[0]);set("prep-snapshot","sessao-1");click("prep-add");set("prep-title","Pauta de teste");click("prep-generate");const p=await exported("prep-json");ok(p.dossies[0].base.id==="sessao-1");});
 await test("CVI: importar e recusar relatório como integral",async()=>{await imp("chr-import",e.cronica);eq(await exported("chr-export"),e.cronica);await imp("chr-import",e.cronica_candidata);eq(await exported("chr-export"),e.cronica);});
 await test("CVI: salvar e restaurar",async()=>{click("chr-save");await imp("chr-import",newChronicle());click("chr-restore");eq(await exported("chr-export"),e.cronica);});
 await test("CVII: montar questão de fontes divergentes",async()=>{set("crit-title","Classificação");set("crit-question","Qual a finalidade?");set("crit-record","registro-2");click("crit-add");set("crit-record","registro-3");click("crit-add");set("crit-gaps","Conferir ficha");click("crit-save-question");click("crit-preview-btn");const c=await exported("crit-json");ok(c.questoes[0].pares[0].contradicao_declarada);});
 await test("CVIII: montar roteiro",async()=>{set("inv-question","questao-1");set("inv-gap","0");const check=$("inv-routes").querySelector("input[type=checkbox]");ok(check);check.click();click("inv-add");click("inv-generate");const p=await exported("inv-json");ok(p.roteiros.length===1&&p.roteiros[0].resultado===null);});
 await test("CIX: criar diário independente",async()=>{set("dia-title","Teste de navegador");set("dia-nature","exercicio");click("dia-start");ok((await exported("dia-export")).eventos.length===0);});
 await test("CXII: cancelar mutação CVI protege roteiro e diário",async()=>{set("chr-title","Não gravar");set("chr-nature","exercicio");allow=false;try{click("chr-session-add");ok(prompts.at(-1).includes("CVIII"));ok($("chr-title").value==="Não gravar");eq(await exported("chr-export"),e.cronica);ok((await exported("inv-json")).roteiros.length===1);ok((await exported("dia-export")).titulo==="Teste de navegador");}finally{allow=true;}});
 await test("CXII: cancelar inclusão de questão conserva roteiro",async()=>{set("crit-title","Questão adicional");set("crit-question","Outra?");set("crit-record","registro-2");click("crit-add");allow=false;try{click("crit-save-question");ok(prompts.at(-1).includes("CVIII"));ok($("crit-title").value==="Questão adicional");ok((await exported("inv-json")).roteiros.length===1);}finally{allow=true;}});
 await test("CXII: confirmar alteração CVI limpa apenas roteiro",async()=>{click("chr-session-add");ok($("inv-json").disabled);ok((await exported("dia-export")).titulo==="Teste de navegador");});
 await test("CIX: tentativa e achado via formulário",async()=>{set("dia-kind","tentativa");set("dia-f-route","documental");set("dia-f-source","Ficha");set("dia-f-text","Consulta");set("dia-f-state","consultada");set("dia-f-limits","Cópia");click("dia-add");set("dia-kind","achado");set("dia-f-attempt","diario-1");set("dia-f-state","documento");set("dia-f-source","Ficha");set("dia-f-text","Marca declarada");set("dia-f-limits","Original ausente");click("dia-add");ok((await exported("dia-export")).eventos.length===2);});
 await test("CX: revisão exige ressalva",async()=>{click("tx-start");set("tx-item","diario-2");set("tx-decision","candidata");set("tx-reason","Revisão");click("tx-review");ok((await exported("tx-export")).revisoes.length===0);set("tx-caveat","Não confirma autenticidade");click("tx-review");ok((await exported("tx-json")).contribuicoes.length===1);});
 await test("CIX e CX: importar, salvar e restaurar integrais",async()=>{await imp("dia-import",e.diario);eq(await exported("dia-export"),e.diario);click("dia-save");await imp("tx-import",e.transmissao);eq(await exported("tx-export"),e.transmissao);click("tx-save");click("dia-restore");click("tx-restore");eq(await exported("dia-export"),e.diario);eq(await exported("tx-export"),e.transmissao);});
 if(document.getElementById("editorial-panel")){
 await test("CXIII: oficina recupera questões e rascunhos sem alterar CIX/CX",async()=>{
  await imp("chr-import",e.cronica);
  set("crit-title","Questão de teste");set("crit-question","Qual a finalidade?");set("crit-record","registro-2");click("crit-add");set("crit-gaps","Conferir ficha");click("crit-save-question");
  set("inv-question","questao-1");set("inv-gap","0");$("inv-routes").querySelector("input[type=checkbox]").click();click("inv-add");
  set("crit-title","Rascunho incompleto");set("crit-record","registro-3");click("crit-add");set("inv-hook","Gancho ainda em edição");
  const before=await exported("ed-export"),diaryBefore=await exported("dia-export"),txBefore=await exported("tx-export");
  ok(before.questoes.length===1&&before.roteiros.length===1&&before.rascunho_critico.titulo==="Rascunho incompleto"&&before.rascunho_investigacao.gancho==="Gancho ainda em edição");
  click("ed-save");set("crit-title","Alteração local");allow=false;try{click("ed-restore");ok($("crit-title").value==="Alteração local");}finally{allow=true;}
  click("ed-restore");eq(await exported("ed-export"),before);
  await imp("ed-import",before);eq(await exported("ed-export"),before);
  eq(await exported("dia-export"),diaryBefore);eq(await exported("tx-export"),txBefore);
  await imp("ed-import",{...before,canon:true});eq(await exported("ed-export"),before);
 });
 await test("CXIII: repetição de fonte opt-in e troca de sessão",async()=>{
  await imp("chr-import",e.cronica);set("chr-session","cronica-sessao-1");set("chr-kind","testemunho");set("chr-source","Fonte fictícia");set("chr-text","Primeiro relato");$("chr-repeat-source").click();click("chr-record-add");ok($("chr-kind").value==="testemunho"&&$("chr-source").value==="Fonte fictícia"&&$("chr-text").value==="");
  set("chr-title","Outra sessão");set("chr-nature","exercicio");click("chr-session-add");ok(!$("chr-repeat-source").checked&&$("chr-kind").value===""&&$("chr-source").value==="");
 });
 }
 await test("Sem transbordamento horizontal da página",()=>ok(document.documentElement.scrollWidth<=innerWidth+2,"scrollWidth="+document.documentElement.scrollWidth+" viewport="+innerWidth));
 }finally{window.confirm=original.confirm;URL.createObjectURL=original.create;HTMLAnchorElement.prototype.click=original.anchor;}
 return out;
}
