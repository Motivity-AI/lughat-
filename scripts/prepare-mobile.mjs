import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'www');
const required = ['index.html', 'languages.json', 'manifest.webmanifest', 'icon.svg'];
const extensions = new Set(['.html', '.js', '.json', '.svg', '.webmanifest']);
const excluded = new Set(['node_modules', 'www', 'android', 'ios', '.git', '.github', 'scripts', 'coverage', 'dist', 'build']);

for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) throw new Error('Missing required app asset: ' + file);
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

function copyRuntime(dir, target) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (dir === root && excluded.has(entry.name)) continue;
    const source = path.join(dir, entry.name);
    const destination = path.join(target, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'certificates' || dir !== root) {
        fs.mkdirSync(destination, { recursive: true });
        copyRuntime(source, destination);
      }
      continue;
    }
    if (extensions.has(path.extname(entry.name).toLowerCase()) || (dir === root && entry.name === 'logo')) {
      fs.copyFileSync(source, destination);
    }
  }
}

copyRuntime(root, out);
const missing = required.filter(file => !fs.existsSync(path.join(out, file)));
if (missing.length) throw new Error('Mobile bundle is incomplete: ' + missing.join(', '));

const courseFiles = fs.readdirSync(out).filter(file => /^[a-z]{2,3}-(a1|a2|b1|b2|c1)\.js$/i.test(file));
if (courseFiles.length < 20) throw new Error('Unexpectedly few language course files copied: ' + courseFiles.length);

console.log('Prepared LUGHAT mobile bundle: ' + courseFiles.length + ' language course files, ' + fs.readdirSync(out).length + ' root assets.');
