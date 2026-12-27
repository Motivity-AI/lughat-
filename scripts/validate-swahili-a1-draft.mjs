import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('../sw-a1-draft-001-010.js', import.meta.url), 'utf8');
new vm.Script(source, { filename: 'sw-a1-draft-001-010.js' });
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { timeout: 5000 });
const lessons = sandbox.window.LESSONS_A1;
assert.ok(Array.isArray(lessons), 'Kiswahili A1 draft must register LESSONS_A1');
assert.equal(lessons.length, 10, 'This explicitly limited foundation batch must contain ten lessons');
const ids = new Set();
for (const [index, lesson] of lessons.entries()) {
  assert.equal(lesson.id, 'sw-a1-' + String(index + 1).padStart(3, '0'));
  assert.ok(!ids.has(lesson.id), 'duplicate lesson ID: ' + lesson.id);
  ids.add(lesson.id);
  assert.ok(lesson.t && lesson.t.trim(), lesson.id + ': title required');
  assert.equal(lesson.w.length, 8, lesson.id + ': eight vocabulary entries required');
  assert.equal(lesson.s.length, 4, lesson.id + ': four bilingual examples required');
  assert.equal(lesson.c.length, 4, lesson.id + ': four practice checks required');
  const words = lesson.w.map(pair => pair[0].trim().toLocaleLowerCase('sw'));
  assert.equal(new Set(words).size, words.length, lesson.id + ': duplicate vocabulary');
  for (const pair of [...lesson.w, ...lesson.s]) {
    assert.ok(Array.isArray(pair) && pair.length === 2);
    assert.ok(pair.every(value => typeof value === 'string' && value.trim()));
  }
  for (const pair of lesson.s) {
    assert.match(pair[0], /[\u0600-\u06FF]/, lesson.id + ': support sentence must be Arabic');
    assert.match(pair[1], /[A-Za-z]/, lesson.id + ': target sentence must be Kiswahili');
  }
  for (const question of lesson.c) {
    assert.equal(question.length, 4);
    assert.ok(question[0].trim());
    assert.equal(question[1].length, 3);
    assert.equal(new Set(question[1]).size, 3, lesson.id + ': duplicate answer options');
    assert.ok(question[1].includes(question[2]), lesson.id + ': answer must be one of the options');
    assert.ok(question[3].trim(), lesson.id + ': explanation required');
  }
}
console.log('PASS — Kiswahili A1 draft: 10 lessons, 80 vocabulary entries, 40 bilingual examples, 40 explained checks.');
console.log('DRAFT ONLY — 90 more A1 lessons, A2–C1, placement/runtime integration, speech-device QA and qualified native-speaker review remain required.');
