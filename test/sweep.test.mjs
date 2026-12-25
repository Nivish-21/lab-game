// Three classes, each swept: a sentence for something that is not in the glass, a readout that does not match the bottle, a warning lost behind another sentence.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {watch, faults, ids, chem} from '../tools/sweep.mjs';
import * as C from '../src/chem.js';
import {ROWS, SAYS} from '../src/content.js';
import {speaks, lineOf} from '../src/share.js';

test('no sentence and no equation speaks of what is not in the glass: every bottle and pair, poured and with the battery on', () => {
  const wrong = new Map();
  let n = 0;
  for (let a = 0; a < ids.length; a++) for (let b = a; b < ids.length; b++) for (const st of ['poured', 'battery']) {
    const w = watch([ids[a], ids[b]], st);
    if (w.refused) continue;
    n++;
    for (const f of faults(w)) wrong.set(f, ids[a] + '+' + ids[b] + ' ' + st);
  }
  console.log('glasses watched', n);
  assert.deepEqual([...wrong], []);
});
test('the ones the seventh check saw, by name', () => {
  const said = (mix, st) => watch(mix, st).said, ran = (mix, st) => said(mix, st).map(s => s.id);
  assert.deepEqual(ran(['hcl'], 'battery'), ['el-hcl']);
  assert.ok(ran(['cuso4'], 'battery').includes('el-cu') && !ran(['cuso4'], 'battery').includes('el-water'));
  assert.ok(ran(['ki'], 'battery').includes('el-i') && !ran(['ki'], 'battery').includes('el-water'));
  assert.ok(ran(['agno3'], 'battery').includes('el-ag') && !ran(['agno3'], 'battery').includes('el-water'));
  assert.ok(ran(['salt', 'water'], 'battery').includes('el-salt'));
  for (const id of ['licl', 'cacl2']) assert.deepEqual(ran([id], 'battery').filter(x => x.startsWith('el-')), ['el-cl'], id);
  assert.ok(!ran(['fecl3'], 'battery').some(x => x === 'el-salt' || x === 'el-water'));
  assert.ok(!ran(['vinegar'], 'battery').includes('el-none'), 'vinegar is not pure water');
  assert.ok(ran(['limewater', 'soda'], 'poured').includes('ca-soda') && !ran(['limewater', 'soda'], 'poured').includes('ca-co3'));
  assert.ok(ran(['limewater'], 'breath').includes('ca-co3'));
  assert.equal(said(['marble', 'h2so4d'], 'poured').find(s => s.row.book === 'marble')?.eq, '', 'sulphuric acid does not show the equation of hydrochloric');
  assert.notEqual(said(['marble', 'hcl'], 'poured').find(s => s.row.book === 'marble')?.eq, '');
  assert.equal(SAYS.end.eq, undefined, 'a titration names no acid it does not know');
  assert.equal(lineOf('marble', 'marble-h', 1).eq, '', 'nor does the notebook');
});

// known acidity of each bottle in water, written by hand: a acid, n neutral, b alkaline
const KNOWN = {a: 'chlorine alum hcl co2gas h2so4d h2so4 vinegar cuso4 bluex fecl3 feso4 pbno3 dichromate ethanoic fizzy nh4cl', b: 'bicarb soda quicklime naoh ammonia limewater benedict biuret egg',
  n: 'water magnesium zinc iron copper sulphur fes salt glucose yeast potato marble plaster cuco3 kmno4 sugar kcl peroxide agno3 kscn ki licl cacl2 ethanol soap phph litmus univ cabbage starch'};
