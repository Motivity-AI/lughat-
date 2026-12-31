(function(root){
  'use strict';
  const LIMIT=8;
  const VALID_INTENTS=new Set(['statement','thanks','question','request','negative']);
  function cleanHistory(history){
    if(!Array.isArray(history))return [];
    return history.slice(-LIMIT).map(item=>{
      if(!item||typeof item!=='object')return null;
      const text=String(item.text||'').trim().slice(0,280);
      const intent=VALID_INTENTS.has(item.intent)?item.intent:'statement';
      const wordCount=Math.max(0,Math.min(100,Number(item.wordCount)||0));
      const turn=Number.isInteger(item.turn)&&item.turn>=0?item.turn:0;
      const promptIntent=VALID_INTENTS.has(item.promptIntent)?item.promptIntent:'';
      return text.length>=2?{text,intent,wordCount,turn,matched:item.matched===true,promptIntent}:null;
    }).filter(Boolean);
  }
  function record(history,entry){
    const safe=cleanHistory(history);
    if(!entry||typeof entry!=='object')return safe;
    const next=cleanHistory([entry]);
    if(!next.length)return safe;
    return safe.filter(item=>item.turn!==next[0].turn).concat(next).slice(-LIMIT);
  }
  function nextStep(result,history){
    const r=result&&typeof result==='object'?result:{};
    const prior=cleanHistory(history).slice(0,-1);
    const previous=prior[prior.length-1];
    if(previous&&previous.intent===r.intent&&r.intent==='question')
      return 'لأنك طرحت سؤالاً في الدور السابق أيضاً، جرّب الآن أن تبني على الإجابة أو تطلب توضيحاً جديداً بدلاً من تكرار السؤال.';
    if(previous&&previous.intent==='question'&&r.matched)
      return 'أجبت عن السؤال السابق؛ الخطوة التالية أن تضيف معلومة جديدة أو تسأل الطرف الآخر عن تجربته حتى يستمر الحوار بشكل طبيعي.';
    if(previous&&previous.intent==='request'&&r.intent==='question')
      return 'حوّلت طلبك إلى سؤال؛ تابع الحوار بتحديد ما الذي ستفعله بعد معرفة الإجابة.';
    if(previous&&previous.intent==='negative'&&r.intent!=='negative')
      return 'انتقلت من الرفض إلى ردّ بنّاء؛ حافظ على هذا المسار بإضافة اقتراح أو بديل واضح.';
    if(previous&&previous.wordCount<4&&Number(r.wordCount)>=4)
      return 'تقدّم جيد: جعلت ردّك أكثر اكتمالاً. أضف الآن تفصيلاً جديداً مرتبطاً بما قيل، لا تكرر الفكرة نفسها.';
    if((Number(r.wordCount)||0)<4)return 'جرّب إضافة تفصيل واحد إلى ردّك: أين؟ متى؟ أو ماذا تحتاج تحديداً؟';
    if(r.intent==='thanks')return 'خطوتك التالية: اربط الشكر بما حدث، ثم اسأل سؤالاً قصيراً يفتح المجال لاستمرار الحديث.';
    if(r.intent==='question')return 'خطوتك التالية: أضف سبب السؤال أو وضّح المعلومة التي ستساعدك الإجابة عنها.';
    if(r.intent==='request')return 'خطوتك التالية: وضّح ما تحتاجه أو متى تحتاجه لتصبح رسالتك أدق.';
    if(r.intent==='negative')return 'خطوتك التالية: اذكر سبب الرفض أو اقترح بديلاً مناسباً للموقف.';
    if(r.matched)return 'خطوتك التالية: أضف تفصيلاً عملياً جديداً مرتبطاً بالموقف، مثل الوقت أو المكان أو الخيار الذي تفضله.';
    return 'خطوتك التالية: وسّع الجملة بتفصيل صغير يجعل الحوار أكثر طبيعية.';
  }
  root.LUGHAT_CONVERSATION_SESSION=Object.freeze({cleanHistory,record,nextStep,limit:LIMIT});
})(window);
