import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const files = ['sw-a2-draft-001-010.js','sw-a2-draft-011-020.js','sw-a2-draft-021-030.js','sw-a2-draft-031-040.js','sw-a2-draft-041-050.js','sw-a2-draft-051-060.js','sw-a2-draft-061-070.js','sw-a2-draft-071-080.js','sw-a2-draft-081-090.js','sw-a2-draft-091-100.js'];
const ids = new Set();
let vocab=0, examples=0, checks=0, total=0;
for (const file of files) {
  const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  new vm.Script(source, {filename:file});
  const sandbox = {window:{}};
  vm.runInNewContext(source, sandbox, {timeout:5000});
  const lessons = sandbox.window.LESSONS_A2;
  assert.ok(Array.isArray(lessons), file + ': LESSONS_A2 missing');
  assert.equal(lessons.length, 10, file + ': expected ten A2 draft lessons');
  for (const lesson of lessons) {
  assert.ok(!ids.has(lesson.id), 'duplicate lesson id '+lesson.id); ids.add(lesson.id);
  assert.match(lesson.id,/^sw-a2-\d{3}$/);
  assert.ok(typeof lesson.t === 'string' && lesson.t.trim(), lesson.id + ': lesson title missing');
  assert.ok(Array.isArray(lesson.w) && Array.isArray(lesson.s) && Array.isArray(lesson.c), lesson.id + ': lesson collections missing');
  assert.equal(lesson.w.length,8); assert.equal(lesson.s.length,4); assert.equal(lesson.c.length,4);
  assert.equal(new Set(lesson.w.map(x=>x[0].trim().toLocaleLowerCase('sw'))).size,8,lesson.id+': duplicate vocabulary');
  for (const pair of [...lesson.w,...lesson.s]) {
    assert.ok(Array.isArray(pair)&&pair.length===2&&pair.every(x=>typeof x==='string'&&x.trim()),lesson.id+': malformed pair');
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
assert.deepEqual([...ids].sort(), Array.from({length:100}, (_, i) => 'sw-a2-' + String(i + 1).padStart(3, '0')), 'lesson IDs must cover every number from 001 through 100');
// Editorial overlap audit: report repetition for human review without treating
// intentional spaced recycling as an automatic validation failure.
const auditFiles = ['a1','a2'].flatMap(level => Array.from({length:10}, (_,i) => {
  const start = String(i * 10 + 1).padStart(3, '0');
  const end = String((i + 1) * 10).padStart(3, '0');
  return { level, file: 'sw-' + level + '-draft-' + start + '-' + end + '.js' };
}));
const auditLessons = { a1: [], a2: [] };
for (const item of auditFiles) {
  const source = fs.readFileSync(new URL('../' + item.file, import.meta.url), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 5000 });
  auditLessons[item.level].push(...sandbox.window['LESSONS_' + item.level.toUpperCase()]);
}
const wordOccurrences = new Map();
const exampleOccurrences = new Map();
for (const level of ['a1', 'a2']) {
  for (const lesson of auditLessons[level]) {
    for (const [word] of lesson.w) {
      const key = word.trim().toLocaleLowerCase('sw');
      if (!wordOccurrences.has(key)) wordOccurrences.set(key, []);
      wordOccurrences.get(key).push(level.toUpperCase() + ':' + lesson.id);
    }
    for (const [arabic, swahili] of lesson.s) {
      const key = swahili.trim().replace(/\s+/g, ' ').toLocaleLowerCase('sw');
      if (!exampleOccurrences.has(key)) exampleOccurrences.set(key, []);
      exampleOccurrences.get(key).push({ lesson: level.toUpperCase() + ':' + lesson.id, arabic });
    }
  }
}

const a2PromptOccurrences = new Map();
const a2TitleOccurrences = new Map();
const normalizeA2Editorial = value => String(value || '').normalize('NFKC').toLocaleLowerCase('sw').replace(/[\\s\\p{P}]+/gu, ' ').trim();
for (const lesson of auditLessons.a2) {
  const title = normalizeA2Editorial(lesson.t);
  if (!a2TitleOccurrences.has(title)) a2TitleOccurrences.set(title, []);
  a2TitleOccurrences.get(title).push(lesson.id);
  for (const question of lesson.c) {
    const key = normalizeA2Editorial(question[0]);
    if (!a2PromptOccurrences.has(key)) a2PromptOccurrences.set(key, []);
    a2PromptOccurrences.get(key).push({ lesson: lesson.id, prompt: question[0] });
  }
}
const repeatedA2Prompts = [...a2PromptOccurrences].filter(([, locations]) => locations.length > 1);
const repeatedA2Titles = [...a2TitleOccurrences].filter(([, locations]) => locations.length > 1);
assert.equal(repeatedA2Prompts.length, 0, 'A2 assessment prompts must be contextually distinct.');
assert.equal(repeatedA2Titles.length, 0, 'A2 lesson titles must be distinct.');

const repeatedWords = [...wordOccurrences].filter(([, locations]) => locations.length > 1);
const repeatedSentences = [...exampleOccurrences].filter(([, locations]) => locations.length > 1);
console.warn('EDITORIAL REVIEW — repeated Kiswahili vocabulary across A1/A2: ' + repeatedWords.length + ' terms.');
console.warn('EDITORIAL REVIEW — repeated Kiswahili example sentences across A1/A2: ' + repeatedSentences.length + ' sentences.');
console.warn('Review these for purposeful spaced recycling versus accidental duplication before publication.');
console.warn('Vocabulary overlap sample: ' + JSON.stringify(repeatedWords.slice(0, 15)));
console.warn('Sentence overlap sample: ' + JSON.stringify(repeatedSentences.slice(0, 15)));

console.log('PASS — Kiswahili A2 draft foundation: 100 lessons, 800 vocabulary entries, 400 bilingual examples, 400 explained checks.');
console.log('DRAFT ONLY — all 100 A2 lessons are present; not registered or exposed to learners. Native-speaker review and runtime integration are still required.');
