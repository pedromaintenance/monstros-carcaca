import {questionBank} from './aprendizagem.mjs';
export function selectQuestions(courses,{events=[],legacy={},topic='',difficulty='',mode='adaptativo',limit=10,random=Math.random}={}){
 const pool=questionBank(courses).filter(q=>(!topic||q.course===topic)&&(!difficulty||q.difficulty===difficulty)),latest=new Map();
 for(const e of Array.isArray(events)?events:[]){if(!Array.isArray(e?.answers)||!Number.isFinite(Date.parse(e.date)))continue;for(const a of e.answers){if(typeof a?.correct!=='boolean')continue;const old=latest.get(a.id);if(!old||Date.parse(e.date)>=Date.parse(old.date))latest.set(a.id,{correct:a.correct,date:e.date})}}
 const groups={erro:[],inexperiente:[],reforco:[]};
 for(const q of pool){const a=latest.get(q.id),old=legacy?.errors?.[q.course];const reason=a?(a.correct?'reforco':'erro'):(Array.isArray(old)&&old.includes(q.legacyId)?'erro':'inexperiente');groups[reason].push({...q,reason})}
 const shuffle=xs=>{const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const ordered=mode==='aleatorio'?shuffle(Object.values(groups).flat()):mode==='erros'?shuffle(groups.erro):[...shuffle(groups.erro),...shuffle(groups.inexperiente),...shuffle(groups.reforco)];
 const n=limit==='all'?ordered.length:Math.max(0,Math.min(Number(limit)||0,ordered.length));return{questions:ordered.slice(0,n),available:ordered.length,counts:Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v.length]))}
}
export function shuffledOptions(q,random=Math.random){const a=q.opts.map((text,index)=>({text,index}));for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
