(function(root){
  'use strict';
  function buildDrills(mission){
    const goals=mission&&Array.isArray(mission.goals)?mission.goals:[];
    return Object.freeze(goals.filter(goal=>goal&&!goal.achieved&&typeof goal.id==='string').map(goal=>Object.freeze({
      id:goal.id,label:String(goal.label||'هدف المحادثة'),hint:String(goal.hint||'أضف تفصيلاً واضحاً إلى ردك.'),
      instruction:'اكتب رداً باللغة التي تتعلمها، وحاول تطبيق هذا الهدف في جملة طبيعية.'
    })));
  }
  function assessAttempt(value,reflection){
    const text=String(value||'').trim();
    const words=(text.match(/[\\p{L}\\p{N}]+/gu)||[]);
    const ready=words.length>=3;
    const choice=['unsure','partly','confident'].includes(reflection)?reflection:'partly';
    const reflectionFeedback={
      unsure:'لا بأس. اقرأ التلميح مرة أخرى، واستمع إلى المثال في الدرس إن توفر، ثم جرّب صياغة أبسط.',
      partly:'خطوة جيدة. حدّد كلمة أو تفصيلاً واحداً يمكنك تحسينه، ثم أعد المحاولة.',
      confident:'رائع أنك واثق من محاولتك. جرّب الآن قولها بصياغة مختلفة أو استخدامها في موقف آخر.'
    }[choice];
    return Object.freeze({ready,wordCount:words.length,reflection:choice,
      feedback:ready?'سُجلت محاولة تدريبية من '+words.length+' كلمات. راجع بنفسك هل تناولت الهدف المطلوب؛ هذا الفحص لا يحكم على صحة المعنى أو القواعد.':'أضف ثلاث كلمات على الأقل، واجعل ردك مرتبطاً بالهدف، ثم تحقق مرة أخرى.',
      reflectionFeedback});
  }
  root.LUGHAT_CONVERSATION_PRACTICE=Object.freeze({buildDrills,assessAttempt});
})(window);
