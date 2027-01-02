import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../speech-engine.js', import.meta.url), 'utf8');
const appHtml = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.match(appHtml, /sw:'Habari, unaendeleaje\? Ninajifunza Kiswahili\.'/,
  'the Swahili voice preview must use a Swahili phrase rather than falling back to English');
const window = {};
vm.runInNewContext(source, { window }, { timeout: 5000 });
const voices = [
  { name: 'English Voice', lang: 'en-US' },
  { name: 'Spanish Mexico', lang: 'es-MX' },
  { name: 'Spanish Spain', lang: 'es-ES' },
  { name: 'Italian Voice', lang: 'it-IT' },
  { name: 'French Voice', lang: 'fr-FR' },
  { name: 'German Voice', lang: 'de-DE' },
  { name: 'Turkish Voice', lang: 'tr-TR' },
  { name: 'Russian Voice', lang: 'ru-RU' },
  { name: 'Swahili Kenya Voice', lang: 'sw-KE' }
];
class MockUtterance {
  constructor(text) { this.text = text; this.lang = ''; this.rate = 1; this.voice = null; }
}
let currentVoices = voices;
const engine = window.LUGHAT_SPEECH_ENGINE.create({
  localeFor: code => ({ es: 'es-ES', en: 'en-US', it: 'it-IT', fr: 'fr-FR', de: 'de-DE', tr: 'tr-TR', ru: 'ru-RU', sw: 'sw-KE' })[code] || 'en-US',
  voicesFor: () => currentVoices,
  Utterance: MockUtterance
});

assert.deepEqual(Array.from(engine.listVoices('es'), v => v.lang), ['es-ES', 'es-MX']);
assert.equal(engine.selectVoice('es').lang, 'es-ES', 'Spanish (Spain) is the default exact match');
assert.equal(engine.selectVoice('es', 'Spanish Mexico').lang, 'es-MX', 'a saved Spanish voice remains selectable');
assert.equal(engine.selectVoice('es', 'English Voice').lang, 'es-ES', 'a saved voice from another language is rejected');

// Prefer an explicitly high-quality voice within the requested native locale,
// while keeping every voice restricted to the learner's language.
const qualityVoices = [
  { name: 'Spanish Basic', lang: 'es-ES', localService: true },
  { name: 'Spanish Natural Neural', lang: 'es-ES', localService: false },
  { name: 'Spanish Mexico Natural', lang: 'es-MX', localService: true },
  { name: 'English Natural', lang: 'en-US', localService: true }
];
const qualityEngine = window.LUGHAT_SPEECH_ENGINE.create({
  localeFor: code => ({ es: 'es-ES', it: 'it-IT' })[code] || 'en-US',
  voicesFor: () => qualityVoices,
  Utterance: MockUtterance
});
assert.deepEqual(Array.from(qualityEngine.listVoices('es'), voice => voice.name),
  ['Spanish Natural Neural', 'Spanish Basic', 'Spanish Mexico Natural'],
  'same-locale natural voices should rank first, with regional variants available after them');
assert.equal(qualityEngine.selectVoice('es').name, 'Spanish Natural Neural',
  'automatic selection should prefer the highest-quality voice for the requested language');
assert.equal(qualityEngine.selectVoice('es', 'Spanish Basic').name, 'Spanish Basic',
  'a learner-selected voice must remain respected');
assert.equal(qualityEngine.listVoices('it').length, 0,
  'voice discovery must never borrow a voice from another language');


const spanish = engine.createUtterance('El perro corre.', 'es', engine.selectVoice('es'), 0.68);
assert.equal(spanish.lang, 'es-ES');
assert.equal(spanish.voice.lang, 'es-ES');
assert.equal(spanish.rate, 0.68);

assert.deepEqual(Array.from(engine.listVoices('it'), v => v.lang), ['it-IT']);
assert.equal(engine.selectVoice('it').lang, 'it-IT');
const italian = engine.createUtterance('Buongiorno, come stai?', 'it', engine.selectVoice('it'), 0.9);
assert.equal(italian.lang, 'it-IT');
assert.equal(italian.voice.lang, 'it-IT');

