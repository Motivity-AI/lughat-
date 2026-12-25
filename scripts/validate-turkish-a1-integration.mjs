import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('../tr-a1.js', import.meta.url), 'utf8');
new vm.Script(source, { filename: 'tr-a1.js' });
const appWindow = {};
vm.runInNewContext(source, { window: appWindow }, { timeout: 5000 });
const lessons = appWindow.LESSONS_A1;
assert.ok(Array.isArray(lessons), 'Turkish A1 must register as LESSONS_A1');
assert.equal(lessons.length, 100, 'Turkish A1 must contain exactly 100 lessons');

const ids = new Set();
const titles = new Set();
let vocabularyCount = 0;
let questionCount = 0;
for (const [index, lesson] of lessons.entries()) {
  const expectedId = 'tr-a1-' + String(index + 1).padStart(3, '0');
  assert.equal(lesson.id, expectedId, expectedId + ': stable sequential lesson ID');
  assert.ok(!ids.has(lesson.id), lesson.id + ': duplicate lesson ID');
  ids.add(lesson.id);
  assert.ok(typeof lesson.t === 'string' && lesson.t.trim(), lesson.id + ': title required');
  const title = lesson.t.normalize('NFKC').toLocaleLowerCase('tr-TR').replace(/[\\s\\p{P}]+/gu, ' ').trim();
  assert.ok(!titles.has(title), lesson.id + ': duplicate title');
  titles.add(title);

  for (const field of ['w', 's']) {
    assert.ok(Array.isArray(lesson[field]), lesson.id + ': ' + field + ' must be an array');
    assert.ok(lesson[field].length >= (field === 'w' ? 8 : 3), lesson.id + ': insufficient ' + field + ' entries');
    for (const pair of lesson[field]) {
      assert.ok(Array.isArray(pair) && pair.length >= 2, lesson.id + ': malformed ' + field + ' pair');
      assert.ok(pair.every(value => typeof value === 'string' && value.trim()), lesson.id + ': empty ' + field + ' value');
    }
  }
  const terms = lesson.w.map(([term]) => term.normalize('NFKC').toLocaleLowerCase('tr-TR').trim());
  assert.equal(new Set(terms).size, terms.length, lesson.id + ': duplicate vocabulary');
  vocabularyCount += lesson.w.length;

  assert.ok(Array.isArray(lesson.c) && lesson.c.length >= 4, lesson.id + ': at least four practice questions');
  for (const [qIndex, question] of lesson.c.entries()) {
    assert.ok(Array.isArray(question) && question.length >= 4, lesson.id + ': malformed question ' + qIndex);
    assert.ok(typeof question[0] === 'string' && question[0].trim(), lesson.id + ': empty question prompt');
    assert.ok(Array.isArray(question[1]) && question[1].length === 3, lesson.id + ': exactly three answer options required');
    const choices = question[1].map(value => value.normalize('NFKC').toLocaleLowerCase('tr-TR').trim());
    assert.equal(new Set(choices).size, choices.length, lesson.id + ': duplicate answer options');
    assert.ok(question[1].includes(question[2]), lesson.id + ': correct answer must be one of the options');
    assert.ok(typeof question[3] === 'string' && question[3].trim(), lesson.id + ': explanation required');
    questionCount++;
  }
}

const stagedCatalogue = {
  baseLanguage: 'en',
  languages: [{
    code: 'tr', name: 'Turkish', nativeName: 'Türkçe',
    speechLocale: 'tr-TR', direction: 'ltr', status: 'available',
    levels: ['A1'], courseFiles: { A1: 'tr-a1.js' }
  }]
};
const registryWindow = {};
vm.runInNewContext(fs.readFileSync(new URL('../course-registry.js', import.meta.url), 'utf8'), { window: registryWindow }, { timeout: 3000 });
const registry = registryWindow.LUGHAT_COURSE_REGISTRY;
const document = {
  createElement: () => ({ src: '', async: false, onload: null, onerror: null }),
  head: {
    appendChild(script) {
      assert.equal(script.src, './tr-a1.js');
      vm.runInNewContext(source, { window: registryWindow }, { timeout: 5000 });
      script.onload();
    }
  }
};
const loaded = await registry.loadCourse('tr', 'A1', {
  fetch: async () => ({ ok: true, json: async () => stagedCatalogue }),
  document
});
assert.equal(loaded.length, 100, 'registry must load all Turkish A1 lessons');
assert.equal(loaded[0].id, 'tr-a1-001');
assert.equal(loaded[99].id, 'tr-a1-100');

const localeWindow = {};
vm.runInNewContext(fs.readFileSync(new URL('../locale-core.js', import.meta.url), 'utf8'), { window: localeWindow }, { timeout: 3000 });
const locale = localeWindow.LUGHAT_LOCALE_CORE;
assert.equal(locale.get('tr').speech, 'tr-TR');
assert.equal(locale.get('tr').direction, 'ltr');
class MockRecognition { constructor() { this.lang = ''; this.interimResults = true; } }
assert.equal(locale.createRecognition(MockRecognition, 'tr').lang, 'tr-TR');

const sessionWindow = {};
vm.runInNewContext(fs.readFileSync(new URL('../course-session.js', import.meta.url), 'utf8'), { window: sessionWindow }, { timeout: 3000 });
const store = { read: () => null, write: (_code, state) => state };
const session = sessionWindow.LUGHAT_COURSE_SESSION.create({ registry, store, locale });
const prepared = await session.prepare('tr', stagedCatalogue);
assert.equal(prepared.code, 'tr');
assert.deepEqual(Array.from(prepared.levels), ['A1']);
assert.equal(prepared.courses.A1.length, 100);
assert.equal(prepared.speech, 'tr-TR');

const placementWindow = {};
vm.runInNewContext(fs.readFileSync(new URL('../placement-engine.js', import.meta.url), 'utf8'), { window: placementWindow }, { timeout: 3000 });
const placement = placementWindow.LUGHAT_PLACEMENT_ENGINE.create(prepared.courses, { perLevel: 10, seed: 20261225 });
assert.equal(placement.length, 10);
assert.ok(placement.every(question => question.level === 'A1'));
assert.equal(new Set(placement.map(question => question.lessonId)).size, 10, 'placement questions should sample across lessons');

console.log('PASS — Turkish A1 runtime integration: 100 lessons, ' + vocabularyCount + ' vocabulary entries, ' + questionCount + ' explained questions; registry, course-session, tr-TR speech and A1 placement all load.');
console.log('NOT PUBLISHED — Turkish remains planned until A2–C1, full placement calibration and language-wide release checks pass.');
