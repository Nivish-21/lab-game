// Runs the tests, then stamps the reaction table with a version and checksum. The site must never carry a table that was not tested.
import {execFileSync} from 'node:child_process';import {createHash} from 'node:crypto';import fs from 'node:fs';import {fileURLToPath} from 'node:url';
const at=p=>fileURLToPath(new URL('../'+p,import.meta.url)); const {ROWS}=await import('../src/content.js');
const sum=createHash('sha256').update(fs.readFileSync(at('src/content.js'))).update(fs.readFileSync(at('src/chem.js'))).digest('hex').slice(0,12);
fs.writeFileSync(at('src/version.js'),`export const VERSION={version:'${new Date().toISOString().slice(0,10)}',sum:'${sum}',rows:${ROWS.length}};\n`);
try { execFileSync(process.execPath,['--test',...fs.readdirSync(at('test')).filter(f=>f.endsWith('.mjs')).map(f=>at('test/'+f))],{stdio:'inherit'}); } catch { fs.writeFileSync(at('src/version.js'),`export const VERSION={version:'untested',sum:'${'0'.repeat(12)}',rows:0};\n`); console.error('Tests failed: the table is not stamped.'); process.exit(1); }
