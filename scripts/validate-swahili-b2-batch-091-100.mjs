import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const file='sw-b2-draft-091-100.js';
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
 for(const [question,options,answer,explanation] of lesson.c){assert.ok(question.trim());assert.equal(options.length,3);assert.equal(new Set(options).size,3);assert.ok(options.includes(answer));assert.match(explanation,/[\u0600-\u06FF]/);assert.ok(explanation.trim().length>=30);assert.ok(!/^المصطلح\\s+.+\\s+يعني/.test(explanation));}
}
assert.deepEqual([...ids].sort(),Array.from({length:10},(_,i)=>'sw-b2-'+String(i+91).padStart(3,'0')));
assert.equal(vocabulary.size,80);assert.equal(examples.size,40);
console.log('PASS — Kiswahili B2 draft batch 091–100: 10 lessons, 80 vocabulary pairs, 40 bilingual examples, 40 explained checks.');
console.log('DRAFT ONLY — full B2 content drafted; qualified editorial review and runtime integration are still required.');
