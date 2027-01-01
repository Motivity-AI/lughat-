#!/usr/bin/env node
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

function load(file, level) {
  const source = fs.readFileSync(file, 'utf8');
  new vm.Script(source, { filename: file });
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 10000, filename: file });
  const lessons = sandbox.window['LESSONS_' + level];
  assert.ok(Array.isArray(lessons), file + ': lesson registry missing');
  assert.equal(lessons.length, 100, file + ': expected 100 lessons');
  return lessons;
}
const c1 = load('de-c1.js', 'C1');
const b2 = load('de-b2.js', 'B2');
const opening = c1.slice(0, 10);
const normalize = value => String(value || '').normalize('NFKC')
  .toLocaleLowerCase('de-DE').replace(/[\s\p{P}]+/gu, ' ').trim();

const titles = opening.map(x => x.t);
assert.equal(new Set(titles.map(normalize)).size, 10, 'German C1 opening titles must be unique');
for (const lesson of opening) {
  assert.ok(lesson.id && lesson.id.startsWith('de-c1-'), 'stable C1 lesson ID required');
  assert.equal(lesson.w.length, 8, lesson.id + ': expected eight vocabulary items');
  assert.equal(lesson.s.length, 4, lesson.id + ': expected four contextual examples');
  assert.equal(lesson.c.length, 4, lesson.id + ': expected four assessment items');
  for (const [i, pair] of lesson.w.entries()) {
    assert.ok(pair.every(x => typeof x === 'string' && x.trim()), lesson.id + ': invalid vocabulary pair ' + i);
  }
  for (const [i, pair] of lesson.s.entries()) {
    assert.ok(pair.every(x => typeof x === 'string' && x.trim()), lesson.id + ': invalid example pair ' + i);
  }
  for (const [i, q] of lesson.c.entries()) {
    assert.ok(Array.isArray(q) && q.length === 4, lesson.id + ': malformed assessment ' + i);
    assert.ok(Array.isArray(q[1]) && q[1].length >= 3, lesson.id + ': insufficient options ' + i);
    assert.ok(q[1].includes(q[2]), lesson.id + ': answer missing from options ' + i);
    assert.ok(q[3].trim(), lesson.id + ': explanation missing ' + i);
  }
}
const targetText = pair => pair.find(value => typeof value === 'string' && !/[\\u0600-\\u06FF]/u.test(value)) || pair[0];\nconst b2Examples = new Set(b2.flatMap(x => x.s.map(pair => normalize(targetText(pair)))));
const b2Prompts = new Set(b2.flatMap(x => x.c.map(q => normalize(q[0]))));
const repeatedExamples = [];
const repeatedPrompts = [];
for (const lesson of opening) {
  for (const pair of lesson.s) if (b2Examples.has(normalize(targetText(pair)))) repeatedExamples.push(lesson.id + ': ' + targetText(pair));
  for (const q of lesson.c) if (b2Prompts.has(normalize(q[0]))) repeatedPrompts.push(lesson.id + ': ' + q[0]);
}
assert.equal(repeatedExamples.length, 0, 'German C1 opening repeats B2 examples: ' + repeatedExamples.join(' | '));
assert.equal(repeatedPrompts.length, 0, 'German C1 opening repeats B2 prompts: ' + repeatedPrompts.join(' | '));
const c1Examples = opening.flatMap(x => x.s.map(pair => normalize(targetText(pair))));
const c1Prompts = opening.flatMap(x => x.c.map(q => normalize(q[0])));
assert.equal(new Set(c1Examples).size, c1Examples.length, 'German C1 opening contains duplicate examples');
assert.equal(new Set(c1Prompts).size, c1Prompts.length, 'German C1 opening contains duplicate prompts');

console.log('PASS — German C1 opening unit: 10 advanced lessons, 80 vocabulary pairs, 40 bilingual examples, 40 explained checks.');
console.log('PASS — no exact prompt or example reuse between the revised C1 opening and German B2.');
console.log('EDITORIAL NOTE — structural and repetition checks do not replace qualified German-language and CEFR review.');
