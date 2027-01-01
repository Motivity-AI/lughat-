#!/usr/bin/env node
/**
 * LUGHAT GLOBAL repository checks.
 * Run: node scripts/validate-courses.mjs
 */
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const levels = ["a1", "a2", "b1", "b2", "c1"];
const failures = [];
const report = [];
const ids = new Set();

function fail(message) { failures.push(message); }
function validPair(value) {
  return Array.isArray(value) && value.length >= 2 &&
    typeof value[0] === "string" && value[0].trim() &&
    typeof value[1] === "string" && value[1].trim();
}

for (const level of levels) {
  const file = path.join(root, level + ".js");
  if (!fs.existsSync(file)) { fail(`Missing course file: ${level}.js`); continue; }
  const source = fs.readFileSync(file, "utf8");
  try { new vm.Script(source, { filename: file }); }
  catch (error) { fail(`Syntax error in ${level}.js: ${error.message}`); continue; }

  const window = {};
  try { vm.runInNewContext(source, { window, console }, { timeout: 5000, filename: file }); }
  catch (error) { fail(`Execution error in ${level}.js: ${error.message}`); continue; }

  const key = "LESSONS_" + level.toUpperCase();
  const lessons = window[key];
  if (!Array.isArray(lessons)) { fail(`${level}.js does not expose window.${key}`); continue; }
  let malformed = 0;
  for (const [index, lesson] of lessons.entries()) {
    if (!lesson || typeof lesson.id !== "string" || !lesson.id.trim() ||
        typeof lesson.t !== "string" || !lesson.t.trim()) {
      malformed++; fail(`${key} lesson ${index + 1}: missing id/title`); continue;
    }
    if (ids.has(lesson.id)) fail(`Duplicate lesson ID: ${lesson.id}`);
    if (!lesson.id.startsWith(level + "-")) fail(`${key} lesson ${index + 1}: ID must start with ${level}-`);
    ids.add(lesson.id);
    for (const field of ["w", "s", "c"]) {
      if (lesson[field] !== undefined && !Array.isArray(lesson[field])) {
        malformed++; fail(`${lesson.id}: ${field} must be an array`);
      }
    }
    for (const pair of lesson.w || []) if (!validPair(pair)) {
      malformed++; fail(`${lesson.id}: malformed vocabulary pair`);
    }
    for (const pair of lesson.s || []) if (!validPair(pair)) {
      malformed++; fail(`${lesson.id}: malformed sentence pair`);
    }
    for (const q of lesson.c || []) {
      if (!Array.isArray(q) || q.length < 4 || typeof q[0] !== "string" || !q[0].trim() ||
          !Array.isArray(q[1]) || q[1].length < 2 || !q[1].includes(q[2]) ||
          typeof q[2] !== "string" || !q[2].trim() ||
          typeof q[3] !== "string" || !q[3].trim()) {
        malformed++; fail(`${lesson.id}: question needs a prompt, at least two options, a valid answer, and an explanation`);
      } else if (new Set(q[1].map(option => String(option).normalize("NFKC").trim().toLocaleLowerCase())).size !== q[1].length) {
        malformed++; fail(`${lesson.id}: question contains duplicate answer options`);
      }
    }
    if (!Array.isArray(lesson.w) || lesson.w.length < 5) {
      malformed++; fail(`${lesson.id}: expected at least five vocabulary items`);
    }
    if (!Array.isArray(lesson.s) || lesson.s.length < 3) {
      malformed++; fail(`${lesson.id}: expected at least three example sentences`);
    }
    if (!Array.isArray(lesson.c) || lesson.c.length < 4) {
      malformed++; fail(`${lesson.id}: expected at least four practice questions`);
    }
    const vocabulary = (lesson.w || []).map(pair => String(pair?.[0] || "").trim().toLocaleLowerCase());
    if (new Set(vocabulary).size !== vocabulary.length) {
      malformed++; fail(`${lesson.id}: duplicate vocabulary items within lesson`);
    }
  }
  if (lessons.length !== 100) fail(`${key}: expected exactly 100 lessons, found ${lessons.length}`);
  report.push({ level: level.toUpperCase(), lessons: lessons.length, malformed });
}

for (const file of ["manifest.webmanifest", "languages.json"]) {
  try { JSON.parse(fs.readFileSync(path.join(root, file), "utf8")); }
  catch (error) { fail(`Invalid JSON in ${file}: ${error.message}`); }
}

