// The truth, with no graphics. A vessel is a bag of species, a temperature and what is burning.
import {SPECIES, ROWS, FLAMES, PAGE, CHEMICALS, FIRES, REFUSE, SAYS, MISHAPS} from './content.js';

export const AMBIENT = 25;
const EPS = 1e-3, MAX_DRY = 950;
const CAP = {beaker:8, flask:8, tube:4};
const LIQ = Object.keys(SPECIES).filter(s=>SPECIES[s].p==='l');

export const newVessel = kind => ({kind, cap:CAP[kind]||8, n:{}, T:AMBIENT, head:{}, flux:{}, fire:null, burner:0, ice:false, bath:false, power:false, lid:false, added:{}, messy:null, clock:{}, told:{}, ev:[], age:0, cloudAge:99, coldest:0, drops:0, phSeen:new Set(), pages:new Set()});
export const amt = (v,s) => v.n[s]||0;
export const vol = v => LIQ.reduce((a,s)=>a+amt(v,s),0);
export const isEmpty = v => Object.values(v.n).every(x=>x<EPS);
const put = (v,s,x) => {
  if (x>0 && (s==='CO2aq'||s==='CO2v')) v.co2=1; // carbon dioxide has gone in
  if (x>0 && v.born) v.born[s]=1; // what is being made in this very step, a gas that lies in the glass (chlorine) included
  if (SPECIES[s]?.p==='g') { v.flux[s]=(v.flux[s]||0)+x; v.head[s]=Math.min(4,(v.head[s]||0)+x); return; }
  const y=(v.n[s]||0)+x; if (y<1e-9) delete v.n[s]; else v.n[s]=y; // a slow row makes very little each step: never round it away
  if (x>0 && amt(v,'Ca')>.01 && amt(v,'OH')>.01 && amt(v,'CO2aq')+amt(v,'CO2v')>.001) v.lime=1; // and met limewater: chalk that forms now came from it
};
const lerpT = ([cold,hot],T) => cold+(hot-cold)*Math.min(1,Math.max(0,(T-25)/65));

export function pH(v) {
  const V=Math.max(vol(v)-amt(v,'EtOH'),.2), c=s=>amt(v,s)/V;
  if (c('H2SO4c')>.05) return 0;
  if (c('Cl2aq')>.01 && c('OH')<.01) return c('OCl')>c('Cl2aq')?7.5:2.6; // mostly bleach is no acid
  const h=c('H')+c('SO2aq')*.3, oh=c('OH')+c('EtO');
  if (h>EPS*2) return Math.min(6.5,Math.max(0,1-Math.log10(h)));
  if (oh>EPS*2) return Math.max(7.5,Math.min(14,13+Math.log10(oh)));
  if (c('HAc')>.01||c('HAcL')>.01) return Math.min(6.4,c('Ac')>.01 ? 4.76+Math.log10(c('Ac')/c('HAc')) : 2.9);
  if (c('CO3')>.01) return c('HCO3')>.01 ? 10.2+Math.log10(c('CO3')/c('HCO3')) : 11.4;
  if (c('NH3')>.01) return c('NH4')>.01 ? Math.min(11.2,9.25+Math.log10(c('NH3')/c('NH4'))) : 11.2;
  if (c('HCO3')>.01) return 8.2;
  if (c('Fe3')+c('FeSCN')>.02) return 2.2;
  if (c('Al')>.02||c('Cr3')>.02) return 3.4;
  if (c('OCl')>.02) return 10.8;
  if (c('Cu')>.02||c('Pb')>.02) return 4.3;
  if (c('Cr2O7')>.02||c('Fe2')>.02) return 4.2;
  if (c('CO2aq')>.02) return 4.4;
  if (c('Zn')>.02) return 5.6;
  if (c('NH4')>.02) return c('Ac')>=c('NH4')*.5?7:5.6;
  if (c('Ac')>.05||c('protein')>.05) return 8.4;
  return 7;
}

// Colours light keeps after passing an indicator, by pH.
const ramp = (stops,p) => { let i=0; while(i<stops.length-1&&p>stops[i+1][0]) i++; const a=stops[i],b=stops[Math.min(i+1,stops.length-1)]; const t=b[0]===a[0]?0:Math.min(1,Math.max(0,(p-a[0])/(b[0]-a[0]))); return a[1].map((x,k)=>x+(b[1][k]-x)*t); };
const UNIV=[[1,[.92,.1,.12]],[3,[.95,.2,.12]],[4.4,[.97,.5,.1]],[5.8,[.95,.85,.15]],[7,[.25,.72,.25]],[8.4,[.1,.62,.6]],[10,[.12,.35,.85]],[12,[.42,.16,.75]],[14,[.42,.12,.7]]];
const LITMUS=[[4.5,[.9,.2,.28]],[7,[.5,.32,.72]],[8.3,[.2,.32,.85]]];
const PHPH=[[8.3,[1,1,1]],[9.6,[.95,.16,.58]],[13,[.95,.14,.56]]];
const CABB=[[1,[.9,.12,.25]],[4,[.8,.25,.55]],[7,[.5,.28,.72]],[8.5,[.25,.35,.8]],[10.5,[.12,.6,.45]],[12.5,[.45,.72,.2]],[13.5,[.85,.8,.2]]];
export function indicator(kind,p){ return ramp({univ:UNIV,litmus:LITMUS,phph:PHPH,cabbage:CABB}[kind],p); }
export const univName = p => p<3.6?'red':p<5.2?'orange':p<6.4?'yellow':p<7.8?'green':p<10.4?'blue':'violet';

