// node tools/recheck.mjs : lists frozen lines whose words changed or that were dropped, so the game stays silent on them until a new verdict.
import fs from 'node:fs'; import {lines,hash} from './table.mjs'; const at=p=>new URL('../data/'+p,import.meta.url), ok=JSON.parse(fs.readFileSync(at('approved.json'))), by=Object.fromEntries(lines().map(l=>[l.id,l]));
const ids=Object.keys(ok).filter(id=>!by[id]||ok[id]!==hash(by[id])); fs.writeFileSync(at('recheck.json'),JSON.stringify({ids})+'\n'); console.log(ids.length,'to check again:',ids.join(' '));
