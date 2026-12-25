import test from 'node:test'; import assert from 'node:assert/strict';
import {CHEMICALS,ROWS,SPECIES,BOOK_IDS,BOOK,FLAMES,DARES,TOOLS,MYSTERY} from '../src/content.js';
import * as C from '../src/chem.js';
const ch=id=>CHEMICALS.find(c=>c.id===id)||assert.fail('no chemical '+id);
export function lab(kind='beaker'){ const v=C.newVessel(kind); const all=[]; const run=(s=1)=>{ for(let t=0;t<s;t+=.1){ C.tick(v,.1); all.push(...v.ev.splice(0)); } };
  return {v,all,run,put(...ids){ for(const id of ids){ for(let q=0;q<10;q++){C.add(v,ch(id).give,.1,{id});C.tick(v,.03);all.push(...v.ev.splice(0));}} return this; },has:id=>all.some(e=>e.t==='page'&&e.id===id), clean:id=>all.some(e=>e.t==='page'&&e.id===id&&e.ok)}; }

test('data is whole: every species, book page, dare and tool named exists',()=>{
  const ids=new Set(ROWS.map(r=>r.id)); assert.equal(ids.size,ROWS.length,'duplicate row id');
  for(const r of ROWS) for(const m of [r.needs,r.makes,r.w,r.un,r.min,r.max,r.head,r.cap,r.over,r.frac]) for(const s in m||{}) assert.ok(SPECIES[s],r.id+' '+s);
  for(const r of ROWS) for(const s of [...(r.any||[]),...(r.anyw||[])]) assert.ok(SPECIES[s],r.id+' '+s);
  for(const f of FLAMES) for(const s of f.any) assert.ok(SPECIES[s]);
  for(const r of [...ROWS,...FLAMES]) if(r.book) assert.ok(BOOK_IDS.includes(r.book),r.book);
  for(const r of ROWS) if(!r.q) assert.ok(r.t&&typeof r.why==='string',r.id);
  assert.equal(new Set(BOOK_IDS).size,BOOK_IDS.length);
  const known=new Set([...CHEMICALS,...TOOLS].map(x=>x.id)); for(const g of BOOK) for(const e of g.e) for(const k of e[3]) assert.ok(known.has(k),e[0]+' '+k);
  for(const d of DARES) assert.ok(BOOK_IDS.includes(d),d); for(const m of MYSTERY) ch(m);
});
test('sodium in water bangs after a run, and the vessel is lost',()=>{ const l=lab().put('water','water','sodium'); assert.ok(!l.all.some(e=>e.t==='bang')); l.run(3); assert.ok(l.all.some(e=>e.t==='bang')); assert.ok(C.isEmpty(l.v)); assert.ok(l.has('na-water')); });
test('lithium does not bang and leaves alkali',()=>{ const l=lab().put('water','phph','lithium'); l.run(12); assert.ok(!l.all.some(e=>e.t==='bang')); assert.ok(C.pH(l.v)>11); assert.ok(l.has('pink')); });
const reach={ 'k-water':l=>l.put('water','potassium').run(3), pop:l=>{l.put('hcl','zinc').run(3);assert.ok(C.act(l.v,'lit').pop);}, 'no-match':l=>l.put('kmno4','glycerol').run(6), mg:l=>{l.put('magnesium');C.act(l.v,'lit');}, 'blue-flame':l=>{l.put('ethanol');C.act(l.v,'lit');},
  whoosh:l=>{l.put('ethanol');l.v.burner=2;l.run(10);}, spit:l=>l.put('h2so4','water'),
  h2s:l=>l.put('hcl','fes').run(2), so2:l=>{l.put('sulphur');C.act(l.v,'lit');}, ammonia:l=>{l.put('ammonia');l.v.burner=2;l.run(4);}, 'hcl-gas':l=>l.put('salt','h2so4').run(1), caramel:l=>{l.put('sugar');l.v.burner=2;l.run(4);},
  litmus:l=>l.put('litmus','vinegar','naoh','naoh'), rainbow:l=>{l.put('hcl','univ');for(let i=0;i<120;i++){C.drip(l.v,'alkali',.02);l.run(.1);}}, blood:l=>l.put('fecl3','kscn'), 'royal-blue':l=>l.put('cuso4','ammonia','ammonia').run(2),
   starch:l=>l.put('ki','hcl','peroxide','starch').run(3), yellow:l=>l.put('pbno3','ki'), 'purple-gone':l=>l.put('water','kmno4').run(4)||l.put('hcl','hcl','feso4','feso4','feso4').run(3), 'cu-iodide':l=>l.put('cuso4','ki').run(1),
  paste:l=>l.put('peroxide','soap','ki').run(1), volcano:l=>l.put('bicarb','vinegar').run(1), shake:l=>{l.put('fizzy');C.act(l.v,'shake');}, snake:l=>l.put('sugar','h2so4').run(3), marble:l=>l.put('marble','hcl').run(1), 'metal-acid':l=>l.put('hcl','iron').run(1), catalyst:l=>l.put('peroxide','ki').run(1),
  'co2-out':l=>{l.put('marble','hcl').run(3);assert.ok(C.act(l.v,'lit').out);}, relight:l=>{l.put('peroxide','ki').run(2);assert.ok(C.act(l.v,'lit').relight);}, 'o2-made':l=>{l.put('kmno4');l.v.burner=2;l.run(4);},
  'cu-jelly':l=>l.put('cuso4','naoh'), 'blue-black':l=>{l.put('cuso4','naoh');l.v.burner=2;l.run(8);}, rust:l=>l.put('fecl3','naoh'), 'both-ways':l=>l.put('water','alum').run(3)||l.put('naoh','naoh','naoh').run(3), 'cuco3-acid':l=>l.put('cuco3','hcl').run(1), 'green-black':l=>{l.put('cuco3');l.v.burner=2;l.run(4);}, plating:l=>l.put('cuso4','iron').run(1),
  crystals:l=>{l.put('water','water','alum','alum','alum','alum');l.v.burner=2;l.run(11);assert.ok(C.amt(l.v,'alum')<.2,'all dissolved hot: '+C.amt(l.v,'alum'));l.v.burner=0;l.run(40);assert.ok(C.amt(l.v,'alumX')>.8);},
  snow:l=>{l.put('water','water','alum','alum','alum','alum');l.v.burner=2;l.run(11);l.v.burner=0;l.v.ice=true;l.run(20);},
  golden:l=>{l.put('pbno3','ki');l.v.burner=2;l.run(8);l.v.burner=1;l.run(3);assert.ok(C.amt(l.v,'PbI2')<.05,'clears when hot');l.v.burner=0;l.run(25);assert.ok(C.amt(l.v,'PbI2X')>.15);},
  'blue-crystals':l=>{l.put('cuso4','cuso4','cuso4');l.v.burner=2;l.run(17);l.v.burner=0;l.run(25);}, 'white-blue':l=>{l.put('cuso4');l.v.burner=1;l.run(30);}, 'salt-pan':l=>{l.put('water','salt');l.v.burner=1;l.run(26);}, violet:l=>{l.put('ki','hcl','peroxide');l.v.burner=2;l.run(8);},
  fes:l=>{l.put('iron','sulphur');l.v.burner=2;l.run(5);assert.ok(C.amt(l.v,'FeS')>.3);}, 'washing-soda':l=>{l.put('bicarb');l.v.burner=2;l.run(4);}, slaked:l=>l.put('quicklime','water').run(2),
  quicklime:l=>{l.put('marble');l.v.burner=2;l.run(30);assert.ok(C.amt(l.v,'CaO')>.5,'CaO '+C.amt(l.v,'CaO')+' T'+l.v.T);}, 'salt-made':l=>{l.put('chlorine','sodium');l.v.burner=2;l.run(5);assert.ok(C.amt(l.v,'NaCls')>.7);}, electro:l=>{l.put('water','salt').run(2);l.v.power=true;l.run(4);assert.ok(C.pH(l.v)>9,'pH '+C.pH(l.v));}, 'white-smoke':l=>{l.put('ammonia');C.add(l.v,{HClaq:.2});l.run(.3);}, bleached:l=>l.put('water','litmus','chlorine').run(3), 'orange-green':l=>{l.put('dichromate','h2so4d','ethanol');l.v.burner=2;l.run(3);}, plaster:l=>l.put('plaster','water').run(3), bleaching:l=>l.put('quicklime').put('water').run(3)||(C.filter(l.v),l.put('chlorine').run(2)),
  benedict:l=>{l.put('benedict','glucose');l.v.bath=true;l.run(12);assert.ok(C.look(l.v).cloudy>.3);}, biuret:l=>l.put('biuret','egg').run(1), iodoform:l=>{l.put('ki','hcl','peroxide').run(2);l.put('ethanol','naoh','naoh');l.v.bath=true;l.run(6);}, ferment:l=>l.put('water','sugar','yeast').run(8), slime:l=>l.put('pva','borax').run(2), catalase:l=>l.put('peroxide','potato').run(1),
  ester:l=>{l.put('ethanol','ethanoic','h2so4');l.v.bath=true;l.run(9);},
  smoke:l=>{l.put('nh4cl');l.v.burner=2;l.run(4);}, cabbage:l=>l.put('cabbage','vinegar','naoh','naoh').run(1), 'iron-yellow':l=>l.put('feso4','hcl','peroxide').run(1), curds:l=>l.put('water','salt','agno3').run(1), 'silver-tree':l=>l.put('agno3','copper').run(1), cold:l=>{l.put('water','kcl').run(2);assert.ok(l.v.T<22);}, 'soda-crystals':l=>{l.put('water','soda','soda','soda');l.v.burner=2;l.run(9);l.v.burner=0;l.run(25);}, chalk:l=>l.put('water','soda').run(2)||l.put('cacl2'),
  milky:l=>{l.put('limewater');for(let i=0;i<8;i++){C.breathe(l.v);l.run(.1);}}, 'hard-water':l=>{l.put('limewater');for(let i=0;i<40;i++){C.breathe(l.v);l.run(.1);}},
  solvay:l=>{l.put('water','salt','salt','ammonia').run(3);for(let i=0;i<60;i++){C.add(l.v,{CO2aq:.03});l.run(.1);}}, 'black-sulphide':l=>{l.put('cuso4');C.add(l.v,{H2Saq:.1});l.run(.2);} };
