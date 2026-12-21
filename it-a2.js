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
L(31,'Verbi modali al passato — الأفعال الناقصة في الماضي',[['ho dovuto','اضطررت إلى'],['hai potuto','تمكنتَ من'],['ha voluto','أراد / أرادت'],['abbiamo dovuto','اضطررنا إلى'],['non sono potuto','لم أتمكن (مذكر)'],['decidere','يقرر'],['finire','ينهي'],['andarsene','يغادر']],[['Ieri ho dovuto lavorare fino a tardi.','اضطررت أمس إلى العمل حتى وقت متأخر.'],['Non siamo potuti entrare perché il museo era chiuso.','لم نتمكن من الدخول لأن المتحف كان مغلقاً.'],['Hai potuto parlare con il direttore?','هل تمكنت من التحدث مع المدير؟'],['Luisa ha voluto restare a casa.','أرادت لويزا البقاء في المنزل.']],[['«Ho dovuto» تعني…',['اضطررت إلى','سأضطر','أريد'],'اضطررت إلى','Dovere في passato prossimo مع avere: ho dovuto.'],['أي جملة صحيحة مع essere؟',['Non sono potuto entrare','Non ho potuto entrato','Non sono potuto entra'],'Non sono potuto entrare','عند استخدام essere مع الفعل الناقص يبقى المصدر بعد اسم المفعول.'],['«Ha voluto restare» تعني…',['أرادت البقاء','غادرت بالفعل','ستريد البقاء'],'أرادت البقاء','Volere في الماضي هو ha voluto.'],['الفعل الناقص «potere» يدل على…',['القدرة أو الإمكانية','الملكية','الضرورة فقط'],'القدرة أو الإمكانية','Potere يعني يستطيع أو يكون ممكناً.']]),
L(32,'Stare + gerundio — المضارع المستمر',[['sto lavorando','أنا أعمل الآن'],['stai leggendo','أنت تقرأ الآن'],['sta piovendo','إنها تمطر الآن'],['stiamo aspettando','نحن ننتظر الآن'],['state preparando','أنتم تحضّرون الآن'],['stanno dormendo','هم نائمون الآن'],['il gerundio','صيغة gerundio'],['in questo momento','في هذه اللحظة']],[['In questo momento sto preparando la cena.','في هذه اللحظة أحضّر العشاء.'],['I bambini stanno dormendo.','الأطفال نائمون الآن.'],['Che cosa stai leggendo?','ماذا تقرأ الآن؟'],['Sta piovendo, prendiamo un ombrello.','إنها تمطر، لنأخذ مظلة.']],[['«Sto + gerundio» يعبّر عن…',['حدث جارٍ الآن','عادة قديمة','حدث انتهى'],'حدث جارٍ الآن','Stare مع gerundio يصف فعلاً مستمراً في لحظة الكلام.'],['Gerundio من parlare هو…',['parlando','parlato','parlare'],'parlando','أفعال -are تأخذ غالباً -ando في gerundio.'],['«Stanno dormendo» تعني…',['هم نائمون الآن','ناموا أمس','سينامون لاحقاً'],'هم نائمون الآن','Stanno + dormendo يصف فعلاً جارياً.'],['اختر الصيغة الصحيحة: «Noi ___ aspettando».',['stiamo','siamo','abbiamo'],'stiamo','Stare مع noi في المضارع هو stiamo.']]),
L(33,'Futuro e previsioni — المستقبل والتوقعات',[['probabilmente','على الأرجح'],['sicuramente','بالتأكيد'],['secondo le previsioni','وفقاً للتوقعات'],['migliorerà','سيتحسن'],['ci sarà','سيكون هناك'],['avrà luogo','سيُقام'],['il tempo','الطقس'],['la settimana prossima','الأسبوع المقبل']],[['Secondo le previsioni, domani pioverà.','وفقاً للتوقعات ستمطر غداً.'],['Probabilmente il traffico sarà intenso.','على الأرجح ستكون حركة المرور كثيفة.'],['Ci sarà una riunione la settimana prossima.','سيكون هناك اجتماع الأسبوع المقبل.'],['La situazione migliorerà con il tempo.','سيتحسن الوضع مع الوقت.']],[['«Probabilmente» تعني…',['على الأرجح','أبداً','بالأمس'],'على الأرجح','Probabilmente ظرف يعبّر عن احتمال.'],['«Ci sarà» تعني…',['سيكون هناك','كان هناك','هناك الآن'],'سيكون هناك','Ci sarà صيغة المستقبل من esserci للمفرد.'],['أي فعل في المستقبل؟',['pioverà','pioveva','ha piovuto'],'pioverà','Pioverà هو futuro semplice من piovere.'],['«Secondo le previsioni» تعني…',['وفقاً للتوقعات','على الرغم من ذلك','في الماضي'],'وفقاً للتوقعات','Previsioni تعني التوقعات أو التنبؤات.']]),
L(34,'Comparativi irregolari — المقارنة غير المنتظمة',[['buono → migliore','جيد ← أفضل'],['cattivo → peggiore','سيئ ← أسوأ'],['grande → maggiore','كبير ← أكبر'],['piccolo → minore','صغير ← أصغر'],['meglio','بشكل أفضل'],['peggio','بشكل أسوأ'],['il migliore','الأفضل'],['il peggiore','الأسوأ']],[['Oggi mi sento meglio di ieri.','أشعر اليوم بتحسن مقارنة بالأمس.'],['Questo risultato è peggiore del precedente.','هذه النتيجة أسوأ من السابقة.'],['Mia sorella è maggiore di me.','أختي أكبر مني.'],['Qual è il modo migliore per arrivare in centro?','ما أفضل طريقة للوصول إلى وسط المدينة؟']],[['مقارنة الصفة buono هي…',['migliore','più buono sempre','buonissimo فقط'],'migliore','Migliore هي صيغة المقارنة الشائعة من buono.'],['«Mi sento meglio» تعني…',['أشعر بتحسن','أشعر بسوء أكبر','أنا أكبر سناً'],'أشعر بتحسن','Meglio ظرف مقارنة بمعنى بشكل أفضل.'],['مقارنة cattivo هي…',['peggiore','maggiore','minore'],'peggiore','Peggiore هي صيغة المقارنة من cattivo.'],['«Maggiore» ترتبط غالباً بمعنى…',['أكبر','أصغر','أسرع'],'أكبر','Maggiore هي صيغة مقارنة مرتبطة بـ grande.']]),
L(35,'Superlativo assoluto — صيغة التفضيل المطلقة',[['bellissimo','جميل جداً'],['facilissimo','سهل جداً'],['difficilissimo','صعب جداً'],['carissima','غالية جداً'],['molto interessante','مثير جداً'],['estremamente utile','مفيد للغاية'],['simpaticissimo','لطيف جداً'],['stanchissimo','متعب جداً']],[['Il panorama è bellissimo al tramonto.','المنظر جميل جداً عند الغروب.'],['Questo esercizio è facilissimo.','هذا التمرين سهل جداً.'],['La conferenza è stata estremamente interessante.','كان المؤتمر مثيراً للاهتمام للغاية.'],['Dopo il viaggio ero stanchissimo.','كنت متعباً جداً بعد الرحلة.']],[['«Bellissimo» تعني…',['جميل جداً','أجمل من','الأقل جمالاً'],'جميل جداً','إضافة -issimo تصنع التفضيل المطلق في كثير من الصفات.'],['«Facilissimo» أصلها…',['facile','facilità','facilitare'],'facile','Facilissimo مشتقة من الصفة facile.'],['كيف نقول «متعب جداً» عن متكلم مذكر؟',['stanchissimo','stanchissima','stanche'],'stanchissimo','اللاحقة -issimo للمذكر المفرد.'],['أي تعبير يؤدي معنى التفضيل المطلق دون لاحقة؟',['molto interessante','più interessante di','meno interessante'],'molto interessante','Molto مع الصفة يمكن أن يعبّر عن درجة عالية جداً.']]),
L(36,'Connettivi: perché, quindi, però — أدوات الربط',[['perché','لأن / لماذا'],['quindi','لذلك'],['però','لكن'],['inoltre','بالإضافة إلى ذلك'],['mentre','بينما'],['anche se','حتى لو / رغم أن'],['perciò','ولهذا'],['infatti','في الواقع']],[['Non esco perché sono stanco.','لن أخرج لأنني متعب.'],['Piove, quindi prendiamo un taxi.','تمطر، لذلك سنستقل سيارة أجرة.'],['Il corso è utile, però è un po’ caro.','الدورة مفيدة، لكنها غالية قليلاً.'],['Inoltre, possiamo esercitarci ogni giorno.','بالإضافة إلى ذلك يمكننا التدرب كل يوم.']],[['«Quindi» تقدّم عادةً…',['نتيجة','سبب سابق','سؤال'],'نتيجة','Quindi تعني لذلك وتقدّم نتيجة أو استنتاجاً.'],['«Però» تعني…',['لكن','لأن','بعد ذلك'],'لكن','Però أداة ربط تفيد الاستدراك أو التضاد.'],['«Perché» في «Resto perché piove» تعني…',['لأن','لذلك','رغم أن'],'لأن','Perché هنا تقدم سبب البقاء.'],['«Inoltre» تضيف…',['معلومة إضافية','نفياً','زمن الماضي'],'معلومة إضافية','Inoltre تعني بالإضافة إلى ذلك.']]),
L(37,'Pronomi combinati — الضمائر المركبة',[['me lo','إياه لي'],['te la','إياها لك'],['glielo','إياه له / لها'],['ce li','إياهم لنا'],['ve le','إياهن لكم'],['me ne','منه لي'],['prestare','يعير'],['spiegare','يشرح']],[['Il documento? Me lo puoi mandare oggi?','المستند؟ هل يمكنك إرساله لي اليوم؟'],['La ricetta? Te la spiego subito.','الوصفة؟ سأشرحها لك فوراً.'],['Ho comprato i biglietti e glieli ho dati.','اشتريت التذاكر وأعطيتها له.'],['Quante mele vuoi? Me ne dai due?','كم تفاحة تريد؟ هل تعطيني اثنتين؟']],[['«Me lo» يجمع بين…',['ضمير غير مباشر ومباشر','ضميرين للفاعل','فعلين'],'ضمير غير مباشر ومباشر','Me تعني لي وlo تعني إياه؛ يجتمعان قبل الفعل.'],['«Te la spiego» تعني…',['أشرحها لك','تشرحها لي','أشرحها لهم'],'أشرحها لك','Te تعني لك وla تحل محل اسم مؤنث مفرد.'],['«Me ne dai due?» تسأل عن…',['أن تعطيني اثنين منها','أن تذهب معي','أن تشرح لي'],'أن تعطيني اثنين منها','Ne تشير إلى الكمية، وme تعني لي.'],['في «glielo», gli تتحول إلى…',['glie- قبل lo','gli rimane separato sempre','la'],'glie- قبل lo','في الضمائر المركبة تتصل gli بصيغة glie- مثل glielo.']]),
L(38,'Descrivere persone e carattere — وصف الأشخاص والشخصية',[['affidabile','يمكن الاعتماد عليه'],['generoso','كريم'],['paziente','صبور'],['curioso','فضولي'],['timido','خجول'],['socievole','اجتماعي'],['testardo','عنيد'],['disponibile','متعاون / متاح']],[['Marta è una persona molto affidabile.','مارتا شخص يمكن الاعتماد عليه جداً.'],['Mio fratello è curioso e fa molte domande.','أخي فضولي ويطرح أسئلة كثيرة.'],['Il nuovo collega è gentile e disponibile.','الزميل الجديد لطيف ومتعاون.'],['A volte sono timido quando conosco nuove persone.','أكون خجولاً أحياناً عندما أتعرف إلى أشخاص جدد.']],[['«Affidabile» تصف شخصاً…',['يمكن الاعتماد عليه','كثير النسيان','غاضباً'],'يمكن الاعتماد عليه','Affidabile تعني جدير بالثقة ويمكن الاعتماد عليه.'],['«Timido» تعني…',['خجول','كريم','عنيد'],'خجول','Timido صفة تعني خجول.'],['«Generoso» تعني…',['كريم','فضولي','صبور'],'كريم','Generoso تعني سخي أو كريم.'],['«Disponibile» قد تعني…',['متعاون أو متاح','مريض','متأخر'],'متعاون أو متاح','Disponibile تُستخدم للشخص المتعاون أو الشيء المتاح.']]),
L(39,'Ristorante e prenotazioni — المطعم والحجوزات',[['il menù','قائمة الطعام'],['il piatto del giorno','طبق اليوم'],['l’antipasto','المقبلات'],['il contorno','الطبق الجانبي'],['il conto','الحساب'],['senza glutine','خالٍ من الغلوتين'],['prenotare un tavolo','يحجز طاولة'],['consigliare','ينصح']],[['Avete un tavolo libero per quattro persone?','هل لديكم طاولة متاحة لأربعة أشخاص؟'],['Qual è il piatto del giorno?','ما طبق اليوم؟'],['Vorrei il pesce con un contorno di verdure.','أريد السمك مع طبق جانبي من الخضروات.'],['Possiamo avere il conto, per favore?','هل يمكننا الحصول على الحساب، من فضلك؟']],[['«Il conto» في المطعم هو…',['الحساب','قائمة الطعام','الحجز'],'الحساب','Conto هو المبلغ المستحق أو الفاتورة في المطعم.'],['«Il piatto del giorno» يعني…',['طبق اليوم','الطبق الأخير','طبق الحلوى'],'طبق اليوم','هو الطبق الذي يقدمه المطعم في ذلك اليوم.'],['«Senza glutine» تعني…',['خالٍ من الغلوتين','حار جداً','بدون ملح'],'خالٍ من الغلوتين','Senza تعني بدون، وglutine هو الغلوتين.'],['«Prenotare un tavolo» تعني…',['حجز طاولة','طلب الحساب','تغيير الطبق'],'حجز طاولة','Prenotare تعني يحجز مسبقاً.']]),
L(40,'Organizzare un evento — تنظيم مناسبة',[['l’invitato','المدعو'],['la lista degli ospiti','قائمة الضيوف'],['la sala','القاعة'],['l’allestimento','التجهيز / التنسيق'],['il programma','البرنامج'],['confermare la presenza','يؤكد الحضور'],['annullare','يلغي'],['spostare la data','يغيّر الموعد']],[['Dobbiamo confermare la sala entro venerdì.','يجب أن نؤكد حجز القاعة بحلول الجمعة.'],['Gli invitati possono confermare la presenza online.','يمكن للمدعوين تأكيد الحضور عبر الإنترنت.'],['Abbiamo deciso di spostare la data dell’evento.','قررنا تغيير موعد المناسبة.'],['Il programma include musica e una breve presentazione.','يتضمن البرنامج موسيقى وعرضاً قصيراً.']],[['«Confermare la presenza» تعني…',['تأكيد الحضور','إلغاء الدعوة','تغيير القاعة'],'تأكيد الحضور','Confermare la presenza يعني تأكيد المشاركة أو الحضور.'],['«Annullare» تعني…',['يلغي','ينظم','يؤكد'],'يلغي','Annullare تعني إلغاء شيء أو موعد.'],['«Spostare la data» تعني…',['تغيير الموعد','تثبيت الموعد','إرسال الدعوة'],'تغيير الموعد','Spostare تعني نقل أو تغيير، وdata تعني التاريخ.'],['«L’allestimento» يشير إلى…',['التجهيز والتنسيق','قائمة الطعام','سعر التذكرة'],'التجهيز والتنسيق','Allestimento هو تجهيز المكان أو تنسيقه للمناسبة.']])
);
})();
