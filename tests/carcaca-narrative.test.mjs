import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {buildCatalog,classifyFixture,startScenario,choices,applyChoice,replay,undo,exportScenario,fixtureActions} from "../src/carcaca-narrative.mjs";
const read=p=>JSON.parse(readFileSync(new URL("../"+p,import.meta.url),"utf8"));
const index=read("data/propostas/a-carcaca-em-movimento-ciclo100.json"),catalog=buildCatalog(index,...["data/propostas/o-que-o-povo-precisa-ciclo94.json","data/propostas/o-que-o-povo-contesta-ciclo99.json","data/propostas/o-que-o-povo-transforma-ciclo95.json","data/propostas/o-que-o-povo-transporta-ciclo97.json"].map(read));
function runTests(index,catalog){
 const trials=catalog.comunidades.flatMap(c=>c.trilhas),by=new Map(trials.map(t=>[t.id,t])),results=[];
 function test(name,fn){try{fn();results.push({nome:name,passou:true});}catch(e){results.push({nome:name,passou:false,erro:String(e)});}}
 function assert(ok,msg="assertion"){if(!ok)throw Error(msg);}
 function throws(fn){let yes=false;try{fn()}catch{yes=true}assert(yes,"deveria rejeitar");}
 test("Cobertura: 16 comunidades e 32 trilhas",()=>assert(catalog.comunidades.length===16&&trials.length===32&&by.size===32));
 for(const f of index.modelo_experimental.cenarios)test("Regressão C: "+f.nome,()=>{const t=by.get(f.trilha_id);assert(classifyFixture(f.entrada)===f.esperado);assert(replay(t,fixtureActions(f.entrada)).resultado===f.esperado);});
 const local=["ativar","livre","autorizar","local","conferir","validar_solucao","acordar","sem_transferencia","executar","atender"],commercial=["ativar","livre","autorizar","comercial","conferir","oferta_viavel","validar_solucao","acordar","transferir","executar","receber","atender"];
 for(const t of trials){
  test("Caminho local: "+t.id,()=>{const s=replay(t,local);assert(s.resultado==="atendimento_sintetico"&&s.evento_real===false&&!s.historico.some(h=>h.etapa==="oferta"||h.etapa==="recebimento"));assert(exportScenario(s,t).canon===false);});
  test("Caminho comercial: "+t.id,()=>{const s=replay(t,commercial);assert(s.resultado==="atendimento_sintetico"&&s.historico.length===12);assert(undo(s,t).etapa==="criterio");});
 }
 const t=trials[0],s=startScenario(t),before=JSON.stringify(s),next=applyChoice(s,t,"ativar");
 test("Imutabilidade",()=>{assert(JSON.stringify(s)===before&&next.historico.length===1);});
 test("Rejeitar salto de etapa",()=>throws(()=>applyChoice(s,t,"atender")));
 test("Rejeitar troca de trilha",()=>throws(()=>applyChoice(next,trials[1],"livre")));
 test("Rejeitar escolha após encerramento",()=>throws(()=>applyChoice(replay(t,["nao_ativar"]),t,"ativar")));
 test("Recusar exportação de estado adulterado",()=>throws(()=>exportScenario({...next,resultado:"atendimento_sintetico"},t)));
 test("Proteção prevalece sobre negociação",()=>assert(replay(t,["ativar","proteger"]).resultado==="protecao_sem_mediacao_imposta"));
 test("Adiar sem ativar compra",()=>assert(replay(t,["ativar","livre","autorizar","adiar"]).resultado==="adiada_ou_recusada"));
 test("Receber não satisfaz automaticamente",()=>assert(replay(t,commercial.slice(0,-1)).etapa==="criterio"));
 test("Replay determinístico e desfazer",()=>{const full=replay(t,local);assert(JSON.stringify(full)===JSON.stringify(replay(t,local)));assert(undo(full,t).etapa==="criterio");});
 test("Recebimento pendente interrompe resolução",()=>assert(replay(t,[...commercial.slice(0,-2),"nao_receber"]).resultado==="recebimento_pendente"));
 return results;
}
for(const r of runTests(index,catalog))test(r.nome,()=>assert.equal(r.passou,true,r.erro));
test("HTML contém exatamente o motor e catálogo derivados",()=>{const html=readFileSync(new URL("../exemplos/laboratorio-narrativo-ci.html",import.meta.url),"utf8");const source=readFileSync(new URL("../src/carcaca-narrative.mjs",import.meta.url),"utf8");assert.equal(html.split('<script id="motor-ci">\\n'.replace('\\n','\n'))[1].split('\n</script>')[0],source.split('\n\nexport {')[0]);assert.deepEqual(JSON.parse(html.split('<script type="application/json" id="catalogo">')[1].split('</script>')[0]),catalog);});
