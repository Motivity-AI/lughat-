(function () {
'use strict';

/* LUGHAT GLOBAL — Français A2
   Foundation batch 001–010. French remains unpublished until A1–C1 and runtime integration are complete. */
window.LESSONS_A2 = [];
const L = (n, t, w, s, c) => ({
  id: 'fr-a2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

window.LESSONS_A2.push(
L(1, 'Le passé composé avec être et avoir — الماضي المركب مع être و avoir', [
['j’ai terminé','أنهيت'],['elle est arrivée','وصلت'],['nous sommes partis','غادرنا'],['ils ont choisi','اختاروا'],['un événement','حدث'],['un voyage','رحلة'],['hier soir','مساء أمس'],['la semaine dernière','الأسبوع الماضي']
], [
['J’ai terminé mon travail à six heures.','أنهيت عملي في السادسة.'],['Elle est arrivée en avance.','وصلت مبكراً.'],['Nous sommes partis dimanche matin.','غادرنا صباح الأحد.'],['Ils ont choisi un hôtel près du centre.','اختاروا فندقاً بالقرب من المركز.']
], [
['أي فعل مساعد يظهر مع «elle est arrivée»؟',['être','avoir','aller'],'être','Arriver من الأفعال التي تستخدم être في passé composé.'],
['«Nous sommes partis» تعني…',['غادرنا','وصلنا','اخترنا'],'غادرنا','Partir يستخدم être في الماضي المركب، وpartis يوافق nous هنا.'],
['ما اسم المفعول من choisir؟',['choisi','choisir','choisit'],'choisi','الأفعال المنتظمة من -IR غالباً تكوّن اسم المفعول بـ i.'],
['أي جملة تستخدم avoir؟',['J’ai terminé.','Elle est arrivée.','Nous sommes partis.'],'J’ai terminé.','Terminer يستخدم avoir في passé composé.']
]),
L(2, 'L’imparfait : décrire le passé — الماضي الوصفي والعادات السابقة', [
['quand j’étais petit','عندما كنت صغيراً'],['autrefois','في الماضي'],['souvent','غالباً'],['tous les étés','كل صيف'],['il faisait beau','كان الطقس جميلاً'],['j’habitais','كنت أسكن'],['nous jouions','كنا نلعب'],['une habitude','عادة']
], [
['Quand j’étais petit, j’habitais à Nice.','عندما كنت صغيراً، كنت أسكن في نيس.'],['Nous jouions dans le jardin tous les soirs.','كنا نلعب في الحديقة كل مساء.'],['Il faisait souvent beau en été.','كان الطقس جميلاً غالباً في الصيف.'],['Autrefois, ma grand-mère préparait le déjeuner.','في الماضي، كانت جدتي تحضّر الغداء.']
], [
['يُستخدم imparfait غالباً من أجل…',['وصف الماضي والعادات','طلب شيء في متجر','التعبير عن أمر مباشر'],'وصف الماضي والعادات','L’imparfait يصف حالة أو عادة كانت مستمرة في الماضي.'],
['« J’habitais » تعني…',['كنت أسكن','سأسكن','سكنت مرة واحدة فقط'],'كنت أسكن','J’habitais هو imparfait من habiter.'],
['« Tous les étés » تعني…',['كل صيف','الصيف القادم','الصيف الماضي مرة واحدة'],'كل صيف','Tous les étés تشير إلى عادة متكررة كل صيف.'],
['أي صيغة تصف الطقس في الماضي؟',['Il faisait beau.','Il fera beau.','Il fait beau.'],'Il faisait beau.','Faisait هي صيغة imparfait من faire.']
]),
L(3, 'Le futur simple — المستقبل البسيط', [
['je partirai','سأغادر'],['tu choisiras','ستختار'],['il fera','سيفعل / سيكون'],['nous visiterons','سنزور'],['vous aurez','سيكون لديكم'],['ils seront','سيكونون'],['demain','غداً'],['dans quelques jours','بعد بضعة أيام']
], [
['Je partirai demain matin.','سأغادر غداً صباحاً.'],['Nous visiterons le musée samedi.','سنزور المتحف يوم السبت.'],['Il fera plus chaud la semaine prochaine.','سيكون الجو أكثر حرارة الأسبوع القادم.'],['Vous aurez les résultats dans quelques jours.','ستحصلون على النتائج بعد بضعة أيام.']
], [
['« Je partirai » تدل على…',['المستقبل','الماضي الوصفي','الماضي المركب'],'المستقبل','Partirai هي صيغة المستقبل البسيط من partir.'],
['ما معنى «nous visiterons»؟',['سنزور','زرنا','نزور عادةً'],'سنزور','Visiterons هي صيغة futur simple مع nous.'],
['« Demain » تعني…',['غداً','أمس','اليوم'],'غداً','Demain تشير إلى اليوم التالي.'],
['ما صيغة المستقبل من être مع ils؟',['ils seront','ils sont','ils étaient'],'ils seront','Seront هي صيغة être في futur simple مع ils.']
]),
L(4, 'Les pronoms COD : le, la, les — ضمائر المفعول المباشر', [
['le','إياه / ـه للمذكر'],['la','إياها / ـها للمؤنث'],['les','إياهم / ـهم للجمع'],['un billet','تذكرة'],['une réponse','إجابة'],['connaître','يعرف'],['acheter','يشتري'],['regarder','يشاهد']
], [
['Tu connais ce film ? Oui, je le connais.','هل تعرف هذا الفيلم؟ نعم، أعرفه.'],['Elle achète la robe et elle la porte ce soir.','تشتري الفستان وترتديه هذا المساء.'],['Nous cherchons les clés et nous les trouvons.','نبحث عن المفاتيح ونعثر عليها.'],['Il regarde ses photos et les partage.','يشاهد صوره ويشاركها.']
], [
['أي ضمير يحل محل «ce film»؟',['le','la','les'],'le','Film مذكر مفرد، لذلك نستخدم le.'],
['أي ضمير يحل محل «la robe»؟',['la','le','les'],'la','Robe مؤنث مفرد، لذلك نستخدم la.'],
['أين يأتي ضمير COD عادةً في الجملة البسيطة؟',['قبل الفعل المصرف','بعد الفاعل دائماً','في نهاية الجملة'],'قبل الفعل المصرف','ضمير المفعول المباشر يسبق الفعل المصرف في الجملة المعتادة.'],
['«Je les trouve» تعني…',['أجدها / أجدهم','أشتريها','أعرفه'],'أجدها / أجدهم','Les تحل محل اسم جمع كمفعول مباشر.']
]),
L(5, 'Les pronoms COI : lui et leur — ضمائر المفعول غير المباشر', [
['lui','له / لها'],['leur','لهم / لهن'],['téléphoner à','يتصل بـ'],['écrire à','يكتب إلى'],['répondre à','يرد على'],['un collègue','زميل'],['un voisin','جار'],['un conseil','نصيحة']
], [
['Je téléphone à Marie : je lui téléphone.','أتصل بماري: أتصل بها.'],['Nous écrivons à nos amis : nous leur écrivons.','نكتب إلى أصدقائنا: نكتب إليهم.'],['Il répond à son collègue.','يرد على زميله.'],['Elle donne un conseil à son frère.','تعطي نصيحة لأخيها.']
], [
['«Lui» يمكن أن تعني…',['له أو لها','لهم فقط','إياها كمفعول مباشر'],'له أو لها','Lui ضمير COI للمفرد المذكر أو المؤنث.'],
['ما الضمير الذي يحل محل «à nos amis»؟',['leur','lui','les'],'leur','Nos amis جمع، لذلك نستخدم leur.'],
['«Je lui téléphone» تعني…',['أتصل به أو بها','أراه أو أراها','أشتري لهما'],'أتصل به أو بها','Téléphoner à يأخذ مفعولاً غير مباشر.'],
['أين يأتي lui أو leur عادةً؟',['قبل الفعل المصرف','بعد الاسم دائماً','في بداية كل سؤال'],'قبل الفعل المصرف','ضمائر COI تأتي قبل الفعل المصرف في الجملة البسيطة.']
]),
L(6, 'Le pronom y — الضمير y للمكان والأشياء', [
['y','هناك / إليه'],['aller à','يذهب إلى'],['penser à','يفكر في'],['répondre à','يرد على'],['un endroit','مكان'],['une question','سؤال'],['j’y vais','أذهب إلى هناك'],['tu y penses','تفكر في ذلك']
], [
['Tu vas à la bibliothèque ? Oui, j’y vais.','هل تذهب إلى المكتبة؟ نعم، أذهب إلى هناك.'],['Elle pense à son examen et elle y pense souvent.','تفكر في امتحانها وتفكر فيه كثيراً.'],['Nous allons au centre-ville et nous y restons deux heures.','نذهب إلى وسط المدينة ونبقى هناك ساعتين.'],['Il répond à la question et il y répond clairement.','يرد على السؤال ويرد عليه بوضوح.']
], [
['«Y» يمكن أن يحل محل…',['مكان أو مجموعة à + شيء','شخص بعد de','اسم جمع مذكر فقط'],'مكان أو مجموعة à + شيء','Y يحل غالباً محل مكان أو متمم يبدأ بـ à ولا يشير إلى شخص.'],
['«J’y vais» تعني…',['أذهب إلى هناك','أذهب معها','أذهب غداً'],'أذهب إلى هناك','Y يحل محل المكان المذكور سابقاً.'],
['أي جملة تستخدم y للمكان؟',['Nous y restons.','Je les regarde.','Je lui parle.'],'Nous y restons.','Y في هذه الجملة يشير إلى المكان الذي نذهب إليه.'],
['أين يأتي y في الجملة البسيطة؟',['قبل الفعل المصرف','بعد الفعل دائماً','بعد النقطة'],'قبل الفعل المصرف','Y يسبق الفعل المصرف في الجملة المعتادة.']
]),
L(7, 'Le pronom en — الضمير en للكمية', [
['en','منه / منها'],['combien','كم'],['un peu de','قليل من'],['beaucoup de','كثير من'],['trois pommes','ثلاث تفاحات'],['du café','قهوة'],['j’en veux','أريد بعضاً منه'],['il en achète','يشتري بعضاً منه']
], [
['Tu veux du café ? Oui, j’en veux.','هل تريد قهوة؟ نعم، أريد بعضاً منها.'],['Elle achète trois pommes et elle en achète trois.','تشتري ثلاث تفاحات وتشتري ثلاثاً منها.'],['Nous avons beaucoup de pain et nous en avons assez.','لدينا الكثير من الخبز ولدينا ما يكفي منه.'],['Vous avez des frères ? Oui, j’en ai deux.','هل لديكم إخوة؟ نعم، لدي اثنان.']
], [
['«En» يحل غالباً محل…',['كمية أو اسم مسبوق بـ de','شخص مسبوق بـ à','مكان فقط'],'كمية أو اسم مسبوق بـ de','En يستخدم للتعبير عن كمية أو اسم سبقته de أو أداة تجزئة.'],
['«J’en veux» تعني…',['أريد بعضاً منه','أذهب إليه','أعرفه'],'أريد بعضاً منه','En يعود على الشيء المذكور قبل ذلك.'],
['«J’en ai deux» تعني…',['لدي اثنان منها','أنا في الثانية','أريد اثنين'],'لدي اثنان منها','En يعود على الاسم الجمع المذكور في السؤال.'],
['أين يأتي en عادةً؟',['قبل الفعل المصرف','بعد الاسم','في آخر الجملة دائماً'],'قبل الفعل المصرف','En يسبق الفعل المصرف في الجملة البسيطة.']
]),
L(8, 'Comparer et exprimer le superlatif — المقارنة وصيغة التفضيل', [
['plus grand que','أكبر من'],['moins cher que','أقل سعراً من'],['aussi rapide que','بسرعة مثل'],['le plus grand','الأكبر'],['la moins chère','الأقل سعراً'],['meilleur / meilleure','أفضل'],['le mieux','الأفضل / على نحو أفضل'],['un avantage','ميزة']
], [
['Ce train est plus rapide que le bus.','هذا القطار أسرع من الحافلة.'],['C’est le restaurant le moins cher du quartier.','هذا أرخص مطعم في الحي.'],['Cette solution est meilleure.','هذا الحل أفضل.'],['Elle parle le mieux de toute la classe.','هي تتحدث بأفضل صورة في الصف كله.']
], [
['«Plus… que» تعبر عن…',['المقارنة بدرجة أعلى','النفي','الملكية'],'المقارنة بدرجة أعلى','Plus…que تعني أكثر من عند المقارنة.'],
['«Le moins cher» تعني…',['الأقل سعراً','الأكثر سرعة','الأكبر حجماً'],'الأقل سعراً','Le moins + صفة يعبّر عن أدنى درجة.'],
['ما المقابل الصحيح لـ «good» في المقارنة الفرنسية؟',['meilleur','plus bon دائماً','le mieux'],'meilleur','Meilleur هو المقابل الشائع لـ meilleur في المقارنة بين الأشياء.'],
['«Le mieux» يستخدم غالباً لوصف…',['طريقة القيام بالفعل','جنس الاسم','عدد الأشخاص'],'طريقة القيام بالفعل','Le mieux هو صيغة تفضيل ظرفية تصف كيفية أداء الفعل.']
]),
L(9, 'Les pronoms relatifs qui, que et où — ضمائر الوصل', [
['qui','الذي / التي فاعل'],['que','الذي / التي مفعول'],['où','حيث / الذي فيه'],['une personne','شخص'],['un objet','شيء'],['un quartier','حي'],['décrire','يصف'],['relier','يربط']
], [
['C’est une amie qui habite à Lille.','هذه صديقة تسكن في ليل.'],['Le livre que tu lis est intéressant.','الكتاب الذي تقرؤه ممتع.'],['Voici le café où nous nous retrouvons.','هذا هو المقهى الذي نلتقي فيه.'],['J’aime les films qui racontent une histoire vraie.','أحب الأفلام التي تروي قصة حقيقية.']
], [
['«Qui» يأتي عادةً قبل…',['فعل يكون له فاعلاً','مفعول مباشر','اسم مكان فقط'],'فعل يكون له فاعلاً','Qui يحل محل الفاعل داخل جملة الوصل.'],
['«Le livre que tu lis» تعني…',['الكتاب الذي تقرؤه','الكتاب الذي يكتب','الكتاب الذي نشتريه'],'الكتاب الذي تقرؤه','Que يحل محل المفعول المباشر في جملة الوصل.'],
['«Où» يمكن أن يشير إلى…',['مكان أو وقت','شخص فقط','ملكية'],'مكان أو وقت','Où يربط الجملة بمكان أو زمن.'],
['أي جملة تستخدم qui بشكل صحيح؟',['Une amie qui travaille ici.','Le film qui je regarde.','La ville que j’habite à.'],'Une amie qui travaille ici.','Qui هو فاعل الفعل travaille.']
]),
L(10, 'Voyage : résoudre un problème — حل المشكلات أثناء السفر', [
['un retard','تأخير'],['annulé / annulée','ملغى / ملغاة'],['une correspondance','رحلة ربط / تحويلة'],['changer de billet','يغيّر التذكرة'],['un remboursement','استرداد المال'],['un guichet','شباك الخدمة'],['une réclamation','شكوى'],['une solution','حل']
], [
['Mon train a trente minutes de retard.','قطاري متأخر ثلاثين دقيقة.'],['Le vol pour Lyon est annulé.','الرحلة إلى ليون ملغاة.'],['Où puis-je changer mon billet ?','أين يمكنني تغيير تذكرتي؟'],['Je voudrais demander un remboursement.','أود طلب استرداد المال.']
], [
['«Un retard» تعني…',['تأخير','حجز','مقعد'],'تأخير','Retard تعني تأخراً عن الوقت المحدد.'],
['«Le vol est annulé» تعني…',['الرحلة الجوية ملغاة','الرحلة وصلت','الرحلة ممتلئة'],'الرحلة الجوية ملغاة','Annulé تعني أنه تم إلغاء الرحلة.'],
['أين يمكن تغيير التذكرة في السؤال؟',['في شباك الخدمة','في المطعم','في غرفة الفندق'],'في شباك الخدمة','Guichet هو شباك الخدمة أو التذاكر.'],
['«Un remboursement» يعني…',['استرداد المال','تأخير الرحلة','تغيير المقعد'],'استرداد المال','Remboursement هو إعادة المبلغ المدفوع.']
])
);

})();
