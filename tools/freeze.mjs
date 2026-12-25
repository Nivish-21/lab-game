// Stamps the game with the frozen table's version and checksum, silences lines no reviewer has passed, then runs every test.
// Fails, and leaves the game marked untested, if a frozen line changed without a new verdict file or if any test fails.
import {execFileSync} from 'node:child_process';import fs from 'node:fs';import {fileURLToPath} from 'node:url';
import {ROWS} from '../src/content.js';import {lines,hash,frozenFault} from './table.mjs';
const at=p=>fileURLToPath(new URL('../'+p,import.meta.url)), read=p=>JSON.parse(fs.readFileSync(at(p)));
const stamp=o=>fs.writeFileSync(at('src/version.js'),`export const VERSION=${JSON.stringify(o)};\n`);
const fail=m=>{stamp({version:'untested',sum:'0'.repeat(12),rows:0,lines:0});console.error(m);process.exit(1);};
const bad=frozenFault(); if(bad) fail('The table changed without a new verdict file: '+bad);
const ok=read('data/approved.json'), F=read('data/frozen.json'), wait=lines().filter(l=>ok[l.id]!==hash(l)).map(l=>l.id);
fs.writeFileSync(at('src/hold.js'),`// Lines that no reviewer has passed yet. The game stays silent on them. Written by tools/freeze.mjs.\nexport const HOLD=new Set(${JSON.stringify(wait)});\n`);
fs.writeFileSync(at('README.md'),fs.readFileSync(at('README.md'),'utf8').replace(/version \d+, checksum `\w+`, \d+ lines/,`version ${F.version}, checksum \`${F.sum}\`, ${F.lines} lines`));
stamp({version:String(F.version),sum:F.sum,rows:ROWS.length,lines:F.lines});
try { execFileSync(process.execPath,['--test','--test-concurrency=1', /* one core: the machine is shared */...fs.readdirSync(at('test')).filter(f=>f.endsWith('.mjs')).map(f=>at('test/'+f))],{stdio:'inherit'}); console.log(wait.length,'lines held back'); } catch { fail('Tests failed: the table is not stamped.'); }
