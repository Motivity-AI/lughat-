#!/usr/bin/env node
/**
 * Audit every currently published language and CEFR level for content repetition.
 * This is an editorial signal, not a substitute for native-speaker review.
 */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalogue = JSON.parse(fs.readFileSync(path.join(root, 'languages.json'), 'utf8'));
const failures = [];
const reports = [];

function normalize(value) {
  return String(value || '').normalize('NFKC').toLocaleLowerCase()
    .replace(/[\s\p{P}]+/gu, ' ').trim();
}
function loadCourse(file, language, level) {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) throw new Error(language + ' ' + level + ': missing ' + file);
  const source = fs.readFileSync(fullPath, 'utf8');
  new vm.Script(source, { filename: file });
  const sandbox = { window: {}, console };
  vm.runInNewContext(source, sandbox, { timeout: 5000, filename: file });
  const lessons = sandbox.window['LESSONS_' + level];
  if (!Array.isArray(lessons) || lessons.length !== 100) {
    throw new Error(language + ' ' + level + ': expected exactly 100 lessons');
  }
  return lessons;
}

for (const language of catalogue.languages || []) {
  if (!language || language.status !== 'available') continue;
  for (const levelValue of language.levels || []) {
    const level = String(levelValue).toUpperCase();
    const file = language.courseFiles && language.courseFiles[level];
    if (typeof file !== 'string') {
      failures.push(language.code + ' ' + level + ': missing course mapping');
      continue;
    }
    try {
      const lessons = loadCourse(file, language.code, level);
      const titles = new Map();
      const prompts = new Map();
      const examples = new Map();
      let questionCount = 0;
      let exampleCount = 0;
      for (const lesson of lessons) {
        const title = normalize(lesson.t);
        if (title) { if (!titles.has(title)) titles.set(title, []); titles.get(title).push({ lesson: lesson.id, title: lesson.t }); }
        const review = /review|revision|revisión|repaso|ripasso|ripetizione|revisione|révision|wiederholung|marudio|mapitio|مراجعة|اختبار/i.test(lesson.t || '');
        for (const question of lesson.c || []) {
          const prompt = normalize(question && question[0]);
          if (!prompt) continue;
          questionCount++;
          if (!prompts.has(prompt)) prompts.set(prompt, []);
          prompts.get(prompt).push({ lesson: lesson.id, title: lesson.t, review });
        }
        for (const pair of lesson.s || []) {
          const example = normalize(Array.isArray(pair) ? pair[1] : '');
          if (!example) continue;
          exampleCount++;
          if (!examples.has(example)) examples.set(example, []);
          examples.get(example).push({ lesson: lesson.id, title: lesson.t, text: String(pair[1]) });
        }
      }
      const repeatedGroups = [...prompts.entries()].filter(([, items]) => items.filter(item => !item.review).length > 1);
      const repeatedPrompts = repeatedGroups.length;
      const repeatedExampleGroups = [...examples.entries()].filter(([, items]) => items.length > 1);
      const repeatedTitleGroups = [...titles.entries()].filter(([, items]) => items.length > 1);
      const repeatedExamples = repeatedExampleGroups.length;
      const repeatedTitles = repeatedTitleGroups.length;
      if (language.code === 'fr' && (repeatedPrompts || repeatedExamples || repeatedTitles)) {
        failures.push('French ' + level + ' must have zero repeated non-review prompts, examples and titles; found ' +
          repeatedPrompts + ', ' + repeatedExamples + ', ' + repeatedTitles);
      }
      for (const [example, items] of repeatedExampleGroups) {
        reports.push({
          duplicateExample: language.code + ' ' + level + ': ' + example,
          count: items.length,
          lessons: items.map(item => item.lesson + ' (' + item.title + ')').join('; ')
        });
      }
      for (const [title, items] of repeatedTitleGroups) {
        reports.push({
          duplicateTitle: language.code + ' ' + level + ': ' + title,
          count: items.length,
          lessons: items.map(item => item.lesson + ' (' + item.title + ')').join('; ')
        });
      }
      for (const [prompt, items] of repeatedGroups) {
        reports.push({
          duplicatePrompt: language.code + ' ' + level + ': ' + prompt,
          count: items.filter(item => !item.review).length,
          lessons: items.filter(item => !item.review).map(item => item.lesson + ' (' + item.title + ')').join('; ')
        });
      }
      reports.push({
        course: language.code + ' ' + level,
        lessons: lessons.length,
        questions: questionCount,
        uniquePrompts: prompts.size,
        repeatedNonReviewPrompts: repeatedPrompts,
        repeatedExamples,
        repeatedTitles
      });
    } catch (error) {
      failures.push(error.message);
    }
  }
}

console.log('LUGHAT GLOBAL multilingual editorial repetition audit');
console.table(reports);
if (failures.length) {
  console.error('FAILED');
  failures.forEach(message => console.error('- ' + message));
  process.exitCode = 1;
} else {
  console.log('PASS — all published courses were loaded and audited. Repetition metrics are editorial review signals, not proof of linguistic quality.');
}