assert.deepEqual(Array.from(engine.listVoices('fr'), v => v.lang), ['fr-FR']);
assert.equal(engine.selectVoice('fr').lang, 'fr-FR');
const french = engine.createUtterance('Bonjour, comment allez-vous ?', 'fr', engine.selectVoice('fr'), 0.82);
assert.equal(french.lang, 'fr-FR');
assert.equal(french.voice.lang, 'fr-FR');
assert.equal(french.rate, 0.82);

assert.deepEqual(Array.from(engine.listVoices('de'), v => v.lang), ['de-DE']);
assert.equal(engine.selectVoice('de').lang, 'de-DE');
const german = engine.createUtterance('Guten Tag, wie geht es Ihnen?', 'de', engine.selectVoice('de'), 0.88);
assert.equal(german.lang, 'de-DE');
assert.equal(german.voice.lang, 'de-DE');
assert.equal(german.rate, 0.88);

assert.deepEqual(Array.from(engine.listVoices('tr'), v => v.lang), ['tr-TR']);
assert.equal(engine.selectVoice('tr').lang, 'tr-TR');
const turkish = engine.createUtterance('Merhaba, nasılsınız?', 'tr', engine.selectVoice('tr'), 0.86);
assert.equal(turkish.lang, 'tr-TR');
assert.equal(turkish.voice.lang, 'tr-TR');
assert.equal(turkish.rate, 0.86);

assert.deepEqual(Array.from(engine.listVoices('ru'), v => v.lang), ['ru-RU']);
assert.equal(engine.selectVoice('ru').lang, 'ru-RU');
const russian = engine.createUtterance('Здравствуйте! Как дела?', 'ru', engine.selectVoice('ru'), 0.82);
assert.equal(russian.lang, 'ru-RU');
assert.equal(russian.voice.lang, 'ru-RU');

assert.equal(russian.rate, 0.82);
const russianSafeFallback = engine.createUtterance('Привет!', 'ru', { name: 'English Voice', lang: 'en-US' }, 2);
assert.equal(russianSafeFallback.lang, 'ru-RU', 'a saved English voice must never change Russian speech locale');
assert.equal(russianSafeFallback.voice, null, 'Russian speech must not attach a voice from another language');
assert.equal(russianSafeFallback.rate, 1.15, 'Russian speech rate must remain within the supported range');


assert.deepEqual(Array.from(engine.listVoices('sw'), v => v.lang), ['sw-KE']);
assert.equal(engine.selectVoice('sw').lang, 'sw-KE');
const swahili = engine.createUtterance('Habari! Unajisikiaje?', 'sw', engine.selectVoice('sw'), 0.84);
assert.equal(swahili.lang, 'sw-KE');
assert.equal(swahili.voice.lang, 'sw-KE');
assert.equal(swahili.rate, 0.84);

const safeFallback = engine.createUtterance('Hola', 'es', { name: 'Wrong', lang: 'en-US' }, 2);
assert.equal(safeFallback.lang, 'es-ES', 'a mismatched voice must never override the requested language');
assert.equal(safeFallback.voice, null);
assert.equal(safeFallback.rate, 1.15);

currentVoices = [voices[0], voices[3]];
assert.equal(engine.listVoices('es').length, 0, 'no cross-language voice fallback is allowed');
currentVoices = voices;
assert.deepEqual(Array.from(engine.listVoices('es'), v => v.lang), ['es-ES', 'es-MX'], 'voices become available after the platform finishes loading them');
const noVoice = engine.createUtterance('Hola', 'es', null, 0.95);
assert.equal(noVoice.lang, 'es-ES', 'the utterance locale remains Spanish when no Spanish voice is installed');
assert.equal(noVoice.voice, null);

assert.equal(engine.createUtterance('', 'es', null, 1), null);

