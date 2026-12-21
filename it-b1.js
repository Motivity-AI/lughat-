(function () {
'use strict';
/* LUGHAT GLOBAL — Italiano B1. Structured intermediate curriculum.
   Not published until all B1 lessons and full language acceptance pass. */
window.LESSONS_B1 = [];
const L = (n, t, w, s, c) => ({
  id: 'it-b1-' + String(n).padStart(3, '0'), t, w, s, c
});
window.LESSONS_B1.push(
L(1,'Trapassato prossimo — الماضي الأسبق',[
 ['avevo già finito','كنت قد انتهيت بالفعل'],['era partito','كان قد غادر'],['avevamo deciso','كنا قد قررنا'],['si erano incontrati','كانوا قد التقوا'],['prima che','قبل أن'],['quando sono arrivato','عندما وصلت'],['la riunione','الاجتماع'],['rendersi conto','يدرك']
],[
 ['Quando sono arrivato, la riunione era già cominciata.','عندما وصلت كان الاجتماع قد بدأ بالفعل.'],
 ['Avevo dimenticato le chiavi, quindi sono tornato a casa.','كنت قد نسيت المفاتيح، لذلك عدت إلى المنزل.'],
 ['Non avevamo mai visto quel film prima di ieri.','لم نكن قد شاهدنا ذلك الفيلم قبل أمس.'],
 ['Si erano conosciuti all’università molti anni prima.','كانا قد تعارفا في الجامعة قبل سنوات كثيرة.']
],[
 ['Il trapassato prossimo esprime…',['حدثاً وقع قبل حدث آخر في الماضي','حدثاً مستمراً الآن','أمراً مباشراً'],'حدثاً وقع قبل حدث آخر في الماضي','يستخدم trapassato prossimo لبيان حدث أسبق من نقطة ماضية أخرى.'],
 ['Completa: «Quando è arrivata, noi ___ già mangiato».',['avevamo','abbiamo','eravamo'],'avevamo','مع mangiare نستخدم avere؛ avevamo + mangiato يكوّن trapassato prossimo.'],
 ['«Era partito» تعني…',['كان قد غادر','سيغادر','غادر الآن'],'كان قد غادر','Era + participio passato هو trapassato prossimo من partire.'],
 ['أي جملة توضح حدثاً أسبق؟',['Avevo studiato prima dell’esame','Studio ogni giorno','Studierò domani'],'Avevo studiato prima dell’esame','Avevo studiato يصف الدراسة التي سبقت الامتحان.']
]),
L(2,'Congiuntivo presente: opinioni e dubbi — صيغة congiuntivo للرأي والشك',[
 ['penso che sia','أعتقد أنه يكون'],['credo che abbia','أعتقد أن لديه'],['è possibile che','من الممكن أن'],['non sono sicuro che','لست متأكداً أن'],['sembra che','يبدو أن'],['benché','رغم أن'],['il dubbio','الشك'],['l’opinione','الرأي']
],[
 ['Penso che questa soluzione sia la migliore.','أعتقد أن هذا الحل هو الأفضل.'],
 ['Non sono sicuro che Marco abbia abbastanza tempo.','لست متأكداً أن لدى ماركو وقتاً كافياً.'],
 ['È possibile che domani ci sia uno sciopero.','من الممكن أن يكون هناك إضراب غداً.'],
 ['Mi sembra che tu conosca già la risposta.','يبدو لي أنك تعرف الإجابة بالفعل.']
],[
 ['Congiuntivo presente يظهر غالباً بعد تعبيرات…',['الرأي والشك والاحتمال','الوقت المحدد فقط','الأوامر المباشرة فقط'],'الرأي والشك والاحتمال','تعبيرات مثل penso che وnon sono sicuro che غالباً تتطلب congiuntivo.'],
 ['صيغة essere مع lui/lei في congiuntivo presente هي…',['sia','è','fosse'],'sia','التصريف: io sia, tu sia, lui/lei sia.'],
 ['«È possibile che» تقدم…',['احتمالاً','حقيقة مؤكدة','أمراً'],'احتمالاً','بعد التعبير عن الاحتمال يستخدم congiuntivo غالباً.'],
 ['اختر الصيغة الصحيحة: «Credo che loro ___ ragione».',['abbiano','hanno','avessero'],'abbiano','Congiuntivo presente من avere مع loro هو abbiano.']
]),
L(3,'Periodo ipotetico della realtà — الشرط الواقعي',[
 ['se ho tempo','إذا كان لدي وقت'],['se piove','إذا أمطرت'],['in caso di','في حالة'],['a condizione che','بشرط أن'],['altrimenti','وإلا'],['la conseguenza','النتيجة'],['il piano','الخطة'],['essere disponibile','يكون متاحاً']
],[
 ['Se finisco presto, ti chiamo.','إذا انتهيت مبكراً فسأتصل بك.'],
 ['Se piove, prenderemo un taxi.','إذا أمطرت فسنستقل سيارة أجرة.'],
 ['Puoi partecipare a condizione che tu sia puntuale.','يمكنك المشاركة بشرط أن تكون ملتزماً بالوقت.'],
 ['Porta un documento, altrimenti non potrai entrare.','أحضر وثيقة، وإلا فلن تتمكن من الدخول.']
],[
 ['في الشرط الواقعي يمكن أن يأتي بعد se…',['المضارع أو الماضي أو المستقبل بحسب المعنى','الماضي الأسبق فقط','الأمر دائماً'],'المضارع أو الماضي أو المستقبل بحسب المعنى','الشرط الواقعي يصف موقفاً ممكناً، وتحدد الأزمنة العلاقة الزمنية.'],
 ['«Altrimenti» تعني…',['وإلا','لذلك','بالرغم من'],'وإلا','Altrimenti تقدم نتيجة بديلة أو تحذيراً.'],
 ['«A condizione che» تعني…',['بشرط أن','بسبب أن','بعد أن'],'بشرط أن','A condizione che تقدم شرطاً لازماً.'],
 ['اختر الجملة الطبيعية:',['Se arrivo in orario, iniziamo subito','Se arrivassi ieri, inizio domani','Se arrivato, iniziamo'],'Se arrivo in orario, iniziamo subito','المضارع بعد se مع نتيجة في المضارع أو المستقبل يعبر عن شرط واقعي.']
]),
L(4,'Forma passiva — المبني للمجهول',[
 ['è stato costruito','تم بناؤه'],['viene prodotto','يُنتج'],['sono state approvate','تمت الموافقة عليها'],['il responsabile','المسؤول'],['il regolamento','اللائحة'],['la procedura','الإجراء'],['da parte di','من جانب'],['essere pubblicato','يُنشر']
],[
 ['Il ponte è stato costruito nel secolo scorso.','تم بناء الجسر في القرن الماضي.'],
 ['Questi prodotti vengono realizzati in Italia.','تُصنع هذه المنتجات في إيطاليا.'],
 ['Le nuove regole sono state approvate ieri.','تمت الموافقة على القواعد الجديدة أمس.'],
 ['La comunicazione sarà pubblicata dal responsabile.','سيتم نشر الإعلان من جانب المسؤول.']
],[
 ['المبني للمجهول يركز على…',['الفعل أو الشيء الذي يقع عليه الفعل','هوية الفاعل دائماً','المتكلم فقط'],'الفعل أو الشيء الذي يقع عليه الفعل','المبني للمجهول يجعل المفعول به محور الجملة.'],
 ['«È stato costruito» هو…',['passivo في passato prossimo','futuro semplice','imperfetto'],'passivo في passato prossimo','Essere في الماضي مع participio passato يبني صيغة المجهول.'],
 ['«Vengono realizzati» تعني…',['تُصنع','ستُصنع','كانت تصنع'],'تُصنع','Venire مع اسم المفعول يمكن أن يشكل المبني للمجهول في الحاضر.'],
 ['«Da parte di» تقدم…',['الفاعل في المبني للمجهول','المكان','المدة'],'الفاعل في المبني للمجهول','تستخدم da أو da parte di لذكر من قام بالفعل.']
]),
L(5,'Discorso indiretto — الكلام المنقول',[
 ['ha detto che','قال إن'],['mi ha spiegato che','شرح لي أن'],['ha chiesto se','سأل ما إذا'],['secondo lui','بحسب رأيه'],['riferire','ينقل / يبلغ'],['la dichiarazione','التصريح'],['il messaggio','الرسالة'],['la notizia','الخبر']
],[
 ['Luca ha detto che sarebbe arrivato più tardi.','قال لوكا إنه سيصل في وقت لاحق.'],
 ['Mi ha spiegato che non poteva partecipare.','شرح لي أنه لم يكن يستطيع المشاركة.'],
 ['La direttrice ha chiesto se avevamo ricevuto il documento.','سألت المديرة ما إذا كنا قد استلمنا المستند.'],
 ['Secondo lei, il progetto è già pronto.','بحسب رأيها، المشروع جاهز بالفعل.']
],[
 ['«Ha detto che» تقدم…',['كلاماً منقولاً','أمراً مباشراً','سؤالاً مباشراً فقط'],'كلاماً منقولاً','Discorso indiretto ينقل كلام شخص دون اقتباسه حرفياً.'],
 ['في «ha detto che sarebbe arrivato»، sarebbe arrivato يعبر عن…',['مستقبل من منظور ماضٍ','ماضٍ مستمر','أمر'],'مستقبل من منظور ماضٍ','Condizionale passato قد يعبر عن حدث لاحق بالنسبة إلى لحظة ماضية.'],
 ['«Ha chiesto se» تقدم عادةً…',['سؤال نعم أو لا منقولاً','أمراً','وصفاً للمكان'],'سؤال نعم أو لا منقولاً','Se في الكلام المنقول يقدم سؤالاً غير مباشر بنعم أو لا.'],
 ['أي صيغة تناسب الكلام المنقول؟',['Mi ha detto che era stanco','Mi ha detto: che stanco era?','Mi diceva che sarà stanco ieri'],'Mi ha detto che era stanco','بعد فعل القول في الماضي قد يعود الحاضر إلى imperfetto بحسب السياق.']
]),
L(6,'Pronomi relativi avanzati: il quale, la quale — ضمائر الوصل المتقدمة',[
 ['il quale','الذي (مذكر مفرد)'],['la quale','التي (مؤنث مفرد)'],['i quali','الذين (مذكر جمع)'],['le quali','اللواتي (مؤنث جمع)'],['il progetto','المشروع'],['la proposta','المقترح'],['il documento','المستند'],['la responsabile','المسؤولة']
],[
 ['La proposta, la quale è stata presentata ieri, sarà valutata.','سيتم تقييم المقترح الذي قُدم أمس.'],
 ['Il collega con il quale lavoro parla tre lingue.','الزميل الذي أعمل معه يتحدث ثلاث لغات.'],
 ['I documenti, i quali sono già pronti, verranno inviati.','سيتم إرسال المستندات الجاهزة بالفعل.'],
 ['La responsabile alla quale ho scritto mi ha risposto.','ردت المسؤولة التي كتبت إليها.']
],[
 ['«Il quale» يتفق مع الاسم في…',['الجنس والعدد','الزمن','الشخص فقط'],'الجنس والعدد','ضمير الوصل il quale يتغير حسب جنس الاسم وعدده.'],
 ['صيغة المؤنث الجمع من il quale هي…',['le quali','la quale','i quali'],'le quali','Le quali هي مؤنث جمع.'],
 ['«Con il quale» تعني…',['الذي معه','الذي عنه','الذي إليه'],'الذي معه','حرف الجر con يسبق il quale للدلالة على المصاحبة.'],
 ['أي صيغة صحيحة مع «la proposta»؟',['la quale','il quale','i quali'],'la quale','Proposta مؤنث مفرد، لذلك نستخدم la quale.']
]),
L(7,'Verbi pronominali: cavarsela, farcela — الأفعال الضميرية',[
 ['cavarsela','يتدبر أمره'],['farcela','ينجح / يتمكن'],['andarsene','ينصرف'],['prendersela','يغضب / يأخذ الأمر على محمل شخصي'],['mettercela tutta','يبذل قصارى جهده'],['accorgersene','يدرك ذلك'],['riuscirci','يتمكن من ذلك'],['il tentativo','المحاولة']
],[
 ['Non preoccuparti, me la cavo da solo.','لا تقلق، أتدبر أمري وحدي.'],
 ['Dopo molti tentativi ce l’abbiamo fatta.','بعد محاولات كثيرة نجحنا.'],
 ['È tardi, è meglio andarcene.','لقد تأخر الوقت، من الأفضل أن ننصرف.'],
 ['Non te la prendere per una critica così piccola.','لا تأخذ انتقاداً صغيراً كهذا على محمل شخصي.']
],[
 ['«Cavarsela» تعني…',['يتدبر أمره','يغادر المكان','يشرح السبب'],'يتدبر أمره','Cavarsela فعل ضميري يعني تجاوز موقف أو التعامل معه بنجاح.'],
 ['«Ce l’abbiamo fatta» تعني…',['نجحنا','غادرنا','فشلنا'],'نجحنا','Farcela في الماضي تصبح ce l’abbiamo fatta.'],
 ['«Andarsene» تعني…',['ينصرف / يغادر','يصل','يتوقف عن العمل'],'ينصرف / يغادر','Andarsene يجمع andare مع الضمير ne.'],
 ['«Mettercela tutta» تعني…',['يبذل قصارى جهده','يؤجل العمل','يغير رأيه'],'يبذل قصارى جهده','تعبير يعني بذل كل الجهد المتاح.']
]),
L(8,'Connettivi argomentativi — أدوات الربط الحجاجية',[
 ['tuttavia','ومع ذلك'],['nonostante ciò','على الرغم من ذلك'],['inoltre','علاوة على ذلك'],['di conseguenza','وبناءً على ذلك'],['per quanto riguarda','فيما يتعلق بـ'],['da un lato','من جهة'],['d’altra parte','من جهة أخرى'],['in conclusione','ختاماً']
],[
 ['Il costo è alto; tuttavia, la qualità è eccellente.','التكلفة مرتفعة؛ ومع ذلك الجودة ممتازة.'],
 ['Nonostante ciò, abbiamo deciso di partecipare.','على الرغم من ذلك قررنا المشاركة.'],
 ['Per quanto riguarda i tempi, serve un’altra settimana.','فيما يتعلق بالوقت، نحتاج إلى أسبوع آخر.'],
 ['Il servizio è migliorato; di conseguenza, i clienti sono più soddisfatti.','تحسنت الخدمة؛ وبناءً على ذلك أصبح العملاء أكثر رضا.']
],[
 ['«Tuttavia» تعني…',['ومع ذلك','لذلك','أولاً'],'ومع ذلك','Tuttavia أداة استدراك تقدم فكرة مخالفة أو قيداً.'],
 ['«Di conseguenza» تقدم…',['نتيجة','سبباً','مثالاً فقط'],'نتيجة','Di conseguenza تعني بناءً على ذلك أو نتيجة لذلك.'],
 ['«Per quanto riguarda» تعني…',['فيما يتعلق بـ','على الرغم من','بسبب'],'فيما يتعلق بـ','تستخدم لتحديد الموضوع الذي تتناوله الجملة.'],
 ['«In conclusione» تظهر غالباً في…',['الخاتمة','المقدمة','السؤال'],'الخاتمة','In conclusione تقدم خلاصة أو استنتاجاً نهائياً.']
]),
L(9,'Esprimere ipotesi e possibilità — التعبير عن الفرضيات والإمكانية',[
 ['supporre','يفترض'],['immaginare','يتخيل'],['nel caso in cui','في حال'],['eventualmente','ربما / عند الاقتضاء'],['la possibilità','الإمكانية'],['la probabilità','الاحتمال'],['ipotizzare','يضع فرضية'],['se fosse possibile','لو كان ذلك ممكناً']
],[
 ['Supponiamo che il treno sia in ritardo: cosa facciamo?','لنفترض أن القطار متأخر: ماذا نفعل؟'],
 ['Nel caso in cui cambi programma, avvisami.','في حال غيرت خطتك، أخبرني.'],
 ['Immagina di vivere in un altro paese.','تخيل أنك تعيش في بلد آخر.'],
 ['Se fosse possibile, preferirei partire domani.','لو كان ذلك ممكناً، لفضلت المغادرة غداً.']
],[
 ['«Supponiamo che» تقدم…',['فرضية','حقيقة مؤكدة','أمراً مباشراً'],'فرضية','Supporre che يقدم افتراضاً، وغالباً يتبعه congiuntivo.'],
 ['«Nel caso in cui» تعني…',['في حال','على الرغم من','في النهاية'],'في حال','Nel caso in cui تقدم شرطاً أو احتمالاً.'],
 ['«Se fosse possibile» تستخدم للتعبير عن…',['طلب أو رغبة افتراضية مهذبة','حدث ماضٍ مؤكد','عادة يومية'],'طلب أو رغبة افتراضية مهذبة','Fosse هو congiuntivo imperfetto ويجعل الطلب افتراضياً أو أقل مباشرة.'],
 ['أي فعل يعني «يضع فرضية»؟',['ipotizzare','risolvere','confermare'],'ipotizzare','Ipotizzare يعني اقتراح فرضية أو احتمال.']
]),
L(10,'Lavoro e collaborazione — العمل والتعاون',[
 ['la collaborazione','التعاون'],['la scadenza','الموعد النهائي'],['assegnare un compito','يسند مهمة'],['prendere iniziativa','يبادر'],['il punto di vista','وجهة النظر'],['raggiungere un risultato','يحقق نتيجة'],['la responsabilità condivisa','المسؤولية المشتركة'],['la riunione operativa','اجتماع العمل']
],[
 ['La collaborazione tra i reparti è fondamentale.','التعاون بين الأقسام أساسي.'],
 ['Il responsabile ha assegnato un compito a ogni membro.','أسند المسؤول مهمة إلى كل عضو.'],
 ['È importante prendere iniziativa quando emerge un problema.','من المهم المبادرة عندما تظهر مشكلة.'],
 ['Abbiamo raggiunto il risultato rispettando la scadenza.','حققنا النتيجة مع الالتزام بالموعد النهائي.']
],[
 ['«Assegnare un compito» تعني…',['يسند مهمة','يلغي اجتماعاً','يطلب إجازة'],'يسند مهمة','Assegnare يعني يخصص أو يسند مهمة لشخص.'],
 ['«Prendere iniziativa» تعني…',['يبادر','ينتظر التعليمات دائماً','يتراجع'],'يبادر','L’iniziativa هي المبادرة أو التصرف دون انتظار طلب.'],
 ['«Il punto di vista» يعني…',['وجهة النظر','الموعد النهائي','مكان العمل'],'وجهة النظر','Punto di vista هو المنظور أو الرأي حول موضوع.'],
 ['«Responsabilità condivisa» تعني…',['مسؤولية مشتركة','مسؤولية فردية','إعفاء من المسؤولية'],'مسؤولية مشتركة','Condivisa تعني مشتركة أو متقاسمة بين عدة أشخاص.']
])
);
})();