// Enforce the published course catalogue: no language is marked available without
// a complete, validated course, and planned languages must remain inaccessible.
try {
  const catalogue = JSON.parse(fs.readFileSync(path.join(root, "languages.json"), "utf8"));
  if (!Array.isArray(catalogue.languages)) fail("languages.json: languages must be an array");
  const codes = new Set();
  const levelFiles = new Map(levels.map(level => [level.toUpperCase(), level + ".js"]));
  for (const language of catalogue.languages || []) {
    if (!language || typeof language.code !== "string" || !/^[a-z]{2,3}$/.test(language.code)) {
      fail("languages.json: invalid language code");
      continue;
    }
    if (codes.has(language.code)) fail(`languages.json: duplicate language code ${language.code}`);
    codes.add(language.code);
    if (!language.name || !language.nativeName || !language.speechLocale) {
      fail(`${language.code}: missing language name or speech locale`);
    }
    if (!["ltr", "rtl"].includes(language.direction)) {
      fail(`${language.code}: direction must be ltr or rtl`);
    }
    if (!["available", "planned"].includes(language.status)) {
      fail(`${language.code}: unsupported status ${language.status}`);
    }
    if (language.status === "planned" && (language.levels || []).length) {
      fail(`${language.code}: planned language cannot expose course levels`);
    }
    if (language.status === "available") {
      if (!Array.isArray(language.levels) || !language.levels.length) {
        fail(`${language.code}: available language has no levels`);
      }
      const seenLevels = new Set();
      const mappings = language.courseFiles && typeof language.courseFiles === "object" ? language.courseFiles : {};
      if (Object.keys(mappings).length !== (language.levels || []).length) {
        fail(`${language.code}: course-file mappings must match the published levels`);
      }
      for (const level of language.levels || []) {
        const normalized = String(level).toUpperCase();
        if (!["A1", "A2", "B1", "B2", "C1", "C2"].includes(normalized) || seenLevels.has(normalized)) {
          fail(`${language.code}: invalid or duplicate published level ${level}`);
          continue;
        }
        seenLevels.add(normalized);
        const file = mappings[normalized];
        if (typeof file !== "string" || !/^[a-z0-9-]+\.js$/.test(file) || !fs.existsSync(path.join(root, file))) {
          fail(`${language.code}: available level ${normalized} has no safe, existing course file`);
          continue;
        }
        try {
          const courseSource = fs.readFileSync(path.join(root, file), "utf8");
          new vm.Script(courseSource, { filename: file });
          const courseWindow = {};
          vm.runInNewContext(courseSource, { window: courseWindow, console }, { timeout: 5000, filename: file });
          const payload = courseWindow["LESSONS_" + normalized];
          if (!Array.isArray(payload) || payload.length !== 100) {
            fail(`${language.code} ${normalized}: published course must contain exactly 100 lessons`);
          }
          if (language.code === "en" && file !== levelFiles.get(normalized)) {
            fail(`English ${normalized}: legacy course mapping changed unexpectedly`);
          }
        } catch (error) {
          fail(`${language.code} ${normalized}: course file validation failed: ${error.message}`);
        }
      }
    }
  }
  if (!codes.has(catalogue.baseLanguage)) fail("languages.json: baseLanguage is not registered");
} catch (error) {
  fail(`Could not validate language catalogue: ${error.message}`);
}

// Parse inline application scripts and enforce the learner backup contract.
const indexPath = path.join(root, "index.html");
if (!fs.existsSync(indexPath)) {
  fail("Missing index.html");
} else {
  const html = fs.readFileSync(indexPath, "utf8");
  const inlineScripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [index, match] of inlineScripts.entries()) {
    if (!match[1].trim()) continue;
    try { new vm.Script(match[1], { filename: `index.html inline script ${index + 1}` }); }
    catch (error) { fail(`Syntax error in index.html inline script ${index + 1}: ${error.message}`); }
  }
  for (const required of ["backupVersion:2", "LUGHAT_BACKUP_INTEGRITY.seal", "LUGHAT_BACKUP_INTEGRITY.verify(payload)", "app:'LUGHAT_GLOBAL'", "incoming.done.every", "lughat-global-backup-"]) {
    if (!html.includes(required)) fail(`Learner backup safety feature missing: ${required}`);
  }
}

