import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../conversation-practice.js',import.meta.url),'utf8');
const sandbox={window:{},Object,String,Array};
vm.runInNewContext(source,sandbox);
const practice=sandbox.window.LUGHAT_CONVERSATION_PRACTICE;
const drills=practice.buildDrills({goals:[
 {id:'place-order',label:'اطلب بوضوح',hint:'استخدم طلباً مهذباً.',achieved:false},
 {id:'customize-order',label:'حدد تفضيلاً',hint:'أضف تفصيلاً.',achieved:true},
 {id:'clarify',label:'اطلب توضيحاً',achieved:false}
]});
assert.equal(drills.length,2);
assert.deepEqual(drills.map(item=>item.id),['place-order','clarify']);
assert.equal(practice.buildDrills(null).length,0);
const short=practice.assessAttempt('I want');
assert.equal(short.ready,false);
assert.equal(short.wordCount,2);
const valid=practice.assessAttempt('I would like coffee please','confident');
assert.equal(valid.ready,true);
assert.equal(valid.wordCount,5);
assert.equal(valid.reflection,'confident');
assert.match(valid.reflectionFeedback,/واثق/);
const arabic=practice.assessAttempt('أريد قهوة من فضلك','partly');
assert.equal(arabic.ready,true);
assert.equal(arabic.wordCount,4);
assert.match(arabic.reflectionFeedback,/تحسينه/);
const unsure=practice.assessAttempt('I need some help','unsure');
assert.match(unsure.reflectionFeedback,/التلميح/);
const invalid=practice.assessAttempt('I need help','unknown');
assert.equal(invalid.reflection,'partly');
const empty=practice.assessAttempt('');
assert.equal(empty.ready,false);
console.log('Targeted Conversation Lab practice: unmet-goal selection, multilingual word counting and learner self-reflection passed.');
