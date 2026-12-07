// Node 22+; Chromium/Chrome local. Sem dependências npm. Perfil descartável.
import {readFileSync,mkdtempSync,rmSync,existsSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawn} from "node:child_process";
import {createServer} from "node:http";
import {setTimeout as delay} from "node:timers/promises";
const cycle=process.env.CARCACA_LAB_CYCLE||"cxii";
if(!["cxii","cxiii"].includes(cycle))throw Error("Ciclo de laboratório inválido");
const html=readFileSync(new URL("../exemplos/laboratorio-narrativo-"+cycle+".html",import.meta.url),"utf8");
const probe=readFileSync(new URL("./carcaca-narrative-browser-probe.js",import.meta.url),"utf8");
const profile=mkdtempSync(join(tmpdir(),"carcaca-browser-"));
const server=createServer((req,res)=>{if(req.url!=="/"){res.writeHead(404);res.end();return;}res.setHeader("Content-Type","text/html; charset=utf-8");res.end(html);});
let proc,ws,failed=false;
try{
 await new Promise((resolve,reject)=>{server.once("error",reject);server.listen(0,"127.0.0.1",resolve)});
 const executable=process.env.CHROME_BIN||["/usr/bin/chromium","/usr/bin/chromium-browser","/usr/bin/google-chrome"].find(existsSync)||"chromium";
 proc=spawn(executable,["--headless","--disable-gpu","--no-first-run","--no-default-browser-check","--remote-debugging-port=0","--user-data-dir="+profile,...(process.env.CHROME_NO_SANDBOX==="1"?["--no-sandbox"]:[]),"about:blank"],{stdio:["ignore","ignore","pipe"]});
 let spawnError=null,stderr="";proc.on("error",e=>spawnError=e);proc.stderr.on("data",b=>{stderr=(stderr+b.toString()).slice(-4000)});
 const portFile=join(profile,"DevToolsActivePort");for(let i=0;i<100&&!existsSync(portFile);i++){if(spawnError||proc.exitCode!==null)break;await delay(100);}
 if(!existsSync(portFile))throw Error("Chromium não iniciou: "+(spawnError||stderr));
 const port=readFileSync(portFile,"utf8").split("\n")[0],targets=await (await fetch("http://127.0.0.1:"+port+"/json/list")).json();
 ws=new WebSocket(targets.find(t=>t.type==="page").webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.addEventListener("open",resolve,{once:true});ws.addEventListener("error",reject,{once:true})});
 let serial=0;const pending=new Map(),errors=[];
 ws.addEventListener("message",event=>{const m=JSON.parse(event.data);if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);clearTimeout(p.timer);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial,timer=setTimeout(()=>{pending.delete(id);reject(Error("Timeout: "+method));},30000);pending.set(id,{resolve,reject,timer});ws.send(JSON.stringify({id,method,params}));});
 const evaluate=async(expression)=>{const r=await send("Runtime.evaluate",{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
 await send("Runtime.enable");await send("Page.enable");
 for(const [width,height] of [[1280,900],[390,844]]){
  await send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:width<500});
  errors.length=0;const url="http://127.0.0.1:"+server.address().port+"/";await send("Page.navigate",{url});
  let ready=false;for(let i=0;i<100;i++){try{ready=await evaluate("location.href === "+JSON.stringify(url)+" && document.readyState === 'complete' && typeof consolidatedExample === 'function'");}catch{}if(ready)break;await delay(100);}
  if(!ready)throw Error("Página não inicializou");
  await evaluate("localStorage.clear()");
  const rows=await evaluate("("+probe.trim()+")()");
  for(const r of rows){console.log((r.passou?"PASS":"FAIL")+" "+width+"px "+r.nome+(r.erro?" — "+r.erro:""));if(!r.passou)failed=true;}
  for(const e of errors){failed=true;console.error("EXCEPTION "+width+"px "+e);}
 }
}catch(e){failed=true;console.error(e);}
finally{if(ws)ws.close();if(proc&&proc.exitCode===null){proc.kill();await Promise.race([new Promise(r=>proc.once("exit",r)),delay(1500)]);}server.close();try{rmSync(profile,{recursive:true,force:true});}catch{}}
if(failed)process.exitCode=1;
