(function (root) {
  'use strict';

  function createTokenPattern() {
    try { return new RegExp("[^\\p{L}\\p{N}'’\\s]", 'gu'); }
    catch (_) {
      return /[^A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF\u0300-\u036F\u0400-\u052F\u0620-\u063F\u0641-\u064A\u064B-\u065F\u0660-\u0669\u066E-\u066F\u0670-\u06D3\u06D5\u06E5-\u06E6\u06EE-\u06EF\u06FA-\u06FC\u06FF\u06F0-\u06F9\u0750-\u077F\u08A0-\u08C9\u08D3-\u08FF'’\s]/g;
    }
  }
  const TOKEN_PATTERN = createTokenPattern();

  function transcriptTokens(value, code) {
    let tokens;
    const source = String(value == null ? '' : value);
    const prepared = String(code || '').toLowerCase() === 'ar'
      ? source.replace(/[\u064B-\u065F\u0670]/g, '')
      : source;
    if (root.LUGHAT_LOCALE_CORE && typeof root.LUGHAT_LOCALE_CORE.tokenize === 'function') {
      tokens = root.LUGHAT_LOCALE_CORE.tokenize(prepared);
    } else {
      const input = prepared.toLocaleLowerCase().normalize('NFKC');
      tokens = input.replace(TOKEN_PATTERN, ' ').split(/\s+/).filter(Boolean);
    }
    return tokens.map(token => {
      let normalized = String(token).normalize('NFKC');
      if (String(code || '').toLowerCase() === 'ar') normalized = normalized.replace(/[\u064B-\u065F\u0670]/g, '');
      return normalized;
    });
  }

  function withinOneEdit(a, b) {
    if (a === b) return true;
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, edits = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else { i++; j++; }
    }
    if (i < a.length || j < b.length) edits++;
    return edits <= 1;
  }

  // Ordered, one-to-one transcript alignment: an ASR token cannot satisfy
  // two repeated target words, and inserted words do not shift every match.
  function compareTranscript(target, said, code) {
    const expected = transcriptTokens(target, code);
    const spoken = transcriptTokens(said, code);
    if (!expected.length) return { score: 0, ok: false, said: String(said || ''), miss: [], matched: 0, total: 0 };
    const n = expected.length, m = spoken.length;
    const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    const matches = (a, b) => a === b || (a.length > 3 && withinOneEdit(a, b));
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        const skipped = Math.max(dp[i - 1][j], dp[i][j - 1]);
        dp[i][j] = matches(expected[i - 1], spoken[j - 1])
          ? Math.max(skipped, dp[i - 1][j - 1] + 1)
          : skipped;
      }
    }
    const matchedTarget = new Array(n).fill(false);
    let i = n, j = m;
    while (i > 0 && j > 0) {
      if (matches(expected[i - 1], spoken[j - 1]) && dp[i][j] === dp[i - 1][j - 1] + 1) {
        matchedTarget[i - 1] = true;
        i--; j--;
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        i--;
      } else {
        j--;
      }
    }
    const matched = dp[n][m];
    const miss = expected.filter((_, index) => !matchedTarget[index]);
    const score = Math.round(matched / n * 100);
    return { score, ok: score >= 75, said: String(said || ''), miss, matched, total: n };
  }

  function create(options) {
    const opts = options || {};
    if (typeof opts.localeFor !== 'function' || typeof opts.voicesFor !== 'function') throw new Error('Speech locale and voice providers are required');
    const Utterance = opts.Utterance;
    function locale(code) { return String(opts.localeFor(String(code || 'en')) || 'en-US'); }
    function voiceScore(voice, target) {
      const lang = String(voice && voice.lang || '').toLowerCase();
      const name = String(voice && voice.name || '');
      let score = lang === target ? 1000 : 0;
      // Prefer voices explicitly advertised by the OS as natural/high-quality.
      if (/natural|neural|enhanced|premium|high.?quality/i.test(name)) score += 120;
      // Device-provided voices are free to use and are generally the most reliable
      // choice for offline playback in a PWA or installed WebView.
      if (voice && voice.localService === true) score += 25;
      if (voice && voice.default === true) score += 10;
      return score;
    }
    function listVoices(code) {
      const target = locale(code).toLowerCase(), prefix = target.split('-')[0];
      return (opts.voicesFor(code) || [])
        .filter(voice => voice && typeof voice.lang === 'string' && voice.lang.toLowerCase().split('-')[0] === prefix)
        .slice()
        .sort((a,b) => voiceScore(b, target) - voiceScore(a, target) || String(a.name || '').localeCompare(String(b.name || '')));
    }
    function selectVoice(code, preferredName) {
      const voices = listVoices(code);
      if (!voices.length) return null;
      return voices.find(voice => voice.name === preferredName) || voices[0];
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
    return Object.freeze({ locale, listVoices, selectVoice, createUtterance, compareTranscript });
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
    createUtterance: browserEngine.createUtterance,
    compareTranscript: browserEngine.compareTranscript
  });
})(window);
