// The class sweep: is every sentence and equation the game shows true of the very glass it is shown over?
// node tools/sweep.mjs pairs | triples [part/of]   It uses the bottles' own formulas: nothing can be in a glass that did not come out of a bottle.
import * as C from '../src/chem.js';
import * as K from '../src/content.js';
import {lineOf} from '../src/share.js';
import {BATTERY} from '../src/rooms.js';
const {CHEMICALS, SPECIES, FLAMES, SAYS, ROWS} = K;
export const ids = CHEMICALS.map(c => c.id), chem = Object.fromEntries(CHEMICALS.map(c => [c.id, c]));

// ---- elements, from a formula as it is printed on a label or in an equation
const SUB = {'₀': 0, '₁': 1, '₂': 2, '₃': 3, '₄': 4, '₅': 5, '₆': 6, '₇': 7, '₈': 8, '₉': 9};
const ELEMENTS = new Set('H He Li B C N O F Na Mg Al Si P S Cl K Ca Cr Mn Fe Cu Zn Br Ag I Ba Pb'.split(' '));
export const elements = t => new Set((String(t).replace(/[₀-₉]/g, x => SUB[x]).replace(/[⁰¹²³⁴-⁹⁺⁻]/g, '').match(/[A-Z][a-z]?/g) || []).filter(x => ELEMENTS.has(x)));
// labels that are words, not formulas
const WORDY = {fizzy: 'CO2 H2O', egg: 'C H N O S', yeast: 'C H N O', potato: 'C H N O', soap: 'C H O S Na', phph: 'C H O', litmus: 'C H N O', univ: 'C H O', cabbage: 'C H O', starch: 'C H O', benedict: 'Cu S O Na C H', biuret: 'Cu S O K Na H', bleach: 'Na Cl O'};
export const madeOf = id => new Set([...elements(WORDY[id] || chem[id].f), ...(chem[id].give.H2O ? ['H', 'O'] : [])]); // a solution holds water too
const AIR = ['O', 'N'];

// ---- words that name a thing, and what must be, or have been, in the glass for them to be true
const has = (...l) => s => l.some(x => s.has(x)), all = (...l) => s => l.every(x => s.has(x));
const el = e => (s, E) => E.has(e);
export const NAMES = [
  ['sodium', /\bsodium\b/i, el('Na')], ['potassium', /\bpotassium\b/i, el('K')], ['lithium', /\blithium\b/i, el('Li')], ['calcium', /\bcalcium\b/i, el('Ca')], ['magnesium', /\bmagnesium\b/i, el('Mg')],
  ['zinc', /\bzinc\b/i, el('Zn')], ['iron', /\biron\b/i, el('Fe')], ['copper', /\bcopper\b/i, el('Cu')], ['silver', /\bsilver\b/i, el('Ag')], ['lead', /\bLead\b|\blead (iodide|is|chloride|nitrate|sulph)/, el('Pb')], ['aluminium', /\baluminium\b/i, el('Al')],
  ['chromium', /\b(chromium|chromate|dichromate)\b/i, el('Cr')], ['manganese', /\b(manganese|permanganate)\b/i, el('Mn')], ['iodine', /\biod(ine|ide)\b/i, el('I')], ['iodoform', /\biodoform\b/i, has('CHI3')],
  ['chlorine', /\bchlorine\b/i, has('Cl2', 'Cl2aq', 'OCl', 'Bleach')], ['chloride', /\bchloride\b/i, el('Cl')], ['bleach', /\bbleach\b/i, has('OCl', 'Cl2aq', 'Bleach')],
  ['sulphur', /\bsulphur\b/i, el('S')], ['sulphur dioxide', /\bsulphur dioxide\b/i, has('SO2', 'SO2aq')], ['hydrogen sulphide', /\bhydrogen sulphide\b/i, has('H2S', 'H2Saq')], ['sulphuric acid', /\bsulphuric\b/i, el('S')],
  ['hydrogen chloride', /\bhydrogen chloride\b/i, has('HClg', 'HClaq')], ['hydrochloric acid', /\bhydrochloric\b/i, all('H', 'Cl')], ['carbon dioxide', /\bcarbon dioxide\b/i, has('CO2', 'CO2aq', 'CO2v')], ['hydrogen', /\bhydrogen\b(?! (sulphide|chloride|peroxide))/i, has('H2')], ['oxygen', /\boxygen\b/i, has('O2')],
  ['ammonia', /\bammonia\b/i, has('NH3', 'NH3g', 'CuNH3', 'ZnNH3')], ['ammonium', /\bammonium\b/i, has('NH4', 'NH4Cls')], ['ethanol', /\b(ethanol|alcohol)\b/i, has('EtOH')], ['vinegar', /\bvinegar\b/i, has('HAc', 'Ac')], ['ethanoic acid', /\bethanoic\b/i, has('HAcL', 'HAc')],
  ['peroxide', /\bperoxide\b/i, has('H2O2')], ['table salt', /\b(salt water|out of salt|from salt|and salt cannot|Salt is left)\b/i, s => s.has('NaCls') || s.has('Na') && s.has('Cl')], ['caustic soda', /\b(caustic soda|sodium hydroxide)\b/i, all('Na', 'OH')], ['baking soda', /\bbaking soda\b/i, has('NaHCO3s', 'HCO3')], ['marble', /\bmarble\b/i, has('CaCO3')], ['chalk', /\bchalk\b/i, has('CaCO3p', 'CaCO3')], ['lime', /\b(quick|slaked )?lime\b/i, has('CaO', 'CaOH2')],
  ['sugar', /\bsugar\b/i, has('sugar', 'sugarAq', 'glucose', 'caramel')], ['starch', /\bstarch\b/i, has('starch', 'I2st')], ['yeast', /\byeast\b/i, has('yeast')], ['thiocyanate', /\bthiocyanate\b/i, has('SCN', 'FeSCN')], ['alum', /\balum\b/i, has('alum', 'alumX')], ['phenolphthalein', /\bphenolphthalein\b/i, has('phph')],
];

