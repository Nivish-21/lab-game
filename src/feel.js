// What the assistant feels, worked out from the facts in the table: which gas is in the air and how much, a bang and its size, a smell. Never from the name of a reaction.
import {AIR,SMELLS,DOES,HOT,COOL} from './content.js';
import {HOLD} from './hold.js';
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
  if(e.t==='row') return r.pop?x('pop'):r.glow?x('flare',.7):r.relight||r.puff?x('fire',.6):r.heat<0?x('cold'):[];
  return []; }
// a glass on the burner or in the bath crosses the line once; it must cool again before he feels it again
export const hotNow=(s,was)=>heatedHot(s)||was&&s.T>COOL;
export const heatedHot=s=>s.T>=HOT&&!!(s.burner||s.bath); // he sweats beside the flame or the bath, never at a warm glass alone
export const steaming=s=>(s.flux?.steam||0)>0||(s.head.steam||0)>.05;
export const inAir=glasses=>GASES.flatMap(a=>ofGas(a,amountOf(glasses,a.id)));
// a smell that a reaction gives off without a harmful gas behind it
export const ofSmell=(r,all)=>{ const s=r.stink&&SMELLS.find(s=>r.stink.startsWith(s.smell)); return s&&!s.held&&(all||!HOLD.has('smell-'+s.smell.split(' ')[0]))?[{name:s.kind,strength:1}]:[]; };
export const ofBang=size=>size>=.7?[{name:'bang',strength:Math.min(1.4,size)}]:[];
