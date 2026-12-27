(function (root) {
  'use strict';
  function create(options) {
    const opts = options || {};
    if (typeof opts.localeFor !== 'function' || typeof opts.voicesFor !== 'function') throw new Error('Speech locale and voice providers are required');
    const Utterance = opts.Utterance;
    function locale(code) { return String(opts.localeFor(String(code || 'en')) || 'en-US'); }
    function listVoices(code) {
      const target = locale(code).toLowerCase(), prefix = target.split('-')[0];
      const voices = (opts.voicesFor(code) || []).filter(voice => voice && typeof voice.lang === 'string' && voice.lang.toLowerCase().split('-')[0] === prefix);
      return voices.sort((a,b) => (b.lang.toLowerCase() === target ? 1 : 0) - (a.lang.toLowerCase() === target ? 1 : 0));
    }
    function selectVoice(code, preferredName) {
      const voices = listVoices(code);
      if (!voices.length) return null;
      return voices.find(voice => voice.name === preferredName) || voices.find(voice => voice.lang.toLowerCase() === locale(code).toLowerCase()) || voices.find(voice => /natural|neural|enhanced|premium/i.test(voice.name || '')) || voices[0];
    }
    function createUtterance(text, code, voice, rate) {
      if (typeof Utterance !== 'function' || !String(text || '')) return null;
      const target = locale(code), prefix = target.toLowerCase().split('-')[0];
      const validVoice = voice && typeof voice.lang === 'string' && voice.lang.toLowerCase().split('-')[0] === prefix ? voice : null;
      const utterance = new Utterance(String(text));
      utterance.lang = validVoice ? validVoice.lang : target;
      utterance.rate = Math.max(0.65, Math.min(1.15, Number(rate) || 0.95));
      if (validVoice) utterance.voice = validVoice;
      return utterance;
    }
    return Object.freeze({ locale, listVoices, selectVoice, createUtterance });
  }
  // The browser app consumes the engine directly; keep create() available for isolated tests.
  const browserEngine = create({
    localeFor: code => root.LUGHAT_LOCALE_CORE
      ? root.LUGHAT_LOCALE_CORE.get(code).speech
      : ({ en: 'en-US', es: 'es-ES', it: 'it-IT', fr: 'fr-FR', de: 'de-DE', tr: 'tr-TR', ru: 'ru-RU', sw: 'sw-KE', ar: 'ar-SA' }[String(code || 'en').toLowerCase()] || 'en-US'),
    voicesFor: () => root.speechSynthesis && typeof root.speechSynthesis.getVoices === 'function'
      ? root.speechSynthesis.getVoices()
      : [],
    Utterance: root.SpeechSynthesisUtterance
  });
  root.LUGHAT_SPEECH_ENGINE = Object.freeze({
    create,
    locale: browserEngine.locale,
    listVoices: browserEngine.listVoices,
    selectVoice: browserEngine.selectVoice,
    createUtterance: browserEngine.createUtterance
  });
})(window);
