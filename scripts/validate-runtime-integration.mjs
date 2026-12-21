import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].at(-1)?.[1];
assert.ok(inline, 'application inline script must exist');
new vm.Script(inline, { filename: 'index.html:inline-script' });

for (const token of [
  "let ACTIVE_LANGUAGE='en'",
  'let LANGUAGE_RUNTIME=null',
  'LUGHAT_LANGUAGE_RUNTIME.create',
  'LUGHAT_COURSE_SESSION.create()',
  'window.LUGHAT_LEARNER_STORE?.write(ACTIVE_LANGUAGE,S)',
  "if(CLOUD&&ACTIVE_LANGUAGE==='en')",
  "if(ACTIVE_LANGUAGE!=='en')return;",
  "result.status==='superseded'",
  'installCourseSession(prepared)',
  "item.code===ACTIVE_LANGUAGE",
  'const nextWords=nextAll.flatMap',
  'const nextIpa=(()=>',
  'rootElement.lang=session.code',
  'seen=nextSeen;ALL=nextAll;WORDS=nextWords;IPA_MAP=nextIpa;ACTIVE_LANGUAGE=session.code',
  "try{speechSynthesis.cancel();pickVoice()}catch(error)"
]) {
  assert.ok(inline.includes(token), 'missing multilingual runtime invariant: ' + token);
}

const saveStart = inline.indexOf('const save=()=>');
const saveEnd = inline.indexOf('\n};', saveStart);
const saveBlock = inline.slice(saveStart, saveEnd);
assert.ok(saveBlock.includes("ACTIVE_LANGUAGE==='en'"), 'legacy localStorage key must remain English-only');
assert.ok(saveBlock.includes("write(ACTIVE_LANGUAGE,S)"), 'progress must be stored by language');


// Italian A1 acceptance: validate the real 100-lesson payload through the
// same course-session contract used before a language can be activated.
const italianSource = fs.readFileSync(new URL('../it-a1.js', import.meta.url), 'utf8');
new vm.Script(italianSource, { filename: 'it-a1.js' });
const italianWindow = {};
vm.runInNewContext(italianSource, { window: italianWindow }, { timeout: 5000 });
const italianLessons = italianWindow.LESSONS_A1;
assert.ok(Array.isArray(italianLessons), 'Italian A1 lesson payload must load');
const italianLanguage = {
  code: 'it', name: 'Italian', nativeName: 'Italiano',
  direction: 'ltr', status: 'available', levels: ['A1']
};
const italianRegistry = {
  language: (_catalogue, code) => code === 'it' ? italianLanguage : null,
  loadCourse: async (code, level) => {
    assert.equal(code, 'it');
    assert.equal(level, 'A1');
    return italianLessons;
  }
};
const italianSessionSource = fs.readFileSync(new URL('../course-session.js', import.meta.url), 'utf8');
const sessionWindow = {};
vm.runInNewContext(italianSessionSource, { window: sessionWindow }, { timeout: 3000 });
const italianSessionAdapter = sessionWindow.LUGHAT_COURSE_SESSION.create({
  registry: italianRegistry,
  store: { read: () => null, write: (_code, state) => state },
  locale: { get: () => ({ speech: 'it-IT' }) }
});
const preparedItalian = await italianSessionAdapter.prepare('it', { languages: [italianLanguage] });
assert.equal(preparedItalian.code, 'it');
assert.deepEqual(preparedItalian.levels, ['A1']);
assert.equal(preparedItalian.courses.A1.length, 100);
assert.equal(preparedItalian.courses.A1[0].id, 'it-a1-001');
assert.equal(preparedItalian.courses.A1[99].id, 'it-a1-100');
assert.equal(preparedItalian.speech, 'it-IT');
assert.equal(preparedItalian.progress, null);

console.log('Multilingual runtime integration syntax and invariants passed.');
