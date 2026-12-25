// What the game says of a reaction is said of the reaction that was made, with every warning that belongs to it.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {bench, C, K} from './bench.mjs';
const {lineOf, care, caption, short, POST, weigh} = await import('../src/share.js');
const {inPlay} = await import('../src/rooms.js');
const {placeFor} = await import('../src/waste.js');
const {ROWS, PAGE, CHEMICALS, SAYS, WORDS} = K;
const told = ROWS.filter(r => r.book && r.t && r.why && !r.q && inPlay(r.book));
const sentences = t => (t || '').match(/[^.!?]+[.!?]+/g)?.map(x => x.trim()) || [];

test('a notebook page told without a history tells the reaction its own recipe makes', () => {
  const TOOLS = ['burner', 'bath', 'ice', 'splint', 'shake', 'battery'], wrong = [];
  let n = 0;
  for (const P of Object.values(PAGE).filter(P => inPlay(P.id))) {
    if (!P.mix.every(m => CHEMICALS.some(c => c.id === m) || TOOLS.includes(m))) continue;
    const made = [], b = bench();
    b.v.ev.push = function (...e) { for (const x of e) if (x.t === 'row' && x.row.book === P.id && x.row.why) made.push(x.row.id); return Array.prototype.push.apply(this, e); };
    b.play(P.mix, 25);
    if (!made.length || !told.some(r => made.includes(r.id))) continue;
    n++;
    const why = lineOf(P.id).why;
    if (!made.some(id => ROWS.find(r => r.id === id)?.why === why)) wrong.push(P.id + ' makes ' + made + ' and says: ' + why);
  }
  console.log('recipes played and told', n);
  assert.ok(n > 30);
  assert.deepEqual(wrong, []);
});
test('made another way, the page and its share picture tell that way', () => {
  for (const r of told) assert.equal(lineOf(r.book, r.id).why, r.why, r.id);
  assert.match(lineOf('plating', 'fe-cu').why, /^Iron/);
  assert.match(lineOf('plating', 'mg-cu').why, /^Magnesium/);
  assert.match(lineOf('black-sulphide', 'pb-h2s').danger, /Lead is poisonous/);
  assert.equal(lineOf('plating', 'made-up').why, lineOf('plating').why, 'an old or damaged notebook still opens');
  assert.equal(lineOf('blood', 'fe-cu').why, lineOf('blood').why, 'a row of another page is not believed');
});
test('no share loses a warning: every sentence of the reaction and of its page stands in the picture and the caption', () => {
  for (const r of told) {
    const s = {key: r.book, t: r.t, why: r.why, danger: care(r.danger, PAGE[r.book].warn)}, page = lineOf(r.book, r.id);
    for (const x of [...sentences(r.danger), ...sentences(PAGE[r.book].warn)]) {
      assert.ok(s.danger.includes(x) && page.danger.includes(x), r.id + ' lost: ' + x);
      assert.ok(caption(s).includes(x), r.id + ' caption lost: ' + x);
    }
    assert.ok(weigh(short(s)) + 24 <= 280, r.id);
    if (s.danger) assert.ok(short(s).includes(sentences(s.danger)[0]) || short(s).includes(WORDS.shareWarn[1]), r.id);
    assert.ok(new URL(POST.threads(s)).searchParams.get('text').length <= 480, r.id + ' is too long for Threads: ' + new URL(POST.threads(s)).searchParams.get('text').length);
  }
  assert.match(care('A test. Goggles on.', 'Goggles on. Never over a flame.'), /^A test\. Goggles on\. Never over a flame\.$/);
});
test('the bench shares and remembers the reaction that ran', () => {
  const m = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8'), u = fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');
  assert.match(m, /danger:care\(r\.danger,PAGE\[key\]\?\.warn\)/);
  assert.match(m, /pages\[r\.book\]\.row=r\.id/);
  assert.equal(u.split('lineOf(').length - 1, 1, 'the notebook asks through the one door that knows the history');
});
test('sodium, potassium and lithium used up in ethanol leave something caustic, with water and without', () => {
  for (const metal of ['sodium', 'potassium', 'lithium']) {
    const b = bench();
    b.play(['ethanol', metal], 60);
    b.play(['water', 'univ'], 2);
    assert.ok(C.pH(b.v) > 11, metal + ' pH ' + C.pH(b.v));
    assert.equal(C.univName(C.pH(b.v)), 'violet', metal);
    assert.ok(!(b.v.n.EtO > .02), 'in water it is hydroxide');
    assert.ok(!['sink', 'bin', 'any'].includes(placeFor(b.v).to), metal + ' wet goes to the ' + placeFor(b.v).to);
    for (const wet of [false, true]) {
      const d = bench();
      d.play(['ethanol', metal], 60);
      if (wet) d.play(['water'], 2);
      for (const s of ['H2O', 'EtOH']) delete d.v.n[s];
      d.v.T = 25; d.v.burner = 0; d.v.flux = {};
      assert.equal(placeFor(d.v).to, 'jar', metal + ' boiled dry');
    }
  }
});
test('a colour tells how far to one side a liquid is, never that an acid or alkali is a strong one', () => {
  for (const k of ['ured', 'uorange', 'uyellow', 'ublue', 'uviolet']) assert.doesNotMatch(SAYS[k].why, /strong|weak/i, k);
});
test('the game never says that two things do not react', () => {
  const m = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.doesNotMatch(m, /No reaction/);
  assert.doesNotMatch(WORDS.nothing.slice(1).join(' '), /no reaction|does not react|nothing (happens|reacts)/i);
});
test('a result shared at once is photographed at once, and never as an empty bench', () => {
  const m = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8'), s = fs.readFileSync(new URL('../src/share.js', import.meta.url), 'utf8');
  assert.match(s, /const now=bench\(s\.key,true\), b=now\?null:await photo\(s\.key\)/);
  assert.match(m, /film\.findIndex\(f=>f\.key===key\)/);
});
