import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('../placement-engine.js', import.meta.url), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { timeout: 3000 });
const engine = sandbox.window.LUGHAT_PLACEMENT_ENGINE;
assert.equal(engine.minQuestionsPerLevel, 8);
assert.deepEqual(Array.from(engine.skills, skill => skill.id),
  ['lesson_knowledge', 'reading', 'listening', 'writing', 'speaking'],
  'placement must expose the five-skill CEFR framework');


function groupsFor(perLevel = 10) {
  return Object.fromEntries(['A1', 'A2', 'B1', 'B2', 'C1'].map(level => [
    level,
    Array.from({ length: perLevel }, (_, i) => ({
      id: level.toLowerCase() + '-lesson-' + String(i + 1).padStart(2, '0'),
      c: [[level + ' question ' + i, ['correct', 'wrong one', 'wrong two'], 'correct', 'Explanation']]
    }))
  ]));
}

const groups = groupsFor(10);
const questions = engine.create(groups, { perLevel: 10, seed: 20261222 });
assert.equal(questions.length, 50);
for (const level of engine.levels.slice(0, 5)) {
  assert.equal(questions.filter(item => item.level === level).length, 10);
}
const repeated = engine.create(groups, { perLevel: 10, seed: 20261222 });
assert.deepEqual(questions.map(q => q.lessonId + q.q), repeated.map(q => q.lessonId + q.q), 'seeded sampling must be deterministic');

const allCorrect = questions.map(q => q.answer);
const allCorrectResult = engine.grade(questions, allCorrect);
assert.equal(allCorrectResult.recommendation, 'C1');
assert.equal(allCorrectResult.confidence, 'preliminary',
  'multiple-choice-only evidence must remain a preliminary placement result');
assert.equal(allCorrectResult.skillAssessment[0].status, 'assessed');
assert.equal(allCorrectResult.skillAssessment[0].total, 50);
assert.equal(allCorrectResult.skillAssessment[0].percentage, 100);
assert.deepEqual(Array.from(allCorrectResult.skillAssessment.slice(1), item => item.status),
  ['not_assessed', 'not_assessed', 'not_assessed', 'not_assessed'],
  'unmeasured productive and receptive skills must never be inferred from MCQs');


const fiveWrongAcrossBands = questions.map((q, i) => i % 10 === 0 ? '__wrong__' : q.answer);
const fiveWrongResult = engine.grade(questions, fiveWrongAcrossBands);
assert.equal(fiveWrongResult.correct, 45);
assert.equal(fiveWrongResult.percentage, 90);
assert.equal(fiveWrongResult.recommendation, 'C1');
assert.ok(fiveWrongResult.levelAssessment.every(item => item.percentage === 90 && item.passed && item.evidenceSufficient));

const boundary80 = questions.map((q, i) => i % 10 < 2 ? '__wrong__' : q.answer);
assert.equal(engine.grade(questions, boundary80).recommendation, 'C1', 'exactly 80% passes a sufficiently sampled band');

const belowBoundary = questions.map((q, i) => {
  const levelIndex = ['A1', 'A2', 'B1', 'B2', 'C1'].indexOf(q.level);
  return q.level === 'B2' && i % 10 < 3 ? '__wrong__' : q.answer;
});
const belowResult = engine.grade(questions, belowBoundary);
assert.equal(belowResult.recommendation, 'B1', 'a 70% B2 result must stop advancement at B1');

const clusteredLowErrors = questions.map(q => q.level === 'A1' && Number(q.q.split(' ').at(-1)) < 3 ? '__wrong__' : q.answer);
assert.equal(engine.grade(questions, clusteredLowErrors).recommendation, 'A1', 'weak foundational evidence must cap the recommendation');

const unanswered = questions.map((q, i) => i < 5 ? '' : q.answer);
assert.equal(engine.grade(questions, unanswered).correct, 45, 'unanswered questions count as incorrect, not as omitted evidence');

assert.throws(
  () => engine.create(groupsFor(7), { perLevel: 10, seed: 7 }),
  /Insufficient valid placement questions for A1: expected 10, found 7/
);

const smallSampleQuestions = engine.create(groupsFor(7), { perLevel: 7, seed: 8 });
const smallSample = engine.grade(smallSampleQuestions, smallSampleQuestions.map(q => q.answer));
assert.equal(smallSample.recommendation, 'A1', 'seven perfect answers are insufficient to promote a learner');
assert.equal(smallSample.passedLevels, 0);
assert.ok(smallSample.levelAssessment.every(item => !item.evidenceSufficient && !item.passed));

assert.throws(
  () => engine.create({ A1: [{ id: 'ambiguous', c: [['Choose one', ['Yes', ' yes '], 'Yes', 'Duplicate after normalization']] }] }, { perLevel: 1 }),
  /Insufficient valid placement questions for A1: expected 1, found 0/,
  'placement sampling must reject duplicate options even when their spacing differs'
);

assert.throws(
  () => engine.grade(questions, allCorrect.slice(0, -1)),
  /Answers must match the placement question count/
);

console.log('Placement calibration passed: minimum evidence, 80% boundary, five-error resilience, clustered errors, unanswered responses and deterministic stratified sampling.');
