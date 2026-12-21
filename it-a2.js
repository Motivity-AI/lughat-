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
})();