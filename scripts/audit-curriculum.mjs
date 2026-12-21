#!/usr/bin/env node
/**
 * LUGHAT GLOBAL curriculum quality audit.
 * Reports cross-lesson repeated prompts and generic assessment frames.
 * Existing review lessons are identified separately so deliberate retrieval practice
 * is not confused with accidental duplication.
 */
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const frameworkPath = path.join(root, "curriculum-framework.json");
const failures = [];
const warnings = [];
const framework = JSON.parse(fs.readFileSync(frameworkPath, "utf8"));
const levels = framework.levels || [];
const expected = ["A1", "A2", "B1", "B2", "C1"];
if (levels.map(x => x.level).join(",") !== expected.join(",")) failures.push("Framework must define A1-C1 in order.");
for (const item of levels) {
  if (!Array.isArray(item.canDo) || item.canDo.length < 4 ||
      !Array.isArray(item.languageFocus) || item.languageFocus.length < 4 ||
      !Array.isArray(item.vocabularyDomains) || item.vocabularyDomains.length < 4) {
    failures.push(item.level + ": incomplete level outcomes or content map.");
  }
}
const required = framework.lessonStandard?.requiredComponents || [];
for (const key of ["learningOutcome", "context", "explicitInstruction", "examples", "guidedPractice", "independentProduction", "retrievalReview", "feedback"]) {
  if (!required.includes(key)) failures.push("Lesson standard missing " + key);
}

const reports = [];
const duplicateDetails = [];
for (const level of expected) {
  const file = path.join(root, level.toLowerCase() + ".js");
  if (!fs.existsSync(file)) { failures.push("Missing course " + file); continue; }
  const sandbox = { window: {}, console };
  try {
    const source = fs.readFileSync(file, "utf8");
    new vm.Script(source, { filename: file });
    vm.runInNewContext(source, sandbox, { timeout: 5000, filename: file });
  } catch (error) {
    failures.push(level + ": could not load course: " + error.message);
    continue;
  }
  const lessons = sandbox.window["LESSONS_" + level];
  if (!Array.isArray(lessons) || lessons.length !== 100) {
    failures.push(level + ": expected 100 lessons.");
    continue;
  }
  const prompts = new Map();
  let generic = 0;
  let questions = 0;
  for (const lesson of lessons) {
    const review = /review|مراجعة|اختبار|تقييم/i.test(lesson.t || "");
    for (const item of lesson.c || []) {
      const prompt = String(item?.[0] || "").replace(/\s+/g, " ").trim();
      if (!prompt) continue;
      questions++;
      const key = prompt.toLocaleLowerCase();
      if (!prompts.has(key)) prompts.set(key, []);
      prompts.get(key).push({ id: lesson.id, title: lesson.t, review });
      if (/^(?:___\\s+is\\s+(?:important|essential|high|increasing|a problem|strong)\\.|the\\s+___\\s+is\\s+(?:difficult|terrible|kind|famous|catchy|shocking|reliable|useful|exciting|beautiful|a masterpiece|easy|peaceful|quiet|long|strong|clear|limited|rigorous|playing|tomorrow|deep|vivid|testable|persuasive|comprehensive|engaged|heated|successful|skilled|diversified)\\.?|he\\s+is\\s+___\\.|she\\s+is\\s+___\\.|it\\s+is\\s+essential)/i.test(prompt)) generic++;
    }
  }
  const duplicateGroups = [...prompts.entries()].filter(([, occurrences]) => occurrences.length > 1);
  const accidental = duplicateGroups.filter(([, occurrences]) => occurrences.filter(x => !x.review).length > 1);
  for (const [prompt, occurrences] of accidental) {
    duplicateDetails.push({ level, prompt, lessons: occurrences.filter(x => !x.review).map(x => x.id) });
  }
  const reviewOnly = duplicateGroups.filter(([, occurrences]) => occurrences.every(x => x.review));
  if (accidental.length) warnings.push(level + ": " + accidental.length + " repeated question stems across non-review lessons.");
  if (generic) warnings.push(level + ": " + generic + " generic sentence-frame questions need contextual rewriting.");
  reports.push({ level, lessons: lessons.length, questions, uniquePrompts: prompts.size,
    repeatedGroups: duplicateGroups.length, repeatedNonReviewGroups: accidental.length,
    reviewOnlyRepeatedGroups: reviewOnly.length, genericFrames: generic });
}

console.log("LUGHAT GLOBAL curriculum audit");
console.table(reports);
console.log("Warnings:");
for (const warning of warnings) console.log("- " + warning);
if (duplicateDetails.length) {
  console.log("Repeated prompts requiring editorial review:");
  for (const item of duplicateDetails) {
    console.log("- [" + item.level + "] " + item.prompt + " | lessons: " + item.lessons.join(", "));
  }
}
if (failures.length) {
  console.error("FAILED");
  for (const failure of failures) console.error("- " + failure);
  process.exitCode = 1;
} else {
  console.log("Framework integrity: PASS. Content warnings are retained as a remediation backlog.");
}
