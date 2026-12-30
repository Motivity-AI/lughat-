import fs from 'node:fs';
import assert from 'node:assert/strict';

const file='android/variables.gradle';
assert.ok(fs.existsSync(file),'Generated Android variables.gradle is missing; run cap add/sync first.');
const source=fs.readFileSync(file,'utf8');
const read=(name)=>{const match=source.match(new RegExp('\\b'+name+'\\s*=\\s*(\\d+)'));return match?Number(match[1]):null};
const compile=read('compileSdkVersion');
const target=read('targetSdkVersion')??compile;
assert.ok(compile!==null,'compileSdkVersion must be explicit in android/variables.gradle.');
assert.ok(target!==null,'targetSdkVersion must be explicit or inferred from compileSdkVersion.');
assert.ok(compile>=36,'Google Play submission requires Android API 36 or higher; compileSdkVersion is '+compile+'.');
assert.ok(target>=36,'Google Play submission requires Android API 36 or higher; effective targetSdkVersion is '+target+'.');
assert.ok(compile>=target,'compileSdkVersion must not be lower than targetSdkVersion.');
console.log('PASS — Android compileSdkVersion '+compile+', effective targetSdkVersion '+target+' satisfy Google Play API 36+ submission policy.');
