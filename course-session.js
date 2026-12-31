(function (root) {
  'use strict';

  function dependencies() {
    const registry = root.LUGHAT_COURSE_REGISTRY;
    const store = root.LUGHAT_LEARNER_STORE;
    const locale = root.LUGHAT_LOCALE_CORE;
    if (!registry || !store || !locale) throw new Error('Multilingual course dependencies are unavailable');
    return { registry, store, locale };
  }

  function normalizeSentencePairs(lessons, order) {
    if (!Array.isArray(lessons) || !['support-target', 'target-support', 'auto-arabic'].includes(order)) {
      throw new Error('Lessons and a valid sentence pair direction are required');
    }
    return lessons.map(lesson => {
      if (!lesson || !Array.isArray(lesson.s)) return lesson;
      const richPairs = lesson.s.length > 0 && lesson.s[0] && typeof lesson.s[0] === 'object' && !Array.isArray(lesson.s[0]);
      const sentences = richPairs
        ? lesson.s.map(pair => [String(pair.ar || '').trim(), String(pair.en || '').trim()])
        : lesson.s.map(pair => {
            if (!Array.isArray(pair) || pair.length < 2) return pair;
            if (order === 'auto-arabic') {
              const firstArabic = /[\u0600-\u06FF]/.test(pair[0]);
              const secondArabic = /[\u0600-\u06FF]/.test(pair[1]);
              if (firstArabic === secondArabic) {
                throw new Error('Sentence pair direction is ambiguous in ' + String(lesson.id || 'unknown lesson') + ': ' + String(pair[0]) + ' | ' + String(pair[1]));
              }
              return firstArabic ? [pair[0], pair[1]] : [pair[1], pair[0]];
            }
            return order === 'target-support' ? [pair[1], pair[0]] : [pair[0], pair[1]];
          });
      return { ...lesson, s: sentences };
    });
  }

  function create(options) {
    const opts = options || {};
    const registry = opts.registry || dependencies().registry;
    const store = opts.store || dependencies().store;
    const locale = opts.locale || dependencies().locale;

    function validateCourse(lessons, code, level) {
      if (!Array.isArray(lessons) || lessons.length !== 100) throw new Error('Course ' + level + ' must contain exactly 100 lessons');
      const prefix = code === 'en' ? level.toLowerCase() + '-' : code + '-' + level.toLowerCase() + '-';
      const ids = new Set();
      for (const lesson of lessons) {
        if (!lesson || typeof lesson !== 'object' || typeof lesson.id !== 'string' || !lesson.id.startsWith(prefix) || ids.has(lesson.id) || typeof lesson.t !== 'string' || !lesson.t.trim()) throw new Error('Course ' + level + ' contains an invalid or duplicate lesson identity');
        ids.add(lesson.id);
        for (const pair of [['w', 5], ['s', 3]]) {
          const entries = lesson[pair[0]];
          if (!Array.isArray(entries) || entries.length < pair[1] ||
              entries.some(item => !Array.isArray(item) || item.length < 2 ||
                typeof item[0] !== 'string' || !item[0].trim() ||
                typeof item[1] !== 'string' || !item[1].trim())) {
            throw new Error('Course ' + level + ' lesson ' + lesson.id + ' has invalid ' + pair[0] + ' data');
          }
        }
        const normalizeChoice = value => value.normalize('NFKC').trim().toLocaleLowerCase();
        const vocabulary = lesson.w.map(item => normalizeChoice(item[0]));
        if (new Set(vocabulary).size !== vocabulary.length) {
          throw new Error('Course ' + level + ' lesson ' + lesson.id + ' contains duplicate vocabulary');
        }
        if (!Array.isArray(lesson.c) || lesson.c.length < 3 ||
            lesson.c.some(question => !Array.isArray(question) || question.length < 4 ||
              typeof question[0] !== 'string' || !question[0].trim() ||
              !Array.isArray(question[1]) || question[1].length < 2 ||
              question[1].some(option => typeof option !== 'string' || !option.trim()) ||
              new Set(question[1].map(normalizeChoice)).size !== question[1].length ||
              typeof question[2] !== 'string' || !question[2].trim() ||
              !question[1].includes(question[2]) ||
              typeof question[3] !== 'string' || !question[3].trim())) {
          throw new Error('Course ' + level + ' lesson ' + lesson.id + ' has invalid practice questions');
        }
      }
      return lessons.slice();
    }

    async function prepare(code, catalogue) {
      const language = registry.language(catalogue, code);
      if (!language || language.status !== 'available') {
        throw new Error('This language is not published');
      }
      if (!Array.isArray(language.levels) || !language.levels.length) {
        throw new Error('Published language has no CEFR levels');
      }
      const courses = {};
      for (const level of language.levels) {
        const lessons = await registry.loadCourse(language.code, level);
        courses[level] = normalizeSentencePairs(
          validateCourse(lessons, language.code, level),
          language.sentencePairOrder
        );
      }
      const saved = store.read(language.code);
      return Object.freeze({
        code: language.code,
        name: language.name,
        nativeName: language.nativeName,
        direction: language.direction,
        sentencePairOrder: language.sentencePairOrder,
        speech: locale.get(language.code).speech,
        levels: language.levels.slice(),
        courses: Object.freeze(courses),
        progress: saved ? JSON.parse(JSON.stringify(saved)) : null
      });
    }

    function persist(session, state) {
      if (!session || !session.code) throw new Error('A prepared language session is required');
      return store.write(session.code, state);
    }

    return Object.freeze({ prepare, persist, validateCourse });
  }

  root.LUGHAT_COURSE_SESSION = Object.freeze({ create, normalizeSentencePairs });
})(window);
