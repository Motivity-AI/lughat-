(function (root) {
  'use strict';
  const LEVELS = Object.freeze(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);

  function normalizeQuestion(raw, level, lessonId) {
    if (!Array.isArray(raw) || raw.length < 3) return null;
    const [q, options, answer, explanation = ''] = raw;
    if (typeof q !== 'string' || !q.trim() || !Array.isArray(options) ||
        options.length < 2 || options.some(x => typeof x !== 'string' || !x.trim()) ||
        typeof answer !== 'string' || !options.includes(answer)) return null;
    return Object.freeze({ q, options: options.slice(), answer, explanation: String(explanation || ''), level, lessonId });
  }

  function create(groups, options) {
    if (!groups || typeof groups !== 'object' || Array.isArray(groups)) throw new Error('Course lesson groups are required');
    const perLevel = Math.max(1, Math.min(20, Number(options && options.perLevel) || 10));
    const questions = [];
    for (const level of LEVELS) {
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
      // Sample across the full course instead of biasing the assessment toward
      // the first lessons. Midpoint sampling is deterministic and spreads items
      // evenly while keeping the result reproducible for QA.
      if (pool.length <= perLevel) {
        questions.push(...pool);
      } else {
        for (let i = 0; i < perLevel; i++) {
          const index = Math.floor(((i + 0.5) * pool.length) / perLevel);
          questions.push(pool[Math.min(pool.length - 1, index)]);
        }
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
      if (result.correct / result.total >= 0.7) recommendation = level;
      else break;
    }
    const correct = questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0);
    return Object.freeze({ correct, total: questions.length, percentage: Math.round(correct / questions.length * 100), recommendation, byLevel, threshold: 0.7 });
  }

  root.LUGHAT_PLACEMENT_ENGINE = Object.freeze({ levels: LEVELS, create, grade });
})(window);
