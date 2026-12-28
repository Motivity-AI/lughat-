import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const file='sw-b2-draft-021-030.js';
const source=fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');
new vm.Script(source,{filename:file});
const sandbox={window:{}};
vm.runInNewContext(source,sandbox,{timeout:5000});
const lessons=sandbox.window.LESSONS_B2;
assert.ok(Array.isArray(lessons),'LESSONS_B2 registry missing');
assert.equal(lessons.length,10,'B2 batch 021–030 must contain ten lessons');
const ids=new Set(),vocabulary=new Set(),examples=new Set();
for(const lesson of lessons){
 assert.match(lesson.id,/^sw-b2-\d{3}$/);
 assert.ok(!ids.has(lesson.id),'duplicate lesson ID '+lesson.id);ids.add(lesson.id);
 assert.ok(typeof lesson.t==='string'&&lesson.t.trim(),'missing title');
 assert.equal(lesson.w.length,8,'expected eight vocabulary pairs: '+lesson.id);
 assert.equal(lesson.s.length,4,'expected four examples: '+lesson.id);
 assert.equal(lesson.c.length,4,'expected four checks: '+lesson.id);
 for(const [sw,ar] of lesson.w){
  assert.ok(/[A-Za-z]/.test(sw)&&/[\u0600-\u06FF]/.test(ar),'malformed vocabulary pair '+lesson.id);
  const k=sw.trim().replace(/\s+/g,' ').toLocaleLowerCase('sw');
  assert.ok(!vocabulary.has(k),'repeated vocabulary across batch: '+sw);vocabulary.add(k);
 }
 for(const [ar,sw] of lesson.s){
  assert.ok(/[\u0600-\u06FF]/.test(ar)&&/[A-Za-z]/.test(sw),'malformed example '+lesson.id);
  const k=sw.trim().replace(/\s+/g,' ').toLocaleLowerCase('sw');
  assert.ok(!examples.has(k),'repeated exact example: '+sw);examples.add(k);
 }
 for(const q of lesson.c){
  assert.ok(Array.isArray(q)&&q.length===4,'malformed check '+lesson.id);
  assert.ok(Array.isArray(q[1])&&q[1].length===3&&new Set(q[1]).size===3,'invalid options '+lesson.id);
  assert.ok(q[1].includes(q[2]),'correct answer absent '+lesson.id);
  assert.ok(typeof q[3]==='string'&&q[3].trim(),'missing explanation '+lesson.id);
 }
}
assert.deepEqual([...ids].sort(),Array.from({length:10},(_,i)=>'sw-b2-'+String(i+21).padStart(3,'0')));
assert.equal(vocabulary.size,80);assert.equal(examples.size,40);
console.log('PASS — Kiswahili B2 draft batch 021–030: 10 lessons, 80 unique vocabulary pairs, 40 unique bilingual examples, 40 explained checks.');
console.log('DRAFT ONLY — 70 B2 lessons remain; qualified editorial review is required.');
