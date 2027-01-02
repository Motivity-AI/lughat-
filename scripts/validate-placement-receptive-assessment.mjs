import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(new URL('../placement-receptive-assessment.js', import.meta.url), 'utf8'), sandbox);
const engine = sandbox.window.LUGHAT_RECEPTIVE_ASSESSMENT;
assert.deepEqual(Array.from(engine.levels), ['A1', 'A2', 'B1', 'B2', 'C1']);
assert.deepEqual(Array.from(engine.skills), ['reading', 'listening']);
assert.equal(engine.tasksPerSkillLevel, 4);

function lesson(level, n) {
  return {
    id: level.toLowerCase() + '-lesson-' + n,
    s: Array.from({ length: 4 }, (_, i) => [
      'المعنى العربي الفريد ' + level + ' ' + n + ' ' + i,
      'Unique target sentence ' + level + ' ' + n + ' ' + i
    ])
  };
}
const groups = Object.fromEntries(engine.levels.map(level => [
  level, Array.from({ length: 8 }, (_, i) => lesson(level, i + 1))
]));
const tasks = engine.create(groups, { seed: 20270101 });
assert.equal(tasks.length, 40);
for (const level of engine.levels) {
  const band = tasks.filter(task => task.level === level);
  assert.equal(band.length, 8);
  assert.equal(band.filter(task => task.skill === 'reading').length, 4);
  assert.equal(band.filter(task => task.skill === 'listening').length, 4);
  assert.ok(band.every(task => task.options.length === 4 && new Set(task.options).size === 4));
  assert.ok(band.every(task => task.options.includes(task.answer)));
}
const repeat = engine.create(groups, { seed: 20270101 });
assert.deepEqual(tasks.map(task => task.id + task.targetText + task.options.join('|')),
  repeat.map(task => task.id + task.targetText + task.options.join('|')),
  'seeded task selection must be deterministic');
const evidence = engine.grade(tasks, tasks.map(task => task.answer));
assert.equal(evidence.length, 40);
assert.ok(evidence.every(item => item.score === 1 && item.maxScore === 1 && item.method === 'objective'));
assert.equal(evidence.filter(item => item.skill === 'reading').length, 20);
assert.equal(evidence.filter(item => item.skill === 'listening').length, 20);
const insufficientGroups = Object.fromEntries(engine.levels.map(level => {
  const sparse = lesson(level, 1);
  sparse.s = sparse.s.slice(0, 1);
  return [level, [sparse]];
}));
assert.throws(() => engine.create(insufficientGroups, { seed: 1 }),
  /Insufficient unique bilingual sentence pairs for A1/);
assert.throws(() => engine.grade(tasks, tasks.slice(1).map(task => task.answer)),
  /Answers must match the receptive task count/);

function createWithRandom(random) {
  const math = Object.create(Math);
  math.random = random;
  const isolated = { window: {}, Math: math };
  vm.runInNewContext(fs.readFileSync(new URL('../placement-receptive-assessment.js', import.meta.url), 'utf8'), isolated);
  return isolated.window.LUGHAT_RECEPTIVE_ASSESSMENT.create(groups);
}
const lowRandomSample = createWithRandom(() => 0);
const highRandomSample = createWithRandom(() => 0.999999);
assert.notDeepEqual(
  lowRandomSample.map(task => task.targetText),
  highRandomSample.map(task => task.targetText),
  'unseeded learner attempts must use fresh runtime randomness rather than a shared fixed assessment'
);
console.log('Receptive assessment task generation passed: 4 reading + 4 listening tasks per CEFR band, unique distractors, deterministic sampling, bilingual sentence integrity and objective evidence records.');