// ---- one glass, watched from the first drop
export function watch(mix, state = 'poured') {
  const v = C.newVessel('beaker'), b = {v, t: 0, add: (id, x) => C.add(v, chem[id].give, x, {id})}, seen = new Set(), E = new Set(mix.flatMap(id => [...madeOf(id)])), said = [], pages = [];
  const push = Array.prototype.push;
  const tool = k => { if (k === 'high') { v.burner = 2; v.ice = v.bath = false; } if (k === 'battery') v.power = true; if (k === 'splint') C.act(v, 'lit'); };
  b.v.ev.push = function (...es) { for (const e of es) if ((e.t === 'row' || e.t === 'bang') && e.row) said.push({at: b.t, id: e.row.id, row: e.row, eq: e.bare ? '' : e.row.eq || '', T: b.v.T}); for (const e of es) if (e.t === 'page') pages.push(e.id); return push.apply(this, es); };
  const step = s => { for (let t = 0; t < s; t += .25) { for (let i = 0; i < 5; i++) { C.tick(v, .05); b.t += .05; } v.ev.length = 0; for (const k in b.v.n) if (b.v.n[k] > 1e-4) seen.add(k); for (const k in b.v.head) if (b.v.head[k] > 1e-5) seen.add(k); } };
  for (const id of mix) { if (C.refuse(b.v, id)) return {refused: true, said, seen, E, v: b.v}; b.add(id, 1); for (const k in chem[id].give) seen.add(k); step(1); }
  step(state === 'poured' ? 6 : 1.5);
  if (state === 'heated') { tool('high'); step(14); b.v.burner = 0; step(3); }
  if (state === 'dry') { tool('high'); for (let i = 0; i < 10 && C.vol(b.v) > .05; i++) step(4); step(4); b.v.burner = 0; step(3); }
  if (state === 'battery') { tool('battery'); step(6); }
  if (state === 'titrated') { C.add(b.v, chem.phph.give, 1, {id: 'phph'}); step(.5); const kind = C.pH(b.v) > 8.6 ? 'acid' : 'alkali'; for (const e of kind === 'acid' ? ['H', 'Cl'] : ['Na', 'O', 'H']) E.add(e); E.add('O').add('H'); for (let i = 0; i < 60; i++) { C.drip(b.v, kind, .04); step(.05); } step(2); }
  if (state === 'lit') { tool('splint'); step(4); if (b.v.fire) { C.add(b.v, chem.water.give, 1, {id: 'water'}); step(2); } }
  if (state === 'lit') E.add('H').add('O'); // water is poured on what burns
  if (state === 'breath') { seen.add('CO2aq'); E.add('C').add('O').add('H'); for (let i = 0; i < 20; i++) { C.breathe(b.v, .03); step(.25); } }
  return {said, seen, E, v: b.v, pages};
}
// sentences that name something else on purpose, each read by a person: a comparison, a hint, the air
export const MEANT = {'k-water names sodium': 'a comparison', 'li-water names sodium': 'a comparison', 'k-etoh names sodium': 'a comparison', 'fe-h names zinc': 'a comparison', 'd-kmno4 names peroxide': 'a hint: give it peroxide', 'fe-s names hydrogen sulphide': 'a hint: what acid would do to it', 'etoh-burn names carbon dioxide': 'what the fire makes', 'cu-hot names oxygen': 'from the air', 'mg-lit names oxygen': 'from the air', 'co2-out names oxygen': 'in the air', 'solvay names ammonia': 'as its ammonium salt', 'i-perox-acid names starch': 'a hint: add starch', 'i-perox-vin names starch': 'a hint: add starch', 'mg-co3 names chalk': 'what climbers call it', 'metal-fire names hydrogen': 'the metal frees it from the water thrown on'};
// what is false of this glass: {id, word} for a sentence, {id, eq} for an equation, {id, flame}
export function faults({said, seen, E, v, pages = []}) {
  const out = [], made = new Set(seen);
  for (const s of said) {
    for (const k of [...Object.keys(s.row.makes || {}), ...Object.keys(s.row.needs || {})]) made.add(k);
    const text = [s.row.t, s.row.why].filter(Boolean).join(' ');
    for (const [word, re, ok] of NAMES) if (re.test(text) && !ok(made, E)) out.push(s.id + ' names ' + word);
    if (s.eq) { const need = [...elements(s.eq.split(/[→⇌]/)[0])].filter(x => !E.has(x) && !AIR.includes(x)); if (need.length) out.push(s.id + ' equation needs ' + need.join(',')); if (/(^|[\s\d])CO₂/.test(s.eq.split(/[→⇌]/)[0]) && !['CO2', 'CO2aq', 'CO2v'].some(x => seen.has(x))) out.push(s.id + ' equation needs CO2'); }
  }
  // the notebook page and the share picture, told as this glass made them
  for (const id of pages) { const s = said.findLast(s => s.row.book === id && s.row.why && !s.row.ruin && !s.row.dull), l = lineOf(id, s?.id, s && !s.eq), text = l.t + '. ' + l.why; if (!s && said.some(s => s.row.book === id)) out.push('page ' + id + ' has no reaction to tell');
    for (const [word, re, ok] of NAMES) if (re.test(text) && !ok(made, E) && !MEANT[s?.id + ' names ' + word]) out.push('page ' + id + ' names ' + word); if (l.eq && [...elements(l.eq.split(/[→⇌]/)[0])].some(x => !E.has(x) && !AIR.includes(x))) out.push('page ' + id + ' equation'); }
  const f = C.flameTest(v), COLOURS = {Na: 'fl-sodium', K: 'fl-potassium', Li: 'fl-lithium', Ca: 'fl-calcium', Cu: 'fl-copper'};
  if (f && !f.sparks) { const e = Object.keys(COLOURS).find(k => COLOURS[k] === f.id); if (e && !E.has(e)) out.push(f.id + ' without ' + e); }
  if (!f && !C.isEmpty(v)) for (const e in COLOURS) { const l = Object.keys(v.n).filter(k => v.n[k] > .06 && new RegExp(e === 'Na' ? '^Na' : e === 'K' ? '^(K|alum)' : e === 'Li' ? '^Li' : e === 'Ca' ? '^(Ca|Bleach|Plaster|Gypsum)' : '^(Cu|Bened|Biu)').test(k)); if (l.length) out.push('no flame colour, with ' + l.join(',')); }
  return out.filter(x => !MEANT[x]);
}
export const STATES = ['poured', 'heated', 'titrated', 'battery', 'lit', 'dry', 'breath'].filter(s => BATTERY || s !== 'battery');
if (process.argv[1]?.endsWith('sweep.mjs')) {
  const [what = 'pairs', part = '1/1'] = process.argv.slice(2), [p, n] = part.split('/').map(Number), found = new Map(); let glasses = 0, i = 0;
  const go = mix => { if (i++ % n !== p - 1) return; for (const st of what === 'triples' ? STATES.slice(0, -1) : STATES) { const w = watch(mix, st); if (w.refused) return; glasses++; for (const f of faults(w)) { const g = found.get(f) || {n: 0, eg: mix.join('+') + ' ' + st}; g.n++; found.set(f, g); } } };
  if (what === 'pairs') { for (const a of ids) { go([a]); for (const b of ids) go([a, b]); } } else for (let a = 0; a < ids.length; a++) for (let b = a; b < ids.length; b++) for (let c = b; c < ids.length; c++) go((a + b + c) % 2 ? [ids[a], ids[b], ids[c]] : [ids[c], ids[a], ids[b]]);
  console.log(what, part, 'glasses watched', glasses, 'kinds of fault', found.size); for (const [f, g] of [...found].sort((x, y) => y[1].n - x[1].n)) console.log(String(g.n).padStart(6), f, '|', g.eg);
}
