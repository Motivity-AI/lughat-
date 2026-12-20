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
      if (!Array.isArray(q) || q.length < 3 || typeof q[0] !== "string" ||
          !Array.isArray(q[1]) || !q[1].length || !q[1].includes(q[2])) {
        malformed++; fail(`${lesson.id}: malformed multiple-choice question`);
      }
    }
    if (!(lesson.w?.length || lesson.s?.length || lesson.c?.length)) {
      malformed++; fail(`${lesson.id}: lesson has no exercises`);
    }
  }
  report.push({ level: level.toUpperCase(), lessons: lessons.length, malformed });
}

for (const file of ["manifest.webmanifest", "languages.json"]) {
  try { JSON.parse(fs.readFileSync(path.join(root, file), "utf8")); }
  catch (error) { fail(`Invalid JSON in ${file}: ${error.message}`); }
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
