import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../ru-c1.js',import.meta.url),'utf8');
new vm.Script(source,{filename:'ru-c1.js'});
const sandbox={window:{}};vm.runInNewContext(source,sandbox,{timeout:3000});
const lessons=sandbox.window.LESSONS_C1;
assert.ok(Array.isArray(lessons),'Russian C1 must register LESSONS_C1');
assert.equal(lessons.length,100,'Russian C1 foundation batch must contain exactly 100 lessons');
for(const [i,lesson] of lessons.entries()){
 assert.equal(lesson.id,'ru-c1-'+String(i+1).padStart(3,'0'));assert.ok(lesson.t&&lesson.t.trim());assert.equal(lesson.w.length,8);assert.equal(lesson.s.length,4);assert.equal(lesson.c.length,4);
 assert.equal(new Set(lesson.w.map(x=>x[0].normalize('NFKC').toLocaleLowerCase('ru-RU'))).size,8);
 for(const pair of lesson.s)assert.ok(/[؀-ۿ]/.test(pair[0])&&/[Ѐ-ӿ]/.test(pair[1]));
 for(const q of lesson.c){assert.ok(q[0]&&q[0].trim());assert.equal(q[1].length,3);assert.equal(new Set(q[1].map(x=>x.normalize('NFKC').trim().toLocaleLowerCase('ru-RU'))).size,3);assert.ok(q[1].includes(q[2]));assert.ok(q[3]&&q[3].trim());}
}
console.log('PASS — Russian C1 draft: 100 lessons, 800 vocabulary items, 400 bilingual examples, 400 explained questions.');
console.log('BETA — structural checks pass; native-speaker editorial and pronunciation review remain required.');
