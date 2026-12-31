(function(root){
  'use strict';
  const PERSONAS=Object.freeze([
    Object.freeze({id:'friend',icon:'🤝',label:'صديق ودود',focus:'لغة طبيعية وعفوية',hint:'حافظ على نبرة طبيعية، وشارك تفصيلاً أو اسأل عن تجربة الطرف الآخر.',missionTitle:'تبادل حديثاً طبيعياً',mission:'شارك تفصيلاً مناسباً عن نفسك، ثم اسأل صديقك سؤال متابعة يُبقي الحديث متبادلاً.'}),
    Object.freeze({id:'receptionist',icon:'🏨',label:'موظف استقبال',focus:'وضوح المعلومات والطلبات',hint:'اذكر المعلومة الأساسية بوضوح، مثل الاسم أو الموعد أو الغرفة، ثم تحقق من التفاصيل.',missionTitle:'أنهِ طلباً بوضوح',mission:'اجمع المعلومات الضرورية، استخدم عبارات مهذبة، وأكّد التفاصيل قبل إنهاء الطلب.'}),
    Object.freeze({id:'manager',icon:'💼',label:'مدير عمل',focus:'الاختصار والاحترافية',hint:'قدّم الفكرة باختصار، واذكر السبب أو النتيجة والخطوة التالية بوضوح.',missionTitle:'قدّم موقفاً مهنياً',mission:'اعرض الفكرة بإيجاز، وضّح الأولوية أو الموعد، واختم بخطوة عملية متفق عليها.'}),
    Object.freeze({id:'support',icon:'🎧',label:'موظف خدمة عملاء',focus:'اللباقة وحل المشكلة',hint:'اشرح المشكلة بهدوء، واذكر ما تتوقعه من حل أو ما المعلومات التي تحتاجها.',missionTitle:'حوّل المشكلة إلى خطوة حل',mission:'أظهر تفهماً للمشكلة، اطلب التفاصيل الضرورية، ثم اقترح خطوة مساعدة واضحة.'})
  ]);
  const DIFFICULTIES=Object.freeze([
    Object.freeze({id:'guided',icon:'🧭',label:'موجّه',description:'خيارات مساعدة مع كتابة ردك',showChoices:true,helper:'تلميح: ابدأ بتحية أو أجب عن السؤال مباشرة، ثم أضف تفصيلاً واحداً.'}),
    Object.freeze({id:'balanced',icon:'⚖️',label:'متوازن',description:'خيارات مساعدة متاحة، والكتابة الحرة مفتوحة',showChoices:true,helper:''}),
    Object.freeze({id:'immersive',icon:'🎙️',label:'انغماس كامل',description:'اكتب ردك بنفسك دون خيارات جاهزة',showChoices:false,helper:'تحدٍّ: كوّن ردك دون الاستعانة بخيارات جاهزة.'})
  ]);
  const DIALOGUE={"en":{"friend":["A friend","Hey! Great to see you. Let's have a chat."],"receptionist":["Receptionist","Welcome. How may I assist you today?"],"manager":["Manager","Good morning. Let's begin with the main point."],"support":["Customer support","Hello. I'm here to help. What can I do for you?"]},"es":{"friend":["Amigo","¡Hola! Qué gusto verte. Vamos a charlar."],"receptionist":["Recepcionista","Bienvenido. ¿En qué puedo ayudarle hoy?"],"manager":["Gerente","Buenos días. Empecemos por el punto principal."],"support":["Atención al cliente","Hola. Estoy aquí para ayudarte. ¿Qué necesitas?"]},"it":{"friend":["Amico","Ehi! Che bello vederti. Facciamo due chiacchiere."],"receptionist":["Receptionist","Benvenuto. Come posso aiutarla oggi?"],"manager":["Responsabile","Buongiorno. Iniziamo dal punto principale."],"support":["Assistenza clienti","Salve. Sono qui per aiutarla. Di cosa ha bisogno?"]},"fr":{"friend":["Ami","Salut ! Ravi de te voir. On prend le temps de discuter."],"receptionist":["Réceptionniste","Bienvenue. Comment puis-je vous aider aujourd’hui ?"],"manager":["Responsable","Bonjour. Commençons par le point essentiel."],"support":["Service client","Bonjour. Je suis là pour vous aider. De quoi avez-vous besoin ?"]},"de":{"friend":["Freund","Hey! Schön, dich zu sehen. Lass uns ein bisschen plaudern."],"receptionist":["Rezeption","Willkommen. Wie kann ich Ihnen heute helfen?"],"manager":["Manager","Guten Morgen. Beginnen wir mit dem wichtigsten Punkt."],"support":["Kundenservice","Guten Tag. Ich bin hier, um Ihnen zu helfen. Was brauchen Sie?"]},"ru":{"friend":["Друг","Привет! Рад тебя видеть. Давай немного поболтаем."],"receptionist":["Администратор","Добро пожаловать. Чем я могу вам сегодня помочь?"],"manager":["Руководитель","Доброе утро. Давайте начнём с главного."],"support":["Служба поддержки","Здравствуйте. Я готов помочь. Что вам нужно?"]},"tr":{"friend":["Arkadaş","Selam! Seni görmek güzel. Biraz sohbet edelim."],"receptionist":["Resepsiyon görevlisi","Hoş geldiniz. Bugün size nasıl yardımcı olabilirim?"],"manager":["Yönetici","Günaydın. Önce ana konuyla başlayalım."],"support":["Müşteri hizmetleri","Merhaba. Size yardımcı olmak için buradayım. Ne yapabilirim?"]},"ar":{"friend":["صديق","أهلاً! سعيد برؤيتك. ما رأيك أن نتحدث قليلاً؟"],"receptionist":["موظف الاستقبال","أهلاً بك. كيف يمكنني مساعدتك اليوم؟"],"manager":["مدير العمل","صباح الخير. لنبدأ بالنقطة الأساسية."],"support":["خدمة العملاء","مرحباً بك. أنا هنا لمساعدتك. ما الذي تحتاج إليه؟"]},"sw":{"friend":["Rafiki","Hujambo! Nimefurahi kukuona. Tuongee kidogo."],"receptionist":["Mhudumu wa mapokezi","Karibu. Ninaweza kukusaidiaje leo?"],"manager":["Meneja","Habari za asubuhi. Tuanze na jambo kuu."],"support":["Huduma kwa wateja","Habari. Niko hapa kukusaidia. Unahitaji nini?"]}};
  function dialogue(personaId,language){
    const selected=persona(personaId),pack=DIALOGUE[language]||DIALOGUE.en;
    const line=pack[selected.id]||DIALOGUE.en[selected.id];
    return Object.freeze({label:line[0],opening:line[1]});
  }
  const persona=id=>PERSONAS.find(item=>item.id===id)||PERSONAS[0];
  const difficulty=id=>DIFFICULTIES.find(item=>item.id===id)||DIFFICULTIES[1];
  function mission(personaId,difficultyId){
    const p=persona(personaId),d=difficulty(difficultyId);
    const approach=d.id==='guided'?'ابدأ بجملة بسيطة واستعن بالتلميح عند الحاجة.':d.id==='immersive'?'كوّن ردك من دون خيارات جاهزة، وحاول إضافة سبب أو تفصيل.':'وازن بين الوضوح والاستقلال، واكتب ردك بأسلوبك متى استطعت.';
    return Object.freeze({title:p.missionTitle,text:p.mission,approach});
  }
  function coachingNote(personaId,difficultyId){
    const p=persona(personaId),d=difficulty(difficultyId);
    const level=d.id==='guided'?'تدرّب خطوة بخطوة، ويمكنك الاستعانة بالخيارات.':d.id==='immersive'?'تحدّث من ذاكرتك دون خيارات جاهزة؛ لا تتعجل.':'وازن بين الاستقلال والاستعانة بالخيارات عند الحاجة.';
    return 'مع '+p.label+': '+p.hint+' '+level;
  }
  root.LUGHAT_CONVERSATION_MODE=Object.freeze({personas:PERSONAS,difficulties:DIFFICULTIES,persona,difficulty,coachingNote,dialogue,mission});
})(window);
