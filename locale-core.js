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

  function tokenize(value) {
    const input = String(value == null ? '' : value).toLocaleLowerCase();
    try {
      return input.replace(/[^\p{L}\p{N}'’\s]/gu, ' ')
        .split(/\s+/).filter(Boolean);
    } catch (_) {
      return input.replace(/[^a-z0-9'\s]/g, ' ')
        .split(/\s+/).filter(Boolean);
    }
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
