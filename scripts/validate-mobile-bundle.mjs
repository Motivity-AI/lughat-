import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const web = path.join(root, 'www');
assert.ok(fs.existsSync(path.join(root, 'capacitor.config.ts')), 'Capacitor configuration must exist');
assert.ok(fs.existsSync(path.join(web, 'index.html')), 'Bundled app entry point must exist');
assert.ok(fs.existsSync(path.join(web, 'languages.json')), 'Language catalogue must be bundled');
assert.ok(fs.existsSync(path.join(web, 'learner-store.js')), 'Learner storage module must be bundled');
assert.ok(fs.existsSync(path.join(web, 'speech-engine.js')), 'Speech engine must be bundled');
assert.ok(fs.existsSync(path.join(web, 'certificates', 'registry.json')), 'Certificate registry must be bundled');

const catalogue = JSON.parse(fs.readFileSync(path.join(web, 'languages.json'), 'utf8'));
assert.ok(Array.isArray(catalogue.languages) || Array.isArray(catalogue), 'Language catalogue must have a recognizable language list');
const jsFiles = fs.readdirSync(web).filter(file => file.endsWith('.js'));
assert.ok(jsFiles.length >= 30, 'Expected course and runtime JavaScript assets in mobile bundle');

const index = fs.readFileSync(path.join(web, 'index.html'), 'utf8');
assert.match(index, /learner-store\.js/, 'App entry must reference the learner store');
assert.doesNotMatch(index, /https?:\/\/motivity-ai\.github\.io\/languages-/i, 'Native bundle must not use the hosted website as its entry point');

console.log('PASS — mobile bundle contains ' + jsFiles.length + ' JavaScript assets and the certificate registry.');
