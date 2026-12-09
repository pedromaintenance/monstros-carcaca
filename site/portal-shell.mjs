import {ROOT,routes,courses,routeSearch,validPath,cleanEntries,remember,toggleFavorite,readStored,settings,normal} from './portal-model.mjs';
const curriculum=(document.getElementById('home-progress')||document.getElementById('course-grid'))?(await import('./academia/cursos.mjs')).courses:[];
const $=id=>document.getElementById(id),el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n},body=document.body;
const storage={getItem:k=>{try{return localStorage.getItem(k)}catch{return null}},setItem:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const prefKey='carcaca-archivum-prefs-v1',favKey='carcaca-archivum-favorites-v1',recentKey='carcaca-archivum-recent-v1',progressKey='carcaca-academia-v1';
let pref=settings(readStored(storage,prefKey,{})),favorites=cleanEntries(readStored(storage,favKey,[])),recent=cleanEntries(readStored(storage,recentKey,[]),8);
function apply(){document.documentElement.dataset.theme=pref.theme;document.documentElement.dataset.font=String(pref.font);body.dataset.focus=String(pref.focus);$('portal-theme').value=pref.theme;$('portal-font').value=String(pref.font);$('portal-focus').checked=pref.focus;storage.setItem(prefKey,JSON.stringify(pref))}
apply();body.classList.add('shell-ready');
function setMenu(open){body.dataset.menu=String(open);$('portal-menu').setAttribute('aria-expanded',String(open))}
$('portal-menu').onclick=()=>setMenu(body.dataset.menu!=='true');
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openCommand()}});
document.addEventListener('pointerdown',e=>{if(body.dataset.menu==='true'&&!$('portal-nav').contains(e.target)&&!$('portal-menu').contains(e.target))setMenu(false)});
$('portal-nav').addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
function openDialog(id){const d=$(id);if(!d.open)d.showModal()}
function openCommand(){if($('portal-prefs').open)$('portal-prefs').close();openDialog('portal-command');$('portal-command-input').focus();renderCommands()}
$('portal-search').onclick=openCommand;$('portal-settings').onclick=()=>openDialog('portal-prefs');
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());
function renderCommands(){const root=$('portal-command-results'),matches=routeSearch($('portal-command-input').value);root.replaceChildren();if(!matches.length)root.append(el('p','Nenhuma página correspondente. Use a busca global para localizar o conteúdo.'));for(const r of matches){const a=el('a');a.href=ROOT+r.path;a.append(el('strong',r.title),el('small',r.group+' · '+r.description));root.append(a)}}
$('portal-command-input').oninput=renderCommands;$('portal-command-input').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('portal-command-results').querySelector('a')?.click()}};
for(const id of ['portal-theme','portal-font','portal-focus'])$(id).onchange=()=>{pref=settings({theme:$('portal-theme').value,font:Number($('portal-font').value),focus:$('portal-focus').checked});apply();setMenu(false)};
function current(){const p=body.dataset.portalPath||'',hash=location.hash,anchor=hash?document.getElementById(hash.slice(1)):null,title=(anchor?.querySelector('h2')?.textContent||document.querySelector('main h1')?.textContent||document.title).trim().slice(0,180);return{path:p+(anchor&&validPath(p+hash)?hash:''),title}}
function renderLists(){for(const [id,list,empty] of [['home-favorites',favorites,'Salve uma página pela estrela no cabeçalho.'],['home-recent',recent.filter(r=>r.path!==''),'As próximas páginas visitadas aparecem aqui.']]){const node=$(id);if(!node)continue;node.replaceChildren();if(!list.length)node.append(el('p',empty));for(const item of list.slice(0,5)){const a=el('a',item.title);a.href=ROOT+item.path;node.append(a)}}const yes=favorites.some(x=>x.path===current().path);$('portal-favorite').setAttribute('aria-pressed',String(yes));$('portal-favorite').setAttribute('aria-label',yes?'Remover dos favoritos':'Salvar nos favoritos');$('portal-favorite').title=yes?'Remover dos favoritos':'Salvar nos favoritos'}
function track(){const item=current();if(item.path){recent=remember(recent,item);storage.setItem(recentKey,JSON.stringify(recent))}renderLists()}
$('portal-favorite').onclick=()=>{favorites=toggleFavorite(favorites,current());storage.setItem(favKey,JSON.stringify(favorites));renderLists()};
window.addEventListener('hashchange',track);track();
const done=()=>{const s=readStored(storage,progressKey,{});return new Set(Array.isArray(s?.done)?s.done:[])};
function homeProgress(){const all=curriculum.flatMap(c=>c.lessons.map(l=>({c,l}))),d=done(),count=all.filter(({l})=>d.has(l.id)).length,next=all.find(({l})=>!d.has(l.id));if($('home-progress')){$('home-progress').value=count;$('home-progress').max=all.length;$('home-progress-text').textContent=count+' de '+all.length+' aulas concluídas';$('home-resume').href=next?ROOT+'academia/'+next.c.id+'/#'+next.l.id:ROOT+'academia/avaliacao/';$('home-next').textContent=next?next.l.title:'Todas as aulas marcadas. Faça uma avaliação.'}}
homeProgress();
function filterCourses(){const grid=$('course-grid');if(!grid)return;const d=done(),q=normal($('course-query').value),status=$('course-status').value;let n=0;for(const card of grid.querySelectorAll('[data-course-card]')){const c=curriculum.find(x=>x.id===card.dataset.courseCard),count=c.lessons.filter(l=>d.has(l.id)).length;const bar=card.querySelector('progress');bar.value=count;bar.max=c.lessons.length;card.hidden=!normal(card.textContent).includes(q)||(status==='pending'&&count===c.lessons.length)||(status==='complete'&&count!==c.lessons.length)||(status==='started'&&(count===0||count===c.lessons.length));if(!card.hidden)n++}$('course-count').textContent=n+' de '+curriculum.length+' disciplinas'}
if($('course-grid')){$('course-query').oninput=filterCourses;$('course-status').onchange=filterCourses;filterCourses()}
const toc=document.querySelector('main nav[aria-label="Aulas"]');
if(toc){const layout=el('div'),content=el('div'),outline=el('aside');layout.className='lesson-layout';content.className='lesson-content';outline.className='lesson-outline';outline.append(el('h2','Neste curso'));toc.before(layout);while(toc.nextSibling)content.append(toc.nextSibling);outline.append(toc);layout.append(content,outline);
 const anchors=[...toc.querySelectorAll('a[href^="#"]')];function updateToc(){const d=done();for(const a of anchors){const id=a.getAttribute('href').slice(1);a.classList.toggle('done',d.has(id));if(d.has(id))a.setAttribute('title','Aula concluída');else a.removeAttribute('title');a.toggleAttribute('data-done',d.has(id))}}
 updateToc();document.addEventListener('click',e=>{if(e.target.closest('[data-complete]'))queueMicrotask(updateToc)});
 function setActive(id){for(const a of anchors){if(a.hash==='#'+id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')}}
 for(const a of anchors)a.addEventListener('click',()=>setActive(a.hash.slice(1)));
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{const visible=entries.filter(x=>x.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(visible[0])setActive(visible[0].target.id)},{rootMargin:'-90px 0px -55% 0px'});for(const a of anchors){const target=document.getElementById(a.hash.slice(1));if(target)observer.observe(target)}}
}
window.addEventListener('storage',e=>{if(e.key===progressKey){homeProgress();filterCourses()}if(e.key===favKey||e.key===recentKey){favorites=cleanEntries(readStored(storage,favKey,[]));recent=cleanEntries(readStored(storage,recentKey,[]),8);renderLists()}});
