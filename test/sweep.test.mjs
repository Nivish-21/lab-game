// Three classes, each swept: a sentence for something that is not in the glass, a readout that does not match the bottle, a warning lost behind another sentence.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {watch, faults, ids, chem} from '../tools/sweep.mjs';
import * as C from '../src/chem.js';
import {ROWS, SAYS, SPECIES} from '../src/content.js';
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
  assert.match(m, /if\(e\.kind==='fuel'\|\|!\(wetted\|\|s\.fire\|\|pools\.length\|\|TIME\.value-\(u\.foughtT\?\?-99\)<9\)\) slipFx/, 'while something burns only the fire speaks');
  assert.match(m, /function binStep\(dt\)\{ if\(\$\('#bin'\)\.classList\.contains\('on'\)!==U\.some/, 'the panel follows the hand');
});
test('a refusal works both ways round, for every two bottles', () => {
  const no = (a, b) => { const v = C.newVessel('beaker'); C.add(v, chem[a].give, 1, {id: a}); for (let i = 0; i < 10; i++) C.tick(v, .05); return !!C.refuse(v, b); };
  const oneWay = [];
  for (const a of ids) for (const b of ids) if (a < b && no(a, b) !== no(b, a)) oneWay.push(a + ' and ' + b);
  assert.deepEqual(oneWay, []);
});
test('permanganate in hydrochloric acid warns of chlorine', () => {
  assert.match(watch(['kmno4', 'hcl']).said.find(s => s.id === 'mn-cl')?.row.danger || '', /poison gas.*only a teacher/);
  assert.ok(!watch(['kmno4', 'hcl', 'kscn']).said.some(s => s.id === 'mn-cl') || !watch(['kscn', 'kmno4', 'hcl']).said.some(s => s.id === 'mn-cl'));
});
const orders = l => l.length < 2 ? [l] : l.flatMap((x, i) => orders([...l.slice(0, i), ...l.slice(i + 1)]).map(r => [x, ...r]));
test('permanganate, hydrochloric acid and an ammonium salt or ammonia are refused in all six orders', () => {
  for (const a of ['nh4cl', 'ammonia']) for (const o of orders(['kmno4', 'hcl', a])) assert.ok(watch(o).refused, o.join(' + '));
});
test('no route to chlorine ever meets ammonia: every three bottles with ammonia or ammonium chloride among them, in every order', () => {
  const A = ['NH3', 'NH4', 'NH4Cls', 'CuNH3', 'ZnNH3'], G = ['Cl2', 'Cl2aq', 'OCl', 'Bleach'], bad = [];
  let n = 0;
  for (const am of ['ammonia', 'nh4cl']) for (const x of ids) for (const y of ids) for (const o of [[am, x, y], [x, am, y], [x, y, am]]) {
    const v = C.newVessel('beaker'); n++;
    for (const id of o) {
      if (C.refuse(v, id)) break;
      C.add(v, chem[id].give, 1, {id});
      for (let i = 0; i < 12; i++) { C.tick(v, .1); v.ev.length = 0; if (A.some(s => v.n[s] > .01) && G.some(s => v.n[s] > .01)) { bad.push(o.join('+')); break; } }
    }
  }
  console.log('mixes with ammonia tried', n);
  assert.deepEqual([...new Set(bad)], []);
});
test('the gas tube, the filter, the still, the burette and a glass poured into a glass ask the same question', () => {
  const m = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.equal(m.split('C.trap(').length - 1, 4);
  assert.ok(C.trap({MnO4: .1, H: .5, Cl: .5}, {NH3: .001}) && C.trap({MnO4: .1, NH4: .5, Cl: .5}, {H: 1, Cl: 1}) && C.trap({H2SO4c: 1, NaCls: 1, Cr2O7: .2}, {NH4Cls: 1}));
  assert.equal(C.trap({MnO4: .1, NH4: .5, Cl: .5}), null, 'without acid it is harmless');
});
test('warmed past its limit and cooled again, yeast and potato stay spent, until a fresh piece goes in', () => {
  const ran = (first, warm, then) => {
    const v = C.newVessel('beaker'), said = [];
    const go = (id, s) => { C.add(v, chem[id].give, 1, {id}); for (let i = 0; i < s * 20; i++) { C.tick(v, .05); said.push(...v.ev.splice(0).filter(e => e.t === 'row').map(e => e.row.id)); } };
    for (const id of first) go(id, .5);
    v.T = warm; C.tick(v, .01); v.T = 30; said.length = 0; v.told = {};
    for (const id of then) go(id, 4);
    return said;
  };
  for (const [first, then, row] of [[['yeast', 'water'], ['sugar'], 'ferment'], [['yeast', 'water'], ['glucose'], 'ferment-g']]) { assert.ok(!ran(first, 60, then).includes(row), row); assert.ok(ran(first, 45, then).includes(row), row + ' warm'); assert.ok(ran(first, 60, ['yeast', ...then]).includes(row), row + ' fresh'); }
  assert.ok(!ran(['potato', 'water'], 61, ['peroxide']).includes('potato'));
  assert.ok(ran(['potato', 'water'], 50, ['peroxide']).includes('potato'));
});
test('boiled yeast and potato stay spent in any other glass, filter or bottle', () => {
  const said = v => { const l = []; for (let i = 0; i < 80; i++) { C.tick(v, .05); l.push(...v.ev.splice(0).filter(e => e.t === 'row').map(e => e.row.id)); } return l; };
  for (const [id, other, row] of [['yeast', 'sugar', /^ferment/], ['yeast', 'glucose', /^ferment/], ['potato', 'peroxide', /^potato$/]]) for (const hot of [false, true]) {
    const a = C.newVessel('beaker'); for (const x of [id, 'water']) C.add(a, chem[x].give, 1, {id: x});
    if (hot) { a.T = 70; C.tick(a, .01); } a.T = 25;
    const kept = {...a.n}, b = C.newVessel('flask'); // what a pour, an own bottle and Undo carry: the contents
    C.add(b, chem.water.give, 1, {id: 'water'}); C.add(b, chem[other].give, 1, {id: other}); C.add(b, kept, 1, {});
    assert.equal(said(b).some(x => row.test(x)), !hot, id + ' and ' + other + (hot ? ' boiled' : ' fresh'));
  }
});
test('the still calls water clean only when all the rest stays behind', () => {
  const v = (...l) => { const v = C.newVessel('beaker'); for (const id of l) { C.add(v, chem[id].give, 1, {id}); for (let i = 0; i < 10; i++) C.tick(v, .05); } return C.staysBehind(v); };
  for (const id of ['cuso4', 'soda', 'ki', 'naoh', 'fecl3', 'feso4', 'agno3']) assert.ok(v('water', id), id);
  assert.ok(v('water', 'salt') && v('water', 'sugar') && v('water'));
  for (const id of ['ammonia', 'chlorine', 'vinegar', 'hcl', 'fizzy', 'ethanoic', 'nh4cl', 'co2gas']) assert.ok(!v('water', id), id);
  const m = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(m, /if\(!C\.staysBehind\(s\)\) stillOn\.mixed=1; .* const d=C\.distil\(s\)/, 'asked at every moment, not only when a drop comes over');
  for (const l of [['water', 'ammonia'], ['water', 'water', 'ammonia'], ['nh4cl', 'water', 'naoh'], ['water', 'chlorine'], ['water', 'vinegar']]) { // heated from cold, thinned or not
    const g = C.newVessel('beaker'); let mixed = false; for (const id of l) C.add(g, chem[id].give, 1, {id}); g.burner = 1;
    for (let i = 0; i < 600; i++) { C.tick(g, .05); g.ev.length = 0; if (!C.staysBehind(g)) mixed = true; if (C.distil(g)) break; }
    assert.ok(mixed, l.join('+'));
  }
});
test('no name stands twice in a table, and a titration of vinegar or sulphuric acid is a clean one', async () => {
  const {PAGE} = await import('../src/content.js'), src = fs.readFileSync(new URL('../src/content.js', import.meta.url), 'utf8');
  const alt = src.match(/const ALT=\{(.*?)\};/s)[1], names = [...alt.matchAll(/(?:^|,)\s*'?([\w-]+)'?:\[/g)].map(x => x[1]);
  assert.equal(new Set(names).size, names.length, names.join());
  assert.ok(PAGE.endpoint.allow.has('vinegar') && PAGE.endpoint.allow.has('h2so4d') && PAGE.endpoint.allow.has('hcl'));
});
test('a bottle you fill is called water only when nothing else is in it: every bottle and pair', () => {
  const bad = [];
  for (const a of ids) for (const b of [null, ...ids]) {
    const v = C.newVessel('beaker');
    for (const id of b ? [a, b] : [a]) { if (C.refuse(v, id)) break; C.add(v, chem[id].give, 1, {id}); for (let i = 0; i < 40; i++) { C.tick(v, .05); v.ev.length = 0; } }
    if (!/(^| in )water$/.test(C.nameOf(v))) continue;
    const other = Object.keys(v.n).filter(s => s !== 'H2O' && 'la'.includes(SPECIES[s].p) && v.n[s] > .05);
    if (other.length && !new RegExp('^(' + other.map(s => SPECIES[s].name).join('|') + ')').test(C.nameOf(v))) bad.push(a + '+' + b + ' is called ' + C.nameOf(v) + ' and holds ' + other);
  }
  assert.deepEqual(bad, []);
  const name = (...l) => { const v = C.newVessel('beaker'); for (const id of l) { C.add(v, chem[id].give, 1, {id}); for (let i = 0; i < 60; i++) C.tick(v, .05); } return C.nameOf(v); };
  assert.deepEqual([name('water', 'chlorine'), name('peroxide'), name('ethanoic'), name('water'), name('water', 'salt')], ['chlorine water', 'hydrogen peroxide', 'ethanoic acid', 'water', 'salt water']);
  assert.match(fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8'), /warn:!\['sink','bin','any'\]\.includes\(judgePlace\(s,'sink'\)\.to\)/, 'and carries the hazard mark');
});
test('potato keeps its pieces when heat spoils it, neutral ammonium acetate reads neutral, and alkali does not free chlorine', () => {
  const v = C.newVessel('beaker'); for (const id of ['water', 'potato']) C.add(v, chem[id].give, 1, {id});
  const before = JSON.stringify(C.look(v).solids); v.T = 61; C.tick(v, .001); assert.equal(JSON.stringify(C.look(v).solids), before);
  const n = C.newVessel('beaker'); n.n = {H2O: 2, NH4: 1, Ac: 1}; assert.equal(C.pH(n), 7);
  assert.ok(!watch(['hcl', 'chlorine', 'naoh']).said.some(s => s.id === 'ocl-h'));
  assert.ok(watch(['chlorine', 'naoh', 'hcl']).said.some(s => s.id === 'ocl-h'));
});
test('vinegar and pure ethanoic acid let chlorine out of bleach, with the warning, once the alkali is used up', () => {
  for (const acid of ['vinegar', 'ethanoic']) {
    const w = watch(['naoh', 'chlorine', acid, acid, acid]);
    assert.match(w.said.find(s => s.id === 'ocl-a')?.row.danger || '', /The gas is poisonous/, acid);
  }
  // every acid on the shelf onto bleach: a warning; with ammonia or its salt anywhere in the order: refused
  for (const acid of ['hcl', 'h2so4d', 'h2so4', 'vinegar', 'ethanoic']) {
    assert.ok(watch(['naoh', 'chlorine', acid, acid, acid]).said.some(s => /gas is poisonous/.test(s.row.danger || '')), acid + ' warns');
    for (const am of ['ammonia', 'nh4cl']) for (const l of [['naoh', 'chlorine', acid, am], ['naoh', 'chlorine', am, acid], ['naoh', am, 'chlorine', acid], [acid, am, 'chlorine', 'naoh']]) assert.ok(watch(l).refused, l.join('+'));
  }
  const said = l => watch(l).said.map(s => s.id);
  assert.ok(!said(['naoh', 'vinegar']).includes('ocl-a') && !said(['naoh', 'chlorine']).includes('ocl-a') && !said(['chlorine', 'vinegar']).includes('ocl-a'));
  const p = C.newVessel('beaker'); p.n = {H2O: 1, Bleach: .5, HAc: 2}; const l = []; for (let i = 0; i < 60; i++) { C.tick(p, .05); l.push(...p.ev.splice(0).filter(e => e.t === 'row').map(e => e.row.id)); }
  assert.ok(l.includes('bleach-a'));
  const both = ROWS.filter(r => r.needs?.OCl || r.needs?.Bleach);
  for (const k of ['OCl', 'Bleach']) assert.ok(both.some(r => r.needs[k] && r.needs.H) && both.some(r => r.needs[k] && r.needs.HAc), k + ' knows both kinds of acid');
});
test('with the battery off, no tool, page, tile, award or shared page speaks of it', async () => {
  const {BATTERY, inPlay} = await import('../src/rooms.js'), {BOOK_IDS, AWARDS, PAGE, ROWS: R} = await import('../src/content.js'), {shared} = await import('../tools/pages.mjs');
  if (BATTERY) return;
  const powered = Object.values(PAGE).filter(p => p.mix.includes('battery')).map(p => p.id);
  assert.deepEqual(powered.filter(inPlay), []);
  assert.deepEqual(R.filter(r => r.power && r.book && inPlay(r.book)), []);
  assert.ok(!AWARDS.some(a => a.pages?.some(p => !inPlay(p))));
  assert.ok(!shared().some(x => /batter/i.test(x.t + x.why + x.danger)));
  assert.ok(!fs.readdirSync(new URL('../p/', import.meta.url)).some(f => powered.includes(f.split('.')[0])));
  assert.match(fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8'), /BATTERY\|\|t\.id!=='battery'/);
  assert.match(fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8'), /if\(id==='battery'\)\{ if\(!BATTERY\) return;/);
  assert.equal(BOOK_IDS.filter(inPlay).length, 84);
});
test('chalk is the test for carbon dioxide only when the gas met limewater', () => {
  assert.deepEqual(watch(['soda', 'fizzy', 'cacl2']).said.filter(s => s.id === 'ca-co3'), []);
  assert.ok(watch(['limewater', 'co2gas']).said.some(s => s.id === 'ca-co3'));
  assert.ok(watch(['limewater'], 'breath').said.some(s => s.id === 'ca-co3'));
});
