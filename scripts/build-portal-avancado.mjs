import fs from 'node:fs/promises';import {buildPortalShell} from './build-portal-shell.mjs';import {writeProfiles} from './build-perfis-candidatos.mjs';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import Ajv from 'ajv';
import {build} from 'esbuild';
const out=process.argv[2];if(!out)throw Error('Informe saída');
const base='/monstros-carcaca/',repo='https://github.com/pedromaintenance/monstros-carcaca/blob/main/';
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const write=async(p,s)=>{await fs.mkdir(path.dirname(p),{recursive:true});await fs.writeFile(p,s)};
const json=(p,d)=>write(p,JSON.stringify(d,null,2)+'\n');
const e=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const str=x=>typeof x==='string'?x:Array.isArray(x)?x.filter(v=>typeof v==='string').join('; '):'';
const md=new MarkdownIt({html:false,linkify:false,typographer:false});
const anchors=new Map();const oldOpen=md.renderer.rules.heading_open;
md.renderer.rules.heading_open=(tokens,i,opts,env,self)=>{const t=tokens[i+1].content;const slug=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'secao';const n=(anchors.get(slug)||0)+1;anchors.set(slug,n);const id=slug+(n>1?'-'+n:'');tokens[i].attrSet('id',id);env.toc?.push({title:t,id,level:tokens[i].tag});return '<span id="linha-'+(tokens[i].map[0]+1)+'"></span>'+(oldOpen?oldOpen(tokens,i,opts,env,self):self.renderToken(tokens,i,opts))};
const originalFence=md.renderer.rules.fence;md.renderer.rules.fence=(tokens,i,opts,env,self)=>tokens[i].info.trim()==='mermaid'?'<pre class="mermaid">'+e(tokens[i].content)+'</pre>':originalFence(tokens,i,opts,env,self);
const shell=(title,body)=>'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+e(title)+' | Carcaça</title><link rel="stylesheet" href="'+base+'portal.css"><link rel="stylesheet" href="'+base+'avancado.css"></head><body><header><a class="brand" href="'+base+'">◈ CARCAÇA</a><nav><a href="'+base+'academia/">Academia</a><a href="'+base+'biblioteca/">Biblioteca</a><a href="'+base+'busca/">Busca global</a><a href="'+base+'enciclopedia/inicio/">Enciclopédia</a><a href="'+base+'atlas/">Atlas</a></nav></header><main data-pagefind-body id="main">'+body+'</main><footer>Acervo público · estatuto das fontes preservado.</footer><script type="module" src="'+base+'assets/reader.js"></script></body></html>';
const catalog=await read(path.join(out,'biblioteca/catalogo.json'));
const readme=await fs.readFile('README.md','utf8');
const roman=s=>{const v={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};return [...s].reduce((n,x,i)=>n+(v[x]<(v[s[i+1]]||0)?-v[x]:v[x]),0)};
const lines=readme.split('\n');
// Só referências de ciclos editoriais LII em diante, em diretórios explicitamente autorizados.
for(let i=0;i<lines.length;i++){const m=lines[i].match(/^## Ciclo ([IVXLCDM]+) — (.+)$/);if(!m)continue;const n=roman(m[1]);if(n<52||catalog.entries.some(x=>x.cycle===n))continue;const para=lines.slice(i+1).find(x=>x.trim())||'';const doc=para.match(/\]\((docs\/[A-Za-z0-9_.-]+\.md)\)/)?.[1],data=para.match(/\]\((data\/propostas\/[A-Za-z0-9_.-]+\.json)\)/)?.[1];if(!doc||!data||/segredo|primordial|campanha/i.test(doc+data))continue;const d=await read(data);if(d.aprovacao_autoral!==false||d.altera_canon!==false)continue;catalog.entries.push({cycle:n,roman:m[1],title:m[2],theme:'Sociedades e literatura',summary:para.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|`/g,''),communities:(d.comunidades||[]).map(c=>c.nome||c.titulo).filter(Boolean),source:repo+doc,reader:null});}
catalog.entries.sort((a,b)=>a.cycle-b.cycle);
const ajv=new Ajv();const validate=ajv.compile({type:'object',required:['entries'],properties:{entries:{type:'array',items:{type:'object',required:['cycle','title','source','communities','summary'],properties:{cycle:{type:'integer',minimum:52},title:{type:'string'},source:{type:'string',pattern:'^https://github\\.com/pedromaintenance/monstros-carcaca/blob/main/docs/'},communities:{type:'array',items:{type:'string'}},summary:{type:'string'}}}}}});
if(!validate(catalog))throw Error(JSON.stringify(validate.errors));
if(new Set(catalog.entries.map(x=>x.cycle)).size!==catalog.entries.length)throw Error('Ciclos duplicados');
for(const row of catalog.entries){const p=row.source.slice(repo.length);if(!/^docs\/[A-Za-z0-9_.-]+\.md$/.test(p)||/segredo|primordial|campanha/i.test(p))throw Error('Fonte não autorizada: '+p);
 // Full text only from the previously published readers; earlier/later cycles get searchable summaries.
 const full=[85,122,123,124,125,126,127,128,129,130].includes(row.cycle);
 const content=full?await fs.readFile(p,'utf8'):row.summary+'\n\n**Leitura integral:** consulte a fonte original.';
 anchors.clear();const env={toc:[]},html=md.render(content,env);
 row.reader='./leituras/'+row.cycle+'.html';row.full=full;
 const toc=env.toc.length?'<details class="panel"><summary>Sumário</summary>'+env.toc.map(t=>'<div class="toc-'+t.level+'"><a href="#'+e(t.id)+'">'+e(t.title)+'</a></div>').join('')+'</details>':'';
 await write(path.join(out,'biblioteca',row.reader),shell('Ciclo '+row.roman+' — '+row.title,'<p><a href="../">← Biblioteca</a></p><div class="eyebrow">Ciclo '+e(row.roman)+' · proposta editorial</div><h1>'+e(row.title)+'</h1><p>'+ (full?'Leitura integral renderizada.':'Ficha de leitura e resumo editorial.')+' <a href="'+e(row.source)+'">Fonte original</a>.</p>'+toc+'<article class="prose">'+html+'</article>'));
}
await json(path.join(out,'biblioteca/catalogo.json'),catalog);
const atlas=await read('data/atlas/atlas-base-superficie-v0.1.json'),hist=await read('data/atlas/redes-historicas-ciclo33.json'),creatures=await read('dist/carcaca/creatures.json'),settlements=await read('dist/carcaca/settlements.json'),peoples=(await read('data/povos_carcaca.json')).povos,places=(await read('data/lugares_carcaca.json')).lugares,factions=(await read('data/faccoes_carcaca.json')).faccoes,chart=await read('data/atlas/carta-cartografica-ciclo38.json');
const entities=[];
function add(id,name,type,status,description,source){if(!id||!name||entities.some(x=>x.id===id))return;entities.push({id,name,type,status:status||'não especificado',description:description||'',source:repo+source,slug:id.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-')})}
for(const s of atlas.setores)add('setor:'+s.id,s.nome,'Setor','síntese documental',s.orientacao+' · '+s.cultura_de_referencia,'data/atlas/atlas-base-superficie-v0.1.json');
for(const s of peoples)add(s.id,s.nome,'Povo',s.status,str(s.observacao),'data/povos_carcaca.json');
for(const s of places)add(s.id,s.nome,'Lugar',s.estado,str(s.tipo),'data/lugares_carcaca.json');
for(const s of factions)add(s.id,s.nome,'Facção',s.status_nome,str(s.observacao),'data/faccoes_carcaca.json');
for(const s of settlements)add(s.id,s.nome,'Assentamento',s.estado,str(s.fatos?.posicao),'dist/carcaca/settlements.json');
for(const s of creatures)add(s.id,s.nome,'Criatura',s.estado,str(s.tipo_carcaca),'dist/carcaca/creatures.json');
const edges=[];for(const n of hist.redes){add(n.id,n.titulo,'Rede',n.estado,n.descricao,'data/atlas/redes-historicas-ciclo33.json');for(const s of n.setores)if(entities.some(x=>x.id==='setor:'+s))edges.push({source:n.id,target:'setor:'+s,label:n.tipo})}
for(const s of hist.esferas){add(s.id,s.titulo,'Esfera de poder',s.estado,s.descricao,'data/atlas/redes-historicas-ciclo33.json');if(entities.some(x=>x.id==='setor:'+s.setor))edges.push({source:s.id,target:'setor:'+s.setor,label:s.forma})}
for(const row of catalog.entries)for(const name of row.communities){const id='proposta:'+name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');add(id,name,'Comunidade proposta','não homologada','Referência no ciclo '+row.roman+'. Nome de índice; identidade e localização em revisão.',row.source.slice(repo.length))}
const glossary=await read('site/academia/glossario.json');const publicIndex=await read('data/lore/hack-carcaca-dw-indice-tematico.json');for(const g of glossary.filter(x=>x.entity.startsWith('lore-hack:'))){const x=publicIndex.entradas.find(r=>r.id===g.entity);if(!x||x.integracao!=='referencia_sem_mutar_canonico'||g.source!=='data/lore/hack-carcaca-dw-indice-tematico.json'||g.title!==x.nome||g.description!==x.descricao)throw Error('Referência de glossário inválida: '+g.entity);add(x.id,x.nome,x.tipo,'manuscrito em revisão',x.descricao+' (p. '+x.paginas.join(', ')+')',g.source)}
const entitySchema=ajv.compile({type:'array',items:{type:'object',required:['id','name','type','status','description','source','slug'],properties:{id:{type:'string'},name:{type:'string'},type:{type:'string'},status:{type:'string'},description:{type:'string'},source:{type:'string'},slug:{type:'string'}}}});if(!entitySchema(entities))throw Error(JSON.stringify(entitySchema.errors));
if(new Set(entities.map(x=>x.slug)).size!==entities.length)throw Error('Slug duplicado');
await json(path.join(out,'assets','entities.json'),entities);
await json(path.join(out,'assets','graph.json'),{nodes:entities.filter(n=>edges.some(e=>e.source===n.id||e.target===n.id)),edges});
await json(path.join(out,'assets','creatures.json'),creatures.map(c=>({id:c.id,name:c.nome,type:c.tipo_carcaca,status:c.estado,category:c.categoria,habitat:c.ecologia?.habitat||'Não informado',nd:c.dnd5e?.nd??null,pv:c.dungeon_world?.estatisticas?.pv??null,armadura:c.dungeon_world?.estatisticas?.armadura??null,dano:c.dungeon_world?.estatisticas?.dano??null,dwStatus:c.dungeon_world?.estado||'Não informado'})));
await json(path.join(out,'assets','timeline.json'),hist.cronologia.map(x=>({id:x.id,year:x.ano_ec,title:x.titulo,note:x.nota,source:x.paginas})));
await json(path.join(out,'assets','sectors.json'),atlas.setores.map(s=>({id:s.id,name:s.nome,orientation:s.orientacao,power:s.poder_referencia})));
await json(path.join(out,'assets','map-rules.json'),chart.marcos.map(m=>({title:m.rotulo,rule:m.desenho_permitido,classification:m.classe})));
for(const lesson of new Set(glossary.map(g=>g.lesson))){const [c,l]=lesson.split('/');const p=path.join(out,'academia',c,'index.html');let s=await fs.readFile(p,'utf8');const anchor='id="'+l+'"';if(!s.includes(anchor))throw Error('Aula de glossário ausente: '+lesson);const end=s.indexOf('</h2>',s.indexOf(anchor));if(end<0)throw Error('Cabeçalho ausente');const links=glossary.filter(g=>g.lesson===lesson).map(g=>{const n=entities.find(n=>n.id===g.entity);if(!n)throw Error('Verbete ausente: '+g.entity);return '<a href="'+base+'enciclopedia/entidades/'+n.slug+'/">'+e(g.title)+'</a>'});s=s.slice(0,end+5)+'<p><strong>Verbetes:</strong> '+links.join(' · ')+'</p>'+s.slice(end+5);await write(p,s)}
const wiki='portal-wiki/src/content/docs/entidades';await fs.rm(wiki,{recursive:true,force:true});await fs.mkdir(wiki,{recursive:true});
for(const n of entities){const clean=s=>String(s).replace(/[<>\[\]{}]/g,'');await write(path.join(wiki,n.slug+'.md'),'---\ntitle: '+JSON.stringify(n.name)+'\ndescription: '+JSON.stringify(n.type+' · '+n.status)+'\n---\n\n**Categoria:** '+clean(n.type)+'\n\n**Estatuto:** '+clean(n.status)+'\n\n'+clean(n.description)+'\n\n'+glossary.filter(g=>g.entity===n.id).map(g=>{const [c,l]=g.lesson.split('/');return '[Estudar na Academia]('+base+'academia/'+c+'/#'+l+')\n\n'}).join('')+'[Consultar fonte]('+n.source+') · [Voltar ao portal]('+base+')\n');}
const game=JSON.parse(await fs.readFile('node_modules/@iconify-json/game-icons/icons.json','utf8'));const gi=game.icons['dragon-head'];if(gi){await write(path.join(out,'assets','dragon.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(gi.width||game.width||512)+' '+(gi.height||game.height||512)+'" fill="#dcb980">'+gi.body+'</svg>')}
await fs.copyFile('node_modules/lucide-static/icons/book-open.svg',path.join(out,'assets','book.svg'));
for(const [src,dest] of [['leaflet/dist/leaflet.css','leaflet.css'],['tabulator-tables/dist/css/tabulator_midnight.min.css','tabulator.css'],['vis-timeline/styles/vis-timeline-graph2d.min.css','timeline.css']])await fs.copyFile('node_modules/'+src,path.join(out,'assets',dest));
await fs.cp('node_modules/leaflet/dist/images',path.join(out,'assets','images'),{recursive:true});
await fs.cp('node_modules/openseadragon/build/openseadragon/images',path.join(out,'assets','osd'),{recursive:true});
await fs.cp('node_modules/h5p-standalone/dist',path.join(out,'assets','h5p'),{recursive:true});
await build({entryPoints:{explore:'portal-src/explore.mjs',study:'portal-src/study.mjs',reader:'portal-src/reader.mjs',painel:'portal-src/painel.mjs'},outdir:path.join(out,'assets'),bundle:true,format:'esm',platform:'browser',target:'es2022',minify:true,logLevel:'info'});
await writeProfiles(out);
// Search explicitly selected public portal pages only; do not index pre-existing Atlas or arbitrary files.
for(const p of ['index.html','academia/index.html','academia/fundamentos/index.html','academia/geografia/index.html','academia/historia/index.html','academia/politica/index.html','academia/sociedades/index.html','academia/literatura/index.html','academia/bestiario/index.html','academia/cosmologia/index.html','academia/magia/index.html','academia/etnologia/index.html','academia/economia/index.html','academia/prosopografia/index.html','academia/avaliacao/index.html','academia/glossario/index.html','academia/oficina/index.html','academia/regioes/index.html','academia/catalogo-criaturas/index.html','biblioteca/index.html','biblioteca/vozes/index.html','regioes/index.html','cronologia/index.html','busca/index.html','explorar/index.html','estudos/index.html']){const dest=path.join(out,p);let s=await fs.readFile(dest,'utf8');s=s.replace(/<main(?=[ >])/,'<main data-pagefind-body').replace(/<main data-pagefind-body data-pagefind-body/,'<main data-pagefind-body');await write(dest,s)}
await buildPortalShell(out,catalog);
console.log('Portal:',catalog.entries.length,'ciclos,',entities.length,'verbetes,',edges.length,'relações documentais,',creatures.length,'fichas de curadoria');
