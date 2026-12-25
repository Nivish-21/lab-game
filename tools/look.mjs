// Drives the game in one headless Chrome with real touch and mouse events. node tools/look.mjs <script.mjs> <outdir>
import {spawn} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {pathToFileURL} from 'node:url';
const out=path.resolve(process.argv[3]||'shots');fs.mkdirSync(out,{recursive:true});const dir=fs.mkdtempSync(path.join(os.tmpdir(),'labgame-'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const srv=spawn(process.execPath,['tools/serve.mjs','4179'],{stdio:'ignore'});
const ch=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+dir,'--no-first-run','--use-angle=metal','--mute-audio','--hide-scrollbars','--disable-extensions','--window-size=800,800','about:blank'],{stdio:['ignore','ignore','pipe']});
const ws=await new Promise((res,rej)=>{let b='';ch.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/\S+/);if(m)res(m[0]);});setTimeout(()=>rej(new Error('no chrome: '+b.slice(0,300))),15000);});
const S=new WebSocket(ws);await new Promise(r=>S.onopen=r);let id=0;const wait=new Map(),errs=[];let threw=0;let film=null;
const raw=(method,params={},sessionId)=>new Promise((res,rej)=>{const i=++id;wait.set(i,[res,rej]);S.send(JSON.stringify({id:i,method,params,sessionId}));});
S.onmessage=m=>{const d=JSON.parse(m.data);if(d.id){const[a,b]=wait.get(d.id);wait.delete(d.id);d.error?b(new Error(d.error.message)):a(d.result);}else if(d.method==='Runtime.exceptionThrown')threw++,errs.push((d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text).slice(0,600));else if(d.method==='Runtime.consoleAPICalled'&&['error','warning'].includes(d.params.type))errs.push(d.params.type+': '+d.params.args.map(a=>a.value||a.description).join(' ').slice(0,500));else if(d.method==='Page.screencastFrame'&&film){film.push([d.params.metadata.timestamp,d.params.data]);raw('Page.screencastFrameAck',{sessionId:d.params.sessionId},d.sessionId);}};
const end=async c=>{console.log(errs.length?'PAGE ERRORS:\n'+[...new Set(errs)].slice(0,12).join('\n'):'no page errors');try{await Promise.race([raw('Browser.close'),sleep(1500)]);}catch{}ch.kill('SIGKILL');srv.kill();await sleep(400);fs.rmSync(dir,{recursive:true,force:true});process.exit(c);};
process.on('SIGTERM',()=>end(143));
// This Mac is shared and gets hot: a take is under two minutes, and it stops itself when the one minute load passes 20.
const limit=setTimeout(()=>{console.log('TIME LIMIT');end(2);},Math.min(110,+(process.env.LIMIT||110))*1000);
let top=0;const hot=setInterval(()=>{if(threw>20){clearInterval(hot);console.log('STOPPED: the page keeps throwing');return end(4);}const l=os.loadavg()[0];top=Math.max(top,l);if(l>20){clearInterval(hot);console.log('STOPPED: load',l.toFixed(1));end(3);}},3000);
const {targetId}=await raw('Target.createTarget',{url:'about:blank'});const {sessionId}=await raw('Target.attachToTarget',{targetId,flatten:true});const cdp=(m,p)=>raw(m,p,sessionId);
await cdp('Page.enable');await cdp('Runtime.enable');await cdp('Emulation.setFocusEmulationEnabled',{enabled:true}); if(process.env.CPU)await cdp('Emulation.setCPUThrottlingRate',{rate:+process.env.CPU});
const A={sleep,errs,cdp,out,
  async size(w,h,dpr=2,touch=w<800){if(w*h*dpr*dpr>1.6e6)dpr=1;await cdp('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:dpr,mobile:touch});await cdp('Emulation.setTouchEmulationEnabled',{enabled:touch});A.touch=touch;},
  async open(q=''){await cdp('Page.navigate',{url:(process.env.SITE||'http://localhost:4179/')+q});for(let i=0;i<80;i++){await sleep(150);if(await A.ev('!!window.G').catch(()=>0))return;}console.log('page did not start');},
  async ev(e){const r=await cdp('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||'eval');return r.result.value;},
  async shot(n){const r=await cdp('Page.captureScreenshot',{format:'jpeg',quality:86});fs.writeFileSync(path.join(out,n+'.jpg'),Buffer.from(r.data,'base64'));},
  async down(x,y){A.p=[x,y];return A.touch?cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]}):cdp('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',buttons:1,clickCount:1});},
  async move(x,y,n=10,ms=16){const[a,b]=A.p;for(let i=1;i<=n;i++){const q=a+(x-a)*i/n,w=b+(y-b)*i/n;await(A.touch?cdp('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:q,y:w}]}):cdp('Input.dispatchMouseEvent',{type:'mouseMoved',x:q,y:w,button:'left',buttons:1}));await sleep(ms);}A.p=[x,y];},
  async up(){const[x,y]=A.p;return A.touch?cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}):cdp('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',buttons:0,clickCount:1});},
  async tap(x,y,ms=50){await A.down(x,y);await sleep(ms);await A.up();},
  async box(sel){return A.ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;e.scrollIntoView({inline:'center',block:'nearest'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.width,r.height];})()`);},
  async press(sel,ms=60){const b=await A.box(sel);if(!b){console.log('NOT THERE',sel);return false;}await sleep(60);const c=await A.box(sel);await A.tap(c[0],c[1],ms);return true;},
  async bottle(id,ms=60){const s=await A.ev(`(()=>{const c=G.ui.chem(${JSON.stringify(id)});return c?c.shelf:'mine';})()`);if(!(await A.ev(`document.querySelector('#tabs [aria-selected=true]')?.dataset.tab===${JSON.stringify(s)}`)))await A.press(`[data-tab="${s}"]`);return A.press(`[data-b="${id}"]`,ms);},
  tool:t=>A.press(`[data-t="${t}"]`),
  async filmStart(w,h){film=[];await cdp('Page.startScreencast',{format:'jpeg',quality:82,maxWidth:w,maxHeight:h,everyNthFrame:1});},
  async filmStop(name){await cdp('Page.stopScreencast');const f=film;film=null;const d=path.join(out,name);fs.mkdirSync(d,{recursive:true});let list='';f.forEach(([t,b],i)=>{const n=`f${String(i).padStart(5,'0')}.jpg`;fs.writeFileSync(path.join(d,n),Buffer.from(b,'base64'));list+=`file '${n}'\nduration ${(i<f.length-1?Math.max(.001,f[i+1][0]-t):.05).toFixed(4)}\n`;});fs.writeFileSync(path.join(d,'list.txt'),list);console.log(name,f.length,'frames');},
};
try{await (await import(pathToFileURL(path.resolve(process.argv[2])))).default(A);}catch(e){console.log('SCRIPT FAILED',e.stack?.slice(0,700));}
clearTimeout(limit);clearInterval(hot);console.log('drawn by',await A.ev(`(()=>{const g=window.G?.lab?.r.getContext(),x=g?.getExtension('WEBGL_debug_renderer_info');return x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'?';})()`).catch(()=>'?'),'| highest load',Math.max(top,os.loadavg()[0]).toFixed(1));await end(0);
