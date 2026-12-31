(function(root){
  'use strict';
  function finite(value,fallback){const n=Number(value);return Number.isFinite(n)?n:fallback;}
  function analyze(input){
    const state=input&&input.state&&typeof input.state==='object'?input.state:{};
    const lessons=Array.isArray(input&&input.lessons)?input.lessons:[];
    const day=finite(input&&input.today,Math.floor(Date.now()/86400000));
    const done=new Set(Array.isArray(state.done)?state.done:[]);
    const mistakes=Array.isArray(state.mistakes)?state.mistakes:[];
    const entries=Object.entries(state.srs&&typeof state.srs==='object'?state.srs:{})
      .filter(([,item])=>item&&typeof item==='object');
    const measured=entries.map(([word,item])=>{
      const stats=item.stats&&typeof item.stats==='object'?item.stats:{};
      const attempts=Math.max(0,finite(stats.attempts,0));
      const correct=Math.max(0,Math.min(attempts,finite(stats.correct,0)));
      const wrong=Math.max(0,finite(stats.wrong,Math.max(0,attempts-correct)));
      const accuracy=attempts?correct/attempts:null;
      const times=Array.isArray(stats.recentMs)?stats.recentMs.map(Number).filter(n=>Number.isFinite(n)&&n>=0):[];
      const averageMs=times.length?Math.round(times.reduce((a,b)=>a+b,0)/times.length):null;
      return {word,ar:String(item.ar||''),due:finite(item.due,day+99999),box:Math.max(0,finite(item.box,0)),attempts,correct,wrong,accuracy,averageMs};
    });
    const due=measured.filter(item=>item.due<=day)
      .sort((a,b)=>(a.due-b.due)||(a.box-b.box)||(a.accuracy??1)-(b.accuracy??1));
    const weak=measured.filter(item=>item.attempts>=2&&item.accuracy!==null&&item.accuracy<0.7)
      .sort((a,b)=>a.accuracy-b.accuracy||b.wrong-a.wrong||b.attempts-a.attempts);
    const nextLesson=lessons.find(item=>item&&typeof item.id==='string'&&!done.has(item.id))||null;
    let kind='lesson',title='خطوتك التالية جاهزة',detail='ابدأ درساً جديداً لبناء مهارة إضافية.';
    if(mistakes.length){kind='mistakes';title='لنثبت ما تعلّمته أولاً';detail='هناك '+mistakes.length+' خطأ محفوظاً يحتاج إلى مراجعة قبل الانتقال.';}
    else if(weak.length){kind='weak';title='وجدنا مفردات تحتاج تدريباً إضافياً';detail='بعض الكلمات تقل دقة استرجاعها عن 70% بعد محاولتين أو أكثر.';}
    else if(due.length){kind='srs';title='حان موعد مراجعة مفرداتك';detail='لديك '+due.length+' مفردة مستحقة للمراجعة المتباعدة.';}
    else if(!nextLesson){kind='complete';title='أكملت كل الدروس المتاحة';detail='حافظ على المفردات أو اختر لغة أخرى لمواصلة التعلّم.';}
    const attempts=measured.reduce((sum,item)=>sum+item.attempts,0);
    const correct=measured.reduce((sum,item)=>sum+item.correct,0);
    const sessionSize=kind==='mistakes'?Math.min(6,mistakes.length):kind==='weak'?Math.min(5,weak.length):kind==='srs'?Math.min(8,due.length):0;
    return Object.freeze({kind,title,detail,mistakeCount:mistakes.length,dueCount:due.length,weakCount:weak.length,
      attempts,accuracy:attempts?Math.round(correct/attempts*100):null,
      focus:weak[0]||null,dueItems:due.slice(0,10),weakItems:weak.slice(0,10),nextLesson,
      sessionSize,totalTracked:measured.length});
  }
  root.LUGHAT_ADAPTIVE_COACH=Object.freeze({analyze});
})(window);
