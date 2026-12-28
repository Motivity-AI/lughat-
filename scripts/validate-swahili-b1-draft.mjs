import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const file='sw-b1-draft-001-010.js';
const source=fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');
new vm.Script(source,{filename:file});
const sandbox={window:{}};
vm.runInNewContext(source,sandbox,{timeout:5000});
const lessons=sandbox.window.LESSONS_B1;
assert.ok(Array.isArray(lessons),'LESSONS_B1 registry missing');
assert.equal(lessons.length,10,'expected ten B1 draft lessons');
const ids=new Set();
let vocab=0,examples=0,checks=0;
for(const lesson of lessons){
  assert.ok(/^sw-b1-[0-9]{3}$/.test(lesson.id),'invalid lesson id: '+lesson.id);
  assert.ok(!ids.has(lesson.id),'duplicate lesson id: '+lesson.id);
  ids.add(lesson.id);
  assert.ok(typeof lesson.t==='string'&&lesson.t.trim(),'lesson title missing: '+lesson.id);
  for(const key of ['w','s','c']) assert.ok(Array.isArray(lesson[key]),lesson.id+': '+key+' collection missing');
  assert.equal(lesson.w.length,8,lesson.id+': expected eight vocabulary items');
  assert.equal(lesson.s.length,4,lesson.id+': expected four bilingual examples');
  assert.equal(lesson.c.length,4,lesson.id+': expected four checks');
  for(const item of lesson.w) assert.ok(Array.isArray(item)&&item.length===2&&item.every(x=>typeof x==='string'&&x.trim()),lesson.id+': malformed vocabulary');
  for(const item of lesson.s) assert.ok(Array.isArray(item)&&item.length===2&&item.every(x=>typeof x==='string'&&x.trim()),lesson.id+': malformed bilingual example');
  for(const q of lesson.c){
    assert.ok(Array.isArray(q)&&q.length===4,lesson.id+': malformed check');
    assert.ok(typeof q[0]==='string'&&q[0].trim(),lesson.id+': missing prompt');
    assert.ok(Array.isArray(q[1])&&q[1].length===3&&q[1].every(x=>typeof x==='string'&&x.trim()),lesson.id+': expected three non-empty options');
    assert.equal(new Set(q[1]).size,3,lesson.id+': duplicate options');
    assert.ok(typeof q[2]==='string'&&q[1].includes(q[2]),lesson.id+': correct answer missing from options');
    assert.ok(typeof q[3]==='string'&&q[3].trim(),lesson.id+': explanation missing');
  }
  vocab+=lesson.w.length;examples+=lesson.s.length;checks+=lesson.c.length;
}
assert.deepEqual([...ids].sort(),Array.from({length:10},(_,i)=>'sw-b1-'+String(i+1).padStart(3,'0')));
assert.equal(vocab,80);assert.equal(examples,40);assert.equal(checks,40);
console.log('PASS — Kiswahili B1 draft batch: 10 lessons, 80 vocabulary items, 40 bilingual examples, 40 explained checks.');
console.log('DRAFT ONLY — expand to 100 lessons, obtain native-speaker review, and complete runtime/device QA before activation.');
