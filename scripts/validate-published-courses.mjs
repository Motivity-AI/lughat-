#!/usr/bin/env node
/**
 * Validate every course that the public catalogue marks as available.
 * Run: node scripts/validate-published-courses.mjs
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cataloguePath = path.join(root, "languages.json");
const failures = [];
const seenIds = new Set();
const summary = [];
const receptiveSandbox = { window: {} };
vm.runInNewContext(
  fs.readFileSync(path.join(root, "placement-receptive-assessment.js"), "utf8"),
  receptiveSandbox,
  { timeout: 5000, filename: "placement-receptive-assessment.js" }
);
const receptiveAssessment = receptiveSandbox.window.LUGHAT_RECEPTIVE_ASSESSMENT;
if (!receptiveAssessment) throw new Error("Receptive placement engine is unavailable");

function fail(message) { failures.push(message); }
function nonEmpty(value) { return typeof value === "string" && value.trim().length > 0; }
function normalizeChoice(value) { return String(value).normalize("NFKC").trim().toLocaleLowerCase(); }
function validPair(pair) {
  return Array.isArray(pair) && pair.length >= 2 && nonEmpty(pair[0]) && nonEmpty(pair[1]);
}
function validateLesson(lesson, language, level, index) {
  const label = language.code + " " + level + " lesson " + (index + 1);
  const prefix = language.code === "en" ? level.toLowerCase() + "-" :
    language.code + "-" + level.toLowerCase() + "-";
  if (!lesson || !nonEmpty(lesson.id) || !lesson.id.startsWith(prefix) || !nonEmpty(lesson.t)) {
    fail(label + ": invalid lesson id or title (expected prefix " + prefix + ")");
    return;
  }
  if (seenIds.has(lesson.id)) fail(label + ": duplicate lesson id " + lesson.id);
  seenIds.add(lesson.id);

  for (const [field, minimum] of [["w", 5], ["s", 3], ["c", 4]]) {
    if (!Array.isArray(lesson[field]) || lesson[field].length < minimum) {
      fail(label + ": " + field + " requires at least " + minimum + " entries");
    }
  }
  for (const pair of lesson.w || []) {
    if (!validPair(pair)) fail(label + ": malformed vocabulary pair");
  }
  for (const pair of lesson.s || []) {
    if (!validPair(pair)) fail(label + ": malformed example sentence pair");
  }
  const vocabulary = (lesson.w || []).map(pair =>
    Array.isArray(pair) && nonEmpty(pair[0]) ? normalizeChoice(pair[0]) : "");
  if (new Set(vocabulary).size !== vocabulary.length) {
    fail(label + ": duplicate vocabulary headword");
  }
  for (const [questionIndex, question] of (lesson.c || []).entries()) {
    const qLabel = label + " question " + (questionIndex + 1);
    if (!Array.isArray(question) || question.length < 4 ||
        !nonEmpty(question[0]) || !Array.isArray(question[1]) ||
        question[1].length < 2 || question[1].some(option => !nonEmpty(option)) ||
        new Set(question[1].map(normalizeChoice)).size !== question[1].length ||
        !nonEmpty(question[2]) || !question[1].includes(question[2]) ||
        !nonEmpty(question[3])) {
      fail(qLabel + ": requires a prompt, distinct options, a valid answer, and an explanation");
    }
  }
}

let catalogue;
try {
  catalogue = JSON.parse(fs.readFileSync(cataloguePath, "utf8"));
} catch (error) {
  console.error("Cannot read languages.json: " + error.message);
  process.exit(1);
}
if (!catalogue || !Array.isArray(catalogue.languages)) {
  console.error("languages.json must contain a languages array");
  process.exit(1);
}

for (const language of catalogue.languages) {
  if (!language || language.status !== "available") continue;
  const receptiveGroups = {};
  if (!Array.isArray(language.levels) || !language.levels.length ||
      !language.courseFiles || typeof language.courseFiles !== "object") {
    fail((language.code || "unknown") + ": available language has no course mappings");
    continue;
  }
  for (const levelValue of language.levels) {
    const level = String(levelValue).toUpperCase();
    const file = language.courseFiles[level];
    if (!["A1", "A2", "B1", "B2", "C1", "C2"].includes(level) ||
        typeof file !== "string" || !/^[a-z0-9-]+\.js$/.test(file)) {
      fail(language.code + ": invalid course mapping for " + level);
      continue;
    }
    const filePath = path.join(root, file);
    if (!fs.existsSync(filePath)) {
      fail(language.code + " " + level + ": missing file " + file);
      continue;
    }
    try {
      const source = fs.readFileSync(filePath, "utf8");
      new vm.Script(source, { filename: file });
      const sandboxWindow = {};
      vm.runInNewContext(source, { window: sandboxWindow, console }, {
        timeout: 5000, filename: file
      });
      const lessons = sandboxWindow["LESSONS_" + level];
      if (!Array.isArray(lessons) || lessons.length !== 100) {
        fail(language.code + " " + level + ": expected exactly 100 lessons");
        continue;
      }
      lessons.forEach((lesson, index) => validateLesson(lesson, language, level, index));
      receptiveGroups[level] = lessons;
      summary.push(language.code + " " + level + ": " + lessons.length + " lessons");
    } catch (error) {
      fail(language.code + " " + level + ": execution failed: " + error.message);
    }
  }
  if (language.levels.length === 5 && ["A1", "A2", "B1", "B2", "C1"].every(level => receptiveGroups[level])) {
    try {
      const sample = receptiveAssessment.create(receptiveGroups, { seed: 20270102 });
      if (sample.length !== 40) fail(language.code + ": receptive assessment must provide 40 tasks across A1-C1");
      summary.push(language.code + ": receptive pool supports 4 reading + 4 listening tasks per CEFR level");
    } catch (error) {
      fail(language.code + ": insufficient unique receptive sentence pairs: " + error.message);
    }
  } else {
    fail(language.code + ": receptive assessment requires all five CEFR levels A1-C1");
  }
}

console.log("LUGHAT GLOBAL published-course validation");
summary.forEach(line => console.log("- " + line));
console.log("- Unique lesson IDs checked: " + seenIds.size);
if (failures.length) {
  console.error("\nFAILED");
  failures.forEach(message => console.error("• " + message));
  process.exitCode = 1;
} else {
  console.log("\nPASS — every published course meets the structural quality contract.");
}