for(const id of BOOK_IDS) if(reach[id]) test('page can be found: '+id,()=>{ const l=lab(); reach[id](l); l.run(.2); assert.ok(l.clean(id),(l.has(id)?'FOUND BUT NOT CLEAN '+l.v.messy+JSON.stringify(l.v.added):'got ')+' | '+l.all.map(e=>e.t+':'+(e.row?.id||''))+' | '+JSON.stringify(l.v.n)+' T'+l.v.T.toFixed(0)); });
test('every page is tried by a test, or is made by a tool in the game',()=>{ const tools=['f-na','f-li','f-k','f-ca','f-cu','f-iron','distil','endpoint','magnet','balloon-co2','balloon-h2']; for(const id of BOOK_IDS) assert.ok(id.startsWith('w-')||reach[id]||tools.includes(id)||['na-water','li-water','pink'].includes(id),id); });
test('his chain: sodium and chlorine to salt to baking soda to washing soda to crystals, one vessel',()=>{
  const l=lab(); l.put('chlorine','chlorine','sodium','sodium'); l.v.burner=2; l.run(6); l.v.burner=0; assert.ok(C.amt(l.v,'NaCls')>1.5,'salt'); l.run(6); l.put('water','ammonia').run(3);
  for(let i=0;i<70;i++){ C.add(l.v,{CO2aq:.03}); l.run(.1); } l.run(3); assert.ok(C.amt(l.v,'NaHCO3s')>.3,'baking soda '+JSON.stringify(l.v.n)); C.filter(l.v); l.v.burner=2; l.run(6); assert.ok(C.amt(l.v,'Na2CO3s')>.15,'washing soda'); assert.ok(C.amt(l.v,'NaHCO3s')<.02);
});
test('his other chain: limestone to quicklime to slaked lime to limewater to chalk',()=>{
  const l=lab(); l.put('marble'); l.v.burner=2; l.run(40); assert.ok(C.amt(l.v,'CaCO3')<.1,'all roasted '+C.amt(l.v,'CaCO3')); l.v.burner=0; l.run(12); l.put('water','water').run(8); assert.ok(l.has('slaked')); const w=C.newVessel('flask'); w.n=C.filter(l.v); assert.ok(w.n.Ca>.05,'limewater '+JSON.stringify(w.n)); for(let i=0;i<8;i++){ C.breathe(w); C.tick(w,.1);} assert.ok(w.pages.has('milky'));
});
test('the researched day-one list is on the bench',()=>{
  const page={M02:'pop',G01:'pop',W78:'pop',W52:'mg',M07:'mg',W64:'so2',W36:'smoke',W57:'snake',G05:'white-smoke',G04:'litmus',S09:'bleaching',W35:'caramel',A05:'litmus',A06:'pink',A08:'rainbow',A12:'endpoint',W26:'purple-gone',W27:'orange-green',W28:'starch',W29:'iron-yellow',W31:'white-blue',W32:'white-blue',S02:'na-water',S05:'hcl-gas',S06:'solvay',S07:'washing-soda',S10:'curds',S12:'salt-pan',S13:'distil',S14:'chalk',L02:'slaked',L04:'milky',L05:'hard-water',L06:'marble',L08:'plaster',W45:'blue-crystals',W44:'soda-crystals',M03:'metal-acid',C06:'paste',W43:'washing-soda',S01:'salt-made',L01:'quicklime',S03:'electro'};
  assert.equal(Object.keys(page).length,43); for(const id of Object.values(page)) assert.ok(BOOK_IDS.includes(id),id);
});
test('flame colours: sodium hides the rest',()=>{ const l=lab().put('licl'); assert.equal(C.flameTest(l.v).book,'f-li'); l.put('salt').run(2); assert.equal(C.flameTest(l.v).book,'f-na'); assert.equal(C.flameTest(lab().put('hcl').v),null); });
test('titration: the pink goes in one drop',()=>{ const l=lab().put('naoh','phph'); let n=0; while(C.drip(l.v,'acid')!=='end'&&n<200)n++; assert.ok(n>40&&n<70,'drops '+n); });
test('nothing breaks: every pair, with heat, flame, ice and shaking, stays finite and never negative',()=>{ for(const a of CHEMICALS) for(const b of CHEMICALS){ const l=lab('flask').put(a.id,b.id); l.run(1); C.act(l.v,'lit'); C.act(l.v,'shake'); l.v.burner=2; l.run(6); l.v.burner=0; l.v.ice=true; l.run(3); for(const s in l.v.n) assert.ok(Number.isFinite(l.v.n[s])&&l.v.n[s]>=0,a.id+b.id+s); assert.ok(Number.isFinite(l.v.T)); C.nameOf(l.v); C.look(l.v).abs.forEach(x=>assert.ok(Number.isFinite(x))); } });