// The locale runtime must stay syntax-valid and cover every registered language.
const localePath = path.join(root, "locale-core.js");
if (!fs.existsSync(localePath)) {
  fail("Missing locale-core.js");
} else {
  const localeSource = fs.readFileSync(localePath, "utf8");
  try {
    new vm.Script(localeSource, { filename: localePath });
    const window = {};
    vm.runInNewContext(localeSource, { window }, { timeout: 2000, filename: localePath });
    const core = window.LUGHAT_LOCALE_CORE;
    const supported = new Set(core?.supportedCodes || []);
    if (!core || core.get("es").speech !== "es-ES" || core.get("ar").direction !== "rtl") {
      fail("Locale runtime returned incorrect language metadata");
    }
    const accented = core.tokenize("¿Cómo estás? café déjà-vu Straße");
    if (!["cómo", "estás", "café", "déjà", "vu", "straße"].every(word => accented.includes(word))) {
      fail("Locale tokenizer does not preserve accented and non-English letters");
    }
    const voice = core.getVoices({ getVoices: () => [
      { lang: "en-US", name: "English" }, { lang: "es-ES", name: "Spanish" }
    ] }, "es");
    if (voice.length !== 1 || voice[0].name !== "Spanish") {
      fail("Locale voice selection does not filter by language");
    }
    class MockRecognition {}
    const recognition = core.createRecognition(MockRecognition, "it");
    if (!recognition || recognition.lang !== "it-IT" || recognition.interimResults !== false) {
      fail("Locale speech recognition setup is incorrect");
    }
    let catalogue = {};
    try { catalogue = JSON.parse(fs.readFileSync(path.join(root, "languages.json"), "utf8")); } catch (_) {}
    for (const language of catalogue.languages || []) {
      if (!supported.has(language.code)) fail(`Locale runtime is missing language code: ${language.code}`);
    }
  } catch (error) {
    fail(`Invalid locale-core.js: ${error.message}`);
  }
}

// Exercise the runtime course registry, including access control for planned languages.
const registryPath = path.join(root, "course-registry.js");
if (!fs.existsSync(registryPath)) {
  fail("Missing course-registry.js");
} else {
  try {
    const registrySource = fs.readFileSync(registryPath, "utf8");
    new vm.Script(registrySource, { filename: registryPath });
    const sandbox = { window: { LESSONS_A1: [{ id: 'en-a1-test' }], fetch: async () => ({
      ok: true, json: async () => JSON.parse(fs.readFileSync(path.join(root, "languages.json"), "utf8"))
    }) } };
    vm.runInNewContext(registrySource, sandbox, { timeout: 2000, filename: registryPath });
    const registry = sandbox.window.LUGHAT_COURSE_REGISTRY;
    const catalogue = await registry.loadCatalogue();
    if (registry.resolve(catalogue, "en", "A1") !== "a1.js" ||
        registry.resolve(catalogue, "en", "C1") !== "c1.js") {
      fail("Course registry does not resolve published English courses");
    }
    if (registry.resolve(catalogue, "tr", "A1") !== "tr-a1.js" ||
        registry.resolve(catalogue, "tr", "C1") !== "tr-c1.js") {
      fail("Course registry does not resolve the published Turkish A1–C1 curriculum");
    }
    if (registry.resolve(catalogue, "ar", "A1") !== null) {
      fail("Course registry exposed the planned Arabic language");
    }
    if (registry.resolve(catalogue, "ru", "A1") !== "ru-a1.js" ||
        registry.resolve(catalogue, "ru", "C1") !== "ru-c1.js") {
      fail("Course registry does not resolve the published Russian A1–C1 curriculum");
    }
    for (const level of ["A1", "A2", "B1", "B2", "C1"]) {
      if (registry.resolve(catalogue, "es", level) !== "es-" + level.toLowerCase() + ".js") {
        fail("Course registry does not resolve the published Spanish " + level + " course");
      }
    }
    const availableLanguages = registry.available(catalogue).map(item => item.code);
    if (availableLanguages.length !== 8 ||
        !availableLanguages.includes("en") || !availableLanguages.includes("it") ||
        !availableLanguages.includes("es") || !availableLanguages.includes("fr") ||
        !availableLanguages.includes("de") || !availableLanguages.includes("tr") ||
        !availableLanguages.includes("ru") || !availableLanguages.includes("sw")) {
      fail("Course registry available-language list must contain English, Italian, Spanish, French, German, Turkish, Russian and Kiswahili");
    }
    if (registry.resolve(catalogue, "sw", "A1") !== "sw-a1.js" ||
        registry.resolve(catalogue, "sw", "C1") !== "sw-c1.js") {
      fail("Course registry does not resolve the published Kiswahili A1–C1 curriculum");
    }
    if (registry.resolve(catalogue, "it", "A1") !== "it-a1.js" ||
        registry.resolve(catalogue, "it", "C1") !== "it-c1.js") {
      fail("Course registry does not resolve the published Italian A1–C1 curriculum");
    }
    if (registry.resolve(catalogue, "fr", "A1") !== "fr-a1.js" ||
        registry.resolve(catalogue, "fr", "C1") !== "fr-c1.js") {
      fail("Course registry does not resolve the published French A1–C1 curriculum");
    }
    for (const level of ["A1", "A2", "B1", "B2", "C1"]) {
      if (registry.resolve(catalogue, "de", level) !== "de-" + level.toLowerCase() + ".js") {
        fail("Course registry does not resolve the published German " + level + " course");
      }
    }
    const loadedEnglish = await registry.loadCourse("en", "A1");
    if (loadedEnglish !== sandbox.window.LESSONS_A1 || loadedEnglish[0].id !== "en-a1-test") {
      fail("Course registry did not reuse the existing English lesson payload");
    }
    if (registry.resolve(catalogue, "ru", "A1") !== "ru-a1.js" ||
        registry.resolve(catalogue, "ru", "C1") !== "ru-c1.js") {
      fail("Course registry did not expose the Russian A1–C1 course mappings");
    }
    let plannedRejected = false;
    try { await registry.loadCourse("ar", "A1"); } catch (error) { plannedRejected = true; }
    if (!plannedRejected) fail("Course registry allowed loading the planned Arabic language");
    let malformedRejected = false;
    try {
      registry.available({ languages: [{ code: "en", status: "available", levels: ["A1"] }], baseLanguage: "en" });
    } catch (error) { malformedRejected = true; }
    if (!malformedRejected) fail("Course registry accepted a malformed catalogue");
  } catch (error) {
    fail("Course registry runtime test failed: " + error.message);
  }
}



