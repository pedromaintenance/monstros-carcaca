import {questionBank} from './aprendizagem.mjs';
import {selectQuestions} from './oraculo.mjs';
export function planSession(courses,opts={}){
 const {topic='',limit=10,events=[],legacy={},random=Math.random,focus='misto'}=opts;
 const n=limit===20?20:10;
 const selection=selectQuestions(courses,{topic,events,legacy,random,limit:'all',mode:'adaptativo'});
 const base=selection.questions;
 // Error review takes priority. Balance the remainder by cognitive demand when requested.
 const errors=base.filter(q=>q.reason==='erro'),remaining=base.filter(q=>q.reason!=='erro');
 const pool=focus==='pratica'?remaining.filter(q=>['aplicacao','analise'].includes(q.difficulty)):focus==='memoria'?remaining.filter(q=>q.difficulty==='recordacao'):remaining;
 const candidates=[...errors,...pool];const picked=candidates.slice(0,n);
 const groups={erro:picked.filter(q=>q.reason==='erro').length,inexperiente:picked.filter(q=>q.reason==='inexperiente').length,reforco:picked.filter(q=>q.reason==='reforco').length};
 const lessons=[...new Set(picked.map(q=>q.course+'/'+q.lesson))].map(ref=>{const [course,lesson]=ref.split('/');const q=picked.find(x=>x.course===course&&x.lesson===lesson);return {course,lesson,title:q.lessonTitle,questions:picked.filter(x=>x.course===course&&x.lesson===lesson).length}});
 return {questions:picked,groups,lessons,available:candidates.length,requested:n,focus}
}
export function optionExplanation(q,index){
 if(!Number.isInteger(index)||index<0||index>=q.opts.length)return null;
 return Array.isArray(q.feedback)&&typeof q.feedback[index]==='string'?{text:q.feedback[index],specific:true}:{text:index===q.a?q.why:'Resposta esperada: '+q.opts[q.a]+'. '+q.why,specific:false};
}
export function lessonSearch(courses,query){
 const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),words=normalize(query).trim().split(/\s+/).filter(Boolean);
 if(!words.length)return [];
 return courses.flatMap(c=>c.lessons.map(l=>({course:c.id,courseTitle:c.title,lesson:l.id,title:l.title,excerpt:l.body.find(p=>words.every(w=>normalize(p).includes(w)))||l.body[0],haystack:normalize([c.title,l.title,...l.body].join(' '))}))).filter(l=>words.every(w=>l.haystack.includes(w))).map(({haystack,...l})=>l);
}
