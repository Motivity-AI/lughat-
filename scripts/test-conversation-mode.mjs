import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../conversation-mode.js',import.meta.url),'utf8');
const sandbox={window:{},Object,Array,String};
vm.runInNewContext(source,sandbox);
const mode=sandbox.window.LUGHAT_CONVERSATION_MODE;
assert.equal(mode.personas.length,4);
assert.deepEqual(Array.from(mode.personas,item=>item.id),['friend','receptionist','manager','support']);
assert.equal(mode.difficulties.length,3);
assert.equal(mode.difficulty('guided').showChoices,true);
assert.equal(mode.difficulty('balanced').showChoices,true);
assert.equal(mode.difficulty('immersive').showChoices,false);
assert.match(mode.difficulty('guided').helper,/تلميح/);
assert.equal(mode.difficulty('balanced').helper,'');
assert.match(mode.difficulty('immersive').helper,/دون الاستعانة/);
assert.equal(mode.persona('unknown').id,'friend');
assert.equal(mode.difficulty('unknown').id,'balanced');
assert.match(mode.coachingNote('manager','immersive'),/مدير عمل/);
assert.match(mode.coachingNote('manager','immersive'),/دون خيارات جاهزة/);
assert.match(mode.coachingNote('support','guided'),/موظف خدمة عملاء/);
for (const role of ['friend','receptionist','manager','support']) {
  const task=mode.mission(role,'balanced');
  assert.ok(task.title.length>4, role+' mission title missing');
  assert.ok(task.text.length>30, role+' mission detail missing');
  assert.ok(task.approach.length>10, role+' approach missing');
}
assert.match(mode.mission('manager','immersive').approach,/دون خيارات جاهزة/);
assert.match(mode.mission('friend','guided').approach,/استعن بالتلميح/);
assert.equal(Object.isFrozen(mode.mission('support','balanced')),true);
for (const role of ['friend','receptionist','manager','support']) {
  const task=mode.mission(role,'balanced');
  assert.ok(task.title.length>4, role+' mission title missing');
  assert.ok(task.text.length>30, role+' mission detail missing');
  assert.ok(task.approach.length>10, role+' approach missing');
}
assert.match(mode.mission('manager','immersive').approach,/دون خيارات جاهزة/);
assert.match(mode.mission('friend','guided').approach,/استعن بالتلميح/);
assert.equal(Object.isFrozen(mode.mission('support','balanced')),true);
for (const language of ['en','es','it','fr','de','ru','tr','ar','sw']) {
  for (const role of ['friend','receptionist','manager','support']) {
    const voice=mode.dialogue(role,language);
    assert.ok(voice.label.length>1, role+' label missing in '+language);
    assert.ok(voice.opening.length>8, role+' opening missing in '+language);
  }
}
assert.equal(mode.dialogue('manager','unknown').label,'Manager');
assert.match(mode.dialogue('support','ar').opening,/مساعدتك/);

for (const language of ['en','es','it','fr','de','ru','tr','ar','sw']) {
  for (const role of ['friend','receptionist','manager','support']) {
    for (const intent of ['thanks','question','request','negative']) {
      const prompt=mode.reactionPrompt(role,intent,language);
      assert.ok(prompt.length>12, role+' '+intent+' reaction missing in '+language);
    }
  }
}
assert.match(mode.reactionPrompt('manager','request','en'),/next step/);
assert.match(mode.reactionPrompt('support','thanks','ar'),/المشكلة/);
assert.equal(mode.reactionPrompt('unknown','unknown','xx'),'');

console.log('Conversation roleplay modes: persona safety, difficulty modes and contextual coaching passed.');
