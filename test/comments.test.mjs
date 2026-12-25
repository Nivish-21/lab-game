// Long lines and end-of-line notes do not mix: a note put in the middle of a line silently switches off the code after it.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const swallowed=src=>src.split('\n').flatMap((l,i)=>{const m=l.match(/^(.*?\S.*?)\s\/\/ (.*)$/);return m&&/\b(let|const|var)\s+[\w{[].*=|\b\w+(\.\w+)*\(.*\)\s*;|;\s*[}\]]*\s*$/.test(m[2])?[i+1]:[];});
test('a note in the middle of a line never hides code',()=>{for(const f of fs.readdirSync('src').filter(f=>f.endsWith('.js')))assert.deepEqual(swallowed(fs.readFileSync('src/'+f,'utf8')),[],f);});
test('and the check does see the mistake that froze the game',()=>assert.deepEqual(swallowed("a.add(b); // smoke from his hair let scentOf=null;"),[1]));
