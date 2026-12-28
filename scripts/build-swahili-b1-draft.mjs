import fs from 'node:fs';
import path from 'node:path';

const batches = Array.from({ length: 10 }, (_, i) => {
  const start = String(i * 10 + 1).padStart(3, '0');
  const end = String(i * 10 + 10).padStart(3, '0');
  return `sw-b1-draft-${start}-${end}.js`;
});
const parts = [
  '/* Kiswahili B1 — combined draft bundle. Hidden pending editorial approval. */',
  'window.LESSONS_B1 = window.LESSONS_B1 || [];'
];
for (const [index, file] of batches.entries()) {
  const source = fs.readFileSync(path.resolve(file), 'utf8');
  parts.push(`/* Batch ${index + 1}: ${file} */\n(()=>{\n${source}\n})();`);
}
fs.writeFileSync('sw-b1-draft.js', parts.join('\n\n') + '\n');
console.log('Built sw-b1-draft.js from ten ordered Kiswahili B1 batches.');
