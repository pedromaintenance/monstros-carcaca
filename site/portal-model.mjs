export const ROOT='/monstros-carcaca/';
export const VERSION='0.8';
export const groups=[
 {title:'Começar',links:[['','Portal','Início e atalhos','home'],['academia/','Academia','Doze disciplinas e simulados','book'],['academia/painel/','Meu aprendizado','Progresso, histórico e backup','chart'],['academia/oficina/','Oficina','Sessões guiadas e busca nas aulas','compass']]},
 {title:'Estudar',links:[['academia/avaliacao/','Oráculo','Avaliação cumulativa e adaptativa','spark'],['estudos/','Flashcards','Repetição espaçada FSRS','cards'],['academia/glossario/','Glossário','Termos e referências','scroll']]},
 {title:'Explorar o mundo',links:[['biblioteca/','Biblioteca','Dossiês e ciclos','library'],['biblioteca/vozes/','Antologia','Contos e cantigas','music'],['enciclopedia/inicio/','Enciclopédia','Verbetes e fontes','book'],['academia/regioes/','Comparar setores','Onze setores e lacunas','map'],['regioes/','Regiões','Visão regional','map'],['cronologia/','Cronologia','Marcos históricos','clock'],['academia/catalogo-criaturas/','Criaturas','Perfis e variantes','dragon'],['explorar/','Atlas vivo','Visualizações e bestiário','compass'],['atlas/','Atlas original','Pode conter spoilers','map']]},
 {title:'Consulta',links:[['busca/','Busca global','Busca de texto Pagefind','search']]}
];
export const courses=[['fundamentos','Fundamentos'],['geografia','Geografia'],['historia','História'],['politica','Política'],['sociedades','Antropologia'],['literatura','Literatura'],['bestiario','Bestiário'],['cosmologia','Cosmologia'],['magia','Magia'],['etnologia','Etnologia'],['economia','Economia'],['prosopografia','Prosopografia']];
export const routes=[...groups.flatMap(g=>g.links.map(([path,title,description,icon])=>({path,title,description,icon,group:g.title}))),...courses.map(([id,title])=>({path:'academia/'+id+'/',title,description:'Disciplina da Academia',icon:'book',group:'Disciplinas'}))];
export const normal=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function routeSearch(query){const words=normal(query).trim().split(/\s+/).filter(Boolean);return routes.filter(r=>words.every(w=>normal([r.title,r.description,r.group].join(' ')).includes(w)))}
export function validPath(path){if(typeof path!=='string'||path.length>250)return false;const [p,hash,...extra]=path.split('#');return !extra.length&&(!hash||/^[a-zA-Z0-9_-]+$/.test(hash))&&(routes.some(r=>r.path===p)||p==='creditos/'||/^biblioteca\/leituras\/[0-9]+\.html$/.test(p))}
export function cleanEntries(value,limit=12){return (Array.isArray(value)?value:[]).filter(x=>x&&validPath(x.path)&&typeof x.title==='string'&&x.title.length>0&&x.title.length<=180).filter((x,i,a)=>a.findIndex(y=>y.path===x.path)===i).slice(0,limit).map(x=>({path:x.path,title:x.title}))}
export function remember(list,item,limit=8){if(!validPath(item?.path)||typeof item.title!=='string'||!item.title||item.title.length>180)return cleanEntries(list,limit);return cleanEntries([item,...cleanEntries(list,limit).filter(x=>x.path!==item.path)],limit)}
export function toggleFavorite(list,item){const a=cleanEntries(list);if(a.some(x=>x.path===item.path))return a.filter(x=>x.path!==item.path);return remember(a,item,12)}
export function readStored(storage,key,fallback){try{return JSON.parse(storage.getItem(key)||'null')??fallback}catch{return fallback}}
export function settings(value){return{theme:value?.theme==='ember'?'ember':'obsidian',font:[0,1,2].includes(value?.font)?value.font:0,focus:value?.focus===true}}
