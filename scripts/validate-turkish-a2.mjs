import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../tr-a2.js',import.meta.url),'utf8');
new vm.Script(source,{filename:'tr-a2.js'});
const sandbox={window:{}};
vm.runInNewContext(source,sandbox,{timeout:3000});
const lessons=sandbox.window.LESSONS_A2;
assert.ok(Array.isArray(lessons),'Turkish A2 must register LESSONS_A2');
assert.equal(lessons.length,100,'A2 foundation batch must contain 100 lessons');
const ids=new Set();
for(const [i,lesson] of lessons.entries()){
 assert.equal(lesson.id,'tr-a2-'+String(i+1).padStart(3,'0'));
 assert.ok(!ids.has(lesson.id));ids.add(lesson.id);
 assert.ok(lesson.t&&lesson.t.trim());
 assert.ok(Array.isArray(lesson.w)&&lesson.w.length>=8);
 assert.ok(Array.isArray(lesson.s)&&lesson.s.length>=4);
 assert.ok(Array.isArray(lesson.c)&&lesson.c.length>=4);
 const words=lesson.w.map(x=>x[0].normalize('NFKC').toLocaleLowerCase('tr-TR').trim());
 assert.equal(new Set(words).size,words.length,lesson.id+': repeated vocabulary');
 for(const pair of [...lesson.w,...lesson.s]) assert.ok(Array.isArray(pair)&&pair.length>=2&&pair.every(x=>typeof x==='string'&&x.trim()));
 for(const q of lesson.c){
  assert.ok(q[0]&&q[0].trim());assert.equal(q[1].length,3);
  assert.equal(new Set(q[1].map(x=>x.normalize('NFKC').toLocaleLowerCase('tr-TR'))).size,3);
  assert.ok(q[1].includes(q[2]));assert.ok(q[3]&&q[3].trim());
 }
}
const normalizeEditorial = value => String(value || '').normalize('NFKC').toLocaleLowerCase('tr-TR').replace(/[\\s\\p{P}]+/gu, ' ').trim();
const countDuplicates = values => {
 const counts = new Map();
 for (const value of values) {
  const key = normalizeEditorial(value);
  if (key) counts.set(key, (counts.get(key) || 0) + 1);
 }
 return [...counts.values()].filter(count => count > 1).length;
};
assert.equal(countDuplicates(lessons.map(lesson => lesson.t)), 0, 'Turkish A2 must not repeat lesson titles');
assert.equal(countDuplicates(lessons.flatMap(lesson => lesson.s.map(pair => pair[1]))), 0, 'Turkish A2 must not repeat target-language example sentences');
assert.equal(countDuplicates(lessons.flatMap(lesson => lesson.c.map(question => question[0]))), 0, 'Turkish A2 must not repeat assessment question stems');
console.log('PASS — Turkish A2 foundation batch: 100 lessons; '+lessons.reduce((n,x)=>n+x.w.length,0)+' vocabulary items; '+lessons.reduce((n,x)=>n+x.c.length,0)+' explained practice questions.');
console.log('STRUCTURAL PASS — native-speaker editorial review is still recommended.');
