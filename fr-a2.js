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
,
L(21, "Comparer des produits et des services", [["meilleur","أفضل"],["moins cher","أقل سعراً"],["plus pratique","أكثر عملية"],["aussi confortable","مريح بالقدر نفسه"],["un avantage","ميزة"],["un inconvénient","عيب"],["la qualité","الجودة"],["un rapport qualité-prix","القيمة مقابل السعر"]], [["Ce modèle est moins cher que l’autre.","هذا الطراز أقل سعراً من الآخر."],["Cette application est plus pratique.","هذا التطبيق أكثر عملية."],["Le train est aussi confortable que le bus.","القطار مريح بقدر الحافلة."],["À mon avis, la qualité est meilleure.","في رأيي، الجودة أفضل."]], [["Moins cher signifie…",["أقل سعراً","أكثر سرعة","أعلى جودة"],"أقل سعراً","Moins يخفّض درجة الصفة، وcher يعني غالياً."],["Aussi… que exprime…",["المساواة","التفضيل الأعلى","السبب"],"المساواة","تُستخدم aussi مع الصفة للمقارنة المتساوية."],["Un inconvénient est…",["عيب","ميزة","نتيجة"],"عيب","هو جانب سلبي في خيار ما."],["Rapport qualité-prix؟",["القيمة مقابل السعر","موعد التسليم","خدمة العملاء"],"القيمة مقابل السعر","يقارن الجودة بالتكلفة."]]),
L(22, "Exprimer son opinion et son accord", [["à mon avis","في رأيي"],["je pense que","أعتقد أن"],["je trouve que","أرى أن"],["je suis d’accord","أتفق"],["pas tout à fait","ليس تماماً"],["exactement","بالضبط"],["pourtant","مع ذلك"],["un point de vue","وجهة نظر"]], [["À mon avis, ce quartier est agréable.","في رأيي، هذا الحي لطيف."],["Je pense que nous devrions partir tôt.","أعتقد أننا ينبغي أن نغادر مبكراً."],["Je suis d’accord avec votre proposition.","أتفق مع اقتراحكم."],["Je ne suis pas tout à fait convaincu.","لست مقتنعاً تماماً."]], [["À mon avis introduit…",["رأياً شخصياً","أمراً","موعداً"],"رأياً شخصياً","تعبير يستخدم لتقديم وجهة النظر."],["Je suis d’accord؟",["أتفق","أرفض","أتردد"],"أتفق","صيغة مباشرة للتعبير عن الموافقة."],["Pas tout à fait تعني…",["ليس تماماً","بالتأكيد","مطلقاً"],"ليس تماماً","تعبير عن موافقة أو اقتناع جزئي."],["Pourtant relie…",["فكرتين متعارضتين","سبباً ونتيجة فقط","مكانين"],"فكرتين متعارضتين","تعني مع ذلك وتقدم مفارقة."]]),
L(23, "Raconter une expérience récente", [["une expérience","تجربة"],["un séjour","إقامة"],["se souvenir de","يتذكر"],["rencontrer","يقابل"],["découvrir","يكتشف"],["inoubliable","لا يُنسى"],["finalement","في النهاية"],["ensuite","بعد ذلك"]], [["Pendant mon séjour, j’ai découvert un village magnifique.","خلال إقامتي اكتشفت قرية رائعة."],["J’ai rencontré des personnes très accueillantes.","قابلت أشخاصاً مضيافين جداً."],["Ensuite, nous avons visité le vieux port.","بعد ذلك زرنا الميناء القديم."],["Finalement, cette expérience était inoubliable.","في النهاية كانت هذه التجربة لا تُنسى."]], [["Un séjour désigne…",["إقامة","مقابلة","اكتشافاً"],"إقامة","Séjour هو الوقت الذي تقضيه في مكان."],["Ensuite indique…",["ترتيباً لاحقاً","سبباً","مقارنة"],"ترتيباً لاحقاً","تستخدم لتنظيم أحداث القصة."],["Se souvenir de signifie…",["يتذكر","ينسى","يصل"],"يتذكر","فعل انعكاسي يتبعه de."],["Inoubliable veut dire…",["لا يُنسى","قصير","مكلف"],"لا يُنسى","صفة لشيء يبقى في الذاكرة."]]),
L(24, "Les pronoms y et en", [["y","هناك / إليه"],["en","منه / منها"],["penser à","يفكر في"],["aller à","يذهب إلى"],["avoir besoin de","يحتاج إلى"],["parler de","يتحدث عن"],["s’intéresser à","يهتم بـ"],["une destination","وجهة"]], [["Tu vas à Lyon ? Oui, j’y vais demain.","هل تذهب إلى ليون؟ نعم، أذهب إليها غداً."],["Tu as du pain ? Oui, j’en ai.","هل لديك خبز؟ نعم، لدي بعضه."],["Cette question est difficile, mais j’y réfléchis encore.","هذا السؤال صعب، لكنني ما زلت أفكر فيه."],["Nous avons besoin de billets et nous en achetons deux.","نحتاج إلى تذاكر ونشتري اثنتين منها."]], [["Y remplace souvent un complément introduit par…",["à أو مكان","de فقط","par"],"à أو مكان","Y يحل غالباً محل à + شيء أو مكان."],["En remplace souvent…",["de + nom أو كمية","à + personne","فاعل الجملة"],"de + nom أو كمية","En يعود على اسم مسبوق بـ de أو على كمية."],["Dans «Nous y restons deux heures», que remplace «y» ?",["أذهب إلى هناك","آخذ منه","أتحدث عنه"],"أذهب إلى هناك","Y يشير إلى مكان أو وجهة."],["J’en ai تعني…",["لدي بعضه","أذهب إليه","أفكر فيه"],"لدي بعضه","En يعوض الاسم أو الكمية المذكورة سابقاً."]]),
L(25, "Les obligations et les interdictions", [["être obligé de","مضطر إلى"],["il est interdit de","يُمنع"],["il est nécessaire de","من الضروري"],["avoir le droit de","يحق له"],["respecter","يحترم / يلتزم"],["une consigne","تعليمات"],["une autorisation","إذن"],["un règlement","لائحة / نظام"]], [["Je suis obligé de terminer ce rapport.","أنا مضطر إلى إنهاء هذا التقرير."],["Il est interdit de fumer ici.","يُمنع التدخين هنا."],["Vous avez le droit de demander une explication.","يحق لكم طلب توضيح."],["Il est nécessaire de respecter le règlement.","من الضروري الالتزام بالنظام."]], [["Il est interdit de exprime…",["منعاً","احتمالاً","تفضيلاً"],"منعاً","تستخدم لإعلان أن فعلاً غير مسموح."],["Avoir le droit de signifie…",["يحق له","يجب عليه","يُمنع عليه"],"يحق له","تدل على وجود إذن أو حق."],["Une consigne est…",["تعليمة","رحلة","فاتورة"],"تعليمة","توجيه ينبغي اتباعه."],["Obligé de est suivi de…",["مصدر الفعل","اسم مفعول دائماً","صفة مؤنثة"],"مصدر الفعل","بعد de يأتي مصدر الفعل."]]),
L(26, "Au restaurant : expliquer un problème", [["une commande","طلب الطعام"],["un plat","طبق"],["une allergie","حساسية"],["sans gluten","خالٍ من الغلوتين"],["trop salé","مالح أكثر من اللازم"],["froid","بارد"],["se tromper","يخطئ"],["remplacer","يستبدل"]], [["Je crois qu’il y a une erreur dans la commande.","أعتقد أن هناك خطأ في الطلب."],["Ce plat est trop salé pour moi.","هذا الطبق مالح أكثر من اللازم بالنسبة لي."],["Je suis allergique aux noix.","لدي حساسية من المكسرات."],["Pourriez-vous le remplacer, s’il vous plaît ?","هل يمكنكم استبداله من فضلكم؟"]], [["Une allergie est…",["حساسية","فاتورة","وصفة"],"حساسية","رد فعل تحسسي تجاه مادة معينة."],["Trop salé signifie…",["مالح أكثر من اللازم","بارد جداً","غير مطهو"],"مالح أكثر من اللازم","Trop indique un degré excessif."],["Remplacer veut dire…",["يستبدل","يطلب","يدفع"],"يستبدل","يضع شيئاً آخر مكان الشيء الأول."],["Pourriez-vous le remplacer est…",["طلب مهذب","أمر حاد","وصف للماضي"],"طلب مهذب","الشرطية تجعل الطلب أكثر لطفاً."]]),
L(27, "Les transports et les imprévus", [["une correspondance","رحلة ربط / تبديل"],["un quai","رصيف القطار"],["un retard","تأخير"],["une annulation","إلغاء"],["rater le train","يفوّت القطار"],["un billet aller-retour","تذكرة ذهاب وعودة"],["un remboursement","استرداد المبلغ"],["être en panne","متعطل"]], [["Notre train a trente minutes de retard.","قطارنا متأخر ثلاثين دقيقة."],["J’ai raté ma correspondance à Paris.","فاتتني رحلة الربط في باريس."],["Le bus est en panne depuis ce matin.","الحافلة متعطلة منذ هذا الصباح."],["Comment demander un remboursement ?","كيف أطلب استرداد المبلغ؟"]], [["Un quai est…",["رصيف القطار","مكتب التذاكر","مقعد الحافلة"],"رصيف القطار","المكان الذي يصعد منه المسافرون إلى القطار."],["Rater le train signifie…",["يفوّت القطار","يحجز القطار","يصل مبكراً"],"يفوّت القطار","Rater يعني عدم اللحاق بالموعد أو الوسيلة."],["Un remboursement est…",["استرداد المبلغ","غرامة","تذكرة جديدة"],"استرداد المبلغ","إعادة المال المدفوع."],["En panne décrit…",["عطلاً","ازدحاماً","طقساً سيئاً"],"عطلاً","يقال عن مركبة أو جهاز لا يعمل."]]),
L(28, "Écrire un courriel professionnel simple", [["l’objet","الموضوع"],["ci-joint","مرفقاً"],["veuillez trouver","يرجى الاطلاع على"],["je vous remercie","أشكركم"],["dans l’attente de","في انتظار"],["cordialement","مع التحية"],["une pièce jointe","ملف مرفق"],["confirmer la réception","يؤكد الاستلام"]], [["Veuillez trouver le document ci-joint.","يرجى الاطلاع على المستند المرفق."],["Je vous remercie pour votre réponse.","أشكركم على ردكم."],["Pourriez-vous confirmer la réception du dossier ?","هل يمكنكم تأكيد استلام الملف؟"],["Cordialement, Nadia Martin.","مع التحية، ناديا مارتان."]], [["L’objet d’un courriel est…",["عنوان الرسالة","المرفق","التوقيع"],"عنوان الرسالة","يوضح موضوع البريد الإلكتروني."],["Ci-joint indique…",["أن شيئاً مرفق","أن الرسالة مؤجلة","أن الملف محذوف"],"أن شيئاً مرفق","تستخدم للإشارة إلى مرفق."],["Cordialement se place…",["في ختام الرسالة","في عنوانها","قبل التحية الافتتاحية"],"في ختام الرسالة","صيغة ختامية مهذبة."],["Une pièce jointe est…",["ملف مرفق","رسالة صوتية","موعد اجتماع"],"ملف مرفق","ملف يرسل مع البريد."]]),
L(29, "La santé et les habitudes quotidiennes", [["se reposer","يستريح"],["se sentir mieux","يشعر بتحسن"],["avoir mal à","يشعر بألم في"],["une ordonnance","وصفة طبية"],["un médicament","دواء"],["boire suffisamment","يشرب كمية كافية"],["faire de l’exercice","يمارس الرياضة"],["prendre soin de","يعتني بـ"]], [["Je me sens mieux après une bonne nuit de sommeil.","أشعر بتحسن بعد ليلة نوم جيدة."],["J’ai mal à la gorge depuis hier.","أشعر بألم في الحلق منذ أمس."],["Le médecin m’a donné une ordonnance.","أعطاني الطبيب وصفة طبية."],["Il est important de boire suffisamment d’eau.","من المهم شرب كمية كافية من الماء."]], [["Avoir mal à la gorge signifie…",["ألم في الحلق","ألم في الظهر","دوار"],"ألم في الحلق","Gorge تعني الحلق."],["Une ordonnance est…",["وصفة طبية","موعد سفر","فاتورة"],"وصفة طبية","وثيقة يكتب فيها الطبيب العلاج."],["Se reposer veut dire…",["يستريح","يتحرك بسرعة","يعمل"],"يستريح","فعل انعكاسي يدل على أخذ قسط من الراحة."],["Prendre soin de signifie…",["يعتني بـ","يتجنب","يستبدل"],"يعتني بـ","تعبير يدل على الاهتمام بشخص أو شيء."]]),
L(30, "Réviser et planifier un projet", [["un objectif","هدف"],["une étape","مرحلة"],["un calendrier","جدول زمني"],["préparer","يحضّر"],["atteindre","يحقق / يبلغ"],["prévoir de","يخطط لـ"],["à l’avance","مسبقاً"],["faire le point","يراجع الوضع"]], [["Notre objectif est de terminer le projet en juin.","هدفنا إنهاء المشروع في يونيو."],["Nous devons préparer chaque étape à l’avance.","يجب أن نحضر كل مرحلة مسبقاً."],["J’ai prévu de rencontrer l’équipe lundi.","خططت لمقابلة الفريق يوم الاثنين."],["Faisons le point sur les tâches restantes.","لنراجع المهام المتبقية."]], [["Un objectif est…",["هدف","عائق","تأخير"],"هدف","النتيجة التي نريد الوصول إليها."],["Une étape est…",["مرحلة","فاتورة","رسالة"],"مرحلة","جزء من عمل أو مشروع."],["À l’avance signifie…",["مسبقاً","متأخراً","في اللحظة نفسها"],"مسبقاً","أي قبل الموعد أو الحدث."],["Faire le point signifie…",["مراجعة الوضع","إلغاء الخطة","بدء عطلة"],"مراجعة الوضع","تعبير يعني تقييم ما أُنجز وما بقي."]])

