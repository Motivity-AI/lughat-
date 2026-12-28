import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
function load(file){
 const source=fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');
 new vm.Script(source,{filename:file});
 const sandbox={window:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 return sandbox.window.LESSONS_C1;
}
const first=load('sw-c1-draft-001-010.js');
const second=load('sw-c1-draft-011-020.js');
assert.equal(first.length,10);assert.equal(second.length,10);
const vocab=new Map(),examples=new Map();
for(const [batch,lessons] of [['001-010',first],['011-020',second]]){
 for(const lesson of lessons){
  for(const [sw] of lesson.w){
   const key=sw.normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('sw');
   if(!vocab.has(key))vocab.set(key,[]);
   vocab.get(key).push(batch+':'+lesson.id);
  }
  for(const [,sw] of lesson.s){
   const key=sw.normalize('NFKC').trim().replace(/\s+/g,' ').replace(/[.!?؟،,:;]+$/u,'').toLocaleLowerCase('sw');
   if(!examples.has(key))examples.set(key,[]);
   examples.get(key).push(batch+':'+lesson.id);
  }
 }
}
const repeatedVocab=[...vocab].filter(([,where])=>where.length>1);
const repeatedExamples=[...examples].filter(([,where])=>where.length>1);
assert.equal(repeatedExamples.length,0,'Exact Kiswahili example sentences repeat across C1 batches: '+JSON.stringify(repeatedExamples.slice(0,10)));
console.log('PASS — C1 batches 001–020 have no repeated normalized example sentences.');
console.log('Vocabulary recycling for editorial review: '+repeatedVocab.length+' repeated terms across the two batches.');
if(repeatedVocab.length) console.log(JSON.stringify(repeatedVocab.slice(0,20)));
