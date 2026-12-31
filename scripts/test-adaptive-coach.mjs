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
const mistakePlan=analyze({today:100,lessons,state:{mistakes:[{id:'x'}],srs:{}}});
assert.equal(mistakePlan.kind,'mistakes');
const duePlan=analyze({today:100,lessons:[{id:'done'}],state:{done:['done'],srs:{hello:{due:100,stats:{attempts:1,correct:1}}}}});
assert.equal(duePlan.kind,'srs');
const completePlan=analyze({today:100,lessons:[{id:'done'}],state:{done:['done']}});
assert.equal(completePlan.kind,'complete');
const freshPlan=analyze({today:100,lessons:[{id:'next'}],state:{}});
assert.equal(freshPlan.kind,'lesson');
console.log('Adaptive coach analysis: priority, accuracy, due reviews, next lesson and completion passed.');
