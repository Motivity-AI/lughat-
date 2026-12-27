import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../ru-b2.js',import.meta.url),'utf8');
new vm.Script(source,{filename:'ru-b2.js'});
const sandbox={window:{}};vm.runInNewContext(source,sandbox,{timeout:3000});
const lessons=sandbox.window.LESSONS_B2;
assert.ok(Array.isArray(lessons),'Russian B2 must register LESSONS_B2');
assert.equal(lessons.length,100,'Russian B2 draft batch must contain exactly 100 lessons');
const ids=new Set();
const titles=new Set();
for(const [i,lesson] of lessons.entries()){
 assert.equal(lesson.id,'ru-b2-'+String(i+1).padStart(3,'0'));assert.ok(!ids.has(lesson.id));ids.add(lesson.id);
 assert.ok(lesson.t&&lesson.t.trim());
 const title=lesson.t.normalize('NFKC').trim().toLocaleLowerCase('ru-RU');assert.ok(!titles.has(title),lesson.id+': duplicate bilingual lesson title');titles.add(title);assert.equal(lesson.w.length,8);assert.equal(lesson.s.length,4);assert.equal(lesson.c.length,4);
 const words=lesson.w.map(x=>x[0].normalize('NFKC').toLocaleLowerCase('ru-RU'));assert.equal(new Set(words).size,words.length);
 for(const pair of lesson.s)assert.ok(/[؀-ۿ]/.test(pair[0])&&/[Ѐ-ӿ]/.test(pair[1]),'Examples must be Arabic-first and Russian-second');
 for(const q of lesson.c){assert.ok(q[0]&&q[0].trim());assert.equal(q[1].length,3);assert.equal(new Set(q[1].map(x=>x.normalize('NFKC').trim().toLocaleLowerCase('ru-RU'))).size,3);assert.ok(q[1].includes(q[2]));assert.ok(q[3]&&q[3].trim());}
}
console.log('PASS — Russian B2 draft: 100 lessons, 800 vocabulary items, 400 bilingual examples, 400 explained questions.');
console.log('DRAFT — Native-speaker review and runtime integration remain required.');
