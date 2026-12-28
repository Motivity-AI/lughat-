import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const file='sw-b2-draft-061-070.js';
const source=fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');
new vm.Script(source,{filename:file});
const sandbox={window:{}};
vm.runInNewContext(source,sandbox,{timeout:5000});
const lessons=sandbox.window.LESSONS_B2;
assert.ok(Array.isArray(lessons));assert.equal(lessons.length,10);
const ids=new Set(),vocabulary=new Set(),examples=new Set();
for(const lesson of lessons){
 assert.match(lesson.id,/^sw-b2-\d{3}$/);assert.ok(!ids.has(lesson.id));ids.add(lesson.id);
 assert.equal(lesson.w.length,8);assert.equal(lesson.s.length,4);assert.equal(lesson.c.length,4);
 for(const [sw,ar] of lesson.w){assert.ok(/[A-Za-z]/.test(sw)&&/[\u0600-\u06FF]/.test(ar));const k=sw.trim().replace(/\s+/g,' ').toLocaleLowerCase('sw');assert.ok(!vocabulary.has(k),'repeated vocabulary '+sw);vocabulary.add(k);}
 for(const [ar,sw] of lesson.s){assert.ok(/[\u0600-\u06FF]/.test(ar)&&/[A-Za-z]/.test(sw));const k=sw.trim().replace(/\s+/g,' ').toLocaleLowerCase('sw');assert.ok(!examples.has(k),'repeated example '+sw);examples.add(k);}
 for(const q of lesson.c){assert.ok(Array.isArray(q)&&q.length===4);assert.equal(q[1].length,3);assert.equal(new Set(q[1]).size,3);assert.ok(q[1].includes(q[2]));assert.ok(q[3].trim());assert.match(q[3],/[\\u0600-\\u06FF]/,'explanation must include Arabic guidance');assert.ok(!q[3].includes('المصطلح'),'explanation must explain the answer, not an unrelated vocabulary item');}
}
assert.deepEqual([...ids].sort(),Array.from({length:10},(_,i)=>'sw-b2-'+String(i+61).padStart(3,'0')));
assert.equal(vocabulary.size,80);assert.equal(examples.size,40);
console.log('PASS — Kiswahili B2 draft batch 061–070: 10 lessons, 80 vocabulary pairs, 40 bilingual examples, 40 explained checks.');
console.log('DRAFT ONLY — 30 B2 lessons remain; qualified editorial review is required.');
