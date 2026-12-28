import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const batches = [
  { file: 'sw-b2-draft-001-010.js', first: 1 },
  { file: 'sw-b2-draft-011-020.js', first: 11 },
  { file: 'sw-b2-draft-021-030.js', first: 21 },
  { file: 'sw-b2-draft-031-040.js', first: 31 },
  { file: 'sw-b2-draft-041-050.js', first: 41 },
  { file: 'sw-b2-draft-051-060.js', first: 51 },
  { file: 'sw-b2-draft-061-070.js', first: 61 }
];
const all = [];
for (const batch of batches) {
  const source = fs.readFileSync(new URL('../' + batch.file, import.meta.url), 'utf8');
  new vm.Script(source, { filename: batch.file });
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 5000 });
  const lessons = sandbox.window.LESSONS_B2;
  assert.ok(Array.isArray(lessons), batch.file + ': registry missing');
  assert.equal(lessons.length, 10, batch.file + ': expected ten lessons');
  assert.deepEqual([...lessons].map(x => x.id), Array.from({ length: 10 }, (_, i) => 'sw-b2-' + String(batch.first + i).padStart(3, '0')));
  all.push(...lessons);
}
assert.equal(all.length, 70, 'first seven B2 batches must contain 70 lessons');
const ids = new Set();
const vocabulary = new Set();
const examples = new Set();
for (const lesson of all) {
  assert.ok(!ids.has(lesson.id), 'duplicate B2 lesson ID: ' + lesson.id);
  ids.add(lesson.id);
  assert.equal(lesson.w.length, 8, lesson.id + ': expected eight vocabulary pairs');
  assert.equal(lesson.s.length, 4, lesson.id + ': expected four bilingual examples');
  assert.equal(lesson.c.length, 4, lesson.id + ': expected four comprehension checks');
  for (const [question, options, answer, explanation] of lesson.c) {
    assert.ok(question.trim(), lesson.id + ': empty question');
    assert.equal(options.length, 3, lesson.id + ': each check must have three options');
    assert.equal(new Set(options).size, 3, lesson.id + ': repeated options');
    assert.ok(options.includes(answer), lesson.id + ': correct answer missing from options');
    assert.ok(/[\\u0600-\\u06FF]/.test(explanation), lesson.id + ': explanation must include Arabic guidance');
    assert.ok(!explanation.includes('المصطلح'), lesson.id + ': unrelated vocabulary-definition explanation pattern');
  }
  for (const [swahili] of lesson.w) {
    const key = swahili.trim().replace(/\s+/g, ' ').toLocaleLowerCase('sw');
    assert.ok(!vocabulary.has(key), lesson.id + ': exact Kiswahili vocabulary repeated across B2 batches: ' + swahili);
    vocabulary.add(key);
  }
  for (const [, swahili] of lesson.s) {
    const key = swahili.trim().replace(/\s+/g, ' ').toLocaleLowerCase('sw');
    assert.ok(!examples.has(key), lesson.id + ': exact Kiswahili example repeated across B2 batches: ' + swahili);
    examples.add(key);
  }
}
assert.equal(vocabulary.size, 560);
assert.equal(examples.size, 280);
console.log('PASS — Kiswahili B2 progression audit: 70 lessons, 560 unique vocabulary items, 280 unique bilingual examples across batches 001–070.');
console.log('DRAFT ONLY — 30 B2 lessons remain; semantic repetition and linguistic quality require editorial review.');
