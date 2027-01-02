(function (root) {
  'use strict';
  const SKILLS = Object.freeze(['reading', 'listening']);
  function reconcile(knowledgeResult, skillSummaries) {
    if (!knowledgeResult || !Array.isArray(skillSummaries)) throw new Error('Knowledge and skill evidence are required');
    const observed = SKILLS.map(skill => skillSummaries.find(item => item && item.skill === skill));
    const complete = observed.every(item => item && item.status === 'assessed' && item.recommendedLevel && item.confidence === 'provisional');
    const knowledgeLevel = knowledgeResult.recommendation || null;
    if (!complete) return Object.freeze({status:'incomplete', recommendation:knowledgeLevel, knowledgeLevel, receptiveLevel:null});
    const readingLevel = observed[0].recommendedLevel, listeningLevel = observed[1].recommendedLevel;
    if (readingLevel !== listeningLevel) return Object.freeze({status:'skill_disagreement', recommendation:null, knowledgeLevel, readingLevel, listeningLevel});
    if (knowledgeLevel !== readingLevel) return Object.freeze({status:'evidence_conflict', recommendation:null, knowledgeLevel, receptiveLevel:readingLevel});
    return Object.freeze({status:'aligned', recommendation:knowledgeLevel, knowledgeLevel, receptiveLevel:readingLevel});
  }
  root.LUGHAT_PLACEMENT_RECONCILIATION = Object.freeze({reconcile});
})(window);
