import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
const pkg=JSON.parse(await readFile('package.json','utf8'));
const config=JSON.parse(await readFile('capacitor.config.json','utf8'));
const catalogue=JSON.parse(await readFile('www/languages.json','utf8'));
const html=await readFile('www/index.html','utf8');
assert.equal(config.appId,'com.motivity.lughatglobal');
assert.equal(config.appName,'LUGHAT GLOBAL');
assert.equal(config.webDir,'www');
assert.equal(pkg.dependencies['@capacitor/core'],'9.0.0');
assert.equal(pkg.dependencies['@capacitor/android'],'9.0.0');
assert.equal(pkg.dependencies['@capacitor/ios'],'9.0.0');
assert.equal(pkg.dependencies['@capacitor-community/speech-recognition'],'9.0.0');
assert.equal(pkg.dependencies['@capgo/capacitor-printer'],'9.0.2');
assert.ok(pkg.devDependencies.esbuild,'Mobile speech bridge bundler must be installed.');
assert.equal(pkg.devDependencies['@capawesome/capacitor-assets'],'5.0.1');
assert.ok((await stat('assets/logo.svg')).isFile(),'Branded native icon source must be present.');
assert.equal(pkg.devDependencies['@capacitor/cli'],'9.0.0');
assert.ok(html.includes('async export(){'),'Learner backup export must remain available.');
assert.ok(html.includes('const states={}'),'Full multi-language backup must be generated.');
assert.ok(html.includes('payload.states[ACTIVE_LANGUAGE]'),'Full multi-language restore must reactivate the current language state.');
assert.ok(html.includes('navigator.share'),'Native backup sharing must be available when supported.');
assert.ok(html.includes('LUGHAT_NATIVE_SPEECH_READY'),'Native speech bridge must be loaded for mobile.');
assert.ok(html.includes('async function nativeMic'),'Native speech recognition fallback must remain integrated.');
assert.ok(html.includes('LUGHAT_NATIVE_PRINTER'),'Native print integration must remain available.');
assert.ok(html.includes('printer.printWebView()'),'Certificate printing must use the native print dialog.');
assert.ok((await stat('www/native-speech.js')).isFile(),'Native speech plugin bundle must be included.');
assert.ok(html.includes("e.target.id==='imp'"),'Learner backup import control must remain available.');
assert.ok(html.includes('readAsText(f)'),'Learner backup JSON file reader must remain available.');
assert.ok(html.includes('LUGHAT_LEARNER_STORE'),'Per-language learner storage must remain available.');
let count=0;
for(const language of catalogue.languages)for(const file of Object.values(language.courseFiles||{})){
 assert.ok((await stat(path.join('www',file)).catch(()=>null))?.isFile(),'Missing course file: '+file);count++;
}
for(const file of ['verify.html','manifest.webmanifest','icon.svg','certificates/registry.json'])
 assert.ok((await stat(path.join('www',file))).isFile(),'Missing asset: '+file);
console.log('PASS — '+catalogue.languages.length+' languages, '+count+' course files, learner backup/restore and certificate assets packaged.');
