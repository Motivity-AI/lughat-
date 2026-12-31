import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../adaptive-weekly.js',import.meta.url),'utf8');
const sandbox={window:{},Date,Math,Number,Array,Object};
vm.runInNewContext(source,sandbox);
const summarize=sandbox.window.LUGHAT_ADAPTIVE_WEEKLY.summarize;
const now=Date.UTC(2026,11,31,12);
const day=24*60*60*1000;
let result=summarize([],now);
assert.equal(result.goal,3);
assert.equal(result.sessions,0);
assert.equal(result.remaining,3);
assert.equal(result.progressPercent,0);
assert.equal(result.accuracy,null);
result=summarize([
 {finishedAt:now-6*day,attempts:4,correct:2},
 {finishedAt:now-2*day,attempts:6,correct:6},
 {finishedAt:now,attempts:2,correct:1},
 {finishedAt:now+1,attempts:8,correct:8},
 {finishedAt:now-8*day,attempts:8,correct:8},
 {finishedAt:now-1,attempts:0,correct:0},
 {finishedAt:now-1,attempts:2,correct:3}
],now);
assert.equal(result.sessions,3,'only valid sessions inside the rolling seven-day window count');
assert.equal(result.attempts,12);
assert.equal(result.correct,9);
assert.equal(result.accuracy,75,'accuracy must be weighted by answers, not averaged by session');
assert.equal(result.remaining,0);
assert.equal(result.progressPercent,100);
assert.equal(result.complete,true);
result=summarize(Array.from({length:8},(_,i)=>({finishedAt:now-i,attempts:1,correct:1})),now);
assert.equal(result.sessions,8);
assert.equal(result.progressPercent,100,'progress display must never exceed 100 percent');
assert.equal(result.remaining,0);
assert.equal(summarize(null,now).sessions,0);
console.log('Adaptive weekly practice goal: rolling window, validation, weighted accuracy and capped progress passed.');
