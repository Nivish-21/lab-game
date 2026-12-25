// Where the glass in the hand may be emptied, worked out from what is in it. The facts and the words are WASTE in content.js, so the reviewers read them.
import {SPECIES,WASTE,DRAIN} from './content.js';
import {ALKALI,amt,vol,pH,isEmpty} from './chem.js';
const TRACE=.02, WET=.06, STRONG=.28; // STRONG: from this share on, ethanol is a fuel and not a diluted one
const has=(v,l)=>l.some(s=>amt(v,s)>TRACE);
// {to, id}: to is bin, sink or jar; away: only a teacher; any: nothing in it to worry about; wait: hands off, it is about to go off. id: the line that says why
export function placeFor(v,{mystery=false}={}){
  if(isEmpty(v)&&!v.sand) return {to:'any',id:null};
  if(has(v,ALKALI)) return has(v,['H2O','EtOH'])?{to:'wait',id:'wait'}:{to:'away',id:'alkali'};
  if(mystery) return {to:'jar',id:'unknown'}; // the reason must not give the name away
  for(const w of WASTE) if(w.sp&&has(v,w.sp)) return {to:w.to,id:w.id};
  const V=vol(v); if(V<WET) return {to:has(v,Object.keys(v.n).filter(s=>SPECIES[s].p!=='v'))||v.sand?'bin':'any',id:'dry'};
  if((amt(v,'EtOH')+amt(v,'Ester'))/V>STRONG) return {to:'jar',id:'fuel'};
  const p=pH(v); if(p<DRAIN[0]) return {to:'jar',id:'acid'}; if(p>DRAIN[1]) return {to:'jar',id:'base'};
  return {to:v.sand?'bin':'sink',id:'wet'}; }
// is this place right for it, and if not, which line says so
export function judge(v,place,o){ const w=placeFor(v,o); if(w.to==='any'||w.to===place) return {ok:true,...w}; return {ok:false,...w,say:w.id==='dry'||w.id==='wet'?w.id+(place==='jar'?'Jar':''):w.id}; }
