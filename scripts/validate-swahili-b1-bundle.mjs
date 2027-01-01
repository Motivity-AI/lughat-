import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const file = 'sw-b1-draft.js';
const source = fs.readFileSync(file, 'utf8');
new vm.Script(source, { filename: file });
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { timeout: 10000 });
const lessons = sandbox.window.LESSONS_B1;
assert.ok(Array.isArray(lessons), 'LESSONS_B1 registry missing');
assert.equal(lessons.length, 100, 'combined B1 draft must contain exactly 100 lessons');

const ids = new Set();
const examples = new Set();
let vocabularyCount = 0;
let exampleCount = 0;
let checkCount = 0;
const repeatedExamples = [];
for (const lesson of lessons) {
  assert.match(lesson.id, /^sw-b1-\d{3}$/);
  assert.ok(!ids.has(lesson.id), 'duplicate lesson ID: ' + lesson.id);
  ids.add(lesson.id);
  assert.ok(typeof lesson.t === 'string' && lesson.t.trim(), lesson.id + ': title missing');
  assert.ok(Array.isArray(lesson.w) && lesson.w.length === 8, lesson.id + ': expected eight vocabulary pairs');
  assert.ok(Array.isArray(lesson.s) && lesson.s.length === 4, lesson.id + ': expected four bilingual examples');
  assert.ok(Array.isArray(lesson.c) && lesson.c.length === 4, lesson.id + ': expected four checks');
  assert.equal(new Set(lesson.w.map(x => x[0].trim().toLocaleLowerCase('sw'))).size, 8, lesson.id + ': repeated vocabulary in lesson');
  for (const pair of [...lesson.w, ...lesson.s]) {
    assert.ok(Array.isArray(pair) && pair.length === 2 && pair.every(x => typeof x === 'string' && x.trim()), lesson.id + ': malformed bilingual pair');
  }
  for (const [arabic, swahili] of lesson.s) {
    assert.match(arabic, /[\u0600-\u06FF]/, lesson.id + ': Arabic example missing');
    assert.match(swahili, /[A-Za-z]/, lesson.id + ': Kiswahili example missing');
    const key = swahili.trim().replace(/\s+/g, ' ').toLocaleLowerCase('sw');
    if (examples.has(key)) repeatedExamples.push(lesson.id + ': ' + swahili);
    examples.add(key);
  }
  for (const q of lesson.c) {
    assert.ok(Array.isArray(q) && q.length === 4, lesson.id + ': malformed check');
    assert.ok(typeof q[0] === 'string' && q[0].trim(), lesson.id + ': question missing');
    assert.ok(Array.isArray(q[1]) && q[1].length === 3 && q[1].every(x => typeof x === 'string' && x.trim()), lesson.id + ': expected three options');
    assert.equal(new Set(q[1]).size, 3, lesson.id + ': duplicate options');
    assert.ok(typeof q[2] === 'string' && q[1].includes(q[2]), lesson.id + ': correct answer missing');
    assert.ok(typeof q[3] === 'string' && q[3].trim(), lesson.id + ': explanation missing');
  }
  vocabularyCount += lesson.w.length;
  exampleCount += lesson.s.length;
  checkCount += lesson.c.length;
}
assert.deepEqual([...ids].sort(), Array.from({ length: 100 }, (_, i) => 'sw-b1-' + String(i + 1).padStart(3, '0')));
assert.equal(vocabularyCount, 800);
assert.equal(exampleCount, 400);
assert.equal(checkCount, 400);
console.log('PASS — Kiswahili B1 combined draft: 100 lessons, 800 vocabulary items, 400 bilingual examples, 400 explained checks.');

const assessmentPromptOccurrences = new Map();
const normalizeB1Editorial = value => String(value || '').normalize('NFKC').toLocaleLowerCase('sw').replace(/[\\s\\p{P}]+/gu, ' ').trim();
for (const lesson of lessons) {
  for (const question of lesson.c) {
    const key = normalizeB1Editorial(question[0]);
    if (!assessmentPromptOccurrences.has(key)) assessmentPromptOccurrences.set(key, []);
    assessmentPromptOccurrences.get(key).push({ lesson: lesson.id, prompt: question[0] });
  }
}
const repeatedAssessmentPrompts = [...assessmentPromptOccurrences].filter(([, locations]) => locations.length > 1);
assert.equal(repeatedAssessmentPrompts.length, 0, 'B1 assessment prompts must be contextually distinct.');

assert.equal(repeatedExamples.length, 0, 'exact repeated Kiswahili examples across B1 lessons: ' + repeatedExamples.join('; '));
console.log('PASS — no exact repeated Kiswahili example sentences across the 100 lessons.');
console.log('DRAFT ONLY — not activated in the learner catalogue; qualified editorial review is still required.');
