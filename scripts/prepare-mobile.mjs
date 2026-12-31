import { cp, mkdir, readFile, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=path.join(root,'www');
const readJson=async file=>JSON.parse(await readFile(path.join(root,file),'utf8'));
const required=['index.html','styles.css','verify.html','manifest.webmanifest','sw.js','icon.svg','languages.json','course-registry.js','course-session.js','learner-store.js','backup-integrity.js','locale-core.js','language-runtime.js','placement-engine.js','speech-engine.js','certificates/registry.json'];
const catalogue=await readJson('languages.json');
if(!Array.isArray(catalogue.languages)||!catalogue.languages.length)throw new Error('languages.json has no language catalogue');
for(const language of catalogue.languages){
 for(const [level,file] of Object.entries(language.courseFiles||{})){
  if(!file||path.isAbsolute(file)||file.includes('..'))throw new Error('Unsafe course path: '+language.code+' '+level);
  required.push(file);
 }
}
const files=[...new Set(required)];
for(const file of files){const info=await stat(path.join(root,file)).catch(()=>null);if(!info?.isFile())throw new Error('Missing mobile asset: '+file);}
await rm(output,{recursive:true,force:true});await mkdir(output,{recursive:true});
for(const file of files){const dest=path.join(output,file);await mkdir(path.dirname(dest),{recursive:true});await cp(path.join(root,file),dest);}
await build({entryPoints:[path.join(root,'mobile/native-speech-entry.js')],outfile:path.join(output,'native-speech.js'),bundle:true,platform:'browser',format:'iife',target:'es2020'});
console.log('Prepared LUGHAT GLOBAL mobile bundle: '+(files.length+1)+' files, '+catalogue.languages.length+' languages, including the native speech bridge.');
