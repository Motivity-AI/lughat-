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
  "try{speechSynthesis.cancel();pickVoice()}catch(error)",
  "createRecognition(SR,ACTIVE_LANGUAGE)"
]) {
  assert.ok(inline.includes(token), 'missing multilingual runtime invariant: ' + token);
}

assert.ok(inline.includes("createRecognition(SR,ACTIVE_LANGUAGE)"), 'microphone recognition must follow the active learning language');
assert.ok(!inline.includes("createRecognition(SR,'en')"), 'microphone recognition must not be hard-coded to English');
assert.ok(!inline.includes("r.lang='en-US'"), 'microphone fallback must not be hard-coded to English');
assert.ok(inline.includes("[ACTIVE_LANGUAGE]||'en-US'"), 'microphone fallback must resolve the active language locale');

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
const italianA2Source = fs.readFileSync(new URL('../it-a2.js', import.meta.url), 'utf8');
new vm.Script(italianA2Source, { filename: 'it-a2.js' });
const italianA2Window = {};
vm.runInNewContext(italianA2Source, { window: italianA2Window }, { timeout: 5000 });
const italianA2Lessons = italianA2Window.LESSONS_A2;
assert.ok(Array.isArray(italianA2Lessons), 'Italian A2 lesson payload must load');
assert.equal(italianA2Lessons.length, 100, 'Italian A2 must contain exactly one hundred lessons');
assert.equal(italianA2Lessons[0].id, 'it-a2-001');
assert.equal(italianA2Lessons[99].id, 'it-a2-100');
const italianB1Source = fs.readFileSync(new URL('../it-b1.js', import.meta.url), 'utf8');
new vm.Script(italianB1Source, { filename: 'it-b1.js' });
const italianB1Window = {};
vm.runInNewContext(italianB1Source, { window: italianB1Window }, { timeout: 5000 });
const italianB1Lessons = italianB1Window.LESSONS_B1;
assert.ok(Array.isArray(italianB1Lessons), 'Italian B1 lesson payload must load');
assert.equal(italianB1Lessons.length, 100, 'Italian B1 must contain exactly one hundred lessons');
assert.equal(italianB1Lessons[0].id, 'it-b1-001');
assert.equal(italianB1Lessons[99].id, 'it-b1-100');
const italianB2Source = fs.readFileSync(new URL('../it-b2.js', import.meta.url), 'utf8');
new vm.Script(italianB2Source, { filename: 'it-b2.js' });
const italianB2Window = {};
vm.runInNewContext(italianB2Source, { window: italianB2Window }, { timeout: 5000 });
const italianB2Lessons = italianB2Window.LESSONS_B2;
assert.ok(Array.isArray(italianB2Lessons), 'Italian B2 lesson payload must load');
assert.equal(italianB2Lessons.length, 100, 'Italian B2 must contain exactly one hundred lessons');
assert.equal(italianB2Lessons[0].id, 'it-b2-001');
assert.equal(italianB2Lessons[99].id, 'it-b2-100');
const italianC1Source = fs.readFileSync(new URL('../it-c1.js', import.meta.url), 'utf8');
new vm.Script(italianC1Source, { filename: 'it-c1.js' });
const italianC1Window = {};
vm.runInNewContext(italianC1Source, { window: italianC1Window }, { timeout: 5000 });
const italianC1Lessons = italianC1Window.LESSONS_C1;
assert.ok(Array.isArray(italianC1Lessons), 'Italian C1 lesson payload must load');
assert.equal(italianC1Lessons.length, 100, 'Italian C1 must contain exactly one hundred lessons');
assert.equal(italianC1Lessons[0].id, 'it-c1-001');
assert.equal(italianC1Lessons[99].id, 'it-c1-100');

