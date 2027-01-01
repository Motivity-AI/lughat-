import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const files = ['sw-a1-draft-001-010.js','sw-a1-draft-011-020.js','sw-a1-draft-021-030.js','sw-a1-draft-031-040.js','sw-a1-draft-041-050.js','sw-a1-draft-051-060.js','sw-a1-draft-061-070.js','sw-a1-draft-071-080.js','sw-a1-draft-081-090.js','sw-a1-draft-091-100.js'];
const ids = new Set();
let total = 0, vocab = 0, examples = 0, checks = 0;
for (const file of files) {
  const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  new vm.Script(source, {filename:file});
  const sandbox = {window:{}};
  vm.runInNewContext(source, sandbox, {timeout:5000});
  const lessons = sandbox.window.LESSONS_A1;
  assert.ok(Array.isArray(lessons), file + ': LESSONS_A1 missing');
  assert.equal(lessons.length, 10, file + ': expected ten lessons');
  for (const lesson of lessons) {
    assert.ok(!ids.has(lesson.id), 'duplicate lesson id ' + lesson.id); ids.add(lesson.id);
    assert.match(lesson.id, /^sw-a1-\d{3}$/);
    assert.ok(typeof lesson.t === 'string' && lesson.t.trim(), lesson.id + ': lesson title missing');
    assert.ok(Array.isArray(lesson.w) && Array.isArray(lesson.s) && Array.isArray(lesson.c), lesson.id + ': lesson collections missing');
    assert.equal(lesson.w.length,8); assert.equal(lesson.s.length,4); assert.equal(lesson.c.length,4);
    assert.equal(new Set(lesson.w.map(x=>x[0].trim().toLocaleLowerCase('sw'))).size,8,lesson.id+': duplicate vocabulary');
    for (const pair of [...lesson.w,...lesson.s]) {
      assert.ok(Array.isArray(pair) && pair.length===2 && pair.every(x=>typeof x==='string'&&x.trim()),lesson.id+': malformed pair');
    }
    for (const pair of lesson.s) {
      assert.match(pair[0],/[\u0600-\u06FF]/,lesson.id+': Arabic prompt missing');
      assert.match(pair[1],/[A-Za-z]/,lesson.id+': Kiswahili example missing');
    }
    for (const q of lesson.c) {
      assert.ok(Array.isArray(q) && q.length === 4, lesson.id + ': malformed check');
      assert.ok(typeof q[0] === 'string' && q[0].trim(), lesson.id + ': question prompt missing');
      assert.ok(Array.isArray(q[1]) && q[1].length === 3 && q[1].every(x => typeof x === 'string' && x.trim()), lesson.id + ': expected three non-empty text options');
      assert.equal(new Set(q[1]).size, 3, lesson.id + ': duplicate options');
      assert.ok(typeof q[2] === 'string' && q[1].includes(q[2]), lesson.id + ': correct answer absent or not text');
      assert.ok(typeof q[3] === 'string' && q[3].trim(), lesson.id + ': explanation missing');
    }
    total++; vocab+=lesson.w.length; examples+=lesson.s.length; checks+=lesson.c.length;
  }
}
assert.equal(total,100); assert.equal(vocab,800); assert.equal(examples,400); assert.equal(checks,400);
assert.deepEqual(
  [...ids].sort(),
  Array.from({length:100}, (_, i) => 'sw-a1-' + String(i + 1).padStart(3, '0')),
  'lesson IDs must cover every number from 001 through 100'
);
// Editorial overlap audit: repetition can be useful spaced recycling, so
// report it for review rather than failing the structural validator.
const auditLessons = [];
for (const file of files) {
  const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 5000 });
  auditLessons.push(...sandbox.window.LESSONS_A1);
}
const vocabOccurrences = new Map();
const exampleOccurrences = new Map();
for (const lesson of auditLessons) {
  for (const [word] of lesson.w) {
    const key = word.trim().replace(/\\s+/g, ' ').toLocaleLowerCase('sw');
    if (!vocabOccurrences.has(key)) vocabOccurrences.set(key, []);
    vocabOccurrences.get(key).push(lesson.id);
  }
  for (const [arabic, swahili] of lesson.s) {
    const key = String(swahili).normalize('NFKC').toLocaleLowerCase('sw').replace(/[\s\p{P}]+/gu, ' ').trim();
    if (!exampleOccurrences.has(key)) exampleOccurrences.set(key, []);
    exampleOccurrences.get(key).push({ lesson: lesson.id, arabic });
  }
}

const promptOccurrences = new Map();
const isReviewLesson = title => /review|revision|revisión|repaso|ripasso|ripetizione|revisione|révision|wiederholung|marudio|mapitio|مراجعة|اختبار/i.test(title || '');
const normalizePrompt = value => String(value || '').normalize('NFKC').toLocaleLowerCase('sw').replace(/[\\s\\p{P}]+/gu, ' ').trim();
for (const lesson of auditLessons) {
  if (isReviewLesson(lesson.t)) continue;
  for (const question of lesson.c) {
    const key = normalizePrompt(question[0]);
    if (!promptOccurrences.has(key)) promptOccurrences.set(key, []);
    promptOccurrences.get(key).push({ lesson: lesson.id, title: lesson.t, prompt: question[0] });
  }
}
const repeatedPrompts = [...promptOccurrences].filter(([, locations]) => locations.length > 1);
if (repeatedPrompts.length) console.error('DUPLICATE NON-REVIEW KISWAHILI A1 PROMPTS: ' + JSON.stringify(repeatedPrompts));
assert.equal(repeatedPrompts.length, 0, 'A1 non-review assessment prompts must be contextually distinct; intentional review lessons are exempt.');

const repeatedVocab = [...vocabOccurrences].filter(([, locations]) => locations.length > 1);
const repeatedExamples = [...exampleOccurrences].filter(([, locations]) => locations.length > 1);
if (repeatedExamples.length) console.error('DUPLICATE KISWAHILI EXAMPLES: ' + JSON.stringify(repeatedExamples));
assert.equal(repeatedExamples.length, 0, 'A1 must not contain exact repeated Kiswahili example sentences; spaced recycling must use a deliberately different contextual sentence');
console.warn('EDITORIAL REVIEW — repeated vocabulary entries across A1: ' + repeatedVocab.length + ' terms.');
console.warn('EDITORIAL REVIEW — repeated example sentences across A1: ' + repeatedExamples.length + ' sentences.');
console.warn('Review intentional recycling versus accidental duplication before release.');
console.warn('Vocabulary sample: ' + JSON.stringify(repeatedVocab.slice(0, 15)));
console.warn('Sentence sample: ' + JSON.stringify(repeatedExamples.slice(0, 15)));

console.log('PASS — Kiswahili A1 draft batches: 100 lessons, 800 vocabulary entries, 400 bilingual examples, 400 explained checks.');
console.log('DRAFT ONLY — A1 content complete as a draft; A2–C1, runtime/placement integration, device speech QA and native-speaker editorial review remain required.');
