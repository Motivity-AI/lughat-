(function(root){
  'use strict';
  const ALLOWED=new Set(['statement','thanks','question','request','negative']);
  function summarize(history){
    const turns=(Array.isArray(history)?history:[]).filter(item=>item&&typeof item==='object'&&typeof item.text==='string'&&item.text.trim().length>=2).slice(-8);
    const safe=turns.map(item=>({
      words:Math.max(0,Math.min(100,Number(item.wordCount)||0)),
      intent:ALLOWED.has(item.intent)?item.intent:'statement'
    }));
    const totalWords=safe.reduce((sum,item)=>sum+item.words,0);
    const intents=[...new Set(safe.map(item=>item.intent))];
    const longerReplies=safe.filter(item=>item.words>=4).length;
    const averageWords=safe.length?Math.round(totalWords/safe.length*10)/10:0;
    let feedback='ابدأ بإجابات قصيرة واضحة، ثم أضف تفصيلاً واحداً في كل دور.';
    if(safe.length>=3&&intents.length>=3)feedback='تنوعت وظائف ردودك بين أكثر من غرض؛ حاول الحفاظ على هذا التنوع مع ربط كل رد بما سبقه.';
    else if(safe.length>=2&&longerReplies===safe.length)feedback='حافظت على ردود مكتملة نسبياً؛ جرّب الآن تنويع الأسئلة والطلبات والتعليقات.';
    else if(safe.length>=2)feedback='خطوتك القادمة: وسّع إجابة واحدة على الأقل، وأضف سؤال متابعة يفتح الحوار.';
    return Object.freeze({turns:safe.length,totalWords,averageWords,intentCount:intents.length,longerReplies,feedback});
  }
  root.LUGHAT_CONVERSATION_REVIEW=Object.freeze({summarize});
})(window);