const repeatedWord = engine.compareTranscript('very very good', 'very good', 'en');
assert.equal(repeatedWord.score, 67, 'one recognized token must not satisfy two repeated target words');
assert.deepEqual(Array.from(repeatedWord.miss), ['very']);
assert.equal(repeatedWord.matched, 2);
assert.equal(repeatedWord.total, 3);

const insertedWords = engine.compareTranscript('I like green apples', 'I really like green apples', 'en');
assert.equal(insertedWords.score, 100, 'inserted speech tokens must not shift later word alignment');
assert.equal(insertedWords.miss.length, 0);

const fuzzyWord = engine.compareTranscript('I like apples', 'I like appls', 'en');
assert.equal(fuzzyWord.score, 100, 'one-edit recognition variation remains tolerant');

const reorderedWords = engine.compareTranscript('I really like apples', 'I apples really like', 'en');
assert.ok(reorderedWords.score < 100, 'word order must be respected during transcript alignment');

const emptyTarget = engine.compareTranscript('   ', 'hello', 'en');
assert.equal(emptyTarget.score, 0);
assert.equal(emptyTarget.ok, false);
assert.equal(emptyTarget.total, 0);

const arabicDiacritics = engine.compareTranscript('مَرْحَبًا بِكَ', 'مرحبا بك', 'ar');
assert.equal(arabicDiacritics.score, 100, 'Arabic diacritics should not create false transcript mismatches');

// Transcript alignment must handle the Unicode words used by every core
// dialogue language, not only English and Arabic.
const multilingualCases = [
  ['es', 'El niño come rápido', 'El niño come rápido'],
  ['it', 'Perché parli lentamente', 'Perché parli lentamente'],
  ['fr', 'Élève français très calme', 'Élève français très calme'],
  ['de', 'Größe und Straße', 'Größe und Straße'],
  ['ru', 'Здравствуйте, добро пожаловать', 'Здравствуйте, добро пожаловать'],
  ['sw', 'Habari za asubuhi rafiki', 'Habari za asubuhi rafiki']
];
for (const [code, target, said] of multilingualCases) {
  const result = engine.compareTranscript(target, said, code);
  assert.equal(result.score, 100, code + ' Unicode transcript should match exactly');
  assert.equal(result.miss.length, 0, code + ' should not report matched words as missing');
}
const italianReordered = engine.compareTranscript('Parlo italiano molto bene', 'Bene italiano molto parlo', 'it');
assert.ok(italianReordered.score < 100, 'Italian word order must be respected');
const russianRepeated = engine.compareTranscript('да да хорошо', 'да хорошо', 'ru');
assert.equal(russianRepeated.score, 67, 'Russian repeated words must be matched one-to-one');



const browserEngine = window.LUGHAT_SPEECH_ENGINE;
assert.equal(typeof browserEngine.selectVoice, 'function', 'browser facade must expose selectVoice');
assert.equal(typeof browserEngine.listVoices, 'function', 'browser facade must expose listVoices');
assert.equal(typeof browserEngine.createUtterance, 'function', 'browser facade must expose createUtterance');
assert.equal(typeof browserEngine.compareTranscript, 'function', 'browser facade must expose transcript alignment');
assert.equal(browserEngine.compareTranscript('very very good', 'very good', 'en').score, 67, 'browser facade must use one-to-one matching');
assert.equal(typeof browserEngine.create, 'function', 'factory API must remain available');


const localeSource = fs.readFileSync(new URL('../locale-core.js', import.meta.url), 'utf8');
const localeWindow = {};
vm.runInNewContext(localeSource, { window: localeWindow }, { timeout: 3000 });
const localeCore = localeWindow.LUGHAT_LOCALE_CORE;

