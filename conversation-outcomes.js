(function(root){
  'use strict';
  const INTENTS=new Set(['statement','thanks','question','request','negative']);
  const RULES=Object.freeze({
    introduce:[
      {id:'introduce-yourself',label:'قدّمت معلومة عن نفسك',hint:'أضف اسمك أو بلدك أو عملك.',intents:['statement'],terms:['my name','i am','i\'m','i work','i am from','soy','me llamo','mi chiamo','lavoro','je m’appelle','je suis','ich heiße','ich komme','меня зовут','я из','я работаю','benim adım','ben','naitwa','ninaitwa','اسمي','أنا من','أعمل','انا من']},
      {id:'continue-conversation',label:'فتحت المجال لاستمرار الحديث',hint:'اسأل سؤال متابعة مرتبطاً بما قيل.',intents:['question'],terms:['?','¿','؟','come','dove','what','where','how','why','qué','dónde','как','где','nerede','nini','ماذا','أين','كيف','لماذا']}
    ],
    cafe:[
      {id:'place-order',label:'عبّرت عن طلبك بوضوح',hint:'استخدم طلباً مهذباً أو اذكر ما تريد.',intents:['request'],terms:['i would like','i want','can i have','quisiera','quiero','vorrei','je voudrais','ich möchte','я хочу','istiyorum','alabilir miyim','ningependa','naomba','أريد','عايز','ممكن','من فضلك']},
      {id:'customize-order',label:'حددت تفضيلاً في طلبك',hint:'أضف تفصيلاً مثل الحجم أو السكر أو الحرارة.',terms:['large','small','hot','cold','sugar','milk','without','size','grande','pequeño','caldo','freddo','groß','klein','heiß','kalt','большой','маленький','горячий','холодный','büyük','küçük','sukari','maziwa','bila','كبير','صغير','ساخن','بارد','سكر','حليب','بدون']}
    ],
    airport:[
      {id:'ask-travel-information',label:'طلبت معلومة عن الرحلة',hint:'اسأل عن البوابة أو موعد الرحلة أو الصعود.',intents:['question'],terms:['flight','gate','boarding','departure','terminal','vuelo','puerta','embarque','volo','gate','abflug','flug','рейс','выход','посадк','uçuş','kapı','ndege','lango','رحلة','بوابة','إقلاع','الصعود']},
      {id:'confirm-travel-detail',label:'حددت تفصيلاً عملياً للسفر',hint:'اذكر رقم البوابة أو الوقت أو المحطة.',terms:['gate','terminal',' at ','am','pm','o’clock','number','puerta','terminal','um','час','номер','saa','namba','رقم','الساعة','المحطة','البوابة']}
    ],
    hotel:[
      {id:'request-hotel-service',label:'وضّحت طلبك في الفندق',hint:'اطلب خدمة أو تغييراً محدداً.',intents:['request'],terms:['room','towel','clean','change','checkout','check-out','late','booking','habitación','toalla','camera','asciugamano','zimmer','handtuch','номер','полотенце','oda','havlu','chumba','taulo','غرفة','منشفة','تنظيف','تغيير','حجز','تمديد']},
      {id:'clarify-hotel-details',label:'أضفت تفصيلاً للحجز أو الإقامة',hint:'اذكر التاريخ أو عدد الليالي أو رقم الغرفة.',terms:['night','nights','tomorrow','today','room number','date','noche','noches','giorno','notte','nacht','nächte','ночь','дня','gece','usiku','ليلة','ليالي','غداً','اليوم','رقم الغرفة']}
    ],
    work:[
      {id:'present-work-idea',label:'شرحت فكرة أو معلومة مهنية',hint:'قدّم الفكرة بجملة واضحة مع تفصيل واحد.',minWords:5,intents:['statement'],terms:['idea','project','plan','proposal','idea','proyecto','proposta','projekt','проект','fikir','wazo','فكرة','مشروع','خطة']},
      {id:'seek-clarification',label:'طلبت توضيحاً عند الحاجة',hint:'اسأل عن نقطة محددة تحتاج إلى توضيح.',intents:['question'],terms:['clarify','explain','mean','could you','what do you mean','explicar','aclarar','spiegare','erklären','объяснить','açıklar','eleza','وضح','تشرح','ماذا تقصد']}
    ],
    shopping:[
      {id:'state-shopping-need',label:'حددت ما تبحث عنه',hint:'اذكر المنتج أو المقاس أو اللون المطلوب.',intents:['request'],terms:['looking for','i need','size','colour','color','busco','necesito','cerco','größe','размер','beden','rangi','ninahitaji','أبحث','أحتاج','مقاس','لون']},
      {id:'compare-or-exchange',label:'استفسرت عن السعر أو الاستبدال',hint:'اسأل عن السعر أو الخصم أو سياسة الاستبدال.',intents:['question','request'],terms:['price','cost','discount','exchange','return','refund','precio','cambio','prezzo','umtausch','цена','обмен','fiyat','kubadilisha','bei','استبدال','سعر','خصم','إرجاع']}
    ],
    directions:[
      {id:'ask-for-directions',label:'طلبت إرشادات للوصول',hint:'اسأل عن مكان أو طريق أو وسيلة وصول.',intents:['question'],terms:['where','how do i get','which way','directions','dónde','cómo llego','dove','come arrivo','wo','wie komme','где','как пройти','nerede','nasıl giderim','wapi','njia','أين','كيف أصل','الطريق','اتجاه']},
      {id:'confirm-route',label:'تحققت من تفصيل في الطريق',hint:'أكد نقطة مرجعية أو وسيلة النقل أو المسافة.',terms:['left','right','straight','next to','near','bus','station','izquierda','derecha','gauche','droite','links','rechts','налево','направо','sol','sağ','kushoto','kulia','يسار','يمين','مباشرة','محطة','قريب']}
    ],
    'work-meeting':[
      {id:'contribute-to-meeting',label:'قدّمت فكرة أو اقتراحاً',hint:'شارك اقتراحاً واضحاً مرتبطاً بموضوع الاجتماع.',minWords:5,intents:['statement','request'],terms:['suggest','propose','recommend','idea','podríamos','propongo','suggerisco','vorschlage','предлагаю','öneriyorum','napendekeza','أقترح','أرى أن','يمكننا']},
      {id:'agree-next-step',label:'حددت خطوة تالية أو موعداً',hint:'اتفق على مسؤولية أو موعد أو إجراء تالٍ.',intents:['request','question'],terms:['next step','deadline','by friday','tomorrow','follow up','próximo paso','fecha límite','prossimo passo','nächster schritt','следующий шаг','sonraki adım','hatua inayofuata','الخطوة التالية','الموعد','غداً','متابعة']}
    ],
    'phone-call':[
      {id:'identify-contact',label:'وضّحت بمن تريد التحدث',hint:'اذكر اسم الشخص أو القسم الذي تطلبه.',terms:['speak to','talk to','ask for','manager','department','hablar con','parlare con','sprechen','поговорить','görüşmek','zungumza','التحدث إلى','أريد المدير','قسم']},
      {id:'leave-message',label:'قدّمت رسالة أو وسيلة للمتابعة',hint:'اترك رسالة أو اسمك أو وقتاً مناسباً للاتصال.',terms:['message','call back','callback','my number','contact me','mensaje','richiamare','nachricht','перезвонить','mesaj','ujumbe','اتصل بي','رسالة','رقمي','عاود الاتصال']}
    ],
    'resolve-issue':[
      {id:'explain-problem',label:'شرحت المشكلة التي تواجهك',hint:'صف ما حدث أو ما لا يعمل بصورة محددة.',terms:['problem','issue','broken','wrong','damaged','late','missing','problema','roto','problema','guasto','kaputt','falsch','проблема','сломал','yanlış','tatizo','imeharibika','مشكلة','معطل','خطأ','تالف','متأخر','ناقص']},
      {id:'request-resolution',label:'طلبت حلاً أو بديلاً',hint:'اطلب إصلاحاً أو استبدالاً أو حلاً واضحاً.',intents:['request'],terms:['fix','replace','refund','solution','resolve','arreglar','reemplazar','soluzione','ersetzen','решение','исправить','değiştir','suluhisho','rekebisha','حل','إصلاح','استبدال','تعويض']}
    ]
  });
  function evaluateMission(scenarioId,history){
    const rules=RULES[String(scenarioId||'')]||[];
    const turns=(Array.isArray(history)?history:[]).filter(item=>item&&typeof item.text==='string').slice(-8);
    const goals=rules.map(rule=>{
      const hit=turns.some(item=>{
        const text=item.text.toLocaleLowerCase();
        const words=Number(item.wordCount)||text.trim().split(/\s+/).filter(Boolean).length;
        const intent=INTENTS.has(item.intent)?item.intent:'statement';
        const intentHit=Array.isArray(rule.intents)&&rule.intents.includes(intent);
        const termHit=Array.isArray(rule.terms)&&rule.terms.some(term=>text.includes(term));
        const lengthHit=Number(rule.minWords)>0&&words>=rule.minWords;
        return termHit||intentHit&&(!rule.terms||!rule.terms.length)||lengthHit&&(!rule.terms||!rule.terms.length);
      });
      return Object.freeze({id:rule.id,label:rule.label,hint:rule.hint,achieved:hit});
    });
    const achievedCount=goals.filter(goal=>goal.achieved).length;
    const total=goals.length;
    const percentage=total?Math.round(achievedCount/total*100):0;
    const feedback=!total?'لا تتوفر مؤشرات مخصصة لهذا الموقف بعد.':achievedCount===total?'ظهرت مؤشرات على تحقيق هدفي الموقف في ردودك. جرّب الآن صياغة أكثر تنوعاً أو موقفاً أصعب.':achievedCount?'حققت بعض مؤشرات المهمة. راجع الهدف المتبقي وحاول تضمينه في ردّك في المرة القادمة.':'لم تظهر المؤشرات المطلوبة بوضوح بعد؛ استخدم التلميحات لتجربة رد أكثر تحديداً.';
    return Object.freeze({scenarioId:String(scenarioId||''),achievedCount,total,percentage,goals:Object.freeze(goals),feedback});
  }
  root.LUGHAT_CONVERSATION_OUTCOMES=Object.freeze({evaluateMission});
})(window);