// The public catalogue now exposes Italian only after the full A1–C1
// curriculum and runtime acceptance suite have passed.
const catalogue = JSON.parse(fs.readFileSync(new URL('../languages.json', import.meta.url), 'utf8'));
const registrySource = fs.readFileSync(new URL('../course-registry.js', import.meta.url), 'utf8');
const registryWindow = {};
vm.runInNewContext(registrySource, { window: registryWindow }, { timeout: 3000 });
const courseRegistry = registryWindow.LUGHAT_COURSE_REGISTRY;
const publishedItalian = courseRegistry.language(catalogue, 'it');
assert.equal(publishedItalian.status, 'available');
assert.deepEqual(publishedItalian.levels, ['A1', 'A2', 'B1', 'B2', 'C1']);
for (const level of publishedItalian.levels) {
  assert.equal(courseRegistry.resolve(catalogue, 'it', level), 'it-' + level.toLowerCase() + '.js');
}
assert.ok(courseRegistry.available(catalogue).some(item => item.code === 'it'));
const stagedCatalogue = JSON.parse(JSON.stringify(catalogue));
const stagedItalian = stagedCatalogue.languages.find(item => item.code === 'it');
stagedItalian.status = 'available';
stagedItalian.levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
stagedItalian.courseFiles = { A1: 'it-a1.js', A2: 'it-a2.js', B1: 'it-b1.js', B2: 'it-b2.js', C1: 'it-c1.js' };
assert.equal(courseRegistry.resolve(stagedCatalogue, 'it', 'A1'), 'it-a1.js');
assert.equal(courseRegistry.resolve(stagedCatalogue, 'it', 'A2'), 'it-a2.js');
assert.equal(courseRegistry.resolve(stagedCatalogue, 'it', 'B1'), 'it-b1.js');
assert.equal(courseRegistry.resolve(stagedCatalogue, 'it', 'B2'), 'it-b2.js');
assert.equal(courseRegistry.resolve(stagedCatalogue, 'it', 'C1'), 'it-c1.js');

