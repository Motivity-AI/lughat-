import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('../it-a1.js', import.meta.url), 'utf8');
new vm.Script(source, { filename: 'it-a1.js' });
const window = {};
vm.runInNewContext(source, { window }, { timeout: 5000 });
const lessons = window.LESSONS_A1;
assert.ok(Array.isArray(lessons), 'Italian A1 must register LESSONS_A1');
assert.equal(lessons.length, 100, 'Italian A1 curriculum batch must contain one hundred lessons');
const ids = new Set();
for (const [i, lesson] of lessons.entries()) {
  assert.equal(lesson.id, 'it-a1-' + String(i + 1).padStart(3, '0'));
  assert.ok(lesson.t && lesson.t.trim(), lesson.id + ': title required');
  assert.ok(Array.isArray(lesson.w) && lesson.w.length >= 8, lesson.id + ': at least eight vocabulary items');
  assert.ok(Array.isArray(lesson.s) && lesson.s.length >= 4, lesson.id + ': at least four examples');
  assert.ok(Array.isArray(lesson.c) && lesson.c.length === 4, lesson.id + ': exactly four practice checks');
  assert.ok(!ids.has(lesson.id), 'duplicate ID ' + lesson.id); ids.add(lesson.id);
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
}
console.log('Italian A1 curriculum: 100 lessons, ' + lessons.reduce((n,l)=>n+l.w.length,0) + ' vocabulary entries, ' + lessons.reduce((n,l)=>n+l.s.length,0) + ' examples, ' + lessons.reduce((n,l)=>n+l.c.length,0) + ' explained checks.');