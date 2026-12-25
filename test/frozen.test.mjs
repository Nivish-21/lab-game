// The table is frozen: it may only change through a new verdict file (tools/verbatim.mjs). New lines may be added, and stay silent until they pass.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import {CHEMICALS,REFUSE} from '../src/content.js'; import {HOLD} from '../src/hold.js'; import {VERSION} from '../src/version.js'; import * as C from '../src/chem.js'; import {lines,frozenFault,hash} from '../tools/table.mjs'; import {trace,CHOICES,BIRD,RESCUE} from '../src/wire.js';
const read=p=>JSON.parse(fs.readFileSync(new URL(p,import.meta.url))), src=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
test('no frozen line has changed, gone missing or been passed without a verdict file',()=>assert.equal(frozenFault(),''));
test('the guard really catches a changed, a lost and a hand-passed line',()=>{ const ok=read('../data/approved.json'), L=lines(), F=read('../data/frozen.json');
  assert.match(frozenFault(L.map((l,i)=>i?l:{...l,says:l.says+' x'}),ok,F),/changed/); assert.match(frozenFault(L.slice(1),ok,F),/missing/); assert.match(frozenFault([...L,{id:'new',text:'a',says:'b'}],{...ok,new:hash({text:'a',says:'b'})},F),/verdict/); assert.equal(frozenFault([...L,{id:'new',text:'a',says:'b'}],ok,F),''); });
test('every line that has not passed is silent',()=>{ const ok=read('../data/approved.json'); assert.deepEqual([...HOLD].sort(),lines().filter(l=>ok[l.id]!==hash(l)).map(l=>l.id).sort()); assert.equal(VERSION.sum,read('../data/frozen.json').sum); });
const WORD={'iron sulphide':'fes','concentrated sulphuric acid':'h2so4'}, id=w=>WORD[w]||w, G=i=>CHEMICALS.find(c=>c.id===i).give;
test('the bench refuses exactly the bottles the table names, both ways round',()=>{ const T=Object.fromEntries(lines().filter(l=>l.from==='refused pair').map(l=>[l.id,l.text]));
  for(const r of REFUSE){ const right=T[r.id].replace(' (no water)','').split(' with ')[1].split(', ').map(id); assert.deepEqual([...r.b].sort(),[...right].sort(),r.id);
    for(const s of r.a) for(const c of CHEMICALS){ const v=C.newVessel('beaker'); v.n={[s]:.5}; assert.equal(C.refuse(v,c.id)?.id===r.id,right.includes(c.id),r.id+' '+s+' + '+c.id); }
    if(r.b2) for(const b of right) for(const a of r.b2){ const v=C.newVessel('beaker'); C.add(v,G(b),1,{id:b}); assert.equal(C.refuse(v,a)?.id,r.id,b+' then '+a); } } });
test('the shock level is never shown as a number or named to the player',()=>{ for(const f of ['main.js','ui.js','wetfloor.js']) for(const m of src(f).matchAll(/.{0,40}\.harm\b.{0,3}/g)) assert.ok(!/\$\{[^}]*\.harm\s*\}|textContent\s*=\s*\w+\.harm/.test(m[0]),f+': '+m[0]);
  for(const guard of ['none','fuse','rccb'])for(const [stand] of CHOICES.stand.opts)for(const [hand] of CHOICES.hand.opts)for(const earth of [false,true]){ const r=trace({stand,hand,earth,guard}); assert.doesNotMatch(r.title+' '+r.why,/\bharm\b|\d of 3/); } assert.doesNotMatch(BIRD.why+RESCUE,/\bharm\b|\d of 3/); });
test('the read-me names the frozen checksum',()=>{ const F=read('../data/frozen.json'), r=fs.readFileSync(new URL('../README.md',import.meta.url),'utf8'); assert.ok(r.includes(F.sum)&&r.includes('version '+F.version+',')); });
