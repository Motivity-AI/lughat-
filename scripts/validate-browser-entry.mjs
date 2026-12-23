import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const sw = read('sw.js');

assert.match(html, /<!doctype html>/i, 'index.html must declare HTML5');
assert.match(html, /<html\b[^>]*lang="ar"[^>]*dir="rtl"/i, 'Arabic RTL document root is required');
assert.match(html, /<main\b[^>]*id="app"/i, 'application main landmark is required');
assert.match(html, /addEventListener\(['"]error['"],function\(e\)\{[\s\S]*?target\.tagName===['"]SCRIPT['"][\s\S]*?\},true\)/, 'startup diagnostics must capture non-bubbling script resource errors');
assert.match(html, /<\/body>\s*<\/html>\s*$/i, 'index.html must close body and html explicitly');
assert.match(html, /<link\s+rel="manifest"\s+href="\.\/manifest\.webmanifest"/i, 'PWA manifest link is required');
assert.match(html, /navigator\.serviceWorker\.register\(['"]\.\/sw\.js['"]/i, 'service worker registration must point to sw.js');

const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
assert.ok(scriptTags.length > 0, 'index.html must contain application scripts');
let externalCount = 0;
let inlineCount = 0;
for (const [index, match] of scriptTags.entries()) {
  const attrs = match[1];
  const source = attrs.match(/\bsrc=["']([^"']+)["']/i)?.[1];
  if (source) {
    assert.ok(!/^(?:https?:)?\/\//i.test(source), 'unexpected remote executable script: ' + source);
    const file = source.split(/[?#]/, 1)[0].replace(/^\.\//, '');
    assert.ok(file && fs.existsSync(path.join(root, file)), 'missing script referenced by index.html: ' + source);
    const js = read(file);
    new vm.Script(js, { filename: file });
    externalCount++;
  } else if (match[2].trim()) {
    new vm.Script(match[2], { filename: 'index.html:inline-' + (inlineCount + 1) });
    inlineCount++;
  }
}
assert.ok(externalCount >= 1, 'external runtime scripts must be loaded');
assert.ok(inlineCount >= 1, 'application bootstrap script must exist');

const manifest = JSON.parse(read('manifest.webmanifest'));
assert.ok(manifest.name && manifest.start_url && manifest.icons?.length, 'PWA manifest is incomplete');
new vm.Script(sw, { filename: 'sw.js' });
assert.match(sw, /const CACHE_NAME = 'lughat-app-v\d+';/, 'service worker cache version must be explicit');
const appShell = sw.match(/const APP_SHELL = \[([\s\S]*?)\];/)?.[1];
assert.ok(appShell, 'service worker app shell must be declared');
const cached = new Set([...appShell.matchAll(/'\.\/([^']+)'/g)].map(item => item[1]));
for (const file of ['index.html', 'languages.json', 'manifest.webmanifest', 'icon.svg', 'speech-engine.js', 'course-registry.js', 'learner-store.js', 'course-session.js', 'language-runtime.js', 'placement-engine.js']) {
  assert.ok(cached.has(file), 'service worker app shell missing ' + file);
  assert.ok(fs.existsSync(path.join(root, file)), 'app shell asset does not exist: ' + file);
}
for (const match of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
  const file = match[1].split(/[?#]/, 1)[0].replace(/^\.\//, '');
  assert.ok(cached.has(file), 'service worker does not precache runtime script: ' + file);
}
console.log('Browser entry validated: ' + externalCount + ' external scripts, ' + inlineCount + ' inline scripts, ' + cached.size + ' offline assets.');
