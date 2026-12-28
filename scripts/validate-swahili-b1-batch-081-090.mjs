import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const file = 'sw-b1-draft-081-090.js';
const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
new vm.Script(source, { filename: file });
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { timeout: 5000 });
const lessons = sandbox.window.LESSONS_B1;
assert.ok(Array.isArray(lessons), 'LESSONS_B1 registry missing');
assert.equal(lessons.length, 10, 'seventh B1 batch must contain exactly ten lessons');

const ids = new Set();
const examples = new Set();
for (const lesson of lessons) {
  assert.match(lesson.id, /^sw-b1-\\d{3}$/);
  assert.ok(!ids.has(lesson.id), 'duplicate lesson ID: ' + lesson.id);
  ids.add(lesson.id);
  assert.ok(typeof lesson.t === 'string' && lesson.t.trim(), lesson.id + ': title missing');
  assert.equal(lesson.w.length, 8, lesson.id + ': expected eight vocabulary pairs');
  assert.equal(lesson.s.length, 4, lesson.id + ': expected four bilingual examples');
  assert.equal(lesson.c.length, 4, lesson.id + ': expected four checks');
  assert.equal(new Set(lesson.w.map(x => x[0].trim().toLocaleLowerCase('sw'))).size, 8, lesson.id + ': repeated vocabulary in lesson');
  for (const pair of [...lesson.w, ...lesson.s]) {
    assert.ok(Array.isArray(pair) && pair.length === 2 && pair.every(x => typeof x === 'string' && x.trim()), lesson.id + ': malformed bilingual pair');
  }
  for (const [arabic, swahili] of lesson.s) {
    assert.match(arabic, /[\\u0900-\\u06FF]/, lesson.id + ': Arabic example missing');
    assert.match(swahili, /[A-Za-z]/, lesson.id + ': Kiswahili example missing');
    const key = swahili.trim().replace(/\\s+/g, ' ').toLocaleLowerCase('sw');
    assert.ok(!examples.has(key), lesson.id + ': repeated exact Kiswahili example');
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
}
assert.deepEqual([...ids].sort(), Array.from({ length: 10 }, (_, i) => 'sw-b1-' + String(i + 41).padStart(3, '0')));
console.log('PASS — Kiswahili B1 batch 081–090: 10 lessons, 80 vocabulary items, 40 bilingual examples, 40 explained checks.');
console.log('PARTIAL DRAFT — this is the seventh of ten B1 batches; the level remains incomplete, hidden, and pending qualified editorial review.');
