import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const batches=['001-010','011-020','021-030'];
function load(batch){
 const file='sw-c1-draft-'+batch+'.js';
 const source=fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');
 new vm.Script(source,{filename:file});
 const sandbox={window:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 return sandbox.window.LESSONS_C1;
}
const vocab=new Map(),examples=new Map();
let lessonCount=0;
for(let b=0;b<batches.length;b++){
 const lessons=load(batches[b]);assert.equal(lessons.length,10);
 for(let i=0;i<lessons.length;i++){
  const expected=String(b*10+i+1).padStart(3,'0');
  assert.equal(lessons[i].id,'sw-c1-'+expected);
  lessonCount++;
  for(const [sw] of lessons[i].w){
   const key=sw.normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('sw');
   if(!vocab.has(key))vocab.set(key,[]);
   vocab.get(key).push(batches[b]+':'+lessons[i].id);
  }
  for(const [,sw] of lessons[i].s){
   const key=sw.normalize('NFKC').trim().replace(/\s+/g,' ').replace(/[.!?؟،,:;]+$/u,'').toLocaleLowerCase('sw');
   if(!examples.has(key))examples.set(key,[]);
   examples.get(key).push(batches[b]+':'+lessons[i].id);
  }
 }
}
const repeatedVocab=[...vocab].filter(([,where])=>where.length>1);
const repeatedExamples=[...examples].filter(([,where])=>where.length>1);
assert.equal(lessonCount,30);
assert.equal(repeatedExamples.length,0,'Repeated C1 examples: '+JSON.stringify(repeatedExamples.slice(0,10)));
console.log('PASS — C1 batches 001–030: 30 lessons, '+vocab.size+' distinct vocabulary forms, no repeated normalized example sentences.');
console.log('EDITORIAL REVIEW — '+repeatedVocab.length+' repeated vocabulary groups across C1 batches; assess intentional spaced recycling.');
