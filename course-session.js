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
        if (!Array.isArray(lessons) || !lessons.length) {
          throw new Error('Course ' + level + ' is empty or invalid');
        }
        courses[level] = lessons.slice();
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

    return Object.freeze({ prepare, persist });
  }

  root.LUGHAT_COURSE_SESSION = Object.freeze({ create });
})(window);