,
L(31, "Les projets et les intentions", [["avoir l’intention de","ينوي أن"],["compter faire","يعتزم أن يفعل"],["un projet à long terme","مشروع طويل الأمد"],["se fixer un objectif","يضع لنفسه هدفاً"],["réaliser","ينفذ / يحقق"],["une démarche","خطوة / إجراء"],["prochainement","قريباً"],["à moyen terme","على المدى المتوسط"]], [["J’ai l’intention de suivre une formation.","أنوي الالتحاق بدورة تدريبية."],["Nous comptons déménager prochainement.","نعتزم الانتقال قريباً."],["Elle s’est fixé un objectif réaliste.","وضعت لنفسها هدفاً واقعياً."],["À moyen terme, le projet créera des emplois.","على المدى المتوسط، سيوفر المشروع وظائف."]], [["Avoir l’intention de exprime…",["نية","ندماً","حظراً"],"نية","يقدم فعلاً يخطط الشخص للقيام به."],["Compter faire signifie…",["يعتزم أن يفعل","ينسى أن يفعل","يمنع الفعل"],"يعتزم أن يفعل","Compter متبوعاً بالمصدر يعبر عن خطة."],["À moyen terme indique…",["المدى المتوسط","الماضي البعيد","اللحظة الحالية"],"المدى المتوسط","تعبير عن أفق زمني بين القصير والطويل."],["Se fixer un objectif signifie…",["يضع هدفاً لنفسه","يلغي خطة","يغير عنواناً"],"يضع هدفاً لنفسه","تعبير انعكاسي عن تحديد غاية شخصية."]]),
L(32, "Les invitations et les réponses polies", [["inviter","يدعو"],["une invitation","دعوة"],["avec plaisir","بكل سرور"],["malheureusement","للأسف"],["être disponible","يكون متاحاً"],["décliner une invitation","يعتذر عن قبول دعوة"],["une occasion","مناسبة"],["une prochaine fois","في المرة القادمة"]], [["Nous serions ravis de vous accueillir samedi.","يسعدنا استقبالكم يوم السبت."],["Avec plaisir, je viendrai dîner.","بكل سرور، سأحضر لتناول العشاء."],["Malheureusement, je ne suis pas disponible.","للأسف، لست متاحاً."],["Merci pour l’invitation ; peut-être une prochaine fois.","شكراً على الدعوة؛ ربما في المرة القادمة."]], [["Décliner une invitation signifie…",["الاعتذار عن قبولها","تأكيد الحضور","إرسالها"],"الاعتذار عن قبولها","Décliner تعني الرفض بأسلوب مهذب."],["Avec plaisir exprime…",["قبولاً سعيداً","رفضاً غاضباً","شكاً"],"قبولاً سعيداً","تعبير إيجابي لقبول اقتراح أو دعوة."],["Malheureusement signifie…",["للأسف","لحسن الحظ","بالتأكيد"],"للأسف","تقدم خبراً غير مرغوب فيه."],["Une prochaine fois renvoie à…",["فرصة مستقبلية","الماضي","الآن"],"فرصة مستقبلية","تستخدم لاقتراح مناسبة أخرى لاحقاً."]]),
L(33, "Décrire un logement", [["un appartement","شقة"],["un loyer","إيجار"],["les charges","المصاريف الإضافية"],["meublé","مفروش"],["lumineux","مضيء"],["spacieux","واسع"],["à proximité de","بالقرب من"],["un propriétaire","مالك العقار"]], [["L’appartement est lumineux et spacieux.","الشقة مضيئة وواسعة."],["Le loyer comprend-il les charges ?","هل يشمل الإيجار المصاريف؟"],["Je cherche un logement à proximité du métro.","أبحث عن سكن بالقرب من المترو."],["Le propriétaire souhaite signer le contrat demain.","يرغب المالك في توقيع العقد غداً."]], [["Un loyer est…",["مبلغ الإيجار","ثمن الأثاث","فاتورة الكهرباء فقط"],"مبلغ الإيجار","هو المبلغ المدفوع مقابل السكن."],["Meublé décrit un logement…",["مفروشاً","فارغاً","بعيداً"],"مفروشاً","يعني أن السكن يحتوي على الأثاث الأساسي."],["À proximité de signifie…",["بالقرب من","بعيداً عن","داخل"],"بالقرب من","تحدد قرب مكان من آخر."],["Les charges peuvent inclure…",["مصاريف الخدمات","ثمن تذكرة","راتب المالك"],"مصاريف الخدمات","تشمل عادة مصاريف المبنى أو الخدمات."]]),
L(34, "Les démarches administratives", [["un formulaire","استمارة"],["un justificatif","مستند إثبات"],["une pièce d’identité","وثيقة هوية"],["un dossier complet","ملف مكتمل"],["remplir","يملأ"],["fournir","يقدم"],["un délai de traitement","مدة المعالجة"],["un guichet","شباك خدمة"]], [["Veuillez remplir ce formulaire en lettres majuscules.","يرجى ملء هذه الاستمارة بأحرف كبيرة."],["Il faut fournir une pièce d’identité.","يجب تقديم وثيقة هوية."],["Votre dossier est incomplet ; il manque un justificatif.","ملفك غير مكتمل؛ ينقصه مستند إثبات."],["Le délai de traitement est de cinq jours ouvrables.","مدة المعالجة خمسة أيام عمل."]], [["Un justificatif sert à…",["إثبات معلومة","حجز رحلة","دفع راتب"],"إثبات معلومة","وثيقة تدعم أو تثبت البيانات المقدمة."],["Remplir un formulaire signifie…",["ملء استمارة","توقيع عقد فقط","إرسال طرد"],"ملء استمارة","Remplir يعني إدخال المعلومات في الخانات."],["Un guichet est…",["شباك خدمة","قاعة انتظار","موقف سيارات"],"شباك خدمة","مكان تقديم الخدمة في مؤسسة."],["Ouvrables désigne…",["أيام العمل","أيام العطل","ساعات الليل"],"أيام العمل","Jours ouvrables هي الأيام التي تعمل فيها الإدارات عادة."]]),
L(35, "Les émotions et les réactions", [["être déçu","يشعر بخيبة أمل"],["être soulagé","يشعر بالارتياح"],["être enthousiaste","متحمس"],["s’inquiéter","يقلق"],["être surpris","متفاجئ"],["avoir confiance","يثق"],["une réaction","رد فعل"],["rassurer","يطمئن"]], [["J’étais déçu par le résultat, mais je vais réessayer.","شعرت بخيبة أمل من النتيجة، لكنني سأحاول مجدداً."],["Nous sommes soulagés que tout se soit bien passé.","نشعر بالارتياح لأن كل شيء سار جيداً."],["Ne t’inquiète pas, je vais te tenir au courant.","لا تقلق، سأبقيك على اطلاع."],["Cette nouvelle m’a surpris.","فاجأني هذا الخبر."]], [["Être soulagé signifie…",["يشعر بالارتياح","يشعر بالغضب","يشعر بالملل"],"يشعر بالارتياح","يدل على زوال القلق أو الضغط."],["S’inquiéter signifie…",["يقلق","يحتفل","يطمئن"],"يقلق","فعل انعكاسي للتعبير عن القلق."],["Rassurer quelqu’un signifie…",["يطمئنه","يخيفه","يتجاهله"],"يطمئنه","يجعله أقل قلقاً."],["Être déçu par un résultat exprime…",["خيبة أمل","فخراً","دهشة سعيدة"],"خيبة أمل","Déçu يصف عدم تحقق التوقعات."]]),
L(36, "Les habitudes et les changements", [["prendre l’habitude de","يعتاد على"],["avoir tendance à","يميل إلى"],["changer progressivement","يتغير تدريجياً"],["désormais","من الآن فصاعداً"],["auparavant","سابقاً"],["de temps en temps","من وقت لآخر"],["régulièrement","بانتظام"],["abandonner","يتخلى عن"]], [["J’ai pris l’habitude de lire avant de dormir.","اعتدت القراءة قبل النوم."],["Elle a tendance à arriver en avance.","تميل إلى الوصول مبكراً."],["Désormais, nous travaillons à distance le vendredi.","من الآن فصاعداً نعمل عن بعد يوم الجمعة."],["Auparavant, il prenait le bus tous les jours.","سابقاً كان يستقل الحافلة كل يوم."]], [["Désormais indique…",["من الآن فصاعداً","في الماضي","نادراً"],"من الآن فصاعداً","يشير إلى تغيير يبدأ من الحاضر."],["Auparavant signifie…",["سابقاً","لاحقاً","دائماً"],"سابقاً","يقدم عادة أو وضعاً في الماضي."],["Avoir tendance à exprime…",["ميلاً أو عادة","أمراً","حظراً"],"ميلاً أو عادة","تصف سلوكاً يتكرر غالباً."],["Régulièrement signifie…",["بانتظام","بالمصادفة","مرة واحدة"],"بانتظام","يدل على تكرار وفق نمط ثابت."]]),
L(37, "Les médias et l’information", [["une source fiable","مصدر موثوق"],["un reportage","تقرير صحفي"],["un titre","عنوان"],["un événement","حدث"],["vérifier une information","يتحقق من معلومة"],["les réseaux sociaux","وسائل التواصل الاجتماعي"],["une rumeur","إشاعة"],["diffuser","ينشر / يبث"]], [["Il vaut mieux vérifier l’information avant de la partager.","من الأفضل التحقق من المعلومة قبل مشاركتها."],["Ce reportage présente plusieurs points de vue.","يعرض هذا التقرير عدة وجهات نظر."],["Une rumeur circule rapidement sur les réseaux sociaux.","تنتشر إشاعة بسرعة على وسائل التواصل."],["La chaîne diffusera le débat ce soir.","ستبث القناة النقاش هذا المساء."]], [["Une source fiable est…",["مصدر موثوق","إشاعة مجهولة","عنوان مثير فقط"],"مصدر موثوق","مصدر يمكن الاعتماد عليه والتحقق منه."],["Une rumeur est…",["معلومة غير مؤكدة","تقرير رسمي","إعلان مدفوع"],"معلومة غير مؤكدة","خبر متداول دون تحقق كافٍ."],["Vérifier une information signifie…",["التحقق منها","حذفها","تغيير عنوانها"],"التحقق منها","مراجعة صحتها قبل اعتمادها."],["Diffuser un reportage signifie…",["بثه أو نشره","إخفاءه","ترجمته فقط"],"بثه أو نشره","Diffuser تستخدم للنشر أو البث."]]),
L(38, "L’environnement et les gestes quotidiens", [["trier les déchets","يفرز النفايات"],["économiser l’énergie","يوفر الطاقة"],["réduire le plastique","يقلل البلاستيك"],["les transports en commun","النقل العام"],["réutilisable","قابل لإعادة الاستخدام"],["une ressource naturelle","مورد طبيعي"],["le gaspillage","الهدر"],["protéger l’environnement","يحمي البيئة"]], [["Nous trions les déchets à la maison.","نفرز النفايات في المنزل."],["Une bouteille réutilisable réduit les déchets.","تقلل الزجاجة القابلة لإعادة الاستخدام النفايات."],["Prendre le bus permet d’économiser de l’énergie.","يسمح استخدام الحافلة بتوفير الطاقة."],["Il faut éviter le gaspillage de l’eau.","يجب تجنب هدر المياه."]], [["Réutilisable signifie…",["قابل لإعادة الاستخدام","غير قابل للإصلاح","مخصص للاستعمال مرة واحدة"],"قابل لإعادة الاستخدام","يمكن استخدامه أكثر من مرة."],["Trier les déchets consiste à…",["فرزها","حرقها","تركها في الشارع"],"فرزها","فصل أنواع النفايات لتسهيل معالجتها."],["Le gaspillage est…",["الهدر","التوفير","إعادة الاستخدام"],"الهدر","استهلاك الموارد دون حاجة."],["Les transports en commun sont…",["النقل العام","السيارات الخاصة","الدراجات فقط"],"النقل العام","وسائل نقل متاحة للجمهور."]]),
L(39, "Les services et les réclamations", [["une réclamation","شكوى"],["un service client","خدمة العملاء"],["un remboursement","استرداد المبلغ"],["un échange","استبدال"],["un défaut","عيب"],["une preuve d’achat","إثبات شراء"],["traiter une demande","يعالج طلباً"],["dans les meilleurs délais","في أقرب وقت ممكن"]], [["Je souhaite déposer une réclamation concernant ma commande.","أرغب في تقديم شكوى بخصوص طلبي."],["Voici ma preuve d’achat et une photo du défaut.","إليك إثبات الشراء وصورة العيب."],["Le service client va traiter votre demande.","ستعالج خدمة العملاء طلبك."],["Nous vous répondrons dans les meilleurs délais.","سنرد عليكم في أقرب وقت ممكن."]], [["Déposer une réclamation signifie…",["تقديم شكوى","سحب أموال","تأكيد حجز"],"تقديم شكوى","تعبير رسمي عن الاعتراض على خدمة أو منتج."],["Une preuve d’achat peut être…",["فاتورة","إعلان","بطاقة دعوة"],"فاتورة","وثيقة تثبت عملية الشراء."],["Un échange est…",["استبدال","تأخير","إلغاء تلقائي"],"استبدال","تغيير المنتج بمنتج آخر."],["Dans les meilleurs délais signifie…",["في أقرب وقت ممكن","بعد سنة","دون موعد"],"في أقرب وقت ممكن","تعبير مهذب عن سرعة المعالجة."]]),
L(40, "Organiser une sortie et faire une réservation", [["réserver une table","يحجز طاولة"],["un nombre de personnes","عدد الأشخاص"],["une préférence","تفضيل"],["à l’intérieur","في الداخل"],["en terrasse","في الشرفة الخارجية"],["confirmer la réservation","يؤكد الحجز"],["modifier l’horaire","يغير الموعد"],["une disponibilité","توفر / شاغر"]], [["Je voudrais réserver une table pour quatre personnes.","أود حجز طاولة لأربعة أشخاص."],["Auriez-vous une place en terrasse ?","هل لديكم مكان في الشرفة الخارجية؟"],["Je vous appelle pour confirmer la réservation.","أتصل بكم لتأكيد الحجز."],["Serait-il possible de modifier l’horaire ?","هل يمكن تغيير الموعد؟"]], [["Réserver une table signifie…",["حجز طاولة","طلب فاتورة","إلغاء وجبة"],"حجز طاولة","تحديد مكان في المطعم مسبقاً."],["En terrasse désigne…",["في الشرفة الخارجية","في المطبخ","عند المدخل"],"في الشرفة الخارجية","Terrasse مساحة جلوس خارجية."],["Confirmer une réservation signifie…",["تأكيد الحجز","تغيير السعر","إلغاء الطلب"],"تأكيد الحجز","تأكيد أن الحجز ما زال قائماً."],["Une disponibilité est…",["مكان أو وقت متاح","شكوى","تأخير"],"مكان أو وقت متاح","تدل على وجود شاغر."]])

