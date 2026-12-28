import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const levels = [
  { code: 'A1', prefix: 'sw-a1-', files: Array.from({length:10}, (_,i) => `sw-a1-draft-${String(i*10+1).padStart(3,'0')}-${String(i*10+10).padStart(3,'0')}.js`) },
  { code: 'A2', prefix: 'sw-a2-', files: Array.from({length:10}, (_,i) => `sw-a2-draft-${String(i*10+1).padStart(3,'0')}-${String(i*10+10).padStart(3,'0')}.js`) },
  { code: 'B1', prefix: 'sw-b1-', files: Array.from({length:10}, (_,i) => `sw-b1-draft-${String(i*10+1).padStart(3,'0')}-${String(i*10+10).padStart(3,'0')}.js`) }
];
const normalize = value => String(value).trim().replace(/\s+/g, ' ').toLocaleLowerCase('sw');
const catalog = {};
for (const level of levels) {
  const lessons = [];
  for (const file of level.files) {
    const source = fs.readFileSync(file, 'utf8');
    new vm.Script(source, { filename: file });
    const sandbox = { window: {} };
    vm.runInNewContext(source, sandbox, { timeout: 10000 });
    const batch = sandbox.window['LESSONS_' + level.code];
    assert.ok(Array.isArray(batch), file + ': lesson registry missing');
    assert.equal(batch.length, 10, file + ': expected ten lessons');
    lessons.push(...batch);
  }
  assert.equal(lessons.length, 100, level.code + ': expected 100 lessons');
  const ids = new Set();
  let vocabulary = 0, examples = 0, checks = 0;
  for (const lesson of lessons) {
    assert.match(lesson.id, new RegExp('^' + level.prefix + '\\d{3}$'));
    assert.ok(!ids.has(lesson.id), level.code + ': duplicate lesson ID ' + lesson.id);
    ids.add(lesson.id);
    assert.ok(typeof lesson.t === 'string' && lesson.t.trim(), lesson.id + ': title missing');
    assert.ok(Array.isArray(lesson.w) && lesson.w.length === 8, lesson.id + ': expected 8 vocabulary pairs');
    assert.ok(Array.isArray(lesson.s) && lesson.s.length === 4, lesson.id + ': expected 4 bilingual examples');
    assert.ok(Array.isArray(lesson.c) && lesson.c.length === 4, lesson.id + ': expected 4 checks');
    for (const [swahili, arabic] of lesson.w) {
      assert.ok(typeof swahili === 'string' && /[A-Za-z]/.test(swahili), lesson.id + ': Kiswahili vocabulary missing');
      assert.ok(typeof arabic === 'string' && /[\u0600-\u06FF]/.test(arabic), lesson.id + ': Arabic vocabulary missing');
    }
    for (const [arabic, swahili] of lesson.s) {
      assert.ok(typeof arabic === 'string' && /[\u0600-\u06FF]/.test(arabic), lesson.id + ': Arabic example missing');
      assert.ok(typeof swahili === 'string' && /[A-Za-z]/.test(swahili), lesson.id + ': Kiswahili example missing');
    }
    for (const q of lesson.c) {
      assert.ok(Array.isArray(q) && q.length === 4, lesson.id + ': malformed check');
      assert.ok(Array.isArray(q[1]) && q[1].length === 3 && new Set(q[1]).size === 3, lesson.id + ': invalid options');
      assert.ok(q[1].includes(q[2]), lesson.id + ': correct answer not in options');
      assert.ok(typeof q[3] === 'string' && q[3].trim(), lesson.id + ': explanation missing');
    }
    vocabulary += lesson.w.length;
    examples += lesson.s.length;
    checks += lesson.c.length;
  }
  assert.equal(vocabulary, 800, level.code + ': vocabulary total');
  assert.equal(examples, 400, level.code + ': example total');
  assert.equal(checks, 400, level.code + ': check total');
  catalog[level.code] = lessons;
  console.log('PASS — ' + level.code + ': 100 lessons, 800 vocabulary pairs, 400 examples, 400 explained checks.');
}

const exampleIndex = new Map();
const vocabularyIndex = new Map();
for (const [level, lessons] of Object.entries(catalog)) {
  for (const lesson of lessons) {
    for (const pair of lesson.s) {
      const key = normalize(pair[1]);
      const hits = exampleIndex.get(key) || [];
      hits.push(level + ':' + lesson.id);
      exampleIndex.set(key, hits);
    }
    for (const pair of lesson.w) {
      const key = normalize(pair[0]);
      const hits = vocabularyIndex.get(key) || [];
      hits.push(level + ':' + lesson.id);
      vocabularyIndex.set(key, hits);
    }
  }
}
const repeatedExamples = [...exampleIndex].filter(([,hits]) => new Set(hits.map(x => x.split(':')[0])).size > 1);
assert.equal(repeatedExamples.length, 0, 'Exact Kiswahili example sentences repeated across CEFR levels: ' + repeatedExamples.map(([s,h]) => s + ' [' + h.join(', ') + ']').join('; '));
const repeatedVocabulary = [...vocabularyIndex].filter(([,hits]) => new Set(hits.map(x => x.split(':')[0])).size > 1);
console.log('PASS — no exact Kiswahili example sentence is repeated across A1, A2 and B1.');
console.log('EDITORIAL REVIEW — ' + repeatedVocabulary.length + ' exact vocabulary terms recur across CEFR levels; review as intentional spaced repetition versus unnecessary duplication.');
console.log('DRAFT ONLY — B1 is not activated; specialist Kiswahili review and B2/C1 completion remain release gates.');
