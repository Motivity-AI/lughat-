(function (root) {
  'use strict';

  function dependencies() {
    const registry = root.LUGHAT_COURSE_REGISTRY;
    const store = root.LUGHAT_LEARNER_STORE;
    const locale = root.LUGHAT_LOCALE_CORE;
    if (!registry || !store || !locale) throw new Error('Multilingual course dependencies are unavailable');
    return { registry, store, locale };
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
        for (const pair of [['w', 5], ['s', 3], ['c', 3]]) {
          if (!Array.isArray(lesson[pair[0]]) || lesson[pair[0]].length < pair[1]) throw new Error('Course ' + level + ' lesson ' + lesson.id + ' has insufficient ' + pair[0] + ' data');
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
        courses[level] = validateCourse(lessons, language.code, level);
      }
      const saved = store.read(language.code);
      return Object.freeze({
        code: language.code,
        name: language.name,
        nativeName: language.nativeName,
        direction: language.direction,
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

  root.LUGHAT_COURSE_SESSION = Object.freeze({ create });
})(window);