,
L(41, "Parler de films et de spectacles", [["un long métrage","فيلم طويل"],["une séance","عرض سينمائي"],["un acteur","ممثل"],["une intrigue","حبكة"],["un documentaire","فيلم وثائقي"],["être captivant","يكون مشوقاً"],["un sous-titre","ترجمة مكتوبة"],["recommander","يوصي"]], [["Nous avons vu un documentaire passionnant.","شاهدنا فيلماً وثائقياً ممتعاً."],["L’intrigue est simple, mais très captivante.","الحبكة بسيطة لكنها مشوقة جداً."],["Je te recommande ce film français.","أنصحك بهذا الفيلم الفرنسي."],["La séance commence à vingt heures.","يبدأ العرض في الثامنة مساءً."]], [["Une intrigue est…",["حبكة القصة","مكان العرض","اسم الممثل"],"حبكة القصة","تصف تسلسل أحداث الفيلم أو الرواية."],["Un documentaire présente…",["موضوعاً واقعياً","قصة خيالية فقط","إعلاناً تجارياً"],"موضوعاً واقعياً","يعرض معلومات أو أحداثاً واقعية."],["Captivant signifie…",["مشوق","ممل","قصير"],"مشوق","يصف شيئاً يجذب الانتباه."],["Recommander signifie…",["يوصي","ينتقد دائماً","يحجز"],"يوصي","يقترح شيئاً يراه مناسباً."]]),
L(42, "Faire des achats et demander conseil", [["un magasin spécialisé","متجر متخصص"],["un vendeur","بائع"],["essayer un vêtement","يجرب قطعة ملابس"],["la taille","المقاس"],["la pointure","مقاس الحذاء"],["un échange","استبدال"],["un article en promotion","سلعة مخفضة"],["être à sa taille","يكون بمقاسه"]], [["Puis-je essayer cette veste ?","هل يمكنني تجربة هذه السترة؟"],["Avez-vous cette chemise en taille moyenne ?","هل لديكم هذا القميص بمقاس متوسط؟"],["Ces chaussures ne sont pas à ma pointure.","هذه الأحذية ليست بمقاسي."],["Le vendeur m’a conseillé un autre modèle.","نصحني البائع بطراز آخر."]], [["La pointure concerne…",["مقاس الحذاء","مقاس القميص","لون القماش"],"مقاس الحذاء","Pointure تستخدم لمقاس الأحذية."],["Essayer un vêtement signifie…",["تجربته وارتداءه","غسله","إعادته للبائع"],"تجربته وارتداءه","يستخدم الفعل لمعرفة إن كان مناسباً."],["Un article en promotion est…",["سلعة مخفضة","سلعة تالفة","سلعة محجوزة"],"سلعة مخفضة","Promotion تعني عرضاً بسعر أقل."],["Un vendeur est…",["بائع","زبون","مصمم"],"بائع","الشخص الذي يبيع المنتجات."]]),
L(43, "Téléphoner et laisser un message", [["un appel manqué","مكالمة فائتة"],["laisser un message","يترك رسالة"],["rappeler","يعاود الاتصال"],["être en ligne","يكون على الخط"],["un répondeur","جهاز الرد الآلي"],["joindre quelqu’un","يتمكن من الاتصال بشخص"],["un numéro occupé","رقم مشغول"],["transmettre","ينقل / يوصل"]], [["Je vous rappelle dès que possible.","سأعاود الاتصال بكم في أقرب وقت."],["Pourriez-vous lui transmettre mon message ?","هل يمكنكم إيصال رسالتي إليه؟"],["J’ai essayé de vous joindre ce matin.","حاولت الاتصال بكم هذا الصباح."],["Veuillez laisser votre nom après le signal sonore.","يرجى ترك اسمكم بعد الإشارة الصوتية."]], [["Rappeler signifie…",["يعاود الاتصال","يرسل بريداً","ينهي المكالمة"],"يعاود الاتصال","Rappeler يعني الاتصال مرة أخرى."],["Joindre quelqu’un signifie…",["الاتصال به","مقابلته صدفة","مراسلته بالبريد فقط"],"الاتصال به","يستخدم للوصول إلى شخص هاتفياً."],["Un appel manqué est…",["مكالمة فائتة","مكالمة جماعية","مكالمة دولية"],"مكالمة فائتة","مكالمة لم يتم الرد عليها."],["Un répondeur sert à…",["استقبال الرسائل الصوتية","تسجيل الصور","إرسال الطرود"],"استقبال الرسائل الصوتية","يسجل رسالة المتصل عند عدم الرد."]]),
L(44, "Les opérations bancaires courantes", [["un compte bancaire","حساب مصرفي"],["un virement","تحويل مصرفي"],["retirer de l’argent","يسحب مالاً"],["déposer de l’argent","يودع مالاً"],["un relevé de compte","كشف حساب"],["un distributeur automatique","صراف آلي"],["un frais bancaire","رسوم مصرفية"],["un plafond","حد أقصى"]], [["Je voudrais effectuer un virement sur ce compte.","أود إجراء تحويل إلى هذا الحساب."],["Où se trouve le distributeur le plus proche ?","أين يوجد أقرب صراف آلي؟"],["Les frais bancaires sont-ils inclus ?","هل الرسوم المصرفية مشمولة؟"],["J’ai consulté mon relevé de compte en ligne.","راجعت كشف حسابي عبر الإنترنت."]], [["Un virement est…",["تحويل مصرفي","سحب نقدي","كشف حساب"],"تحويل مصرفي","نقل مبلغ من حساب إلى آخر."],["Retirer de l’argent signifie…",["سحب المال","إيداع المال","عد المال"],"سحب المال","Retirer تعني إخراج المال من الحساب."],["Un relevé de compte présente…",["حركات الحساب","قائمة التسوق","جدول الرحلات"],"حركات الحساب","وثيقة تلخص العمليات المالية."],["Un plafond bancaire est…",["حد أقصى","رسوم شهرية","رقم سري"],"حد أقصى","يحدد أعلى مبلغ مسموح به في عملية ما."]]),
L(45, "Le travail à distance", [["le télétravail","العمل عن بعد"],["une visioconférence","اجتماع مرئي"],["un casque audio","سماعة رأس"],["une connexion stable","اتصال مستقر"],["partager son écran","يشارك شاشته"],["un espace de travail","مساحة عمل"],["une interruption","مقاطعة"],["respecter les horaires","يلتزم بساعات العمل"]], [["Je travaille à distance trois jours par semaine.","أعمل عن بعد ثلاثة أيام في الأسبوع."],["La connexion est trop faible pour la visioconférence.","الاتصال ضعيف جداً للاجتماع المرئي."],["Peux-tu partager ton écran ?","هل يمكنك مشاركة شاشتك؟"],["Il est important de respecter les horaires convenus.","من المهم الالتزام بساعات العمل المتفق عليها."]], [["Le télétravail désigne…",["العمل عن بعد","العمل الليلي","العمل التطوعي"],"العمل عن بعد","إنجاز العمل خارج مقر المؤسسة باستخدام التقنية."],["Partager son écran signifie…",["عرض الشاشة للآخرين","إغلاق الحاسوب","إرسال كلمة مرور"],"عرض الشاشة للآخرين","خاصية تستخدم أثناء الاجتماعات الرقمية."],["Une connexion stable est…",["اتصال مستقر","اتصال منقطع","اتصال مجهول"],"اتصال مستقر","اتصال يعمل بصورة موثوقة."],["Une visioconférence est…",["اجتماع مرئي","رسالة ورقية","مكالمة صوتية فقط"],"اجتماع مرئي","تواصل بالصوت والصورة عبر الإنترنت."]]),
L(46, "Suivre une recette simple", [["une recette","وصفة"],["les ingrédients","المكونات"],["une cuillère à soupe","ملعقة كبيرة"],["faire bouillir","يغلي"],["mélanger","يخلط"],["à feu doux","على نار هادئة"],["une pincée de sel","رشة ملح"],["laisser refroidir","يتركه يبرد"]], [["Mélangez les ingrédients dans un grand bol.","اخلطوا المكونات في وعاء كبير."],["Faites bouillir l’eau pendant cinq minutes.","اغلوا الماء لمدة خمس دقائق."],["Ajoutez une pincée de sel.","أضيفوا رشة ملح."],["Laissez refroidir avant de servir.","اتركوه يبرد قبل التقديم."]], [["Les ingrédients sont…",["مكونات الوصفة","أدوات المطبخ","أطباق التقديم"],"مكونات الوصفة","هي المواد المستخدمة لتحضير الطعام."],["À feu doux signifie…",["على نار هادئة","على نار قوية","دون حرارة"],"على نار هادئة","تعبير يحدد درجة حرارة الطهي المنخفضة."],["Faire bouillir signifie…",["يغلي","يقطع","يخلط"],"يغلي","يسخن السائل حتى الغليان."],["Une pincée est…",["كمية صغيرة بين الأصابع","ملعقة كبيرة","كوب كامل"],"كمية صغيرة بين الأصابع","تستخدم غالباً لوصف كمية قليلة من الملح أو التوابل."]]),
L(47, "Préparer un voyage", [["un itinéraire","مسار الرحلة"],["un hébergement","مكان الإقامة"],["une escale","محطة توقف"],["un bagage à main","حقيبة يد"],["une assurance voyage","تأمين سفر"],["un document de voyage","وثيقة سفر"],["une réservation confirmée","حجز مؤكد"],["prévoir un budget","يحدد ميزانية"]], [["Nous avons préparé l’itinéraire avant le départ.","جهزنا مسار الرحلة قبل المغادرة."],["Notre vol comprend une escale à Rome.","رحلتنا تتضمن توقفاً في روما."],["N’oubliez pas votre bagage à main.","لا تنسوا حقيبة اليد."],["Il faut prévoir un budget pour les imprévus.","يجب تخصيص ميزانية للأمور الطارئة."]], [["Une escale est…",["توقف أثناء الرحلة","مكان الإقامة","وثيقة سفر"],"توقف أثناء الرحلة","تكون عادة بين رحلتين جويتين."],["Un hébergement désigne…",["مكان الإقامة","وسيلة النقل","برنامج الزيارة"],"مكان الإقامة","يشير إلى الفندق أو مكان المبيت."],["Un bagage à main est…",["حقيبة يصطحبها المسافر معه","حقيبة شحن كبيرة","حقيبة أدوات"],"حقيبة يصطحبها المسافر معه","تظل مع المسافر داخل وسيلة النقل."],["Prévoir un budget signifie…",["تحديد ميزانية","إلغاء التكاليف","تأجيل الرحلة"],"تحديد ميزانية","تقدير الأموال اللازمة مسبقاً."]]),
L(48, "Les études et les formations", [["une formation","دورة تدريبية"],["un diplôme","شهادة"],["s’inscrire à","يسجل في"],["un établissement","مؤسسة تعليمية"],["un cours en ligne","دورة عبر الإنترنت"],["un examen final","امتحان نهائي"],["acquérir une compétence","يكتسب مهارة"],["un emploi du temps","جدول دراسي"]], [["Je souhaite m’inscrire à une formation en informatique.","أرغب في التسجيل بدورة في الحاسوب."],["Ce diplôme est reconnu par plusieurs établissements.","هذه الشهادة معترف بها لدى عدة مؤسسات."],["Les cours en ligne offrent plus de flexibilité.","توفر الدورات عبر الإنترنت مرونة أكبر."],["Elle a acquis de nouvelles compétences professionnelles.","اكتسبت مهارات مهنية جديدة."]], [["S’inscrire à une formation signifie…",["التسجيل في دورة","اجتياز امتحان","تدريس دورة"],"التسجيل في دورة","الفعل الانعكاسي يعني طلب الالتحاق."],["Un diplôme est…",["شهادة","جدول","واجب منزلي"],"شهادة","وثيقة تثبت إكمال دراسة أو تأهيلاً."],["Acquérir une compétence signifie…",["اكتساب مهارة","فقدان خبرة","تغيير موعد"],"اكتساب مهارة","Acquérir تعني الحصول على معرفة أو قدرة."],["Un emploi du temps est…",["جدول","شهادة","مكتبة"],"جدول","ينظم أوقات الدروس والأنشطة."]]),
L(49, "Les règles de sécurité", [["une consigne de sécurité","تعليمات السلامة"],["un équipement de protection","معدات وقاية"],["un extincteur","طفاية حريق"],["une sortie de secours","مخرج طوارئ"],["un panneau","لافتة"],["porter un casque","يرتدي خوذة"],["évacuer les lieux","يخلي المكان"],["signaler un danger","يبلغ عن خطر"]], [["Veuillez respecter les consignes de sécurité.","يرجى الالتزام بتعليمات السلامة."],["La sortie de secours se trouve à gauche.","يقع مخرج الطوارئ على اليسار."],["Il faut signaler immédiatement tout danger.","يجب الإبلاغ فوراً عن أي خطر."],["En cas d’incendie, évacuez les lieux calmement.","في حالة الحريق، أخلوا المكان بهدوء."]], [["Une sortie de secours sert à…",["الخروج في الطوارئ","دخول الموظفين","تخزين المعدات"],"الخروج في الطوارئ","تستخدم للإخلاء عند وقوع خطر."],["Un extincteur permet de…",["إطفاء حريق","قياس الحرارة","إغلاق باب"],"إطفاء حريق","جهاز مخصص لمكافحة الحرائق."],["Signaler un danger signifie…",["الإبلاغ عن خطر","تجاهل الخطر","إخفاء لافتة"],"الإبلاغ عن خطر","إخطار المسؤولين بوجود وضع خطير."],["Un équipement de protection est…",["معدات وقاية","أداة ترفيه","مستند إداري"],"معدات وقاية","معدات تقلل التعرض للمخاطر."]]),
L(50, "Faire le bilan de son apprentissage", [["faire le bilan","يقيّم الحصيلة"],["un progrès","تقدم"],["un point faible","نقطة ضعف"],["un point fort","نقطة قوة"],["réviser régulièrement","يراجع بانتظام"],["améliorer sa prononciation","يحسن نطقه"],["fixer une priorité","يحدد أولوية"],["mesurer ses progrès","يقيس تقدمه"]], [["Je fais le bilan de mes progrès chaque mois.","أقيّم تقدمي كل شهر."],["Mon point faible reste la compréhension orale.","ما زال الاستماع نقطة ضعفي."],["Je dois réviser régulièrement le vocabulaire.","يجب أن أراجع المفردات بانتظام."],["Mesurer ses progrès aide à rester motivé.","يساعد قياس التقدم على الحفاظ على الحافز."]], [["Faire le bilan signifie…",["تقييم الحصيلة","بدء امتحان","تغيير اللغة"],"تقييم الحصيلة","تعبير عن مراجعة النتائج وما تحقق."],["Un point faible est…",["نقطة ضعف","إنجاز كبير","هدف نهائي"],"نقطة ضعف","جانب يحتاج إلى تحسين."],["Réviser régulièrement signifie…",["المراجعة بانتظام","الدراسة مرة واحدة","تجنب التمارين"],"المراجعة بانتظام","التكرار المستمر يساعد على تثبيت التعلم."],["Mesurer ses progrès permet de…",["متابعة التحسن","نسيان الأخطاء","إلغاء الخطة"],"متابعة التحسن","قياس النتائج يوضح مقدار التطور."]]),