const italianLanguage = {
  code: 'it', name: 'Italian', nativeName: 'Italiano',
  direction: 'ltr', sentencePairOrder: 'target-support', status: 'available', levels: ['A1', 'A2', 'B1', 'B2', 'C1']
};
const italianRegistry = {
  language: (_catalogue, code) => code === 'it' ? italianLanguage : null,
  loadCourse: async (code, level) => {
    assert.equal(code, 'it');
    if (level === 'A1') return italianLessons;
    if (level === 'A2') return italianA2Lessons;
    if (level === 'B1') return italianB1Lessons;
    if (level === 'B2') return italianB2Lessons;
    if (level === 'C1') return italianC1Lessons;
    throw new Error('Unexpected Italian level: ' + level);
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
assert.deepEqual(preparedItalian.levels, ['A1', 'A2', 'B1', 'B2', 'C1']);
assert.equal(preparedItalian.courses.A1.length, 100);
assert.equal(preparedItalian.courses.A1[0].id, 'it-a1-001');
assert.equal(preparedItalian.courses.A1[99].id, 'it-a1-100');
assert.equal(preparedItalian.courses.A2.length, 100);
assert.equal(preparedItalian.courses.A2[0].id, 'it-a2-001');
assert.equal(preparedItalian.courses.A2[99].id, 'it-a2-100');
assert.equal(preparedItalian.courses.B1.length, 100);
assert.equal(preparedItalian.courses.B1[0].id, 'it-b1-001');
assert.equal(preparedItalian.courses.B1[99].id, 'it-b1-100');
assert.equal(preparedItalian.courses.B2.length, 100);
assert.equal(preparedItalian.courses.B2[0].id, 'it-b2-001');
assert.equal(preparedItalian.courses.B2[99].id, 'it-b2-100');
assert.equal(preparedItalian.courses.C1.length, 100);
assert.equal(preparedItalian.courses.C1[0].id, 'it-c1-001');
assert.equal(preparedItalian.courses.C1[99].id, 'it-c1-100');

assert.equal(preparedItalian.speech, 'it-IT');
assert.equal(preparedItalian.progress, null);

// Exercise the real locale and language-scoped learner store, including resume.
const localeSource = fs.readFileSync(new URL('../locale-core.js', import.meta.url), 'utf8');
const localeWindow = {};
vm.runInNewContext(localeSource, { window: localeWindow }, { timeout: 3000 });
const localeCore = localeWindow.LUGHAT_LOCALE_CORE;
assert.equal(localeCore.get('it').speech, 'it-IT');
assert.equal(localeCore.get('it').direction, 'ltr');
assert.equal(localeCore.getVoices({ getVoices: () => [{ lang: 'it-IT' }, { lang: 'en-US' }] }, 'it').length, 1);
const learnerStoreSource = fs.readFileSync(new URL('../learner-store.js', import.meta.url), 'utf8');
const learnerStoreWindow = {};
vm.runInNewContext(learnerStoreSource, { window: learnerStoreWindow }, { timeout: 3000 });
const learnerStore = learnerStoreWindow.LUGHAT_LEARNER_STORE;
const storedValues = new Map();
const memoryStorage = {
  getItem: key => storedValues.has(key) ? storedValues.get(key) : null,
  setItem: (key, value) => storedValues.set(key, value)
};
const isolatedStore = {
  read: code => learnerStore.read(code, memoryStorage),
  write: (code, state) => learnerStore.write(code, state, memoryStorage)
};
isolatedStore.write('it', { xp: 321, activeLv: 'C1', completed: ['it-c1-100'] });
assert.equal(isolatedStore.read('it').xp, 321);
assert.equal(isolatedStore.read('it').activeLv, 'C1');
assert.equal(isolatedStore.read('en'), null);
isolatedStore.write('en', { xp: 9, activeLv: 'A1' });
assert.equal(isolatedStore.read('en').xp, 9);
assert.equal(isolatedStore.read('it').xp, 321);
const resumedSessionAdapter = sessionWindow.LUGHAT_COURSE_SESSION.create({
  registry: italianRegistry,
  store: isolatedStore,
  locale: localeCore
});
const resumedItalian = await resumedSessionAdapter.prepare('it', { languages: [italianLanguage] });
assert.equal(resumedItalian.progress.xp, 321);
assert.equal(resumedItalian.progress.activeLv, 'C1');

// Verify the transactional runtime commits the fully prepared five-level session.
const runtimeSource = fs.readFileSync(new URL('../language-runtime.js', import.meta.url), 'utf8');
const runtimeWindow = {};
vm.runInNewContext(runtimeSource, { window: runtimeWindow }, { timeout: 3000 });
let appliedItalian = null;
const runtime = runtimeWindow.LUGHAT_LANGUAGE_RUNTIME.create({
  session: resumedSessionAdapter,
  catalogue: async () => ({ languages: [italianLanguage] }),
  apply: prepared => { appliedItalian = prepared; }
});
const activation = await runtime.switchTo('it');
assert.equal(activation.status, 'active');
assert.equal(runtime.current().code, 'it');
assert.equal(appliedItalian.levels.length, 5);
assert.equal(appliedItalian.courses.C1[99].id, 'it-c1-100');

// Verify the actual placement engine can sample both accepted Italian levels.
const placementSource = fs.readFileSync(new URL('../placement-engine.js', import.meta.url), 'utf8');
const placementWindow = {};
vm.runInNewContext(placementSource, { window: placementWindow }, { timeout: 3000 });
const italianPlacement = placementWindow.LUGHAT_PLACEMENT_ENGINE.create({
  A1: preparedItalian.courses.A1,
  A2: preparedItalian.courses.A2,
  B1: preparedItalian.courses.B1,
  B2: preparedItalian.courses.B2,
  C1: preparedItalian.courses.C1
}, { perLevel: 10, seed: 20261221 });
assert.equal(italianPlacement.length, 50);
assert.equal(italianPlacement.filter(item => item.level === 'A1').length, 10);
assert.equal(italianPlacement.filter(item => item.level === 'A2').length, 10);
assert.equal(italianPlacement.filter(item => item.level === 'B1').length, 10);
assert.equal(italianPlacement.filter(item => item.level === 'B2').length, 10);
assert.equal(italianPlacement.filter(item => item.level === 'C1').length, 10);
assert.ok(italianPlacement.every(item => /^it-(a1|a2|b1|b2|c1)-/.test(item.lessonId)));
const placementAnswers = italianPlacement.map(item => item.answer);
const placementResult = placementWindow.LUGHAT_PLACEMENT_ENGINE.grade(italianPlacement, placementAnswers);
assert.equal(placementResult.recommendation, 'C1');
assert.equal(placementResult.passedLevels, 5);

// Regression: five mistakes spread across the 50-question assessment must
// not collapse a strong learner to A2. Each CEFR band still reaches 90%.
const fiveMistakes = italianPlacement.map((item, index) =>
  index % 10 === 0 ? '__intentionally_wrong__' : item.answer
);
const fiveMistakesResult = placementWindow.LUGHAT_PLACEMENT_ENGINE.grade(italianPlacement, fiveMistakes);
assert.equal(fiveMistakesResult.correct, 45);
assert.equal(fiveMistakesResult.total, 50);
assert.equal(fiveMistakesResult.percentage, 90);
assert.equal(fiveMistakesResult.recommendation, 'C1');
assert.equal(fiveMistakesResult.passedLevels, 5);
assert.ok(fiveMistakesResult.levelAssessment.every(item => item.percentage === 90 && item.passed));



// Exercise the real course registry and its serialized dynamic script loader.
const dynamicWindow = {};
const dynamicDocument = {
  createElement: () => ({}),
  head: {
    appendChild(script) {
      const filename = String(script.src).replace(/^\.\//, '');
      const lessonSource = fs.readFileSync(new URL('../' + filename, import.meta.url), 'utf8');
      vm.runInNewContext(lessonSource, { window: dynamicWindow }, { timeout: 5000 });
      script.onload();
    }
  }
};
dynamicWindow.document = dynamicDocument;
const dynamicRegistryWindow = dynamicWindow;
vm.runInNewContext(registrySource, { window: dynamicRegistryWindow }, { timeout: 3000 });
const dynamicRegistry = dynamicRegistryWindow.LUGHAT_COURSE_REGISTRY;
const dynamicCatalogue = JSON.parse(JSON.stringify(catalogue));
const dynamicItalian = dynamicCatalogue.languages.find(item => item.code === 'it');
dynamicItalian.status = 'available';
dynamicItalian.levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
dynamicItalian.courseFiles = {
  A1: 'it-a1.js', A2: 'it-a2.js', B1: 'it-b1.js', B2: 'it-b2.js', C1: 'it-c1.js'
};
await dynamicRegistry.loadCatalogue({
  fetch: async () => ({ ok: true, json: async () => dynamicCatalogue })
});
const dynamicSessionAdapter = sessionWindow.LUGHAT_COURSE_SESSION.create({
  registry: dynamicRegistry,
  store: isolatedStore,
  locale: localeCore
});
const dynamicPreparedItalian = await dynamicSessionAdapter.prepare('it', dynamicCatalogue);
assert.deepEqual(dynamicPreparedItalian.levels, ['A1', 'A2', 'B1', 'B2', 'C1']);
for (const level of dynamicPreparedItalian.levels) {
  assert.equal(dynamicPreparedItalian.courses[level].length, 100, 'Dynamic loader must load all 100 Italian ' + level + ' lessons');
  assert.equal(dynamicPreparedItalian.courses[level][0].id, 'it-' + level.toLowerCase() + '-001');
  assert.equal(dynamicPreparedItalian.courses[level][99].id, 'it-' + level.toLowerCase() + '-100');
}
assert.equal(dynamicPreparedItalian.courses.C1[99].id, 'it-c1-100');

// Regression: switching from a populated language global must not let a legacy
// LESSONS_* || [] bundle append its lessons to the previous course.
const previousEnglishA1 = [{ id: 'en-a1-sentinel' }];
dynamicWindow.LESSONS_A1 = previousEnglishA1;
const dynamicSwahiliA1 = await dynamicRegistry.loadCourse('sw', 'A1');
assert.equal(dynamicSwahiliA1.length, 100, 'Swahili A1 must load into a clean lesson array');
assert.equal(dynamicSwahiliA1[0].id, 'sw-a1-001');
assert.equal(dynamicSwahiliA1[99].id, 'sw-a1-100');
assert.strictEqual(dynamicWindow.LESSONS_A1, previousEnglishA1, 'Swahili loading must restore the previous active array');

// Simulate Swahili as the active language, then switch to German. This catches
// the reverse transition that a Swahili-only initializer cannot fix.
dynamicWindow.LESSONS_A1 = dynamicSwahiliA1;
const dynamicGermanA1 = await dynamicRegistry.loadCourse('de', 'A1');
assert.equal(dynamicGermanA1.length, 100, 'German A1 must not inherit Swahili lessons');
assert.equal(dynamicGermanA1[0].id, 'de-a1-01');
assert.equal(dynamicGermanA1[99].id, 'de-a1-100');
assert.strictEqual(dynamicWindow.LESSONS_A1, dynamicSwahiliA1, 'German loading must restore the previously active Swahili array');


/* French A1–C1 release acceptance: all five 100-lesson courses must pass
   the same preparation, persistence, speech-locale and placement contracts. */
const frenchFiles = { A1: 'fr-a1.js', A2: 'fr-a2.js', B1: 'fr-b1.js', B2: 'fr-b2.js', C1: 'fr-c1.js' };
const frenchCourses = {};
for (const level of ['A1', 'A2', 'B1', 'B2', 'C1']) {
  const source = fs.readFileSync(new URL('../' + frenchFiles[level], import.meta.url), 'utf8');
  new vm.Script(source, { filename: frenchFiles[level] });
  const courseWindow = {};
  vm.runInNewContext(source, { window: courseWindow }, { timeout: 5000 });
  const lessons = courseWindow['LESSONS_' + level];
  assert.ok(Array.isArray(lessons), 'French ' + level + ' payload must load');
  assert.equal(lessons.length, 100, 'French ' + level + ' must contain exactly one hundred lessons');
  assert.equal(lessons[0].id, 'fr-' + level.toLowerCase() + '-001');
  assert.equal(lessons[99].id, 'fr-' + level.toLowerCase() + '-100');
  frenchCourses[level] = lessons;
}
const publishedFrench = courseRegistry.language(catalogue, 'fr');
assert.equal(publishedFrench.status, 'available');
assert.deepEqual(publishedFrench.levels, ['A1', 'A2', 'B1', 'B2', 'C1']);
for (const level of publishedFrench.levels) {
  assert.equal(courseRegistry.resolve(catalogue, 'fr', level), 'fr-' + level.toLowerCase() + '.js');
}
assert.ok(courseRegistry.available(catalogue).some(item => item.code === 'fr'));
assert.equal(localeCore.get('fr').speech, 'fr-FR');
assert.equal(localeCore.get('fr').direction, 'ltr');
assert.equal(localeCore.getVoices({ getVoices: () => [{ lang: 'fr-FR' }, { lang: 'en-US' }] }, 'fr').length, 1);

const frenchLanguage = {
  code: 'fr', name: 'French', nativeName: 'Français', direction: 'ltr',
  sentencePairOrder: 'target-support', status: 'available', levels: ['A1', 'A2', 'B1', 'B2', 'C1']
};
const frenchRegistry = {
  language: (_catalogue, code) => code === 'fr' ? frenchLanguage : null,
  loadCourse: async (code, level) => {
    assert.equal(code, 'fr');
    if (!frenchCourses[level]) throw new Error('Unexpected French level: ' + level);
    return frenchCourses[level];
  }
};
const frenchSessionAdapter = sessionWindow.LUGHAT_COURSE_SESSION.create({
  registry: frenchRegistry, store: isolatedStore, locale: localeCore
});
const preparedFrench = await frenchSessionAdapter.prepare('fr', { languages: [frenchLanguage] });
assert.equal(preparedFrench.code, 'fr');
assert.deepEqual(preparedFrench.levels, ['A1', 'A2', 'B1', 'B2', 'C1']);
for (const level of preparedFrench.levels) {
  assert.equal(preparedFrench.courses[level].length, 100);
  assert.equal(preparedFrench.courses[level][0].id, 'fr-' + level.toLowerCase() + '-001');
  assert.equal(preparedFrench.courses[level][99].id, 'fr-' + level.toLowerCase() + '-100');
}
assert.equal(preparedFrench.speech, 'fr-FR');
assert.equal(preparedFrench.progress, null);
isolatedStore.write('fr', { xp: 480, activeLv: 'C1', completed: ['fr-c1-100'] });
assert.equal(isolatedStore.read('fr').xp, 480);
assert.equal(isolatedStore.read('it').xp, 321);
const resumedFrench = await frenchSessionAdapter.prepare('fr', { languages: [frenchLanguage] });
assert.equal(resumedFrench.progress.activeLv, 'C1');

let appliedFrench = null;
const frenchRuntime = runtimeWindow.LUGHAT_LANGUAGE_RUNTIME.create({
  session: frenchSessionAdapter,
  catalogue: async () => ({ languages: [frenchLanguage] }),
  apply: prepared => { appliedFrench = prepared; }
});
const frenchActivation = await frenchRuntime.switchTo('fr');
assert.equal(frenchActivation.status, 'active');
assert.equal(frenchRuntime.current().code, 'fr');
assert.equal(appliedFrench.courses.C1[99].id, 'fr-c1-100');

// French placement uses the same five-band evidence model as Italian.
const frenchPlacement = placementWindow.LUGHAT_PLACEMENT_ENGINE.create({
  A1: preparedFrench.courses.A1,
  A2: preparedFrench.courses.A2,
  B1: preparedFrench.courses.B1,
  B2: preparedFrench.courses.B2,
  C1: preparedFrench.courses.C1
}, { perLevel: 10, seed: 20261224 });
assert.equal(frenchPlacement.length, 50);
assert.ok(frenchPlacement.every(item => /^fr-(a1|a2|b1|b2|c1)-/.test(item.lessonId)));
assert.equal(placementWindow.LUGHAT_PLACEMENT_ENGINE.grade(
  frenchPlacement, frenchPlacement.map(item => item.answer)
).recommendation, 'C1');
const frenchFiveMistakes = frenchPlacement.map((item, index) =>
  index % 10 === 0 ? '__intentionally_wrong__' : item.answer
);
const frenchFiveMistakesResult = placementWindow.LUGHAT_PLACEMENT_ENGINE.grade(frenchPlacement, frenchFiveMistakes);
assert.equal(frenchFiveMistakesResult.correct, 45);
assert.equal(frenchFiveMistakesResult.recommendation, 'C1');

// Exercise real script injection for all five French courses from the catalogue.
const dynamicPreparedFrench = await dynamicSessionAdapter.prepare('fr', dynamicCatalogue);
assert.deepEqual(dynamicPreparedFrench.levels, ['A1', 'A2', 'B1', 'B2', 'C1']);
for (const level of dynamicPreparedFrench.levels) {
  assert.equal(dynamicPreparedFrench.courses[level].length, 100);
  assert.equal(dynamicPreparedFrench.courses[level][0].id, 'fr-' + level.toLowerCase() + '-001');
  assert.equal(dynamicPreparedFrench.courses[level][99].id, 'fr-' + level.toLowerCase() + '-100');
}
assert.equal(dynamicPreparedFrench.speech, 'fr-FR');


/* German A1–C1 release acceptance: verify all five source files through the
   course-session, isolated progress, speech-locale and placement contracts. */
const germanFiles = { A1: 'de-a1.js', A2: 'de-a2.js', B1: 'de-b1.js', B2: 'de-b2.js', C1: 'de-c1.js' };
const germanCourses = {};
for (const level of ['A1', 'A2', 'B1', 'B2', 'C1']) {
  const file = germanFiles[level];
  const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  new vm.Script(source, { filename: file });
  const courseWindow = {};
  vm.runInNewContext(source, { window: courseWindow }, { timeout: 5000 });
  const lessons = courseWindow['LESSONS_' + level];
  assert.ok(Array.isArray(lessons), 'German ' + level + ' payload must load');
  assert.equal(lessons.length, 100, 'German ' + level + ' must contain exactly one hundred lessons');
  assert.ok(lessons[0].id.startsWith('de-' + level.toLowerCase() + '-'));
  assert.ok(lessons[99].id.endsWith('100'));
  germanCourses[level] = lessons;
}
const publishedGerman = courseRegistry.language(catalogue, 'de');
assert.equal(publishedGerman.status, 'available');
assert.deepEqual(publishedGerman.levels, ['A1', 'A2', 'B1', 'B2', 'C1']);
for (const level of publishedGerman.levels) {
  assert.equal(courseRegistry.resolve(catalogue, 'de', level), 'de-' + level.toLowerCase() + '.js');
}
assert.equal(localeCore.get('de').speech, 'de-DE');
assert.equal(localeCore.get('de').direction, 'ltr');
assert.equal(localeCore.getVoices({ getVoices: () => [{ lang: 'de-DE' }, { lang: 'en-US' }] }, 'de').length, 1);

const germanLanguage = {
  code: 'de', name: 'German', nativeName: 'Deutsch', direction: 'ltr',
  sentencePairOrder: 'support-target', status: 'available', levels: ['A1', 'A2', 'B1', 'B2', 'C1']
};
const germanRegistry = {
  language: (_catalogue, code) => code === 'de' ? germanLanguage : null,
  loadCourse: async (code, level) => {
    assert.equal(code, 'de');
    if (!germanCourses[level]) throw new Error('Unexpected German level: ' + level);
    return germanCourses[level];
  }
};
const germanSessionAdapter = sessionWindow.LUGHAT_COURSE_SESSION.create({
  registry: germanRegistry, store: isolatedStore, locale: localeCore
});
const preparedGerman = await germanSessionAdapter.prepare('de', { languages: [germanLanguage] });
assert.equal(preparedGerman.code, 'de');
assert.deepEqual(preparedGerman.levels, ['A1', 'A2', 'B1', 'B2', 'C1']);
assert.equal(preparedGerman.speech, 'de-DE');
for (const level of preparedGerman.levels) assert.equal(preparedGerman.courses[level].length, 100);
isolatedStore.write('de', { xp: 275, activeLv: 'B2', completed: ['de-b2-100'] });
assert.equal(isolatedStore.read('de').xp, 275);
assert.equal(isolatedStore.read('it').xp, 321);
const resumedGerman = await germanSessionAdapter.prepare('de', { languages: [germanLanguage] });
assert.equal(resumedGerman.progress.activeLv, 'B2');

let appliedGerman = null;
const germanRuntime = runtimeWindow.LUGHAT_LANGUAGE_RUNTIME.create({
  session: germanSessionAdapter,
  catalogue: async () => ({ languages: [germanLanguage] }),
  apply: prepared => { appliedGerman = prepared; }
});
const germanActivation = await germanRuntime.switchTo('de');
assert.equal(germanActivation.status, 'active');
assert.equal(germanRuntime.current().code, 'de');
assert.equal(appliedGerman.courses.C1[99].id, 'de-c1-100');

const germanPlacement = placementWindow.LUGHAT_PLACEMENT_ENGINE.create({
  A1: preparedGerman.courses.A1,
  A2: preparedGerman.courses.A2,
  B1: preparedGerman.courses.B1,
  B2: preparedGerman.courses.B2,
  C1: preparedGerman.courses.C1
}, { perLevel: 10, seed: 20261225 });
assert.equal(germanPlacement.length, 50);
assert.ok(germanPlacement.every(item => /^de-(a1|a2|b1|b2|c1)-/.test(item.lessonId)));
assert.equal(placementWindow.LUGHAT_PLACEMENT_ENGINE.grade(
  germanPlacement, germanPlacement.map(item => item.answer)
).recommendation, 'C1');
const germanFiveMistakes = germanPlacement.map((item, index) =>
  index % 10 === 0 ? '__intentionally_wrong__' : item.answer
);
assert.equal(placementWindow.LUGHAT_PLACEMENT_ENGINE.grade(
  germanPlacement, germanFiveMistakes
).correct, 45);


/* Russian A1–C1 release acceptance: verify all five merged course files,
   isolated learner progress, speech locale, runtime activation and placement. */
const russianFiles = { A1: 'ru-a1.js', A2: 'ru-a2.js', B1: 'ru-b1.js', B2: 'ru-b2.js', C1: 'ru-c1.js' };
const russianCourses = {};
for (const level of ['A1', 'A2', 'B1', 'B2', 'C1']) {
  const file = russianFiles[level];
  const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  new vm.Script(source, { filename: file });
  const courseWindow = {};
  vm.runInNewContext(source, { window: courseWindow }, { timeout: 5000 });
  const lessons = courseWindow['LESSONS_' + level];
  assert.ok(Array.isArray(lessons), 'Russian ' + level + ' payload must load');
  assert.equal(lessons.length, 100, 'Russian ' + level + ' must contain exactly one hundred lessons');
  assert.equal(lessons[0].id, 'ru-' + level.toLowerCase() + '-001');
  assert.equal(lessons[99].id, 'ru-' + level.toLowerCase() + '-100');
  russianCourses[level] = lessons;
}
const publishedRussian = courseRegistry.language(catalogue, 'ru');
assert.equal(publishedRussian.status, 'available');
assert.deepEqual(publishedRussian.levels, ['A1', 'A2', 'B1', 'B2', 'C1']);
for (const level of publishedRussian.levels) {
  assert.equal(courseRegistry.resolve(catalogue, 'ru', level), 'ru-' + level.toLowerCase() + '.js');
}
assert.equal(localeCore.get('ru').speech, 'ru-RU');
assert.equal(localeCore.get('ru').direction, 'ltr');
assert.equal(localeCore.getVoices({ getVoices: () => [{ lang: 'ru-RU' }, { lang: 'en-US' }] }, 'ru').length, 1);

const russianLanguage = {
  code: 'ru', name: 'Russian', nativeName: 'Русский', direction: 'ltr',
  sentencePairOrder: 'support-target', status: 'available', levels: ['A1', 'A2', 'B1', 'B2', 'C1']
};
const russianRegistry = {
  language: (_catalogue, code) => code === 'ru' ? russianLanguage : null,
  loadCourse: async (code, level) => {
    assert.equal(code, 'ru');
    if (!russianCourses[level]) throw new Error('Unexpected Russian level: ' + level);
    return russianCourses[level];
  }
};
const russianSessionAdapter = sessionWindow.LUGHAT_COURSE_SESSION.create({
  registry: russianRegistry, store: isolatedStore, locale: localeCore
});
const preparedRussian = await russianSessionAdapter.prepare('ru', { languages: [russianLanguage] });
assert.equal(preparedRussian.code, 'ru');
assert.deepEqual(preparedRussian.levels, ['A1', 'A2', 'B1', 'B2', 'C1']);
assert.equal(preparedRussian.speech, 'ru-RU');
for (const level of preparedRussian.levels) assert.equal(preparedRussian.courses[level].length, 100);
isolatedStore.write('ru', { xp: 310, activeLv: 'B2', completed: ['ru-b2-100'] });
assert.equal(isolatedStore.read('ru').xp, 310);
assert.equal(isolatedStore.read('it').xp, 321);
const resumedRussian = await russianSessionAdapter.prepare('ru', { languages: [russianLanguage] });
assert.equal(resumedRussian.progress.activeLv, 'B2');

let appliedRussian = null;
const russianRuntime = runtimeWindow.LUGHAT_LANGUAGE_RUNTIME.create({
  session: russianSessionAdapter,
  catalogue: async () => ({ languages: [russianLanguage] }),
  apply: prepared => { appliedRussian = prepared; }
});
const russianActivation = await russianRuntime.switchTo('ru');
assert.equal(russianActivation.status, 'active');
assert.equal(russianRuntime.current().code, 'ru');
assert.equal(appliedRussian.courses.C1[99].id, 'ru-c1-100');

const russianPlacement = placementWindow.LUGHAT_PLACEMENT_ENGINE.create({
  A1: preparedRussian.courses.A1,
  A2: preparedRussian.courses.A2,
  B1: preparedRussian.courses.B1,
  B2: preparedRussian.courses.B2,
  C1: preparedRussian.courses.C1
}, { perLevel: 10, seed: 20261227 });
assert.equal(russianPlacement.length, 50);
assert.ok(russianPlacement.every(item => /^ru-(a1|a2|b1|b2|c1)-/.test(item.lessonId)));
assert.equal(placementWindow.LUGHAT_PLACEMENT_ENGINE.grade(
  russianPlacement, russianPlacement.map(item => item.answer)
).recommendation, 'C1');
const russianFiveMistakes = russianPlacement.map((item, index) =>
  index % 10 === 0 ? '__intentionally_wrong__' : item.answer
);
assert.equal(placementWindow.LUGHAT_PLACEMENT_ENGINE.grade(
  russianPlacement, russianFiveMistakes
).correct, 45);

console.log('Multilingual runtime integration passed: Italian, French, German and Russian A1–C1 course loading, isolated progress, transactional activation, speech locales and calibrated 50-question placement.');
