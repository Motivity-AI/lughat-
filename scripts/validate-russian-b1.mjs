import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../ru-b1.js',import.meta.url),'utf8');
new vm.Script(source,{filename:'ru-b1.js'});
const sandbox={window:{}};vm.runInNewContext(source,sandbox,{timeout:3000});
const lessons=sandbox.window.LESSONS_B1;
assert.ok(Array.isArray(lessons),'Russian B1 must register LESSONS_B1');
assert.equal(lessons.length,10,'Russian B1 batch must contain exactly 10 lessons');
const ids=new Set();
for(const [i,lesson] of lessons.entries()){
 assert.equal(lesson.id,'ru-b1-'+String(i+1).padStart(3,'0'));assert.ok(!ids.has(lesson.id));ids.add(lesson.id);
 assert.ok(lesson.t&&lesson.t.trim());assert.equal(lesson.w.length,8);assert.equal(lesson.s.length,4);assert.equal(lesson.c.length,4);
 const words=lesson.w.map(x=>x[0].normalize('NFKC').toLocaleLowerCase('ru-RU'));assert.equal(new Set(words).size,words.length);
 for(const pair of lesson.s)assert.ok(/[\\u0600-\\u06FF]/.test(pair[0])&&/[\\u0400-\\u04FF]/.test(pair[1]),'Examples must be Arabic-first and Russian-second');
 for(const q of lesson.c){assert.ok(q[0]&&q[0].trim());assert.equal(q[1].length,3);assert.equal(new Set(q[1].map(x=>x.normalize('NFKC').trim().toLocaleLowerCase('ru-RU'))).size,3);assert.ok(q[1].includes(q[2]));assert.ok(q[3]&&q[3].trim());}
}
console.log('PASS — Russian B1 batch: 10 lessons, 80 vocabulary items, 40 bilingual examples, 40 explained questions.');
console.log('DRAFT — This is a 10/100 lesson foundation batch; native-speaker review and runtime integration remain required.');
