// The share card: the picture of what the player made, with Copy, Post on X and Post on Threads.
// It knows nothing of the bench or the notebook: what it needs is handed to it, so node can test it.

// Picture and words together where the browser allows it, the words alone where not. Says which it was, or null.
// The picture goes in as a promise: Safari only allows the clipboard inside the tap itself, and the picture may still be drawing.
export async function toClipboard(text, png, nav = navigator, Item = globalThis.ClipboardItem) {
  try {
    if (!Item || !nav.clipboard?.write) throw new Error('no picture on this clipboard');
    const words = new Blob([text], {type: 'text/plain'});
    await nav.clipboard.write([new Item({'text/plain': words, 'image/png': png})]);
    return 'both';
  } catch {
    try { await nav.clipboard.writeText(text); return 'words'; } catch { return null; }
  }
}

const SAID = 2000; // how long the button says Copied
const CLOSE = '<button class="x" data-close aria-label="Close">×</button>';

// word(key): a passed word, or ''. draw(s): a promise of the picture's canvas. caption(s): the words that leave.
// post: {x(s), threads(s)}, the addresses. failed(): neither picture nor words could be copied.
export function shareCard({word, draw, caption, post, click = () => {}, failed = () => {}}) {
  let box = null, now = null, png = null, url = '', turn = 0, openedAt = 0, from = null;

  const button = (key, name) => name ? `<button data-do="${key}">${name}</button>` : '';

  function build() {
    box = document.createElement('dialog');
    box.id = 'shareCard';
    document.body.append(box);
    box.addEventListener('click', onClick);
    box.addEventListener('close', tidy);
  }

  function onClick(e) {
    const outside = e.target === box && performance.now() - openedAt > 350; // the tap that opened it ends in a click of its own
    if (outside || e.target.closest('[data-close]')) return box.close();
    const what = e.target.closest('[data-do]')?.dataset.do;
    if (!what || !now) return;
    click();
    if (what === 'copy') return copy(e.target.closest('[data-do]'));
    window.open(post[what](now), '_blank', 'noopener');
  }

  async function copy(b) {
    const mine = turn, how = await toClipboard(caption(now), png);
    if (mine !== turn) return;
    if (!how) { box.close(); failed(); return; }
    b.textContent = word('copied') || word('copy');
    b.classList.add('said');
    setTimeout(() => { if (mine === turn) { b.textContent = word('copy'); b.classList.remove('said'); } }, SAID);
  }

  function tidy() {
    turn++;
    if (url) URL.revokeObjectURL(url);
    url = ''; now = png = null;
    box.innerHTML = '';
    if (from?.isConnected) from.focus({preventScroll: true});
  }

  return function open(s) {
    if (!box) build();
    if (box.open) return;
    const mine = ++turn;
    now = s;
    from = document.activeElement;
    box.innerHTML = `<div class="top"><h1>${word('share')}</h1>${CLOSE}</div><div class="pic"><img alt="" hidden></div>
      <div class="do">${button('copy', word('copy'))}${button('x', word('postX'))}${button('threads', word('postThreads'))}</div>`;
    box.showModal();
    openedAt = performance.now();
    png = draw(s).then(c => new Promise((yes, no) => c.toBlob(b => b ? yes(b) : no(new Error('no picture')), 'image/png')));
    png.then(b => {
      if (mine !== turn) return;
      const img = box.querySelector('img');
      url = URL.createObjectURL(b);
      img.alt = [s.t, s.why, s.danger].filter(Boolean).join('. ').replace(/([.!?])\. /g, '$1 ');
      img.src = url;
      img.hidden = false;
    }, e => console.info('the share picture could not be drawn', e?.message));
  };
}