L(51, "Prendre rendez-vous et décrire un problème de santé", [
['prendre rendez-vous','يحجز موعداً'],['un médecin généraliste','طبيب عام'],['une consultation','استشارة طبية'],['avoir mal à','يشعر بألم في'],['un symptôme','عَرَض'],['une ordonnance','وصفة طبية'],['se reposer','يستريح'],['depuis trois jours','منذ ثلاثة أيام']
], [
['Je voudrais prendre rendez-vous avec un médecin.','أود حجز موعد مع طبيب.'],['J’ai mal à la gorge depuis trois jours.','أعاني من ألم في الحلق منذ ثلاثة أيام.'],['La consultation est prévue pour demain matin.','الاستشارة مقررة صباح الغد.'],['Le médecin m’a conseillé de me reposer.','نصحني الطبيب بالراحة.']
], [
['Prendre rendez-vous signifie…',['حجز موعد','إلغاء زيارة','شراء دواء'],'حجز موعد','يستخدم التعبير لتحديد وقت للقاء أو الاستشارة.'],
['«J’ai mal à la gorge» exprime…',['ألماً في الحلق','ألماً في الظهر','حمّى'],'ألماً في الحلق','Avoir mal à يحدد موضع الألم.'],
['Une consultation est…',['استشارة','وصفة','راحة'],'استشارة','هي مقابلة مع مختص للحصول على رأي أو فحص.'],
['«Depuis trois jours» indique…',['مدة بدأت في الماضي وما زالت مستمرة','موعداً في المستقبل','حدثاً لمرة واحدة'],'مدة بدأت في الماضي وما زالت مستمرة','Depuis يربط بداية الحالة بالحاضر.']
]),
L(52, "Utiliser les transports en commun", [
['un arrêt de bus','موقف حافلات'],['une ligne de métro','خط مترو'],['un billet aller-retour','تذكرة ذهاب وإياب'],['valider un billet','يُفعّل التذكرة'],['un retard','تأخير'],['une correspondance','تبديل وسيلة النقل'],['descendre à','ينزل في'],['un abonnement','اشتراك']
], [
['Où se trouve l’arrêt de bus le plus proche ?','أين يقع أقرب موقف للحافلات؟'],['Je dois changer à la station centrale.','يجب أن أبدّل في المحطة المركزية.'],['N’oubliez pas de valider votre billet.','لا تنسوا تفعيل تذكرتكم.'],['Le train a dix minutes de retard.','القطار متأخر عشر دقائق.']
], [
['Une correspondance est…',['تبديل وسيلة النقل','تذكرة سنوية','موقف سيارات'],'تبديل وسيلة النقل','Correspondance تعني الانتقال من خط أو وسيلة إلى أخرى.'],
['Valider un billet signifie…',['تفعيله','تمزيقه','حجزه للأسبوع القادم'],'تفعيله','يجب أحياناً تمرير التذكرة قبل استعمال وسيلة النقل.'],
['Un abonnement permet généralement…',['استخدام خدمة خلال مدة محددة','السفر مرة واحدة فقط','إلغاء الرحلات'],'استخدام خدمة خلال مدة محددة','Abonnement اشتراك صالح وفق شروط ومدة معينة.'],
['«Descendre à la prochaine station» signifie…',['النزول في المحطة القادمة','الصعود إلى القطار','تغيير الاتجاه'],'النزول في المحطة القادمة','Descendre تعني النزول من وسيلة النقل.']
]),
L(53, "Décrire la météo et choisir ses vêtements", [
['un bulletin météo','نشرة الطقس'],['une averse','زخة مطر'],['un orage','عاصفة رعدية'],['un ciel couvert','سماء ملبدة بالغيوم'],['une température douce','درجة حرارة معتدلة'],['un imperméable','معطف واقٍ من المطر'],['une écharpe','وشاح'],['être trempé','يبتل تماماً']
], [
['Le bulletin météo annonce de fortes pluies.','تعلن نشرة الطقس أمطاراً غزيرة.'],['Prends un imperméable, le ciel est couvert.','خذ معطفاً واقياً من المطر، فالسماء ملبدة بالغيوم.'],['Nous avons été surpris par une averse.','فاجأتنا زخة مطر.'],['Il fait doux, tu n’as pas besoin d’un manteau épais.','الجو معتدل، لا تحتاج إلى معطف سميك.']
], [
['Une averse est…',['زخة مطر','رياح جافة','ثلج كثيف'],'زخة مطر','Averse désigne une pluie soudaine et souvent courte.'],
['Un ciel couvert signifie…',['سماء ملبدة بالغيوم','سماء صافية','سماء مليئة بالنجوم'],'سماء ملبدة بالغيوم','Couvert décrit un ciel caché par les nuages.'],
['Un imperméable sert à…',['الحماية من المطر','الحماية من البرد فقط','حمل الطعام'],'الحماية من المطر','Un imperméable protège des pluies.'],
['«Il fait doux» indique…',['طقساً معتدلاً','حرارة شديدة','برداً قارساً'],'طقساً معتدلاً','Doux décrit une température agréable et modérée.']
]),
L(54, "Inviter quelqu’un et répondre poliment", [
['inviter quelqu’un','يدعو شخصاً'],['une invitation','دعوة'],['être disponible','يكون متاحاً'],['accepter avec plaisir','يقبل بسرور'],['décliner une invitation','يعتذر عن دعوة'],['proposer une autre date','يقترح موعداً آخر'],['ça te dit de…','ما رأيك أن…'],['une occasion','مناسبة']
], [
['Ça te dit de dîner avec nous samedi ?','ما رأيك أن تتناول العشاء معنا يوم السبت؟'],['Merci pour l’invitation, j’accepte avec plaisir.','شكراً على الدعوة، أقبل بسرور.'],['Je suis désolé, je ne suis pas disponible ce soir.','آسف، لست متاحاً هذا المساء.'],['Pourrions-nous proposer une autre date ?','هل يمكننا اقتراح موعد آخر؟']
], [
['«Ça te dit de…» sert à…',['اقتراح نشاط بطريقة ودية','رفض طلب رسمي','demander un prix'],'اقتراح نشاط بطريقة ودية','هذا التعبير شائع لاقتراح نشاط على شخص.'],
['Que fait-on lorsqu’on décline une invitation ?',['الاعتذار عن قبول دعوة','إرسال دعوة','تأكيد الحضور'],'الاعتذار عن قبول دعوة','Décliner تعني رفضاً مهذباً في هذا السياق.'],
['Quelle formule marque une acceptation enthousiaste ?',['قبولاً سعيداً','غضباً','تردداً'],'قبولاً سعيداً','تستخدم العبارة للتعبير عن الموافقة بسرور.'],
['«Je ne suis pas disponible» signifie…',['لست متاحاً','أنا في الطريق','أنا متأكد'],'لست متاحاً','Disponible تعني متاحاً أو قادراً على الحضور.']
]),
L(55, "Parler de ses tâches au travail", [
['une tâche','مهمة'],['une réunion d’équipe','اجتماع فريق'],['un délai','مهلة زمنية'],['terminer à temps','ينهي في الوقت المحدد'],['demander de l’aide','يطلب المساعدة'],['un responsable','مسؤول'],['un collègue','زميل'],['être chargé de','يكون مكلفاً بـ']
], [
['Je suis chargé de préparer le rapport.','أنا مكلف بإعداد التقرير.'],['Nous devons terminer cette tâche avant vendredi.','يجب أن ننهي هذه المهمة قبل الجمعة.'],['J’ai demandé de l’aide à mon collègue.','طلبت المساعدة من زميلي.'],['La réunion d’équipe commence à neuf heures.','يبدأ اجتماع الفريق في التاسعة.']
], [
['Un délai est…',['مهلة زمنية','مكتب','راتب'],'مهلة زمنية','Délai يحدد الوقت المتاح لإنجاز عمل.'],
['Être chargé de signifie…',['يكون مكلفاً بـ','يكون غائباً عن','يكون رافضاً لـ'],'يكون مكلفاً بـ','التعبير يحدد مسؤولية أو مهمة شخص.'],
['Terminer à temps signifie…',['الإنهاء في الوقت المحدد','الإنهاء بعد الموعد','عدم الإنهاء'],'الإنهاء في الوقت المحدد','À temps يعني قبل انتهاء المهلة أو عندها.'],
['Un collègue est…',['زميل عمل','عميل','مدير مدرسة'],'زميل عمل','Collègue désigne une personne avec qui on travaille.']
]),
L(56, "Utiliser les services numériques", [
['créer un compte','ينشئ حساباً'],['un mot de passe','كلمة مرور'],['se connecter','يسجل الدخول'],['télécharger un fichier','ينزّل ملفاً'],['mettre à jour','يحدّث'],['un code de vérification','رمز تحقق'],['une pièce jointe','مرفق'],['protéger ses données','يحمي بياناته']
], [
['Je n’arrive pas à me connecter à mon compte.','لا أستطيع تسجيل الدخول إلى حسابي.'],['Vous devez créer un mot de passe sécurisé.','يجب إنشاء كلمة مرور آمنة.'],['J’ai téléchargé le fichier en pièce jointe.','نزّلت الملف المرفق.'],['Pensez à mettre à jour votre application.','تذكروا تحديث تطبيقكم.']
], [
['Se connecter signifie…',['تسجيل الدخول','حذف الحساب','إيقاف الجهاز'],'تسجيل الدخول','Se connecter تعني الوصول إلى حساب أو خدمة.'],
['Dans un courriel, comment appelle-t-on un document ajouté ?',['ملف مرفق','كلمة مرور','صفحة رئيسية'],'ملف مرفق','Pièce jointe ملف يرسل مع رسالة إلكترونية.'],
['Mettre à jour signifie…',['التحديث','إعادة البيع','إغلاق الحساب'],'التحديث','L’expression indique l’installation d’une version récente.'],
['Un code de vérification sert à…',['التحقق من الهوية أو العملية','تغيير اللغة','زيادة سرعة الإنترنت'],'التحقق من الهوية أو العملية','يستخدم الرمز للتأكد من صحة تسجيل الدخول أو الإجراء.']
]),
L(57, "Demander et expliquer un itinéraire en ville", [
['un carrefour','تقاطع طرق'],['un feu rouge','إشارة مرور حمراء'],['un passage piéton','ممر مشاة'],['tourner à gauche','ينعطف يساراً'],['continuer tout droit','يواصل مباشرة'],['traverser la rue','يعبر الشارع'],['au coin de','عند زاوية'],['en face de','مقابل']
], [
['Au carrefour, tournez à gauche.','عند التقاطع، انعطفوا يساراً.'],['Continuez tout droit jusqu’au feu rouge.','واصلوا مباشرة حتى إشارة المرور.'],['La pharmacie se trouve en face de la banque.','تقع الصيدلية مقابل البنك.'],['Traversez au passage piéton, s’il vous plaît.','اعبروا من ممر المشاة من فضلكم.']
], [
['Un carrefour est…',['تقاطع طرق','محطة قطار','موقف حافلات'],'تقاطع طرق','Carrefour désigne un lieu où plusieurs voies se croisent.'],
['«En face de» signifie…',['مقابل','بجانب','بعيداً عن'],'مقابل','L’expression indique une position opposée.'],
['«Continuer tout droit» signifie…',['مواصلة السير مباشرة','الانعطاف يميناً','العودة en arrière'],'مواصلة السير مباشرة','Tout droit indique une direction sans tourner.'],
['Un passage piéton est destiné…',['لعبور المشاة','لوقوف الحافلات','لركن الدراجات'],'لعبور المشاة','Il permet aux piétons de traverser la chaussée.']
]),
L(58, "Participer à une activité bénévole", [
['le bénévolat','العمل التطوعي'],['une association','جمعية'],['un bénévole','متطوع'],['aider les personnes âgées','يساعد كبار السن'],['collecter des vêtements','يجمع الملابس'],['organiser une collecte','ينظم حملة جمع'],['donner de son temps','يخصص من وقته'],['une action solidaire','مبادرة تضامنية']
], [
['Je fais du bénévolat dans une association locale.','أعمل متطوعاً في جمعية محلية.'],['Les bénévoles aident les personnes âgées.','يساعد المتطوعون كبار السن.'],['Nous organisons une collecte de vêtements.','ننظم حملة لجمع الملابس.'],['Cette action solidaire réunit plusieurs habitants.','تجمع هذه المبادرة التضامنية عدداً من السكان.']
], [
['Le bénévolat est…',['عمل تطوعي','عمل بأجر فقط','عطلة رسمية'],'عمل تطوعي','Le bénévolat est une activité réalisée sans rémunération.'],
['Un bénévole est…',['متطوع','زبون','موظف استقبال بالضرورة'],'متطوع','Une personne qui donne de son temps librement.'],
['Une collecte consiste à…',['جمع تبرعات أو أشياء','بيع تذاكر','توزيع امتحانات'],'جمع تبرعات أو أشياء','Collecter signifie réunir des objets ou des contributions.'],
['Une association est…',['جمعية أو منظمة','محطة نقل','متجر إلكتروني'],'جمعية أو منظمة','Une association réunit des personnes autour d’un objectif commun.']
]),
L(59, "Présenter un souvenir marquant — عرض ذكرى مؤثرة", [
['une expérience','تجربة'],['la première fois','المرة الأولى'],['être impressionné par','ينبهر بـ'],['se sentir à l’aise','يشعر بالارتياح'],['faire connaissance avec','يتعرف على'],['un souvenir','ذكرى'],['avoir l’occasion de','تتاح له فرصة'],['apprendre quelque chose','يتعلم شيئاً']
], [
['C’était la première fois que je prenais le train seul.','كانت تلك المرة الأولى التي أستقل فيها القطار وحدي.'],['J’ai fait connaissance avec des personnes très gentilles.','تعرفت على أشخاص لطفاء جداً.'],['Je me suis senti à l’aise dès le début.','شعرت بالارتياح منذ البداية.'],['Cette expérience m’a beaucoup impressionné.','تركت هذه التجربة أثراً كبيراً في نفسي.']
], [
['Faire connaissance avec quelqu’un signifie…',['التعرف على شخص','نسيان شخص','الاتصال بشخص معروف'],'التعرف على شخص','L’expression signifie rencontrer quelqu’un et commencer à le connaître.'],
['Un souvenir est…',['ذكرى','موعد','فاتورة'],'ذكرى','Un souvenir est quelque chose qu’on garde en mémoire.'],
['«La première fois» indique…',['المرة الأولى','المرة الأخيرة','كل مرة'],'المرة الأولى','Cette expression situe une expérience initiale.'],
['Se sentir à l’aise signifie…',['الشعور بالارتياح','الشعور بالخوف','الشعور بالتعب فقط'],'الشعور بالارتياح','À l’aise décrit un état de confort et de confiance.']
]),
L(60, "Comparer des solutions et faire un choix", [
['une solution','حل'],['un avantage','ميزة'],['un inconvénient','عيب'],['moins cher que','أقل سعراً من'],['plus pratique que','أكثر عملية من'],['choisir entre','يختار بين'],['cela dépend de','يعتمد ذلك على'],['faire le meilleur choix','يتخذ أفضل اختيار']
], [
['Cette solution est moins chère que l’autre.','هذا الحل أقل تكلفة من الآخر.'],['Le train est plus pratique que la voiture en ville.','القطار أكثر عملية من السيارة داخل المدينة.'],['Cela dépend de votre budget et de vos besoins.','يعتمد ذلك على ميزانيتكم واحتياجاتكم.'],['Nous avons comparé les avantages et les inconvénients.','قارنّا المزايا والعيوب.']
], [
['Quel terme désigne le côté défavorable d’une option ?',['عيب أو جانب سلبي','ميزة إضافية','نتيجة مؤكدة'],'عيب أو جانب سلبي','Inconvénient désigne un aspect défavorable.'],
['«Moins cher que» exprime…',['سعراً أقل مقارنة بشيء آخر','سعراً أعلى','السعر نفسه'],'سعراً أقل مقارنة بشيء آخر','Moins… que sert à établir une comparaison d’infériorité.'],
['«Cela dépend de» signifie…',['يعتمد ذلك على','أنا متأكد من','لا علاقة له بـ'],'يعتمد ذلك على','Cette expression introduit le facteur qui influence une situation.'],
['Comparer des solutions aide à…',['اختيار الأنسب','تجاهل الاحتياجات','تجنب المعلومات'],'اختيار الأنسب','La comparaison permet d’évaluer les points positifs et négatifs.']
])
,

