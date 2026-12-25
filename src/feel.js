// What the assistant feels, worked out from the facts in the table: which gas is in the air and how much, a bang and its size, a smell. Never from the name of a reaction.
import {AIR,SMELLS} from './content.js';
import {HOLD} from './hold.js';
export const amountOf=(glasses,g)=>glasses.reduce((n,v)=>n+(v.n[g]||0)+(v.head[g]||0),0);
// one gas: a whiff is nothing yet, more of it is the act its fact names, and a lot of a gas that makes people dizzy does that
export function ofGas(a,amount){ if(amount<a.from) return []; const out=[{name:a.kind==='rotten'?'rotten':'harm',strength:Math.min(1,.45+amount*.5),gas:a.id}]; if(a.dizzy&&amount>=a.dizzy){ if(a.kind==='rotten') out.push({name:'dulled',strength:1,gas:a.id}); else out[0]={name:'dizzy',strength:1,gas:a.id}; } return out; }
export const GASES=AIR.filter(a=>!HOLD.has('air-'+a.id)); // he is silent on a fact no reviewer has passed
export const inAir=glasses=>GASES.flatMap(a=>ofGas(a,amountOf(glasses,a.id)));
// a smell that a reaction gives off without a harmful gas behind it
export const ofSmell=(r,all)=>{ const s=r.stink&&SMELLS.find(s=>r.stink.startsWith(s.smell)); return s&&(all||!HOLD.has('smell-'+s.smell.split(' ')[0]))?[{name:s.kind,strength:1}]:[]; };
export const ofBang=size=>size>=.7?[{name:'bang',strength:Math.min(1.4,size)}]:[];
