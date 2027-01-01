import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(new URL('../placement-skill-evidence.js', import.meta.url), 'utf8'), sandbox);
const engine = sandbox.window.LUGHAT_SKILL_EVIDENCE;
assert.deepEqual(Array.from(engine.skills), ['reading', 'listening', 'writing', 'speaking']);
assert.equal(engine.minTasksPerLevel, 2);
assert.equal(engine.passThreshold, 0.75);

const records = [
  { skill: 'reading', level: 'A1', taskId: 'read-1', score: 4, maxScore: 4, method: 'objective' },
  { skill: 'reading', level: 'A1', taskId: 'read-2', score: 3, maxScore: 4, method: 'objective' },
  { skill: 'listening', level: 'A2', taskId: 'listen-1', score: 4, maxScore: 4, method: 'objective' },
  { skill: 'listening', level: 'A2', taskId: 'listen-2', score: 2, maxScore: 4, method: 'objective' },
  { skill: 'writing', level: 'A1', taskId: 'write-a1-1', score: 4, maxScore: 4, method: 'human_review' },
  { skill: 'writing', level: 'A1', taskId: 'write-a1-2', score: 3, maxScore: 4, method: 'human_review' },
  { skill: 'writing', level: 'A2', taskId: 'write-a2-1', score: 4, maxScore: 4, method: 'human_review' },
  { skill: 'writing', level: 'A2', taskId: 'write-a2-2', score: 3, maxScore: 4, method: 'human_review' },
  { skill: 'writing', level: 'B1', taskId: 'write-b1-1', score: 3, maxScore: 4, method: 'human_review' },
  { skill: 'writing', level: 'B1', taskId: 'write-b1-2', score: 3, maxScore: 4, method: 'human_review' }
];
const result = engine.summarize(records);
assert.equal(result[0].status, 'assessed');
assert.equal(result[0].recommendedLevel, 'A1');
assert.equal(result[1].levels[0].percentage, 75);
assert.equal(result[1].levels[0].passed, true);
assert.equal(result[2].recommendedLevel, 'B1');
assert.equal(result[3].status, 'not_assessed');
assert.equal(result[3].confidence, 'insufficient');

const gap = engine.summarize([
  { skill: 'reading', level: 'B1', taskId: 'gap-1', score: 4, maxScore: 4, method: 'objective' },
  { skill: 'reading', level: 'B1', taskId: 'gap-2', score: 4, maxScore: 4, method: 'objective' }
])[0];
assert.equal(gap.recommendedLevel, null, 'higher-band evidence cannot skip untested lower bands');
assert.equal(gap.firstNotPassed, 'A1');
assert.equal(gap.confidence, 'insufficient');

const oneTask = engine.summarize(records.slice(0, 1))[0];
assert.equal(oneTask.status, 'assessed');
assert.equal(oneTask.confidence, 'insufficient');
assert.equal(oneTask.recommendedLevel, null, 'one task must never establish a skill level');

assert.throws(() => engine.summarize([
  { skill: 'speaking', level: 'A1', taskId: 's1', score: 4, maxScore: 4, method: 'objective' }
]), /Productive skills require human-reviewed evidence/);
assert.throws(() => engine.summarize([
  { skill: 'reading', level: 'A1', taskId: 'r1', score: 4, maxScore: 4, method: 'objective' },
  { skill: 'reading', level: 'A1', taskId: 'r1', score: 4, maxScore: 4, method: 'objective' }
]), /Duplicate skill task evidence/);
assert.throws(() => engine.summarize([
  { skill: 'writing', level: 'C2', taskId: 'w1', score: 4, maxScore: 4, method: 'human_review' }
]), /Invalid skill evidence record/);
assert.throws(() => engine.summarize([
  { skill: 'listening', level: 'A1', taskId: 'l1', score: 5, maxScore: 4, method: 'objective' }
]), /Invalid skill evidence record/);

console.log('Independent skill evidence validation passed: per-skill/per-level aggregation, minimum task evidence, 75% threshold, method restrictions, duplicate protection and unassessed states.');
