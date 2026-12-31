import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const window={};
vm.runInNewContext(fs.readFileSync(new URL('../adaptive-coach.js',import.meta.url),'utf8'),{window,Date,Set,Object,Array,Number,String,Math});
const analyze=window.LUGHAT_ADAPTIVE_COACH.analyze;
const lessons=[{id:'a1-1'},{id:'a1-2'}];
const plan=analyze({today:100,lessons,state:{done:['a1-1'],mistakes:[],srs:{
  hello:{ar:'مرحبا',due:99,box:1,stats:{attempts:4,correct:1,wrong:3,recentMs:[3000,5000]}},
  book:{ar:'كتاب',due:110,box:2,stats:{attempts:3,correct:3,wrong:0,recentMs:[2000,2500]}}
}}});
assert.equal(plan.kind,'weak');
assert.equal(plan.focus.word,'hello');
assert.equal(plan.dueCount,1);
assert.equal(plan.accuracy,57);
assert.equal(plan.nextLesson.id,'a1-2');
assert.equal(plan.sessionSize,1,'weak-vocabulary sessions must be short and bounded');
const mistakePlan=analyze({today:100,lessons,state:{mistakes:Array.from({length:10},(_,id)=>({id})),srs:{}}});
assert.equal(mistakePlan.kind,'mistakes');
assert.equal(mistakePlan.sessionSize,6,'mistake sessions must cap the first practice block at six');
const duePlan=analyze({today:100,lessons:[{id:'done'}],state:{done:['done'],srs:Object.fromEntries(Array.from({length:12},(_,i)=>['word'+i,{due:100+i,stats:{attempts:1,correct:1}}]))}});
assert.equal(duePlan.kind,'srs');
assert.equal(duePlan.sessionSize,8,'due-review sessions must cap the first block at eight');
const completePlan=analyze({today:100,lessons:[{id:'done'}],state:{done:['done']}});
assert.equal(completePlan.kind,'complete');
assert.equal(completePlan.sessionSize,0);
const freshPlan=analyze({today:100,lessons:[{id:'next'}],state:{}});
assert.equal(freshPlan.kind,'lesson');
assert.equal(freshPlan.sessionSize,0);
console.log('Adaptive coach analysis: priority, accuracy, due reviews, next lesson, completion and focused session sizing passed.');
