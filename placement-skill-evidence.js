(function (root) {
  'use strict';

  const SKILLS = Object.freeze(['reading', 'listening', 'writing', 'speaking']);
  const LEVELS = Object.freeze(['A1', 'A2', 'B1', 'B2', 'C1']);
  const MIN_TASKS = 2;
  const PASS_THRESHOLD = 0.75;

  function summarize(records) {
    if (!Array.isArray(records)) throw new Error('Skill evidence must be an array');
    const seen = new Set();
    const normalized = [];
    for (const item of records) {
      if (!item || !SKILLS.includes(item.skill) || !LEVELS.includes(item.level) ||
          typeof item.taskId !== 'string' || !item.taskId.trim() ||
          !Number.isFinite(item.score) || !Number.isFinite(item.maxScore) ||
          item.maxScore <= 0 || item.score < 0 || item.score > item.maxScore ||
          !['objective', 'human_review'].includes(item.method)) {
        throw new Error('Invalid skill evidence record');
      }
      if (item.method === 'objective' && !['reading', 'listening'].includes(item.skill)) {
        throw new Error('Productive skills require human-reviewed evidence');
      }
      if (item.method === 'human_review' && !['writing', 'speaking'].includes(item.skill)) {
        throw new Error('Human review is reserved for productive-skill evidence');
      }
      const key = item.skill + '|' + item.level + '|' + item.taskId.trim();
      if (seen.has(key)) throw new Error('Duplicate skill task evidence: ' + key);
      seen.add(key);
      normalized.push({
        skill: item.skill, level: item.level, taskId: item.taskId.trim(),
        score: item.score, maxScore: item.maxScore, method: item.method
      });
    }

    return SKILLS.map(skill => {
      const items = normalized.filter(item => item.skill === skill);
      const byLevel = LEVELS.map(level => {
        const tasks = items.filter(item => item.level === level);
        const score = tasks.reduce((sum, item) => sum + item.score, 0);
        const maxScore = tasks.reduce((sum, item) => sum + item.maxScore, 0);
        const sufficient = tasks.length >= MIN_TASKS;
        const percentage = maxScore ? Math.round(score / maxScore * 100) : null;
        return Object.freeze({
          level, tasks: tasks.length, score, maxScore, percentage,
          evidenceSufficient: sufficient,
          passed: sufficient && percentage >= PASS_THRESHOLD * 100
        });
      }).filter(item => item.tasks > 0);
      let highest = null;
      let firstNotPassed = null;
      let contiguous = true;
      for (const level of LEVELS) {
        const evidence = byLevel.find(item => item.level === level);
        if (!evidence || !evidence.passed) {
          if (!firstNotPassed) firstNotPassed = level;
          contiguous = false;
          break;
        }
        highest = evidence;
      }
      const allObservedSufficient = byLevel.length > 0 && byLevel.every(item => item.evidenceSufficient);
      return Object.freeze({
        skill,
        status: byLevel.length ? 'assessed' : 'not_assessed',
        method: skill === 'reading' || skill === 'listening' ? 'objective' : 'human_review',
        levels: Object.freeze(byLevel),
        recommendedLevel: highest ? highest.level : null,
        firstNotPassed,
        confidence: contiguous && allObservedSufficient ? 'provisional' : 'insufficient'
      });
    });
  }

  root.LUGHAT_SKILL_EVIDENCE = Object.freeze({
    skills: SKILLS, levels: LEVELS, minTasksPerLevel: MIN_TASKS,
    passThreshold: PASS_THRESHOLD, summarize
  });
})(window);