// Regression test: legacy lesson scripts share a global name per CEFR level.
// Loading two languages must capture each payload separately and restore the
// previously registered global so existing English screens are not disturbed.
try {
  const source = fs.readFileSync(path.join(root, "course-registry.js"), "utf8");
  const data = {
    baseLanguage: "en",
    languages: [
      { code: "en", name: "English", nativeName: "English", speechLocale: "en-US", direction: "ltr", sentencePairOrder: "support-target", status: "available", levels: ["A1"], courseFiles: { A1: "en-a1.js" } },
      { code: "es", name: "Spanish", nativeName: "Español", speechLocale: "es-ES", direction: "ltr", sentencePairOrder: "target-support", status: "available", levels: ["A1"], courseFiles: { A1: "es-a1.js" } },
      { code: "it", name: "Italian", nativeName: "Italiano", speechLocale: "it-IT", direction: "ltr", sentencePairOrder: "target-support", status: "available", levels: ["A1"], courseFiles: { A1: "it-a1.js" } }
    ]
  };
  const rootWindow = {
    LESSONS_A1: [{ id: "en-a1-original" }],
    fetch: async () => ({ ok: true, json: async () => data })
  };
  const scripts = {
    "./es-a1.js": [{ id: "es-a1-001" }],
    "./it-a1.js": [{ id: "it-a1-001" }]
  };
  const doc = {
    createElement() { return {}; },
    head: { appendChild(script) {
      rootWindow.LESSONS_A1 = scripts[script.src];
      queueMicrotask(() => script.onload());
    } }
  };
  vm.runInNewContext(source, { window: rootWindow });
  const registry = rootWindow.LUGHAT_COURSE_REGISTRY;
  const [spanish, italian] = await Promise.all([
    registry.loadCourse("es", "A1", { document: doc }),
    registry.loadCourse("it", "A1", { document: doc })
  ]);
  if (spanish?.[0]?.id !== "es-a1-001" || italian?.[0]?.id !== "it-a1-001") {
    fail("Concurrent language loads returned the wrong lesson payload");
  }
  if (rootWindow.LESSONS_A1?.[0]?.id !== "en-a1-original") {
    fail("Loading another language overwrote the existing English lesson global");
  }
} catch (error) {
  fail("Language-isolated course loader regression test failed: " + error.message);
}



