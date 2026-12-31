(function(root){
  'use strict';
  const COPY={
    mistakes:{title:'تثبيت الأخطاء أولاً',action:'راجع نقاط التعثر ←',detail:'نبدأ بالأخطاء المحفوظة لأنها أكثر ما يحتاج انتباهك الآن.'},
    weak:{title:'تقوية المفردات الأضعف',action:'درّب المفردات الأضعف ←',detail:'نركز على الكلمات التي انخفضت دقة استرجاعها.'},
    srs:{title:'مراجعة المفردات المستحقة',action:'ابدأ مراجعة المفردات ←',detail:'نراجع الكلمات التي حان موعد تثبيتها بالتكرار المتباعد.'},
    lesson:{title:'درس جديد بخطوة واضحة',action:'ابدأ الدرس التالي ←',detail:'لا توجد مراجعات عاجلة؛ تقدم في الدرس التالي.'},
    complete:{title:'مراجعة خفيفة أو لغة أخرى',action:'افتح مركز المراجعة ←',detail:'أكملت الدروس المتاحة؛ حافظ على ما تعلمته أو انتقل إلى لغة أخرى.'}
  };
  function suggest(plan,weekly){
    const kind=plan&&COPY[plan.kind]?plan.kind:'lesson';
    const item=COPY[kind];
    const remaining=Math.max(0,Number(weekly&&weekly.remaining)||0);
    const goalComplete=Boolean(weekly&&weekly.complete);
    const size=Math.max(0,Math.min(20,Number(plan&&plan.sessionSize)||0));
    let detail=item.detail;
    if(goalComplete)detail+=' هدفك الأسبوعي مكتمل؛ اجعل هذه جلسة تثبيت اختيارية.';
    else if(remaining>0)detail+=' هذه الجلسة تحتسب ضمن هدفك الأسبوعي؛ بقي '+remaining+' '+(remaining===1?'جلسة واحدة':'جلسات')+'.';
    return Object.freeze({kind,title:item.title,action:item.action,detail,sessionSize:size,remaining,goalComplete});
  }
  root.LUGHAT_ADAPTIVE_SESSION_PLAN=Object.freeze({suggest});
})(window);
