(function (root) {
  'use strict';
  const LEVELS = Object.freeze(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
  let cataloguePromise = null;
  const loaded = new Map();
  // Legacy course files register into LESSONS_<LEVEL>. Serialize script injection
  // and restore the previous global after capturing the language-specific array.
  let scriptQueue = Promise.resolve();

  function validCatalogue(data) {
    if (!data || !Array.isArray(data.languages)) throw new Error('Invalid language catalogue');
    const codes = new Set();
    data.languages.forEach(language => {
      if (!language || !/^[a-z]{2,3}$/.test(language.code || '') || codes.has(language.code)) throw new Error('Invalid or duplicate language code');
      codes.add(language.code);
      if (!['available', 'planned'].includes(language.status)) throw new Error('Invalid language status');
      if (!['ltr', 'rtl'].includes(language.direction)) throw new Error('Invalid text direction');
      if (!Array.isArray(language.levels)) throw new Error('Language levels must be an array');
      if (language.status === 'planned' && (language.levels.length || language.courseFiles)) throw new Error('Planned languages cannot expose course files');
      if (language.status === 'available') {
      if (!['support-target', 'target-support', 'auto-arabic'].includes(language.sentencePairOrder)) throw new Error('Invalid sentence pair direction');
        if (!language.courseFiles || !language.levels.length) throw new Error('Available language is missing course files');
        language.levels.forEach(level => {
          const file = language.courseFiles[level];
          if (!LEVELS.includes(level) || typeof file !== 'string' || !/^[a-z0-9-]+\.js$/.test(file)) throw new Error('Invalid course file mapping');
        });
        if (Object.keys(language.courseFiles).length !== language.levels.length) throw new Error('Course file mappings must match published levels');
      }
    });
    if (!codes.has(data.baseLanguage)) throw new Error('Base language is not registered');
    return data;
  }

  async function loadCatalogue(options) {
    if (cataloguePromise && !(options && options.refresh)) return cataloguePromise;
    const fetcher = options && options.fetch || root.fetch;
    if (typeof fetcher !== 'function') throw new Error('Fetch is unavailable');
    cataloguePromise = fetcher('./languages.json', { cache: 'no-cache' })
      .then(response => {
        if (!response || !response.ok) throw new Error('Could not load language catalogue');
        return response.json();
      }).then(validCatalogue).catch(error => { cataloguePromise = null; throw error; });
    return cataloguePromise;
  }
  function language(data, code) {
    validCatalogue(data);
    return data.languages.find(item => item.code === String(code || '').toLowerCase()) || null;
  }
  function available(data) {
    validCatalogue(data);
    return data.languages.filter(item => item.status === 'available').map(item => ({
      code: item.code, name: item.name, nativeName: item.nativeName,
      direction: item.direction, speechLocale: item.speechLocale, levels: item.levels.slice()
    }));
  }
  function resolve(data, code, level) {
    const item = language(data, code);
    const normalized = String(level || '').toUpperCase();
    if (!item || item.status !== 'available' || !item.levels.includes(normalized)) return null;
    return item.courseFiles[normalized] || null;
  }
  async function loadCourse(code, level, options) {
    const data = await loadCatalogue(options);
    const file = resolve(data, code, level);
    if (!file) throw new Error('This course is not currently available');
    const key = String(code).toLowerCase() + ':' + String(level).toUpperCase();
    if (loaded.has(key)) return loaded.get(key);
    const existing = root['LESSONS_' + String(level).toUpperCase()];
    if (String(code).toLowerCase() === 'en' && Array.isArray(existing)) {
      loaded.set(key, existing);
      return existing;
    }
    const doc = options && options.document || root.document;
    if (!doc || !doc.createElement) throw new Error('Script loading is unavailable');
    const promise = scriptQueue.then(() => new Promise((resolveLoad, rejectLoad) => {
      const globalKey = 'LESSONS_' + String(level).toUpperCase();
      const hadPrevious = Object.prototype.hasOwnProperty.call(root, globalKey);
      const previous = root[globalKey];
      // Legacy bundles use `window.LESSONS_* = window.LESSONS_* || []`.
      // Start each load with a fresh array so switching languages cannot append
      // a new course to the previously active language's lessons.
      root[globalKey] = [];
      const script = doc.createElement('script');
      let settled = false;
      function restore() {
        if (hadPrevious) root[globalKey] = previous;
        else delete root[globalKey];
      }
      script.src = './' + file;
      script.async = true;
      script.onload = () => {
        if (settled) return;
        settled = true;
        const lessons = root[globalKey];
        restore();
        if (!Array.isArray(lessons)) rejectLoad(new Error('Course file did not register lessons'));
        else resolveLoad(lessons);
      };
      script.onerror = () => {
        if (settled) return;
        settled = true;
        restore();
        rejectLoad(new Error('Could not load course file'));
      };
      (doc.head || doc.body).appendChild(script);
    }));
    // Keep the queue alive after a failed load so later language requests can proceed.
    scriptQueue = promise.then(() => undefined, () => undefined);
    const guarded = promise.catch(error => { loaded.delete(key); throw error; });
    loaded.set(key, guarded);
    return guarded;
  }
  root.LUGHAT_COURSE_REGISTRY = Object.freeze({ levels: LEVELS, loadCatalogue, language, available, resolve, loadCourse });
})(window);