L(61, "Décrire son logement et les pièces", [
['un logement','مسكن'],['une pièce','غرفة'],['un couloir','ممر'],['un balcon','شرفة'],['un étage','طابق'],['spacieux','واسع'],['lumineux','مضيء'],['donner sur','يطل على']
], [
['Notre appartement donne sur un petit jardin.','تطل شقتنا على حديقة صغيرة.'],['La chambre est lumineuse et assez spacieuse.','الغرفة مضيئة وواسعة إلى حد ما.'],['La cuisine se trouve au bout du couloir.','يقع المطبخ في نهاية الممر.'],['Nous habitons au troisième étage.','نسكن في الطابق الثالث.']
], [
['Un logement désigne…',['مسكناً','أثاثاً','فاتورة'],'مسكناً','Logement désigne un lieu où l’on habite.'],
['«Donner sur un jardin» signifie…',['يطل على حديقة','يدخل إلى الحديقة','يبني حديقة'],'يطل على حديقة','Donner sur indique ce que l’on voit depuis une fenêtre ou un lieu.'],
['Lumineux décrit un endroit…',['مضيئاً','ضيقاً','صاخباً'],'مضيئاً','Lumineux signifie qui reçoit beaucoup de lumière.'],
['Un couloir est…',['ممراً','شرفة','سقفاً'],'ممراً','Le couloir relie différentes pièces d’un logement.']
]),
L(62, "Signaler un problème dans son appartement", [
['une fuite d’eau','تسرب مياه'],['un robinet','صنبور'],['une panne','عطل'],['le chauffage','التدفئة'],['un propriétaire','مالك العقار'],['un locataire','مستأجر'],['réparer','يصلح'],['prévenir','يُبلغ']
], [
['Il y a une fuite d’eau sous l’évier.','هناك تسرب مياه تحت حوض المطبخ.'],['Le chauffage ne fonctionne plus depuis hier.','لم تعد التدفئة تعمل منذ أمس.'],['Je vais prévenir le propriétaire.','سأبلغ مالك العقار.'],['Un technicien viendra réparer la panne demain.','سيأتي فني لإصلاح العطل غداً.']
], [
['Une fuite d’eau est…',['تسرب مياه','انقطاع كهرباء','باب مكسور'],'تسرب مياه','Une fuite désigne un liquide qui s’échappe involontairement.'],
['Un locataire est…',['مستأجر','مالك العقار','فني صيانة'],'مستأجر','Le locataire habite un logement qu’il loue.'],
['Prévenir le propriétaire signifie…',['إبلاغ مالك العقار','دفع الإيجار','تغيير الشقة'],'إبلاغ مالك العقار','Prévenir quelqu’un signifie l’informer.'],
['Une panne est…',['عطل','إصلاح','فاتورة'],'عطل','Une panne est un arrêt ou un mauvais fonctionnement d’un appareil.']
]),
L(63, "Commander au restaurant", [
['la carte','قائمة الطعام'],['un plat du jour','طبق اليوم'],['une entrée','مقبلات'],['un plat principal','طبق رئيسي'],['un dessert','حلوى'],['sans oignons','من دون بصل'],['bien cuit','مطهو جيداً'],['l’addition','الفاتورة']
], [
['Je voudrais le plat du jour, s’il vous plaît.','أريد طبق اليوم من فضلكم.'],['Est-ce que ce plat contient des noix ?','هل يحتوي هذا الطبق على مكسرات؟'],['Je préfère la viande bien cuite.','أفضل اللحم مطهواً جيداً.'],['Pourrions-nous avoir l’addition ?','هل يمكننا الحصول على الفاتورة؟']
], [
['Le plat du jour est…',['طبق اليوم','الحلوى','قائمة المشروبات'],'طبق اليوم','C’est un plat proposé spécialement ce jour-là.'],
['«Sans oignons» signifie…',['من دون بصل','مع بصل إضافي','بصل مطهو'],'من دون بصل','Sans exprime l’absence de quelque chose.'],
['L’addition est…',['الفاتورة','قائمة الطعام','الحجز'],'الفاتورة','On demande l’addition pour payer au restaurant.'],
['Une entrée est servie généralement…',['قبل الطبق الرئيسي','après le dessert','à la fin du repas'],'قبل الطبق الرئيسي','L’entrée est le premier plat d’un repas.']
]),
L(64, "Réserver une chambre d’hôtel", [
['une chambre simple','غرفة لشخص واحد'],['une chambre double','غرفة مزدوجة'],['la réception','الاستقبال'],['le petit-déjeuner compris','الإفطار مشمول'],['une nuit supplémentaire','ليلة إضافية'],['libérer la chambre','يخلي الغرفة'],['une clé magnétique','بطاقة مفتاح ممغنطة'],['le séjour','الإقامة']
], [
['J’ai réservé une chambre double pour deux nuits.','حجزت غرفة مزدوجة لليلتين.'],['Le petit-déjeuner est-il compris dans le prix ?','هل الإفطار مشمول في السعر؟'],['À quelle heure faut-il libérer la chambre ?','في أي ساعة يجب إخلاء الغرفة؟'],['Pourriez-vous ajouter une nuit à mon séjour ?','هل يمكنكم إضافة ليلة إلى إقامتي؟']
], [
['Une chambre double est prévue pour…',['deux personnes','une seule personne','six personnes'],'deux personnes','Une chambre double comporte généralement un lit pour deux personnes.'],
['«Compris dans le prix» signifie…',['مشمول في السعر','يُدفع مرتين','غير متوفر'],'مشمول في السعر','Compris indique que le service est inclus.'],
['Libérer la chambre signifie…',['إخلاء الغرفة','حجز الغرفة','تنظيف الغرفة'],'إخلاء الغرفة','Le client doit quitter la chambre avant l’heure indiquée.'],
['Dans un contexte hôtelier, que couvre le mot «séjour» ?',['مدة الإقامة','وسيلة النقل','نوع الطعام'],'مدة الإقامة','Séjour désigne le temps passé dans un lieu.']
]),
L(65, "Acheter un billet et comprendre les horaires", [
['un aller simple','ذهاب فقط'],['un aller-retour','ذهاب وإياب'],['un tarif réduit','سعر مخفض'],['un quai','رصيف محطة'],['l’heure de départ','وقت المغادرة'],['l’heure d’arrivée','وقت الوصول'],['un billet électronique','تذكرة إلكترونية'],['un justificatif','إثبات']
], [
['Je voudrais un aller-retour pour Lyon.','أريد تذكرة ذهاب وإياب إلى ليون.'],['Le train part du quai numéro quatre.','ينطلق القطار من الرصيف رقم أربعة.'],['Le tarif réduit est réservé aux étudiants.','السعر المخفض مخصص للطلاب.'],['Vous recevrez votre billet électronique par courriel.','ستتلقون تذكرتكم الإلكترونية عبر البريد الإلكتروني.']
], [
['Un aller simple comprend…',['رحلة باتجاه واحد','رحلة ذهاب وإياب','رحلتين دوليتين'],'رحلة باتجاه واحد','Simple indique un trajet sans retour inclus.'],
['À la gare, où attend-on avant de monter dans le train ?',['رصيف محطة','مكتب تذاكر','مقعد في القطار'],'رصيف محطة','Le quai est l’endroit où les voyageurs attendent le train.'],
['Un tarif réduit est…',['سعراً مخفضاً','سعراً مضاعفاً','رسماً إضافياً'],'سعراً مخفضاً','Réduit signifie diminué ou moins élevé.'],
['Pourquoi l’administration demande-t-elle un justificatif ?',['إثبات معلومة أو حق','حجز مطعم','تغيير موعد القطار'],'إثبات معلومة أو حق','Un justificatif est un document qui prouve une situation.']
]),
L(66, "Exprimer ses goûts et ses préférences", [
['préférer','يفضل'],['avoir un faible pour','يميل إلى / يحب كثيراً'],['ne pas supporter','لا يطيق'],['être passionné par','شغوف بـ'],['ça me plaît','يعجبني ذلك'],['à mon goût','حسب ذوقي'],['plutôt','بالأحرى'],['avoir envie de','يرغب في']
], [
['Je préfère les documentaires aux films d’action.','أفضل الأفلام الوثائقية على أفلام الحركة.'],['À mon goût, ce café est un peu trop fort.','حسب ذوقي، هذه القهوة قوية أكثر من اللازم قليلاً.'],['Elle est passionnée par la photographie.','هي شغوفة بالتصوير.'],['J’ai envie de découvrir une nouvelle activité.','أرغب في اكتشاف نشاط جديد.']
], [
['«À mon goût» introduit…',['رأياً شخصياً','تعليمة رسمية','موعداً محدداً'],'رأياً شخصياً','L’expression présente une appréciation personnelle.'],
['Ne pas supporter signifie…',['عدم احتمال شيء','تفضيل شيء','نسيان شيء'],'عدم احتمال شيء','Le verbe supporter peut exprimer la tolérance.'],
['«Avoir envie de» exprime…',['رغبة','ندماً','حظراً'],'رغبة','Cette expression est suivie d’un nom ou d’un infinitif.'],
['Être passionné par signifie…',['أن يكون شغوفاً بـ','أن يكون متعباً من','أن يكون مسؤولاً عن'],'أن يكون شغوفاً بـ','Passionné décrit un intérêt très fort.']
]),
L(67, "Parler de ses projets et de ses intentions", [
['avoir l’intention de','ينوي أن'],['prévoir de','يخطط لـ'],['un projet','مشروع'],['bientôt','قريباً'],['à long terme','على المدى الطويل'],['se préparer à','يستعد لـ'],['espérer','يأمل'],['réussir à','ينجح في']
], [
['J’ai l’intention de suivre un cours de français.','أنوي متابعة دورة في اللغة الفرنسية.'],['Nous prévoyons de déménager l’année prochaine.','نخطط للانتقال إلى منزل آخر العام القادم.'],['Elle se prépare à passer son examen.','تستعد لأداء امتحانها.'],['J’espère réussir à terminer le projet à temps.','آمل أن أنجح في إنهاء المشروع في الوقت المحدد.']
], [
['Quelle locution introduit un projet personnel ?',['نية','ذكرى','شرطاً مستحيلاً'],'نية','L’expression indique ce qu’une personne compte faire.'],
['À long terme signifie…',['على المدى الطويل','في اللحظة نفسها','في الماضي'],'على المدى الطويل','Elle situe un objectif dans une période éloignée.'],
['Se préparer à signifie…',['الاستعداد لـ','التخلي عن','التأخر عن'],'الاستعداد لـ','Le verbe préparer indique une mise en condition avant une action.'],
['Réussir à signifie…',['النجاح في','المحاولة دون نتيجة','رفض القيام بـ'],'النجاح في','Réussir à est suivi d’un infinitif ou d’un nom selon le contexte.']
]),
L(68, "Comprendre une consigne et demander une explication", [
['une consigne','تعليمات'],['souligner','يضع خطاً تحت'],['entourer','يحيط بدائرة'],['cocher une case','يضع علامة في مربع'],['compléter une phrase','يكمل جملة'],['un exemple','مثال'],['une précision','توضيح'],['répéter lentement','يعيد ببطء']
], [
['Soulignez les verbes au passé composé.','ضعوا خطاً تحت الأفعال في الماضي المركب.'],['Cochez la bonne réponse.','ضعوا علامة أمام الإجابة الصحيحة.'],['Pourriez-vous répéter la consigne plus lentement ?','هل يمكنكم إعادة التعليمات ببطء أكثر؟'],['Je ne comprends pas cette phrase, pourriez-vous donner un exemple ?','لا أفهم هذه الجملة، هل يمكنكم إعطاء مثال؟']
], [
['Souligner signifie…',['وضع خط تحت','وضع دائرة حول','حذف'],'وضع خط تحت','Souligner consiste à tracer une ligne sous un mot.'],
['Cocher une case signifie…',['وضع علامة في مربع','كتابة فقرة','قراءة بصوت مرتفع'],'وضع علامة في مربع','On coche une case pour indiquer un choix.'],
['Une précision est…',['توضيح','خطأ مطبعي','استراحة'],'توضيح','Une précision rend une information plus claire.'],
['«Répéter lentement» signifie…',['الإعادة ببطء','الإجابة بسرعة','التوقف عن الشرح'],'الإعادة ببطء','Répéter signifie dire ou faire une nouvelle fois.']
]),
L(69, "Faire des achats et demander un échange", [
['un ticket de caisse','إيصال شراء'],['un article défectueux','سلعة معيبة'],['la politique de retour','سياسة الإرجاع'],['échanger contre','يستبدل بـ'],['rembourser','يرد المبلغ'],['la garantie','الضمان'],['l’emballage d’origine','العبوة الأصلية'],['un délai de retour','مهلة الإرجاع']
], [
['J’ai conservé le ticket de caisse.','احتفظت بإيصال الشراء.'],['Cet article est défectueux, je voudrais l’échanger.','هذه السلعة معيبة وأود استبدالها.'],['Quelle est votre politique de retour ?','ما سياسة الإرجاع لديكم؟'],['Le produit est encore sous garantie.','ما زال المنتج ضمن فترة الضمان.']
], [
['Un ticket de caisse est…',['إيصال شراء','بطاقة هوية','تذكرة سفر'],'إيصال شراء','Il prouve qu’un achat a été effectué.'],
['Défectueux signifie…',['معيباً','جديداً تماماً','مخفض السعر'],'معيباً','Un produit défectueux ne fonctionne pas correctement.'],
['La garantie est…',['الضمان','الإيصال','السعر الأصلي'],'الضمان','Elle couvre certains défauts pendant une période déterminée.'],
['Échanger contre signifie…',['استبدال بشيء آخر','دفع نقدي فقط','إلغاء الضمان'],'استبدال بشيء آخر','La préposition contre introduit le produit reçu en échange.']
]),
L(70, "Réduire les déchets au quotidien", [
['un emballage','غلاف / عبوة'],['éviter le gaspillage','يتجنب الهدر'],['un sac réutilisable','كيس قابل لإعادة الاستخدام'],['acheter en vrac','يشتري سائبا'],['réparer au lieu de jeter','يصلح بدلاً من الرمي'],['un produit local','منتج محلي'],['économiser l’eau','يوفر المياه'],['une habitude écologique','عادة صديقة للبيئة']
], [
['J’utilise un sac réutilisable pour faire les courses.','أستخدم كيساً قابلاً لإعادة الاستخدام للتسوق.'],['Acheter en vrac permet de réduire les emballages.','يساعد الشراء السائب على تقليل العبوات.'],['Nous réparons les objets au lieu de les jeter.','نصلح الأشياء بدلاً من رميها.'],['Économiser l’eau est une habitude écologique importante.','توفير المياه عادة بيئية مهمة.']
], [
['Acheter en vrac signifie…',['الشراء دون عبوات فردية كثيرة','الشراء عبر الإنترنت','الشراء بكميات صغيرة معبأة'],'الشراء دون عبوات فردية كثيرة','En vrac désigne des produits vendus sans emballage individuel.'],
['Quel adjectif qualifie un objet que l’on peut employer plusieurs fois ?',['قابل لإعادة الاستخدام','مخصص للاستعمال مرة واحدة','غير قابل للإصلاح'],'قابل لإعادة الاستخدام','On peut utiliser l’objet plusieurs fois.'],
['«Au lieu de» introduit…',['بديلاً عن شيء','سبباً مؤكداً','مكاناً بعيداً'],'بديلاً عن شيء','L’expression compare deux actions et indique celle qu’on choisit.'],
['Une habitude écologique vise à…',['تقليل الأثر على البيئة','زيادة النفايات','إهدار الموارد'],'تقليل الأثر على البيئة','Elle favorise des gestes qui protègent les ressources et l’environnement.']
])
,

