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
// Exercise the same course contract used by the learner runtime, not only bundle counts.
const sessionSource = fs.readFileSync(new URL('../course-session.js', import.meta.url), 'utf8');
const sessionWindow = {};
vm.runInNewContext(sessionSource, { window: sessionWindow }, { timeout: 5000 });
const session = sessionWindow.LUGHAT_COURSE_SESSION.create({
  registry: {}, store: {}, locale: {}
});
session.validateCourse(a1.data, 'sw', 'A1');
session.validateCourse(a2.data, 'sw', 'A2');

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
console.log('PASS — Kiswahili A1/A2 bundles register 200 lessons, 1,600 vocabulary entries, 800 examples and 800 checks.');
console.log('PASS — Kiswahili remains planned and hidden; speech locale sw-KE is configured.');
