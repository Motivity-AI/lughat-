#!/usr/bin/env node
/**
 * Russian curriculum lexical-reuse audit.
 * Recycled vocabulary is reported for editorial review (it can be intentional);
 * exact repeated Russian example sentences are rejected across A1–C1.
 */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
const vocabulary = new Map();
const examples = new Map();
const summary = [];

function normalize(value) {
  return String(value || '').normalize('NFKC').toLocaleLowerCase('ru-RU')
    .replace(/[\s\p{P}]+/gu, ' ').trim();
}

for (const level of levels) {
  const file = 'ru-' + level.toLowerCase() + '.js';
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  new vm.Script(source, { filename: file });
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 5000, filename: file });
  const lessons = sandbox.window['LESSONS_' + level];
  if (!Array.isArray(lessons) || lessons.length !== 100) {
    throw new Error('Russian ' + level + ': expected exactly 100 lessons');
  }
  let vocabularyCount = 0;
  let exampleCount = 0;
  for (const lesson of lessons) {
    for (const pair of lesson.w || []) {
      const key = normalize(pair && pair[0]);
      if (!key) throw new Error(lesson.id + ': empty Russian vocabulary item');
      vocabularyCount++;
      if (!vocabulary.has(key)) vocabulary.set(key, []);
      vocabulary.get(key).push({ level, lesson: lesson.id, source: pair[0] });
    }
    for (const pair of lesson.s || []) {
      const key = normalize(Array.isArray(pair) ? pair[1] : '');
      if (!key) throw new Error(lesson.id + ': empty Russian example');
      exampleCount++;
      if (!examples.has(key)) examples.set(key, []);
      examples.get(key).push({ level, lesson: lesson.id, source: pair[1] });
    }
  }
  summary.push({ level, lessons: lessons.length, vocabulary: vocabularyCount, examples: exampleCount });
}

const repeatedVocabulary = [...vocabulary.entries()].filter(([, items]) => items.length > 1);
const repeatedExamples = [...examples.entries()].filter(([, items]) => items.length > 1);
const sameLevelVocabulary = repeatedVocabulary.filter(([, items]) =>
  new Set(items.map(item => item.level)).size === 1);
const crossLevelVocabulary = repeatedVocabulary.filter(([, items]) =>
  new Set(items.map(item => item.level)).size > 1);

console.log('Russian A1–C1 lexical reuse audit');
console.table(summary);
console.log(JSON.stringify({
  uniqueRussianVocabulary: vocabulary.size,
  repeatedVocabularyGroups: repeatedVocabulary.length,
  sameLevelRepeatedVocabularyGroups: sameLevelVocabulary.length,
  crossLevelRecycledVocabularyGroups: crossLevelVocabulary.length,
  exactRepeatedRussianExamples: repeatedExamples.length,
  repeatedVocabularySamples: repeatedVocabulary.slice(0, 30).map(([word, items]) => ({
    word, lessons: items.map(item => item.lesson)
  }))
}, null, 2));

if (repeatedExamples.length) {
  console.error('FAIL — exact Russian example sentences repeat across A1–C1.');
  for (const [sentence, items] of repeatedExamples.slice(0, 20)) {
    console.error('-', sentence, '=>', items.map(item => item.lesson).join(', '));
  }
  process.exitCode = 1;
} else {
  console.log('PASS — no exact repeated Russian example sentences across A1–C1. Vocabulary recycling is reported for editorial review, not automatically rejected.');
}
