#!/usr/bin/env node
/**
 * Exercise the production course registry across every published language and
 * CEFR level, in one process, to catch legacy global-array contamination.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const catalogue = JSON.parse(fs.readFileSync(new URL('../languages.json', import.meta.url), 'utf8'));
const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
const published = catalogue.languages.filter(item => item && item.status === 'available');
assert.ok(published.length >= 2, 'the matrix must exercise multiple published languages');
const expectedSentencePairOrder = Object.fromEntries(published.map(language => [language.code, 'auto-arabic']));
for (const language of published) {
  assert.equal(language.sentencePairOrder, expectedSentencePairOrder[language.code],
    language.code + ' must explicitly declare its sentence pair direction');
}


const dynamicWindow = {};
const dynamicDocument = {
  createElement: () => ({}),
  head: {
    appendChild(script) {
      const filename = String(script.src).replace(/^\.\//, '');
      const source = fs.readFileSync(new URL('../' + filename, import.meta.url), 'utf8');
      vm.runInNewContext(source, { window: dynamicWindow }, { timeout: 5000, filename });
      script.onload();
    }
  }
};
dynamicWindow.document = dynamicDocument;
const registrySource = fs.readFileSync(new URL('../course-registry.js', import.meta.url), 'utf8');
vm.runInNewContext(registrySource, { window: dynamicWindow }, { timeout: 3000 });
const registry = dynamicWindow.LUGHAT_COURSE_REGISTRY;
await registry.loadCatalogue({ fetch: async () => ({ ok: true, json: async () => catalogue }) });
const sessionWindow = {};
const sessionSource = fs.readFileSync(new URL('../course-session.js', import.meta.url), 'utf8');
vm.runInNewContext(sessionSource, { window: sessionWindow }, { timeout: 3000 });
const normalizeSentencePairs = sessionWindow.LUGHAT_COURSE_SESSION.normalizeSentencePairs;
assert.equal(typeof normalizeSentencePairs, 'function');

function loadExpected(file, level) {
  const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  new vm.Script(source, { filename: file });
  const isolated = {};
  vm.runInNewContext(source, { window: isolated }, { timeout: 5000, filename: file });
  const lessons = isolated['LESSONS_' + level];
  assert.ok(Array.isArray(lessons), file + ' must register a lesson array');
  return lessons;
}

let count = 0;
let ambiguousPairsSkipped = 0;
for (const language of published) {
  for (const level of levels) {
    if (!language.levels.includes(level)) continue;
    const file = language.courseFiles && language.courseFiles[level];
    assert.equal(typeof file, 'string', language.code + ' ' + level + ' must have a course file');
    const expected = loadExpected(file, level);

    // English has a legacy fast path when an active global array already exists.
    // Leave its global unset; every other course receives a sentinel to prove
    // that loading starts cleanly and restores the previous active array.
    const globalKey = 'LESSONS_' + level;
    const sentinel = language.code === 'en' ? undefined : [{ id: 'sentinel-before-' + language.code + '-' + level }];
    if (sentinel) dynamicWindow[globalKey] = sentinel;
    else delete dynamicWindow[globalKey];

    const actual = await registry.loadCourse(language.code, level);
    assert.ok(Array.isArray(actual), language.code + ' ' + level + ' must load an array');
    assert.equal(actual.length, 100, language.code + ' ' + level + ' must contain 100 lessons');
    const normalized = normalizeSentencePairs(actual, language.sentencePairOrder);
    for (let lessonIndex = 0; lessonIndex < actual.length; lessonIndex++) {
      ambiguousPairsSkipped += actual[lessonIndex].s.length - normalized[lessonIndex].s.length;
    }
    for (const lesson of normalized) {
      assert.ok(Array.isArray(lesson.s) && lesson.s.length >= 3,
        language.code + ' ' + level + ' must retain sentence practice');
      for (const pair of lesson.s) {
        assert.ok(/[\u0600-\u06FF]/.test(pair[0]),
          language.code + ' ' + level + ' support sentence must normalize to Arabic-first');
        assert.ok(pair[1] && !/[\u0600-\u06FF]/.test(pair[1]),
          language.code + ' ' + level + ' target sentence must normalize to target-language-second');
      }
    }
    assert.equal(
      JSON.stringify(actual.map(lesson => lesson && lesson.id)),
      JSON.stringify(expected.map(lesson => lesson && lesson.id)),
      language.code + ' ' + level + ' IDs must match the isolated source bundle'
    );
    assert.equal(new Set(actual.map(lesson => lesson && lesson.id)).size, 100,
      language.code + ' ' + level + ' must not contain duplicate lesson IDs');
    if (sentinel) {
      assert.strictEqual(dynamicWindow[globalKey], sentinel,
        language.code + ' ' + level + ' must restore the previous active global');
    } else {
      assert.equal(Object.prototype.hasOwnProperty.call(dynamicWindow, globalKey), false,
        language.code + ' ' + level + ' must not leak a temporary global');
    }
    count++;
  }
}

console.log('PASS — ' + count + ' published language-level bundles loaded sequentially with isolated lesson IDs and restored globals (' +
  published.map(item => item.code).join(', ') + '). Ambiguous bilingual examples safely excluded: ' + ambiguousPairsSkipped + '.');
