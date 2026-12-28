import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
const prompts = new Map();
const answerSets = new Map();
const summary = [];
const normalize = value => String(value || '').normalize('NFKC').trim().replace(/\\s+/g, ' ').replace(/[؟?!.،,؛;:…]+$/u, '').toLocaleLowerCase('ar');
let lessonCount = 0;
let questionCount = 0;

for (const level of levels) {
  const file = 'ru-' + level.toLowerCase() + '.js';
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
      const normalizedOptions = options.map(normalize);
      assert.equal(new Set(normalizedOptions).size, 3, lesson.id + ': duplicate answer options');
      assert.ok(typeof answer === 'string' && options.includes(answer), lesson.id + ': correct answer absent');
      assert.ok(typeof explanation === 'string' && explanation.trim().length >= 3, lesson.id + ': explanation missing');
      const key = normalize(prompt);
      if (!prompts.has(key)) prompts.set(key, []);
      prompts.get(key).push({ level, lesson: lesson.id, prompt });
      const setKey = normalizedOptions.slice().sort().join(' | ');
      if (!answerSets.has(setKey)) answerSets.set(setKey, []);
      answerSets.get(setKey).push({ level, lesson: lesson.id });
      levelQuestions++;
      questionCount++;
    }
  }
  summary.push({ level, lessons: lessons.length, questions: levelQuestions });
}

const repeatedPrompts = [...prompts].filter(([, uses]) => uses.length > 1);
const repeatedOptionSets = [...answerSets].filter(([, uses]) => uses.length > 1);
const lexicalRecallPrompts = repeatedPrompts.filter(([prompt]) => /^«.+» تعني$/u.test(prompt));
const nonLexicalRepeatedPrompts = repeatedPrompts.filter(([prompt]) => !/^«.+» تعني$/u.test(prompt));
const sameLevelPrompts = repeatedPrompts.filter(([, uses]) => new Set(uses.map(use => use.level)).size === 1);
const crossLevelPrompts = repeatedPrompts.filter(([, uses]) => new Set(uses.map(use => use.level)).size > 1);
console.log('Russian A1–C1 assessment quality audit');
console.table(summary);
console.log(JSON.stringify({
  lessons: lessonCount,
  questions: questionCount,
  uniqueNormalizedPrompts: prompts.size,
  repeatedPromptGroups: repeatedPrompts.length,
  repeatedVocabularyRecallGroups: lexicalRecallPrompts.length,
  nonLexicalRepeatedPromptGroups: nonLexicalRepeatedPrompts.length,
  sameLevelRepeatedPromptGroups: sameLevelPrompts.length,
  crossLevelRepeatedPromptGroups: crossLevelPrompts.length,
  repeatedOptionSetGroups: repeatedOptionSets.length,
  repeatedPromptSamples: repeatedPrompts.slice(0, 40).map(([prompt, uses]) => ({ prompt, lessons: uses.map(use => use.lesson) }))
}, null, 2));
assert.equal(lessonCount, 500);
assert.equal(questionCount, 2000);
assert.equal(nonLexicalRepeatedPrompts.length, 0, 'Repeated non-glossary Russian assessment prompts across A1–C1: ' + JSON.stringify(nonLexicalRepeatedPrompts.slice(0, 20)));
console.log('PASS — 2,000 valid assessment items across Russian A1–C1. Repeated «word means…» prompts are treated as intentional vocabulary recall and reported; repeated contextual prompts are rejected.');
