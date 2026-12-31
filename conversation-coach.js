(function(root){
  'use strict';
  const TIPS={
    short:'جرّب إضافة تفصيل واحد: أين؟ متى؟ أو ماذا تحتاج تحديداً؟',
    thanks:'خطوتك التالية: أضف سؤالاً قصيراً أو اسأل إن كان هناك شيء آخر تحتاجه.',
    question:'خطوتك التالية: أضف سبب السؤال أو تفصيلاً يوضح ما تريد معرفته.',
    request:'خطوتك التالية: وضّح ما تحتاجه أو متى تحتاجه لتصبح رسالتك أدق.',
    negative:'خطوتك التالية: اذكر سبب الرفض أو اقترح بديلاً مناسباً.',
    context:'خطوتك التالية: أضف تفصيلاً عملياً مرتبطاً بالموقف، مثل الوقت أو المكان أو الخيار الذي تفضله.',
    expand:'خطوتك التالية: وسّع الجملة بتفصيل صغير حتى يصبح الحوار أكثر طبيعية.'
  };
  function nextStep(result){
    const r=result&&typeof result==='object'?result:{};
    if((Number(r.wordCount)||0)<4)return TIPS.short;
    if(r.intent==='thanks')return TIPS.thanks;
    if(r.intent==='question')return TIPS.question;
    if(r.intent==='request')return TIPS.request;
    if(r.intent==='negative')return TIPS.negative;
    if(r.matched)return TIPS.context;
    return TIPS.expand;
  }
  root.LUGHAT_CONVERSATION_COACH=Object.freeze({nextStep});
})(window);
