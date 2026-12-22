import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('../es-c1.js', import.meta.url), 'utf8');
new vm.Script(source, { filename: 'es-c1.js' });
const window = {};
vm.runInNewContext(source, { window }, { timeout: 5000 });
const lessons = window.LESSONS_C1;
assert.ok(Array.isArray(lessons), 'Spanish C1 must register LESSONS_C1');
assert.equal(lessons.length, 90, 'Spanish C1 foundation batch must contain ninety lessons');
const ids = new Set();
let vocabulary = 0, examples = 0, checks = 0;
for (const [i, lesson] of lessons.entries()) {
  assert.equal(lesson.id, 'es-c1-' + String(i + 1).padStart(3, '0'));
  assert.ok(lesson.t && lesson.t.trim(), lesson.id + ': title required');
  assert.ok(Array.isArray(lesson.w) && lesson.w.length >= 8, lesson.id + ': at least eight vocabulary items');
  assert.ok(Array.isArray(lesson.s) && lesson.s.length >= 4, lesson.id + ': at least four examples');
  assert.ok(Array.isArray(lesson.c) && lesson.c.length === 4, lesson.id + ': exactly four practice checks');
  assert.ok(!ids.has(lesson.id), 'duplicate lesson ID ' + lesson.id); ids.add(lesson.id);
  const headwords = lesson.w.map(pair => pair[0].trim().toLocaleLowerCase());
  assert.equal(new Set(headwords).size, headwords.length, lesson.id + ': duplicate vocabulary headword');
  for (const pair of [...lesson.w, ...lesson.s]) {
    assert.ok(Array.isArray(pair) && pair.length >= 2 && pair.every(x => typeof x === 'string' && x.trim()), lesson.id + ': malformed pair');
  }
  for (const q of lesson.c) {
    assert.ok(Array.isArray(q) && q.length >= 4, lesson.id + ': malformed question');
    assert.ok(q[0].trim() && q[1].length >= 3 && q[1].includes(q[2]) && q[3].trim(), lesson.id + ': incomplete question');
    assert.equal(new Set(q[1]).size, q[1].length, lesson.id + ': duplicate options');
  }
  vocabulary += lesson.w.length; examples += lesson.s.length; checks += lesson.c.length;
}
assert.equal(vocabulary, 720);
assert.equal(examples, 360);
assert.equal(checks, 360);

const qualityBatch = lessons.slice(50, 60);
assert.equal(qualityBatch.length, 10, 'C1 quality batch must include lessons 051–060');
const normalizedExamples = qualityBatch.flatMap(lesson => lesson.s.map(pair => pair[0].normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim()));
assert.equal(new Set(normalizedExamples).size, 40, 'C1 lessons 051–060 must contain forty distinct Spanish examples');
const topicQuestions = qualityBatch.flatMap(lesson => lesson.c.slice(0, 2).map(question => question[0].normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim()));
assert.equal(new Set(topicQuestions).size, 20, 'C1 lessons 051–060 must contain two distinct topic-specific checks per lesson');

console.log('Spanish C1 structural validation passed: ' + lessons.length + ' lessons, ' + vocabulary + ' vocabulary entries, ' + examples + ' examples, ' + checks + ' explained checks.');

const advancedBatch = lessons.slice(60, 70);
assert.equal(advancedBatch.length, 10, 'C1 quality batch must include lessons 061–070');
const advancedExamples = advancedBatch.flatMap(lesson => lesson.s.map(pair => pair[0].normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim()));
assert.equal(new Set(advancedExamples).size, 40, 'C1 lessons 061–070 must contain forty distinct Spanish examples');
const advancedQuestions = advancedBatch.flatMap(lesson => lesson.c.map(question => question[0].normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim()));
assert.equal(new Set(advancedQuestions).size, 40, 'C1 lessons 061–070 must contain forty distinct topic-specific prompts');

const advancedBatch80 = lessons.slice(70, 80);
assert.equal(advancedBatch80.length, 10, 'C1 quality batch must include lessons 071–080');
const examples80 = advancedBatch80.flatMap(lesson => lesson.s.map(pair => pair[0].normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim()));
assert.equal(new Set(examples80).size, 40, 'C1 lessons 071–080 must contain forty distinct Spanish examples');
const questions80 = advancedBatch80.flatMap(lesson => lesson.c.map(question => question[0].normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim()));
assert.equal(new Set(questions80).size, 40, 'C1 lessons 071–080 must contain forty distinct topic-specific prompts');

const batch90 = lessons.slice(80, 90);
assert.equal(batch90.length, 10, 'C1 quality batch must include lessons 081–090');
const examples90 = batch90.flatMap(lesson => lesson.s.map(pair => pair[0].normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim()));
assert.equal(new Set(examples90).size, 40, 'C1 lessons 081–090 must contain forty distinct Spanish examples');
const questions90 = batch90.flatMap(lesson => lesson.c.map(question => question[0].normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim()));
assert.equal(new Set(questions90).size, 40, 'C1 lessons 081–090 must contain forty distinct topic-specific prompts');

const batch100 = lessons.slice(90, 100);
assert.equal(batch100.length, 10, 'C1 quality batch must include lessons 091–100');
const examples100 = batch100.flatMap(lesson => lesson.s.map(pair => pair[0].normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim()));
assert.equal(new Set(examples100).size, 40, 'C1 lessons 091–100 must contain forty distinct Spanish examples');
const questions100 = batch100.flatMap(lesson => lesson.c.map(question => question[0].normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim()));
assert.equal(new Set(questions100).size, 40, 'C1 lessons 091–100 must contain forty distinct topic-specific prompts');
