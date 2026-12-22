import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('../es-c1.js', import.meta.url), 'utf8');
new vm.Script(source, { filename: 'es-c1.js' });
const window = {};
vm.runInNewContext(source, { window }, { timeout: 5000 });
const lessons = window.LESSONS_C1;
assert.ok(Array.isArray(lessons), 'Spanish C1 must register LESSONS_C1');
assert.equal(lessons.length, 30, 'Spanish C1 foundation batch must contain thirty lessons');
const ids = new Set();
let vocabulary = 0, examples = 0, checks = 0;
for (const [i, lesson] of lessons.entries()) {
  assert.equal(lesson.id, 'es-c1-' + String(i + 1).padStart(3, '0'));
  assert.ok(lesson.t && lesson.t.trim(), lesson.id + ': title required');
  assert.ok(Array.isArray(lesson.w) && lesson.w.length >= 8, lesson.id + ': at least eight vocabulary items');
  assert.ok(Array.isArray(lesson.s) && lesson.s.length >= 4, lesson.id + ': at least four examples');
  assert.ok(Array.isArray(lesson.c) && lesson.c.length === 4, lesson.id + ': exactly four practice checks');
  assert.ok(!ids.has(lesson.id), 'duplicate lesson ID ' + lesson.id); ids.add(lesson.id);
  const headwords = lesson.w.map(pair => pair[0].trim().toLocaleLowerCase());
  assert.equal(new Set(headwords).size, headwords.length, lesson.id + ': duplicate vocabulary headword');
  for (const pair of [...lesson.w, ...lesson.s]) {
    assert.ok(Array.isArray(pair) && pair.length >= 2 && pair.every(x => typeof x === 'string' && x.trim()), lesson.id + ': malformed pair');
  }
  for (const q of lesson.c) {
    assert.ok(Array.isArray(q) && q.length >= 4, lesson.id + ': malformed question');
    assert.ok(q[0].trim() && q[1].length >= 3 && q[1].includes(q[2]) && q[3].trim(), lesson.id + ': incomplete question');
    assert.equal(new Set(q[1]).size, q[1].length, lesson.id + ': duplicate options');
  }
  vocabulary += lesson.w.length; examples += lesson.s.length; checks += lesson.c.length;
}
assert.equal(vocabulary, 240);
assert.equal(examples, 120);
assert.equal(checks, 120);
console.log('Spanish C1 structural validation passed: ' + lessons.length + ' lessons, ' + vocabulary + ' vocabulary entries, ' + examples + ' examples, ' + checks + ' explained checks.');