L(71, "Visiter un musée et demander des renseignements", [
['une exposition','معرض'],['une œuvre','عمل فني'],['un billet d’entrée','تذكرة دخول'],['une visite guidée','جولة إرشادية'],['un audioguide','دليل صوتي'],['un tarif étudiant','سعر للطلاب'],['être autorisé à','يُسمح له بـ'],['prendre des photos','يلتقط صوراً']
], [
['L’exposition temporaire est ouverte jusqu’à dimanche.','المعرض المؤقت مفتوح حتى يوم الأحد.'],['La visite guidée commence devant l’entrée principale.','تبدأ الجولة الإرشادية أمام المدخل الرئيسي.'],['Est-ce que les photos sont autorisées ici ?','هل يُسمح بالتصوير هنا؟'],['Un tarif étudiant est disponible sur présentation de la carte.','يتوفر سعر خاص للطلاب عند إبراز البطاقة.']
], [
['Une œuvre est…',['عمل فني','تذكرة','قاعة انتظار'],'عمل فني','Une œuvre peut être une peinture, une sculpture ou une création.'],
['Un audioguide sert à…',['الاستماع إلى شرح مسجل','شراء تذكرة','prendre des photos'],'الاستماع إلى شرح مسجل','Il donne des explications audio pendant la visite.'],
['«Être autorisé à» signifie…',['يُسمح له بـ','يُمنع من','ينسى أن'],'يُسمح له بـ','Cette expression indique une permission.'],
['Une exposition temporaire est…',['معرض لفترة محدودة','معرض دائم','مخزن مغلق'],'معرض لفترة محدودة','Temporaire signifie qui ne dure pas longtemps.']
]),
L(72, "Prendre soin de son apparence et demander un service", [
['un rendez-vous chez le coiffeur','موعد عند الحلاق'],['couper les cheveux','يقص الشعر'],['une coupe courte','قصة قصيرة'],['raccourcir','يقصّر'],['une coloration','صبغة شعر'],['un soin','عناية'],['un miroir','مرآة'],['le résultat','النتيجة']
], [
['J’ai rendez-vous chez le coiffeur à quinze heures.','لدي موعد عند الحلاق في الثالثة.'],['Je voudrais raccourcir un peu les cheveux.','أود تقصير الشعر قليلاً.'],['Est-ce que vous proposez aussi une coloration ?','هل تقدمون صبغ الشعر أيضاً؟'],['Le résultat est exactement comme je le souhaitais.','النتيجة تماماً كما كنت أريد.']
], [
['Raccourcir signifie…',['تقليل الطول','زيادة الطول','تغيير اللون فقط'],'تقليل الطول','Raccourcir veut dire rendre quelque chose plus court.'],
['Une coloration est…',['صبغة شعر','قصة شعر','غسول يدين'],'صبغة شعر','La coloration change la couleur des cheveux.'],
['«J’ai rendez-vous chez le coiffeur» indique…',['موعداً عند الحلاق','موعداً في البنك','موعداً في المدرسة'],'موعداً عند الحلاق','Chez le coiffeur désigne le salon ou le professionnel.'],
['Le résultat est…',['النتيجة','الموعد','الطلب'],'النتيجة','Résultat désigne ce qu’on obtient à la fin.']
]),
L(73, "Exprimer son accord et son désaccord", [
['être d’accord avec','يوافق على'],['ne pas être du même avis','لا يشاركه الرأي'],['je pense que','أعتقد أن'],['à mon avis','في رأيي'],['c’est vrai que','صحيح أن'],['pourtant','ومع ذلك'],['je comprends ton point de vue','أفهم وجهة نظرك'],['être convaincu','يكون مقتنعاً']
], [
['Je suis d’accord avec ta proposition.','أوافق على اقتراحك.'],['Je comprends ton point de vue, pourtant je préfère attendre.','أفهم وجهة نظرك، ومع ذلك أفضل الانتظار.'],['À mon avis, cette solution est plus simple.','في رأيي، هذا الحل أبسط.'],['Elle n’est pas convaincue par cette explication.','هي غير مقتنعة بهذا التفسير.']
], [
['«Être d’accord avec» signifie…',['الموافقة على','الاعتراض على','النسيان'],'الموافقة على','L’expression indique qu’on partage une opinion.'],
['«Pourtant» introduit…',['تعارضاً أو مقابلة','سبباً مباشراً','ترتيباً زمنياً'],'تعارضاً أو مقابلة','Pourtant marque une opposition entre deux idées.'],
['«À mon avis» présente…',['رأياً شخصياً','حقيقة علمية دائماً','أمراً إلزامياً'],'رأياً شخصياً','Cette expression introduit une opinion.'],
['Être convaincu signifie…',['يكون مقتنعاً','يكون متأخراً','يكون متعباً'],'يكون مقتنعاً','Convaincu décrit une personne persuadée.']
]),
L(74, "Raconter une suite d’événements", [
['d’abord','أولاً'],['ensuite','بعد ذلك'],['puis','ثم'],['enfin','أخيراً'],['pendant que','بينما'],['tout à coup','فجأة'],['à la fin','في النهاية'],['se passer','يحدث']
], [
['D’abord, nous avons pris le bus, puis nous avons marché.','أولاً استقللنا الحافلة، ثم مشينا.'],['Pendant que je préparais le repas, il mettait la table.','بينما كنت أعد الطعام، كان يجهز المائدة.'],['Tout à coup, la lumière s’est éteinte.','فجأة انطفأ الضوء.'],['Enfin, tout s’est bien passé.','أخيراً، سارت الأمور على ما يرام.']
], [
['«D’abord» sert à indiquer…',['بداية التسلسل','نهايته','سبباً'],'بداية التسلسل','D’abord introduit la première étape.'],
['«Tout à coup» signifie…',['فجأة','ببطء','في اليوم التالي'],'فجأة','L’expression indique un événement inattendu.'],
['«Pendant que» exprime…',['حدثين متزامنين','حدثاً futur uniquement','une opposition'],'حدثين متزامنين','La locution relie deux actions qui se déroulent en même temps.'],
['«Enfin» indique généralement…',['المرحلة الأخيرة','البداية','التكرار'],'المرحلة الأخيرة','Enfin peut introduire la dernière étape d’un récit.']
]),
L(75, "Comparer des personnes et des façons de faire", [
['aussi… que','بنفس درجة'],['plus… que','أكثر من'],['moins… que','أقل من'],['le meilleur','الأفضل'],['la moins chère','الأقل سعراً'],['rapide','سريع'],['efficace','فعّال'],['différent de','مختلف عن']
], [
['Cette méthode est aussi efficace que l’autre.','هذه الطريقة فعّالة بقدر الأخرى.'],['Le bus est moins rapide que le métro.','الحافلة أبطأ من المترو.'],['C’est le meilleur choix pour notre budget.','هذا أفضل اختيار لميزانيتنا.'],['Leur manière de travailler est différente de la nôtre.','طريقتهم في العمل مختلفة عن طريقتنا.']
], [
['Comment interpréter la comparaison «aussi efficace que» ?',['مساواة في المقارنة','اختلافاً total','une obligation'],'مساواة في المقارنة','La structure compare deux éléments au même degré.'],
['«Le meilleur» est…',['صيغة تفضيل','صيغة نفي','ضمير مفعول'],'صيغة تفضيل','Meilleur est le comparatif irrégulier de bon.'],
['«Moins rapide que» signifie…',['أقل سرعة من','أكثر سرعة من','بنفس سرعة'],'أقل سرعة من','Moins… que exprime une infériorité.'],
['Efficace décrit quelque chose qui…',['يحقق نتيجة جيدة','يستغرق وقتاً بلا فائدة','لا يعمل'],'يحقق نتيجة جيدة','Efficace signifie qui produit l’effet attendu.']
]),
L(76, "Parler de son enfance et de ses souvenirs", [
['l’enfance','الطفولة'],['grandir','يكبر'],['un jouet','لعبة'],['un quartier','حيّ'],['se souvenir de','يتذكر'],['à l’époque','في ذلك الوقت'],['avoir l’habitude de','اعتاد أن'],['passer du temps avec','يقضي وقتاً مع']
], [
['Quand j’étais enfant, je jouais souvent dehors.','عندما كنت طفلاً، كنت ألعب في الخارج كثيراً.'],['Je me souviens de notre ancienne maison.','أتذكر منزلنا القديم.'],['À l’époque, nous passions les vacances chez nos grands-parents.','في ذلك الوقت كنا نقضي العطلات عند أجدادنا.'],['Mon frère avait l’habitude de construire des jouets.','كان أخي معتاداً على صنع الألعاب.']
], [
['L’enfance est…',['مرحلة الطفولة','مرحلة التقاعد','مرحلة الدراسة الجامعية'],'مرحلة الطفولة','L’enfance est la période où l’on est enfant.'],
['Quelle expression signifie garder un événement en mémoire ?',['يتذكر','ينسى','يتخيل'],'يتذكر','Le verbe pronominal exprime le souvenir.'],
['«À l’époque» situe…',['فترة في الماضي','موعداً في المستقبل','مكاناً محدداً'],'فترة في الماضي','L’expression renvoie à une période déjà évoquée.'],
['«Avoir l’habitude de» exprime…',['عادة متكررة','أمراً لمرة واحدة','منعاً'],'عادة متكررة','La structure décrit une action habituelle.']
]),
L(77, "Écrire un courriel simple pour demander une solution", [
['un courriel','بريد إلكتروني'],['l’objet du message','موضوع الرسالة'],['je vous contacte au sujet de','أتواصل معكم بخصوص'],['un problème rencontré','مشكلة واجهتها'],['pourriez-vous vérifier','هل يمكنكم التحقق'],['je vous remercie par avance','أشكركم مقدماً'],['dans l’attente de votre réponse','في انتظار ردكم'],['cordialement','مع التحية']
], [
['Je vous contacte au sujet de ma réservation.','أتواصل معكم بخصوص حجزي.'],['J’ai rencontré un problème lors du paiement.','واجهت مشكلة أثناء الدفع.'],['Pourriez-vous vérifier ma demande, s’il vous plaît ?','هل يمكنكم التحقق من طلبي من فضلكم؟'],['Je vous remercie par avance pour votre aide.','أشكركم مقدماً على مساعدتكم.']
], [
['«L’objet du message» désigne…',['موضوع الرسالة','اسم المرسل','كلمة المرور'],'موضوع الرسالة','L’objet résume le sujet du courriel.'],
['«Je vous contacte au sujet de» introduit…',['سبب المراسلة','توقيع الرسالة','موعداً شخصياً'],'سبب المراسلة','La formule annonce le thème du message.'],
['«Par avance» dans cette formule signifie…',['مقدماً','لاحقاً','بالمصادفة'],'مقدماً','La formule remercie avant de recevoir l’aide.'],
['«Cordialement» se place généralement…',['في ختام الرسالة','في عنوان البريد','في أول كلمة من الموضوع'],'في ختام الرسالة','C’est une formule de politesse de fin de courriel.']
]),
L(78, "Envoyer un colis et utiliser les services postaux", [
['un bureau de poste','مكتب بريد'],['un colis','طرد'],['un timbre','طابع بريدي'],['une adresse de livraison','عنوان التسليم'],['un envoi suivi','إرسال مع تتبع'],['un délai de livraison','مدة التوصيل'],['peser un paquet','يزن طرداً'],['un formulaire','استمارة']
], [
['Je voudrais envoyer ce colis à Marseille.','أود إرسال هذا الطرد إلى مرسيليا.'],['Combien coûte un envoi suivi ?','كم تبلغ تكلفة الإرسال مع التتبع؟'],['Il faut écrire l’adresse de livraison clairement.','يجب كتابة عنوان التسليم بوضوح.'],['Le délai de livraison est de trois jours ouvrables.','مدة التوصيل ثلاثة أيام عمل.']
], [
['Un colis est…',['طرد','طابع','رسالة نصية'],'طرد','Un colis est un paquet envoyé ou reçu.'],
['Un envoi suivi permet de…',['تتبع الشحنة','إلغاء العنوان','تغيير وزن الطرد'],'تتبع الشحنة','Le suivi permet de connaître l’état de l’envoi.'],
['Un timbre sert à…',['دفع رسوم إرسال البريد','تغليف الطرد','كتابة العنوان'],'دفع رسوم إرسال البريد','Le timbre prouve le paiement de l’affranchissement.'],
['Un formulaire est…',['استمارة','فاتورة كهرباء','خريطة'],'استمارة','Un formulaire est un document à remplir.']
]),
L(79, "Organiser une fête ou une petite célébration", [
['organiser une fête','ينظم حفلة'],['envoyer des invitations','يرسل دعوات'],['préparer des boissons','يجهز المشروبات'],['décorer la salle','يزين القاعة'],['apporter quelque chose','يحضر شيئاً معه'],['un gâteau d’anniversaire','كعكة عيد ميلاد'],['être chargé de','يكون مسؤولاً عن'],['annuler au dernier moment','يلغي في اللحظة الأخيرة']
], [
['Nous organisons une petite fête samedi soir.','ننظم حفلة صغيرة مساء السبت.'],['Peux-tu apporter quelque chose à boire ?','هل يمكنك إحضار شيء للشرب؟'],['Je suis chargé de décorer la salle.','أنا مسؤول عن تزيين القاعة.'],['Il a dû annuler au dernier moment.','اضطر إلى الإلغاء في اللحظة الأخيرة.']
], [
['«Apporter quelque chose» signifie…',['إحضار شيء','استعارة شيء','إصلاح شيء'],'إحضار شيء','Apporter indique qu’on vient avec un objet.'],
['«Au dernier moment» signifie…',['في اللحظة الأخيرة','في بداية الشهر','في اليوم السابق دائماً'],'في اللحظة الأخيرة','L’expression indique juste avant l’échéance.'],
['Être chargé de décorer signifie…',['أن يكون مسؤولاً عن التزيين','أن يشتري هدية','أن ينظف بعد الحفلة'],'أن يكون مسؤولاً عن التزيين','Être chargé de indique une responsabilité.'],
['Une invitation sert à…',['دعوة شخص إلى مناسبة','إلغاء مناسبة','تغيير مكان العمل'],'دعوة شخص إلى مناسبة','Une invitation informe une personne qu’elle est conviée.']
]),
L(80, "Organiser son temps et respecter ses priorités", [
['un emploi du temps','جدول زمني'],['une priorité','أولوية'],['planifier sa journée','يخطط ليومه'],['reporter une tâche','يؤجل مهمة'],['respecter une échéance','يلتزم بموعد نهائي'],['être en avance','يكون مبكراً'],['être en retard','يتأخر'],['prendre une pause','يأخذ استراحة']
], [
['Je planifie ma journée chaque matin.','أخطط ليومي كل صباح.'],['Cette tâche est prioritaire, je dois la terminer aujourd’hui.','هذه المهمة لها أولوية، ويجب أن أنهيها اليوم.'],['Nous avons reporté la réunion à jeudi.','أجلنا الاجتماع إلى الخميس.'],['Prendre une courte pause aide à rester concentré.','يساعد أخذ استراحة قصيرة على الحفاظ على التركيز.']
], [
['Une priorité est…',['أمر له أهمية قبل غيره','مهمة اختيارية دائماً','استراحة طويلة'],'أمر له أهمية قبل غيره','Une priorité doit être traitée avant d’autres tâches.'],
['Reporter une tâche signifie…',['تأجيل مهمة','إنهاء مهمة','تقسيم مهمة'],'تأجيل مهمة','Reporter signifie remettre à plus tard.'],
['Respecter une échéance signifie…',['الالتزام بالموعد النهائي','تغيير الموعد دون إخبار','نسيان المهمة'],'الالتزام بالموعد النهائي','Une échéance est la date limite d’une tâche.'],
['«Être en avance» signifie…',['الوصول قبل الموعد','الوصول بعد الموعد','إلغاء الموعد'],'الوصول قبل الموعد','En avance indique qu’on arrive plus tôt que prévu.']
])
,

