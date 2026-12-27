import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const info = path.resolve('ios/App/App/Info.plist');
let xml;
try { xml = await readFile(info, 'utf8'); }
catch {
  console.log('iOS project not generated yet; permission descriptions will be applied after cap add ios.');
  process.exit(0);
}

const entries = [
  ['NSSpeechRecognitionUsageDescription', 'LUGHAT GLOBAL uses speech recognition when you choose pronunciation practice.'],
  ['NSMicrophoneUsageDescription', 'LUGHAT GLOBAL uses the microphone only when you start a pronunciation exercise.']
];
for (const [key, value] of entries) {
  if (xml.includes('<key>' + key + '</key>')) continue;
  const index = xml.lastIndexOf('</dict>');
  if (index < 0) throw new Error('Could not locate the root Info.plist dictionary.');
  const item = '  <key>' + key + '</key>\n  <string>' + value + '</string>\n';
  xml = xml.slice(0, index) + item + xml.slice(index);
}
await writeFile(info, xml);
console.log('Applied iOS speech-recognition and microphone permission descriptions.');