// Simulate engines without Unicode property-escape support. The fallback
// must retain accented Latin, Turkish, Cyrillic and Arabic words.
const NativeRegExp = RegExp;
function LegacyRegExp(pattern, flags) {
  if (String(pattern).includes('\\p{')) throw new SyntaxError('Unicode property escapes unavailable');
  return new NativeRegExp(pattern, flags);
}
LegacyRegExp.prototype = NativeRegExp.prototype;
const legacyLocaleWindow = {};
vm.runInNewContext(localeSource, { window: legacyLocaleWindow, RegExp: LegacyRegExp }, { timeout: 3000 });
assert.deepEqual(
  Array.from(legacyLocaleWindow.LUGHAT_LOCALE_CORE.tokenize('Élève français, büyüğüm Straße Привет مرحبا Habari')),
  ['élève', 'français', 'büyüğüm', 'straße', 'привет', 'مرحبا', 'habari'],
  'legacy locale tokenizer must preserve all supported scripts'
);
assert.deepEqual(
  Array.from(legacyLocaleWindow.LUGHAT_LOCALE_CORE.tokenize('مَرْحَباً، كيفَ حالُكَ؟')),
  ['مَرْحَباً', 'كيفَ', 'حالُكَ'],
  'legacy Arabic tokenizer must split punctuation without discarding letters or marks'
);
const legacySpeechWindow = {};
vm.runInNewContext(source, { window: legacySpeechWindow, RegExp: LegacyRegExp }, { timeout: 3000 });
for (const [code, phrase] of [
  ['es', 'El niño come rápido'],
  ['it', 'Perché l’amico è già qui'],
  ['fr', 'Élève français très calme'],
  ['de', 'Größe und Straße'],
  ['tr', 'Büyüğüm bugün geliyor'],
  ['ru', 'Здравствуйте, добро пожаловать'],
  ['ar', 'مرحبا كيف حالك'],
  ['sw', 'Habari za asubuhi rafiki']
]) {
  assert.equal(
    legacySpeechWindow.LUGHAT_SPEECH_ENGINE.compareTranscript(phrase, phrase, code).score,
    100,
    code + ' legacy transcript tokenizer must preserve Unicode words'
  );
}
assert.equal(
  legacySpeechWindow.LUGHAT_SPEECH_ENGINE.compareTranscript('مَرْحَباً، كيفَ حالُكَ؟', 'مرحبا كيف حالك', 'ar').score,
  100,
  'legacy Arabic speech matching must ignore diacritics and punctuation'
);
class MockRecognition { constructor() { this.lang = ''; this.interimResults = true; } }
for (const [code, expected] of [['en','en-US'], ['es','es-ES'], ['it','it-IT'], ['fr','fr-FR'], ['de','de-DE'], ['tr','tr-TR'], ['ru','ru-RU'], ['sw','sw-KE']]) {
  const recognition = localeCore.createRecognition(MockRecognition, code);
  assert.equal(recognition.lang, expected, code + ' microphone recognition locale');
  assert.equal(recognition.interimResults, false);
}
assert.equal(localeCore.createRecognition(null, 'it'), null);

console.log('Speech engine passed browser facade, Spanish, Italian, French, German, Turkish, Russian and Swahili locales, exact-region preference, saved-voice filtering, rate limits and no-cross-language fallback checks.');

const fallbackWindow = {
  speechSynthesis: { getVoices: () => voices },
  SpeechSynthesisUtterance: MockUtterance
};
vm.runInNewContext(source, { window: fallbackWindow }, { timeout: 3000 });
assert.equal(fallbackWindow.LUGHAT_SPEECH_ENGINE.locale('ru'), 'ru-RU', 'Russian browser fallback must not default to English');
assert.equal(fallbackWindow.LUGHAT_SPEECH_ENGINE.locale('sw'), 'sw-KE', 'Swahili browser fallback must not default to English');
const fallbackRussian = fallbackWindow.LUGHAT_SPEECH_ENGINE.createUtterance('Добро пожаловать!', 'ru', null, 0.9);
assert.equal(fallbackRussian.lang, 'ru-RU', 'Russian utterance locale must remain correct without locale-core');
