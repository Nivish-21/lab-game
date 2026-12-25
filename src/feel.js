// What the assistant feels, worked out from the facts in the table: which gas is in the air and how much, a bang and its size, a smell. Never from the name of a reaction.
import {AIR,SMELLS,DOES,HOT,COOL,LOVELY,SPECIES} from './content.js';
import {HOLD} from './hold.js';
import {RUN,ALKALI} from './chem.js';
export const amountOf=(glasses,g)=>glasses.reduce((n,v)=>n+(v.n[g]||0)+(v.head[g]||0),0);
// one gas, by how much of it there is: 0 nothing, 1 a whiff, 2 the middle amount (only where that differs), 3 too much
export const levelOf=(a,n)=>n<a.from?0:a.dizzy&&n>=a.dizzy?3:a.green&&n>=a.green?2:1;
export function ofGas(a,n){ const l=levelOf(a,n), x=(name,strength=1)=>({name,strength,gas:a.id,tears:!!a.tears}); if(!l) return []; if(a.kind==='rotten') return l===1?[x('pinch')]:l===2?[x('rotten')]:[x('rotten'),x('dulled')]; if(l===3) return [x('dizzy')]; return [x({sting:'sting',tears:'wince',dust:'dust'}[a.kind]||'harm',Math.min(1,.45+n*.5))]; }
export const GASES=AIR.filter(a=>!HOLD.has('air-'+a.id)); // he is silent on a fact no reviewer has passed
// something that happens on the bench, as an act. all: also the ones no reviewer has passed yet, only for looking at them on this Mac
export function ofEvent(e,all){ const r=e.row||{}, x=(name,strength=1)=>DOES[name]&&(all||!HOLD.has('act-'+name))?[{name,strength}]:[];
  if(e.t==='ignite') return e.fuel==='Mg'?x('flare'):x('fire');
  if(e.t==='pool') return x('fire');
  if(e.t==='doused') return e.ok>0?x('phew'):[]; // never after water that made it worse
  if(e.t==='ice'||e.t==='hot'||e.t==='steam') return x({ice:'cold'}[e.t]||e.t);
  if(e.t==='slip') return x(['broken','strong','muddy'].includes(e.kind)?'oops':'spill');
  if(e.t==='crack') return x('crack'); if(e.t==='burst') return x('spill'); if(e.t==='flame') return x('marvel');
  if(e.t==='nothing') return x(e.n<3?'shrug':e.n===3?'stare':'fold'); if(e.t==='refused') return e.n>=3?x('fold'):[];
  if(e.t==='page') return e.ok?x(e.up?'hooray':'thumb'):[]; if(e.t==='award') return x('dance');
  if(e.t==='tossed') return x('nod');
  if(e.t==='grab') return e.shelf==='cupboard'?x('wary'):[]; if(e.t==='mystery') return x('scratch'); if(e.t==='idle') return x('yawn');
  if(e.t==='row'||e.t==='quiet') return ofRow(r,x);
  return []; }
// a line of the table, by what it makes, gives off and does. Never by its name or its words. Fire, bangs and smells come as events of their own
const DRY=new Set(['smoke','white','rust']), gasesOf=r=>Object.keys(r.makes||{}).filter(s=>['g','v'].includes(SPECIES[s]?.p)&&!DRY.has(s)), MERRY=['CO2','CO2v','O2']; // v: a gas so heavy that it lies in the glass, chlorine for one
function ofRow(r,x){ const nose=smellGas(r); if(nose&&!(r.makes||{})[nose.id]&&!r.fire&&!r.burn&&r.fuse===undefined&&!HOLD.has('air-'+nose.id)) return ofGas(nose,nose.from); // it stings although no gas is counted
  const gas=gasesOf(r), merry=gas.length>0&&gas.every(g=>MERRY.includes(g));
  if(r.dye) return x('know'); if(r.fire) return x(r.fire==='Mg'?'flare':'fire',.6); if(r.hot) return x('fire',.6);
  if(r.pop) return x('pop'); if(r.glow) return x('flare',.7); if(r.relight||r.puff) return x('fire',.6);
  if(r.heat<0) return [...(merry?x('laugh'):[]),...x('cold')]; // the volcano: first the laugh, then the cold
  if(r.fuse!==undefined) return x('recoil'); /* sodium and potassium: back and wary, before the bang */ if(r.burn||r.bang) return []; if(r.nice&&ofSmell(r).length) return [];
  if(r.ruin) return x('oops'); if(r.danger&&!r.move) return x(shows(r)); /* its card is a red one: he watches, and is not delighted */ if(r.grow) return x('clap'); if(Object.keys(r.makes||{}).some(s=>LOVELY.includes(s))) return x('marvel');
  if(r.move) return x(merry?'laugh':'recoil'); return x(shows(r)); }