// Exercise the reusable CEFR placement engine with independent course data.
const placementPath = path.join(root, "placement-engine.js");
if (!fs.existsSync(placementPath)) {
  fail("Missing placement-engine.js");
} else {
  try {
    const source = fs.readFileSync(placementPath, "utf8");
    new vm.Script(source, { filename: placementPath });
    const sandbox = { window: {} };
    vm.runInNewContext(source, sandbox, { timeout: 2000, filename: placementPath });
    const engine = sandbox.window.LUGHAT_PLACEMENT_ENGINE;
    const groups = {};
    for (const level of ["A1", "A2", "B1", "B2", "C1"]) {
      groups[level] = Array.from({ length: 10 }, (_, index) => ({
        id: "es-" + level.toLowerCase() + "-" + String(index + 1).padStart(3, "0"),
        c: [["Question " + level + " " + index + "?", ["yes", "no", "maybe"], "yes", "Explanation"]]
      }));
    }
    const questions = engine.create(groups, { perLevel: 10, seed: 42 });
    if (questions.length !== 50 || questions.filter(q => q.level === "A1").length !== 10 ||
        questions.filter(q => q.level === "C1").length !== 10) {
      fail("Placement engine did not build a sufficiently sampled balanced CEFR assessment");
    }
    const answers = questions.map(q => q.level === "A1" || q.level === "A2" ? q.answer : "incorrect");
    const result = engine.grade(questions, answers);
    if (result.correct !== 20 || result.total !== 50 || result.recommendation !== "A2") {
      fail("Placement engine produced an incorrect CEFR recommendation");
    }

    // Regression: placement sampling must cover the full course, not only the
    // first few lessons. The same input must produce the same assessment.
    const broadGroups = { A1: Array.from({ length: 10 }, (_, index) => ({
      id: "es-a1-" + String(index + 1).padStart(3, "0"),
      c: [
        ["Question " + index + "a?", ["yes", "no"], "yes", "Explanation"],
        ["Question " + index + "b?", ["up", "down"], "up", "Explanation"]
      ]
    })) };
    const spread = engine.create(broadGroups, { perLevel: 10, seed: 42 });
    const spreadAgain = engine.create(broadGroups, { perLevel: 10, seed: 42 });
    const sourceIds = new Set(spread.map(question => question.lessonId));
    if (spread.length !== 10 || sourceIds.size !== 10) {
      fail("Placement engine does not distribute questions across the full course");
    }
    if (spread.map(question => question.lessonId + ":" + question.q).join("|") !==
        spreadAgain.map(question => question.lessonId + ":" + question.q).join("|")) {
      fail("Placement engine sampling is not deterministic");
    }

    // A level now requires 80% mastery: 7/10 fails and 8/10 passes.
    const ten = Array.from({ length: 10 }, (_, index) => ({ q: "Q" + index, answer: "yes", level: "A1" }));
    const seven = engine.grade(ten, ["yes","yes","yes","yes","yes","yes","yes","no","no","no"]);
    const eight = engine.grade(ten, ["yes","yes","yes","yes","yes","yes","yes","yes","no","no"]);
    if (seven.recommendation !== "A1" || seven.byLevel.A1.correct !== 7 || seven.threshold !== 0.8) {
      fail("Placement engine did not expose the 80% mastery threshold");
    }
    if (seven.levelAssessment?.[0]?.passed !== false || seven.firstNotPassed !== "A1" ||
        seven.passedLevels !== 0 || eight.levelAssessment?.[0]?.passed !== true ||
        eight.firstNotPassed !== null || eight.passedLevels !== 1) {
      fail("Placement engine did not expose accurate level-by-level mastery diagnostics");
    }
    // Five mistakes distributed across A1 and A2 must not yield A2.
    const firstTwoLevels = [
      ...Array.from({length:10},(_,n)=>({q:"A1-"+n,answer:"yes",level:"A1"})),
      ...Array.from({length:10},(_,n)=>({q:"A2-"+n,answer:"yes",level:"A2"}))
    ];
    const fiveMistakes = firstTwoLevels.map((q,n)=> (q.level === "A1" && n < 3) || (q.level === "A2" && n >= 10 && n < 12) ? "no" : "yes");
    const fiveMistakeResult = engine.grade(firstTwoLevels,fiveMistakes);
    if (fiveMistakeResult.correct !== 15 || fiveMistakeResult.recommendation !== "A1" ||
        fiveMistakeResult.levelAssessment[0].percentage !== 70 ||
        fiveMistakeResult.levelAssessment[1].percentage !== 80) {
      fail("Placement engine promoted a learner to A2 despite five mistakes across A1 and A2");
    }
    const sequential = [
      ...Array.from({length:10},(_,n)=>({q:"A1-"+n,answer:"yes",level:"A1"})),
      ...Array.from({length:10},(_,n)=>({q:"A2-"+n,answer:"yes",level:"A2"})),
      ...Array.from({length:10},(_,n)=>({q:"B1-"+n,answer:"yes",level:"B1"}))
    ];
    const sequentialAnswers = sequential.map((q,n)=> q.level === "B1" && n%10 >= 4 ? "no" : "yes");
    const ceiling = engine.grade(sequential,sequentialAnswers);
    if (eight.recommendation !== "A1" || ceiling.recommendation !== "A2") {
      fail("Placement engine did not apply sequential level mastery correctly");
    }

    let malformedRejected = false;
    try { engine.create({ A1: [{ id: "bad", c: [["broken", ["x"], "missing"]] }] }); }
    catch (_) { malformedRejected = true; }
    if (!malformedRejected) fail("Placement engine accepted a course without valid questions");
    let mismatchedRejected = false;
    try { engine.grade(questions, answers.slice(1)); } catch (_) { mismatchedRejected = true; }
    if (!mismatchedRejected) fail("Placement engine accepted an incomplete answer set");
  } catch (error) {
    fail("Placement engine runtime test failed: " + error.message);
  }
}

