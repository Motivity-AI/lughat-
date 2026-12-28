import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const file = 'sw-b2-draft.js';
const source = fs.readFileSync(file, 'utf8');
new vm.Script(source, { filename: file });
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { timeout: 10000 });
const lessons = sandbox.window.LESSONS_B2;
assert.ok(Array.isArray(lessons), 'LESSONS_B2 registry missing');
assert.equal(lessons.length, 100, 'combined B2 draft must contain exactly 100 lessons');
const ids = new Set(), vocabulary = new Set(), examples = new Set();
let vocabularyCount = 0, exampleCount = 0, checkCount = 0;
for (const lesson of lessons) {
  assert.match(lesson.id, /^sw-b2-\d{3}$/);
  assert.ok(!ids.has(lesson.id), 'duplicate lesson ID: ' + lesson.id); ids.add(lesson.id);
  assert.ok(typeof lesson.t === 'string' && lesson.t.trim(), lesson.id + ': title missing');
  assert.ok(Array.isArray(lesson.w) && lesson.w.length === 8, lesson.id + ': expected eight vocabulary pairs');
  assert.ok(Array.isArray(lesson.s) && lesson.s.length === 4, lesson.id + ': expected four bilingual examples');
  assert.ok(Array.isArray(lesson.c) && lesson.c.length === 4, lesson.id + ': expected four checks');
  for (const [sw, ar] of lesson.w) {
    assert.match(sw, /[A-Za-z]/); assert.match(ar, /[\u0600-\u06FF]/);
    const key = sw.trim().replace(/\s+/g, ' ').toLocaleLowerCase('sw');
    assert.ok(!vocabulary.has(key), lesson.id + ': repeated B2 vocabulary: ' + sw); vocabulary.add(key);
  }
  for (const [ar, sw] of lesson.s) {
    assert.match(ar, /[\u0600-\u06FF]/); assert.match(sw, /[A-Za-z]/);
    const key = sw.trim().replace(/\s+/g, ' ').toLocaleLowerCase('sw');
    assert.ok(!examples.has(key), lesson.id + ': repeated B2 example: ' + sw); examples.add(key);
  }
  for (const [question, options, answer, explanation] of lesson.c) {
    assert.ok(question.trim()); assert.equal(options.length, 3);
    assert.equal(new Set(options).size, 3); assert.ok(options.includes(answer));
    assert.ok(explanation.trim().length >= 30); assert.match(explanation, /[\\u0600-\\u06FF]/, lesson.id + ': explanation must include Arabic guidance');
  }
  vocabularyCount += lesson.w.length; exampleCount += lesson.s.length; checkCount += lesson.c.length;
}
assert.deepEqual([...ids].sort(), Array.from({length:100}, (_,i) => 'sw-b2-' + String(i+1).padStart(3,'0')));
assert.equal(vocabularyCount, 800); assert.equal(exampleCount, 400); assert.equal(checkCount, 400);
console.log('PASS — Kiswahili B2 combined draft bundle: 100 lessons, 800 vocabulary pairs, 400 bilingual examples, 400 explained checks.');
console.log('DRAFT ONLY — bundle is not loaded by the learner catalogue; editorial and runtime release gates remain.');