L(81, "Faire les courses et parler des quantités", [
['un kilo de','كيلوغرام من'],['une bouteille de','زجاجة من'],['un paquet de','عبوة من'],['une boîte de','علبة من'],['une tranche de','شريحة من'],['il en faut combien','كم نحتاج منها'],['un produit frais','منتج طازج'],['la date limite','تاريخ انتهاء الصلاحية']
], [
['Il me faut un kilo de pommes et une bouteille de lait.','أحتاج إلى كيلوغرام من التفاح وزجاجة حليب.'],['Combien de tranches de fromage voulez-vous ?','كم شريحة من الجبن تريدون؟'],['Vérifiez la date limite avant d’acheter ce produit.','تحققوا من تاريخ الصلاحية قبل شراء هذا المنتج.'],['Nous avons acheté des produits frais au marché.','اشترينا منتجات طازجة من السوق.']
], [
['«Un paquet de» sert à indiquer…',['كمية أو عبوة من منتج','مكان الشراء','تاريخ الرحلة'],'كمية أو عبوة من منتج','Le mot paquet désigne un emballage contenant un produit.'],
['Une date limite indique…',['آخر موعد للاستهلاك أو الاستخدام','تاريخ التصنيع فقط','موعد التسوق'],'آخر موعد للاستهلاك أو الاستخدام','La date limite précise jusqu’à quand le produit peut être utilisé ou consommé.'],
['Un produit frais est généralement…',['طازجاً','مجمداً منذ سنوات','معلباً دائماً'],'طازجاً','Frais indique un produit récent, non conservé longtemps.'],
['«Il en faut combien ?» demande…',['عن الكمية المطلوبة','عن السعر النهائي فقط','عن مكان المتجر'],'عن الكمية المطلوبة','En reprend le produit déjà mentionné.']
]),
L(82, "Décrire une ville ou une région", [
['un centre historique','مركز تاريخي'],['un quartier animé','حي حيوي'],['un paysage','منظر طبيعي'],['une région côtière','منطقة ساحلية'],['être situé près de','يقع بالقرب من'],['un habitant','ساكن'],['une spécialité locale','طبق أو منتج محلي مميز'],['un endroit calme','مكان هادئ']
], [
['Mon village est situé près d’un grand lac.','تقع قريتي بالقرب من بحيرة كبيرة.'],['Le centre historique attire beaucoup de visiteurs.','يجذب المركز التاريخي كثيراً من الزوار.'],['Cette région côtière est connue pour ses plages.','تشتهر هذه المنطقة الساحلية بشواطئها.'],['Les habitants sont fiers de leurs spécialités locales.','يفتخر السكان بمنتجاتهم المحلية المميزة.']
], [
['Un quartier animé est…',['حياً حيوياً','مكاناً خالياً دائماً','منطقة صناعية فقط'],'حياً حيوياً','Animé décrit un lieu où il y a beaucoup d’activité.'],
['Une région côtière se trouve…',['بالقرب من الساحل','في الصحراء دائماً','au sommet d’une montagne'],'بالقرب من الساحل','Côtier est lié à la côte ou au bord de la mer.'],
['Un habitant est…',['ساكن','سائح عابر','موظف بريد بالضرورة'],'ساكن','Un habitant vit dans un lieu.'],
['Une spécialité locale est…',['منتجاً أو طبقاً مميزاً للمنطقة','وسيلة نقل','نوعاً من الوثائق'],'منتجاً أو طبقاً مميزاً للمنطقة','Une spécialité est typique d’un lieu.']
]),
L(83, "Demander des informations à l’office de tourisme", [
['un office de tourisme','مكتب سياحي'],['un plan de la ville','خريطة المدينة'],['un site à visiter','مكان يستحق الزيارة'],['un circuit à pied','مسار مشي'],['les horaires d’ouverture','ساعات العمل'],['une activité gratuite','نشاط مجاني'],['un point de vue','نقطة إطلالة'],['conseiller une visite','ينصح بزيارة']
], [
['Pourriez-vous me donner un plan de la ville ?','هل يمكنكم إعطائي خريطة للمدينة؟'],['Quels sites conseillez-vous de visiter avec des enfants ?','ما الأماكن التي تنصحون بزيارتها مع الأطفال؟'],['Le musée propose-t-il une activité gratuite ?','هل يقدم المتحف نشاطاً مجانياً؟'],['Existe-t-il un circuit à pied dans le centre ?','هل يوجد مسار للمشي في وسط المدينة؟']
], [
['Un office de tourisme fournit…',['معلومات للزوار','أوراق نقدية','رعاية طبية'],'معلومات للزوار','Il aide les visiteurs à découvrir une ville ou une région.'],
['Un circuit à pied se fait…',['مشياً على الأقدام','بالطائرة','بالقارب'],'مشياً على الأقدام','À pied signifie en marchant.'],
['Les horaires d’ouverture indiquent…',['مواعيد فتح المكان','أسعار التذاكر','عدد الزوار'],'مواعيد فتح المكان','Ils précisent quand un lieu accueille le public.'],
['Un point de vue est…',['مكاناً يوفر إطلالة','مكتب استقبال','قاعة اجتماعات'],'مكاناً يوفر إطلالة','Un point de vue permet d’observer un paysage.']
]),
L(84, "Organiser une sortie avec plusieurs personnes", [
['se mettre d’accord','يتفق'],['fixer un lieu de rendez-vous','يحدد مكان اللقاء'],['chacun','كل شخص'],['partager les frais','يتقاسم التكاليف'],['prévoir le transport','يرتب المواصلات'],['être disponible','يكون متاحاً'],['confirmer sa présence','يؤكد حضوره'],['changer les plans','يغير الخطط']
], [
['Nous devons nous mettre d’accord sur l’heure.','يجب أن نتفق على الوقت.'],['Chacun peut apporter quelque chose à manger.','يمكن لكل شخص إحضار شيء للأكل.'],['Nous allons partager les frais de transport.','سنتقاسم تكاليف المواصلات.'],['Merci de confirmer votre présence avant jeudi.','يرجى تأكيد حضوركم قبل الخميس.']
], [
['Se mettre d’accord signifie…',['الاتفاق','الاعتراض دون نقاش','تأجيل كل شيء'],'الاتفاق','L’expression indique que plusieurs personnes acceptent une décision.'],
['Partager les frais signifie…',['تقاسم التكاليف','دفع شخص واحد كل شيء','إلغاء المصروفات'],'تقاسم التكاليف','Partager indique une répartition entre plusieurs personnes.'],
['Confirmer sa présence signifie…',['تأكيد الحضور','تغيير المكان','طلب دعوة جديدة'],'تأكيد الحضور','La personne indique qu’elle viendra.'],
['Chacun signifie…',['كل شخص','شخص واحد محدد','لا أحد'],'كل شخص','Chacun désigne chaque personne d’un groupe.']
]),
L(85, "Partager les tâches à la maison", [
['faire la vaisselle','يغسل الأطباق'],['passer l’aspirateur','يكنس بالمكنسة الكهربائية'],['faire la lessive','يغسل الملابس'],['ranger sa chambre','يرتب غرفته'],['sortir les poubelles','يخرج القمامة'],['mettre la table','يجهز المائدة'],['à tour de rôle','بالتناوب'],['se répartir les tâches','يتقاسم المهام']
], [
['Nous faisons la vaisselle à tour de rôle.','نغسل الأطباق بالتناوب.'],['Mon frère sort les poubelles chaque soir.','يخرج أخي القمامة كل مساء.'],['Il faut se répartir les tâches équitablement.','يجب تقاسم المهام بعدل.'],['Je passe l’aspirateur pendant qu’elle fait la lessive.','أكنس بالمكنسة الكهربائية بينما تغسل هي الملابس.']
], [
['À tour de rôle signifie…',['بالتناوب','في الوقت نفسه دائماً','مرة واحدة سنوياً'],'بالتناوب','Les personnes effectuent la tâche l’une après l’autre.'],
['Faire la lessive signifie…',['غسل الملابس','غسل الأطباق','تنظيف النوافذ'],'غسل الملابس','La lessive concerne le lavage des vêtements.'],
['Se répartir les tâches signifie…',['تقسيم المهام بين الأشخاص','إلغاء المهام','تكرار مهمة واحدة'],'تقسيم المهام بين الأشخاص','Répartir signifie distribuer entre plusieurs personnes.'],
['Sortir les poubelles signifie…',['إخراج القمامة','شراء سلة جديدة','تنظيف الثلاجة'],'إخراج القمامة','On sort les poubelles pour les déposer au lieu de collecte.']
]),
L(86, "Parler de ses méthodes pour apprendre", [
['apprendre par cœur','يحفظ عن ظهر قلب'],['prendre des notes','يدون ملاحظات'],['relire un texte','يعيد قراءة نص'],['s’entraîner à l’oral','يتدرب شفهياً'],['faire une erreur','يرتكب خطأ'],['corriger ses fautes','يصحح أخطاءه'],['progresser à son rythme','يتقدم وفق وتيرته'],['retenir une expression','يتذكر تعبيراً']
], [
['Je prends des notes pendant le cours.','أدون ملاحظات أثناء الدرس.'],['Il vaut mieux s’entraîner à l’oral chaque jour.','من الأفضل التدرب شفهياً كل يوم.'],['Je relis le texte pour retenir les nouvelles expressions.','أعيد قراءة النص لتذكر التعبيرات الجديدة.'],['Faire des erreurs aide parfois à progresser.','يساعد ارتكاب الأخطاء أحياناً على التقدم.']
], [
['Apprendre par cœur signifie…',['الحفظ عن ظهر قلب','القراءة بسرعة','ترجمة كل كلمة'],'الحفظ عن ظهر قلب','On mémorise exactement une information.'],
['Prendre des notes signifie…',['تدوين ملاحظات','حذف فقرة','طرح سؤال فقط'],'تدوين ملاحظات','On écrit les informations importantes pour les retrouver.'],
['À son rythme signifie…',['وفق وتيرته الخاصة','بسرعة الآخرين دائماً','دون خطة'],'وفق وتيرته الخاصة','Chaque personne avance à une vitesse qui lui convient.'],
['Retenir une expression signifie…',['تذكر تعبير','تغيير معنى التعبير','نسيان التعبير'],'تذكر تعبير','Retenir signifie garder en mémoire.']
]),
L(87, "Parler de ses horaires et de sa disponibilité", [
['un horaire flexible','جدول مرن'],['être de service','يكون في مناوبة العمل'],['une pause déjeuner','استراحة الغداء'],['commencer plus tôt','يبدأ أبكر'],['finir plus tard','ينهي في وقت متأخر'],['échanger un jour de travail','يبدل يوم عمل'],['être libre après','يكون متفرغاً بعد'],['convenir à quelqu’un','يناسب شخصاً']
], [
['Mon horaire est flexible le mercredi.','جدولي مرن يوم الأربعاء.'],['Je suis de service jusqu’à dix-huit heures.','أنا في مناوبة العمل حتى السادسة مساءً.'],['Est-ce que cet horaire vous convient ?','هل يناسبكم هذا الموعد؟'],['Je peux commencer plus tôt et finir plus tôt.','يمكنني البدء أبكر والانتهاء أبكر.']
], [
['Un horaire flexible permet…',['تغيير وقت العمل ضمن شروط','ألا يعمل أبداً','يصل دون إبلاغ'],'تغيير وقت العمل ضمن شروط','Flexible signifie qu’on peut adapter les horaires.'],
['Être de service signifie…',['أن يكون في مناوبة العمل','أن يكون في إجازة','أن يكون عميلاً'],'أن يكون في مناوبة العمل','La personne est prévue pour travailler à ce moment-là.'],
['«Cela vous convient ?» demande…',['هل يناسبكم؟','هل فهمتم؟','هل انتهى؟'],'هل يناسبكم؟','Convenir à signifie être adapté à une personne.'],
['Une pause déjeuner est…',['استراحة الغداء','اجتماع صباحي','نهاية الأسبوع'],'استراحة الغداء','C’est le moment de pause autour du repas de midi.']
]),
L(88, "Faire une réclamation à propos d’un service", [
['un service insatisfaisant','خدمة غير مرضية'],['un rendez-vous manqué','موعد لم يتم'],['attendre longtemps','ينتظر طويلاً'],['un problème de réservation','مشكلة في الحجز'],['demander un geste commercial','يطلب تعويضاً أو تسوية تجارية'],['expliquer calmement','يشرح بهدوء'],['une réponse rapide','رد سريع'],['résoudre un problème','يحل مشكلة']
], [
['Je souhaite signaler un service insatisfaisant.','أرغب في الإبلاغ عن خدمة غير مرضية.'],['J’ai attendu longtemps, mais personne n’est venu.','انتظرت طويلاً، لكن لم يأت أحد.'],['Pourriez-vous m’aider à résoudre ce problème ?','هل يمكنكم مساعدتي في حل هذه المشكلة؟'],['Je vous remercie de me donner une réponse rapide.','أشكركم على تزويدي برد سريع.']
], [
['Insatisfaisant signifie…',['غير مرضٍ','ممتاز','مجاني'],'غير مرضٍ','Le service ne répond pas aux attentes.'],
['Résoudre un problème signifie…',['حل مشكلة','تجاهل مشكلة','تأجيل كل الحلول'],'حل مشكلة','Résoudre veut dire trouver une solution.'],
['Expliquer calmement signifie…',['الشرح بهدوء','رفع الصوت','رفض الاستماع'],'الشرح بهدوء','Calmement indique une manière tranquille de parler.'],
['Un geste commercial peut être…',['تعويضاً أو تخفيضاً','موعداً طبياً','وثيقة سفر'],'تعويضاً أو تخفيضاً','C’est une mesure proposée pour satisfaire un client.']
]),
L(89, "Comprendre les règles dans les lieux publics", [
['il est interdit de','يُمنع'],['il est obligatoire de','من الإلزامي'],['respecter la file d’attente','يحترم طابور الانتظار'],['garder le silence','يلتزم الصمت'],['défense de fumer','ممنوع التدخين'],['un espace réservé','مساحة مخصصة'],['laisser sa place','يترك مقعده'],['suivre les indications','يتبع الإرشادات']
], [
['Il est interdit de stationner devant cette entrée.','يُمنع الوقوف أمام هذا المدخل.'],['Il est obligatoire de présenter un billet.','من الإلزامي إبراز تذكرة.'],['Merci de respecter la file d’attente.','يرجى احترام طابور الانتظار.'],['Cet espace est réservé aux familles.','هذه المساحة مخصصة للعائلات.']
], [
['Quelle tournure formule une interdiction générale ?',['منعاً','اقتراحاً','تفضيلاً'],'منعاً','La structure indique qu’une action n’est pas autorisée.'],
['«Il est obligatoire de» exprime…',['إلزاماً','اختياراً','احتمالاً ضعيفاً'],'إلزاماً','Obligatoire indique une règle à respecter.'],
['Une file d’attente est…',['طابور انتظار','مخرج طوارئ','مكتب استقبال'],'طابور انتظار','Les personnes attendent les unes derrière les autres.'],
['Un espace réservé est…',['مكان مخصص لفئة معينة','مكان مغلق نهائياً','مكان بلا قواعد'],'مكان مخصص لفئة معينة','Réservé indique que l’espace est destiné à certains usagers.']
]),
L(90, "Préparer un programme pour le week-end", [
['une activité en plein air','نشاط في الهواء الطلق'],['consulter la météo','يتحقق من الطقس'],['réserver à l’avance','يحجز مسبقاً'],['un budget limité','ميزانية محدودة'],['une solution de rechange','خيار بديل'],['annuler en cas de pluie','يلغي في حالة المطر'],['se retrouver à','يلتقي في'],['profiter du temps libre','يستمتع بوقت الفراغ']
], [
['Nous allons consulter la météo avant de partir.','سنتحقق من الطقس قبل المغادرة.'],['Avec notre budget limité, nous choisirons une activité gratuite.','بميزانيتنا المحدودة سنختار نشاطاً مجانياً.'],['Il vaut mieux réserver à l’avance pour le musée.','من الأفضل الحجز مسبقاً للمتحف.'],['Si le temps change, nous avons une solution de rechange.','إذا تغير الطقس، لدينا خيار بديل.']
], [
['Une activité en plein air se déroule…',['في الهواء الطلق','داخل قاعة مغلقة','ليلاً فقط'],'في الهواء الطلق','Plein air signifie à l’extérieur.'],
['Une solution de rechange est…',['خيار بديل','حل نهائي إلزامي','فاتورة'],'خيار بديل','Elle remplace le plan initial si nécessaire.'],
['Réserver à l’avance signifie…',['الحجز مسبقاً','الحجز بعد الوصول','إلغاء الحجز'],'الحجز مسبقاً','À l’avance indique que l’action est faite avant le moment prévu.'],
['Profiter du temps libre signifie…',['الاستمتاع بوقت الفراغ','العمل طوال الوقت','تأجيل العطلة'],'الاستمتاع بوقت الفراغ','Profiter de signifie tirer un avantage agréable de quelque chose.']
]),

