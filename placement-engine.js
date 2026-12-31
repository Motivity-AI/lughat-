(function (root) {
  'use strict';
  const LEVELS = Object.freeze(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
  const PASS_THRESHOLD = 0.8;
  // Eight responses per CEFR band are the minimum evidence for a level decision.
  const MIN_QUESTIONS_PER_LEVEL = 8;
  // Keep the CEFR skill profile explicit: the current question bank contains
  // multiple-choice lesson checks only. Never infer untested skills from them.
  const SKILLS = Object.freeze([
    Object.freeze({ id: 'lesson_knowledge', label: 'معرفة محتوى الدروس', method: 'multiple_choice' }),
    Object.freeze({ id: 'reading', label: 'القراءة', method: null }),
    Object.freeze({ id: 'listening', label: 'الاستماع', method: null }),
    Object.freeze({ id: 'writing', label: 'الكتابة', method: null }),
    Object.freeze({ id: 'speaking', label: 'المحادثة', method: null })
  ]);

  function normalizeQuestion(raw, level, lessonId) {
    if (!Array.isArray(raw) || raw.length < 3) return null;
    const [q, options, answer, explanation = ''] = raw;
    if (typeof q !== 'string' || !q.trim() || !Array.isArray(options) ||
        options.length < 2 || options.some(x => typeof x !== 'string' || !x.trim()) ||
        new Set(options.map(option => option.trim().normalize('NFKC').toLocaleLowerCase())).size !== options.length ||
        typeof answer !== 'string' || !options.includes(answer)) return null;
    return Object.freeze({ q, options: options.slice(), answer, explanation: String(explanation || ''), level, lessonId });
  }

  function randomSource(seed) {
    if (seed === undefined || seed === null) return Math.random;
    let state = Number(seed) >>> 0;
    return function () {
      state += 0x6D2B79F5;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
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

  function create(groups, options) {
    if (!groups || typeof groups !== 'object' || Array.isArray(groups)) throw new Error('Course lesson groups are required');
    const perLevel = Math.max(1, Math.min(20, Number(options && options.perLevel) || 10));
    const questions = [];
    const random = randomSource(options && options.seed);
    for (const level of LEVELS) {
      const hasLevel = Object.prototype.hasOwnProperty.call(groups, level) ||
        Object.prototype.hasOwnProperty.call(groups, level.toLowerCase());
      if (!hasLevel) continue;
      const lessons = groups[level] || groups[level.toLowerCase()] || [];
      if (!Array.isArray(lessons)) throw new Error('Lessons for ' + level + ' must be an array');
      const pool = [];
      for (const lesson of lessons) {
        if (!lesson || typeof lesson.id !== 'string' || !Array.isArray(lesson.c)) continue;
        for (const raw of lesson.c) {
          const item = normalizeQuestion(raw, level, lesson.id);
          if (item) pool.push(item);
        }
      }
      // Stratify by lesson, shuffle each lesson's items, then rotate across
      // lessons. This prevents one lesson from dominating the assessment.
      const byLesson = new Map();
      for (const item of pool) {
        if (!byLesson.has(item.lessonId)) byLesson.set(item.lessonId, []);
        byLesson.get(item.lessonId).push(item);
      }
      const buckets = shuffle([...byLesson.values()].map(items => shuffle(items, random)), random);
      let selected = 0;
      while (selected < perLevel && buckets.some(bucket => bucket.length)) {
        for (const bucket of buckets) {
          if (bucket.length && selected < perLevel) {
            questions.push(bucket.shift());
            selected++;
          }
        }
      }
      if (selected < perLevel) {
        throw new Error('Insufficient valid placement questions for ' + level + ': expected ' + perLevel + ', found ' + selected);
      }
    }
    if (!questions.length) throw new Error('No valid placement questions in this course');
    return questions;
  }

  function grade(questions, answers) {
    if (!Array.isArray(questions) || !questions.length || !Array.isArray(answers) || answers.length !== questions.length) {
      throw new Error('Answers must match the placement question count');
    }
    const byLevel = {};
    for (let i = 0; i < questions.length; i++) {
      const level = questions[i].level;
      if (!LEVELS.includes(level)) throw new Error('Unknown placement level');
      if (!byLevel[level]) byLevel[level] = { correct: 0, total: 0 };
      byLevel[level].total++;
      if (answers[i] === questions[i].answer) byLevel[level].correct++;
    }
    let recommendation = 'A1';
    for (const level of LEVELS) {
      const result = byLevel[level];
      if (!result || result.total === 0) break;
      if (result.total < MIN_QUESTIONS_PER_LEVEL || result.correct / result.total < PASS_THRESHOLD) break;
      recommendation = level;
    }
    const correct = questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0);
    const levelAssessment = LEVELS.filter(level => byLevel[level]).map(level => {
      const result = byLevel[level];
      const ratio = result.correct / result.total;
      return Object.freeze({
        level,
        correct: result.correct,
        total: result.total,
        percentage: Math.round(ratio * 100),
        evidenceSufficient: result.total >= MIN_QUESTIONS_PER_LEVEL,
        passed: result.total >= MIN_QUESTIONS_PER_LEVEL && ratio >= PASS_THRESHOLD
      });
    });
    const firstNotPassed = levelAssessment.find(item => !item.passed);
    const passedLevels = levelAssessment.filter(item => item.passed).length;
    const skillAssessment = SKILLS.map((skill, index) => {
      if (index !== 0) return Object.freeze({
        id: skill.id, label: skill.label, status: 'not_assessed',
        method: null, correct: null, total: 0, percentage: null
      });
      return Object.freeze({
        id: skill.id, label: skill.label, status: 'assessed',
        method: skill.method, correct, total: questions.length,
        percentage: Math.round(correct / questions.length * 100)
      });
    });
    return Object.freeze({
      correct, total: questions.length,
      percentage: Math.round(correct / questions.length * 100),
      recommendation, byLevel, levelAssessment, skillAssessment,
      confidence: 'preliminary',
      confidenceReason: 'The current placement bank uses multiple-choice lesson questions; independent reading, listening, writing and speaking evidence is not yet collected.',
      passedLevels,
      firstNotPassed: firstNotPassed ? firstNotPassed.level : null,
      nextLevel: firstNotPassed ? firstNotPassed.level : null,
      threshold: PASS_THRESHOLD,
      minQuestionsPerLevel: MIN_QUESTIONS_PER_LEVEL
    });
  }

  root.LUGHAT_PLACEMENT_ENGINE = Object.freeze({
    levels: LEVELS, skills: SKILLS, create, grade,
    minQuestionsPerLevel: MIN_QUESTIONS_PER_LEVEL
  });
})(window);
