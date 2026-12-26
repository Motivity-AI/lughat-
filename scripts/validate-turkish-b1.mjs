import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../tr-b1.js',import.meta.url),'utf8');
new vm.Script(source,{filename:'tr-b1.js'});
const sandbox={window:{}};
vm.runInNewContext(source,sandbox,{timeout:3000});
const lessons=sandbox.window.LESSONS_B1;
assert.ok(Array.isArray(lessons),'Turkish B1 must register LESSONS_B1');
assert.equal(lessons.length,100,'Turkish B1 foundation batch must contain 100 lessons');
const ids=new Set();
for(const [i,lesson] of lessons.entries()){
 assert.equal(lesson.id,'tr-b1-'+String(i+1).padStart(3,'0'));
 assert.ok(!ids.has(lesson.id));ids.add(lesson.id);
 assert.ok(lesson.t&&lesson.t.trim());
 assert.ok(Array.isArray(lesson.w)&&lesson.w.length>=8);
 assert.ok(Array.isArray(lesson.s)&&lesson.s.length>=4);
 assert.ok(Array.isArray(lesson.c)&&lesson.c.length>=4);
 for(const pair of [...lesson.w,...lesson.s]) assert.ok(Array.isArray(pair)&&pair.length>=2&&pair.every(x=>typeof x==='string'&&x.trim()));
 for(const q of lesson.c){assert.ok(Array.isArray(q)&&q.length>=4);assert.ok(Array.isArray(q[1])&&q[1].length>=3);assert.ok(q[1].includes(q[2]));assert.ok(q[3]&&q[3].trim());}
}
console.log('Turkish B1 beta structural validation passed: '+lessons.length+' lessons');