// Ensure the existing learner-facing placement flow is wired to the CEFR engine.
try {
  const appSource = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const required of [
    "window.LUGHAT_PLACEMENT_ENGINE.create(groups,{perLevel:10})",
    "window.LUGHAT_PLACEMENT_ENGINE.grade(place.questions,place.answers)",
    "place.levelResult.levelAssessment",
    "questions.length!==ORD.length*10",
    "تعذر إعداد اختبار موثوق لجميع المستويات"
  ]) {
    if (!appSource.includes(required)) fail("Placement UI integration is missing: " + required);
  }
  if (appSource.includes("ORD[Math.floor(i/5)]") ||
      appSource.includes("Math.floor(place.score/5)")) {
    fail("Placement UI still contains an uncalibrated legacy score fallback");
  }
} catch (error) {
  fail("Could not verify placement UI integration: " + error.message);
}

// Verify language-scoped learner storage, independent progress, and safe one-way migration.
const learnerStorePath = path.join(root, "learner-store.js");
if (!fs.existsSync(learnerStorePath)) {
  fail("Missing learner-store.js");
} else {
  try {
    const source = fs.readFileSync(learnerStorePath, "utf8");
    new vm.Script(source, { filename: learnerStorePath });
    const sandbox = { window: {} };
    vm.runInNewContext(source, sandbox, { timeout: 2000, filename: learnerStorePath });
    const store = sandbox.window.LUGHAT_LEARNER_STORE;
    const values = new Map();
    const storage = {
      getItem(key) { return values.has(key) ? values.get(key) : null; },
      setItem(key, value) { values.set(key, String(value)); }
    };
    store.write("en", { xp: 120, done: ["en-a1-001"] }, storage);
    store.write("es", { xp: 15, done: ["es-a1-001"] }, storage);
    const english = store.read("en", storage);
    const spanish = store.read("es", storage);
    if (english?.xp !== 120 || spanish?.xp !== 15 ||
        english?.done?.[0] !== "en-a1-001" || spanish?.done?.[0] !== "es-a1-001") {
      fail("Learner progress is not isolated by language");
    }
    const legacy = { v: 9, xp: 77, done: ["a1-001"], activeLv: "A1" };
    storage.setItem("lughat_state_v9", JSON.stringify(legacy));
    const migrated = store.migrate("it", "lughat_state_v9", storage);
    if (!migrated.migrated || migrated.state?.xp !== 77 ||
        !store.read("it", storage) || !storage.getItem("lughat_state_v9")) {
      fail("Legacy learner progress migration failed or removed the original backup");
    }
    let badCodeRejected = false;
    try { store.write("../en", { xp: 1 }, storage); } catch (_) { badCodeRejected = true; }
    let badStateRejected = false;
    try { store.write("de", [], storage); } catch (_) { badStateRejected = true; }
    if (!badCodeRejected || !badStateRejected) fail("Learner store accepted invalid code or state");
    storage.setItem(store.key("fr"), JSON.stringify({ app: "OTHER", version: 1, language: "fr", state: { xp: 9 } }));
    if (store.read("fr", storage) !== null) fail("Learner store accepted a foreign or malformed envelope");
  } catch (error) {
    fail("Learner store runtime test failed: " + error.message);
  }
}
if (!fs.readFileSync(indexPath, "utf8").includes('src="learner-store.js"')) {
  fail("index.html does not load learner-store.js");
}


