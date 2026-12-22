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


/* French A2 lessons 011–020 */
window.LESSONS_A2.push(
L(11, "Le passé récent : venir de", [["venir de","للتو فعل"],["à l’instant","حالاً"],["un appel","مكالمة"],["récemment","مؤخراً"],["tout juste","للتو"],["terminer","ينهي"],["recevoir","يتلقى"],["rentrer","يعود"]], [["Je viens de terminer.","أنهيت للتو."],["Elle vient de recevoir un appel.","تلقت مكالمة للتو."],["Nous venons de rentrer.","عدنا للتو."],["Ils viennent de partir.","غادروا للتو."]], [["passé récent؟",["venir de + infinitif","être + participe","aller + participe"],"venir de + infinitif","يتكون من venir في المضارع ثم de ومصدر الفعل."],["Je viens de finir؟",["أنهيت للتو","سأنهي غداً","أنهي عادة"],"أنهيت للتو","يدل على حدث وقع منذ لحظات."],["الفعل بعد de؟",["مصدر","اسم مفعول","صفة"],"مصدر","نستخدم مصدر الفعل بعد de."],["À l’instant؟",["حالاً","الأسبوع القادم","منذ سنة"],"حالاً","تشير إلى لحظة قريبة جداً."]]),
L(12, "Depuis, il y a et pendant", [["depuis","منذ"],["il y a","قبل"],["pendant","لمدة"],["une durée","مدة"],["un délai","مهلة"],["dès lundi","ابتداء من الاثنين"],["jusqu’à demain","حتى الغد"],["ça fait","مرّ على"]], [["J’habite ici depuis trois ans.","أسكن هنا منذ ثلاث سنوات."],["Il est parti il y a deux jours.","غادر قبل يومين."],["Nous restons pendant une semaine.","نبقى لمدة أسبوع."],["Ça fait un mois que j’étudie.","مر شهر على دراستي."]], [["Depuis مع حالة مستمرة؟",["منذ وحتى الآن","مدة انتهت","بعد مدة"],"منذ وحتى الآن","يربط البداية باستمرار الحالة للحاضر."],["Il y a deux jours؟",["قبل يومين","لمدة يومين","بعد يومين"],"قبل يومين","تحدد زمناً مضى."],["Pendant une semaine؟",["لمدة أسبوع","منذ أسبوع","الأسبوع القادم"],"لمدة أسبوع","تحدد طول الفترة."],["Dès lundi؟",["ابتداء من الاثنين","قبل الاثنين","كل اثنين"],"ابتداء من الاثنين","Dès تحدد بداية زمنية."]]),
L(13, "Les quantités et le pronom en", [["une bouteille","زجاجة"],["un morceau","قطعة"],["un paquet","كيس"],["une tranche","شريحة"],["j’en prends deux","آخذ اثنتين"],["il n’y en a plus","لم يعد هناك"],["combien en","كم منها"],["assez de","ما يكفي من"]], [["J’en prends deux bouteilles.","آخذ زجاجتين منها."],["Il n’y en a plus.","لم يعد هناك منها."],["Nous en avons assez.","لدينا ما يكفي منها."],["J’en veux trois tranches.","أريد ثلاث شرائح منها."]], [["J’en prends deux؟",["آخذ اثنتين منها","أذهب إليهما","أعطيهما له"],"آخذ اثنتين منها","En يعود على كمية أو اسم سابق."],["موضع en؟",["قبل الفعل","بعد الاسم","آخر الجملة"],"قبل الفعل","يسبق الفعل المصرف."],["Il n’y en a plus؟",["لم يعد هناك منها","يوجد الكثير","أريد المزيد"],"لم يعد هناك منها","Ne plus تنفي بقاء الكمية."],["Une tranche؟",["شريحة","زجاجة","كيس"],"شريحة","تعني قطعة رقيقة."]]),
L(14, "Donner des conseils", [["il vaut mieux","من الأفضل"],["tu devrais","ينبغي لك"],["il faut","يجب"],["éviter","يتجنب"],["essayer","يحاول"],["faire attention","ينتبه"],["un conseil","نصيحة"],["une règle","قاعدة"]], [["Tu devrais prendre un parapluie.","ينبغي أن تأخذ مظلة."],["Il vaut mieux réserver.","من الأفضل الحجز."],["Il faut faire attention.","يجب الانتباه."],["Vous devriez essayer ce plat.","ينبغي أن تجربوا هذا الطبق."]], [["Tu devrais؟",["نصيحة","وصف ماض","ملكية"],"نصيحة","صيغة شرطية مهذبة لتقديم النصح."],["Il vaut mieux؟",["من الأفضل","مستحيل","في الماضي"],"من الأفضل","تقدم توصية."],["Éviter؟",["يتجنب","يختار","يصل"],"يتجنب","الابتعاد عن شيء غير مرغوب."],["Faire attention؟",["ينتبه","يستعجل","يستريح"],"ينتبه","تعبير يدل على الحذر."]]),
L(15, "La question indirecte", [["je voudrais savoir","أود أن أعرف"],["savez-vous si","هل تعرف ما إذا"],["où se trouve","أين يقع"],["comment aller","كيف أذهب"],["pourriez-vous","هل يمكنكم"],["une information","معلومة"],["un renseignement","استفسار"],["un itinéraire","مسار"]], [["Je voudrais savoir où est la gare.","أود معرفة أين المحطة."],["Pourriez-vous me dire comment y aller ?","هل تخبرني كيف أذهب؟"],["Savez-vous si le magasin est ouvert ?","هل تعرف إن كان المتجر مفتوحاً؟"],["Je voudrais savoir à quelle heure part le train.","أود معرفة موعد القطار."]], [["السؤال غير المباشر يبدأ بـ؟",["تمهيد مهذب","تعجب","أمر"],"تمهيد مهذب","يجعل السؤال أكثر تهذيباً."],["Savez-vous si؟",["هل تعرف ما إذا","أين تسكن","كم عمرك"],"هل تعرف ما إذا","يقدم سؤال نعم أو لا."],["Où تسأل عن؟",["المكان","السعر","الوقت"],"المكان","أداة سؤال عن المكان."],["Pourriez-vous؟",["طلب مهذب","أمر مباشر","ماض"],"طلب مهذب","صيغة شرطية مهذبة."]]),
L(16, "Exprimer la cause et la conséquence", [["parce que","لأن"],["puisque","بما أن"],["comme","بما أن"],["donc","لذلك"],["alors","إذن"],["c’est pourquoi","لهذا السبب"],["une raison","سبب"],["une conséquence","نتيجة"]], [["Je reste parce qu’il pleut.","أبقى لأن المطر يهطل."],["Puisque tu es libre, viens.","بما أنك متفرغ، تعال."],["Le bus est en retard, donc je marche.","الحافلة متأخرة لذلك أمشي."],["Il est malade, c’est pourquoi il reste.","هو مريض ولهذا يبقى."]], [["Parce que تقدم؟",["سبب","نتيجة","مقارنة"],"سبب","تعني لأن وتقدم تفسيراً."],["Donc؟",["نتيجة","سبب","ملكية"],"نتيجة","تربط السبب بما ينتج عنه."],["Puisque tu es libre؟",["بما أنك متفرغ","لأنك متأخر","عندما تصل"],"بما أنك متفرغ","تقدم سبباً معروفاً."],["C’est pourquoi؟",["نتيجة","سبب","شرط"],"نتيجة","تعني ولهذا السبب."]]),
L(17, "La météo et les projets", [["une prévision","توقع"],["un orage","عاصفة"],["ensoleillé","مشمس"],["nuageux","غائم"],["la température","درجة الحرارة"],["il va pleuvoir","ستمطر"],["prévoir","يتوقع"],["reporter","يؤجل"]], [["La météo annonce un orage.","النشرة تتوقع عاصفة."],["Il va faire beau demain.","سيكون الطقس جميلاً غداً."],["La température va baisser.","ستنخفض الحرارة."],["Nous reportons la sortie à cause de la pluie.","نؤجل النزهة بسبب المطر."]], [["Nuageux؟",["غائم","مشمس","عاصف"],"غائم","تعني كثير السحب."],["Il va pleuvoir؟",["مستقبل قريب","ماض","عادة"],"مستقبل قريب","Aller مع المصدر يعبر عن المستقبل القريب."],["Reporter؟",["يؤجل","يعلن","يستمتع"],"يؤجل","نقل الموعد إلى وقت لاحق."],["La température؟",["درجة الحرارة","سرعة الرياح","نسبة المطر"],"درجة الحرارة","قياس الحرارة."]]),
L(18, "À l’hôtel : demander un service", [["un service","خدمة"],["une serviette","منشفة"],["une couverture","غطاء"],["le chauffage","التدفئة"],["la climatisation","التكييف"],["une chambre bruyante","غرفة مزعجة"],["changer de chambre","يغير الغرفة"],["un problème technique","مشكلة تقنية"]], [["Pourriez-vous apporter une serviette ?","هل تحضرون منشفة؟"],["Le chauffage ne fonctionne pas.","التدفئة لا تعمل."],["Notre chambre est bruyante.","غرفتنا مزعجة."],["Serait-il possible de changer de chambre ?","هل يمكن تغيير الغرفة؟"]], [["Couverture؟",["غطاء","منشفة","مفتاح"],"غطاء","غطاء السرير."],["طلب منشفة بأدب؟",["Pourriez-vous apporter une serviette","Fermez la porte","Je pars demain"],"Pourriez-vous apporter une serviette","صيغة مهذبة للطلب."],["Ne fonctionne pas؟",["لا يعمل","يعمل جيداً","مغلق"],"لا يعمل","صيغة نفي."],["Changer de chambre؟",["تغيير الغرفة","تنظيفها","حجز سيارة"],"تغيير الغرفة","Changer يغير وchambre غرفة."]]),
L(19, "Prendre un rendez-vous", [["prendre rendez-vous","يحجز موعداً"],["un cabinet médical","عيادة"],["un médecin généraliste","طبيب عام"],["un symptôme","عرض"],["une consultation","استشارة"],["disponible","متاح"],["un créneau","موعد متاح"],["annuler","يلغي"]], [["Je voudrais prendre rendez-vous.","أود حجز موعد."],["Avez-vous un créneau jeudi ?","هل لديكم موعد الخميس؟"],["Je dois annuler ma consultation.","يجب أن ألغي استشارتي."],["Le médecin reçoit le matin.","يستقبل الطبيب صباحاً."]], [["Prendre rendez-vous؟",["حجز موعد","إلغاء موعد","وصف دواء"],"حجز موعد","تحديد موعد مسبق."],["Un créneau disponible؟",["موعد متاح","عرض سعر","مكان انتظار"],"موعد متاح","فترة زمنية متاحة."],["Annuler؟",["يلغي","يؤكد","يؤجل دائماً"],"يلغي","إبطال الموعد."],["Cabinet médical؟",["عيادة","محطة","مكتب بريد"],"عيادة","مكان عمل الطبيب."]]),
L(20, "Au travail : organiser sa journée", [["une réunion","اجتماع"],["un collègue","زميل"],["un dossier","ملف"],["une tâche","مهمة"],["une priorité","أولوية"],["respecter un délai","يلتزم بموعد نهائي"],["envoyer un courriel","يرسل بريداً إلكترونياً"],["être disponible","متاح"]], [["J’ai une réunion à dix heures.","لدي اجتماع العاشرة."],["Cette tâche est ma priorité.","هذه المهمة أولويتي."],["Nous devons respecter le délai.","يجب الالتزام بالموعد النهائي."],["Je vous envoie le dossier par courriel.","أرسل الملف بالبريد الإلكتروني."]], [["Réunion؟",["اجتماع","مهمة","رسالة"],"اجتماع","لقاء منظم."],["Priorité؟",["أولوية","تأخير","إجازة"],"أولوية","ما يجب الاهتمام به أولاً."],["Respecter un délai؟",["الالتزام بموعد","إلغاء اجتماع","إرسال ملف"],"الالتزام بموعد","Délai هو المهلة."],["Par courriel؟",["بالبريد الإلكتروني","بالهاتف","بالبريد الورقي"],"بالبريد الإلكتروني","Courriel تعني البريد الإلكتروني."]])
);
})();
