import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../conversation-outcomes.js',import.meta.url),'utf8');
const sandbox={window:{},Object,Number,String,Array,Set};
vm.runInNewContext(source,sandbox);
const evaluate=sandbox.window.LUGHAT_CONVERSATION_OUTCOMES.evaluateMission;
const cafe=evaluate('cafe',[
 {text:'I would like a coffee, please',intent:'request',wordCount:6},
 {text:'A large coffee without sugar, please',intent:'request',wordCount:7}
]);
assert.equal(cafe.total,2);
assert.equal(cafe.achievedCount,2);
assert.equal(cafe.percentage,100);
assert.ok(cafe.goals.every(goal=>goal.achieved));
const hotel=evaluate('hotel',[
 {text:'Could I change my room, please?',intent:'request',wordCount:6},
 {text:'Tomorrow for two nights',intent:'statement',wordCount:4}
]);
assert.equal(hotel.achievedCount,2);
const issue=evaluate('resolve-issue',[
 {text:'There is a problem with the booking',intent:'statement',wordCount:7},
 {text:'Could you replace it, please?',intent:'request',wordCount:5}
]);
assert.equal(issue.achievedCount,2);
const meeting=evaluate('work-meeting',[
 {text:'I suggest a new plan for the team',intent:'statement',wordCount:8},
 {text:'What is the next step and deadline?',intent:'question',wordCount:7}
]);
assert.equal(meeting.achievedCount,2);
const none=evaluate('introduce',[]);
assert.equal(none.achievedCount,0);
assert.equal(none.total,2);
const bounded=evaluate('phone-call',Array.from({length:20},()=>({text:'hello',intent:'statement',wordCount:1})));
assert.equal(bounded.achievedCount,0);
assert.equal(bounded.total,2);
const unknown=evaluate('unknown',[{text:'Please help me',intent:'request',wordCount:3}]);
assert.equal(unknown.total,0);
console.log('Conversation mission outcomes: scenario goals, evidence hints, bounded context and unknown scenarios passed.');
