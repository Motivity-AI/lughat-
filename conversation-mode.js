(function(root){
  'use strict';
  const PERSONAS=Object.freeze([
    Object.freeze({id:'friend',icon:'🤝',label:'صديق ودود',focus:'لغة طبيعية وعفوية',hint:'حافظ على نبرة طبيعية، وشارك تفصيلاً أو اسأل عن تجربة الطرف الآخر.'}),
    Object.freeze({id:'receptionist',icon:'🏨',label:'موظف استقبال',focus:'وضوح المعلومات والطلبات',hint:'اذكر المعلومة الأساسية بوضوح، مثل الاسم أو الموعد أو الغرفة، ثم تحقق من التفاصيل.'}),
    Object.freeze({id:'manager',icon:'💼',label:'مدير عمل',focus:'الاختصار والاحترافية',hint:'قدّم الفكرة باختصار، واذكر السبب أو النتيجة والخطوة التالية بوضوح.'}),
    Object.freeze({id:'support',icon:'🎧',label:'موظف خدمة عملاء',focus:'اللباقة وحل المشكلة',hint:'اشرح المشكلة بهدوء، واذكر ما تتوقعه من حل أو ما المعلومات التي تحتاجها.'})
  ]);
  const DIFFICULTIES=Object.freeze([
    Object.freeze({id:'guided',icon:'🧭',label:'موجّه',description:'خيارات مساعدة مع كتابة ردك',showChoices:true,helper:'تلميح: ابدأ بتحية أو أجب عن السؤال مباشرة، ثم أضف تفصيلاً واحداً.'}),
    Object.freeze({id:'balanced',icon:'⚖️',label:'متوازن',description:'خيارات مساعدة متاحة، والكتابة الحرة مفتوحة',showChoices:true,helper:''}),
    Object.freeze({id:'immersive',icon:'🎙️',label:'انغماس كامل',description:'اكتب ردك بنفسك دون خيارات جاهزة',showChoices:false,helper:'تحدٍّ: كوّن ردك دون الاستعانة بخيارات جاهزة.'})
  ]);
  const persona=id=>PERSONAS.find(item=>item.id===id)||PERSONAS[0];
  const difficulty=id=>DIFFICULTIES.find(item=>item.id===id)||DIFFICULTIES[1];
  function coachingNote(personaId,difficultyId){
    const p=persona(personaId),d=difficulty(difficultyId);
    const level=d.id==='guided'?'تدرّب خطوة بخطوة، ويمكنك الاستعانة بالخيارات.':d.id==='immersive'?'تحدّث من ذاكرتك دون خيارات جاهزة؛ لا تتعجل.':'وازن بين الاستقلال والاستعانة بالخيارات عند الحاجة.';
    return 'مع '+p.label+': '+p.hint+' '+level;
  }
  root.LUGHAT_CONVERSATION_MODE=Object.freeze({personas:PERSONAS,difficulties:DIFFICULTIES,persona,difficulty,coachingNote});
})(window);
