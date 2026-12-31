(function (root) {
  'use strict';

  const LOCALES = Object.freeze({
    en: Object.freeze({ speech: 'en-US', direction: 'ltr' }),
    es: Object.freeze({ speech: 'es-ES', direction: 'ltr' }),
    it: Object.freeze({ speech: 'it-IT', direction: 'ltr' }),
    de: Object.freeze({ speech: 'de-DE', direction: 'ltr' }),
    fr: Object.freeze({ speech: 'fr-FR', direction: 'ltr' }),
    tr: Object.freeze({ speech: 'tr-TR', direction: 'ltr' }),
    ru: Object.freeze({ speech: 'ru-RU', direction: 'ltr' }),
    sw: Object.freeze({ speech: 'sw-KE', direction: 'ltr' }),
    ar: Object.freeze({ speech: 'ar-SA', direction: 'rtl' })
  });

  function get(code) {
    return LOCALES[String(code || 'en').toLowerCase()] || LOCALES.en;
  }

  function getVoices(synthesis, code) {
    if (!synthesis || typeof synthesis.getVoices !== 'function') return [];
    const locale = get(code).speech.toLowerCase();
    const prefix = locale.split('-')[0];
    return synthesis.getVoices().filter(voice =>
      String(voice.lang || '').toLowerCase().split('-')[0] === prefix
    );
  }

  // Compile Unicode-property regex dynamically: older JS engines can reject
  // /\p{...}/u while parsing the whole file, before a try/catch can run.
  function createTokenPattern() {
    try { return new RegExp("[^\\p{L}\\p{N}'’\\s]", 'gu'); }
    catch (_) {
      // Preserve every script currently supported by LUGHAT when Unicode
      // property escapes are unavailable (Latin, Cyrillic and Arabic).
      return /[^A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF\u0300-\u036F\u0400-\u052F\u0620-\u063F\u0641-\u064A\u064B-\u065F\u0660-\u0669\u066E-\u066F\u0670-\u06D3\u06D5\u06E5-\u06E6\u06EE-\u06EF\u06FA-\u06FC\u06FF\u06F0-\u06F9\u0750-\u077F\u08A0-\u08C9\u08D3-\u08FF'’\s]/g;
    }
  }
  const TOKEN_PATTERN = createTokenPattern();

  function tokenize(value) {
    const input = String(value == null ? '' : value).toLocaleLowerCase();
    return input.replace(TOKEN_PATTERN, ' ').split(/\s+/).filter(Boolean);
  }

  function createRecognition(Recognition, code) {
    if (typeof Recognition !== 'function') return null;
    const instance = new Recognition();
    instance.lang = get(code).speech;
    instance.interimResults = false;
    return instance;
  }

  root.LUGHAT_LOCALE_CORE = Object.freeze({
    get, getVoices, tokenize, createRecognition,
    supportedCodes: Object.freeze(Object.keys(LOCALES))
  });
})(window);
