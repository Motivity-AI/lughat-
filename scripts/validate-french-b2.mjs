import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('../fr-b2.js', import.meta.url), 'utf8');
new vm.Script(source, { filename: 'fr-b2.js' });
const window = {};
vm.runInNewContext(source, { window }, { timeout: 5000 });
const lessons = window.LESSONS_B2;
assert.ok(Array.isArray(lessons), 'French B2 must register LESSONS_B2');
assert.equal(lessons.length, 75, 'French B2 foundation batch must contain seventy-five lessons');
for (const [i, lesson] of lessons.entries()) {
  const id = 'fr-b2-' + String(i + 1).padStart(3, '0');
  assert.equal(lesson.id, id);
  assert.ok(lesson.t && lesson.t.trim(), id + ': title required');
  assert.ok(Array.isArray(lesson.w) && lesson.w.length >= 8, id + ': at least eight vocabulary items');
  assert.ok(Array.isArray(lesson.s) && lesson.s.length >= 4, id + ': at least four examples');
  assert.ok(Array.isArray(lesson.c) && lesson.c.length === 4, id + ': exactly four explained checks');
  assert.equal(new Set(lesson.w.map(pair => pair[0].trim().toLocaleLowerCase())).size, lesson.w.length, id + ': duplicate vocabulary');
  for (const pair of [...lesson.w, ...lesson.s]) {
    assert.ok(Array.isArray(pair) && pair.length >= 2 && pair.every(x => typeof x === 'string' && x.trim()), id + ': malformed bilingual pair');
  }
  for (const q of lesson.c) {
    assert.ok(Array.isArray(q) && q.length >= 4 && q[0].trim() && q[1].length >= 3 && q[1].includes(q[2]) && q[3].trim(), id + ': malformed explained question');
    assert.equal(new Set(q[1]).size, q[1].length, id + ': duplicate distractors');
  }
}
console.log('French B2 expanded foundation: ' + lessons.length + ' lessons, ' + lessons.reduce((n,l)=>n+l.w.length,0) + ' vocabulary entries, ' + lessons.reduce((n,l)=>n+l.s.length,0) + ' examples and ' + lessons.reduce((n,l)=>n+l.c.length,0) + ' explained checks.');