/* Verify the language-session adapter loads only published courses and restores scoped progress. */
const sessionPath = path.join(root, "course-session.js");
if (!fs.existsSync(sessionPath)) {
  fail("Missing course-session.js");
} else {
  try {
    const source = fs.readFileSync(sessionPath, "utf8");
    new vm.Script(source, { filename: sessionPath });
    const loaded = [];
    const saved = new Map([["es", { xp: 42, done: ["es-a1-001"] }]]);
    const registry = {
      language(catalogue, code) { return catalogue.languages.find(item => item.code === code) || null; },
      async loadCourse(code, level) { loaded.push(code + ":" + level); return Array.from({ length: 100 }, (_, i) => ({ id: code + "-" + level.toLowerCase() + "-" + String(i + 1).padStart(3, "0"), t: "Lesson " + (i + 1), w: Array.from({ length: 5 }, (_, j) => ["word" + j, "meaning" + j]), s: Array.from({ length: 3 }, (_, j) => ["target" + j, "support" + j]), c: Array.from({ length: 3 }, (_, j) => ["question" + j, ["yes", "no"], "yes", "reason"]) })); }
    };
    const store = {
      read(code) { return saved.get(code) || null; },
      write(code, state) { saved.set(code, state); return state; }
    };
    const locale = { get(code) { return { speech: ({ es: "es-ES", it: "it-IT" })[code] || "en-US" }; } };
    const sandbox = { window: {}, Promise, Map, Object, Array, JSON, Error, String };
    vm.runInNewContext(source, sandbox, { timeout: 2000, filename: sessionPath });
    const manager = sandbox.window.LUGHAT_COURSE_SESSION.create({ registry, store, locale });
    const catalogue = { languages: [
      { code: "es", name: "Spanish", nativeName: "Español", status: "available", direction: "ltr", sentencePairOrder: "target-support", levels: ["A1", "A2"] },
      { code: "it", name: "Italian", nativeName: "Italiano", status: "planned", direction: "ltr", sentencePairOrder: "target-support", levels: [] }
    ] };
    const session = await manager.prepare("es", catalogue);
    if (session.code !== "es" || session.speech !== "es-ES" ||
        session.progress?.xp !== 42 || session.levels.length !== 2 ||
        Object.keys(session.courses).length !== 2 || loaded.join("|") !== "es:A1|es:A2") {
      fail("Multilingual session did not load course, locale, and scoped progress correctly");
    }
    if (session.sentencePairOrder !== "target-support" ||
        session.courses.A1[0].s[0][0] !== "support0" ||
        session.courses.A1[0].s[0][1] !== "target0") {
      fail("Multilingual session did not normalize target-first sentence pairs to support-first");
    }
    let malformedRejected = false;
    try { manager.validateCourse([{ id: 'es-a1-001', t: 'Incomplete', w: [], s: [], c: [] }], 'es', 'A1'); } catch (_) { malformedRejected = true; }
    if (!malformedRejected) fail('Multilingual session accepted a partial or malformed published course');
    const makeCourse = mutate => Array.from({ length: 100 }, (_, i) => {
      const lesson = { id: 'es-a1-' + String(i + 1).padStart(3, '0'), t: 'Lesson ' + (i + 1),
        w: Array.from({ length: 5 }, (_, j) => ['word' + j, 'meaning' + j]),
        s: Array.from({ length: 3 }, (_, j) => ['support' + j, 'target' + j]),
        c: Array.from({ length: 3 }, (_, j) => ['question' + j, ['yes', 'no'], 'yes', 'reason']) };
      if (i === 0) mutate(lesson);
      return lesson;
    });
    for (const [label, mutate] of [
      ['malformed vocabulary', lesson => { lesson.w[0] = ['   ', 'meaning']; }],
      ['duplicate vocabulary after normalization', lesson => { lesson.w[1] = [' WORD0 ', 'duplicate']; }],
      ['malformed example', lesson => { lesson.s[0] = ['support', '']; }],
      ['invalid question answer', lesson => { lesson.c[0][2] = 'maybe'; }],
      ['duplicate question options after normalization', lesson => { lesson.c[0][1] = ['yes', ' YES ']; }]
    ]) {
      let rejected = false;
      try { manager.validateCourse(makeCourse(mutate), 'es', 'A1'); } catch (_) { rejected = true; }
      if (!rejected) fail('Multilingual session accepted ' + label);
    }
    let wrongPrefixRejected = false;
    try { manager.validateCourse(Array.from({ length: 100 }, (_, i) => ({ id: 'it-a1-' + String(i + 1).padStart(3, '0'), t: 'Lesson', w: [1,2,3,4,5], s: [1,2,3], c: [1,2,3] })), 'es', 'A1'); } catch (_) { wrongPrefixRejected = true; }
    if (!wrongPrefixRejected) fail('Multilingual session accepted course IDs from another language');
    manager.persist(session, { xp: 50, done: [] });
    if (saved.get("es")?.xp !== 50) fail("Multilingual session did not persist to the active language namespace");
    let plannedRejected = false;
    try { await manager.prepare("it", catalogue); } catch (_) { plannedRejected = true; }
    if (!plannedRejected || loaded.includes("it:A1")) fail("Multilingual session exposed a planned language");
  } catch (error) {
    fail("Multilingual session runtime test failed: " + error.message);
  }
}
if (!fs.readFileSync(indexPath, "utf8").includes('src="course-session.js"')) {
  fail("index.html does not load course-session.js");
}

