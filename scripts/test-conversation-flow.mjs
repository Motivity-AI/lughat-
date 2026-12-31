import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../conversation-flow.js',import.meta.url),'utf8');
const sandbox={window:{},Object,Array,String,Math};
vm.runInNewContext(source,sandbox);
const flow=sandbox.window.LUGHAT_CONVERSATION_FLOW;
assert.equal(flow.resolve({scenarioId:'hotel',personaId:'receptionist',intent:'request'}).group,'service');
assert.equal(flow.resolve({scenarioId:'airport',personaId:'friend',intent:'statement'}).group,'travel');
assert.equal(flow.resolve({scenarioId:'work-meeting',personaId:'manager',intent:'negative'}).group,'work');
assert.equal(flow.resolve({scenarioId:'unknown',personaId:'support',intent:'question'}).group,'support');
assert.equal(flow.resolve({scenarioId:'cafe',personaId:'receptionist',intent:'statement'}).promptIntent,'request');
assert.equal(flow.resolve({scenarioId:'work-meeting',personaId:'manager',intent:'statement'}).promptIntent,'request');
for(const persona of ['friend','receptionist','manager','support'])for(const intent of flow.intents){const r=flow.resolve({scenarioId:'hotel',personaId:persona,intent});assert.ok(flow.intents.includes(r.promptIntent));assert.ok(r.focus.length>10);assert.equal(r.persona,persona);}
assert.equal(flow.resolve({scenarioId:'cafe',personaId:'friend',intent:'statement',history:[{promptIntent:'question'}]}).promptIntent,'request');
assert.equal(flow.resolve({scenarioId:'support',personaId:'support',intent:'request',history:Array.from({length:30},()=>({promptIntent:'question'}))}).turn,8);
assert.equal(flow.resolve({personaId:'bad',intent:'bad'}).persona,'friend');
console.log('Adaptive Conversation Lab paths passed.');