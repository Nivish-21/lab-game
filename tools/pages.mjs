// Writes one small page for each notebook page and award: a title and a preview picture for a shared link, then on into the game. node tools/pages.mjs
import fs from 'node:fs'; import {BOOK_IDS,AWARDS,WORDS} from '../src/content.js'; import {inPlay} from '../src/rooms.js'; import {lineOf,awardLine,HOME} from '../src/share.js';
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); let n=0; fs.mkdirSync('p',{recursive:true});
// a page without a preview picture of its own shows the front one, never a missing one
export const pictureOf=k=>HOME+'p/'+(fs.existsSync(new URL('../p/'+k+'.jpg',import.meta.url))?k:'front')+'.jpg';
export const page=s=>{ const u=HOME+'p/'+s.key, pic=pictureOf(s.key), to='../'+(s.won?'':'?page='+s.key), d=[s.why,s.danger].filter(Boolean).join(' '), t=s.t+' · Do Not Mix'; return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(t)}</title><meta name="description" content="${e(d)}">
<meta property="og:type" content="website"><meta property="og:url" content="${u}"><meta property="og:site_name" content="Do Not Mix"><meta property="og:title" content="${e(t)}"><meta property="og:description" content="${e(d)}">
<meta property="og:image" content="${pic}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${e(s.t)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(t)}"><meta name="twitter:description" content="${e(d)}"><meta name="twitter:image" content="${pic}"><meta name="twitter:image:alt" content="${e(s.t)}">
<script>location.replace(${JSON.stringify(to)})</script>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:20px;justify-items:center;background:#0c1112;color:#f7f8f5;font:600 22px system-ui,sans-serif;text-align:center;padding:20px}a{background:#f3b61f;color:#15201d;padding:14px 28px;border-radius:4px;text-decoration:none}</style></head>
<body><p>${e(s.t)}</p><a href="${e(to)}">${WORDS.goPlay[1]}</a></body></html>
`; };
export const shared=()=>[...BOOK_IDS.filter(inPlay).map(lineOf),...AWARDS.map(a=>awardLine(a.id))];
if(process.argv[1]?.endsWith('pages.mjs')){ for(const s of shared()){fs.writeFileSync('p/'+s.key+'.html',page(s));n++;} console.log(n,'pages'); }