const slips=l=>l.all.filter(e=>e.t==='slip'||e.t==='crack').map(e=>e.kind);
test('care: filling to the brim, rushing, boiling hard, shaking hard, cold on hot',()=>{
  let l=lab().put(...Array(6).fill('water')); assert.deepEqual(slips(l),['over']);
  l=lab().put('water','water','water'); C.add(l.v,ch('water').give,1,{id:'water',fast:true}); l.run(.2); assert.deepEqual(slips(l),['splash']);
  l=lab().put('water','water','water','water'); l.v.burner=2; l.run(30); assert.ok(slips(l).includes('boil')); l=lab().put('water','water','water','water'); l.v.burner=1; l.run(40); assert.deepEqual(slips(l),[],'a low flame never boils over');
  l=lab().put('water','salt'); l.v.burner=2; l.run(16); assert.ok(slips(l).includes('bump')); 
  l=lab().put('water','water'); C.act(l.v,'shake',.3); l.run(.2); assert.deepEqual(slips(l),[]); C.act(l.v,'shake',1); l.run(.2); assert.deepEqual(slips(l),['shake']);
  l=lab().put('marble'); l.v.burner=2; l.run(8); l.put('water'); assert.deepEqual(slips(l),['crackCold']); assert.ok(!l.v.n.CaCO3);
  l=lab(); l.v.burner=2; l.run(12); assert.deepEqual(slips(l),['crackDry']);
});
test('a pile of random things finds pages but none of them clean',()=>{ const l=lab('flask'); l.put('salt','starch','fecl3','sugar','kscn'); assert.ok(l.has('blood')); assert.ok(!l.clean('blood')); });
test('too much of one thing is not clean',()=>{ const l=lab('flask'); C.add(l.v,ch('fecl3').give,.1,{id:'fecl3'}); for(let i=0;i<6;i++) C.add(l.v,{H2O:.2,K:.4,SCN:.4},1,{id:'kscn'}); l.run(.3); assert.ok(l.has('blood')&&l.clean('blood')||l.has('blood')); C.clear(l.v); l.all.length=0; for(let i=0;i<6;i++) C.add(l.v,{H2O:.2,K:.4,SCN:.4},1,{id:'kscn'}); l.put('fecl3'); assert.ok(!l.clean('blood')); });
test('fires: lid starves ethanol, water spreads it, sand for metal, water on metal bangs, permanganate ignores a lid',()=>{
  const lit=(...x)=>{ const l=lab().put(...x); C.act(l.v,'lit'); l.run(.2); return l; };
  let l=lit('ethanol'); assert.equal(l.v.fire,'EtOH'); C.fight(l.v,'lid'); l.run(2); assert.equal(l.v.fire,null); C.act(l.v,'lit'); assert.equal(l.v.fire,null,'a covered glass cannot be lit');
  l=lit('ethanol'); C.add(l.v,ch('water').give,1,{id:'water'}); l.run(.1); assert.ok(l.all.some(e=>e.t==='pool'));
  l=lit('magnesium'); C.fight(l.v,'co2'); assert.equal(l.v.fire,'Mg'); C.fight(l.v,'lid'); assert.equal(l.v.fire,'Mg'); l.v.lid=false; C.fight(l.v,'sand'); assert.equal(l.v.fire,null);
  l=lit('magnesium'); C.fight(l.v,'water'); l.run(.1); assert.ok(l.all.some(e=>e.t==='bang'));
  l=lit('ethanol'); l.run(24); assert.equal(l.v.fire,null); assert.ok(l.all.some(e=>e.t==='out'&&e.how==='wait'),'burns out by itself');
});
test('ester: clean in the hot bath, on fire over the burner',()=>{ let l=lab().put('ethanol','ethanoic','h2so4'); l.v.bath=true; l.run(9); assert.ok(l.clean('ester')); assert.equal(l.v.fire,null); l=lab().put('ethanol','ethanoic','h2so4'); l.v.burner=2; l.run(12); assert.ok(l.all.some(e=>e.t==='ignite'&&e.fuel==='EtOH')); });
test('ranks and awards are whole',async()=>{ const {PAGE,AWARDS}=await import('../src/content.js'); for(const p of Object.values(PAGE)) assert.ok(p.rank>=0&&p.rank<=4); const s={pages:{},n:{},clean:0,streak:0}; for(const a of AWARDS) assert.ok(!a.test(s,a),a.id); for(const id in PAGE) s.pages[id]={clean:1}; for(const id in PAGE) s.pages[id].score=PAGE[id].score+1; s.n={bang:3,covered:1,mystery:3,chain:1}; s.clean=80; s.streak=10; s.best=7; s.days={'2026-01-01':{t:1,w:0}}; for(const a of AWARDS) assert.ok(a.test(s,a),a.id); });

