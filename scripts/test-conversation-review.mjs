import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../conversation-review.js',import.meta.url),'utf8');
const sandbox={window:{},Object,Number,String,Array,Set};
vm.runInNewContext(source,sandbox);
const summarize=sandbox.window.LUGHAT_CONVERSATION_REVIEW.summarize;
const mixed=summarize([
 {text:'Hello there',wordCount:2,intent:'statement'},
 {text:'Could you help me?',wordCount:4,intent:'request'},
 {text:'When can we meet?',wordCount:5,intent:'question'},
 {text:'Thank you very much',wordCount:4,intent:'thanks'}
]);
assert.equal(mixed.turns,4);
assert.equal(mixed.totalWords,15);
assert.equal(mixed.averageWords,3.8);
assert.equal(mixed.intentCount,4);
assert.equal(mixed.longerReplies,3);
assert.match(mixed.feedback,/تنوعت وظائف ردودك/);
const bounded=summarize(Array.from({length:12},(_,i)=>({text:'A valid reply',wordCount:5,intent:'statement'})));
assert.equal(bounded.turns,8);
assert.equal(bounded.totalWords,40);
assert.equal(bounded.intentCount,1);
assert.match(bounded.feedback,/ردود مكتملة/);
const empty=summarize(null);
assert.deepEqual({...empty},{turns:0,totalWords:0,averageWords:0,intentCount:0,longerReplies:0,feedback:'ابدأ بإجابات قصيرة واضحة، ثم أضف تفصيلاً واحداً في كل دور.'});
const invalid=summarize([{text:' ',wordCount:50,intent:'question'},{text:'Useful reply',wordCount:999,intent:'unexpected'}]);
assert.equal(invalid.turns,1);
assert.equal(invalid.totalWords,100);
assert.equal(invalid.intentCount,1);
console.log('Conversation debrief: metrics, intent variety, bounded history and empty/invalid input passed.');
