import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

function loadBundle(path, level) {
  const source = fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
  new vm.Script(source, { filename: path });
  const window = {};
  vm.runInNewContext(source, { window }, { timeout: 10000 });
  const lessons = window['LESSONS_' + level];
  assert.ok(Array.isArray(lessons), path + ': lesson bundle did not register');
  assert.equal(lessons.length, 100, path + ': expected 100 lessons');
  const expectedPrefix = 'sw-' + level.toLowerCase() + '-';
  const ids = new Set();
  let vocabulary = 0, examples = 0, checks = 0;
  for (const lesson of lessons) {
    assert.ok(lesson.id.startsWith(expectedPrefix), 'unexpected lesson id: ' + lesson.id);
    assert.ok(!ids.has(lesson.id), 'duplicate id: ' + lesson.id);
    ids.add(lesson.id);
    assert.equal(lesson.w.length, 8);
    assert.equal(lesson.s.length, 4);
    assert.equal(lesson.c.length, 4);
    vocabulary += lesson.w.length;
    examples += lesson.s.length;
    checks += lesson.c.length;
  }
  assert.equal(vocabulary, 800);
  assert.equal(examples, 400);
  assert.equal(checks, 400);
  return { lessons: lessons.length, vocabulary, examples, checks, data: lessons };
}

const a1 = loadBundle('sw-a1.js', 'A1');
const a2 = loadBundle('sw-a2.js', 'A2');
const b1 = loadBundle('sw-b1.js', 'B1');
// Exercise the same course contract used by the learner runtime, not only bundle counts.
const sessionSource = fs.readFileSync(new URL('../course-session.js', import.meta.url), 'utf8');
const sessionWindow = {};
vm.runInNewContext(sessionSource, { window: sessionWindow }, { timeout: 5000 });
const session = sessionWindow.LUGHAT_COURSE_SESSION.create({
  registry: {}, store: {}, locale: {}
});
session.validateCourse(a1.data, 'sw', 'A1');
session.validateCourse(a2.data, 'sw', 'A2');
session.validateCourse(b1.data, 'sw', 'B1');

// Simulate the production registry's script injection and session preparation.
const publishedFixture = {
  baseLanguage: 'en',
  languages: [
    { code: 'en', name: 'English', nativeName: 'English', status: 'available', direction: 'ltr', levels: ['A1'], courseFiles: { A1: 'a1.js' } },
    {
      code: 'sw', name: 'Kiswahili', nativeName: 'Kiswahili',
      status: 'available', direction: 'ltr', speechLocale: 'sw-KE',
      levels: ['A1', 'A2'], courseFiles: { A1: 'sw-a1.js', A2: 'sw-a2.js' }
    }
  ]
};
const runtimeWindow = {
  fetch: async () => ({ ok: true, json: async () => publishedFixture }),
  LUGHAT_LEARNER_STORE: { read: () => null, write: () => true },
  LUGHAT_LOCALE_CORE: { get: code => ({ speech: code === 'sw' ? 'sw-KE' : 'en-US', direction: 'ltr' }) }
};
const fakeDocument = {
  createElement: () => ({}),
  head: {
    appendChild(script) {
      const file = String(script.src || '').replace(/^\.\//, '');
      assert.ok(['sw-a1.js', 'sw-a2.js'].includes(file), 'unexpected runtime course file: ' + file);
      const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
      vm.runInNewContext(source, { window: runtimeWindow }, { timeout: 10000 });
      script.onload();
    }
  }
};
runtimeWindow.document = fakeDocument;
const registrySource = fs.readFileSync(new URL('../course-registry.js', import.meta.url), 'utf8');
const sessionSourceE2E = fs.readFileSync(new URL('../course-session.js', import.meta.url), 'utf8');
vm.runInNewContext(registrySource, { window: runtimeWindow }, { timeout: 5000 });
vm.runInNewContext(sessionSourceE2E, { window: runtimeWindow }, { timeout: 5000 });
const prepared = await runtimeWindow.LUGHAT_COURSE_SESSION.create().prepare('sw', publishedFixture);
assert.deepEqual(Object.keys(prepared.courses), ['A1', 'A2']);
assert.equal(prepared.courses.A1.length, 100);
assert.equal(prepared.courses.A2.length, 100);
assert.equal(prepared.speech, 'sw-KE');
assert.equal(runtimeWindow.LESSONS_A1, undefined, 'temporary A1 global must be restored');
assert.equal(runtimeWindow.LESSONS_A2, undefined, 'temporary A2 global must be restored');

const catalogue = JSON.parse(fs.readFileSync(new URL('../languages.json', import.meta.url), 'utf8'));
const swahili = catalogue.languages.find(item => item.code === 'sw');
assert.ok(swahili, 'Kiswahili catalogue entry missing');
assert.equal(swahili.status, 'planned', 'Kiswahili must remain hidden pending review');
assert.deepEqual(swahili.levels, []);
assert.equal(swahili.courseFiles, undefined);
const localeSource = fs.readFileSync(new URL('../locale-core.js', import.meta.url), 'utf8');
const localeWindow = {};
vm.runInNewContext(localeSource, { window: localeWindow }, { timeout: 5000 });
assert.equal(localeWindow.LUGHAT_LOCALE_CORE.get('sw').speech, 'sw-KE');
assert.equal(localeWindow.LUGHAT_LOCALE_CORE.get('sw').direction, 'ltr');
console.log('PASS — Kiswahili A1/A2/B1 draft bundles register 300 lessons, 2,400 vocabulary entries, 1,200 examples and 1,200 checks.');
console.log('PASS — B1 lesson objects satisfy the course-session contract but are not exposed in the learner catalogue.');
console.log('PASS — Kiswahili remains planned and hidden; speech locale sw-KE is configured.');