// Transactional language runtime: failed or superseded switches must not replace the active session.
try {
  const source = fs.readFileSync(path.join(root, "language-runtime.js"), "utf8");
  new vm.Script(source, { filename: "language-runtime.js" });
  const prepared = {
    en: { code: "en", speech: "en-US" },
    es: { code: "es", speech: "es-ES" },
    it: { code: "it", speech: "it-IT" }
  };
  let rejectSpanish = false;
  const session = { async prepare(code) {
    if (code === "it") await new Promise(resolve => setTimeout(resolve, 5));
    if (code === "es" && rejectSpanish) throw new Error("course validation failed");
    if (!prepared[code]) throw new Error("unknown language");
    return prepared[code];
  } };
  let failApply = false;
  const applied = [];
  const sandbox = { window: {}, Promise, Error };
  vm.runInNewContext(source, sandbox, { timeout: 2000, filename: "language-runtime.js" });
  const runtime = sandbox.window.LUGHAT_LANGUAGE_RUNTIME.create({
    session, catalogue: async () => ({ languages: [] }),
    apply(next) {
      if (failApply) throw new Error("UI activation failed");
      applied.push(next.code);
    }
  });
  const first = await runtime.switchTo("en");
  if (first.status !== "active" || runtime.current()?.code !== "en") {
    fail("Language runtime did not activate the initial prepared session");
  }
  rejectSpanish = true;
  let prepareRejected = false;
  try { await runtime.switchTo("es"); } catch (_) { prepareRejected = true; }
  if (!prepareRejected || runtime.current()?.code !== "en") {
    fail("Failed course preparation replaced the previously active language");
  }
  rejectSpanish = false;
  failApply = true;
  let applyRejected = false;
  try { await runtime.switchTo("es"); } catch (_) { applyRejected = true; }
  if (!applyRejected || runtime.current()?.code !== "en") {
    fail("Failed UI activation replaced the previously active language");
  }
  failApply = false;
  const slow = runtime.switchTo("it");
  const fast = runtime.switchTo("es");
  const [slowResult, fastResult] = await Promise.all([slow, fast]);
  if (slowResult.status !== "superseded" || fastResult.status !== "active" ||
      runtime.current()?.code !== "es") {
    fail("A stale language request overrode a newer language selection");
  }
  if (applied.join("|") !== "en|es") {
    fail("Superseded or failed language session reached the activation callback");
  }
  runtime.invalidate();
  if (runtime.current()?.code !== "es") {
    fail("Invalidating pending switches unexpectedly erased the active session");
  }
} catch (error) {
  fail("Transactional language runtime test failed: " + error.message);
}
if (!fs.readFileSync(indexPath, "utf8").includes('src="language-runtime.js"')) {
  fail("index.html does not load language-runtime.js");
}

const swPath = path.join(root, "sw.js");
if (fs.existsSync(swPath)) {
  const sw = fs.readFileSync(swPath, "utf8");
  for (const match of sw.matchAll(/['"]\.\/(.*?)['"]/g)) {
    const asset = match[1];
    if (asset && !asset.includes("${") && !fs.existsSync(path.join(root, asset))) {
      fail(`Service worker references missing asset: ./${asset}`);
    }
  }
}

console.log("LUGHAT GLOBAL course validation");
for (const row of report) console.log(`- ${row.level}: ${row.lessons} lessons; ${row.malformed} malformed`);
console.log(`- Unique lesson IDs checked: ${ids.size}`);
if (failures.length) {
  console.error("\nFAILED");
  failures.forEach(message => console.error("• " + message));
  process.exitCode = 1;
} else {
  console.log("\nPASS — no structural or syntax issues detected.");
}
