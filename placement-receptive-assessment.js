(function (root) {
  'use strict';

  const LEVELS = Object.freeze(['A1', 'A2', 'B1', 'B2', 'C1']);
  const SKILLS = Object.freeze(['reading', 'listening']);
  const TASKS_PER_SKILL_LEVEL = 2;

  function seeded(seed) {
    // Learners receive a fresh sample by default; an explicit seed remains reproducible in tests.
    if (seed === undefined || seed === null) return Math.random;
    let state = Number(seed) >>> 0;
    return function () {
      state += 0x6D2B79F5;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(items, random) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function extract(lessons) {
    const pairs = [];
    for (const lesson of lessons) {
      if (!lesson || typeof lesson.id !== 'string' || !Array.isArray(lesson.s)) continue;
      for (let index = 0; index < lesson.s.length; index++) {
        const pair = lesson.s[index];
        if (!Array.isArray(pair) || pair.length < 2) continue;
        const support = String(pair[0] || '').trim();
        const target = String(pair[1] || '').trim();
        if (support.length < 3 || target.length < 3) continue;
        pairs.push({ lessonId: lesson.id, pairIndex: index, support, target });
      }
    }
    return pairs;
  }

  function create(groups, options) {
    if (!groups || typeof groups !== 'object' || Array.isArray(groups)) {
      throw new Error('Normalized course lesson groups are required');
    }
    const random = seeded(options && options.seed);
    const tasks = [];
    for (const level of LEVELS) {
      const lessons = groups[level] || groups[level.toLowerCase()];
      if (!Array.isArray(lessons)) throw new Error('Missing lessons for ' + level);
      const pool = extract(lessons);
      const uniqueTargets = new Set();
      const uniqueSupport = new Set();
      const candidates = [];
      for (const pair of shuffle(pool, random)) {
        const targetKey = pair.target.normalize('NFKC').toLocaleLowerCase();
        const supportKey = pair.support.normalize('NFKC').toLocaleLowerCase();
        if (uniqueTargets.has(targetKey) || uniqueSupport.has(supportKey)) continue;
        uniqueTargets.add(targetKey);
        uniqueSupport.add(supportKey);
        candidates.push(pair);
      }
      const required = TASKS_PER_SKILL_LEVEL * SKILLS.length;
      if (candidates.length < required) {
        throw new Error('Insufficient unique bilingual sentence pairs for ' + level +
          ': expected at least ' + required + ', found ' + candidates.length);
      }
      const selected = candidates.slice(0, required);
      for (let index = 0; index < selected.length; index++) {
        const pair = selected[index];
        const distractors = shuffle(selected.filter((_, other) => other !== index)
          .map(item => item.support)
          .filter(value => value !== pair.support), random);
        const optionsList = [pair.support, ...distractors.slice(0, 3)];
        if (optionsList.length !== 4 || new Set(optionsList).size !== 4) {
          throw new Error('Could not build four unique answer options for ' + level);
        }
        const skill = index < TASKS_PER_SKILL_LEVEL ? 'reading' : 'listening';
        tasks.push(Object.freeze({
          id: 'receptive-' + level.toLowerCase() + '-' + skill + '-' + (index % TASKS_PER_SKILL_LEVEL + 1),
          skill,
          level,
          lessonId: pair.lessonId,
          prompt: skill === 'reading' ? pair.target : 'استمع إلى الجملة ثم اختر معناها.',
          targetText: pair.target,
          options: Object.freeze(shuffle(optionsList, random)),
          answer: pair.support
        }));
      }
    }
    return Object.freeze(tasks);
  }

  function grade(tasks, answers) {
    if (!Array.isArray(tasks) || !Array.isArray(answers) || tasks.length !== answers.length) {
      throw new Error('Answers must match the receptive task count');
    }
    const seen = new Set();
    return Object.freeze(tasks.map((task, index) => {
      if (!task || !SKILLS.includes(task.skill) || !LEVELS.includes(task.level) ||
          typeof task.id !== 'string' || seen.has(task.id) ||
          !Array.isArray(task.options) || !task.options.includes(task.answer)) {
        throw new Error('Invalid or duplicate receptive task');
      }
      seen.add(task.id);
      const correct = answers[index] === task.answer;
      return Object.freeze({
        skill: task.skill,
        level: task.level,
        taskId: task.id,
        score: correct ? 1 : 0,
        maxScore: 1,
        method: 'objective'
      });
    }));
  }

  root.LUGHAT_RECEPTIVE_ASSESSMENT = Object.freeze({
    levels: LEVELS,
    skills: SKILLS,
    tasksPerSkillLevel: TASKS_PER_SKILL_LEVEL,
    create,
    grade
  });
})(window);
