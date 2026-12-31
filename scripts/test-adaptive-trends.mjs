import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../adaptive-trends.js',import.meta.url),'utf8');
const sandbox={window:{},Math,Number,Array};
vm.runInNewContext(source,sandbox);
const summarize=sandbox.window.LUGHAT_ADAPTIVE_TRENDS.summarize;
let result=summarize([{attempts:3,correct:3}]);
assert.equal(result.ready,false,'one session is not enough to claim a trend');
assert.equal(result.overallAccuracy,100);
result=summarize([
 {attempts:5,correct:2},{attempts:5,correct:3},
 {attempts:5,correct:4},{attempts:5,correct:5}
]);
assert.equal(result.ready,true);
assert.equal(result.totalAttempts,20);
assert.equal(result.overallAccuracy,70);
assert.equal(result.changePoints,40);
assert.equal(result.trend,'up');
result=summarize([
 {attempts:5,correct:5},{attempts:5,correct:4},
 {attempts:5,correct:2},{attempts:5,correct:1}
]);
assert.equal(result.changePoints,-60);
assert.equal(result.trend,'down');
result=summarize([
 {attempts:4,correct:2},{attempts:4,correct:2},
 {attempts:4,correct:2},{attempts:4,correct:2}
]);
assert.equal(result.trend,'steady');
assert.equal(summarize([{attempts:0,correct:0},{attempts:3,correct:4}]).sessionCount,0);
assert.equal(summarize(Array.from({length:40},()=>({attempts:1,correct:1}))).recent.length,8);
console.log('Adaptive progress trends: sample thresholds, weighted accuracy, direction, invalid rows and bounded display passed.');
