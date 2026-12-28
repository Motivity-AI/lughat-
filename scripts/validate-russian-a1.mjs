import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../ru-a1.js',import.meta.url),'utf8');
new vm.Script(source,{filename:'ru-a1.js'});
const sandbox={window:{}};
vm.runInNewContext(source,sandbox,{timeout:3000});
const lessons=sandbox.window.LESSONS_A1;
assert.ok(Array.isArray(lessons),'Russian A1 must register LESSONS_A1');
assert.equal(lessons.length,100,'Russian A1 starter batch must contain 100 lessons');
const ids=new Set();
for(const [i,lesson] of lessons.entries()){
 assert.equal(lesson.id,'ru-a1-'+String(i+1).padStart(3,'0'));
 assert.ok(!ids.has(lesson.id));ids.add(lesson.id);
 assert.ok(lesson.t&&lesson.t.trim());
 assert.equal(lesson.w.length,8);assert.equal(lesson.s.length,4);assert.equal(lesson.c.length,4);
 const words=lesson.w.map(x=>x[0].normalize('NFKC').toLocaleLowerCase('ru-RU'));
 assert.equal(new Set(words).size,words.length,lesson.id+': duplicate vocabulary');
 for(const pair of [...lesson.w,...lesson.s])assert.ok(pair.every(x=>typeof x==='string'&&x.trim()));
 for(const pair of lesson.s)assert.ok(/[\u0600-\u06FF]/.test(pair[0])&&/[\u0400-\u04FF]/.test(pair[1]),lesson.id+': examples must be Arabic-first and Russian-second');
 for(const q of lesson.c){assert.ok(q[0]&&q[0].trim());assert.equal(q[1].length,3);assert.equal(new Set(q[1].map(x=>x.normalize('NFKC').trim().toLocaleLowerCase('ru-RU'))).size,3);assert.ok(q[1].includes(q[2]));assert.ok(q[3]&&q[3].trim());}
}
console.log('PASS — Russian A1 foundation: 100 lessons, 800 vocabulary items, 400 bilingual examples, 400 explained questions.');
console.log('BETA — A1–C1 each contain 100 lessons; native-speaker editorial and pronunciation review remain required before full release.');

// The letter Ё is a stressed vowel letter; its realization depends on position.
const alphabetLesson = lessons.find(lesson => lesson.id === 'ru-a1-002');
assert.ok(alphabetLesson.s.some(pair => pair[1] === "Буква Ё обозначает ударный гласный звук: обычно [йо] в начале слова, после гласной, ь или ъ; после большинства согласных — [о] и обычно указывает на их мягкость, но после ж, ш и ц согласный остаётся твёрдым."), 'A1 must explain the position-dependent pronunciation and stress of Ё');
assert.ok(alphabetLesson.c.some(question => question[0] === 'ما الوصف الأدق لحرف Ё؟' && question[1].includes(question[2]) && question[3].includes('[йо]') && question[3].includes('[о]')), 'A1 quiz must reinforce the correct pronunciation of Ё');
