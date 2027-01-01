import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const read = file => fs.readFileSync(new URL(file, root), 'utf8');
const window = {};
const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
const catalogue = JSON.parse(read('languages.json'));
const swahili = catalogue.languages.find(item => item.code === 'sw');
assert.ok(swahili, 'Kiswahili must be registered in the catalogue');
assert.equal(swahili.status, 'available');
assert.deepEqual(swahili.levels, levels);
assert.equal(swahili.speechLocale, 'sw-KE');

const courses = {};
for (const level of levels) {
  const file = swahili.courseFiles[level];
  assert.ok(file, 'missing catalogue mapping for ' + level);
  const source = read(file);
  new vm.Script(source, { filename: file });
  vm.runInNewContext(source, { window, console }, { timeout: 10000, filename: file });
  const lessons = window['LESSONS_' + level];
  assert.ok(Array.isArray(lessons), file + ': lesson array not registered');
  assert.equal(lessons.length, 100, file + ': expected exactly 100 lessons');
  const ids = new Set();
  for (let index = 0; index < lessons.length; index++) {
    const lesson = lessons[index];
    const expectedId = 'sw-' + level.toLowerCase() + '-' + String(index + 1).padStart(3, '0');
    assert.equal(lesson.id, expectedId, level + ': lesson sequence or ID mismatch');
    assert.ok(!ids.has(lesson.id), level + ': duplicate lesson ID ' + lesson.id);
    ids.add(lesson.id);
    assert.ok(typeof lesson.t === 'string' && lesson.t.trim(), lesson.id + ': title missing');
    assert.ok(Array.isArray(lesson.w) && lesson.w.length >= 5, lesson.id + ': vocabulary missing');
    assert.ok(Array.isArray(lesson.s) && lesson.s.length >= 3, lesson.id + ': examples missing');
    assert.ok(Array.isArray(lesson.c) && lesson.c.length >= 4, lesson.id + ': assessment questions missing');
    const vocabulary = new Set();
    for (const pair of lesson.w) {
      assert.ok(Array.isArray(pair) && pair.length === 2 && pair.every(value => typeof value === 'string' && value.trim()), lesson.id + ': malformed vocabulary pair');
      const key = pair[0].normalize('NFKC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('sw');
      assert.ok(!vocabulary.has(key), lesson.id + ': duplicate vocabulary headword');
      vocabulary.add(key);
    }
    for (const pair of lesson.s) {
      assert.ok(Array.isArray(pair) && pair.length === 2 && pair.every(value => typeof value === 'string' && value.trim()), lesson.id + ': malformed bilingual example');
    }
    const prompts = new Set();
    for (const [prompt, options, answer, explanation] of lesson.c) {
      assert.ok(typeof prompt === 'string' && prompt.trim(), lesson.id + ': question prompt missing');
      const promptKey = prompt.normalize('NFKC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('sw');
      assert.ok(!prompts.has(promptKey), lesson.id + ': repeated question in one lesson');
      prompts.add(promptKey);
      assert.ok(Array.isArray(options) && options.length === 3, lesson.id + ': expected three answer options');
      assert.equal(new Set(options.map(value => String(value).normalize('NFKC').trim().toLocaleLowerCase('sw'))).size, 3, lesson.id + ': duplicate answer options');
      assert.ok(typeof answer === 'string' && options.includes(answer), lesson.id + ': correct answer not among options');
      assert.ok(typeof explanation === 'string' && explanation.trim(), lesson.id + ': explanation missing');
    }
  }
  courses[level] = lessons;
  console.log('PASS — Kiswahili ' + level + ': 100 learner-runtime lessons.');
}


const normalizeEditorial = value => String(value || '').normalize('NFKC').toLocaleLowerCase('sw').replace(/[\\s\\p{P}]+/gu, ' ').trim();
for (const level of ['A2', 'B1']) {
  const lessons = courses[level];
  const promptOccurrences = new Map();
  const titleOccurrences = new Map();
  for (const lesson of lessons) {
    const titleKey = normalizeEditorial(lesson.t);
    if (!titleOccurrences.has(titleKey)) titleOccurrences.set(titleKey, []);
    titleOccurrences.get(titleKey).push(lesson.id);
    const review = /review|marudio|mapitio|مراجعة|اختبار|تقييم/i.test(lesson.t || '');
    if (review) continue;
    for (const [prompt] of lesson.c) {
      const key = normalizeEditorial(prompt);
      if (!promptOccurrences.has(key)) promptOccurrences.set(key, []);
      promptOccurrences.get(key).push(lesson.id);
    }
  }
  const repeatedPrompts = [...promptOccurrences].filter(([, ids]) => ids.length > 1);
  const repeatedTitles = [...titleOccurrences].filter(([, ids]) => ids.length > 1);
  assert.equal(repeatedPrompts.length, 0, 'Kiswahili ' + level + ': repeated non-review assessment prompts: ' + JSON.stringify(repeatedPrompts));
  assert.equal(repeatedTitles.length, 0, 'Kiswahili ' + level + ': repeated lesson titles: ' + JSON.stringify(repeatedTitles));
  console.log('PASS — Kiswahili ' + level + ': cross-lesson prompt and title uniqueness.');
}


const draftWindow = {};
const draftFiles = Array.from({length:10}, (_, index) =>
  'sw-a1-draft-' + String(index * 10 + 1).padStart(3, '0') + '-' +
  String(index * 10 + 10).padStart(3, '0') + '.js'
);
for (const file of draftFiles) {
  const source = read(file);
  new vm.Script(source, { filename: file });
  vm.runInNewContext(source, { window: draftWindow, console }, { timeout: 5000, filename: file });
}
assert.equal(
  JSON.stringify(courses.A1),
  JSON.stringify(draftWindow.LESSONS_A1),
  'Kiswahili A1 learner runtime must exactly match all ten validated draft batches'
);
console.log('PASS — Kiswahili A1 runtime is synchronized with all ten validated draft batches.');

vm.runInNewContext(read('locale-core.js'), { window, console }, { timeout: 5000 });
assert.equal(window.LUGHAT_LOCALE_CORE.get('sw').speech, 'sw-KE');
assert.ok(window.LUGHAT_LOCALE_CORE.supportedCodes.includes('sw'));
vm.runInNewContext(read('placement-engine.js'), { window, console }, { timeout: 5000 });
const questions = window.LUGHAT_PLACEMENT_ENGINE.create(courses, { perLevel: 10, seed: 20261228 });
assert.equal(questions.length, 50);
for (const level of levels) assert.equal(questions.filter(item => item.level === level).length, 10, 'placement evidence missing for ' + level);
const grade = window.LUGHAT_PLACEMENT_ENGINE.grade(questions, questions.map(item => item.answer));
assert.equal(grade.recommendation, 'C1');
assert.equal(grade.passedLevels, 5);
console.log('PASS — Kiswahili placement: 50 questions, 10 per CEFR level; perfect evidence reaches C1.');

vm.runInNewContext(read('course-session.js'), { window, console }, { timeout: 5000 });
const registry = {
  language: (data, code) => data.languages.find(item => item.code === code) || null,
  loadCourse: async (code, level) => courses[level]
};
const store = { read: () => null };
const sessionApi = window.LUGHAT_COURSE_SESSION.create({ registry, store, locale: window.LUGHAT_LOCALE_CORE });
const session = await sessionApi.prepare('sw', catalogue);
assert.equal(session.code, 'sw');
assert.equal(session.speech, 'sw-KE');
assert.deepEqual(session.levels, levels);
for (const level of levels) assert.equal(session.courses[level].length, 100);
vm.runInNewContext(read('language-runtime.js'), { window, console }, { timeout: 5000 });
const runtime = window.LUGHAT_LANGUAGE_RUNTIME;
assert.ok(runtime, 'language runtime missing');
let applied = null;
const manager = runtime.create({
  session: sessionApi,
  catalogue: async () => catalogue,
  apply: prepared => { applied = prepared; }
});
const activation = await manager.switchTo('sw');
assert.equal(activation.status, 'active');
assert.equal(applied.code, 'sw');
assert.equal(manager.current().code, 'sw');
console.log('PASS — Kiswahili session activation, course loader contract and speech locale sw-KE.');
