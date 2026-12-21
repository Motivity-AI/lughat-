(function () {
'use strict';

/* LUGHAT GLOBAL — Italiano A2, foundation batch 001–010.
   Context-rich progression from A1: past narration, pronouns, prepositions,
   comparison and future plans. Not published until full-course acceptance. */
window.LESSONS_A2 = [];
const L = (n, t, w, s, c) => ({
  id: 'it-a2-' + String(n).padStart(3, '0'), t, w, s, c
});
window.LESSONS_A2.push(
L(1, 'Passato prossimo con avere — الماضي القريب مع avere', [
 ['ho visitato','زرتُ'],['hai comprato','اشتريتَ'],['ha preparato','حضّرَ / حضّرت'],['abbiamo finito','أنهينا'],['avete visto','رأيتم'],['hanno ricevuto','تلقّوا'],['il museo','المتحف'],['la settimana scorsa','الأسبوع الماضي']
], [
 ['Ieri ho visitato il museo con mia sorella.','زرت المتحف أمس مع أختي.'],
 ['La settimana scorsa abbiamo finito il progetto.','أنهينا المشروع الأسبوع الماضي.'],
 ['Hai comprato il biglietto online?','هل اشتريت التذكرة عبر الإنترنت؟'],
 ['Stamattina hanno ricevuto una risposta.','تلقّوا رداً هذا الصباح.']
], [
 ['Completa: «Ieri io ___ una pizza».',['ho mangiato','sono mangiato','ha mangiato'],'ho mangiato','مع io نستخدم ho، ثم اسم المفعول mangiato.'],
 ['Quale ausiliare si usa normalmente con «avere»?',['avere','essere','andare'],'avere','الأفعال المتعدية مثل mangiare وcomprare تأخذ غالباً avere في passato prossimo.'],
 ['«Abbiamo finito» indica…',['نحن أنهينا','نحن ننهي الآن','سننهي'],'نحن أنهينا','Abbiamo + finito يعبّر عن حدث مكتمل في الماضي.'],
 ['اختَر الصيغة الصحيحة مع «loro»:',['hanno visto','ha visto','avete visto'],'hanno visto','تصريف avere مع loro هو hanno.']
]),
L(2, 'Passato prossimo con essere — الماضي القريب مع essere', [
 ['sono arrivato','وصلتُ (مذكر)'],['sono arrivata','وصلتُ (مؤنث)'],['è partito','غادرَ'],['siamo usciti','خرجنا (مذكر/مختلط)'],['siete tornate','عدتنّ (مؤنث)'],['sono nati','وُلدوا'],['il treno','القطار'],['in ritardo','متأخراً']
], [
 ['Il treno è arrivato in ritardo.','وصل القطار متأخراً.'],
 ['Marta è partita alle sette.','غادرت مارتا الساعة السابعة.'],
 ['Ieri sera siamo usciti con gli amici.','خرجنا مساء أمس مع الأصدقاء.'],
 ['Le mie sorelle sono tornate a casa.','عادت أخواتي إلى المنزل.']
], [
 ['Completa: «Maria ___ arrivata presto».',['è','ha','sono'],'è','الفعل arrivare يأخذ essere، وMaria مفرد مؤنث لذلك نقول è arrivata.'],
 ['مع essere، اسم المفعول يتفق غالباً مع…',['جنس وعدد الفاعل','زمن الساعة','المفعول به دائماً'],'جنس وعدد الفاعل','نقول arrivato للمذكر المفرد وarrivata للمؤنث المفرد.'],
 ['Quale frase è corretta?',['Siamo usciti ieri','Abbiamo usciti ieri','Sono uscito noi ieri'],'Siamo usciti ieri','Uscire فعل حركة يأخذ essere في passato prossimo.'],
 ['«Le ragazze sono tornate» تعني…',['عادت الفتيات','غادر الأولاد','وصلت فتاة'],'عادت الفتيات','Tornate مؤنث جمع لتتفق مع le ragazze.']
]),
L(3, 'Participi passati irregolari — أسماء المفعول غير المنتظمة', [
 ['fatto','فعل / قام بـ (اسم مفعول fare)'],['detto','قال (اسم مفعول dire)'],['scritto','كتب (اسم مفعول scrivere)'],['letto','قرأ (اسم مفعول leggere)'],['preso','أخذ (اسم مفعول prendere)'],['aperto','فتح (اسم مفعول aprire)'],['chiesto','سأل / طلب (اسم مفعول chiedere)'],['risposto','أجاب (اسم مفعول rispondere)']
], [
 ['Ho fatto una torta per la festa.','صنعت كعكة للحفلة.'],
 ['Hai letto il messaggio che ti ho scritto?','هل قرأت الرسالة التي كتبتها لك؟'],
 ['Abbiamo preso un taxi dopo il concerto.','استقللنا سيارة أجرة بعد الحفل.'],
 ['Il negozio ha aperto alle nove.','فتح المتجر الساعة التاسعة.']
], [
 ['Il participio passato di «scrivere» è…',['scritto','scrivuto','scrivato'],'scritto','Scrivere فعل غير منتظم، واسم مفعوله scritto.'],
 ['Completa: «Ho ___ una domanda».',['fatto','faciuto','facendo'],'fatto','Fare يتحول إلى fatto في اسم المفعول.'],
 ['«Abbiamo preso il treno» تعني…',['أخذنا / استقللنا القطار','كتبنا رسالة','فتحنا المتجر'],'أخذنا / استقللنا القطار','Preso هو اسم المفعول غير المنتظم للفعل prendere.'],
 ['ما اسم المفعول من «dire»؟',['detto','dicito','duto'],'detto','Dire فعل غير منتظم واسم مفعوله detto.']
]),
L(4, 'Imperfetto: abitudini nel passato — الماضي الوصفي والعادات', [
 ['da bambino','عندما كنت طفلاً'],['ogni estate','كل صيف'],['andavo','كنت أذهب'],['facevamo','كنا نفعل'],['aveva','كان لديه / كان عمره'],['era','كان'],['spesso','غالباً'],['una volta','ذات مرة / سابقاً']
], [
 ['Da bambino andavo spesso al mare.','عندما كنت طفلاً كنت أذهب إلى البحر كثيراً.'],
 ['Ogni estate facevamo un viaggio in famiglia.','كنا نقوم برحلة عائلية كل صيف.'],
 ['La casa era piccola ma luminosa.','كان المنزل صغيراً لكنه مضيء.'],
 ['Mio nonno aveva una bicicletta rossa.','كان لدى جدي دراجة حمراء.']
], [
 ['أي زمن يناسب عادة متكررة في الماضي؟',['imperfetto','futuro semplice','imperativo'],'imperfetto','يُستخدم imperfetto لوصف العادات والخلفيات والحالات المستمرة في الماضي.'],
 ['Completa: «Quando ero piccolo, ___ al parco».',['giocavo','ho giocato una volta','giocherò'],'giocavo','Giocavo يصف عادة أو نشاطاً متكرراً في الماضي.'],
 ['«La casa era grande» تصف…',['حالة أو وصفاً في الماضي','أمراً في الحاضر','خطة مستقبلية'],'حالة أو وصفاً في الماضي','Era هو imperfetto من essere ويُستخدم للوصف.'],
 ['تصريف avere مع noi في imperfetto هو…',['avevamo','abbiamo','avremo'],'avevamo','تصريف avere في imperfetto: avevo, avevi, aveva, avevamo.']
]),
L(5, 'Passato prossimo o imperfetto? — اختيار زمن الماضي', [
 ['mentre','بينما'],['all’improvviso','فجأة'],['quando ero piccolo','عندما كنت صغيراً'],['è iniziato','بدأ'],['pioveva','كانت تمطر'],['stavo leggendo','كنت أقرأ'],['si è rotto','انكسر'],['il telefono','الهاتف']
], [
 ['Mentre leggevo, è squillato il telefono.','بينما كنت أقرأ، رن الهاتف.'],
 ['Pioveva quando siamo arrivati.','كانت السماء تمطر عندما وصلنا.'],
 ['Da piccolo giocavo fuori ogni giorno.','كنت ألعب في الخارج كل يوم عندما كنت صغيراً.'],
 ['All’improvviso si è rotto il computer.','فجأة تعطل الكمبيوتر.']
], [
 ['في «Mentre studiavo, Marco è arrivato»، لماذا studiavo في imperfetto؟',['لأنه نشاط كان مستمراً وقت وقوع حدث آخر','لأنه حدث مستقبلي','لأنه أمر'],'لأنه نشاط كان مستمراً وقت وقوع حدث آخر','Imperfetto يصف الخلفية المستمرة، وpassato prossimo يقدّم الحدث الذي وقع.'],
 ['اختر الأنسب: «Ieri ___ molto freddo».',['faceva','ha fatto sempre','farà'],'faceva','Faceva يصف حالة الطقس والخلفية في الماضي.'],
 ['«All’improvviso» تعني…',['فجأة','كل أسبوع','في المستقبل'],'فجأة','تُستخدم all’improvviso لتقديم حدث مفاجئ.'],
 ['Completa: «Mentre dormivo, il bambino ___».',['si è svegliato','si svegliava ogni giorno','si sveglierà'],'si è svegliato','حدث الاستيقاظ المحدد وقع أثناء حالة النوم المستمرة.']
]),
L(6, 'Verbi riflessivi al passato — الأفعال الانعكاسية في الماضي', [
 ['mi sono svegliato','استيقظتُ (مذكر)'],['ti sei alzata','نهضتِ'],['si è vestito','ارتدى ملابسه'],['ci siamo preparati','استعددنا'],['vi siete divertiti','استمتعتم'],['si sono addormentate','غلبهنّ النوم'],['fare la doccia','يستحم'],['presto','مبكراً']
], [
 ['Mi sono svegliata alle sei per lavorare.','استيقظت في السادسة من أجل العمل.'],
 ['Dopo la doccia, ci siamo preparati in fretta.','بعد الاستحمام، استعددنا بسرعة.'],
 ['I bambini si sono addormentati sul divano.','نام الأطفال على الأريكة.'],
 ['Vi siete divertiti alla festa?','هل استمتعتم في الحفلة؟']
], [
 ['ما الفعل المساعد المعتاد مع الأفعال الانعكاسية في passato prossimo؟',['essere','avere','fare'],'essere','الأفعال الانعكاسية تستخدم essere في passato prossimo.'],
 ['Completa: «Io (femminile) ___ alle sette».',['mi sono alzata','ho alzato','sono alzato'],'mi sono alzata','مع المتكلمة نقول mi sono alzata، مع مطابقة المؤنث.'],
 ['«Ci siamo preparati» تعني…',['استعددنا','استيقظنا','استحممتِ'],'استعددنا','Ci siamo هو الضمير الانعكاسي للجمع مع essere.'],
 ['اختر صيغة الجمع المؤنث:',['si sono addormentate','si sono addormentati','si ha addormentate'],'si sono addormentate','ينتهي اسم المفعول بـ-e مع الفاعل المؤنث الجمع.']
]),
L(7, 'Pronomi diretti: lo, la, li, le — ضمائر المفعول المباشر', [
 ['lo','إياه / ـه للمذكر المفرد'],['la','إياها / ـها للمؤنث المفرد'],['li','إياهم للمذكر الجمع'],['le','إياهن للمؤنث الجمع'],['il documento','المستند'],['la chiave','المفتاح'],['comprare','يشتري'],['aspettare','ينتظر']
], [
 ['Il documento? Lo cerco sulla scrivania.','المستند؟ أبحث عنه على المكتب.'],
 ['La chiave è qui: la prendo io.','المفتاح هنا: سآخذه أنا.'],
 ['I biglietti? Li ho comprati ieri.','التذاكر؟ اشتريتها أمس.'],
 ['Le valigie sono pronte; le portiamo noi.','الحقائب جاهزة؛ سنحملها نحن.']
], [
 ['«Lo» يحل محل اسم…',['مذكر مفرد','مؤنث مفرد','مؤنث جمع'],'مذكر مفرد','Lo ضمير مفعول مباشر للمذكر المفرد.'],
 ['استبدل «la chiave» بضمير: «___ prendo».',['La','Lo','Li'],'La','Chiave مؤنث مفرد، لذا نستخدم la.'],
 ['«Li ho comprati» تشير إلى…',['أشياء مذكرة جمع','شيء مؤنث مفرد','أشخاص مؤنث جمع'],'أشياء مذكرة جمع','Li ضمير مذكر جمع، وcomprati يطابقه هنا.'],
 ['أين يوضع الضمير المباشر عادةً مع فعل مصرّف؟',['قبل الفعل','بعد الفعل دائماً','في نهاية الجملة فقط'],'قبل الفعل','نقول La vedo وLo conosco؛ الضمير يسبق الفعل المصرف.']
]),
L(8, 'Preposizioni articolate — حروف الجر مع أدوات التعريف', [
 ['nel','في الـ (in + il)'],['nella','في الـ (in + la)'],['sul','على الـ (su + il)'],['alla','إلى / عند الـ (a + la)'],['dello','من الـ / لـ (di + lo)'],['dall’','من الـ (da + l’)'],['il centro','وسط المدينة'],['l’ufficio','المكتب']
], [
 ['Lavoro nel centro di Milano.','أعمل في وسط ميلانو.'],
 ['Il libro è sul tavolo della cucina.','الكتاب على طاولة المطبخ.'],
 ['Domani vado alla stazione.','سأذهب غداً إلى المحطة.'],
 ['Esco dall’ufficio alle cinque.','أخرج من المكتب الساعة الخامسة.']
], [
 ['«in + il» تندمجان لتصبحا…',['nel','nella','sulla'],'nel','حرف الجر in مع أداة il يعطي nel.'],
 ['Completa: «Il telefono è ___ borsa».',['nella','nel','sul'],'nella','Borsa مؤنث مفرد، لذلك in + la = nella.'],
 ['«a + la» تصبح…',['alla','dalla','della'],'alla','Alla هي صيغة حرف الجر a مع أداة التعريف la.'],
 ['اختر الصيغة الصحيحة: «Esco ___ ufficio».',['dall’','nel','sul'],'dall’','Da + l’ تندمج إلى dall’ قبل اسم يبدأ بحرف متحرك.']
]),
L(9, 'Comparativi — المقارنة والتفضيل النسبي', [
 ['più… di','أكثر… من'],['meno… di','أقل… من'],['così… come','مثل / بقدر'],['migliore','أفضل'],['peggiore','أسوأ'],['il più alto','الأطول / الأعلى'],['economico','اقتصادي / رخيص'],['comodo','مريح']
], [
 ['Questo treno è più veloce di quello.','هذا القطار أسرع من ذلك.'],
 ['Il mio appartamento è meno grande del tuo.','شقتي أصغر من شقتك.'],
 ['Questo ristorante è così buono come l’altro.','هذا المطعم جيد مثل الآخر.'],
 ['È il libro più interessante della biblioteca.','إنه الكتاب الأكثر إثارة للاهتمام في المكتبة.']
], [
 ['كيف نقول «أكثر سرعة من»؟',['più veloce di','meno veloce come','così veloce da'],'più veloce di','نستخدم più + صفة + di للمقارنة بالتفوق.'],
 ['«Meno caro» تعني…',['أقل تكلفة','الأكثر تكلفة','مساوٍ في السعر'],'أقل تكلفة','Meno تعني أقل، وcaro تعني غالي.'],
 ['ما معنى «migliore»؟',['أفضل','أسوأ','أطول'],'أفضل','Migliore صيغة مقارنة غير منتظمة بمعنى أفضل.'],
 ['«così… come» تُستخدم للتعبير عن…',['المساواة','التفوق','الزمن الماضي'],'المساواة','نستخدم così + صفة + come للمقارنة المتساوية.']
]),
L(10, 'Futuro semplice — المستقبل البسيط والخطط', [
 ['andrò','سأذهب'],['farai','ستفعل'],['sarà','سيكون'],['avremo','سيكون لدينا'],['partiranno','سيغادرون'],['la prossima settimana','الأسبوع القادم'],['forse','ربما'],['decidere','يقرر']
], [
 ['La prossima settimana andrò a Roma.','سأذهب إلى روما الأسبوع القادم.'],
 ['Domani farà caldo, forse.','ربما سيكون الجو حاراً غداً.'],
 ['Decideremo dopo la riunione.','سنقرر بعد الاجتماع.'],
 ['I miei amici partiranno venerdì.','سيغادر أصدقائي يوم الجمعة.']
], [
 ['تصريف andare مع io في futuro semplice هو…',['andrò','andavo','sono andato'],'andrò','Andare فعل غير منتظم في المستقبل: andrò, andrai, andrà.'],
 ['Completa: «Domani tu ___ una telefonata».',['farai','farà','fai ieri'],'farai','تصريف fare مع tu في المستقبل هو farai.'],
 ['«La prossima settimana» تعني…',['الأسبوع القادم','الأسبوع الماضي','كل أسبوع'],'الأسبوع القادم','Prossima تعني القادمة، وتحدد زمناً مستقبلياً.'],
 ['اختر صيغة المستقبل مع loro:',['partiranno','partirà','partirete'],'partiranno','Partiranno هو تصريف partire مع loro في المستقبل.']
])
);

window.LESSONS_A2.push(
L(11,'Pronomi indiretti — ضمائر المفعول غير المباشر',[['mi','لي'],['ti','لك'],['gli','له'],['le','لها'],['ci','لنا'],['vi','لكم'],['telefonare','يتصل هاتفياً'],['regalare','يهدي']],[['Ti telefono dopo il lavoro.','سأتصل بك بعد العمل.'],['Mia madre mi prepara spesso il pranzo.','تحضّر لي أمي الغداء غالباً.'],['Le abbiamo regalato un libro.','أهديناها كتاباً.'],['Gli scrivo una mail domani.','سأكتب له بريداً غداً.']],[['«Le telefono» تعني…',['أتصل بها','أتصل به','تتصل بي'],'أتصل بها','Le ضمير غير مباشر للمؤنث المفرد.'],['أي ضمير يعني «لنا»؟',['ci','vi','gli'],'ci','Ci هو ضمير المفعول غير المباشر مع noi.'],['Marco, ___ mando il documento.',['ti','gli','le'],'ti','عند مخاطبة Marco مباشرة نستخدم ti.'],['«Gli regalo un libro» تعني…',['أهديه كتاباً','أشتري منه كتاباً','أقرأ كتابه'],'أهديه كتاباً','Gli تعني له وregalare تعني يهدي.']]),
L(12,'Ci e ne: usi frequenti — استعمالات ci وne',[['ci vado','أذهب إلى هناك'],['ci penso','أفكر في الأمر'],['ne voglio due','أريد اثنين منها'],['ne parliamo','نتحدث عن ذلك'],['il posto','المكان'],['la quantità','الكمية'],['pensare a','يفكر في'],['parlare di','يتحدث عن']],[['Vai a Roma? Sì, ci vado ogni mese.','هل تذهب إلى روما؟ نعم، أذهب إليها كل شهر.'],['È una buona idea; ci penso stasera.','إنها فكرة جيدة؛ سأفكر فيها مساءً.'],['Quante bottiglie vuoi? Ne voglio due.','كم زجاجة تريد؟ أريد اثنتين منها.'],['Parliamo del viaggio? Ne parliamo domani.','هل نتحدث عن الرحلة؟ نتحدث عنها غداً.']],[['«Ci vado» تشير غالباً إلى…',['مكان سبق ذكره','شخص مذكر','ملكية'],'مكان سبق ذكره','Ci يمكن أن تحل محل تعبير مكان مسبوق بـ a أو in.'],['«Ne voglio tre» تعني…',['أريد ثلاثة منها','أذهب إليهم','أفكر في ثلاثة'],'أريد ثلاثة منها','Ne تشير إلى كمية أو جزء من شيء سبق ذكره.'],['أي ضمير يرتبط بـ parlare di؟',['ne','ci','lo'],'ne','Ne يحل محل di + اسم أو موضوع الحديث.'],['اختر الجملة الصحيحة:',['Ci penso domani','Ne vado a Roma','Ci voglio due'],'Ci penso domani','Pensare a qualcosa يمكن اختصارها إلى ci penso.']]),
L(13,'Avverbi di frequenza e modo — ظروف التكرار والطريقة',[['raramente','نادراً'],['di solito','عادةً'],['quasi mai','تقريباً أبداً'],['immediatamente','فوراً'],['lentamente','ببطء'],['attentamente','بانتباه'],['facilmente','بسهولة'],['chiaramente','بوضوح']],[['Di solito prendo l’autobus alle otto.','عادةً أستقل الحافلة في الثامنة.'],['Leggi attentamente le istruzioni.','اقرأ التعليمات بانتباه.'],['Mio padre guida lentamente quando piove.','يقود أبي ببطء عندما تمطر.'],['Raramente mangiamo fuori durante la settimana.','نادراً ما نأكل خارج المنزل خلال الأسبوع.']],[['«Di solito» تعني…',['عادةً','نادراً','فوراً'],'عادةً','Di solito ظرف تكرار يصف ما يحدث عادة.'],['أي كلمة تعني «بانتباه»؟',['attentamente','lentamente','raramente'],'attentamente','Attentamente تصف طريقة أداء الفعل بانتباه.'],['«Quasi mai» تعني…',['تقريباً أبداً','دائماً','غالباً'],'تقريباً أبداً','Quasi mai تعبر عن تكرار منخفض جداً.'],['«Parla chiaramente»: ظرف الطريقة هو…',['chiaramente','parla','la'],'chiaramente','Chiaramente يصف كيف يتحدث الشخص، أي بوضوح.']]),
L(14,'Possessivi — صفات وضمائر الملكية',[['il mio','لي / الخاص بي'],['la tua','لكِ / الخاصة بكِ'],['i suoi','له أو لها (مذكر جمع)'],['le nostre','لنا (مؤنث جمع)'],['il vostro','لكم (مذكر)'],['i loro','لهم (مذكر جمع)'],['proprio','خاص به / بنفسه'],['appartenere a','ينتمي إلى']],[['Questa è la mia borsa, non la tua.','هذه حقيبتي وليست حقيبتك.'],['I nostri amici arrivano stasera.','أصدقاؤنا يصلون مساء اليوم.'],['Le chiavi sono le sue, non le mie.','المفاتيح مفاتيحه أو مفاتيحها وليست مفاتيحي.'],['Ognuno porta il proprio documento.','يحضر كل شخص مستنده الخاص.']],[['لماذا نقول «la mia borsa»؟',['لأن borsa مؤنث مفرد','لأن المتكلم مؤنث','لأن الاسم جمع'],'لأن borsa مؤنث مفرد','صفة الملكية تتفق مع الاسم المملوك في الجنس والعدد.'],['«I nostri amici» تعني…',['أصدقاؤنا','أصدقاؤكم','أصدقاؤهم'],'أصدقاؤنا','Nostri مذكر جمع ويتفق مع amici.'],['ضمير يحل محل «le chiavi» المملوكة لي:',['le mie','il mio','la mia'],'le mie','Le chiavi مؤنث جمع، لذلك نستخدم le mie.'],['«proprio» تفيد…',['الملكية الذاتية','المقارنة','الماضي'],'الملكية الذاتية','Proprio يؤكد أن الشيء يخص الفاعل نفسه.']]),
L(15,'Pronomi relativi: che e cui — ضمائر الوصل',[['che','الذي / التي'],['cui','الذي بعد حرف جر'],['la persona','الشخص'],['il motivo','السبب'],['con cui','الذي معه'],['di cui','الذي عنه'],['conoscere','يعرف'],['spiegare','يشرح']],[['La ragazza che lavora qui è mia cugina.','الفتاة التي تعمل هنا ابنة عمي.'],['Questo è il libro di cui ti ho parlato.','هذا هو الكتاب الذي حدثتك عنه.'],['L’uomo con cui viaggio è un collega.','الرجل الذي أسافر معه زميل.'],['Non capisco il motivo per cui sei partito.','لا أفهم السبب الذي جعلك تغادر.']],[['«Che» يربط غالباً…',['اسماً بجملة تصفه','فعلين في المستقبل','ضميراً بكمية'],'اسماً بجملة تصفه','Che ضمير وصل يربط الاسم بالمعلومة التي تصفه.'],['في «con cui lavoro»، cui تأتي بعد…',['حرف جر','أداة نكرة','فعل مساعد'],'حرف جر','بعد حرف الجر نستخدم cui: con cui, di cui, a cui.'],['أي جملة صحيحة؟',['Il film che guardo è bello','Il film cui guardo è bello','Il film di che guardo è bello'],'Il film che guardo è bello','Che هو المفعول المباشر هنا ولا يحتاج حرف جر.'],['«Il motivo per cui» تعني…',['السبب الذي من أجله','الكتاب الذي قرأته','الشخص الذي قابلته'],'السبب الذي من أجله','Per cui تعني الذي من أجله أو الذي بسببه.']]),
L(16,'Condizionale per cortesia — الشرط للطلب المهذب',[['vorrei','أودّ'],['potresti','هل يمكنك؟'],['dovrebbe','ينبغي له'],['sarebbe','سيكون / لكان'],['mi piacerebbe','أودّ'],['gentilmente','بلطف'],['consigliare','ينصح'],['possibile','ممكن']],[['Vorrei prenotare un tavolo per due.','أود حجز طاولة لشخصين.'],['Potresti aiutarmi con questa valigia?','هل يمكنك مساعدتي في هذه الحقيبة؟'],['Mi piacerebbe visitare Firenze.','أود زيارة فلورنسا.'],['Sarebbe possibile parlare con il direttore?','هل سيكون من الممكن التحدث مع المدير؟']],[['أي صيغة ألطف لطلب قهوة؟',['Vorrei un caffè','Voglio un caffè subito','Dammi un caffè'],'Vorrei un caffè','Vorrei من condizionale وتلطّف الطلب.'],['«Potresti aiutarmi?» تعني…',['هل يمكنك مساعدتي؟','هل ساعدتني؟','سأساعدك'],'هل يمكنك مساعدتي؟','Potresti صيغة مهذبة من potere مع tu.'],['«Mi piacerebbe» تعبّر عن…',['رغبة أو تمني','أمر مباشر','عادة ماضية'],'رغبة أو تمني','Mi piacerebbe تعني أود أو يسعدني أن.'],['صيغة مهذبة للسؤال عن الإمكانية:',['Sarebbe possibile…?','È obbligatorio adesso!','Fai questo!'],'Sarebbe possibile…?','Sarebbe possibile صيغة لطيفة لطلب أو استفسار.']]),
L(17,'Imperativo informale — الأمر غير الرسمي',[['ascolta','استمع'],['prendi','خذ'],['apri','افتح'],['non correre','لا تركض'],['dimmi','قل لي'],['aspetta','انتظر'],['vieni','تعال'],['ricordati','تذكّر']],[['Ascolta questa canzone: è bellissima.','استمع إلى هذه الأغنية؛ إنها جميلة.'],['Prendi l’autobus numero cinque.','استقل الحافلة رقم خمسة.'],['Non correre sulle scale!','لا تركض على الدرج!'],['Dimmi la verità, per favore.','قل لي الحقيقة، من فضلك.']],[['«Ascolta!» موجّهة إلى…',['tu','voi','Lei'],'tu','Ascolta صيغة الأمر للمخاطب المفرد غير الرسمي.'],['نفي الأمر مع tu يكون غالباً…',['non + infinito','non + passato prossimo','mai + futuro'],'non + infinito','مع tu يمكن استعمال non مع المصدر: non correre.'],['«Vieni qui!» تعني…',['تعال إلى هنا','اذهب إلى هناك','انتظر هناك'],'تعال إلى هنا','Vieni هو أمر غير رسمي من venire.'],['«Dimmi» تتكون من…',['di’ + mi','dare + me','dire + ti'],'di’ + mi','Dimmi تعني قل لي؛ اندمج الأمر di’ مع الضمير mi.']]),
L(18,'In albergo — الفندق والحجوزات',[['la prenotazione','الحجز'],['la camera doppia','غرفة مزدوجة'],['la reception','الاستقبال'],['il documento','الهوية / الوثيقة'],['il soggiorno','الإقامة'],['la colazione inclusa','الإفطار مشمول'],['libero','متاح'],['confermare','يؤكد']],[['Ho una prenotazione a nome di Hassan.','لدي حجز باسم حسن.'],['La camera doppia è libera per tre notti?','هل الغرفة المزدوجة متاحة لثلاث ليالٍ؟'],['La colazione è inclusa nel prezzo.','الإفطار مشمول في السعر.'],['Vorrei confermare il mio soggiorno.','أود تأكيد إقامتي.']],[['«La prenotazione» تعني…',['الحجز','المغادرة','الفاتورة'],'الحجز','Prenotazione تعني الحجز.'],['«A nome di» تذكر…',['اسم صاحب الحجز','رقم الغرفة','موعد الإفطار'],'اسم صاحب الحجز','A nome di تعني باسم شخص.'],['«La colazione è inclusa» تعني…',['الإفطار مشمول','الإفطار غير متاح','الإفطار متأخر'],'الإفطار مشمول','Inclusa مؤنث مفرد لتتفق مع colazione.'],['«per tre notti» تعني…',['لمدة ثلاث ليالٍ','في الثالثة ليلاً','قبل ثلاث ليالٍ'],'لمدة ثلاث ليالٍ','Per مع مدة الإقامة تعني لمدة.']]),
L(19,'Salute e farmacia — الصحة والصيدلية',[['il mal di testa','صداع الرأس'],['la febbre','الحمّى'],['la tosse','السعال'],['il raffreddore','الزكام'],['la ricetta','الوصفة الطبية'],['il farmacista','الصيدلي'],['avere bisogno di','يحتاج إلى'],['stare meglio','يشعر بتحسن']],[['Ho mal di testa da stamattina.','أعاني من صداع منذ هذا الصباح.'],['Mia figlia ha la febbre e la tosse.','ابنتي لديها حمّى وسعال.'],['Ha bisogno di una ricetta per questo medicinale?','هل تحتاج إلى وصفة طبية لهذا الدواء؟'],['Spero di stare meglio domani.','آمل أن أشعر بتحسن غداً.']],[['«Ho il raffreddore» تعني…',['أعاني من الزكام','لدي صداع','أشعر بالجوع'],'أعاني من الزكام','Raffreddore تعني الزكام.'],['«La ricetta» في الصيدلية تعني…',['الوصفة الطبية','الإيصال دائماً','عنوان المنزل'],'الوصفة الطبية','في السياق الطبي، ricetta تعني وصفة طبية.'],['أي تعبير يعني «أحتاج إلى»؟',['ho bisogno di','sto meglio','mi chiamo'],'ho bisogno di','Avere bisogno di هو التعبير عن الحاجة.'],['«Stare meglio» تعني…',['الشعور بتحسن','الشعور بالبرد','الذهاب للصيدلية'],'الشعور بتحسن','Meglio تعني أفضل، وstare meglio تعني تتحسن حالتك.']]),
L(20,'Fare acquisti e resi — التسوق والإرجاع',[['lo scontrino','الإيصال'],['la taglia','المقاس'],['il camerino','غرفة القياس'],['il rimborso','استرداد المبلغ'],['cambiare','يبدّل'],['provare','يجرّب'],['troppo stretto','ضيق جداً'],['in contanti','نقداً']],[['Posso provare questa giacca in una taglia più grande?','هل يمكنني تجربة هذه السترة بمقاس أكبر؟'],['Ho conservato lo scontrino per il cambio.','احتفظت بالإيصال من أجل الاستبدال.'],['Queste scarpe sono troppo strette.','هذا الحذاء ضيق جداً.'],['È possibile chiedere un rimborso?','هل يمكن طلب استرداد المبلغ؟']],[['«La taglia» تعني…',['المقاس','اللون','السعر'],'المقاس','Taglia تُستخدم لمقاس الملابس والأحذية.'],['«Lo scontrino» هو…',['إيصال الشراء','غرفة القياس','بطاقة الائتمان'],'إيصال الشراء','Scontrino هو إيصال الشراء.'],['«Troppo stretto» تعني…',['ضيق جداً','واسع جداً','مناسب تماماً'],'ضيق جداً','Troppo تعني أكثر من اللازم، وstretto تعني ضيق.'],['«In contanti» تعني الدفع…',['نقداً','بالبطاقة','بالتحويل فقط'],'نقداً','Contanti تعني النقود الورقية أو المعدنية.']])
);

window.LESSONS_A2.push(
L(21,'Viaggiare in treno — السفر بالقطار',[['il binario','الرصيف'],['la coincidenza','رحلة الربط'],['il ritardo','التأخير'],['la partenza','المغادرة'],['l’arrivo','الوصول'],['il biglietto di ritorno','تذكرة العودة'],['convalidare','يختم / يصادق'],['perdere il treno','يفوته القطار']],[['Da quale binario parte il treno per Bologna?','من أي رصيف ينطلق القطار إلى بولونيا؟'],['Abbiamo perso la coincidenza a causa del ritardo.','فاتتنا رحلة الربط بسبب التأخير.'],['Devo convalidare il biglietto prima di salire.','يجب أن أصادق على التذكرة قبل الصعود.'],['Vorrei un biglietto di ritorno per sabato.','أريد تذكرة عودة ليوم السبت.']],[['«Il binario» في المحطة هو…',['الرصيف','المقعد','المخرج'],'الرصيف','Binario هو المسار أو الرصيف الذي ينطلق منه القطار.'],['«A causa del ritardo» تعني…',['بسبب التأخير','قبل المغادرة','بعد الوصول'],'بسبب التأخير','A causa di تعني بسبب.'],['متى يجب convalidare التذكرة؟',['قبل الصعود','بعد الوصول دائماً','عند شراء الطعام'],'قبل الصعود','في كثير من أنظمة القطارات الإيطالية يجب التحقق من التذكرة قبل الرحلة.'],['«Biglietto di ritorno» هو…',['تذكرة عودة','تذكرة ذهاب فقط','بطاقة هوية'],'تذكرة عودة','Ritorno تعني العودة.']]),
L(22,'In aeroporto — في المطار',[['il gate','بوابة الصعود'],['il bagaglio a mano','حقيبة اليد'],['il check-in','تسجيل السفر'],['il volo','الرحلة الجوية'],['l’imbarco','الصعود للطائرة'],['il passaporto','جواز السفر'],['in ritardo','متأخراً'],['atterrare','يهبط']],[['Il volo per Dubai è in ritardo di trenta minuti.','الرحلة إلى دبي متأخرة ثلاثين دقيقة.'],['Dove si trova il gate dodici?','أين تقع بوابة الصعود رقم اثني عشر؟'],['Posso portare questo bagaglio a mano?','هل يمكنني حمل حقيبة اليد هذه؟'],['L’aereo atterra alle ventidue.','تهبط الطائرة في الساعة العاشرة مساءً.']],[['«L’imbarco» يعني…',['الصعود للطائرة','استلام الأمتعة','حجز الفندق'],'الصعود للطائرة','Imbarco هو إجراء الصعود إلى الطائرة أو السفينة.'],['«Bagaglio a mano» هو…',['حقيبة اليد','الأمتعة المشحونة','جواز السفر'],'حقيبة اليد','Bagaglio a mano هو ما تحمله معك داخل المقصورة.'],['ما معنى «atterrare»؟',['يهبط','يقلع','يتأخر'],'يهبط','Atterrare يعني الهبوط بالطائرة.'],['«Il volo è in ritardo» تعني…',['الرحلة متأخرة','الرحلة أُلغيت','الرحلة وصلت مبكراً'],'الرحلة متأخرة','In ritardo تعني متأخراً.']]),
L(23,'Dare indicazioni — إعطاء الاتجاهات',[['girare a destra','ينعطف يميناً'],['girare a sinistra','ينعطف يساراً'],['attraversare','يعبر'],['l’incrocio','التقاطع'],['il semaforo','إشارة المرور'],['di fronte a','مقابل'],['accanto a','بجانب'],['in fondo alla strada','في نهاية الشارع']],[['Gira a destra al prossimo incrocio.','انعطف يميناً عند التقاطع القادم.'],['La farmacia è di fronte alla banca.','الصيدلية مقابل البنك.'],['Attraversa la strada al semaforo.','اعبر الشارع عند إشارة المرور.'],['Il museo è in fondo alla strada, accanto al parco.','المتحف في نهاية الشارع بجانب الحديقة.']],[['«Di fronte a» تعني…',['مقابل','خلف','داخل'],'مقابل','Di fronte a تعبر عن موقع شيء أمام شيء آخر.'],['«Attraversare la strada» تعني…',['عبور الشارع','إغلاق الشارع','تغيير الطريق'],'عبور الشارع','Attraversare يعني العبور من جانب إلى آخر.'],['أين يقع المكان «accanto alla banca»؟',['بجانب البنك','بعيداً عن البنك','تحت البنك'],'بجانب البنك','Accanto a تعني بجانب.'],['«Al prossimo incrocio» تعني…',['عند التقاطع القادم','في التقاطع السابق','بعد أسبوع'],'عند التقاطع القادم','Prossimo تعني التالي أو القادم.']]),
L(24,'Casa e manutenzione — المنزل والصيانة',[['la perdita d’acqua','تسرّب المياه'],['il rubinetto','الصنبور'],['la presa','مقبس الكهرباء'],['la lampadina','المصباح'],['il riscaldamento','التدفئة'],['il guasto','العطل'],['riparare','يصلح'],['il proprietario','المالك']],[['C’è una perdita d’acqua sotto il lavandino.','هناك تسرّب مياه تحت المغسلة.'],['Il riscaldamento non funziona da ieri.','التدفئة لا تعمل منذ أمس.'],['Devo chiamare il proprietario per riparare il rubinetto.','يجب أن أتصل بالمالك لإصلاح الصنبور.'],['La lampadina del corridoio si è bruciata.','احترق مصباح الممر.']],[['«Il guasto» يعني…',['العطل','الإيجار','المفتاح'],'العطل','Guasto هو خلل أو عطل في جهاز أو نظام.'],['«Perdita d’acqua» تعني…',['تسرّب مياه','انقطاع كهرباء','تدفئة مركزية'],'تسرّب مياه','Perdita تعني تسرباً أو فقداناً.'],['من يصلح شيئاً؟',['riparare','partire','prenotare'],'riparare','Riparare هو الفعل الذي يعني يصلح.'],['«Non funziona» تعني…',['لا يعمل','يعمل جيداً','تم بيعه'],'لا يعمل','Funzionare يعني يعمل أو يؤدي وظيفته.']]),
L(25,'Lavoro e colloqui — العمل ومقابلات التوظيف',[['il curriculum','السيرة الذاتية'],['il colloquio','المقابلة'],['l’esperienza','الخبرة'],['le competenze','المهارات'],['il contratto','العقد'],['a tempo pieno','بدوام كامل'],['candidarsi','يتقدم لوظيفة'],['assumere','يوظف']],[['Ho un colloquio di lavoro domani mattina.','لدي مقابلة عمل صباح الغد.'],['Nel curriculum ho descritto la mia esperienza.','وصفت خبرتي في السيرة الذاتية.'],['L’azienda cerca una persona con competenze digitali.','تبحث الشركة عن شخص لديه مهارات رقمية.'],['Vorrei candidarmi per questa posizione.','أود التقدم لهذه الوظيفة.']],[['«Il colloquio» في سياق العمل هو…',['المقابلة','الراتب','الإجازة'],'المقابلة','Colloquio di lavoro يعني مقابلة توظيف.'],['«A tempo pieno» تعني…',['بدوام كامل','بدوام جزئي','عن بُعد فقط'],'بدوام كامل','Tempo pieno هو دوام كامل.'],['«Candidarsi» تعني…',['التقدم لوظيفة','توقيع العقد','دفع الراتب'],'التقدم لوظيفة','Candidarsi يعني تقديم طلب ترشح أو توظيف.'],['«Assumere» في سياق العمل تعني…',['يوظف','يستقيل','يتقاعد'],'يوظف','Assumere تعني توظيف شخص.']]),
L(26,'Telefonate e messaggi — المكالمات والرسائل',[['lasciare un messaggio','يترك رسالة'],['richiamare','يعاود الاتصال'],['la linea è occupata','الخط مشغول'],['il numero sbagliato','الرقم الخطأ'],['la segreteria telefonica','البريد الصوتي'],['mandare un messaggio','يرسل رسالة'],['ricevere una chiamata','يتلقى مكالمة'],['appena possibile','في أقرب وقت ممكن']],[['Può richiamarmi appena possibile?','هل يمكنك معاودة الاتصال بي في أقرب وقت؟'],['Mi dispiace, ha chiamato il numero sbagliato.','آسف، لقد اتصلت بالرقم الخطأ.'],['Lasci un messaggio dopo il segnale.','اترك رسالة بعد الإشارة.'],['Ti mando un messaggio quando arrivo.','سأرسل لك رسالة عندما أصل.']],[['«Richiamare» تعني…',['يعاود الاتصال','يغلق الهاتف','يغيّر الرقم'],'يعاود الاتصال','Richiamare يعني الاتصال مرة أخرى.'],['«La linea è occupata» تعني…',['الخط مشغول','الهاتف مكسور','لا توجد شبكة أبداً'],'الخط مشغول','Occupata تعني مشغولة، والخط هنا لا يستقبل مكالمة أخرى.'],['«Lasciare un messaggio» تعني…',['ترك رسالة','حذف رسالة','قراءة رسالة'],'ترك رسالة','Lasciare تعني يترك.'],['«Appena possibile» تعني…',['في أقرب وقت ممكن','في الأسبوع الماضي','بعد سنة'],'في أقرب وقت ممكن','Appena possibile تعبير عن أقرب فرصة متاحة.']]),
L(27,'Raccontare esperienze — سرد التجارب',[['l’esperienza','التجربة'],['indimenticabile','لا يُنسى'],['incontrare','يقابل'],['scoprire','يكتشف'],['durante il viaggio','أثناء الرحلة'],['per la prima volta','لأول مرة'],['avere l’occasione','تتاح له الفرصة'],['ricordare','يتذكر']],[['Durante il viaggio ho incontrato persone molto gentili.','قابلت أشخاصاً لطفاء جداً أثناء الرحلة.'],['Ho visitato Venezia per la prima volta l’anno scorso.','زرت البندقية لأول مرة العام الماضي.'],['È stata un’esperienza indimenticabile.','كانت تجربة لا تُنسى.'],['Abbiamo scoperto un piccolo ristorante vicino al mare.','اكتشفنا مطعماً صغيراً قرب البحر.']],[['«Per la prima volta» تعني…',['لأول مرة','للمرة الأخيرة','كل مرة'],'لأول مرة','Prima تعني الأولى، والتعبير يشير إلى حدوث شيء للمرة الأولى.'],['«Indimenticabile» تصف شيئاً…',['لا يُنسى','مملّاً','مكلفاً'],'لا يُنسى','Indimenticabile تعني يصعب نسيانه.'],['«Ho incontrato» هو…',['ماضٍ مكتمل','مستقبل','أمر'],'ماضٍ مكتمل','Ho incontrato هو passato prossimo من incontrare.'],['«Scoprire» تعني…',['يكتشف','ينسى','يبيع'],'يكتشف','Scoprire تعني اكتشاف شيء أو التعرف إليه.']]),
L(28,'Opinioni e accordo — الآراء والاتفاق والاختلاف',[['secondo me','في رأيي'],['sono d’accordo','أنا موافق'],['non sono convinto','لست مقتنعاً'],['dipende','يعتمد على'],['a mio parere','حسب رأيي'],['invece','على العكس / بينما'],['il vantaggio','الميزة'],['lo svantaggio','العيب']],[['Secondo me, viaggiare in treno è più comodo.','في رأيي السفر بالقطار أكثر راحة.'],['Sono d’accordo con te su questo punto.','أنا متفق معك في هذه النقطة.'],['Non sono convinto che sia una buona soluzione.','لست مقتنعاً بأنها حل جيد.'],['Dipende dal prezzo e dal tempo disponibile.','يعتمد ذلك على السعر والوقت المتاح.']],[['«Secondo me» تُستخدم من أجل…',['إبداء الرأي','طلب الاتجاهات','تحديد موعد'],'إبداء الرأي','Secondo me تعني في رأيي.'],['«Sono d’accordo» تعني…',['أنا موافق','أنا متأخر','أنا متعب'],'أنا موافق','Essere d’accordo يعني الاتفاق.'],['«Dipende» تعني…',['يعتمد','يبدأ','ينتهي'],'يعتمد','Dipendere يعني يتوقف على شيء أو يعتمد عليه.'],['«Lo svantaggio» هو…',['العيب','الميزة','الفرصة'],'العيب','Svantaggio هو الجانب السلبي أو العيب.']]),
L(29,'Ambiente e abitudini sostenibili — البيئة والعادات المستدامة',[['la raccolta differenziata','فرز النفايات'],['risparmiare energia','يوفر الطاقة'],['ridurre i rifiuti','يقلل النفايات'],['riutilizzare','يعيد الاستخدام'],['il trasporto pubblico','النقل العام'],['la plastica','البلاستيك'],['inquinare','يلوّث'],['l’ambiente','البيئة']],[['A casa facciamo la raccolta differenziata.','نفرز النفايات في المنزل.'],['Per risparmiare energia, spengo le luci inutili.','لتوفير الطاقة أطفئ الأضواء غير الضرورية.'],['Usare il trasporto pubblico può ridurre l’inquinamento.','يمكن أن يقلل استخدام النقل العام التلوث.'],['Cerco di riutilizzare le borse invece di usare plastica.','أحاول إعادة استخدام الحقائب بدلاً من استعمال البلاستيك.']],[['«Risparmiare energia» تعني…',['توفير الطاقة','استهلاك الماء','زيادة النفايات'],'توفير الطاقة','Risparmiare يعني يوفر أو يدخر.'],['«Riutilizzare» تعني…',['إعادة الاستخدام','التخلص النهائي','شراء جديد'],'إعادة الاستخدام','Riutilizzare تعني استخدام الشيء مرة أخرى.'],['«La raccolta differenziata» هي…',['فرز النفايات','جمع الضرائب','إعادة بناء الطرق'],'فرز النفايات','يشير المصطلح إلى فصل النفايات بحسب نوعها لإعادة التدوير.'],['«Inquinare» تعني…',['يلوّث','ينظف','يوفر'],'يلوّث','Inquinare يعني تلويث البيئة أو الهواء أو الماء.']]),
L(30,'Progetti e intenzioni — المشاريع والنوايا',[['ho intenzione di','أنوي أن'],['sto pensando di','أفكر في أن'],['il progetto','المشروع'],['l’obiettivo','الهدف'],['riuscire a','يتمكن من'],['organizzare','ينظم'],['entro la fine del mese','بحلول نهاية الشهر'],['fare progressi','يحرز تقدماً']],[['Ho intenzione di frequentare un corso d’italiano.','أنوي الالتحاق بدورة إيطالية.'],['Sto pensando di trasferirmi in un’altra città.','أفكر في الانتقال إلى مدينة أخرى.'],['Il nostro obiettivo è finire il progetto entro giugno.','هدفنا إنهاء المشروع بحلول يونيو.'],['Con un po’ di pratica riuscirai a parlare meglio.','مع بعض التدريب ستتمكن من التحدث بشكل أفضل.']],[['«Ho intenzione di» تعني…',['أنوي أن','اضطررت إلى','نسيت أن'],'أنوي أن','Avere intenzione di تعبير عن النية أو الخطة.'],['«Riuscire a» تعني…',['يتمكن من','يبدأ في','يتوقف عن'],'يتمكن من','Riuscire a + مصدر تعني النجاح في فعل شيء أو القدرة عليه.'],['«Entro la fine del mese» تعني…',['بحلول نهاية الشهر','في بداية الشهر الماضي','كل نهاية أسبوع'],'بحلول نهاية الشهر','Entro تحدد موعداً نهائياً قبل أو عند نهاية الفترة.'],['«Fare progressi» تعني…',['يحرز تقدماً','يغيّر رأيه','يؤجل موعداً'],'يحرز تقدماً','Fare progressi تعبير يعني التحسن والتقدم.']])
);
})();
