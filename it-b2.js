(function () {
'use strict';
/* LUGHAT GLOBAL — Italiano B2. Upper-intermediate curriculum.
   Not published until all B2 lessons and full language acceptance pass. */
window.LESSONS_B2 = [];
const L = (n, t, w, s, c) => ({
  id: 'it-b2-' + String(n).padStart(3, '0'), t, w, s, c
});
window.LESSONS_B2.push(
L(1,'Congiuntivo in subordinate complesse — congiuntivo في الجمل التابعة المركبة',[
 ['a patto che','شريطة أن'],['ammesso che','على افتراض أن'],['sempre che','بشرط أن'],['a condizione che','بشرط أن'],['purché','شريطة أن'],['qualora','في حال'],['la subordinata','الجملة التابعة'],['la sfumatura','الدلالة الدقيقة']
],[
 ['Accetteremo la proposta, a patto che vengano chiariti tutti i dettagli.','سنقبل المقترح شريطة توضيح جميع التفاصيل.'],
 ['Ammesso che il piano sia realistico, potremmo avviarlo a giugno.','على افتراض أن الخطة واقعية، يمكننا إطلاقها في يونيو.'],
 ['Puoi utilizzare i dati, purché ne indichi la fonte.','يمكنك استخدام البيانات شريطة أن تذكر مصدرها.'],
 ['Qualora emergessero difficoltà, sarebbe opportuno intervenire subito.','في حال ظهرت صعوبات، سيكون من المناسب التدخل فوراً.']
],[
 ['«A patto che» غالباً يتطلب…',['congiuntivo','indicativo passato','imperativo'],'congiuntivo','تقدم a patto che شرطاً، ويتبعها congiuntivo عادة.'],
 ['«Ammesso che» تعني…',['على افتراض أن','على الرغم من أن','بسبب أن'],'على افتراض أن','Ammesso che تقدم فرضية أو شرطاً محتملاً.'],
 ['«Qualora emergessero» تستخدم…',['congiuntivo imperfetto','indicativo presente','futuro anteriore'],'congiuntivo imperfetto','Emergessero صيغة congiuntivo imperfetto مع احتمال مستقبلي أو افتراضي.'],
 ['«La sfumatura» تعني…',['الدلالة الدقيقة أو الفارق الطفيف','النتيجة النهائية','القاعدة الصارمة'],'الدلالة الدقيقة أو الفارق الطفيف','Sfumatura تشير إلى فرق دقيق في المعنى أو النبرة.']
]),
L(2,'Periodo ipotetico misto — الشرط المختلط',[
 ['se avessi accettato','لو كنت قد قبلت'],['oggi sarei','لكنت اليوم'],['se non avesse piovuto','لو لم تمطر'],['avremmo potuto','لكنا استطعنا'],['la conseguenza attuale','النتيجة الحالية'],['la causa passata','السبب الماضي'],['il rimpianto','الندم'],['la circostanza','الظرف']
],[
 ['Se avessi accettato quell’offerta, oggi lavorerei all’estero.','لو كنت قد قبلت ذلك العرض، لكنت أعمل اليوم في الخارج.'],
 ['Se non avesse perso il treno, sarebbe già qui.','لو لم يفُته القطار، لكان هنا بالفعل.'],
 ['Se avessimo investito prima, ora avremmo più risorse.','لو كنا قد استثمرنا مبكراً، لكانت لدينا موارد أكثر الآن.'],
 ['Se avessi seguito il consiglio, non mi troverei in questa situazione.','لو كنت قد اتبعت النصيحة، لما وجدت نفسي في هذا الوضع.']
],[
 ['الشرط المختلط يربط غالباً…',['سبباً ماضياً بنتيجة حاضرة','حدثين مستقبليين فقط','عادة حاضرة بحدث ماضٍ'],'سبباً ماضياً بنتيجة حاضرة','يجمع هذا التركيب بين congiuntivo trapassato وcondizionale presente بحسب المعنى.'],
 ['«Se avessi accettato» هي…',['congiuntivo trapassato','condizionale passato','indicativo imperfetto'],'congiuntivo trapassato','Avessi + participio passato يصوغ congiuntivo trapassato.'],
 ['«Oggi lavorerei» تعبر عن…',['نتيجة افتراضية في الحاضر','حقيقة ماضية','أمر مباشر'],'نتيجة افتراضية في الحاضر','Condizionale presente يصف النتيجة الحالية للشرط الماضي.'],
 ['أي تركيب صحيح؟',['Se fossi partito prima, ora sarei già arrivato','Se parto ieri, ora arrivavo','Se partivo domani, sarei arrivato'],'Se fossi partito prima, ora sarei già arrivato','Congiuntivo trapassato يقدم الشرط الماضي، والنتيجة تستخدم condizionale.']
]),
L(3,'Nominalizzazione e stile formale — تحويل الأفعال إلى أسماء والأسلوب الرسمي',[
 ['la realizzazione','التنفيذ / الإنجاز'],['l’attuazione','التطبيق'],['la valutazione','التقييم'],['il raggiungimento','البلوغ / التحقيق'],['la riduzione','التقليل'],['l’incremento','الزيادة'],['la gestione','الإدارة'],['l’approvazione','الموافقة']
],[
 ['La realizzazione del progetto richiede un coordinamento efficace.','يتطلب تنفيذ المشروع تنسيقاً فعالاً.'],
 ['L’approvazione del bilancio è prevista per la prossima settimana.','من المقرر الموافقة على الميزانية الأسبوع المقبل.'],
 ['La riduzione dei costi non deve compromettere la qualità.','يجب ألا يؤثر خفض التكاليف سلباً في الجودة.'],
 ['Il raggiungimento degli obiettivi sarà oggetto di una valutazione.','سيكون تحقيق الأهداف موضوعاً للتقييم.']
],[
 ['Nominalizzazione تعني…',['تحويل الفعل أو الصفة إلى اسم','تحويل الاسم إلى فعل أمر','حذف أدوات التعريف'],'تحويل الفعل أو الصفة إلى اسم','تستخدم الاسمية في الأسلوب الرسمي والمكتوب لتكثيف المعلومات.'],
 ['«L’attuazione» ترتبط بالفعل…',['attuare','attendere','attirare'],'attuare','Attuazione هي اسم يدل على تنفيذ خطة أو إجراء.'],
 ['«Il raggiungimento degli obiettivi» تعني…',['تحقيق الأهداف','تأجيل الأهداف','تغيير الأهداف'],'تحقيق الأهداف','Raggiungimento اسم من raggiungere.'],
 ['الأسلوب الاسمي الرسمي غالباً يجعل النص…',['أكثر تكثيفاً ورسمية','أكثر حوارية بالضرورة','بلا معنى واضح'],'أكثر تكثيفاً ورسمية','تستخدم الأسماء المجردة لتلخيص العمليات والأفكار في النصوص الرسمية.']
]),
L(4,'Connettivi concessivi e avversativi — أدوات التنازل والتضاد المتقدمة',[
 ['nondimeno','ومع ذلك'],['ciò nonostante','على الرغم من ذلك'],['per quanto','مهما / بقدر ما'],['seppure','ولو أن'],['benché','رغم أن'],['viceversa','وعلى العكس'],['in contrapposizione a','على النقيض من'],['l’apparente contraddizione','التناقض الظاهري']
],[
 ['Il progetto è costoso; nondimeno, i benefici potrebbero superare le spese.','المشروع مكلف؛ ومع ذلك قد تفوق فوائده نفقاته.'],
 ['Per quanto la proposta sia interessante, presenta alcuni rischi.','مهما كان المقترح مثيراً للاهتمام، فإنه ينطوي على بعض المخاطر.'],
 ['Seppure con risorse limitate, il gruppo ha raggiunto risultati notevoli.','رغم محدودية الموارد، حققت المجموعة نتائج ملحوظة.'],
 ['La prima soluzione riduce i tempi; viceversa, la seconda migliora la qualità.','يقلل الحل الأول الوقت؛ وعلى العكس يحسن الثاني الجودة.']
],[
 ['«Nondimeno» تعني…',['ومع ذلك','بناءً على ذلك','على سبيل المثال'],'ومع ذلك','Nondimeno أداة استدراك رسمية.'],
 ['«Per quanto» قد تقدم…',['تنازلاً أو قيداً','نتيجة مؤكدة','ترتيباً زمنياً فقط'],'تنازلاً أو قيداً','Per quanto يمكن أن تقدم فكرة لا تلغي ما يليها.'],
 ['«Viceversa» تعني…',['وعلى العكس','في الوقت نفسه','بالتأكيد'],'وعلى العكس','Viceversa تقدم علاقة عكسية بين حالتين.'],
 ['«Seppure» غالباً تتبعها…',['صيغة congiuntivo أو gerundio بحسب البناء','أداة تعريف','فعل أمر فقط'],'صيغة congiuntivo أو gerundio بحسب البناء','Seppure أداة تنازل ويمكن أن تتبعها صيغ مختلفة وفق التركيب.']
]),
L(5,'Discorso indiretto e consecutio temporum — الكلام المنقول وتتابع الأزمنة',[
 ['aveva sostenuto che','كان قد أكد أن'],['avrebbe aggiunto che','كان سيضيف أن'],['avesse dichiarato','كان قد صرح'],['la consecutio temporum','تتابع الأزمنة'],['il riferimento temporale','الإطار الزمني'],['la dichiarazione precedente','التصريح السابق'],['riportare fedelmente','ينقل بأمانة'],['la fonte originale','المصدر الأصلي']
],[
 ['La portavoce ha dichiarato che la misura sarebbe entrata in vigore a luglio.','صرحت المتحدثة بأن الإجراء سيدخل حيز التنفيذ في يوليو.'],
 ['Il testimone aveva sostenuto che non avesse visto nulla.','كان الشاهد قد أكد أنه لم ير شيئاً.'],
 ['Mi ha spiegato che avrebbe preferito ricevere una risposta scritta.','شرح لي أنه كان يفضل تلقي رد مكتوب.'],
 ['Per riportare fedelmente il discorso, bisogna rispettare i riferimenti temporali.','لنقل الكلام بأمانة يجب مراعاة الإشارات الزمنية.']
],[
 ['«Consecutio temporum» تشير إلى…',['تتابع الأزمنة','ترتيب الحروف','تصريف الأسماء'],'تتابع الأزمنة','تتابع الأزمنة ينظم العلاقة بين زمن الجملة الرئيسية والتابعة.'],
 ['«Sarebbe entrata» تعبر عن…',['مستقبل من منظور ماضٍ','ماضٍ مستمر','حاضر مؤكد'],'مستقبل من منظور ماضٍ','Condizionale passato ينقل حدثاً مستقبلياً بالنسبة إلى زمن القول الماضي.'],
 ['«Riportare fedelmente» تعني…',['ينقل بأمانة','يختصر دون دقة','يغير المعنى'],'ينقل بأمانة','Fedelmente تعني بصورة أمينة ودقيقة.'],
 ['«Il riferimento temporale» هو…',['الإطار أو المرجع الزمني','الفاعل','المكان'],'الإطار أو المرجع الزمني','Riferimento temporale يحدد الزمن الذي ترتبط به الأحداث.']
]),
L(6,'Lessico astratto e concettuale — المفردات المجردة والمفاهيمية',[
 ['la coerenza','الاتساق'],['la consapevolezza','الوعي'],['la complessità','التعقيد'],['la sostenibilità','الاستدامة'],['la credibilità','المصداقية'],['la flessibilità','المرونة'],['la vulnerabilità','الهشاشة'],['la responsabilizzazione','تحمل المسؤولية']
],[
 ['La coerenza tra obiettivi e risultati rafforza la credibilità.','يعزز الاتساق بين الأهداف والنتائج المصداقية.'],
 ['La consapevolezza dei rischi favorisce decisioni più responsabili.','يساعد الوعي بالمخاطر على اتخاذ قرارات أكثر مسؤولية.'],
 ['La complessità del problema richiede un approccio flessibile.','يتطلب تعقيد المشكلة نهجاً مرناً.'],
 ['La sostenibilità dipende anche dalla responsabilizzazione delle comunità.','تعتمد الاستدامة أيضاً على تحمل المجتمعات للمسؤولية.']
],[
 ['«La credibilità» تعني…',['المصداقية','السرعة','الكمية'],'المصداقية','Credibilità هي مدى إمكانية تصديق شخص أو مصدر.'],
 ['«La vulnerabilità» تعني…',['الهشاشة أو قابلية التأثر','القوة المطلقة','الاستقرار'],'الهشاشة أو قابلية التأثر','Vulnerabilità تصف التعرض للأذى أو التأثر بالمخاطر.'],
 ['«La consapevolezza» تعني…',['الوعي','النسيان','الافتراض'],'الوعي','Consapevolezza هي إدراك واعٍ لحقيقة أو وضع.'],
 ['«La responsabilizzazione» تعني…',['تعزيز تحمل المسؤولية','إلغاء الواجبات','توزيع الأرباح'],'تعزيز تحمل المسؤولية','Responsabilizzazione تعني جعل الأفراد أو الجهات أكثر تحملاً للمسؤولية.']
]),
L(7,'Argomentazione e fallacie — الحجاج والمغالطات',[
 ['la fallacia logica','المغالطة المنطقية'],['la generalizzazione indebita','التعميم غير المبرر'],['la premessa infondata','المقدمة غير المسندة'],['la correlazione','الارتباط'],['il nesso causale','العلاقة السببية'],['la prova contraria','الدليل المضاد'],['la conclusione affrettata','الاستنتاج المتسرع'],['la solidità dell’argomento','قوة الحجة']
],[
 ['Una correlazione non dimostra necessariamente un nesso causale.','لا يثبت الارتباط بالضرورة وجود علاقة سببية.'],
 ['La generalizzazione indebita porta spesso a conclusioni errate.','غالباً ما يؤدي التعميم غير المبرر إلى استنتاجات خاطئة.'],
 ['Una premessa infondata indebolisce la solidità dell’argomento.','تضعف المقدمة غير المسندة قوة الحجة.'],
 ['È opportuno considerare anche la prova contraria.','من المناسب النظر أيضاً في الدليل المضاد.']
],[
 ['«La fallacia logica» هي…',['مغالطة منطقية','حقيقة علمية','نتيجة إحصائية'],'مغالطة منطقية','Fallacia هي استدلال يبدو مقنعاً لكنه غير سليم.'],
 ['«La generalizzazione indebita» تعني…',['التعميم غير المبرر','الاستنتاج العلمي','المقارنة المتوازنة'],'التعميم غير المبرر','Indebita تعني غير مبررة أو غير مستحقة.'],
 ['«Il nesso causale» هو…',['العلاقة السببية','الارتباط العشوائي','التسلسل الزمني'],'العلاقة السببية','Nesso causale يصف علاقة السبب بالنتيجة.'],
 ['«La conclusione affrettata» تعني…',['استنتاج متسرع','استنتاج موثق','مقدمة واضحة'],'استنتاج متسرع','Affrettata تعني متسرعة أو اتخذت دون تمحيص كافٍ.']
]),
L(8,'Registro accademico e professionale — السجل الأكاديمي والمهني',[
 ['si evince che','يُستدل على أن'],['è opportuno sottolineare','من المناسب التأكيد'],['alla luce dei dati','في ضوء البيانات'],['si può osservare','يمكن ملاحظة'],['il quadro complessivo','الصورة الشاملة'],['la presente analisi','هذا التحليل'],['il contributo significativo','المساهمة المهمة'],['la questione in esame','المسألة قيد البحث']
],[
 ['Dai risultati si evince che la strategia ha avuto effetti positivi.','يُستدل من النتائج على أن الاستراتيجية كان لها أثر إيجابي.'],
 ['È opportuno sottolineare alcuni limiti della presente analisi.','من المناسب التأكيد على بعض حدود هذا التحليل.'],
 ['Alla luce dei dati, il quadro complessivo appare più chiaro.','في ضوء البيانات تبدو الصورة الشاملة أوضح.'],
 ['La questione in esame richiede ulteriori approfondimenti.','تتطلب المسألة قيد البحث مزيداً من التعمق.']
],[
 ['«Si evince che» تعني…',['يُستدل على أن','يُعلن أن','يُطلب أن'],'يُستدل على أن','Evincesi أو si evince تعبير رسمي عن استنتاج مستمد من أدلة.'],
 ['«Il quadro complessivo» يعني…',['الصورة الشاملة','التفصيل الجزئي','الجدول الزمني'],'الصورة الشاملة','Quadro complessivo يقدم النظرة العامة إلى الموضوع.'],
 ['«Ulteriori approfondimenti» تعني…',['مزيداً من التعمق','إلغاء التحليل','نتائج أولية'],'مزيداً من التعمق','Ulteriori تعني إضافية، وapprofondimenti تعني دراسات أعمق.'],
 ['«La questione in esame» هي…',['المسألة قيد البحث','المسألة المحسومة','المسألة المنسية'],'المسألة قيد البحث','In esame تعني موضع الدراسة أو الفحص.']
]),
L(9,'Relazioni di causa, concessione e scopo — علاقات السبب والتنازل والغاية',[
 ['in virtù di','بفضل / بموجب'],['in ragione di','نظراً إلى'],['fermo restando che','مع بقاء حقيقة أن'],['a fronte di','في مقابل / إزاء'],['allo scopo di','بهدف'],['in modo tale che','على نحو يجعل'],['nonostante ciò','على الرغم من ذلك'],['di riflesso','بشكل غير مباشر']
],[
 ['In virtù dell’esperienza acquisita, il gruppo ha migliorato il processo.','بفضل الخبرة المكتسبة حسنت المجموعة العملية.'],
 ['A fronte di una domanda crescente, è necessario ampliare il servizio.','إزاء الطلب المتزايد، من الضروري توسيع الخدمة.'],
 ['Fermo restando che la sicurezza è prioritaria, possiamo valutare altre opzioni.','مع بقاء السلامة أولوية، يمكننا تقييم خيارات أخرى.'],
 ['La misura è stata introdotta allo scopo di ridurre gli sprechi.','تم إدخال الإجراء بهدف تقليل الهدر.']
],[
 ['«In virtù di» تعني…',['بفضل أو بموجب','على الرغم من','بدلاً من'],'بفضل أو بموجب','In virtù di تقدم سبباً أو أساساً داعماً.'],
 ['«A fronte di» تعني…',['إزاء أو في مقابل','بعد ذلك','بسبب غياب'],'إزاء أو في مقابل','A fronte di تربط الإجراء بظرف أو معطى مقابل.'],
 ['«Fermo restando che» تقدم…',['تحفظاً أو مبدأ يبقى قائماً','نتيجة نهائية','سؤالاً مباشراً'],'تحفظاً أو مبدأ يبقى قائماً','تستخدم لتثبيت شرط أو مبدأ مع الانتقال إلى نقطة أخرى.'],
 ['«Di riflesso» تعني…',['بشكل غير مباشر','بشكل متعمد','بشكل نهائي'],'بشكل غير مباشر','Di riflesso تصف أثراً ينتقل بصورة غير مباشرة.']
]),
L(10,'B2: analisi critica e sintesi — التحليل النقدي والتركيب',[
 ['esaminare criticamente','يفحص نقدياً'],['integrare prospettive','يدمج وجهات النظر'],['ponderare i fattori','يوازن العوامل'],['individuare incongruenze','يحدد أوجه عدم الاتساق'],['formulare una valutazione','يصوغ تقييماً'],['sintetizzare le evidenze','يركب الأدلة في خلاصة'],['contestualizzare un dato','يضع بياناً في سياقه'],['elaborare una conclusione','يطور استنتاجاً']
],[
 ['Occorre esaminare criticamente le fonti prima di accettarne le conclusioni.','ينبغي فحص المصادر نقدياً قبل قبول استنتاجاتها.'],
 ['Integrare prospettive diverse permette di comprendere meglio il fenomeno.','يسمح دمج وجهات نظر مختلفة بفهم الظاهرة بصورة أفضل.'],
 ['Prima di formulare una valutazione, è necessario contestualizzare i dati.','قبل صياغة تقييم، من الضروري وضع البيانات في سياقها.'],
 ['La conclusione dovrebbe sintetizzare le evidenze senza semplificare eccessivamente il problema.','ينبغي أن تلخص الخاتمة الأدلة دون تبسيط المشكلة بصورة مفرطة.']
],[
 ['«Individuare incongruenze» تعني…',['تحديد أوجه عدم الاتساق','تأكيد النتائج','تجاهل الاختلافات'],'تحديد أوجه عدم الاتساق','Incongruenza تشير إلى تناقض أو عدم توافق بين عناصر.'],
 ['«Ponderare i fattori» تعني…',['موازنة العوامل','حذف العوامل','تكرار العوامل'],'موازنة العوامل','Ponderare يعني تقييم العناصر ومراعاة وزن كل منها.'],
 ['«Contestualizzare un dato» تعني…',['وضع بيان في سياقه','تغيير البيان','حفظ البيان دون تفسير'],'وضع بيان في سياقه','Contestualizzare يعني تفسير المعلومة ضمن ظروفها وسياقها.'],
 ['«Sintetizzare le evidenze» تعني…',['تركيب الأدلة في خلاصة','تجاهل الأدلة','إضافة افتراضات غير مثبتة'],'تركيب الأدلة في خلاصة','Sintetizzare يجمع المعلومات الأساسية في عرض مترابط وموجز.']
])
);

window.LESSONS_B2.push(
L(11,'Congiuntivo e anteriorità — congiuntivo وعلاقة الأسبقية',[['prima che fosse successo','قبل أن يكون قد حدث'],['nonostante avesse già','رغم أنه كان قد'],['temevo che fosse','كنت أخشى أن يكون'],['era necessario che','كان من الضروري أن'],['l’evento precedente','الحدث السابق'],['la sequenza temporale','التسلسل الزمني'],['la causa remota','السبب الأسبق'],['la ricostruzione','إعادة البناء']],[['Temevo che la situazione fosse peggiorata prima del nostro arrivo.','كنت أخشى أن يكون الوضع قد تدهور قبل وصولنا.'],['Era necessario che tutti avessero letto le istruzioni.','كان من الضروري أن يكون الجميع قد قرأ التعليمات.'],['Nonostante avesse già ricevuto la comunicazione, non aveva risposto.','رغم أنه كان قد تلقى الإشعار بالفعل، فإنه لم يرد.'],['Prima che il problema fosse emerso, nessuno aveva segnalato anomalie.','قبل أن تظهر المشكلة، لم يكن أحد قد أبلغ عن أي خلل.']],[['Congiuntivo trapassato يعبر عن…',['حدث أسبق من نقطة ماضية في سياق تابع','حدث مستقبلي','عادة حاضرة'],'حدث أسبق من نقطة ماضية في سياق تابع','Fosse/avesse + participio passato يحدد حدثاً أسبق في إطار congiuntivo.'],['«Avessero letto» هي صيغة…',['congiuntivo trapassato','passato prossimo','futuro anteriore'],'congiuntivo trapassato','Avessero هو congiuntivo imperfetto من avere مع loro.'],['«Prima che» تقدم…',['حدثاً سابقاً أو منتظراً بالنسبة إلى حدث آخر','نتيجة نهائية','مقارنة'],'حدثاً سابقاً أو منتظراً بالنسبة إلى حدث آخر','Prima che يتطلب غالباً congiuntivo لأن الحدث لم يكن قد تحقق عند الحدث الرئيسي.'],['«La ricostruzione» تعني…',['إعادة البناء','التنبؤ','الإلغاء'],'إعادة البناء','Ricostruzione تعني إعادة تكوين صورة أو تسلسل من المعلومات.']]),
L(12,'Discorso indiretto avanzato — الكلام المنقول المتقدم',[['aveva fatto notare che','كان قد أشار إلى أن'],['aveva escluso che','كان قد استبعد أن'],['aveva insistito sul fatto che','كان قد أصر على أن'],['secondo quanto riferito','بحسب ما نُقل'],['la fonte citata','المصدر المذكور'],['la dichiarazione resa','التصريح المدلى به'],['la ricostruzione dei fatti','إعادة بناء الوقائع'],['la versione ufficiale','الرواية الرسمية']],[['Il portavoce aveva fatto notare che i dati non erano completi.','كان المتحدث قد أشار إلى أن البيانات لم تكن مكتملة.'],['La direttrice aveva escluso che il servizio fosse interrotto.','كانت المديرة قد استبعدت أن تكون الخدمة متوقفة.'],['Secondo quanto riferito, la decisione sarebbe stata presa in mattinata.','بحسب ما نُقل، كان قد تم اتخاذ القرار صباحاً.'],['Aveva insistito sul fatto che la procedura dovesse essere rispettata.','كان قد أصر على ضرورة احترام الإجراء.']],[['«Far notare che» تعني…',['يشير إلى أن','ينفي أن','يتوقع أن'],'يشير إلى أن','Fare notare يعني لفت الانتباه إلى معلومة.'],['«Secondo quanto riferito» تعني…',['بحسب ما نُقل','بحسب ما سيحدث','على عكس ما قيل'],'بحسب ما نُقل','تستخدم لنقل معلومة من مصدر دون الجزم المباشر بها.'],['«Fosse interrotto» هي صيغة…',['congiuntivo imperfetto passivo','futuro semplice','indicativo presente'],'congiuntivo imperfetto passivo','Fosse + participio passato يشكل المبني للمجهول في congiuntivo imperfetto.'],['«La versione ufficiale» تعني…',['الرواية الرسمية','الرأي الشخصي','المسودة الأولية'],'الرواية الرسمية','Versione ufficiale هي الصيغة أو الرواية المعتمدة من جهة رسمية.']]),
L(13,'Verbi modali e sfumature pragmatiche — الأفعال الناقصة والدلالات التداولية',[['non avresti dovuto','ما كان ينبغي لك'],['avrebbe potuto evitare','كان بإمكانه تجنب'],['sarebbe dovuto intervenire','كان ينبغي أن يتدخل'],['non poteva fare a meno di','لم يستطع إلا أن'],['la necessità','الضرورة'],['l’obbligo morale','الواجب الأخلاقي'],['la possibilità concreta','الإمكانية الفعلية'],['la responsabilità personale','المسؤولية الشخصية']],[['Non avresti dovuto divulgare quelle informazioni.','ما كان ينبغي لك نشر تلك المعلومات.'],['L’azienda avrebbe potuto evitare il problema con controlli adeguati.','كان بإمكان الشركة تجنب المشكلة بإجراء فحوص مناسبة.'],['Il responsabile sarebbe dovuto intervenire prima.','كان ينبغي للمسؤول أن يتدخل مبكراً.'],['Non poteva fare a meno di esprimere il proprio dissenso.','لم يستطع إلا التعبير عن اعتراضه.']],[['«Non avresti dovuto» تعني…',['ما كان ينبغي لك','ينبغي لك الآن','لن تحتاج إلى'],'ما كان ينبغي لك','Condizionale passato من dovere يستخدم للنصيحة أو النقد المتعلق بالماضي.'],['«Avrebbe potuto evitare» تعني…',['كان بإمكانه تجنب','سيتجنب بالتأكيد','لم يستطع تجنب'],'كان بإمكانه تجنب','Potere في condizionale passato يعبر عن إمكانية لم تتحقق أو لم تُستخدم.'],['«Fare a meno di» تعني…',['يستغني عن','يحتاج إلى','يصر على'],'يستغني عن','Non potere fare a meno di يعني لا يستطيع الاستغناء عن أو لا يستطيع إلا أن.'],['«L’obbligo morale» هو…',['الواجب الأخلاقي','الإجراء الإداري','الاحتمال العلمي'],'الواجب الأخلاقي','Morale يتعلق بالمبادئ الأخلاقية والسلوك.']]),
L(14,'Connettivi testuali e progressione logica — أدوات الربط والتدرج المنطقي',[['in primo luogo','أولاً'],['in secondo luogo','ثانياً'],['per contro','في المقابل'],['a maggior ragione','من باب أولى'],['in ultima analisi','في التحليل النهائي'],['in altri termini','بعبارة أخرى'],['ciò premesso','وبعد توضيح ذلك'],['ne deriva che','ينتج عن ذلك أن']],[['In primo luogo, occorre chiarire gli obiettivi.','أولاً ينبغي توضيح الأهداف.'],['Per contro, la seconda opzione presenta costi più elevati.','في المقابل ينطوي الخيار الثاني على تكاليف أعلى.'],['Ciò premesso, possiamo esaminare le conseguenze.','وبعد توضيح ذلك يمكننا فحص العواقب.'],['Ne deriva che la proposta deve essere modificata.','ينتج عن ذلك أن المقترح يجب تعديله.']],[['«Per contro» تعني…',['في المقابل','بالإضافة إلى ذلك','بسبب'],'في المقابل','Per contro تقدم فكرة مقابلة أو متعارضة.'],['«In altri termini» تعني…',['بعبارة أخرى','في الوقت نفسه','من ناحية أخرى'],'بعبارة أخرى','تستخدم لإعادة صياغة الفكرة بصورة أوضح.'],['«A maggior ragione» تعني…',['من باب أولى','على العكس','في النهاية'],'من باب أولى','A maggior ragione تؤكد أن الحجة تنطبق بدرجة أكبر على حالة أخرى.'],['«Ne deriva che» تقدم…',['نتيجة منطقية','مقدمة','اعتراضاً'],'نتيجة منطقية','Derivare da يعني ينتج عن، والتعبير يقدم استنتاجاً.']]),
L(15,'Registro formale: richieste e solleciti — الأسلوب الرسمي للطلبات والمتابعة',[['con la presente','بموجب هذه الرسالة'],['si richiede cortesemente','نرجو / يُطلب بلطف'],['sollecitare una risposta','يحث على الرد'],['prendere visione di','يطلع على'],['restare in attesa di','يبقى في انتظار'],['entro e non oltre','في موعد أقصاه'],['la documentazione integrativa','المستندات التكميلية'],['il mancato riscontro','عدم الرد']],[['Con la presente si richiede cortesemente un aggiornamento sulla pratica.','بموجب هذه الرسالة نرجو تحديثاً بشأن المعاملة.'],['La invitiamo a prendere visione della documentazione allegata.','ندعوكم للاطلاع على المستندات المرفقة.'],['Sollecitiamo un riscontro entro e non oltre venerdì.','نحث على الرد في موعد أقصاه الجمعة.'],['In caso di mancato riscontro, procederemo con un ulteriore sollecito.','في حال عدم الرد سنتابع بتذكير إضافي.']],[['«Con la presente» تعني…',['بموجب هذه الرسالة','في الوقت الحاضر فقط','بعد ذلك'],'بموجب هذه الرسالة','تعبير افتتاحي رسمي يستخدم في المراسلات.'],['«Prendere visione di» تعني…',['يطلع على','يرفض','يترجم'],'يطلع على','Prendere visione di يعني مراجعة أو الاطلاع على مستند.'],['«Entro e non oltre» تعني…',['في موعد أقصاه','بعد الموعد','قبل بداية الشهر'],'في موعد أقصاه','تحدد مهلة نهائية لا يجوز تجاوزها.'],['«Il mancato riscontro» هو…',['عدم الرد','الرد الرسمي','الرد السريع'],'عدم الرد','Mancato يعني غير حاصل، وriscontro يعني رد أو إفادة.']]),
L(16,'Lessico della governance e delle istituzioni — مفردات الحوكمة والمؤسسات',[['la governance','الحوكمة'],['la trasparenza amministrativa','الشفافية الإدارية'],['la rendicontazione','المساءلة وتقديم الحسابات'],['l’organo decisionale','الجهة صاحبة القرار'],['la consultazione pubblica','المشاورة العامة'],['il quadro normativo','الإطار التشريعي'],['la supervisione','الإشراف'],['la responsabilità istituzionale','المسؤولية المؤسسية']],[['La trasparenza amministrativa rafforza la fiducia dei cittadini.','تعزز الشفافية الإدارية ثقة المواطنين.'],['La consultazione pubblica precede l’approvazione del piano.','تسبق المشاورة العامة الموافقة على الخطة.'],['L’organo decisionale ha richiesto una valutazione indipendente.','طلبت الجهة صاحبة القرار تقييماً مستقلاً.'],['La rendicontazione periodica consente di verificare i risultati.','تسمح المساءلة الدورية بالتحقق من النتائج.']],[['«La rendicontazione» تعني…',['المساءلة وتقديم الحسابات','التمويل الأولي','التوظيف'],'المساءلة وتقديم الحسابات','Rendicontazione هي تقديم معلومات عن الموارد والنتائج والمسؤوليات.'],['«L’organo decisionale» هو…',['الجهة صاحبة القرار','جهة رقابية فقط','مجموعة المستفيدين'],'الجهة صاحبة القرار','Organo decisionale هو الجهة المخولة باتخاذ القرار.'],['«Il quadro normativo» يعني…',['الإطار التشريعي','الخطة التسويقية','الجدول الزمني'],'الإطار التشريعي','Normativo يتعلق بالقوانين واللوائح المنظمة.'],['«La supervisione» تعني…',['الإشراف','التنفيذ الفردي','الإلغاء'],'الإشراف','Supervisione هي متابعة العمل وضمان سيره وفق المعايير.']]),
L(17,'Lessico economico e finanziario avanzato — مفردات اقتصادية ومالية متقدمة',[['il potere d’acquisto','القوة الشرائية'],['il tasso d’inflazione','معدل التضخم'],['la pressione fiscale','العبء الضريبي'],['la liquidità','السيولة'],['il rendimento netto','العائد الصافي'],['il costo opportunità','تكلفة الفرصة البديلة'],['la volatilità','التقلب'],['la sostenibilità del debito','استدامة الدين']],[['L’aumento dei prezzi riduce il potere d’acquisto delle famiglie.','يقلل ارتفاع الأسعار القوة الشرائية للأسر.'],['La volatilità dei mercati rende più difficile fare previsioni.','يجعل تقلب الأسواق التنبؤات أكثر صعوبة.'],['Bisogna valutare il costo opportunità di ogni investimento.','يجب تقييم تكلفة الفرصة البديلة لكل استثمار.'],['La sostenibilità del debito dipende anche dalla crescita economica.','تعتمد استدامة الدين أيضاً على النمو الاقتصادي.']],[['«Il potere d’acquisto» يعني…',['القوة الشرائية','السيولة','العائد الصافي'],'القوة الشرائية','Potere d’acquisto يصف قدرة الدخل على شراء السلع والخدمات.'],['«La volatilità» تعني…',['التقلب','الاستقرار','الربحية'],'التقلب','Volatilità تصف سرعة أو مقدار تغير الأسعار أو القيم.'],['«Il costo opportunità» هو…',['تكلفة الفرصة البديلة','التكلفة الثابتة','الضريبة المباشرة'],'تكلفة الفرصة البديلة','Costo opportunità هو قيمة أفضل خيار تم التخلي عنه عند الاختيار.'],['«La liquidità» تعني…',['السيولة','الديون','الأسهم'],'السيولة','Liquidità هي توفر النقد أو سهولة تحويل الأصول إلى نقد.']]),
L(18,'Metafore e linguaggio figurato — الاستعارة واللغة المجازية',[['un punto di svolta','نقطة تحول'],['gettare le basi','يضع الأسس'],['un terreno fertile','أرضية خصبة'],['un nodo cruciale','نقطة جوهرية'],['aprire nuovi scenari','يفتح آفاقاً جديدة'],['un ostacolo insormontabile','عائق لا يمكن تجاوزه'],['un equilibrio precario','توازن هش'],['lasciare il segno','يترك أثراً']],[['La crisi ha rappresentato un punto di svolta per l’organizzazione.','مثلّت الأزمة نقطة تحول للمؤسسة.'],['La collaborazione ha gettato le basi per un progetto comune.','وضع التعاون الأسس لمشروع مشترك.'],['La formazione crea un terreno fertile per l’innovazione.','يخلق التدريب أرضية خصبة للابتكار.'],['Quell’esperienza ha lasciato il segno nella sua carriera.','تركت تلك التجربة أثراً في مسيرته المهنية.']],[['«Gettare le basi» تعني…',['يضع الأسس','يهدم المشروع','يؤجل العمل'],'يضع الأسس','تعبير مجازي يعني إنشاء الأساس لشيء مستقبلي.'],['«Un nodo cruciale» هو…',['نقطة جوهرية','مشكلة صغيرة','تفصيل غير مهم'],'نقطة جوهرية','Cruciale تعني حاسماً أو بالغ الأهمية.'],['«Lasciare il segno» تعني…',['يترك أثراً','يخفي الحقيقة','يغير المسار فقط'],'يترك أثراً','تعبير مجازي يعني إحداث أثر دائم أو مهم.'],['«Un equilibrio precario» يعني…',['توازناً هشاً','استقراراً راسخاً','فوضى كاملة'],'توازناً هشاً','Precario يصف وضعاً غير مستقر أو معرضاً للتغير.']]),
L(19,'Analisi critica delle fonti — التحليل النقدي للمصادر',[['il conflitto di interessi','تضارب المصالح'],['la metodologia opaca','المنهجية غير الواضحة'],['il campione distorto','العينة المنحازة'],['la fonte indipendente','المصدر المستقل'],['la verifica metodologica','التحقق المنهجي'],['il dato decontestualizzato','البيان المنزوع من سياقه'],['la manipolazione statistica','التلاعب الإحصائي'],['la trasparenza dei criteri','شفافية المعايير']],[['La metodologia opaca rende difficile valutare l’affidabilità dello studio.','تجعل المنهجية غير الواضحة تقييم موثوقية الدراسة صعباً.'],['Un campione distorto può produrre conclusioni fuorvianti.','قد تنتج العينة المنحازة استنتاجات مضللة.'],['Occorre verificare l’indipendenza della fonte.','ينبغي التحقق من استقلالية المصدر.'],['Un dato decontestualizzato può essere interpretato in modo errato.','قد يُفسر البيان المنزوع من سياقه بصورة خاطئة.']],[['«Opaco» في سياق المنهجية تعني…',['غير واضح أو غير شفاف','مفصل جداً','مستقل'],'غير واضح أو غير شفاف','Opaco يعني غير واضح أو يصعب فهمه أو التحقق منه.'],['«Il campione distorto» هو…',['العينة المنحازة','العينة العشوائية','العينة الشاملة'],'العينة المنحازة','Distorto يعني مشوهاً أو غير ممثل بصورة عادلة.'],['«Fuorviante» تعني…',['مضلل','دقيق','محايد'],'مضلل','Fuorviante يوجه القارئ إلى فهم خاطئ.'],['«Decontestualizzato» يعني…',['منزوعاً من سياقه','موثقاً بالكامل','مترجماً'],'منزوعاً من سياقه','Decontestualizzare يعني إزالة المعلومة من الظروف التي تفسرها.']]),
L(20,'B2: sintesi critica e valutazione — التركيب النقدي والتقييم',[['integrare evidenze contrastanti','يدمج أدلة متعارضة'],['valutare la solidità','يقيّم المتانة'],['riconoscere le ambiguità','يعترف بالغموض'],['distinguere correlazione e causalità','يميز الارتباط والسببية'],['formulare riserve motivate','يصوغ تحفظات مبررة'],['contestualizzare i risultati','يضع النتائج في سياقها'],['evitare semplificazioni','يتجنب التبسيط المخل'],['elaborare una sintesi equilibrata','يعد خلاصة متوازنة']],[['Una sintesi equilibrata deve integrare anche le evidenze contrastanti.','يجب أن تدمج الخلاصة المتوازنة الأدلة المتعارضة أيضاً.'],['È fondamentale distinguere la correlazione dalla causalità.','من الضروري التمييز بين الارتباط والسببية.'],['I risultati vanno contestualizzati prima di formulare conclusioni generali.','يجب وضع النتائج في سياقها قبل صياغة استنتاجات عامة.'],['Possiamo formulare riserve motivate senza ignorare i punti di forza.','يمكننا صياغة تحفظات مبررة دون تجاهل نقاط القوة.']],[['«Le evidenze contrastanti» تعني…',['الأدلة المتعارضة','الأدلة المتطابقة','النتائج النهائية'],'الأدلة المتعارضة','Contrastanti تعني متعارضة أو تشير إلى اتجاهات مختلفة.'],['«La causalità» تعني…',['السببية','الارتباط الإحصائي','التزامن'],'السببية','Causalità تصف علاقة السبب بالنتيجة.'],['«Riserve motivate» هي…',['تحفظات مبررة','اعتراضات عشوائية','قرارات نهائية'],'تحفظات مبررة','Motivate تعني مدعومة بأسباب واضحة.'],['«Una sintesi equilibrata» يجب أن تكون…',['متوازنة وتراعي الأدلة المختلفة','منحازة لرأي واحد','مختصرة دون مضمون'],'متوازنة وتراعي الأدلة المختلفة','Equilibrata تعني تراعي جوانب الموضوع ولا تهمل الأدلة المخالفة.']])
);
})();