test('every bottle reads on the side it is on in life, neat and in water', () => {
  const side = p => p < 6.5 ? 'a' : p > 7.8 ? 'b' : 'n', of = Object.fromEntries(Object.entries(KNOWN).flatMap(([k, l]) => l.split(' ').map(id => [id, k]))), wrong = [];
  for (const id of ids) {
    if (['sodium', 'potassium', 'lithium'].includes(id)) continue; // these make alkali with a bang or a fizz, and have tests of their own
    assert.ok(of[id], id + ' has no known side');
    for (const mix of [['water', id], ...(chem[id].liq ? [[id]] : [])]) {
      const v = C.newVessel('beaker');
      if (mix.some(x => C.refuse(v, x) || (C.add(v, chem[x].give, 1, {id: x}), 0))) continue;
      for (let i = 0; i < 200; i++) C.tick(v, .05);
      if (C.vol(v) > .2 && side(C.pH(v)) !== of[id]) wrong.push(mix.join('+') + ' reads ' + C.pH(v).toFixed(1) + ', known ' + of[id]);
    }
  }
  assert.deepEqual(wrong, []);
});
test('one sentence speaks at a time, the fuse before all, and no warning is lost with the rest', () => {
  const R = id => ROWS.find(r => r.id === id);
  assert.equal(speaks([R('na-water'), R('cu-oh')], 'cu-jelly').id, 'na-water');
  assert.match(speaks([R('cl2-in'), R('cl2-oh')]).danger, /Chlorine is a poison gas/);
  assert.equal(speaks([R('cl2-in'), R('cl2-oh')]).id, 'cl2-oh');
  assert.equal(speaks([], null), null);
  let n = 0;
  for (const a of ids) for (const b of ids) {
    const v = C.newVessel('beaker');
    if (C.refuse(v, a)) continue; C.add(v, chem[a].give, 1, {id: a});
    for (let i = 0; i < 10; i++) { C.tick(v, .05); v.ev.length = 0; }
    if (C.refuse(v, b)) continue; C.add(v, chem[b].give, 1, {id: b});
    for (let i = 0; i < 40; i++) { C.tick(v, .05); const rows = v.ev.splice(0).filter(e => e.t === 'row').map(e => e.row); if (rows.length < 2) continue; n++; const one = speaks(rows, null); for (const r of rows) for (const x of (r.danger || '').match(/[^.!?]+[.!?]+/g) || []) assert.ok(one.danger.includes(x.trim()), a + '+' + b + ' lost: ' + x); }
  }
  assert.ok(n > 100, 'moments with several sentences: ' + n);
});
test('water from the bottle on a fire gets the fire\'s own line, and fuel on a fire is called fuel', () => {
  const v = C.newVessel('beaker');
  C.add(v, chem.ethanol.give, 1, {id: 'ethanol'}); C.act(v, 'lit'); v.ev.length = 0;
  C.add(v, chem.water.give, 1, {id: 'water', fast: false});
  assert.ok(v.ev.some(e => e.t === 'fight' && e.how === 'water' && /spread|water/i.test(e.why)));
  const u = C.newVessel('beaker');
  C.add(u, chem.ethanol.give, 1, {id: 'ethanol'}); C.act(u, 'lit'); u.ev.length = 0;
  C.add(u, chem.ethanol.give, 1, {id: 'ethanol'});
  assert.ok(u.ev.some(e => e.t === 'slip' && e.kind === 'fuel') && !u.ev.some(e => e.t === 'fight'));
  const m = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(m, /if\(!\(wetted&&e\.kind==='splash'\)\) slipFx/);
  assert.match(m, /function binStep\(dt\)\{ if\(\$\('#bin'\)\.classList\.contains\('on'\)!==U\.some/, 'the panel follows the hand');
});
test('a refusal works both ways round, for every two bottles', () => {
  const no = (a, b) => { const v = C.newVessel('beaker'); C.add(v, chem[a].give, 1, {id: a}); for (let i = 0; i < 10; i++) C.tick(v, .05); return !!C.refuse(v, b); };
  const oneWay = [];
  for (const a of ids) for (const b of ids) if (a < b && no(a, b) !== no(b, a)) oneWay.push(a + ' and ' + b);
  assert.deepEqual(oneWay, []);
});
test('permanganate in hydrochloric acid warns of chlorine, and a boiled enzyme does nothing', () => {
  assert.match(watch(['kmno4', 'hcl']).said.find(s => s.id === 'mn-cl')?.row.danger || '', /poison gas/);
  assert.ok(watch(['potato', 'peroxide']).said.some(s => s.id === 'potato'));
  const v = C.newVessel('beaker');
  for (const id of ['potato', 'water']) C.add(v, chem[id].give, 1, {id});
  v.burner = 2; for (let i = 0; i < 400; i++) C.tick(v, .05);
  v.burner = 0; v.T = 25; v.ev.length = 0;
  C.add(v, chem.peroxide.give, 1, {id: 'peroxide'});
  for (let i = 0; i < 60; i++) C.tick(v, .05);
  assert.ok(!v.ev.some(e => e.t === 'row' && e.row.id === 'potato'));
});
