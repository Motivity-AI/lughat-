import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('../fr-a1.js', import.meta.url), 'utf8');
new vm.Script(source, { filename: 'fr-a1.js' });
const window = {};
vm.runInNewContext(source, { window }, { timeout: 5000 });
const lessons = window.LESSONS_A1;
assert.ok(Array.isArray(lessons), 'French A1 must register LESSONS_A1');
assert.equal(lessons.length, 100, 'French A1 course must contain one hundred validated lessons in current staged batch');
const ids = new Set();
for (const [i, lesson] of lessons.entries()) {
  assert.equal(lesson.id, 'fr-a1-' + String(i + 1).padStart(3, '0'));
  assert.ok(lesson.t && lesson.t.trim(), lesson.id + ': title required');
  assert.ok(Array.isArray(lesson.w) && lesson.w.length >= 8, lesson.id + ': at least eight vocabulary items');
  assert.ok(Array.isArray(lesson.s) && lesson.s.length >= 4, lesson.id + ': at least four contextual examples');
  assert.ok(Array.isArray(lesson.c) && lesson.c.length === 4, lesson.id + ': exactly four explained checks');
  assert.ok(!ids.has(lesson.id), 'duplicate lesson ID ' + lesson.id); ids.add(lesson.id);
  assert.equal(new Set(lesson.w.map(pair => pair[0].trim().toLocaleLowerCase())).size, lesson.w.length, lesson.id + ': duplicate vocabulary');
  for (const pair of [...lesson.w, ...lesson.s]) {
    assert.ok(Array.isArray(pair) && pair.length >= 2 && pair.every(x => typeof x === 'string' && x.trim()), lesson.id + ': malformed bilingual pair');
  }
  for (const q of lesson.c) {
    assert.ok(Array.isArray(q) && q.length >= 4 && q[0].trim() && q[1].length >= 3 && q[1].includes(q[2]) && q[3].trim(), lesson.id + ': malformed explained question');
    assert.equal(new Set(q[1]).size, q[1].length, lesson.id + ': duplicate distractors');
  }
}
const coreFamily = lessons.find(lesson => lesson.id === 'fr-a1-006');
const extendedFamily = lessons.find(lesson => lesson.id === 'fr-a1-021');
assert.ok(coreFamily && extendedFamily, 'Both family lessons must exist');
const coreTerms = new Set(coreFamily.w.map(pair => pair[0].normalize('NFKC').trim().toLocaleLowerCase()));
const extendedTerms = extendedFamily.w.map(pair => pair[0].normalize('NFKC').trim().toLocaleLowerCase());
assert.equal(extendedTerms.length, 8, 'Extended-family lesson must contain eight terms');
assert.equal(extendedTerms.filter(term => coreTerms.has(term)).length, 0,
  'Extended-family lesson must not repeat the core-family vocabulary set');
for (const term of ['un grand-père', 'une grand-mère', 'un oncle', 'une tante',
                    'un cousin', 'une cousine', 'un neveu', 'une nièce']) {
  assert.ok(extendedTerms.includes(term), 'Missing extended-family term: ' + term);
}

console.log('French A1 foundation: 100 lessons, ' + lessons.reduce((n,l)=>n+l.w.length,0) + ' vocabulary entries, ' + lessons.reduce((n,l)=>n+l.s.length,0) + ' examples, ' + lessons.reduce((n,l)=>n+l.c.length,0) + ' explained checks.');
