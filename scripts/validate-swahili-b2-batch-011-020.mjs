import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const file = 'sw-b2-draft-011-020.js';
const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
new vm.Script(source, { filename: file });
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { timeout: 5000 });
const lessons = sandbox.window.LESSONS_B2;
assert.ok(Array.isArray(lessons), 'LESSONS_B2 registry missing');
assert.equal(lessons.length, 10, 'B2 second batch must contain exactly ten lessons');
const ids = new Set();
const examples = new Set();
const batchVocabulary = new Set();
for (const lesson of lessons) {
  assert.match(lesson.id, /^sw-b2-\d{3}$/);
  assert.ok(!ids.has(lesson.id), 'duplicate lesson ID: ' + lesson.id);
  ids.add(lesson.id);
  assert.ok(typeof lesson.t === 'string' && lesson.t.trim(), lesson.id + ': title missing');
  assert.equal(lesson.w.length, 8, lesson.id + ': expected eight vocabulary pairs');
  assert.equal(lesson.s.length, 4, lesson.id + ': expected four bilingual examples');
  assert.equal(lesson.c.length, 4, lesson.id + ': expected four explained checks');
  assert.equal(new Set(lesson.w.map(x => x[0].trim().replace(/\s+/g,' ').toLocaleLowerCase('sw'))).size, 8, lesson.id + ': repeated vocabulary');
  for (const [swahili] of lesson.w) {
    const key = swahili.trim().replace(/\s+/g,' ').toLocaleLowerCase('sw');
    assert.ok(!batchVocabulary.has(key), lesson.id + ': vocabulary repeated elsewhere in this batch: ' + swahili);
    batchVocabulary.add(key);
  }
  for (const [swahili, arabic] of lesson.w) {
    assert.ok(typeof swahili === 'string' && /[A-Za-z]/.test(swahili), lesson.id + ': Kiswahili vocabulary missing');
    assert.ok(typeof arabic === 'string' && /[\u0600-\u06FF]/.test(arabic), lesson.id + ': Arabic gloss missing');
  }
  for (const [arabic, swahili] of lesson.s) {
    assert.ok(typeof arabic === 'string' && /[\u0600-\u06FF]/.test(arabic), lesson.id + ': Arabic example missing');
    assert.ok(typeof swahili === 'string' && /[A-Za-z]/.test(swahili), lesson.id + ': Kiswahili example missing');
    const key = swahili.trim().replace(/\s+/g,' ').toLocaleLowerCase('sw');
    assert.ok(!examples.has(key), lesson.id + ': repeated exact example');
    examples.add(key);
  }
  for (const q of lesson.c) {
    assert.ok(Array.isArray(q) && q.length === 4, lesson.id + ': malformed check');
    assert.ok(Array.isArray(q[1]) && q[1].length === 3 && new Set(q[1]).size === 3, lesson.id + ': invalid options');
    assert.ok(q[1].includes(q[2]), lesson.id + ': correct answer not among options');
    assert.ok(typeof q[3] === 'string' && q[3].trim(), lesson.id + ': explanation missing');
  }
}
assert.deepEqual([...ids].sort(), Array.from({length:10},(_,i)=>'sw-b2-'+String(i+11).padStart(3,'0')));
assert.equal(lessons.reduce((n, lesson) => n + lesson.w.length, 0), 80);
assert.equal(lessons.reduce((n, lesson) => n + lesson.s.length, 0), 40);
assert.equal(lessons.reduce((n, lesson) => n + lesson.c.length, 0), 40);
assert.equal(examples.size, 40, 'expected 40 unique example sentences in this batch');
console.log('PASS — Kiswahili B2 draft batch 011–020: 10 lessons, 80 vocabulary pairs, 40 bilingual examples, 40 explained checks.');
console.log('DRAFT ONLY — 80 B2 lessons remain; qualified editorial review is required.');
