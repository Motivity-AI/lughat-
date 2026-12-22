(function (root) {
  'use strict';

  function create(options) {
    const opts = options || {};
    if (typeof opts.localeFor !== 'function' || typeof opts.voicesFor !== 'function') {
      throw new Error('Speech locale and voice providers are required');
    }
    const Utterance = opts.Utterance;

    function locale(code) {
      const value = opts.localeFor(String(code || 'en'));
      return String(value || 'en-US');
    }

    function listVoices(code) {
      const target = locale(code).toLowerCase();
      const prefix = target.split('-')[0];
      const voices = (opts.voicesFor(code) || []).filter(voice =>
        voice && typeof voice.lang === 'string' &&
        voice.lang.toLowerCase().split('-')[0] === prefix
      );
      return voices.sort((a, b) => {
        const aExact = a.lang.toLowerCase() === target ? 1 : 0;
        const bExact = b.lang.toLowerCase() === target ? 1 : 0;
        return bExact - aExact;
      });
    }

    function selectVoice(code, preferredName) {
      const voices = listVoices(code);
      if (!voices.length) return null;
      const preferred = voices.find(voice => voice.name === preferredName);
      if (preferred) return preferred;
      const target = locale(code).toLowerCase();
      return voices.find(voice => voice.lang.toLowerCase() === target)
        || voices.find(voice => /natural|neural|enhanced|premium/i.test(voice.name || ''))
        || voices[0];
    }

    function createUtterance(text, code, voice, rate) {
      if (typeof Utterance !== 'function' || !String(text || '')) return null;
      const target = locale(code);
      const prefix = target.toLowerCase().split('-')[0];
      const validVoice = voice && typeof voice.lang === 'string'
        && voice.lang.toLowerCase().split('-')[0] === prefix ? voice : null;
      const utterance = new Utterance(String(text));
      utterance.lang = validVoice ? validVoice.lang : target;
      utterance.rate = Math.max(0.65, Math.min(1.15, Number(rate) || 0.95));
      if (validVoice) utterance.voice = validVoice;
      return utterance;
    }

    return Object.freeze({ locale, listVoices, selectVoice, createUtterance });
  }

  root.LUGHAT_SPEECH_ENGINE = Object.freeze({ create });
})(window);
