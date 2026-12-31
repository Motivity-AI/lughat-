import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const read = path => fs.readFileSync(new URL(path, root), 'utf8');
const run = (source, filename, window = {}) => {
  new vm.Script(source, { filename });
  vm.runInNewContext(source, { window }, { timeout: 5000, filename });
  return window;
};

const catalogue = JSON.parse(read('languages.json'));
const registryWindow = run(read('course-registry.js'), 'course-registry.js');
const registry = registryWindow.LUGHAT_COURSE_REGISTRY;
const spanish = registry.language(catalogue, 'es');
assert.ok(spanish, 'Spanish must be present in the language catalogue');
assert.equal(spanish.status, 'available');
assert.deepEqual(Array.from(spanish.levels), ['A1', 'A2', 'B1', 'B2', 'C1']);

const courses = {};
for (const level of spanish.levels) {
  const file = registry.resolve(catalogue, 'es', level);
  assert.equal(file, 'es-' + level.toLowerCase() + '.js');
  const courseWindow = run(read(file), file);
  const lessons = courseWindow['LESSONS_' + level];
  assert.ok(Array.isArray(lessons), file + ' must register lessons');
  assert.equal(lessons.length, 100, file + ' must contain 100 lessons');
  assert.equal(lessons[0].id, 'es-' + level.toLowerCase() + '-001');
  assert.equal(lessons[99].id, 'es-' + level.toLowerCase() + '-100');
  courses[level] = lessons;
}

const localeWindow = run(read('locale-core.js'), 'locale-core.js');
const locale = localeWindow.LUGHAT_LOCALE_CORE;
assert.equal(locale.get('es').speech, 'es-ES');
assert.equal(locale.get('es').direction, 'ltr');

const sessionWindow = run(read('course-session.js'), 'course-session.js');
const memory = new Map();
const store = {
  read: code => memory.has(code) ? memory.get(code) : null,
  write: (code, state) => { memory.set(code, state); return state; }
};
const spanishLanguage = {
  code: 'es', name: 'Spanish', nativeName: 'Español',
  direction: 'ltr', sentencePairOrder: 'target-support', status: 'available', levels: ['A1','A2','B1','B2','C1']
};
const adapter = sessionWindow.LUGHAT_COURSE_SESSION.create({
  registry: {
    language: (_data, code) => code === 'es' ? spanishLanguage : null,
    loadCourse: async (code, level) => {
      assert.equal(code, 'es');
      return courses[level];
    }
  },
  store,
  locale
});
const prepared = await adapter.prepare('es', { languages: [spanishLanguage] });
assert.equal(prepared.code, 'es');
assert.deepEqual(Array.from(prepared.levels), ['A1','A2','B1','B2','C1']);
for (const level of prepared.levels) {
  assert.equal(prepared.courses[level].length, 100);
  assert.equal(prepared.courses[level][99].id, 'es-' + level.toLowerCase() + '-100');
}
assert.equal(prepared.speech, 'es-ES');

const placementWindow = run(read('placement-engine.js'), 'placement-engine.js');
const questions = placementWindow.LUGHAT_PLACEMENT_ENGINE.create(prepared.courses, {
  perLevel: 10, seed: 20261222
});
assert.equal(questions.length, 50);
for (const level of prepared.levels) {
  assert.equal(questions.filter(item => item.level === level).length, 10);
}
const answers = questions.map(item => item.answer);
const graded = placementWindow.LUGHAT_PLACEMENT_ENGINE.grade(questions, answers);
assert.equal(graded.recommendation, 'C1');
assert.equal(graded.passedLevels, 5);

store.write('es', { xp: 42, activeLv: 'B2', completed: ['es-b2-100'] });
assert.equal(store.read('es').xp, 42);
assert.equal(store.read('it'), null);

console.log('Spanish A1–C1 catalogue, 500 lessons, locale, course-session preparation, progress isolation and 50-question placement integration passed.');
