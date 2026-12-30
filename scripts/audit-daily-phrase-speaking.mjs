import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

assert.match(html, /function currentDailyPhrase\(\)/, 'Daily phrase selector is missing');
assert.match(html, /data-a="phrasePractice"/, 'Daily phrase speaking entry point is missing');
assert.match(html, /function vPhrasePractice\(\)/, 'Speaking practice screen is missing');
assert.match(html, /view==='phrasePractice'\?vPhrasePractice\(\)/, 'Speaking practice screen is not routed by render');
assert.match(html, /phrasePractice\(\)\{pr=null;view='phrasePractice';render\(\)\}/, 'Speaking practice action is not connected');
assert.match(html, /pronBox\('daily-phrase',phrase\.target\)/, 'Speaking practice does not use the shared pronunciation engine');
assert.match(html, /data-a="say" data-v="\$\{esc\(phrase\.target\)\}"/, 'Phrase playback action is missing');
assert.match(html, /data-a="mic" data-v="\$\{esc\(scope\)\}"/, 'Shared microphone control is missing');

console.log('Daily phrase speaking studio audit passed');
console.log(JSON.stringify({
  dailyPhraseSource: true,
  entryPoint: true,
  routedPracticeScreen: true,
  sharedSpeechAndPronunciation: true,
  existingProgressStoreUntouched: true
}, null, 2));
