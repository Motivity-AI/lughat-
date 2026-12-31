import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
const prompts = new Map();
const summary = [];
const normalize = value => String(value || '').normalize('NFKC').trim()
  .replace(/\\s+/g, ' ').replace(/[¿?!.،,؛;:…]+$/u, '').toLocaleLowerCase('it');
let lessonCount = 0;
let questionCount = 0;

for (const level of levels) {
  const file = 'it-' + level.toLowerCase() + '.js';
  const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  new vm.Script(source, { filename: file });
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 10000, filename: file });
  const lessons = sandbox.window['LESSONS_' + level];
  assert.ok(Array.isArray(lessons), file + ': lesson array missing');
  assert.equal(lessons.length, 100, file + ': expected 100 lessons');
  let levelQuestions = 0;
  for (const lesson of lessons) {
    lessonCount++;
    assert.equal(lesson.c.length, 4, lesson.id + ': expected four assessment questions');
    for (const [prompt, options, answer, explanation] of lesson.c) {
      assert.ok(typeof prompt === 'string' && prompt.trim().length >= 8, lesson.id + ': invalid prompt');
      assert.ok(Array.isArray(options) && options.length === 3, lesson.id + ': expected three options');
      assert.equal(new Set(options.map(normalize)).size, 3, lesson.id + ': duplicate answer options');
      assert.ok(typeof answer === 'string' && options.includes(answer), lesson.id + ': correct answer absent');
      assert.ok(typeof explanation === 'string' && explanation.trim().length >= 3, lesson.id + ': explanation missing');
      const key = normalize(prompt);
      if (!prompts.has(key)) prompts.set(key, []);
      prompts.get(key).push({ level, lesson: lesson.id, prompt });
      levelQuestions++;
      questionCount++;
    }
  }
  summary.push({ level, lessons: lessons.length, questions: levelQuestions });
}

const repeatedPrompts = [...prompts].filter(([, uses]) => uses.length > 1);
const lexicalRecallPrompts = repeatedPrompts.filter(([prompt]) => /(?:significa|vuol dire|che cosa significa)/u.test(prompt));
const contextualRepeatedPrompts = repeatedPrompts.filter(([prompt]) => !/(?:significa|vuol dire|che cosa significa)/u.test(prompt));
console.log('Italian A1–C1 assessment quality audit');
console.table(summary);
console.log(JSON.stringify({
  lessons: lessonCount,
  questions: questionCount,
  uniqueNormalizedPrompts: prompts.size,
  repeatedPromptGroups: repeatedPrompts.length,
  repeatedVocabularyRecallGroups: lexicalRecallPrompts.length,
  repeatedContextualPromptGroups: contextualRepeatedPrompts.length,
  repeatedPromptSamples: repeatedPrompts.slice(0, 40).map(([prompt, uses]) => ({ prompt, lessons: uses.map(use => use.lesson) }))
}, null, 2));
assert.equal(lessonCount, 500);
assert.equal(questionCount, 2000);
assert.equal(repeatedPrompts.length, 0, 'Repeated normalized assessment prompts must be rewritten as distinct contextual questions.');
console.log('PASS — 2,000 valid Italian assessment items with no repeated normalized prompts across A1–C1.');
