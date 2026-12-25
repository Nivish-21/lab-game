// The share card without a browser: what goes on the clipboard, in what order it falls back, and that one opening never shows another's picture.
import test from 'node:test';
import assert from 'node:assert/strict';
import {toClipboard, shareCard} from '../src/sharecard.js';

class Item { constructor(o) { this.o = o; } }
const png = Promise.resolve(new Blob(['x'], {type: 'image/png'}));

test('picture and words go on the clipboard together, the picture still as a promise', async () => {
  let got;
  assert.equal(await toClipboard('words', png, {clipboard: {write: async l => { got = l[0].o; }}}, Item), 'both');
  assert.equal(await got['text/plain'].text(), 'words');
  assert.ok(got['image/png'] instanceof Promise, 'Safari needs the promise made inside the tap');
});
test('refused a picture, it copies the words; refused both, it says so and never throws', async () => {
  let text = '';
  const no = async () => { throw new Error('no'); }, words = async t => { text = t; };
  assert.equal(await toClipboard('w', png, {clipboard: {write: no, writeText: words}}, Item), 'words');
  assert.equal(text, 'w');
  assert.equal(await toClipboard('w', png, {clipboard: {writeText: words}}, undefined), 'words');
  assert.equal(await toClipboard('w', png, {clipboard: {write: no, writeText: no}}, Item), null);
  assert.equal(await toClipboard('w', png, {}, Item), null);
});

// just enough of a page for the card to stand on
function page() {
  const img = {hidden: true}, on = {}, made = [], freed = [];
  const box = {open: false, innerHTML: '', addEventListener: (k, f) => { on[k] = f; }, showModal() { this.open = true; }, close() { this.open = false; on.close(); }, querySelector: () => img};
  globalThis.document = {createElement: () => box, body: {append() {}}, activeElement: {isConnected: true, focus() { made.push('focus'); }}};
  globalThis.window = {open: (...a) => made.push(a)};
  URL.createObjectURL = b => { made.push(b); return 'blob:' + made.length; };
  URL.revokeObjectURL = u => freed.push(u);
  return {box, img, on, made, freed, tap: (sel, el) => on.click({target: {closest: q => q === sel ? el : null}})};
}
const canvas = name => ({toBlob: f => f(new Blob([name]))}), W = {share: 'Share', copy: 'Copy', copied: 'Copied', postX: 'Post on X', postThreads: 'Post on Threads'};
const card = (o = {}) => shareCard({word: k => W[k], caption: s => s.t, post: {x: s => 'x:' + s.t, threads: s => 'th:' + s.t}, draw: async s => canvas(s.t), ...o});

test('the card has Copy and the two Post buttons, and a word that has not passed leaves its button out', () => {
  const p = page();
  card()({t: 'A', why: 'b.'});
  for (const w of ['>Copy<', '>Post on X<', '>Post on Threads<', 'aria-label="Close"']) assert.ok(p.box.innerHTML.includes(w), w);
  const q = page();
  card({word: k => k === 'copy' ? '' : W[k]})({t: 'A'});
  assert.ok(!q.box.innerHTML.includes('data-do="copy"'));
});
test('each Post button opens its own address in a new tab, from the tap itself', () => {
  const p = page();
  card()({t: 'A'});
  p.tap('[data-do]', {dataset: {do: 'x'}});
  p.tap('[data-do]', {dataset: {do: 'threads'}});
  assert.deepEqual(p.made, [['x:A', '_blank', 'noopener'], ['th:A', '_blank', 'noopener']]);
});
test('a slow picture never lands on the next card, and every picture is let go', async () => {
  const p = page(), late = {};
  const open = card({draw: s => new Promise(r => { late[s.t] = () => r(canvas(s.t)); })});
  open({t: 'first'});
  p.box.close();
  open({t: 'second'});
  late.first();
  await new Promise(r => setTimeout(r, 5));
  assert.equal(p.img.hidden, true, 'the first picture came too late and is not shown');
  late.second();
  await new Promise(r => setTimeout(r, 5));
  assert.equal(p.img.hidden, false);
  assert.equal(p.img.alt, 'second');
  p.box.close();
  assert.equal(p.freed.length, 1);
});
test('a picture that cannot be drawn leaves the card standing, with the words still to copy', async () => {
  const p = page();
  card({draw: async () => { throw new Error('lost'); }})({t: 'A'});
  await new Promise(r => setTimeout(r, 5));
  assert.equal(p.box.open, true);
});
