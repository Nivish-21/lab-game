// What the assistant feels, worked out from the facts in the table: which gas is in the air and how much, a bang and its size, a smell. Never from the name of a reaction.
import {AIR,SMELLS} from './content.js';
import {HOLD} from './hold.js';
export const amountOf=(glasses,g)=>glasses.reduce((n,v)=>n+(v.n[g]||0)+(v.head[g]||0),0);
// one gas, by how much of it there is: 0 nothing, 1 a whiff, 2 the middle amount (only where that differs), 3 too much
export const levelOf=(a,n)=>n<a.from?0:a.dizzy&&n>=a.dizzy?3:a.green&&n>=a.green?2:1;
export function ofGas(a,n){ const l=levelOf(a,n), x=(name,strength=1)=>({name,strength,gas:a.id,tears:!!a.tears}); if(!l) return []; if(a.kind==='rotten') return l===1?[x('pinch')]:l===2?[x('rotten')]:[x('rotten'),x('dulled')]; if(l===3) return [x('dizzy')]; return [x(a.kind==='sting'?'sting':'harm',Math.min(1,.45+n*.5))]; }
export const GASES=AIR.filter(a=>!HOLD.has('air-'+a.id)); // he is silent on a fact no reviewer has passed
export const inAir=glasses=>GASES.flatMap(a=>ofGas(a,amountOf(glasses,a.id)));
// a smell that a reaction gives off without a harmful gas behind it
export const ofSmell=(r,all)=>{ const s=r.stink&&SMELLS.find(s=>r.stink.startsWith(s.smell)); return s&&!s.held&&(all||!HOLD.has('smell-'+s.smell.split(' ')[0]))?[{name:s.kind,strength:1}]:[]; };
export const ofBang=size=>size>=.7?[{name:'bang',strength:Math.min(1.4,size)}]:[];
