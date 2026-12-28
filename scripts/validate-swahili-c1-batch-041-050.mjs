import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const file='sw-c1-draft-041-050.js',source=fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');new vm.Script(source,{filename:file});
const sandbox={window:{}};vm.runInNewContext(source,sandbox,{timeout:5000});const lessons=sandbox.window.LESSONS_C1;
assert.ok(Array.isArray(lessons));assert.equal(lessons.length,10);
const ids=new Set(),vocab=new Set(),examples=new Set();
for(let i=0;i<10;i++){const x=lessons[i];assert.equal(x.id,'sw-c1-'+String(i+41).padStart(3,'0'));assert.ok(!ids.has(x.id));ids.add(x.id);assert.equal(x.w.length,8);assert.equal(x.s.length,4);assert.equal(x.c.length,4);
for(const [sw,ar] of x.w){assert.ok(/[A-Za-z]/.test(sw)&&/[\u0600-\u06FF]/.test(ar));const k=sw.trim().replace(/\s+/g,' ').toLocaleLowerCase('sw');assert.ok(!vocab.has(k),'duplicate vocab '+sw);vocab.add(k);}
for(const [ar,sw] of x.s){assert.ok(/[\u0600-\u06FF]/.test(ar)&&/[A-Za-z]/.test(sw));const k=sw.trim().replace(/\s+/g,' ').toLocaleLowerCase('sw');assert.ok(!examples.has(k),'duplicate example '+sw);examples.add(k);}
for(const [q,o,a,e] of x.c){assert.ok(q.trim());assert.equal(o.length,3);assert.equal(new Set(o).size,3);assert.ok(o.includes(a));assert.match(e,/[\u0600-\u06FF]/);assert.ok(e.trim().length>=30);}
}
assert.equal(vocab.size,80);assert.equal(examples.size,40);console.log('PASS — Kiswahili C1 batch 041–050: 10 lessons, 80 vocabulary pairs, 40 bilingual examples, 40 explained checks.');console.log('DRAFT ONLY — not integrated or released; qualified editorial review and speech QA remain required.');
