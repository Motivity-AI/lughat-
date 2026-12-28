import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const batches = ['001-010','011-020','021-030','031-040','041-050','051-060','061-070','071-080','081-090','091-100'];
const vocab = new Map();
const examples = new Map();
const prompts = new Map();
const normalize = value => String(value).normalize('NFKC').trim().replace(/\\s+/g, ' ').toLocaleLowerCase('sw');
const hasArabic = value => /[\\u0600-\\u06FF]/u.test(value);
let count = 0;
let questionCount = 0;

function load(batch) {
  const file = 'sw-c1-draft-' + batch + '.js';
  const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  new vm.Script(source, { filename: file });
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 5000 });
  return sandbox.window.LESSONS_C1;
}

for (let batchIndex = 0; batchIndex < batches.length; batchIndex++) {
  const lessons = load(batches[batchIndex]);
  assert.equal(lessons.length, 10, 'wrong lesson count in batch ' + batches[batchIndex]);
  for (let index = 0; index < lessons.length; index++) {
    const lesson = lessons[index];
    assert.equal(lesson.id, 'sw-c1-' + String(batchIndex * 10 + index + 1).padStart(3, '0'));
    assert.equal(lesson.w.length, 8);
    assert.equal(lesson.s.length, 4);
    assert.equal(lesson.c.length, 4);
    count++;

    for (const [sw, ar] of lesson.w) {
      assert.ok(/[A-Za-z]/.test(sw) && hasArabic(ar), lesson.id + ': malformed bilingual vocabulary');
      const key = normalize(sw);
      if (!vocab.has(key)) vocab.set(key, []);
      vocab.get(key).push(lesson.id);
    }
    for (const [ar, sw] of lesson.s) {
      assert.ok(hasArabic(ar) && /[A-Za-z]/.test(sw), lesson.id + ': malformed bilingual example');
      const key = normalize(sw).replace(/[.!?؟،,:;]+$/u, '');
      if (!examples.has(key)) examples.set(key, []);
      examples.get(key).push(lesson.id);
    }
    for (const [prompt, options, answer, explanation] of lesson.c) {
      assert.ok(typeof prompt === 'string' && prompt.trim().length >= 10, lesson.id + ': invalid question prompt');
      assert.ok(Array.isArray(options) && options.length === 3, lesson.id + ': each question must have three options');
      assert.equal(new Set(options.map(normalize)).size, 3, lesson.id + ': duplicate options');
      assert.ok(typeof answer === 'string' && options.includes(answer), lesson.id + ': correct answer missing');
      assert.ok(typeof explanation === 'string' && hasArabic(explanation) && explanation.trim().length >= 20, lesson.id + ': missing Arabic explanation');
      const key = normalize(prompt);
      if (!prompts.has(key)) prompts.set(key, []);
      prompts.get(key).push(lesson.id);
      questionCount++;
    }
  }
}

const repeatedVocab = [...vocab].filter(([, locations]) => locations.length > 1);
const repeatedExamples = [...examples].filter(([, locations]) => locations.length > 1);
const repeatedPrompts = [...prompts].filter(([, locations]) => locations.length > 1);
assert.equal(count, 100);
assert.equal(questionCount, 400);
assert.equal(repeatedExamples.length, 0, 'Repeated Swahili example sentences: ' + JSON.stringify(repeatedExamples.slice(0, 10)));
assert.equal(repeatedPrompts.length, 0, 'Repeated C1 assessment prompts: ' + JSON.stringify(repeatedPrompts.slice(0, 10)));
console.log('PASS — C1 batches 001–100: 100 lessons, ' + vocab.size + ' distinct normalized vocabulary forms, 400 valid unique assessment prompts, zero repeated normalized Swahili examples.');
console.log('EDITORIAL REVIEW — ' + repeatedVocab.length + ' vocabulary recycling groups require review for intentional spaced practice.');
