import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('../tr-a1-draft-001-010.js', import.meta.url), 'utf8');
new vm.Script(source, { filename: 'tr-a1-draft-001-010.js' });
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { timeout: 3000 });
const lessons = sandbox.window.LUGHAT_DRAFTS_TR_A1;
assert.ok(Array.isArray(lessons), 'Turkish A1 draft must register an array');
assert.equal(lessons.length, 100, 'Turkish A1 foundation draft must contain one hundred lessons');
const ids = new Set();
for (const [index, lesson] of lessons.entries()) {
  assert.equal(lesson.id, 'tr-a1-' + String(index + 1).padStart(3, '0'));
  assert.ok(!ids.has(lesson.id), 'lesson IDs must be unique');
  ids.add(lesson.id);
  assert.ok(lesson.t && lesson.t.trim(), lesson.id + ': title required');
  for (const field of ['w', 's', 'c']) assert.ok(Array.isArray(lesson[field]), lesson.id + ': ' + field + ' required');
  assert.ok(lesson.w.length >= 8, lesson.id + ': at least eight vocabulary entries');
  assert.ok(lesson.s.length >= 3, lesson.id + ': at least three contextual sentences');
  assert.ok(lesson.c.length >= 4, lesson.id + ': at least four explained questions');
  const terms = lesson.w.map(([term, translation]) => {
    assert.ok(term && term.trim() && translation && translation.trim(), lesson.id + ': empty vocabulary pair');
    assert.equal(term, term.trim(), lesson.id + ': vocabulary must not contain accidental edge whitespace');
    return term.normalize('NFKC').toLocaleLowerCase('tr-TR');
  });
  assert.equal(new Set(terms).size, terms.length, lesson.id + ': duplicate vocabulary');
  for (const [qIndex, question] of lesson.c.entries()) {
    assert.ok(question[0] && question[0].trim(), lesson.id + ': question prompt required');
    assert.ok(Array.isArray(question[1]) && question[1].length === 3, lesson.id + ': exactly three choices required');
    assert.equal(new Set(question[1].map(x => x.normalize('NFKC').trim().toLocaleLowerCase('tr-TR'))).size, question[1].length, lesson.id + ': duplicate choices');
    assert.ok(question[1].includes(question[2]), lesson.id + ': answer must be one of the choices');
    assert.ok(question[3] && question[3].trim(), lesson.id + ': explanation required');
  }
}
console.log('PASS — Turkish A1 draft: 100 lessons, ' + ids.size + ' unique IDs, vocabulary/sentences/questions structurally valid.');
console.log('NOT PUBLISHED — this is only the complete 100-lesson A1 draft; publication still requires review and integration A1 lessons.');