L(91, "Parler de la santé et prendre un rendez-vous", [
['un cabinet médical','عيادة طبية'],['un médecin généraliste','طبيب عام'],['prendre rendez-vous','يحجز موعداً'],['un symptôme','عَرَض'],['avoir mal à','يشعر بألم في'],['une ordonnance','وصفة طبية'],['se reposer','يستريح'],['un traitement','علاج']
], [
['Je voudrais prendre rendez-vous avec un médecin généraliste.','أود حجز موعد مع طبيب عام.'],['J’ai mal à la gorge depuis hier.','أشعر بألم في الحلق منذ الأمس.'],['Après l’examen, le médecin a expliqué le traitement à suivre.','شرح الطبيب العلاج الذي ينبغي اتباعه بعد الفحص.'],['Il faut se reposer pendant quelques jours.','يجب الراحة لبضعة أيام.']
], [
['Un symptôme est…',['عَرَض','موعد','دواء'],'عَرَض','Un symptôme est un signe qui peut indiquer un problème de santé.'],
['Dans le parcours médical, quel document précise le traitement prescrit ?',['وصفة طبية','بطاقة هوية','facture'],'وصفة طبية','Le médecin peut rédiger une ordonnance pour un traitement.'],
['Quelle expression décrit une douleur ressentie dans la gorge ?',['الشعور بألم في الحلق','الشعور بالجوع','الشعور بالبرد'],'الشعور بألم في الحلق','Avoir mal à indique une douleur dans une partie du corps.'],
['Un médecin généraliste est…',['طبيباً عاماً','صيدلياً','ممرضاً مدرسياً'],'طبيباً عاماً','Il prend en charge les problèmes de santé courants.']
]),
L(92, "Comprendre les consignes et les notices", [
['une consigne','تعليمات'],['une notice','نشرة إرشادات'],['lire attentivement','يقرأ بعناية'],['respecter une dose','يلتزم بجرعة'],['un avertissement','تحذير'],['avant utilisation','قبل الاستعمال'],['tenir hors de portée','يُبقي بعيداً عن متناول'],['en cas de besoin','عند الحاجة']
], [
['Lisez attentivement la notice avant utilisation.','اقرأ النشرة بعناية قبل الاستعمال.'],['Il est important de respecter les consignes.','من المهم الالتزام بالتعليمات.'],['Un avertissement signale un risque possible.','يشير التحذير إلى خطر محتمل.'],['Gardez ce produit hors de portée des enfants.','أبقوا هذا المنتج بعيداً عن متناول الأطفال.']
], [
['Une notice contient…',['إرشادات ومعلومات','des billets','une invitation'],'إرشادات ومعلومات','Une notice explique comment utiliser un produit ou un appareil.'],
['Un avertissement sert à…',['التنبيه إلى خطر','annoncer une fête','décrire un paysage'],'التنبيه إلى خطر','Il attire l’attention sur un danger ou une précaution.'],
['«Lire attentivement» signifie…',['القراءة بعناية','القراءة بسرعة دون فهم','الكتابة من الذاكرة'],'القراءة بعناية','Attentivement indique qu’il faut faire attention aux détails.'],
['«Hors de portée» signifie…',['بعيداً عن متناول','قريباً من','à côté de'],'بعيداً عن متناول','L’objet doit être placé là où la personne concernée ne peut pas l’atteindre.']
]),
L(93, "Faire une réservation et modifier ses plans", [
['une réservation','حجز'],['confirmer une réservation','يؤكد حجزاً'],['modifier une date','يغير تاريخاً'],['une disponibilité','توفر'],['une chambre double','غرفة مزدوجة'],['un acompte','دفعة مقدمة'],['des frais supplémentaires','رسوم إضافية'],['annuler sans frais','يلغي دون رسوم']
], [
['Je voudrais confirmer ma réservation pour deux nuits.','أود تأكيد حجزي لليلتين.'],['Avez-vous une chambre double disponible vendredi ?','هل لديكم غرفة مزدوجة متاحة يوم الجمعة؟'],['Est-il possible de modifier la date d’arrivée ?','هل من الممكن تغيير تاريخ الوصول؟'],['L’annulation est gratuite jusqu’à trois jours avant l’arrivée.','الإلغاء مجاني حتى ثلاثة أيام قبل الوصول.']
], [
['Une disponibilité indique…',['وجود مكان أو موعد متاح','سعراً نهائياً','une adresse'],'وجود مكان أو موعد متاح','Disponible signifie qu’un service ou une place peut être obtenu.'],
['Un acompte est…',['دفعة مقدمة','المبلغ المسترد دائماً','رسوم de nettoyage'],'دفعة مقدمة','C’est une somme payée avant le règlement final.'],
['«Modifier une date» signifie…',['تغيير تاريخ','تأكيد السعر','إلغاء كل الخدمات'],'تغيير تاريخ','Modifier signifie changer quelque chose.'],
['«Sans frais» signifie…',['دون رسوم','مع ضريبة إضافية','بعد الدفع فقط'],'دون رسوم','Frais désigne ici les coûts supplémentaires.']
]),
L(94, "Décrire un objet et expliquer son fonctionnement", [
['un appareil','جهاز'],['un bouton','زر'],['un écran tactile','شاشة لمس'],['brancher','يوصل بالكهرباء'],['allumer','يشغّل'],['éteindre','يطفئ'],['fonctionner correctement','يعمل بصورة صحيحة'],['un mode d’emploi','دليل استخدام']
], [
['Pour allumer l’appareil, appuyez sur ce bouton.','لتشغيل الجهاز، اضغط على هذا الزر.'],['Il faut brancher le câble avant de démarrer.','يجب توصيل الكابل قبل التشغيل.'],['L’écran tactile ne fonctionne plus correctement.','لم تعد شاشة اللمس تعمل بصورة صحيحة.'],['Le mode d’emploi explique les différentes fonctions.','يشرح دليل الاستخدام الوظائف المختلفة.']
], [
['Un écran tactile réagit…',['للمس','للرائحة','للصوت فقط'],'للمس','On utilise le doigt pour sélectionner des éléments sur cet écran.'],
['«Brancher» signifie…',['توصيل بالكهرباء','إطفاء الجهاز','nettoyer l’écran'],'توصيل بالكهرباء','Brancher consiste à connecter un appareil à une source électrique ou à un câble.'],
['«Éteindre» est le contraire de…',['allumer','ouvrir','réparer'],'allumer','Allumer met en marche ; éteindre arrête l’appareil.'],
['Un mode d’emploi sert à…',['شرح طريقة الاستخدام','vendre un appareil','garantir un prix'],'شرح طريقة الاستخدام','Il présente les étapes et les fonctions d’un appareil.']
]),
L(95, "Parler de l’environnement et des gestes quotidiens", [
['trier les déchets','يفرز النفايات'],['recycler le papier','يعيد تدوير الورق'],['économiser l’eau','يوفر الماء'],['réduire sa consommation','يقلل استهلاكه'],['les transports en commun','وسائل النقل العام'],['un sac réutilisable','كيس قابل لإعادة الاستخدام'],['la pollution','التلوث'],['protéger la nature','يحمي الطبيعة']
], [
['Nous compostons les épluchures et séparons le verre.','نحوّل بقايا الطعام إلى سماد ونفصل الزجاج.'],['Prendre le bus permet de réduire l’usage de la voiture.','يساعد ركوب الحافلة على تقليل استخدام السيارة.'],['Je prends des bocaux pour acheter certains produits en vrac.','أحمل أوعية لشراء بعض المنتجات دون تغليف.'],['Économiser l’eau est un geste simple pour protéger la nature.','توفير الماء سلوك بسيط لحماية الطبيعة.']
], [
['Trier les déchets signifie…',['فرز النفايات','خلط كل النفايات','brûler les déchets'],'فرز النفايات','Trier consiste à séparer les déchets selon leur catégorie.'],
['Un sac réutilisable peut être…',['استخدامه مرات عديدة','utilisé une seule fois','jeté avant les courses'],'استخدامه مرات عديدة','Réutilisable signifie qu’on peut l’utiliser de nouveau.'],
['Les transports en commun comprennent…',['الحافلات والقطارات العامة','السيارات privées uniquement','les vélos personnels'],'الحافلات والقطارات العامة','Ils sont accessibles à plusieurs voyageurs.'],
['Réduire sa consommation signifie…',['تقليل الاستهلاك','acheter davantage','gaspiller plus'],'تقليل الاستهلاك','Réduire veut dire diminuer une quantité.']
]),
L(96, "Exprimer une possibilité, une obligation et un conseil", [
['il est possible de','من الممكن أن'],['il faut','يجب'],['on devrait','ينبغي لنا'],['il vaut mieux','من الأفضل'],['avoir le droit de','يحق له أن'],['être obligé de','يكون مضطراً إلى'],['éviter de','يتجنب أن'],['je te conseille de','أنصحك أن']
], [
['Il est possible de payer par carte.','من الممكن الدفع بالبطاقة.'],['Il faut présenter une pièce d’identité.','يجب إبراز وثيقة هوية.'],['On devrait vérifier les horaires avant de partir.','ينبغي أن نتحقق من المواعيد قبل المغادرة.'],['Je te conseille de réserver à l’avance.','أنصحك بالحجز مسبقاً.']
], [
['«Il faut» exprime…',['ضرورة أو إلزاماً','une préférence','un souvenir'],'ضرورة أو إلزاماً','Il faut introduit une nécessité.'],
['«On devrait» sert souvent à donner…',['نصيحة','un ordre passé','une date'],'نصيحة','Le conditionnel devrait permet de formuler un conseil.'],
['Quelle expression indique qu’une action est autorisée ?',['يحق له أن','يُمنع من','يُجبر على'],'يحق له أن','Cette expression indique une permission ou un droit.'],
['«Éviter de» signifie…',['تجنب القيام بـ','commencer immédiatement','être obligé de'],'تجنب القيام بـ','Éviter consiste à ne pas faire quelque chose.']
]),
L(97, "Raconter un incident et expliquer ce qui s’est passé", [
['un incident','حادث أو واقعة'],['se produire','يقع أو يحدث'],['tomber en panne','يتعطل'],['perdre ses affaires','يفقد أغراضه'],['prévenir quelqu’un','يبلغ شخصاً'],['demander de l’aide','يطلب المساعدة'],['heureusement','لحسن الحظ'],['finalement','في نهاية المطاف']
], [
['Un incident s’est produit dans le train.','وقعت حادثة في القطار.'],['Mon téléphone est tombé en panne pendant le voyage.','تعطل هاتفي أثناء الرحلة.'],['J’ai prévenu le responsable dès mon arrivée.','أبلغت المسؤول فور وصولي.'],['Heureusement, quelqu’un m’a aidé à retrouver mon sac.','لحسن الحظ ساعدني شخص في العثور على حقيبتي.']
], [
['Tomber en panne signifie…',['يتعطل','يُشحن بالكامل','يُباع'],'يتعطل','Cette expression décrit un appareil ou un véhicule qui ne fonctionne plus.'],
['Prévenir quelqu’un signifie…',['إبلاغ شخص','تجاهل شخص','انتظار شخص'],'إبلاغ شخص','Prévenir signifie informer à l’avance ou signaler un événement.'],
['Heureusement exprime…',['الارتياح أو الحظ الجيد','la colère','une obligation'],'الارتياح أو الحظ الجيد','L’adverbe introduit un élément positif dans une situation.'],
['Un incident est…',['واقعة غير متوقعة','un rendez-vous régulier','un projet de vacances'],'واقعة غير متوقعة','Un incident est un événement inhabituel, souvent problématique.']
]),
L(98, "Comprendre un message et transmettre une information", [
['un message vocal','رسالة صوتية'],['laisser un message','يترك رسالة'],['transmettre une information','ينقل معلومة'],['un destinataire','مستلم الرسالة'],['un expéditeur','مرسل الرسالة'],['être joignable','يمكن الاتصال به'],['rappeler plus tard','يعاود الاتصال لاحقاً'],['un numéro de contact','رقم للتواصل']
], [
['Je vous laisse un message car vous ne répondez pas.','أترك لكم رسالة لأنكم لا تردون.'],['Pouvez-vous transmettre cette information à Nadia ?','هل يمكنكم نقل هذه المعلومة إلى نادية؟'],['Le destinataire recevra une notification.','سيتلقى مستلم الرسالة إشعاراً.'],['Je serai joignable après quinze heures.','سأكون متاحاً للاتصال بعد الثالثة.']
], [
['Un destinataire est…',['مستلم الرسالة','مرسل الرسالة','موظف الاستقبال'],'مستلم الرسالة','Le destinataire reçoit le message.'],
['Un expéditeur est…',['مرسل الرسالة','الشخص الذي يستلمها','le lieu de rendez-vous'],'مرسل الرسالة','L’expéditeur envoie le message.'],
['Être joignable signifie…',['إمكانية الاتصال به','أن يكون مسافراً دائماً','أن يكون غير متاح'],'إمكانية الاتصال به','Une personne joignable peut être contactée.'],
['Rappeler plus tard signifie…',['معاودة الاتصال لاحقاً','إرسال رسالة أولى','تغيير رقم الهاتف'],'معاودة الاتصال لاحقاً','Rappeler signifie téléphoner de nouveau.']
]),
L(99, "Préparer un entretien ou une rencontre", [
['un entretien','مقابلة'],['se présenter','يعرّف بنفسه'],['une expérience professionnelle','خبرة مهنية'],['un point fort','نقطة قوة'],['un objectif','هدف'],['poser une question','يطرح سؤالاً'],['faire bonne impression','يترك انطباعاً جيداً'],['se renseigner sur','يستفسر عن']
], [
['Je prépare quelques exemples de mon expérience professionnelle.','أجهز بعض الأمثلة من خبرتي المهنية.'],['Présentez-vous en quelques phrases, s’il vous plaît.','عرّف بنفسك في بضع جمل من فضلك.'],['L’un de mes points forts est le travail en équipe.','إحدى نقاط قوتي هي العمل ضمن فريق.'],['Je voudrais me renseigner sur les missions du poste.','أود الاستفسار عن مهام الوظيفة.']
], [
['Un point fort est…',['نقطة قوة','un défaut obligatoire','une adresse'],'نقطة قوة','Un point fort est une qualité ou une compétence positive.'],
['Se renseigner sur signifie…',['الاستفسار عن','ignorer','annuler'],'الاستفسار عن','Se renseigner consiste à chercher des informations.'],
['Une expérience professionnelle concerne…',['الخبرة في العمل','les vacances scolaires','la météo'],'الخبرة في العمل','Elle désigne les activités et compétences acquises dans le travail.'],
['Faire bonne impression signifie…',['ترك انطباع جيد','arriver en retard','refuser de parler'],'ترك انطباع جيد','L’expression décrit l’image positive que l’on donne aux autres.']
]),
L(100, "Réviser les acquis et communiquer dans des situations courantes", [
['réviser une leçon','يراجع درساً'],['mettre en pratique','يطبق عملياً'],['une situation courante','موقف يومي شائع'],['s’exprimer clairement','يعبر بوضوح'],['demander une précision','يطلب توضيحاً'],['reformuler une phrase','يعيد صياغة جملة'],['faire le bilan','يقيّم الحصيلة'],['continuer à progresser','يواصل التقدم']
], [
['Je révise la leçon avant de faire les exercices.','أراجع الدرس قبل أداء التمارين.'],['Il est utile de mettre en pratique les expressions apprises.','من المفيد تطبيق التعبيرات التي تعلمناها عملياً.'],['Pouvez-vous reformuler votre question, s’il vous plaît ?','هل يمكنكم إعادة صياغة سؤالكم من فضلكم؟'],['À la fin du niveau, nous faisons le bilan de nos progrès.','في نهاية المستوى نقيّم حصيلة تقدمنا.']
], [
['Mettre en pratique signifie…',['التطبيق العملي','mémoriser sans utiliser','supprimer'],'التطبيق العملي','On utilise concrètement ce qu’on a appris.'],
['Demander une précision signifie…',['طلب توضيح','donner un ordre','changer de sujet'],'طلب توضيح','Une précision apporte un détail qui rend une information plus claire.'],
['Reformuler une phrase consiste à…',['إعادة صياغتها','la répéter sans changement uniquement','la supprimer'],'إعادة صياغتها','Reformuler signifie exprimer la même idée autrement.'],
['À la fin d’un parcours, que signifie faire le bilan ?',['تقييم الحصيلة','commencer sans regarder','oublier les résultats'],'تقييم الحصيلة','Faire le bilan consiste à examiner les résultats et les progrès.']
])



);
})();