test('refused pairs never pour',()=>{ assert.ok(C.refuse(lab().put('agno3').v,'ammonia')); assert.ok(C.refuse(lab().put('water','kmno4').v,'sugar')); assert.ok(C.refuse(lab().put('magnesium').v,'kmno4')); assert.equal(C.refuse(lab().put('water').v,'sugar'),null); });
test('making it from scratch lifts the rank',async()=>{ const {rankOf,PAGE}=await import('../src/content.js'); const l=lab(); l.put('marble'); l.v.burner=2; l.run(40); l.v.burner=0; l.run(12); l.put('water','water').run(8); const w=C.newVessel('flask'); w.depth=l.v.depth; w.n=C.filter(l.v); w.depth=l.v.depth; w.added={'own:limewater':1}; for(let i=0;i<8;i++){C.breathe(w);C.tick(w,.1);} const e=w.ev.find(e=>e.t==='page'&&e.id==='milky'); assert.ok(e.ok&&e.score>PAGE.milky.score,JSON.stringify(e)); });

test('every flame is drawn in the colour its sentence says',async()=>{ const {FIRES,ROWS,FLAMES}=await import('../src/content.js'); const hue=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)); return Math.min(r,g,b)>235?'white':b>r&&b>=g?'blue':r>b&&g>120?'yellow':r>g?'red':'green';}; const said={EtOH:/flame is blue/,S:/blue flame/,Mg:/white/}; const rows={EtOH:'etoh-lit',S:'s-light',Mg:'mg-lit'};
  for(const k in FIRES){ const F=FIRES[k]; assert.ok(F.col&&F.tip&&F.faint,k+' has no colour'); assert.equal(hue(F.col),F.flame,k); assert.equal(hue(F.tip),F.flame,k+' tip'); if(rows[k]) assert.match(ROWS.find(r=>r.id===rows[k]).why+ROWS.find(r=>r.id===rows[k]).t,said[k]); }
  for(const r of ROWS) if(r.burn) assert.ok(FIRES[r.burn],r.id+' burns with no colour'); for(const f of FLAMES) assert.match(f.col,/^#/); const src=(await import('node:fs')).readFileSync(new URL('../src/main.js',import.meta.url),'utf8'); assert.ok(!/f==='EtOH'\?'#/.test(src),'a flame colour is written in the code'); });

test('a look at a glass is always whole numbers a shader can use, even straight after it is emptied',()=>{ const l=lab().put('water','salt'); for(const v of [l.v,(C.clear(l.v),l.v)]) for(const [k,x] of Object.entries(C.look(v))) if(typeof x==='number') assert.ok(Number.isFinite(x),k); for(const k of ['fizz','boil','glow','fast']) assert.equal(C.look(l.v)[k],0); });

test('his ester story holds however long he waits in the hot bath',()=>{ for(const wait of [6,20,60]){ const l=lab().put('ethanol','ethanoic','h2so4'); l.v.bath=true; l.run(wait); assert.ok(l.clean('ester'),'smell after '+wait); assert.ok(C.amt(l.v,'EtOH')>.3,'some ethanol is always left: '+C.amt(l.v,'EtOH')); l.v.bath=false; l.v.burner=1; l.run(7); assert.ok(l.all.some(e=>e.t==='ignite'&&e.fuel==='EtOH'),'catches after '+wait); C.add(l.v,ch('water').give,.5,{id:'water'}); l.run(.2); assert.ok(l.all.some(e=>e.t==='pool'),'water spreads it'); C.fight(l.v,'lid'); l.run(2); assert.equal(l.v.fire,null,'the lid ends it'); } });
test('the magnet takes the iron and only the iron',()=>{ const l=lab().put('iron','sulphur'); const s0=C.amt(l.v,'S'), r=C.magnet(l.v); assert.equal(r.say,'magnet'); assert.ok(r.fe>.5&&C.amt(l.v,'FeM')===0&&C.amt(l.v,'S')===s0); assert.ok(l.v.pages.has('magnet'));
  const hot=lab().put('iron','sulphur'); hot.v.burner=2; hot.run(30); assert.ok(C.amt(hot.v,'FeS')>.1); hot.v.n.FeM=0; assert.equal(C.magnet(hot.v).say,'magnetFeS'); assert.equal(C.magnet(lab().put('zinc').v).say,'magnetNo'); });
test('a balloon fills with the gas that was really made',()=>{ const fill=(...ids)=>{ const l=lab('flask').put(...ids), b={}; let r; for(let i=0;i<1200;i++){C.tick(l.v,.05);r=C.catchGas(l.v,b);} return r; };
  const a=fill('vinegar','bicarb'), h=fill('hcl','zinc'), n=fill('water','salt'); assert.ok(a.down&&!a.up&&a.all>.3,JSON.stringify(a)); assert.ok(h.up&&!h.down&&h.all>.3,JSON.stringify(h)); assert.equal(n.all,0); assert.ok(!n.up&&!n.down); });
test('an award names only what the table has, and the right number of it',async()=>{ const {AWARDS,PAGE}=await import('../src/content.js'); const NUM={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
  const words=[...new Set([...CHEMICALS.map(c=>c.name),...Object.values(SPECIES).map(s=>s.name||''),'limestone','ink'].map(w=>w.toLowerCase()).filter(w=>w.length>2))], has=(t,w)=>new RegExp('\\b'+w.replace(/[^a-z ]/g,'.')+'\\b').test(t);
  for(const a of AWARDS){ const line=(a.name+'. '+a.line).toLowerCase(); for(const w in NUM) if(has(a.line.toLowerCase(),w)) assert.equal(a.n,NUM[w],a.id+' says '+w); if(!a.pages) continue; if(a.n) assert.equal(a.pages.length,a.n,a.id);
    for(const p of a.pages) assert.ok(PAGE[p],a.id+': no page '+p); const rows=[...ROWS,...FLAMES].filter(r=>a.pages.includes(r.book)); const real=[...a.pages.flatMap(p=>[PAGE[p].name,PAGE[p].hint,...PAGE[p].mix.map(m=>CHEMICALS.find(c=>c.id===m)?.name||'')]),...rows.flatMap(r=>[r.t,r.why,...Object.keys({...r.needs,...r.makes}).map(s=>SPECIES[s].name||'')])].join(' ; ').toLowerCase();
    for(const w of words) if(has(line,w)) assert.ok(has(real,w),a.id+' names '+w+', which its pages never use'); } });