const hex = h => [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
// What an eye would see: colour of the liquid, how cloudy, and the solids lying in it.
export function look(v) {
  const V=vol(v), abs=[0,0,0], cloud=[0,0,0]; let cw=0; const solids=[];
  const p=V>.05?(v.pHv??pH(v)):7, k=1/Math.max(V,.25);
  for (const s in v.n) { const S=SPECIES[s], x=v.n[s];
    if (S.abs) { const y=x*(S.p==='l'?1:k); for(let i=0;i<3;i++) abs[i]+=S.abs[i]*y; }
    if (S.ind) { const c=indicator(s,p), g=Math.min(1.5,x*4*k); for(let i=0;i<3;i++) abs[i]+=-Math.log(Math.max(.02,c[i]))*1.5*g; }
    if (S.p==='c') { const w=x*(S.k||1), c=hex(S.col); cw+=w; for(let i=0;i<3;i++) cloud[i]+=c[i]*w; }
    if (S.p==='s' && x>.008) { const k=s==='PotatoX'?'Potato':s, had=solids.find(q=>q[0]===k); if (had) had[1]+=x; else solids.push([k,x]); } // the same pieces, before and after the heat
  }
  return {vol:V, level:V/v.cap, abs, cloud:cw?cloud.map(c=>c/cw):cloud, cloudy:V>.05?1-Math.exp(-cw*k*7):0, crust:V<=.05?cw:0, solids, T:v.T, pH:p, fizz:0, boil:0, glow:0, fast:0};
}

const ions = v => saltOf(v)>.08*vol(v);
const ION = new Set(['H','OH','Na','K','Li','Ca','Mg','Zn','Al','Pb','Cu','Fe2','Fe3','Ag','NH4','Ac','CO3','HCO3','CuNH3','CrO4','Cr2O7','Cr3']);
const saltOf = v => Object.keys(v.n).filter(s=>ION.has(s)).reduce((a,s)=>a+v.n[s],0);
const share = (v,s) => (amt(v,s)+(s==='EtOH'?amt(v,'Ester'):0))/Math.max(vol(v),.01); // ester vapour burns as ethanol's does
function ready(v,r,act) {
  if (v.lid && r.act==='lit') return false;
  if ((r.act||null)!==(act||null)) return false;
  if (r.fire && v.fire!==r.fire) return false;
  if (r.burner && !v.burner || r.hard && v.burner<2) return false;
  if (r.power && !v.power || r.nopower && v.power) return false;
  if (r.gassed!==undefined && !!v.lime!==!!r.gassed) return false;
  if ((r.ions||r.noions) && !!r.ions!==ions(v)) return false;
  if (r.minT!==undefined && v.T<r.minT) return false;
  if (r.maxT!==undefined && v.T>r.maxT) return false;
  if (r.dry && vol(v)>.06) return false;
  if (r.burn && v.fire===r.burn) return false;
  for (const s in r.needs) if (amt(v,s)<Math.max(EPS*2,r.needs[s]*.004)) return false;
  for (const s in r.w) if (amt(v,s)<r.w[s]) return false;
  for (const s in r.min) if (amt(v,s)<r.min[s]) return false;
  for (const s in r.max) if (amt(v,s)>r.max[s]) return false;
  if (r.notPoured && v.added[r.notPoured]) return false; // the glass did not make what was poured into it
  if (!(r.pouredAnyway && v.added[r.pouredAnyway])) for (const s in r.un) if (amt(v,s)>r.un[s]) return false;
  for (const s in r.head) if ((v.head[s]||0)<r.head[s]) return false;
  for (const s in r.frac) if (share(v,s)<r.frac[s]) return false;
  if (r.any && !r.any.some(s=>amt(v,s)>.02)) return false;
  if (r.anyw && !r.anyw.some(s=>amt(v,s)>.02)) return false;
  if (r.conc) for (const s in r.needs) if (share(v,s)<r.conc) return false;
  for (const s in r.cap) if (share(v,s)>=lerpT(r.cap[s],v.T)) return false;
  for (const s in r.over) if (share(v,s)<=lerpT(r.over[s],v.T)) return false;
  return true;
}
// A result is clean only when the glass holds exactly what the page needs, in sensible amounts, with no mishap on the way.
const SPOILS=[['yeast',55],['Potato',60]]; // above this, for good
const DYES=['phph','litmus','univ','cabbage'];
export function verdict(v,id) {
  const P=PAGE[id], used=Object.keys(v.added).filter(x=>x!=='water');
  if (v.messy) return {ok:false,why:'messy',slip:v.messy};
  if (used.some(x=>!x.startsWith('own:')&&!P.allow.has(x)) || used.length>P.need) return {ok:false,why:'crowd',need:P.need};
  if (used.some(x=>v.added[x]>(DYES.includes(x)?2.01:id==='crystals'||id==='snow'||id==='both-ways'?6.01:4.01))) return {ok:false,why:'much'};
  return {ok:true,score:P.score+(v.depth||0)};
}
const PRODUCT={NaCls:'salt',NaHCO3s:'bicarb',Na2CO3s:'soda',CaO:'quicklime',CaCO3:'marble',CaCO3p:'marble',CuCO3:'cuco3',CuCO3p:'cuco3',KCls:'kcl',NH4Cls:'nh4cl',FeS:'fes',CuM:'copper',alumX:'alum',Plaster:'plaster',S:'sulphur',Smelt:'sulphur'};
export const productOf = v => { const s=Object.keys(v.n).filter(s=>'sc'.includes(SPECIES[s].p)&&v.n[s]>.03).sort((a,b)=>v.n[b]-v.n[a])[0]; if (s) return PRODUCT[s]||null; if (amt(v,'Ca')>.03&&amt(v,'OH')>.03) return 'limewater'; if (amt(v,'Na')>.2&&amt(v,'OH')>.2) return 'naoh'; if (amt(v,'Cu')>.1&&amt(v,'SO4')>.1) return 'cuso4'; if (amt(v,'EtOH')>.2) return 'ethanol'; return null; };
// Once only the product is left, it counts as one ingredient that you made yourself.
export function collapse(v,force) { if (!v.pages.size) return; const left=Object.keys(v.n).filter(s=>v.n[s]>.02&&SPECIES[s].p!=='v'); if (!force && (left.length!==1||vol(v)>.06)) return; v.depth=(v.depth||0)+[...v.pages].filter(p=>!p.startsWith('f-')).length; v.added={['own:'+nameOf(v)]:1}; v.told={}; v.pages=new Set(); v.phSeen=new Set(); v.grown=v.fast=0; }
// Chlorine, however it is made in the glass, must never meet ammonia or an ammonium salt: that can make an explosive. n: what is in the glass, give: what is about to go in. Every pour, tube, filter, still and burette asks this.
const AMMONIA=['NH3','NH4','NH4Cls','CuNH3','ZnNH3'], CHLORINE=['Cl2','Cl2aq','OCl','Bleach'], CHLORIDE=['Cl','NaCls','KCls','NH4Cls','HClaq'], PURPLE=['MnO4','KMnO4s','K2MnO4s'], OXIDISER=[...PURPLE,'MnO2','MnO2s','Cr2O7','CrO4','H2O2'];
export const trap = (n,give={}) => { const has=l=>l.some(s=>(n[s]||0)>.01||(give[s]||0)>0);
  return has(AMMONIA)&&(has(CHLORINE)||has(CHLORIDE)&&(has(PURPLE)&&has(['H','HClaq','H2SO4c'])||has(OXIDISER)&&has(['H2SO4c'])))?REFUSE.find(r=>r.id==='x-cl2-nh3'):null; };
// the pairs first, each with its own words; then the trap, also where the ammonia has used the acid up, so that every order is refused
export const refuse = (v,id) => REFUSE.find(r=>!(r.dry&&amt(v,'H2O')>.6)&&(r.b.includes(id)&&r.a.some(s=>amt(v,s)>.01)||r.b2?.includes(id)&&r.a2.some(s=>amt(v,s)>.01)))||trap(v.added?.hcl?{...v.n,H:1}:v.n,CHEMICALS.find(c=>c.id===id)?.give);
export function found(v,id) { if (v.pages.has(id)) return; v.pages.add(id); v.ev.push({t:'page',id,...verdict(v,id)}); }
// Every mishap, wherever it starts, is one of these. The game has one way to answer it: upset() in main.js.
const UPSET=new Set(MISHAPS.flatMap(m=>m.slice(1)));
export const mishap = e => UPSET.has(e.kind||e.t) && (e.t!=='ignite' || !!e.whoosh);
export function slip(v,kind,lose=0) { // something went wrong in the player's hands
  const wet={}; for (const s in v.n) if ('lac'.includes(SPECIES[s].p)) { const x=v.n[s]*lose; if (x>0) { wet[s]=x; v.n[s]-=x; } }
  v.messy=v.messy||kind; v.ev.push({t:'slip',kind,lost:wet});
}
export const drop = v => crack(v,'drop'); // let go of from high up
function crack(v,kind) { v.ev.push({t:'crack',kind,lost:{...v.n},fire:v.fire,burner:v.burner}); clear(v); v.burner=0; }
// also: the same reaction with another form of the same substance (fine powder for chips). lit, flame: the same reaction started by a splint or by the burner's own flame.
const swap=(o,m)=>Object.fromEntries(Object.entries(o||{}).filter(([s])=>m[s]!==0).map(([s,n])=>[m[s]||s,n]));
export const RUN=ROWS.flatMap(r=>[r,r.also&&{...r,needs:swap(r.needs,r.also),w:swap(r.w,r.also),key:r.id+'+also',row:r},r.lit&&{...r,w:r.lit,minT:undefined,act:'lit',key:r.id+'+lit',row:r},r.flame&&{...r,act:undefined,minT:560,hard:1,key:r.id+'+flame',row:r}].filter(Boolean));
const KEY=RUN.map(r=>r.act?null:Object.keys(r.needs)[0]||Object.keys(r.w||{})[0]||null); // a row cannot run without this one, so most rows are skipped at once
// An equation is shown only over a glass that holds what it names: acid on marble is not always hydrochloric acid
const NAMES=[[/Cl(?![a-z])/,/Cl/],[/SO₄/,/SO4|alum/i],[/Na/,/Na/],[/NO₃/,/NO3/],[/NH₃/,/NH3/],[/K(?![a-z])/,/^K|alum/],[/Ca(?!₃?O₃.*Mg)/,/^Ca|^Bleach|^Plaster|^Gypsum/]];
export function eqFits(eq,v) { const left=eq.split(/[→⇌]/)[0], held=Object.keys(v.n).filter(s=>v.n[s]>1e-4).concat(Object.keys(v.head).filter(s=>v.head[s]>1e-4));
  if (/(^|[\s\d])CO₂/.test(left) && !v.co2) return false;
  return NAMES.every(([said,has])=>!said.test(left)||held.some(s=>has.test(s))); }
function tell(v,r0) { const r=r0.row||r0;
  if (r.q && !v.told[r.id]) { v.told[r.id]=1; v.ev.push({t:'quiet',row:r}); } // no words, but the assistant saw it
  if (r.q || v.told[r.id] || r.sayT && v.T<r.sayT) return;
  v.told[r.id]=1; v.ev.push(r.eq&&!eqFits(r.eq,v)?{t:'row',row:r,bare:1}:{t:'row',row:r}); // bare: it ran, but not with what its equation names
  if (r.book) found(v,r.book);
}
// More metal, more hydrogen, a bigger bang. One lump is 1, two are half as big again, and four are as many as the bench can take. Counts what has already reacted, so a late lump adds to the first.
export const ALKALI=['NaM','KM','LiM'];
export const charge=v=>{ const n=ALKALI.reduce((a,s)=>a+amt(v,s),0)+(v.spent||0); return Math.min(2.2,Math.max(.75,n**.6)); };
function run(v,r,dt) {
  const c=v.clock, id=r.key||r.id; c[id]=(c[id]||0)+dt;
  if (r.delay && c[id]<r.delay) return;
  tell(v,r);
  if (r.fuse!==undefined) { if (c[id]>=r.fuse) { v.ev.push({t:'bang',size:r.bang*charge(v),row:r}); return 'bang'; } }
  else if (r.bang) v.ev.push({t:'flash',size:r.bang,row:r});
  if (r.hot) v.T=Math.max(v.T,r.hot);
  if (r.strip) for (const s of r.anyw) delete v.n[s];
  if (r.burn) { v.fire=r.burn; if (r.whoosh) v.messy=v.messy||'fire'; v.ev.push({t:'ignite',fuel:r.burn,whoosh:r.whoosh,row:r}); }
  const list=Object.entries(r.needs); if (!list.length) { for (const s in r.makes) put(v,s,r.makes[s]); return; }
  let x=Math.min(...list.map(([s,k])=>amt(v,s)/k));
  if (r.rate) x=Math.min(x, r.rate*dt*(r.fire?1:Math.max(.3,1+Math.min(60,v.T-25)/45))*(v.stir>0?2:1));
  if (r.over) for (const s in r.over) x=Math.min(x,(share(v,s)-lerpT(r.over[s],v.T))*vol(v)/r.needs[s]);
  if (r.fuse!==undefined) v.spent=(v.spent||0)+x;
  if (r.grow) { v.grown=(v.grown||0)+x; if (v.ice) v.fast=(v.fast||0)+x; }
  for (const [s,k] of list) { put(v,s,-k*x); if (v.n[s]<(SPECIES[s].form==='lump'||SPECIES[s].form==='ribbon'?.03:EPS*2.5)) delete v.n[s]; } // the last speck of a lump goes with the rest
  for (const s in r.makes) put(v,s,r.makes[s]*x);
  if (r.trace) for (const s in r.trace) if (amt(v,s)<r.trace[s]) put(v,s,r.trace[s]*dt);
  if (r.heat) { v.T+=r.heat*x/Math.max(.6,vol(v)*.8); if (r.id==='dilute'||r.id[0]==='n') v.busyHeat=1; }
  for (const s in r.makes) if (SPECIES[s].p==='c' && x>.001) v.cloudAge=Math.min(v.cloudAge,1);
  if (!v.busy?.move) v.busy=r;
}

// o.id: which bottle. o.fast: poured in a rush.
export function add(v,give,scale=1,o={}) {
  const wet=(give.H2O||0)*scale, any=wet+(give.EtOH||0)*scale+(give.HAcL||0)*scale+(give.H2SO4c||0)*scale;
  if (v.T>300 && any>.03) { crack(v,'crackCold'); return; }
  if (o.id) { collapse(v); v.added[o.id]=(v.added[o.id]||0)+scale; if (DYES.includes(o.id)) { if (v.added[o.id]>2.01 && !v.told.strong) { v.told.strong=1; slip(v,'strong'); } if (DYES.filter(d=>v.added[d]).length>1 && !v.told.muddy) { v.told.muddy=1; slip(v,'muddy'); } } }
  if (amt(v,'H2SO4c')>.4 && (give.EtOH||0)*scale>.2 && amt(v,'EtOH')<.2 && vol(v)<amt(v,'H2SO4c')*1.5) { slip(v,'acid2',.15); v.T=Math.max(v.T,85); put(v,'smoke',.5); }
  if (wet>0 && (v.wetAcid>0 || amt(v,'H2SO4c')>.4 && amt(v,'H2O')<amt(v,'H2SO4c'))) { v.wetAcid=(v.wetAcid||0)+wet; if (v.wetAcid>.25) { v.wetAcid=-9; found(v,'spit'); slip(v,'acid',.25); v.T=Math.max(v.T,96); } }
  if (amt(v,'syrup')+(give.syrup||0)>.01 && amt(v,'CO2aq')+(give.CO2aq||0)*scale>.5 && [...Object.keys(give),...Object.keys(v.n)].some(s=>SPECIES[s].p==='s')) v.nuc=1.2;
  for (const s in give) put(v,s,give[s]*scale);
  // cold liquid cools a hot vessel; a red-hot dry one makes it hiss
  if (wet>0 || give.EtOH) { const w=wet+(give.EtOH||0)*scale, V=vol(v); if (v.T>110) { v.ev.push({t:'hiss'}); put(v,'steam',.4); } v.T+=(AMBIENT-v.T)*Math.min(1,w/V*(v.T>110?1:.95)); }
  for (const s in give) if (SPECIES[s].p==='s'||SPECIES[s].p==='c') v.cloudAge=0;
  if (v.fire && any>0) { if (wet>=any/2) fight(v,'water',o.fast); else if (give.EtOH||give.HAcL) slip(v,'fuel',.1); }
  const over=vol(v)-v.cap; if (over>0) { const f=v.cap/(v.cap+over); for (const s in v.n) if (!'sc'.includes(SPECIES[s].p)) v.n[s]*=f; if (!(v.overT>(v.life||0)-1.5)) { v.overT=v.life||0; slip(v,'over'); } }
  else if (o.fast && any>0 && vol(v)/v.cap>.42 && !(v.splashed>v.life-1.5)) { v.splashed=v.life; slip(v,'splash',.12); }
  v.age=0;
}

export function tick(v,dt) {
  v.flux={}; v.born={}; v.dt=dt; v.busy=null; v.age+=dt; v.cloudAge+=dt; v.stir=Math.max(0,(v.stir||0)-dt);
  for (const g in v.head) { v.head[g]*=Math.exp(-dt/(g==='H2'?9:14)); if (v.head[g]<1e-5) delete v.head[g]; }
  if (amt(v,'Cl2')) put(v,'Cl2',-Math.min(v.n.Cl2,(v.T>60?.09:.012)*dt)); // a hot glass drives the gas out
  if (v.n.CO2v) { v.head.CO2=Math.max(v.head.CO2||0,v.n.CO2v); const x=Math.min(v.n.CO2v,(vol(v)>.2?.6:.01)*dt); put(v,'CO2v',-x); if (vol(v)>.2) put(v,'CO2aq',x); } // heavy gas lies in the glass and dissolves when there is water
  // mixing with water is not a reaction: the pure acid just becomes dilute
  if (v.n.HAcL && amt(v,'H2O')>.3) { const x=Math.min(v.n.HAcL,dt*2); put(v,'HAcL',-x); put(v,'HAc',x*1.6); put(v,'H2O',x*.5); }
  const V=vol(v);
  // heat in, heat out
  const hard=v.burner>1; v.life=(v.life||0)+dt;
  if (v.burner) v.T+=(V>.06 ? (hard?17:9)/Math.max(.8,V*.45) : hard?150*(1-v.T/1080):60*(1-v.T/420))*dt;
  if (v.bath) v.T+=(74-v.T)*dt*.28;
  for (const [s,hot] of SPOILS) if (v.T>hot && v.n[s]) { const x=v.n[s]; delete v.n[s]; put(v,s+'X',x); }
  if (v.ice) { if (v.T>300) return crack(v,'crackCold'); v.T+=(3-v.T)*dt*.22; }
  if (hard && v.T>620 && isEmpty(v)) return crack(v,'crackDry');
  if (!v.burner && !v.ice && !v.bath) v.T+=(AMBIENT-v.T)*dt*(V>.06?.075:.25);
  const boil = V>.06 ? (share(v,'EtOH')>.28?79:amt(v,'H2SO4c')>V*.6?290:100) : MAX_DRY;
  if (v.T>=boil) { v.T=boil;
    if (V>.06) { const s=share(v,'EtOH')>.28?'EtOH':'H2O', x=Math.min(amt(v,s),(hard?.26:v.burner?.16:.02)*dt); put(v,s,-x); if (x>0) { v.flux.steam=(v.flux.steam||0)+x; v.boiled=[s,x];
      // pushed too hard: too full it climbs out, nearly dry it spits
      v.rage=hard&&(V/v.cap>.62||V<.45&&s==='H2O'&&!v.still&&saltOf(v)>.2)?(v.rage||0)+dt:0; if (v.rage>(V<.45?1.1:2)) { v.rage=0; slip(v,V<.45?'bump':'boil',V<.45?.1:.2); }
      if (!v.burner && !v.bath && v.busyHeat) { v.busyHeat=0; slip(v,'hot',.12); } } }
  } else v.boiled=null;
  if (V<=.07 && v.T>=99 && (v.burner||v.T>110)) for (const s of ['H2O','EtOH']) delete v.n[s]; // the last film of liquid flashes off
  if (v.nuc>0) { v.nuc-=dt; const x=Math.min(amt(v,'CO2aq'),1.1*dt); put(v,'CO2aq',-x); put(v,'CO2',x); }
  for (let i=0;i<RUN.length;i++) { const r=RUN[i]; if (!(KEY[i]&&!(v.n[KEY[i]]>0)) && ready(v,r)) { if (run(v,r,dt)==='bang') return clear(v); } else if (v.clock[r.key||r.id]) v.clock[r.key||r.id]=Math.max(0,v.clock[r.key||r.id]-dt*2); }
  const rush=((v.flux.CO2||0)+(v.flux.H2||0)+(v.flux.O2||0))/dt; if (rush>.55 && vol(v)/v.cap>.55 && v.busy && !v.busy.move && !v.told.foam) { v.told.foam=1; slip(v,'foam',.1); }
  if (v.fire && v.lid) { v.air=(v.air??1)-dt*.9; if (v.air<=0 && FIRES[v.fire].lid[0]>0) { v.fire=null; v.ev.push({t:'out',how:'lid'}); } }
  if (v.fire && !RUN.some(r=>r.fire===v.fire && ready(v,r))) { v.fire=null; v.ev.push({t:'out',how:'wait'}); }
  indicators(v,dt);
  if ((v.grown||0)>.25 && (v.fast||0)>v.grown*.6 && amt(v,'alumX')>.2 && !v.told.snow) { v.told.snow=1; found(v,'snow'); v.ev.push({t:'row',row:{id:'snow',...SAYS.snow}}); }
}
function indicators(v,dt) {
  const q=pH(v), d=dt*9; v.pHv = v.pHv===undefined||vol(v)<.2 ? q : v.pHv+Math.max(-d,Math.min(d,q-v.pHv));
  if (vol(v)<.2) return; const p=v.pHv;
  if (amt(v,'phph') && p>9) { found(v,'pink'); say(v,'pink'); }
  if (amt(v,'litmus')) { const c=p<5?'red':p>8?'blue':null; if (c) { v.phSeen.add('l'+c); say(v,'l'+c); } if (v.phSeen.has('lred')&&v.phSeen.has('lblue')) found(v,'litmus'); }
  if (amt(v,'cabbage')) { const c=p<5?'red':p>9?'green':null; if (c) { v.phSeen.add('c'+c); say(v,'c'+c); } if (v.phSeen.has('cred')&&v.phSeen.has('cgreen')) found(v,'cabbage'); }
  if (amt(v,'univ')) { const c=univName(p); if (!v.phSeen.has(c)) { v.phSeen.add(c); say(v,'u'+c); }
    if (['red','orange','yellow','green','blue','violet'].filter(x=>v.phSeen.has(x)).length>=4) found(v,'rainbow'); }
}
function say(v,id){ if(!v.told[id]){ v.told[id]=1; v.ev.push({t:'row',row:{id,dye:1,...SAYS[id]}}); } } // dye: an indicator has turned

export function act(v,name,power=.3) { // lit, shake (power 0 to 1)
  const before=v.ev.length; let hit=null;
  if (name==='shake') { v.stir=3; v.cloudAge=0;
    if (power>.7 && vol(v)/v.cap>.3) slip(v,'shake',.15);
    if ((v.grown||0)>.1 && power>.35) { v.fast=(v.fast||0)+v.grown; if (!v.told.broken) { v.told.broken=1; slip(v,'broken'); } } if (amt(v,'CO2aq')>.2) { const r=ROWS.find(r=>r.id==='fizz-solid'); tell(v,r); v.nuc=1.4; hit=r; } return hit; }
  for (const r of RUN) if (r.act===name && ready(v,r,name)) { v.told[r.id]=0; run(v,r,.1); hit=r; break; }
  if (hit?.head) for (const g in hit.head) { hit.amount=v.head[g]; if (!hit.out) delete v.head[g]; }
  return hit;
}
export function breathe(v,x=.03) { if (vol(v)>.2) put(v,'CO2aq',x); }
export function drip(v,kind,x=.02) { const p0=pH(v); add(v,kind==='acid'?{H2O:x*.6,H:x,Cl:x}:{H2O:x*.6,Na:x,OH:x}); v.drops+=x; tick(v,.001); const p1=pH(v);
  if (amt(v,'phph')&&((p0>8.6&&p1<8.6)||(p0<8.6&&p1>8.6))) { v.endAt=v.drops; return 'end'; } return null; }
export function flameTest(v) {
  const f=FLAMES.find(f=>f.any.some(s=>amt(v,s)>(f.min||.02))); return f||null;
}
export function gasOf(v) { // the gas a tube would carry off, and what it becomes in water
  const m={CO2:'CO2aq',NH3g:'NH3',H2S:'H2Saq',SO2:'SO2aq',HClg:'HClaq'}; const out={}; for (const g in v.flux) if (m[g]) out[m[g]]=(out[m[g]]||0)+v.flux[g]; return out;
}
export function clear(v) { v.n={}; v.spent=0; v.co2=0; v.lime=0; v.ash=0; v.chained=0; v.T=AMBIENT; v.head={}; v.flux={}; v.fire=null; v.clock={}; v.told={}; v.phSeen=new Set(); v.drops=0; v.endAt=null; v.grown=v.fast=0; v.nuc=0; v.busy=null; v.boiled=null; v.pHv=undefined; v.added={}; v.depth=0; v.messy=null; v.pages=new Set(); v.lid=false; v.air=1; v.fought=null; v.sand=0; v.wetAcid=0; v.rage=0; v.splashed=undefined; v.busyHeat=0; v.overT=undefined; v.boiled=null; }

const byAmount=(v,ps)=>Object.keys(v.n).filter(s=>ps.includes(SPECIES[s].p)).sort((a,b)=>v.n[b]-v.n[a]);
export function solidsOf(v) { return Object.fromEntries(byAmount(v,'sc').map(s=>[s,v.n[s]])); }
const SALTS=[['Na','Cl','salt water'],['Cu','SO4','copper sulphate solution'],['Cu','Cl','copper chloride solution'],['Fe2','Cl','iron(II) chloride solution'],['Fe2','SO4','iron(II) sulphate solution'],['Zn','Cl','zinc chloride solution'],['Zn','SO4','zinc sulphate solution'],['Mg','Cl','magnesium chloride solution'],['Mg','SO4','magnesium sulphate solution'],['Ca','Cl','calcium chloride solution'],['Ca','OH','limewater'],['Na','OH','sodium hydroxide solution'],['K','OH','potassium hydroxide solution'],['Li','OH','lithium hydroxide solution'],['Na','Ac','sodium acetate solution'],['Na','CO3','washing soda solution'],['Na','HCO3','baking soda solution'],['NH4','Cl','ammonium chloride solution'],['Fe3','Cl','iron(III) chloride solution'],['K','I','potassium iodide solution'],['Ag','NO3','silver nitrate solution'],['Pb','NO3','lead nitrate solution'],['Cu','NO3','copper nitrate solution'],['K','Al','alum solution'],['H','Cl','hydrochloric acid'],['H','SO4','sulphuric acid'],['Na','OCl','bleach']];
// Water is called water only when nothing else is in it. What has no name of its own is called by the most of what is dissolved.
function dissolved(v) { const l=byAmount(v,'la').filter(s=>s!=='H2O'&&v.n[s]>.02), ion=s=>/ ions$/.test(SPECIES[s].name), cat=l.find(s=>ion(s)&&!['OH','H'].includes(s)), an=l.find(s=>['Cl','SO4','NO3','CO3','HCO3','Ac','I','SCN','OH'].includes(s)), whole=l.filter(s=>!ION.has(s)&&!['Cl','SO4','NO3','I','SCN'].includes(s))[0];
  if (whole&&!(cat&&an&&v.n[an]>v.n[whole])) return SPECIES[whole].name; if (cat&&an) return SPECIES[cat].name.replace(/ ions$/,'')+' '+SPECIES[an].name.replace(/ ions$/,'')+' solution'; return l.length?SPECIES[l[0]].name+' in water':'water'; }
export function nameOf(v) {
  const solid=byAmount(v,'sc').filter(s=>v.n[s]>.03)[0], V=vol(v);
  if (V<.1 && !solid && amt(v,'Cl2')>.1) return 'chlorine';
  if (V<.1) return solid?SPECIES[solid].name:'a dry crust';
  const strong=['FeSCN','CuNH3','Cr2O7','CrO4','Cr3','I2st','I2','MnO4','OCl'].find(s=>amt(v,s)>.03);
  const test=['Bened','Biuret','BiuP'].find(s=>amt(v,s)>.03);
  let liq=strong?SPECIES[strong].name+' solution':test?SPECIES[test].name:null;
  if (!liq) { let best=.03; for (const [a,b,n] of SALTS) { const x=Math.min(amt(v,a),amt(v,b)); if (x>best) { best=x; liq=n; } } }
  if (!liq) liq=share(v,'EtOH')>.5?'ethanol':amt(v,'H2SO4c')>.2?'strong acid':amt(v,'HAc')>.1?'vinegar':amt(v,'NH3')>.1?'ammonia solution':dissolved(v);
  return solid?SPECIES[solid].name+' in '+liq:liq;
}

export function magnet(v) { // takes the iron and nothing else
  const fe=amt(v,'FeM'); if (fe<=.02) return {fe:0,say:amt(v,'FeS')>.05?'magnetFeS':'magnetNo'};
  const mixed=amt(v,'S')>.05; if (mixed) found(v,'magnet'); delete v.n.FeM; delete v.added.iron; return {fe,say:mixed?'magnet':'magnetFe'};
}
const GAS=['CO2','H2','O2','NH3g','H2S','SO2','HClg'];
export const FULL=2.6; // more gas than this and the balloon bursts
export function catchGas(v,b) { for (const g of GAS) if (v.flux[g]) b[g]=(b[g]||0)+v.flux[g]; const all=GAS.reduce((a,g)=>a+(b[g]||0),0), of=g=>(b[g]||0)/(all||1); return {all,up:of('H2')>.85,down:of('CO2')>.85}; }

export function filter(v) { // the liquid runs through, the solid stays
  const out={}; for (const s in v.n) if ('la'.includes(SPECIES[s].p)) { out[s]=v.n[s]; delete v.n[s]; }
  for (const s in v.n) if (SPECIES[s].p==='c') v.cloudAge=99;
  collapse(v,true); v.fire=null; return out;
}
// What stays behind when water boils off. With anything else in the glass, nothing that comes over is called clean.
const STAYS=new Set('H2O EtOH OH Na K Li Ca Mg Zn Al Cu Fe2 Fe3 Pb Ag Mn Cr3 Cl SO4 NO3 CO3 I SCN MnO4 CrO4 Cr2O7 AlOH4 ZnOH4 sugarAq glucose starch phph litmus univ cabbage'.split(' '));
export const staysBehind = v => !(amt(v,'H')>.02&&(amt(v,'Cl')>.02||amt(v,'NO3')>.02||amt(v,'SCN')>.02||amt(v,'I')>.02)) && Object.keys(v.n).every(s=>v.n[s]<.005||STAYS.has(s)||'sc'.includes(SPECIES[s].p)&&!['Bleach','S','Smelt','Sp','NH4Cls','NaM','KM','LiM'].includes(s));
export function distil(v) { // what boiled off this tick, as clean liquid
  return v.boiled ? {[v.boiled[0]]:v.boiled[1]} : null;
}

// Fighting a fire in the glass. Returns what happened, for the picture and the caption.
export function fight(v,how) {
  const f=v.fire; if (!f) return null; const [ok,why]=FIRES[f][how];
  if (how==='water' && v.fought===how) return null;
  v.fought=how; const res={t:'fight',how,fuel:f,ok,why};
  if (how==='lid') { v.lid=true; v.air=1; v.lidAt=v.life||0; }
  else if (ok>0) { v.fire=null; if (how==='sand') { v.n={}; v.sand=1; v.messy=v.messy||'sand'; } else if (how==='water') v.T=Math.min(v.T,60); else v.T=Math.min(v.T,90); }
  v.ev.push(res);
  if (ok===-1 && how==='water') { slip(v,'splash',.3); if (f==='EtOH') v.ev.push({t:'pool',amount:1.2}); }
  if (ok===-2) { v.ev.push({t:'bang',size:1.1,row:{id:'metal-fire',t:'Worse',why}}); clear(v); }
  return res;
}
export function merge(v,from,part,o={}) { // pour one glass into another; what went into it comes along
  const give={}; for (const s in from.n) if (SPECIES[s].p!=='s'||part>.9||from.n[s]<.05) { give[s]=from.n[s]*part; from.n[s]-=give[s]; if (from.n[s]<EPS) delete from.n[s]; }
  v.depth=Math.max(v.depth||0,from.depth||0); const T0=v.T, V0=vol(v), V1=vol({n:give}); for (const a in from.added) v.added[a]=Math.max(v.added[a]||0,from.added[a]); v.messy=v.messy||from.messy;
  add(v,give,1,{fast:o.fast}); if (V0+V1>.05) v.T=(T0*V0+from.T*V1)/(V0+V1);
}
