(function(root){
  'use strict';
  function buildDrills(mission){
    const goals=mission&&Array.isArray(mission.goals)?mission.goals:[];
    return Object.freeze(goals.filter(goal=>goal&&!goal.achieved&&typeof goal.id==='string').map(goal=>Object.freeze({
      id:goal.id,
      label:String(goal.label||'هدف المحادثة'),
      hint:String(goal.hint||'أضف تفصيلاً واضحاً إلى ردك.'),
      instruction:'اكتب رداً باللغة التي تتعلمها، وحاول تطبيق هذا الهدف في جملة طبيعية.'
    })));
  }
  function assessAttempt(value){
    const text=String(value||'').trim();
    const words=(text.match(/[\p{L}\p{N}]+/gu)||[]);
    const ready=words.length>=3;
    return Object.freeze({
      ready,
      wordCount:words.length,
      feedback:ready
        ?'سُجلت محاولة تدريبية من '+words.length+' كلمات. راجع بنفسك هل تناولت الهدف المطلوب؛ هذا الفحص لا يحكم على صحة المعنى أو القواعد.'
        :'أضف ثلاث كلمات على الأقل، واجعل ردك مرتبطاً بالهدف، ثم تحقق مرة أخرى.'
    });
  }
  root.LUGHAT_CONVERSATION_PRACTICE=Object.freeze({buildDrills,assessAttempt});
})(window);
