import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as core from "../src/carcaca-narrative.mjs";
import * as memory from "../src/carcaca-narrative-memory.mjs";
import * as board from "../src/carcaca-narrative-continuity.mjs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const html=read("exemplos/laboratorio-narrativo-ciii.html"),base=read("exemplos/laboratorio-narrativo-cii.html"),index=JSON.parse(read("data/propostas/a-carcaca-em-movimento-ciclo100.json")),rec=JSON.parse(read("data/propostas/o-que-o-povo-reaproveita-ciclo96.json"));
const getCatalog=h=>JSON.parse(h.split('<script type="application/json" id="catalogo">')[1].split("</script>")[0]);
const catalog=getCatalog(base),links=board.buildLinks(index,rec,catalog,[
  [
    "corujas",
    1,
    2,
    "oficio",
    "O desenho de uma bancada pode orientar avaliação do gaveteiro; não comprova disponibilidade de ferragens nem recuperação."
  ],
  [
    "toldas",
    2,
    1,
    "material",
    "Retalhos avaliados podem sugerir alternativas de separação, sem presumir adequação à cestaria ou propriedade."
  ],
  [
    "no",
    2,
    1,
    "organizacao",
    "Um acordo de uso de bancada pode orientar a preparação de módulos, sem conferir prioridade, crédito ou direito automático."
  ],
  [
    "gemas",
    1,
    2,
    "oficio",
    "Ensaios de superfícies opacas podem informar a apresentação de ornamentos; não demonstram emissão luminosa."
  ],
  [
    "raizes",
    1,
    2,
    "material",
    "A avaliação de origem de suportes inertes pode orientar escolha de outro apoio; adequação individual precisa de avaliação própria."
  ],
  [
    "velorio",
    1,
    2,
    "autoria",
    "O consentimento sobre uma moldura pode suscitar revisão da seleção de obras; autorização de suporte não inclui imagem."
  ],
  [
    "sobrenomes",
    1,
    2,
    "guarda",
    "O diálogo sobre acabamentos independentes pode informar negociação de baú particular, sem transferir direitos ou acesso ao conteúdo."
  ],
  [
    "limo",
    1,
    2,
    "autoria",
    "A escolha de meio para a voluta pode suscitar apresentação de versões separadas, sem implicar devoção ou permissão de atribuição."
  ],
  [
    "corais",
    1,
    2,
    "material",
    "Uma composição inerte pode inspirar suporte de reprodução; verificar origem, meio e autorização sem extrair coral vivo."
  ],
  [
    "mascaras",
    2,
    1,
    "trabalho",
    "Avaliação de bastidor pode afetar planejamento de revestimentos; não implica liberação, trabalho gratuito ou prazo."
  ],
  [
    "forjas",
    1,
    2,
    "informacao",
    "Uma decisão de condição específica pode orientar campos do quadro; o quadro não libera componentes nem substitui parecer."
  ],
  [
    "panela",
    2,
    1,
    "cuidado",
    "A discussão sobre adequação de utensílios pode motivar consulta a visitantes sobre apoio, sem concluir aptidão de bancos."
  ],
  [
    "porto",
    1,
    2,
    "informacao",
    "Distinguir avaliação e recebimento pode orientar separação entre relato e evidência de origem, sem certificar procedência."
  ],
  [
    "pupilas",
    1,
    2,
    "liberdade",
    "Um acordo de disposição sem hierarquia pode inspirar apresentação da fábula, sem obrigar crença ou comprovar profecia."
  ],
  [
    "rasuras",
    1,
    2,
    "informacao",
    "A comparação autorizada pode orientar escolha de suporte de leitura, sem conceder acesso a textos privados."
  ],
  [
    "favor",
    2,
    1,
    "liberdade",
    "Uma proposta recusável pode orientar negociação de assentos, sem gerar dívida, favor, título ou privilégio."
  ]
]);
function runBoardTests(api,catalog,links,index){
 const {newBoard,deriveBoard,recordSession,proposeContinuity,reviewContinuity,parseBoard,availableContinuities,findTrail,replay,exportScenario,fixtureActions}=api,results=[];
 const ok=(x,m="assertion")=>{if(!x)throw Error(m)},eq=(a,b)=>ok(JSON.stringify(a)===JSON.stringify(b),"Divergência"),throws=fn=>{let t=false;try{fn()}catch{t=true}ok(t,"Deveria rejeitar")};
 const test=(nome,fn)=>{try{fn();results.push({nome,passou:true})}catch(e){results.push({nome,passou:false,erro:String(e)})}};
 const local=["ativar","livre","autorizar","local","conferir","validar_solucao","acordar","sem_transferencia","executar","atender"];
 const sim=(id,a=local)=>{const t=findTrail(catalog,id);return exportScenario(replay(t,a),t)};
 const L=links[0],A=sim(L.origem),B=sim(L.destino),empty=newBoard(),s=recordSession(empty,A,"Origem","",[],catalog,links),p=proposeContinuity(s,"sessao-1",L.id,"Possibilidade de continuidade",catalog,links),r=reviewContinuity(p,"proposta-2","aceita","Aceite editorial do mestre",catalog,links),done=recordSession(r,B,"Destino","",["proposta-2"],catalog,links);
 for(const l of links)test("Vínculo completo "+l.id,()=>{let b=recordSession(newBoard(),sim(l.origem),"Origem","",[],catalog,links);b=proposeContinuity(b,"sessao-1",l.id,"Hipótese",catalog,links);b=reviewContinuity(b,"proposta-2","aceita","Revisão",catalog,links);b=recordSession(b,sim(l.destino),"Destino","",["proposta-2"],catalog,links);const d=deriveBoard(b,catalog,links);ok(d.sessoes.length===2&&d.propostas[0].destino===l.destino&&d.sessoes[1].continuidades[0]==="proposta-2");eq(parseBoard(JSON.stringify(b),catalog,links),b);});
 for(const f of index.modelo_experimental.cenarios)test("Regressão C "+f.nome,()=>{const v=sim(f.trilha_id,fixtureActions(f.entrada)),b=recordSession(newBoard(),v,"Teste","",[],catalog,links);ok(deriveBoard(b,catalog,links).sessoes[0].simulacao.estado.resultado===f.esperado);});
 test("Quadro vazio válido",()=>eq(deriveBoard(empty,catalog,links).board,empty));
 test("Imutabilidade",()=>ok(empty.eventos.length===0&&s.eventos.length===1&&p.eventos.length===2));
 test("Aceite não modifica snapshot",()=>{eq(deriveBoard(r,catalog,links).sessoes[0].simulacao,A);eq(deriveBoard(done,catalog,links).sessoes[1].simulacao,B);});
 test("Pendente não é elegível",()=>ok(availableContinuities(p,L.destino,catalog,links).length===0));
 test("Aceita somente no destino",()=>ok(availableContinuities(r,L.destino,catalog,links).length===1&&availableContinuities(r,L.origem,catalog,links).length===0));
 test("Sessão não pode citar pendência",()=>throws(()=>recordSession(p,B,"Destino","",["proposta-2"],catalog,links)));
 test("Sessão não pode citar proposta rejeitada",()=>throws(()=>recordSession(reviewContinuity(p,"proposta-2","rejeitada","Recusa",catalog,links),B,"Destino","",["proposta-2"],catalog,links)));
 test("Referência de destino incorreta",()=>throws(()=>recordSession(r,A,"Errado","",["proposta-2"],catalog,links)));
 test("Referência duplicada",()=>throws(()=>recordSession(r,B,"Duplicado","",["proposta-2","proposta-2"],catalog,links)));
 test("Proposta duplicada",()=>throws(()=>proposeContinuity(p,"sessao-1",L.id,"Outra",catalog,links)));
 test("Sessão inexistente",()=>throws(()=>proposeContinuity(empty,"sessao-1",L.id,"Outra",catalog,links)));
 test("Origem incompatível",()=>throws(()=>proposeContinuity(recordSession(empty,B,"Destino","",[],catalog,links),"sessao-1",L.id,"Outra",catalog,links)));
 test("Origem em andamento",()=>throws(()=>proposeContinuity(recordSession(empty,sim(L.origem,["ativar"]),"Parcial","",[],catalog,links),"sessao-1",L.id,"Outra",catalog,links)));
 test("Origem não ativada",()=>throws(()=>proposeContinuity(recordSession(empty,sim(L.origem,["nao_ativar"]),"Não ativada","",[],catalog,links),"sessao-1",L.id,"Outra",catalog,links)));
 test("Sessão vazia recusada",()=>throws(()=>recordSession(empty,sim(L.origem,[]),"Vazia","",[],catalog,links)));
 test("Revisão final não sobrescreve",()=>throws(()=>reviewContinuity(r,"proposta-2","rejeitada","Outra",catalog,links)));
 test("Revisão sem justificativa",()=>throws(()=>reviewContinuity(p,"proposta-2","aceita"," ",catalog,links)));
 test("Canon recusado",()=>throws(()=>deriveBoard({...done,canon:true},catalog,links)));
 test("Snapshot adulterado recusado",()=>throws(()=>recordSession(empty,{...A,estado:{...A.estado,resultado:"resolucao_parcial"}},"X","",[],catalog,links)));
 test("Ordem de evento adulterada",()=>throws(()=>deriveBoard({...done,eventos:done.eventos.map((e,i)=>i===0?{...e,ordem:2}:e)},catalog,links)));
 test("Referência futura recusada",()=>throws(()=>deriveBoard({...done,eventos:[{...done.eventos[0],continuidades:["proposta-2"]},...done.eventos.slice(1)]},catalog,links)));
 test("Tipo de evento desconhecido",()=>throws(()=>deriveBoard({...empty,eventos:[{tipo:"canonizar",ordem:1}]},catalog,links)));
 test("Campo extra recusado",()=>throws(()=>deriveBoard({...done,extra:true},catalog,links)));
 test("Vínculo desconhecido",()=>throws(()=>proposeContinuity(s,"sessao-1","ausente","Hipótese",catalog,links)));
 test("Nota longa recusada",()=>throws(()=>recordSession(empty,A,"X","a".repeat(501),[],catalog,links)));
 test("Limite de 32 sessões",()=>{let b=empty;for(let i=0;i<32;i++)b=recordSession(b,A,"S"+i,"",[],catalog,links);throws(()=>recordSession(b,A,"Excesso","",[],catalog,links));});
 test("Arquivo excessivo",()=>throws(()=>parseBoard(" ".repeat(1000001),catalog,links)));
 test("JSON inválido",()=>throws(()=>parseBoard("{",catalog,links)));
 return results;
}
for(const r of runBoardTests({...core,...memory,...board},catalog,links,index))test(r.nome,()=>assert.equal(r.passou,true,r.erro));
test("Paridade HTML e vínculos",()=>{assert.deepEqual(getCatalog(html),catalog);assert.deepEqual(JSON.parse(html.split('<script type="application/json" id="links-ciii">')[1].split("</script>")[0]),links);assert.equal(html.split('<script id="motor-ciii">\n')[1].split("\n</script>")[0],read("src/carcaca-narrative-continuity.mjs").split("\n\nexport {")[0].split("\n\n").slice(1).join("\n\n"));});
test("Sintaxe de interface",()=>assert.doesNotThrow(()=>new Function(html.split('<script id="ui-ciii">\n')[1].split("\n</script>")[0])));
