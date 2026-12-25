// Where the glass in the hand may be emptied, worked out from what is in it. The facts and the words are WASTE in content.js, so the reviewers read them.
import {WASTE,DRAIN,ALLOWED,NOT_DRY,BITS} from './content.js';
import {ALKALI,amt,vol,pH,isEmpty} from './chem.js';
const HOT_TO_HOLD=50, FIZZ=.004, GUSH=.1, ANY=.001, DROPS=.5, LOTS=2.01, DYES=['phph','univ','litmus']; // FIZZ: gas in a second; GUSH: the same for a drink, which may go flat slowly but not gush. ANY: acid, however little. DROPS: with less liquid than this an indicator is bare drops and not a coloured glass of water; LOTS: more of it than this is too much for a drain
const MAKES_CO2=['CaCO3','CaCO3p','CuCO3','CuCO3p','NaHCO3s','Na2CO3s','Na2CO3X','HCO3','CO3','MgCO3','ZnCO3','FeCO3','Ag2CO3','PbCO3','yeast']; // without one of these the carbon dioxide is only a drink going flat, which holds nobody up
const TRACE=.02, WET=.06, OF=Object.fromEntries(WASTE.map(w=>[w.id,w.sp||[]])), OXIDISER=['MnO4','KMnO4s','Cr2O7','CrO4','OCl','H2O2'], FUEL=['EtOH','Ester'], BURNS=[...FUEL,'S','Smelt','Sp'], OK=new Set([...ALLOWED,...FUEL]);
const has=(v,l)=>l.some(s=>amt(v,s)>TRACE);
// {to, id}: to is bin, sink or jar; away: only a teacher; any: nothing in it to worry about; wait: hands off, it is still at work. id: the line that says why. The strictest thing in the glass decides
export function placeFor(v,{mystery=false}={}){
  if(isEmpty(v)&&!v.sand) return {to:'any',id:null};
  const gas=Object.entries(v.flux||{}).some(([g,x])=>!['steam','smoke','white','sweet','fruit'].includes(g)&&x/(v.dt||.05)>(g!=='CO2'||has(v,MAKES_CO2)?FIZZ:GUSH));
  if(has(v,ALKALI)) return gas||amt(v,'H2O')>=.3?{to:'wait',id:'wait'}:{to:'away',id:'alkali'}; if(v.T>HOT_TO_HOLD) return {to:'wait',id:'hot'};
  const V=vol(v), p=pH(v), sour=V>=WET&&p<DRAIN[0]; const acid=amt(v,'H')+amt(v,'HAc')+amt(v,'HAcL')+amt(v,'H2SO4c')>.05, scn=has(v,OF.SCN), chloride=has(v,['Cl','NaCls','KCls','NH4Cls','HClaq']);
  if((sour||acid)&&has(v,[...OF.sulphide,...OF.bleach])||scn&&(acid||has(v,OXIDISER))||has(v,OF.bleach)&&has(v,['NH3','NH4','NH4Cls'])||acid&&chloride&&has(v,['MnO4','KMnO4s','K2MnO4s','MnO2','MnO2s'])||has(v,['H2SO4c'])&&chloride) return {to:'away',id:'gas'}; if(has(v,OXIDISER)&&has(v,BURNS)||has(v,['H2SO4c'])&&has(v,[...BURNS,'CaO','CaOH2','MgM'])) return {to:'away',id:'pair'}; if(has(v,OF.Ag)&&has(v,['NH3','NH4','NH4Cls','CuNH3','ZnNH3'])||has(v,['HAcL'])&&has(v,['ZnM','FeM','MgM'])) return {to:'away',id:'pair'};
  if(gas||has(v,['ZnM','FeM','MgM'])&&has(v,['H','HAc'])) return {to:'wait',id:'wait'}; // still giving off gas, which would burst a closed jar
  if(has(v,OF.chlorine)) return {to:'away',id:'chlorine'};
  if(mystery) return {to:'jar',id:'unknown'}; // only now: what is dangerous comes first, and none of those lines gives the name away
  for(const w of WASTE) if(w.sp&&has(v,w.sp)) return {to:w.to,id:w.id};
  if(has(v,FUEL)) return {to:'jar',id:'fuel'}; if(Object.keys(v.n).some(s=>amt(v,s)>TRACE&&!OK.has(s))) return {to:'jar',id:'ask'};
  if(V<WET&&has(v,['OH'])) return {to:'jar',id:'caustic'}; if(V<WET&&has(v,NOT_DRY)) return {to:'jar',id:'ask'}; // whatever is left by boiling is judged by what it is
  if(DYES.reduce((n,s)=>n+amt(v,s),0)>LOTS||V<DROPS&&has(v,DYES)) return {to:'jar',id:'ask'};
  if(V<WET) return {to:Object.keys(v.n).some(s=>s!=='CO2v'&&amt(v,s)>TRACE)||v.sand?'bin':'any',id:'dry'};
  if(sour&&['H','HAc'].some(s=>amt(v,s)>ANY)) return {to:'jar',id:'acid'}; /* the fizz in a drink is no acid to worry a drain */ if(p>DRAIN[1]) return {to:'jar',id:'base'};
  return {to:v.sand||has(v,BITS)?'bin':'sink',id:v.sand||has(v,BITS)?'dry':'wet'}; }
// is this place right for it, and if not, which line says so
export function judge(v,place,o){ const w=placeFor(v,o); if(w.to==='any'||w.to===place) return {ok:true,...w}; return {ok:false,...w,say:w.id==='dry'||w.id==='wet'?w.id+(place==='jar'?'Jar':''):w.id}; }
