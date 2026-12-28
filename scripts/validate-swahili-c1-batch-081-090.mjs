import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const file = 'sw-c1-draft-081-090.js';
const source = fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
new vm.Script(source, { filename: file });
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { timeout: 5000 });
const lessons = sandbox.window.LESSONS_C1;
assert.ok(Array.isArray(lessons), 'LESSONS_C1 missing');
assert.equal(lessons.length, 10, 'expected ten lessons');
const vocab = new Set();
const examples = new Set();
const prompts = new Set();
const questionSignatures = new Set();
const normalize = value => String(value).normalize('NFKC').trim().replace(/\\s+/g, ' ').toLocaleLowerCase('sw');
const hasArabic = value => /[\\u0600-\\u06FF]/u.test(value);

for (let i = 0; i < lessons.length; i++) {
  const lesson = lessons[i];
  assert.equal(lesson.id, 'sw-c1-' + String(i + 81).padStart(3, '0'));
  assert.ok(typeof lesson.t === 'string' && lesson.t.length >= 20);
  assert.equal(lesson.w.length, 8);
  assert.equal(lesson.s.length, 4);
  assert.equal(lesson.c.length, 4);
  for (const [sw, ar] of lesson.w) {
    assert.ok(/[A-Za-z]/.test(sw) && hasArabic(ar));
    const key = normalize(sw);
    assert.ok(!vocab.has(key), 'duplicate vocabulary: ' + sw);
    vocab.add(key);
  }
  for (const [ar, sw] of lesson.s) {
    assert.ok(hasArabic(ar) && /[A-Za-z]/.test(sw));
    const key = normalize(sw);
    assert.ok(!examples.has(key), 'duplicate example: ' + sw);
    examples.add(key);
  }
  for (const [prompt, options, answer, explanation] of lesson.c) {
    assert.ok(typeof prompt === 'string' && prompt.trim().length >= 10);
    assert.ok(!prompt.includes('أي مبدأ يرتبط بالدرس'), 'generic template question: ' + prompt);
    const promptKey = normalize(prompt);
    assert.ok(!prompts.has(promptKey), 'repeated question prompt: ' + prompt);
    prompts.add(promptKey);
    assert.ok(Array.isArray(options) && options.length === 3);
    assert.ok(options.every(option => typeof option === 'string' && option.trim()));
    assert.equal(new Set(options.map(normalize)).size, 3, 'duplicate answer options: ' + prompt);
    assert.ok(typeof answer === 'string' && options.includes(answer), 'correct answer missing from options: ' + prompt);
    assert.ok(typeof explanation === 'string' && hasArabic(explanation) && explanation.trim().length >= 30);
    const signature = promptKey + '|' + options.map(normalize).sort().join('|');
    assert.ok(!questionSignatures.has(signature), 'duplicate question signature: ' + prompt);
    questionSignatures.add(signature);
  }
}
assert.equal(vocab.size, 80);
assert.equal(examples.size, 40);
assert.equal(prompts.size, 40);
console.log('PASS — Kiswahili C1 081–090: 10 lessons, 80 vocabulary pairs, 40 bilingual examples and 40 distinct, valid, explained assessment questions.');
console.log('DRAFT ONLY — specialist editorial review and speech QA remain required.');
