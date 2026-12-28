import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const files = ['sw-a1-draft-001-010.js','sw-a1-draft-011-020.js','sw-a1-draft-021-030.js','sw-a1-draft-031-040.js','sw-a1-draft-041-050.js','sw-a1-draft-051-060.js','sw-a1-draft-061-070.js','sw-a1-draft-071-080.js','sw-a1-draft-081-090.js'];
const ids = new Set();
let total = 0, vocab = 0, examples = 0, checks = 0;
for (const file of files) {
  const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  new vm.Script(source, {filename:file});
  const sandbox = {window:{}};
  vm.runInNewContext(source, sandbox, {timeout:5000});
  const lessons = sandbox.window.LESSONS_A1;
  assert.ok(Array.isArray(lessons), file + ': LESSONS_A1 missing');
  assert.equal(lessons.length, 10, file + ': expected ten lessons');
  for (const lesson of lessons) {
    assert.ok(!ids.has(lesson.id), 'duplicate lesson id ' + lesson.id); ids.add(lesson.id);
    assert.match(lesson.id, /^sw-a1-\d{3}$/);
    assert.ok(lesson.t && lesson.t.trim());
    assert.equal(lesson.w.length,8); assert.equal(lesson.s.length,4); assert.equal(lesson.c.length,4);
    assert.equal(new Set(lesson.w.map(x=>x[0].trim().toLocaleLowerCase('sw'))).size,8,lesson.id+': duplicate vocabulary');
    for (const pair of [...lesson.w,...lesson.s]) {
      assert.ok(Array.isArray(pair) && pair.length===2 && pair.every(x=>typeof x==='string'&&x.trim()),lesson.id+': malformed pair');
    }
    for (const pair of lesson.s) {
      assert.match(pair[0],/[\u0600-\u06FF]/,lesson.id+': Arabic prompt missing');
      assert.match(pair[1],/[A-Za-z]/,lesson.id+': Kiswahili example missing');
    }
    for (const q of lesson.c) {
      assert.equal(q.length,4); assert.ok(q[0].trim()); assert.equal(q[1].length,3);
      assert.equal(new Set(q[1]).size,3,lesson.id+': duplicate options');
      assert.ok(q[1].includes(q[2]),lesson.id+': correct answer absent');
      assert.ok(q[3].trim(),lesson.id+': explanation missing');
    }
    total++; vocab+=lesson.w.length; examples+=lesson.s.length; checks+=lesson.c.length;
  }
}
assert.equal(total,90); assert.equal(vocab,720); assert.equal(examples,360); assert.equal(checks,360);
console.log('PASS — Kiswahili A1 draft batches: 90 lessons, 720 vocabulary entries, 360 bilingual examples, 360 explained checks.');
console.log('DRAFT ONLY — 10 more A1 lessons, A2–C1, runtime/placement integration, device speech QA and native-speaker editorial review remain required.');