// what there is to see in the glass, for everything that has no bigger act of its own
const CLEAN=['CO2','CO2v','O2','H2'], rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)), far=(a,b)=>Math.max(...a.map((q,i)=>Math.abs(q-b[i]))), solid=s=>['s','c'].includes(SPECIES[s]?.p), tint=l=>l.reduce((m,s)=>m.map((q,i)=>Math.max(q,SPECIES[s]?.abs?.[i]||0)),[0,0,0]);
export function shows(r){ const made=Object.keys(r.makes||{}), used=Object.keys(r.needs||{}), gas=gasesOf(r), now=made.filter(solid), was=used.filter(solid);
  if([...made,...used].some(s=>SPECIES[s]?.metal)) return 'coat'; if(gas.length&&gas.every(g=>CLEAN.includes(g))) return 'fizz';
  if(now.length){ if(!was.length) return 'peer'; return now.some(a=>was.every(b=>far(rgb(SPECIES[a].col),rgb(SPECIES[b].col))>=40))?'turn':'look'; }
  if(r.strip||far(tint(made),tint(used))>=.4) return 'turn'; return was.length?'gone':'look'; }
// a glass on the burner or in the bath crosses the line once; it must cool again before he feels it again
export const hotNow=(s,was)=>heatedHot(s)||was&&s.T>COOL;
export const heatedHot=s=>s.T>=HOT&&!!(s.burner||s.bath); // he sweats beside the flame or the bath, never at a warm glass alone
export const steaming=s=>(s.flux?.steam||0)>0||(s.head.steam||0)>.05;
// The air decides how he stands between acts. bad: the worst harmful gas above its own threshold, or null. A lid keeps a gas in, once what had already come out has had time to go.
const WORST={rotten:5,cough:4,sting:3,tears:2,dust:1}, LID_HOLDS=6;
// All the gases, always: a line sent back to the reviewers may silence an act, but it must never let him be merry beside a poison gas
export function badAir(glasses,gases=AIR){ let worst=null; for(const a of gases){ const n=glasses.reduce((m,v)=>m+(v.lid&&(v.life||0)-(v.lidAt??-99)>LID_HOLDS?0:(v.n[a.id]||0)+(v.head[a.id]||0)),0); if(n<a.from*(a.kind==='dust'?3.5:1)) continue; /* a thin haze of dust does not trouble him, a cloud of it does */ const b={gas:a.id,kind:a.kind,n,numb:a.kind==='rotten'&&n>=a.dizzy,ill:a.kind==='rotten'&&n>=a.green}; if(!worst||WORST[b.kind]>WORST[worst.kind]) worst=b; } return worst; }
// THE ONE SWITCH: danger now. On for anything a careful person would not smile beside. (What is in the air has its own rule above; how he is himself, src/helper.js adds.)
// grave: he stands back from it. Not grave: nothing merry and no smile, but he may still watch. k: how near the bang is, 0 to 1
const FUSES=RUN.filter(r=>r.fuse!==undefined), EATEN=['MgM','ZnM','FeM'], SMOKES=.08;
export function dangerIn(v,ruined){ const n=s=>v.n[s]||0;
  for(const r of FUSES){ const c=v.clock[r.key||r.id]; if(c>0) return {kind:'fuse',grave:1,k:Math.min(1,c/r.fuse)}; }
  if(v.fire&&!v.lid) return {kind:'fire',grave:1,k:0}; if(ALKALI.some(m=>n(m)>.01)&&(n('H2O')>.05||n('EtOH')>.05)) return {kind:'metal',grave:1,k:.2};
  if(ruined||(v.head.smoke||0)>SMOKES||v.burner&&n('caramel')>.01&&v.T>205) return {kind:'burnt',grave:0,k:0}; if(AIR.some(a=>a.kind!=='dust'&&v.born?.[a.id])) return {kind:'gas',grave:0,k:0}; // only just starting, still under its line
  if(EATEN.some(m=>n(m)>.02)&&(v.flux?.H2||0)>0) return {kind:'eaten',grave:0,k:0}; return null; }
const GRAVE=['eaten','gas','burnt','metal','fire','fuse'];
export const danger=(glasses,ruined=()=>false,pool=false)=>[...glasses.map(v=>dangerIn(v,ruined(v))),pool?{kind:'fire',grave:1,k:0}:null].filter(Boolean).sort((a,b)=>GRAVE.indexOf(b.kind)-GRAVE.indexOf(a.kind)||b.k-a.k)[0]||null;
// A bad smell that is on the screen is bad air for as long as it shows, even where the engine holds the gas dissolved (ammonia water over copper). The smell line itself names the gas
export const smellGas=r=>r?.stink&&!r.nice?AIR.find(a=>r.stink.includes(SPECIES[a.id].name)):null;
export const smellAir=r=>{ const a=smellGas(r); return a?{gas:a.id,kind:a.kind,n:a.from,numb:false,ill:false}:null; };
export const inAir=glasses=>GASES.flatMap(a=>ofGas(a,amountOf(glasses,a.id)));
// a smell that a reaction gives off without a harmful gas behind it
export const ofSmell=(r,all)=>{ const s=r.stink&&SMELLS.find(s=>r.stink.startsWith(s.smell)); return s&&!s.held&&(all||!HOLD.has('smell-'+s.smell.split(' ')[0]))?[{name:s.kind,strength:1}]:[]; };
export const ofBang=size=>size>=.7?[{name:'bang',strength:Math.min(2.2,size)}]:[];
