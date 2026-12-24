(function () {
'use strict';

/* LUGHAT GLOBAL — Français B1
   Foundation batch 001–010. French remains unpublished until A1–C1 and runtime integration are complete. */
window.LESSONS_B1 = [];
const L = (n, t, w, s, c) => ({
  id: 'fr-b1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

window.LESSONS_B1.push(

L(1, "Les pronoms relatifs simples : qui, que et où", [
['un collègue','زميل عمل'],['un quartier','حيّ'],['un dossier','ملف'],['une réunion','اجتماع'],['un projet','مشروع'],['un endroit','مكان'],['une personne','شخص'],['un document','مستند']
], [
['La collègue qui travaille avec moi parle trois langues.','الزميلة التي تعمل معي تتحدث ثلاث لغات.'],['Le dossier que tu as envoyé est complet.','الملف الذي أرسلته مكتمل.'],['Voici le café où nous nous sommes rencontrés.','هذا هو المقهى الذي التقينا فيه.'],['C’est une personne qui sait résoudre les problèmes.','إنه شخص يعرف كيف يحل المشكلات.']
], [
['Dans «La collègue qui travaille», «qui» remplace…',['الفاعل','المفعول به','المكان'],'الفاعل','Qui reprend le sujet du verbe qui suit.'],
['Dans «Le dossier que tu as envoyé», «que» remplace…',['المفعول به','الفاعل','الزمن'],'المفعول به','Que reprend le complément direct du verbe envoyer.'],
['«Où» peut introduire…',['مكاناً أو زمناً','سبباً فقط','نتيجة فقط'],'مكاناً أو زمناً','Où peut renvoyer à un lieu ou à un moment.'],
['Choisissez la phrase correcte.',['Le projet qui commence demain est important.','Le projet que commence demain est important.','Le projet où commence demain est important.'],'Le projet qui commence demain est important.','Le projet est le sujet du verbe commencer : on utilise qui.']
]),
L(2, "Imparfait et passé composé dans un récit", [
['autrefois','في الماضي'],['à ce moment-là','في تلك اللحظة'],['pendant que','بينما'],['soudain','فجأة'],['un souvenir','ذكرى'],['un événement','حدث'],['avoir lieu','يقع أو يُقام'],['se rendre compte','يدرك']
], [
['Quand j’étais étudiant, je prenais le bus tous les jours.','عندما كنت طالباً، كنت أستقل الحافلة كل يوم.'],['Hier, je marchais dans la rue quand il a commencé à pleuvoir.','بالأمس كنت أمشي في الشارع عندما بدأ المطر.'],['Pendant que nous parlions, le directeur est arrivé.','بينما كنا نتحدث، وصل المدير.'],['Je me suis rendu compte que j’avais oublié mon portefeuille.','أدركت أنني نسيت محفظتي.']
], [
['L’imparfait sert souvent à décrire…',['عادة أو خلفية في الماضي','un événement bref et terminé uniquement','une action future'],'عادة أو خلفية في الماضي','L’imparfait présente une habitude, une description ou une action en cours dans le passé.'],
['Le passé composé sert souvent à présenter…',['حدثاً محدداً ومكتملًا','وصفاً مستمراً فقط','عادة متكررة في الطفولة'],'حدثاً محدداً ومكتملًا','Le passé composé fait avancer le récit avec un événement délimité.'],
['Dans «Je lisais quand il a téléphoné», l’appel est…',['حدثاً وقع أثناء فعل مستمر','عادة يومية','وصفاً للمكان'],'حدثاً وقع أثناء فعل مستمر','L’imparfait décrit l’action en cours ; le passé composé indique l’événement qui survient.'],
['«Se rendre compte» signifie…',['يدرك أو ينتبه إلى','يستعد للسفر','يطلب الإذن'],'يدرك أو ينتبه إلى','Cette expression signifie prendre conscience de quelque chose.']
]),
L(3, "Le futur simple pour parler de projets et de prévisions", [
['prévoir','يتوقع أو يخطط'],['un objectif','هدف'],['une étape','مرحلة'],['à long terme','على المدى الطويل'],['probablement','على الأرجح'],['d’ici quelques années','خلال بضع سنوات'],['réussir','ينجح'],['s’améliorer','يتحسن']
], [
['L’année prochaine, nous ouvrirons un nouveau bureau.','في العام المقبل سنفتتح مكتباً جديداً.'],['Les transports publics seront probablement plus rapides.','من المرجح أن تصبح وسائل النقل العام أسرع.'],['Je terminerai cette formation avant le mois de juin.','سأنهي هذا التدريب قبل شهر يونيو.'],['Avec de la pratique, ton français s’améliorera.','مع الممارسة، ستتحسن لغتك الفرنسية.']
], [
['Le futur simple exprime principalement…',['حدثاً مستقبلياً أو توقعاً','une habitude passée','une action déjà terminée'],'حدثاً مستقبلياً أو توقعاً','Le futur simple situe une action après le moment où l’on parle.'],
['Quelle est la forme correcte de «nous» avec ouvrir au futur ?',['nous ouvrirons','nous ouvrions','nous avons ouvert'],'nous ouvrirons','Le futur simple de ouvrir est j’ouvrirai, tu ouvriras, nous ouvrirons.'],
['«À long terme» signifie…',['على المدى الطويل','في اللحظة نفسها','في الماضي البعيد'],'على المدى الطويل','L’expression parle d’une période étendue dans le futur.'],
['«Probablement» indique…',['احتمالاً كبيراً دون يقين كامل','une certitude absolue','une interdiction'],'احتمالاً كبيراً دون يقين كامل','Probablement marque une prévision plausible, mais pas certaine.']
]),
L(4, "Le conditionnel présent pour demander poliment et conseiller", [
['pourriez-vous','هل يمكنكم'],['j’aimerais','أود'],['à votre place','لو كنت مكانكم'],['il serait préférable de','من الأفضل أن'],['une demande','طلب'],['un renseignement','معلومة'],['un conseil','نصيحة'],['une possibilité','إمكانية']
], [
['Pourriez-vous m’envoyer les informations par courriel ?','هل يمكنكم إرسال المعلومات إليّ بالبريد الإلكتروني؟'],['J’aimerais réserver une table pour quatre personnes.','أود حجز طاولة لأربعة أشخاص.'],['À votre place, je comparerais les deux offres.','لو كنت مكانكم لقارنت بين العرضين.'],['Il serait préférable de confirmer avant vendredi.','من الأفضل التأكيد قبل يوم الجمعة.']
], [
['Le conditionnel dans «Pourriez-vous… ?» sert à…',['تلطيف الطلب وجعله مهذباً','إعطاء أمر مباشر','raconter le passé'],'تلطيف الطلب وجعله مهذباً','Le conditionnel rend une demande moins directe.'],
['«J’aimerais» exprime…',['رغبة بأدب','une obligation','une action passée'],'رغبة بأدب','J’aimerais est une formulation polie de je veux.'],
['«À votre place» introduit généralement…',['نصيحة أو اقتراحاً','une date précise','une description physique'],'نصيحة أو اقتراحاً','Cette expression permet de proposer ce qu’on ferait dans la situation de l’autre.'],
['Quelle phrase est la plus polie ?',['Pourriez-vous répéter, s’il vous plaît ?','Répète maintenant !','Tu répètes.'],'Pourriez-vous répéter, s’il vous plaît ?','La question au conditionnel et la formule s’il vous plaît adoucissent la demande.']
]),
L(5, "Exprimer la cause et la conséquence", [
['à cause de','بسبب'],['grâce à','بفضل'],['puisque','بما أن'],['comme','لأن أو بما أن'],['donc','لذلك'],['par conséquent','وبناءً على ذلك'],['entraîner','يؤدي إلى'],['avoir pour résultat','تكون نتيجته']
], [
['Le match a été annulé à cause de la pluie.','أُلغيت المباراة بسبب المطر.'],['Grâce à tes explications, j’ai compris le problème.','بفضل شروحاتك فهمت المشكلة.'],['Puisque le magasin est fermé, nous reviendrons demain.','بما أن المتجر مغلق، سنعود غداً.'],['Il y avait beaucoup de circulation, donc nous sommes arrivés en retard.','كانت حركة المرور كثيفة، لذلك وصلنا متأخرين.']
], [
['«À cause de» introduit généralement…',['سبباً ذا نتيجة سلبية أو محايدة','une conséquence','une comparaison'],'سبباً ذا نتيجة سلبية أو محايدة','À cause de présente la raison d’une situation, souvent négative.'],
['«Grâce à» présente généralement…',['سبباً إيجابياً أو مساعداً','une interdiction','une opposition'],'سبباً إيجابياً أو مساعداً','Grâce à met en valeur un élément qui a permis un résultat positif.'],
['Dans «Il pleuvait, donc nous sommes restés», «donc» introduit…',['النتيجة','السبب','الشرط'],'النتيجة','Donc relie une situation à sa conséquence.'],
['«Par conséquent» peut remplacer…',['donc','malgré','pendant que'],'donc','Par conséquent est un connecteur de conséquence.']
]),
L(6, "Exprimer son opinion et nuancer un argument", [
['à mon sens','من وجهة نظري'],['je suis persuadé que','أنا مقتنع بأن'],['il me semble que','يبدو لي أن'],['cependant','ومع ذلك'],['en revanche','في المقابل'],['dans une certaine mesure','إلى حد ما'],['un avantage','ميزة'],['un inconvénient','عيب']
], [
['À mon sens, le télétravail offre davantage de flexibilité.','من وجهة نظري، يوفر العمل عن بعد مرونة أكبر.'],['Il me semble que cette solution mérite d’être étudiée.','يبدو لي أن هذا الحل يستحق الدراسة.'],['Le trajet est plus long ; en revanche, le billet coûte moins cher.','الرحلة أطول، لكن التذكرة أقل تكلفة في المقابل.'],['Je suis d’accord dans une certaine mesure, cependant il faut considérer le budget.','أوافق إلى حد ما، ومع ذلك يجب مراعاة الميزانية.']
], [
['«À mon sens» introduit…',['رأياً شخصياً','une conséquence certaine','une obligation'],'رأياً شخصياً','Cette expression annonce le point de vue de la personne.'],
['«En revanche» sert à…',['تقديم فكرة مقابلة','présenter une cause','indiquer une date'],'تقديم فكرة مقابلة','En revanche met en contraste deux informations.'],
['«Dans une certaine mesure» permet de…',['تقييد الرأي وعدم إطلاقه','exprimer un refus total','donner un ordre'],'تقييد الرأي وعدم إطلاقه','L’expression montre un accord ou une affirmation partielle.'],
['Un inconvénient est…',['عيب أو جانب سلبي','ميزة إضافية','une solution'],'عيب أو جانب سلبي','Un inconvénient est un aspect défavorable.']
]),
L(7, "Rapporter les paroles et transmettre un message", [
['annoncer que','يعلن أن'],['expliquer que','يوضح أن'],['demander si','يسأل عما إذا'],['prévenir que','يحذر أو يبلغ أن'],['un discours','خطاب'],['une déclaration','تصريح'],['selon lui','بحسب رأيه'],['rapporter des propos','ينقل كلاماً']
], [
['La responsable a annoncé que la réunion commencerait à neuf heures.','أعلنت المسؤولة أن الاجتماع سيبدأ في التاسعة.'],['Il m’a demandé si j’avais reçu le document.','سألني عما إذا كنت قد استلمت المستند.'],['Elle a expliqué qu’elle ne pouvait pas venir.','أوضحت أنها لا تستطيع الحضور.'],['Selon lui, le projet sera terminé en juillet.','بحسب رأيه، سينتهي المشروع في يوليو.']
], [
['«Demander si» introduit généralement…',['سؤالاً غير مباشر بنعم أو لا','une question avec pourquoi uniquement','un ordre'],'سؤالاً غير مباشر بنعم أو لا','Si introduit une interrogation indirecte fermée.'],
['Dans le discours indirect, les paroles sont…',['منقولة داخل جملة أخرى','toujours répétées mot pour mot','transformées en question directe'],'منقولة داخل جملة أخرى','Le discours indirect rapporte le contenu sans reproduire nécessairement les mots exacts.'],
['«Selon lui» signifie…',['بحسب رأيه','à cause de lui','à côté de lui'],'بحسب رأيه','Selon introduit ici le point de vue d’une personne.'],
['Quelle phrase rapporte une question indirecte ?',['Elle demande si le train est à l’heure.','Elle demande : «Le train est-il à l’heure ?»','Le train est à l’heure.'],'Elle demande si le train est à l’heure.','La proposition introduite par si dépend du verbe demander.']
]),
L(8, "Les pronoms y et en dans la conversation", [
['y penser','يفكر في ذلك'],['en parler','يتحدث عن ذلك'],['s’y rendre','يذهب إلى هناك'],['en avoir besoin','يحتاج إلى ذلك'],['un sujet','موضوع'],['une destination','وجهة'],['une quantité','كمية'],['un remplacement','بديل']
], [
['Tu vas à la bibliothèque ? Oui, j’y vais après le travail.','هل ستذهب إلى المكتبة؟ نعم، سأذهب إليها بعد العمل.'],['Tu as des questions ? Oui, j’en ai deux.','هل لديك أسئلة؟ نعم، لدي سؤالان.'],['Nous pensons à ce projet et nous y travaillons.','نفكر في هذا المشروع ونعمل عليه.'],['Elle parle de son voyage parce qu’elle en est contente.','تتحدث عن رحلتها لأنها سعيدة بها.']
], [
['Le pronom «y» remplace souvent…',['مكملاً يبدأ بـ à أو مكاناً','un complément introduit par de uniquement','une personne sujet'],'مكملاً يبدأ بـ à أو مكاناً','Y remplace notamment un lieu ou un complément introduit par à.'],
['Le pronom «en» remplace souvent…',['مكملاً يبدأ بـ de أو كمية','un lieu introduit par à uniquement','le sujet de la phrase'],'مكملاً يبدأ بـ de أو كمية','En reprend un complément introduit par de ou une quantité.'],
['Dans «J’en ai deux», «en» reprend…',['الاسم الذي يدل عليه السياق','le verbe avoir','la personne qui parle'],'الاسم الذي يدل عليه السياق','En évite de répéter le nom déjà mentionné ; deux précise la quantité.'],
['Dans «J’y vais», «y» peut remplacer…',['إلى المكان المذكور','la personne mentionnée','une quantité'],'إلى المكان المذكور','Y reprend ici le complément de lieu à la bibliothèque.']
]),
L(9, "Les hypothèses avec si : situations possibles", [
['si jamais','إذا حدث أن'],['à condition que','بشرط أن'],['au cas où','في حال'],['une condition','شرط'],['une possibilité','احتمال'],['prévoir une solution','يجهز حلاً'],['sinon','وإلا'],['dépendre de','يعتمد على']
], [
['Si tu as le temps, nous visiterons le musée.','إذا كان لديك وقت، فسنزور المتحف.'],['Au cas où le train serait annulé, prends le bus.','في حال إلغاء القطار، استقل الحافلة.'],['Tu peux participer à condition de t’inscrire avant lundi.','يمكنك المشاركة بشرط التسجيل قبل الاثنين.'],['Dépêche-toi, sinon nous manquerons le début du film.','أسرع، وإلا سنفوت بداية الفيلم.']
], [
['Dans «Si tu as le temps, nous irons», le présent après si exprime…',['شرطاً ممكناً','une action passée','une certitude passée'],'شرطاً ممكناً','La structure si + présent peut être suivie du futur pour une condition réalisable.'],
['«Sinon» signifie…',['وإلا','بفضل ذلك','في الوقت نفسه'],'وإلا','Sinon présente une autre conséquence si l’action n’est pas réalisée.'],
['«À condition de» introduit…',['شرطاً','une conséquence déjà réalisée','une comparaison'],'شرطاً','Cette expression précise ce qui doit être respecté.'],
['«Au cas où» présente…',['احتمالاً ينبغي الاستعداد له','une certitude','un souvenir'],'احتمالاً ينبغي الاستعداد له','Au cas où introduit une éventualité.']
]),
L(10, "Construire un récit cohérent avec des connecteurs", [
['tout d’abord','بادئ ذي بدء'],['ensuite','بعد ذلك'],['entre-temps','في هذه الأثناء'],['par la suite','لاحقاً'],['enfin','أخيراً'],['alors que','بينما أو في حين أن'],['malgré cela','على الرغم من ذلك'],['en conclusion','في الختام']
], [
['Tout d’abord, nous avons défini les objectifs du projet.','بادئ ذي بدء حددنا أهداف المشروع.'],['Entre-temps, l’équipe préparait les documents nécessaires.','في هذه الأثناء كان الفريق يجهز المستندات اللازمة.'],['Malgré cela, nous avons respecté la date prévue.','على الرغم من ذلك، التزمنا بالتاريخ المحدد.'],['En conclusion, cette expérience nous a beaucoup appris.','في الختام، علمتنا هذه التجربة الكثير.']
], [
['«Entre-temps» indique…',['حدثاً يقع في الفترة نفسها','une conclusion','une opposition définitive'],'حدثاً يقع في الفترة نفسها','Entre-temps situe une action pendant qu’une autre période ou action se déroule.'],
['«Malgré cela» exprime…',['مقابلة أو تعارضاً مع ما سبق','une cause simple','une chronologie initiale'],'مقابلة أو تعارضاً مع ما سبق','L’expression introduit un résultat qui contraste avec la situation précédente.'],
['«En conclusion» sert à…',['إنهاء العرض وتلخيصه','commencer un récit','présenter une condition'],'إنهاء العرض وتلخيصه','Ce connecteur annonce la conclusion d’un raisonnement ou d’un texte.'],
['«Par la suite» signifie…',['لاحقاً','قبل ذلك','في الوقت نفسه'],'لاحقاً','Par la suite indique un moment ultérieur.']
])
,

L(11, "La voix passive au présent et au passé", [
['être construit','يُبنى'],['être organisé','يُنظّم'],['être publié','يُنشر'],['un règlement','لائحة أو نظام'],['une décision','قرار'],['un bâtiment','مبنى'],['une enquête','تحقيق أو استطلاع'],['un résultat','نتيجة']
], [
['Le nouveau centre est construit près de la gare.','يُبنى المركز الجديد بالقرب من محطة القطار.'],['La réunion a été organisée par les étudiants.','نُظّم الاجتماع بواسطة الطلاب.'],['Les résultats seront publiés demain.','ستُنشر النتائج غداً.'],['Cette décision a été prise après une longue discussion.','اتُخذ هذا القرار بعد نقاش طويل.']
], [
['La voix passive met souvent l’accent sur…',['الفعل أو المتأثر بالفعل','الشخص الذي يتحدث فقط','الزمن دون الفعل'],'الفعل أو المتأثر بالفعل','La voix passive place le sujet qui subit l’action au premier plan.'],
['Quelle phrase est à la voix passive ?',['Le rapport a été publié hier.','Le journaliste a publié le rapport.','Le journaliste publiera le rapport.'],'Le rapport a été publié hier.','Le sujet rapport reçoit l’action de publier.'],
['Dans «a été organisée», le temps est…',['passé composé passif','présent actif','futur simple'],'passé composé passif','La forme combine l’auxiliaire être au passé composé et le participe passé.'],
['Le complément introduit par «par» indique souvent…',['من قام بالفعل','مكان الحدث دائماً','سبباً زمنياً'],'من قام بالفعل','Dans une phrase passive, par peut introduire l’agent.']
]),
L(12, "Le plus-que-parfait pour situer un événement antérieur", [
['déjà','بالفعل'],['avant de partir','قبل المغادرة'],['un retard','تأخير'],['rater','يفوّت'],['s’apercevoir','يلاحظ أو يدرك'],['un rendez-vous','موعد'],['un imprévu','أمر غير متوقع'],['à temps','في الوقت المناسب']
], [
['Quand je suis arrivé, le film avait déjà commencé.','عندما وصلت، كان الفيلم قد بدأ بالفعل.'],['Elle avait oublié son passeport avant de partir.','كانت قد نسيت جواز سفرها قبل المغادرة.'],['Nous avions réservé une table, mais le restaurant était fermé.','كنا قد حجزنا طاولة، لكن المطعم كان مغلقاً.'],['Il s’est aperçu qu’il avait pris le mauvais bus.','لاحظ أنه كان قد استقل الحافلة الخطأ.']
], [
['Le plus-que-parfait exprime…',['حدثاً وقع قبل حدث آخر في الماضي','une action future','une habitude actuelle'],'حدثاً وقع قبل حدث آخر في الماضي','Il marque l’antériorité par rapport à un autre moment passé.'],
['Dans «Le train était parti quand nous sommes arrivés», quel événement est antérieur ?',['مغادرة القطار','وصولنا','كلاهما في المستقبل'],'مغادرة القطار','Était parti est au plus-que-parfait et précède sommes arrivés.'],
['Le plus-que-parfait se forme avec…',['imparfait de avoir ou être + participe passé','présent + infinitif','futur + participe présent'],'imparfait de avoir ou être + participe passé','L’auxiliaire est conjugué à l’imparfait.'],
['«S’apercevoir» signifie…',['يلاحظ أو يدرك','يقرر السفر','يطلب المساعدة'],'يلاحظ أو يدرك','S’apercevoir de quelque chose signifie le remarquer ou en prendre conscience.']
]),
L(13, "Le gérondif pour exprimer la manière et la simultanéité", [
['en travaillant','أثناء العمل'],['en apprenant','أثناء التعلم'],['en traversant','أثناء العبور'],['un comportement','سلوك'],['une habitude','عادة'],['améliorer','يحسّن'],['éviter','يتجنب'],['simultanément','في الوقت نفسه']
], [
['On apprend du vocabulaire en lisant régulièrement.','نتعلم المفردات من خلال القراءة بانتظام.'],['Elle a répondu au téléphone en conduisant.','ردت على الهاتف أثناء القيادة.'],['En comparant les offres, nous avons trouvé un meilleur prix.','بمقارنة العروض وجدنا سعراً أفضل.'],['Il a amélioré son accent en écoutant des podcasts.','حسّن لكنته بالاستماع إلى البودكاست.']
], [
['Le gérondif se forme généralement avec…',['en + participe présent','avoir + participe passé','de + infinitif'],'en + participe présent','Le gérondif utilise la préposition en suivie du participe présent.'],
['Dans «Elle apprend en pratiquant», le gérondif exprime…',['الطريقة','الملكية','المستقبل'],'الطريقة','Il précise comment elle apprend.'],
['Le gérondif peut indiquer deux actions…',['متزامنتين','إحداهما مستحيلة','وقعتا في المستقبل'],'متزامنتين','Il peut montrer que deux actions se déroulent en même temps.'],
['«En comparant les offres» signifie…',['عند مقارنة العروض','قبل إنشاء العروض','دون رؤية العروض'],'عند مقارنة العروض','Le gérondif présente ici l’action qui accompagne le résultat.']
]),
L(14, "Les pronoms compléments indirects et leur place", [
['lui répondre','يرد عليه أو عليها'],['leur téléphoner','يتصل بهم'],['un destinataire','متلقٍ'],['un interlocuteur','طرف في المحادثة'],['faire confiance à','يثق بـ'],['parler à','يتحدث إلى'],['écrire à','يكتب إلى'],['rendre service à','يقدم خدمة لـ']
], [
['Je lui ai répondu dès que j’ai reçu son message.','رددت عليه فور استلام رسالته.'],['Nous leur téléphonerons après la réunion.','سنتصل بهم بعد الاجتماع.'],['Tu peux lui faire confiance.','يمكنك أن تثق به.'],['Elle leur a écrit pour confirmer les détails.','كتبت إليهم لتأكيد التفاصيل.']
], [
['Le pronom «lui» remplace généralement…',['à + une personne au singulier','à + un lieu','de + une quantité'],'à + une personne au singulier','Lui remplace un complément indirect désignant une personne au singulier.'],
['Le pronom «leur» est utilisé pour…',['عدة أشخاص','شخص واحد فقط','مكان واحد'],'عدة أشخاص','Leur remplace un complément indirect pluriel.'],
['Dans «Je lui parle», le pronom se place…',['قبل le verbe conjugué','après le nom','à la fin de la phrase'],'قبل le verbe conjugué','Le pronom complément précède normalement le verbe conjugué.'],
['«Faire confiance à quelqu’un» signifie…',['يثق بشخص','يطلب من شخص المغادرة','ينتظر شخصاً'],'يثق بشخص','L’expression signifie croire en la fiabilité d’une personne.']
]),
L(15, "Les pronoms relatifs dont et lequel", [
['dont','الذي منه أو التي عنه'],['lequel','أيّ واحد أو الذي'],['auquel','الذي إليه'],['duquel','الذي منه'],['un sujet de discussion','موضوع نقاش'],['une proposition','مقترح'],['un partenaire','شريك'],['une référence','مرجع']
], [
['C’est un sujet dont nous avons déjà parlé.','هذا موضوع سبق أن تحدثنا عنه.'],['Voici le document auquel je fais référence.','هذا هو المستند الذي أشير إليه.'],['La collègue avec laquelle je travaille est très organisée.','الزميلة التي أعمل معها منظمة جداً.'],['Le projet duquel il est responsable avance bien.','المشروع الذي هو مسؤول عنه يتقدم جيداً.']
], [
['«Dont» remplace généralement un complément introduit par…',['de','à','sur uniquement'],'de','Dont reprend un complément construit avec la préposition de.'],
['«Avec laquelle» s’accorde avec…',['اسماً مؤنثاً مفرداً','un nom masculin pluriel','un verbe'],'اسماً مؤنثاً مفرداً','Laquelle prend le genre et le nombre de son antécédent.'],
['Dans «le sujet dont je parle», «dont» remplace…',['de ce sujet','à ce sujet','sur ce sujet'],'de ce sujet','On dit parler de quelque chose ; dont reprend le complément en de.'],
['«Auquel» correspond à…',['à + lequel','de + lequel','avec + lequel'],'à + lequel','Auquel est la contraction de à et lequel.']
]),
L(16, "Exprimer le regret et l’hypothèse irréelle dans le passé", [
['j’aurais dû','كان ينبغي لي'],['si j’avais su','لو كنت أعلم'],['regretter','يندم'],['une occasion manquée','فرصة ضائعة'],['un choix','اختيار'],['une conséquence','نتيجة'],['malheureusement','للأسف'],['revenir sur une décision','يعيد النظر في قرار']
], [
['J’aurais dû vérifier l’adresse avant de partir.','كان ينبغي أن أتحقق من العنوان قبل المغادرة.'],['Si j’avais su, je serais venu plus tôt.','لو كنت أعلم، لجئت أبكر.'],['Elle regrette de ne pas avoir accepté l’offre.','هي تندم على عدم قبول العرض.'],['Nous aurions pu éviter ce problème avec plus de temps.','كان بإمكاننا تجنب هذه المشكلة لو توفر وقت أكثر.']
], [
['«J’aurais dû» exprime…',['ندماً أو واجباً لم يتحقق في الماضي','une certitude future','une habitude actuelle'],'ندماً أو واجباً لم يتحقق في الماضي','Le conditionnel passé avec dû exprime souvent un reproche ou un regret.'],
['La structure «Si j’avais su, je serais venu» exprime…',['فرضية غير واقعة في الماضي','une condition réelle actuelle','une promesse'],'فرضية غير واقعة في الماضي','Si + plus-que-parfait peut être suivi du conditionnel passé pour une hypothèse passée irréelle.'],
['«Une occasion manquée» est…',['فرصة ضائعة','une invitation confirmée','un résultat attendu'],'فرصة ضائعة','C’est une possibilité qui n’a pas été saisie.'],
['«Regretter» signifie…',['يندم','يوافق','يتوقع'],'يندم','Regretter exprime une tristesse ou une insatisfaction liée à un choix.']
]),
L(17, "Exprimer la concession et l’opposition", [
['bien que','رغم أن'],['même si','حتى لو'],['malgré','على الرغم من'],['tandis que','بينما أو في حين'],['pourtant','ومع ذلك'],['une contradiction','تناقض'],['un point de vue','وجهة نظر'],['reconnaître','يعترف أو يقر']
], [
['Bien qu’il soit fatigué, il continue à travailler.','رغم أنه متعب، فإنه يواصل العمل.'],['Même si le trajet est long, nous prendrons le train.','حتى لو كانت الرحلة طويلة، سنستقل القطار.'],['Malgré les difficultés, le projet a avancé.','على الرغم من الصعوبات، تقدم المشروع.'],['Elle préfère la ville, tandis que son frère choisit la campagne.','هي تفضل المدينة، بينما يختار أخوها الريف.']
], [
['«Bien que» est généralement suivi du…',['subjonctif','futur simple','infinitif sans sujet toujours'],'subjonctif','Bien que introduit une concession et demande normalement le subjonctif.'],
['«Malgré» est suivi directement de…',['اسم أو groupe nominal','une phrase conjuguée complète','un infinitif conjugué'],'اسم أو groupe nominal','Malgré est une préposition qui introduit un nom ou un groupe nominal.'],
['«Tandis que» peut exprimer…',['مقابلة بين فكرتين','une conséquence obligatoire','une date'],'مقابلة بين فكرتين','Tandis que met ici deux situations en contraste.'],
['«Même si» exprime…',['تنازلاً أو شرطاً لا يمنع النتيجة','une cause certaine','une interdiction'],'تنازلاً أو شرطاً لا يمنع النتيجة','Même si introduit une situation qui ne change pas le résultat annoncé.']
]),
L(18, "Exprimer le but et l’intention", [
['afin de','بهدف أن'],['dans le but de','بغرض'],['pour que','لكي'],['de façon à','على نحو يسمح بـ'],['un objectif précis','هدف محدد'],['une démarche','إجراء أو مسعى'],['atteindre','يحقق أو يصل إلى'],['faciliter','يسهّل']
], [
['Nous avons créé ce guide afin de faciliter les démarches.','أنشأنا هذا الدليل لتسهيل الإجراءات.'],['Je répète la consigne pour que tout le monde comprenne.','أكرر التعليمات لكي يفهم الجميع.'],['Elle suit une formation dans le but de changer de métier.','تتابع تدريباً بهدف تغيير مهنتها.'],['Le formulaire est simplifié de façon à réduire les erreurs.','تم تبسيط الاستمارة على نحو يقلل الأخطاء.']
], [
['«Afin de» est suivi de…',['infinitif','subjonctif conjugué','passé composé'],'infinitif','Afin de exprime le but et se construit avec un infinitif.'],
['«Pour que» est normalement suivi du…',['subjonctif','futur antérieur','nom seul'],'subjonctif','Pour que introduit une proposition de but avec un verbe au subjonctif.'],
['«Atteindre un objectif» signifie…',['تحقيق هدف','تجنب هدف','تغيير الماضي'],'تحقيق هدف','Atteindre signifie parvenir à un résultat visé.'],
['Le but répond à la question…',['لماذا نفعل ذلك؟','متى حدث ذلك؟','من فعل ذلك؟'],'لماذا نفعل ذلك؟','Le but exprime l’intention ou le résultat recherché.']
]),
L(19, "Le discours indirect au passé et la concordance des temps", [
['il a affirmé que','أكد أن'],['elle a précisé que','أوضحت أن'],['un témoignage','شهادة'],['un événement précédent','حدث سابق'],['la veille','في اليوم السابق'],['le lendemain','في اليوم التالي'],['un changement de temps','تغير في الزمن'],['rapporter une information','ينقل معلومة']
], [
['Il a dit qu’il avait terminé le rapport.','قال إنه كان قد أنهى التقرير.'],['Elle a expliqué qu’elle viendrait le lendemain.','أوضحت أنها ستأتي في اليوم التالي.'],['Le témoin a précisé qu’il avait vu la voiture la veille.','أوضح الشاهد أنه رأى السيارة في اليوم السابق.'],['Ils ont annoncé que le magasin fermerait plus tôt.','أعلنوا أن المتجر سيغلق أبكر.']
], [
['La concordance des temps sert à…',['تناسق الأزمنة في الكلام المنقول','décrire une personne','former le pluriel'],'تناسق الأزمنة في الكلام المنقول','Elle adapte le temps du verbe lorsque le verbe introducteur est au passé.'],
['Dans un récit au passé, «demain» peut devenir…',['le lendemain','la veille','maintenant'],'le lendemain','Le lendemain situe le jour suivant par rapport au moment passé.'],
['«Il avait terminé» est au…',['plus-que-parfait','présent','futur simple'],'plus-que-parfait','Cette forme indique une action antérieure à un autre moment passé.'],
['«La veille» signifie…',['في اليوم السابق','في اليوم التالي','في اللحظة نفسها'],'في اليوم السابق','La veille est le jour qui précède un moment de référence.']
]),
L(20, "Rédiger une réclamation claire et structurée", [
['un dysfonctionnement','خلل في التشغيل'],['une commande','طلب شراء'],['un remboursement','استرداد المبلغ'],['un échange','استبدال'],['joindre une preuve','يرفق دليلاً'],['décrire les faits','يصف الوقائع'],['un délai raisonnable','مهلة معقولة'],['une solution adaptée','حل مناسب']
], [
['Je vous écris au sujet d’un dysfonctionnement de l’appareil.','أكتب إليكم بخصوص خلل في الجهاز.'],['Vous trouverez en pièce jointe une copie de la facture.','ستجدون مرفقاً نسخة من الفاتورة.'],['Je souhaiterais obtenir un remboursement ou un échange.','أود الحصول على استرداد للمبلغ أو استبدال.'],['Je vous remercie de me proposer une solution dans un délai raisonnable.','أشكركم على اقتراح حل خلال مهلة معقولة.']
], [
['Un dysfonctionnement est…',['خلل في عمل جهاز أو خدمة','une amélioration','une réservation'],'خلل في عمل جهاز أو خدمة','Le mot désigne un problème dans le fonctionnement.'],
['«En pièce jointe» signifie…',['في المرفقات','في عنوان الرسالة','في نهاية المكالمة'],'في المرفقات','La pièce jointe est un fichier ajouté au courriel.'],
['Une réclamation bien structurée doit…',['عرض الوقائع والطلب بوضوح','insulter le destinataire','éviter toute précision'],'عرض الوقائع والطلب بوضوح','Une demande claire expose le problème, les éléments utiles et la solution souhaitée.'],
['«Un délai raisonnable» est…',['مهلة مناسبة ومعقولة','un délai impossible','une absence de date'],'مهلة مناسبة ومعقولة','Raisonnable signifie adapté aux circonstances.']
])
,

L(21, "Le subjonctif après les expressions de nécessité et de sentiment", [
['il faut que','من الضروري أن'],['il est essentiel que','من الأساسي أن'],['je souhaite que','أتمنى أن'],['je suis heureux que','أنا سعيد بأن'],['il est dommage que','من المؤسف أن'],['une nécessité','ضرورة'],['un souhait','أمنية'],['un sentiment','شعور']
], [
['Il faut que nous trouvions une solution rapidement.','من الضروري أن نجد حلاً بسرعة.'],['Je souhaite que tu réussisses ton examen.','أتمنى أن تنجح في امتحانك.'],['Elle est heureuse que son équipe ait gagné.','هي سعيدة بأن فريقها قد فاز.'],['Il est essentiel que chacun participe.','من الأساسي أن يشارك الجميع.']
], [
['«Il faut que» est suivi normalement du…',['subjonctif','futur simple','infinitif passé'],'subjonctif','Il faut que exprime une nécessité et introduit le subjonctif.'],
['Quelle forme complète «Il faut que vous…» ?',['fassiez attention','faites attention','faire attention'],'fassiez attention','Le subjonctif de faire avec vous est fassiez.'],
['«Je suis heureux que» introduit…',['شعوراً أو حكماً شخصياً','une certitude scientifique neutre','une date'],'شعوراً أو حكماً شخصياً','Les expressions de sentiment sont suivies du subjonctif.'],
['Le subjonctif exprime souvent…',['الإرادة أو الشعور أو الضرورة','une action passée certaine uniquement','une quantité'],'الإرادة أو الشعور أو الضرورة','Il apparaît après des expressions de volonté, de sentiment, de doute ou de nécessité.']
]),
L(22, "Les verbes suivis de prépositions et de l’infinitif", [
['décider de','يقرر أن'],['réussir à','ينجح في'],['essayer de','يحاول أن'],['s’occuper de','يهتم بـ'],['participer à','يشارك في'],['renoncer à','يتخلى عن'],['avoir envie de','يرغب في'],['être chargé de','يكون مسؤولاً عن']
], [
['Nous avons décidé de reporter la réunion.','قررنا تأجيل الاجتماع.'],['Elle a réussi à résoudre le problème.','نجحت في حل المشكلة.'],['Il essaie de comprendre les nouvelles règles.','يحاول فهم القواعد الجديدة.'],['Je m’occupe de préparer les documents.','أتولى إعداد المستندات.']
], [
['«Réussir à» est suivi de…',['infinitif','subjonctif obligatoire','nom sans préposition'],'infinitif','Réussir à + infinitif exprime le fait de parvenir à faire quelque chose.'],
['Quelle construction est correcte ?',['décider de partir','décider à partir','décider partir'],'décider de partir','Le verbe décider se construit ici avec de avant l’infinitif.'],
['«Renoncer à» signifie…',['يتخلى عن','يبدأ في','يؤكد على'],'يتخلى عن','Renoncer à signifie abandonner un projet ou une possibilité.'],
['«S’occuper de» signifie…',['يتولى أو يهتم بـ','يتجاهل','يؤجل دون سبب'],'يتولى أو يهتم بـ','Cette expression indique une responsabilité ou une attention portée à quelque chose.']
]),
L(23, "Les connecteurs pour structurer une argumentation", [
['d’une part','من ناحية'],['d’autre part','ومن ناحية أخرى'],['en outre','علاوة على ذلك'],['de plus','بالإضافة إلى ذلك'],['néanmoins','مع ذلك'],['en effet','في الواقع'],['par ailleurs','فضلاً عن ذلك'],['en somme','خلاصة القول']
], [
['D’une part, cette solution est économique ; d’autre part, elle est facile à utiliser.','من ناحية، هذا الحل اقتصادي؛ ومن ناحية أخرى، يسهل استخدامه.'],['En outre, le service est disponible le week-end.','علاوة على ذلك، الخدمة متاحة في عطلة نهاية الأسبوع.'],['Le projet est ambitieux ; néanmoins, il reste réalisable.','المشروع طموح؛ ومع ذلك لا يزال قابلاً للتنفيذ.'],['En somme, les avantages sont plus nombreux que les inconvénients.','خلاصة القول، المزايا أكثر من العيوب.']
], [
['«D’une part… d’autre part» sert à…',['عرض جانبين من الموضوع','exprimer une date','donner un ordre'],'عرض جانبين من الموضوع','Cette structure organise une présentation en deux aspects.'],
['«En outre» ajoute…',['معلومة أو حجة إضافية','une opposition obligatoire','une conclusion finale'],'معلومة أو حجة إضافية','En outre est un connecteur d’addition.'],
['«Néanmoins» exprime…',['تعارضاً أو تحفظاً','une cause','une quantité'],'تعارضاً أو تحفظاً','Néanmoins introduit une nuance ou une opposition.'],
['«En somme» introduit…',['خلاصة','un exemple initial','une condition'],'خلاصة','En somme résume les idées principales.']
]),
L(24, "Exprimer la probabilité, le doute et la certitude", [
['il est probable que','من المحتمل أن'],['il se peut que','قد يكون'],['je doute que','أشك في أن'],['être certain que','متأكد من أن'],['apparemment','على ما يبدو'],['sans doute','على الأرجح'],['une hypothèse','فرضية'],['une preuve','دليل']
], [
['Il est probable que le magasin ferme plus tôt aujourd’hui.','من المحتمل أن يغلق المتجر أبكر اليوم.'],['Je doute qu’il connaisse déjà la réponse.','أشك في أنه يعرف الإجابة بالفعل.'],['Apparemment, le vol a été retardé.','على ما يبدو، تأخرت الرحلة.'],['Nous sommes certains que les documents sont complets.','نحن متأكدون من أن المستندات مكتملة.']
], [
['«Je doute que» est normalement suivi du…',['subjonctif','futur simple uniquement','infinitif sans sujet'],'subjonctif','Le doute déclenche généralement l’emploi du subjonctif.'],
['«Être certain que» exprime…',['يقيناً','شكاً','une interdiction'],'يقيناً','Cette expression affirme une certitude et se construit normalement à l’indicatif.'],
['«Apparemment» signifie…',['على ما يبدو','بالتأكيد المطلق','على الرغم من'],'على ما يبدو','Apparemment présente une information selon les apparences ou les indices disponibles.'],
['Une preuve est…',['دليل','احتمال ضعيف','رغبة'],'دليل','Une preuve permet d’établir ou de soutenir un fait.']
]),
L(25, "Les expressions de quantité et les proportions", [
['la plupart de','معظم'],['une minorité de','أقلية من'],['un tiers de','ثلث'],['la moitié de','نصف'],['la totalité de','كامل'],['une quantité importante','كمية كبيرة'],['environ','حوالي'],['près de','قرابة']
], [
['La plupart des participants sont arrivés à l’heure.','وصل معظم المشاركين في الوقت المحدد.'],['Un tiers des employés travaille à distance.','يعمل ثلث الموظفين عن بعد.'],['Près de la moitié des réponses sont correctes.','قرابة نصف الإجابات صحيحة.'],['La totalité du budget a été utilisée.','استُخدمت الميزانية بالكامل.']
], [
['«La plupart de» signifie…',['معظم','قليل جداً من','لا شيء من'],'معظم','L’expression désigne la majorité d’un ensemble.'],
['«Un tiers» représente…',['ثلثاً','نصفاً','ربعاً'],'ثلثاً','Un tiers correspond à une partie sur trois.'],
['«Environ» indique…',['تقريباً','بالضبط دائماً','أقل من صفر'],'تقريباً','Environ introduit une estimation.'],
['«La totalité» désigne…',['الكامل أو المجموع كله','جزءاً صغيراً','نصف الكمية'],'الكامل أو المجموع كله','La totalité correspond à l’ensemble sans exception.']
]),
L(26, "Les pronoms démonstratifs et les comparaisons", [
['celui-ci','هذا'],['celle-là','تلك'],['ceux qui','أولئك الذين'],['celles dont','أولئك اللواتي'],['le même que','نفس الذي'],['un modèle','طراز أو نموذج'],['une différence','اختلاف'],['un choix similaire','اختيار مشابه']
], [
['Ce modèle est moins cher que celui que nous avons vu hier.','هذا الطراز أقل سعراً من الذي رأيناه أمس.'],['Je préfère cette proposition à celle-là.','أفضل هذا الاقتراح على ذلك.'],['Ceux qui arrivent tôt pourront choisir leur place.','أولئك الذين يصلون مبكراً سيتمكنون من اختيار مقاعدهم.'],['Les solutions dont nous parlons sont similaires.','الحلول التي نتحدث عنها متشابهة.']
], [
['«Celui-ci» remplace…',['اسماً مذكراً مفرداً','اسم مؤنث جمعاً','فعلاً'],'اسماً مذكراً مفرداً','Celui-ci est un pronom démonstratif masculin singulier.'],
['«Celles-là» correspond à…',['اسم مؤنث جمع','اسم مذكر مفرد','فعل في الماضي'],'اسم مؤنث جمع','Celles reprend un nom féminin pluriel.'],
['Les pronoms démonstratifs servent à…',['تجنب تكرار الاسم والإشارة إليه','exprimer le futur','indiquer une cause'],'تجنب تكرار الاسم والإشارة إليه','Ils remplacent un nom déjà connu et permettent de désigner un élément.'],
['Dans «celui que nous avons vu», «que» introduit…',['جملة صلة','une cause','une condition'],'جملة صلة','Que relie le pronom démonstratif à une proposition relative.']
]),
L(27, "Exprimer les changements et les évolutions", [
['augmenter','يزداد'],['diminuer','ينخفض'],['se développer','يتطور'],['se transformer','يتحول'],['une tendance','اتجاه أو نزعة'],['une évolution','تطور'],['progressivement','تدريجياً'],['au fil du temps','مع مرور الوقت']
], [
['Le nombre de visiteurs a augmenté cette année.','ازداد عدد الزوار هذا العام.'],['Les habitudes de consommation se transforment progressivement.','تتحول عادات الاستهلاك تدريجياً.'],['Au fil du temps, le quartier s’est développé.','تطور الحي مع مرور الوقت.'],['Cette tendance devrait continuer dans les prochaines années.','من المتوقع أن يستمر هذا الاتجاه في السنوات المقبلة.']
], [
['«Diminuer» signifie…',['ينخفض أو يقل','يزداد','يبقى ثابتاً'],'ينخفض أو يقل','Diminuer signifie devenir moins important ou moins nombreux.'],
['«Au fil du temps» indique…',['مع مرور الوقت','قبل البداية','في لحظة واحدة'],'مع مرور الوقت','L’expression présente une évolution sur une période.'],
['Une tendance est…',['اتجاهاً أو نمطاً عاماً','une erreur isolée','un rendez-vous'],'اتجاهاً أو نمطاً عاماً','Une tendance est une direction générale observée.'],
['«Progressivement» signifie…',['تدريجياً','فجأة','بلا تغيير'],'تدريجياً','Progressivement indique un changement par étapes.']
]),
L(28, "Présenter un problème et proposer des solutions", [
['un obstacle','عائق'],['une difficulté','صعوبة'],['une mesure','إجراء'],['mettre en place','يطبق أو ينشئ'],['une amélioration','تحسين'],['résoudre','يحل'],['tenir compte de','يأخذ في الحسبان'],['une priorité','أولوية']
], [
['Le principal obstacle est le manque de temps.','العائق الرئيسي هو نقص الوقت.'],['Nous devons mettre en place une solution durable.','يجب أن نطبق حلاً مستداماً.'],['Cette mesure tient compte des besoins des habitants.','يراعي هذا الإجراء احتياجات السكان.'],['Une meilleure organisation pourrait résoudre une partie du problème.','يمكن لتنظيم أفضل أن يحل جزءاً من المشكلة.']
], [
['Mettre en place une mesure signifie…',['تطبيق إجراء أو إنشاؤه','إلغاء كل الخطط','تأجيل القرار فقط'],'تطبيق إجراء أو إنشاؤه','Mettre en place signifie organiser ou commencer à appliquer quelque chose.'],
['«Tenir compte de» signifie…',['أخذ شيء في الحسبان','تجاهله','الاعتراض عليه دائماً'],'أخذ شيء في الحسبان','L’expression signifie considérer un élément dans une décision.'],
['Un obstacle est…',['عائق','نتيجة نهائية','مكافأة'],'عائق','Un obstacle empêche ou ralentit une action.'],
['Une solution durable vise à…',['الاستمرار على المدى الطويل','être utilisée une seule minute','créer un nouveau problème'],'الاستمرار على المدى الطويل','Durable signifie qui peut continuer dans le temps.']
]),
L(29, "Comprendre les annonces et les informations publiques", [
['un communiqué','بيان رسمي'],['une annonce officielle','إعلان رسمي'],['une mise à jour','تحديث'],['un usager','مستخدم خدمة عامة'],['un accès temporaire','دخول مؤقت'],['être reporté','يؤجل'],['être maintenu','يبقى قائماً'],['des travaux','أعمال صيانة أو إنشاء']
], [
['La mairie a publié un communiqué concernant les travaux.','نشرت البلدية بياناً بشأن أعمال الصيانة.'],['L’accès au bâtiment sera temporairement limité.','سيكون الدخول إلى المبنى محدوداً مؤقتاً.'],['La réunion est maintenue malgré le changement de salle.','سيظل الاجتماع قائماً رغم تغيير القاعة.'],['Le service sera interrompu pendant deux heures.','ستتوقف الخدمة لمدة ساعتين.']
], [
['Un communiqué est…',['بياناً رسمياً أو إعلامياً','une conversation privée','un reçu de paiement'],'بياناً رسمياً أو إعلامياً','Un communiqué transmet une information à un public.'],
['«Être maintenu» signifie…',['يبقى قائماً','يُلغى','يُنسى'],'يبقى قائماً','Maintenir signifie conserver ou garder en vigueur.'],
['«Temporairement» signifie…',['مؤقتاً','نهائياً','بشكل دائم'],'مؤقتاً','Temporaire indique une durée limitée.'],
['Un usager est…',['مستخدم خدمة أو مرفق','الموظف الذي يعلن فقط','صاحب المبنى دائماً'],'مستخدم خدمة أو مرفق','Un usager utilise un service public ou un équipement.']
]),
L(30, "Préparer et présenter un exposé structuré", [
['une introduction','مقدمة'],['un développement','عرض أو متن'],['une conclusion','خاتمة'],['un support visuel','وسيلة بصرية'],['illustrer un propos','يدعم فكرة بمثال'],['un plan détaillé','خطة مفصلة'],['prendre la parole','يتحدث أمام الآخرين'],['s’adresser au public','يخاطب الجمهور']
], [
['Je commencerai par une courte introduction.','سأبدأ بمقدمة قصيرة.'],['Un graphique permet d’illustrer les résultats.','يسمح الرسم البياني بتوضيح النتائج.'],['Il est utile de suivre un plan détaillé.','من المفيد اتباع خطة مفصلة.'],['Pour conclure, je résumerai les idées principales.','في الختام، سألخص الأفكار الرئيسية.']
], [
['Un exposé structuré comprend généralement…',['مقدمة وعرضاً وخاتمة','une liste de mots sans ordre','une conclusion uniquement'],'مقدمة وعرضاً وخاتمة','Une présentation organisée guide le public du sujet vers les conclusions.'],
['Illustrer un propos signifie…',['توضيح فكرة بمثال أو صورة','cacher une information','changer de sujet'],'توضيح فكرة بمثال أو صورة','Illustrer rend une idée plus claire grâce à un exemple ou un support.'],
['«Prendre la parole» signifie…',['التحدث أمام الآخرين','écouter sans intervenir','écrire un rapport'],'التحدث أمام الآخرين','L’expression signifie commencer à parler dans un groupe ou devant un public.'],
['Une conclusion sert à…',['تلخيص الأفكار وإنهاء العرض','introduire un nouveau sujet sans lien','présenter les salutations initiales'],'تلخيص الأفكار وإنهاء العرض','La conclusion clôt l’exposé et rappelle les points essentiels.']
]),

L(31, "Le discours indirect au présent et au passé", [
['rapporter des propos','ينقل كلاماً'],['affirmer que','يؤكد أن'],['préciser que','يوضح أن'],['annoncer que','يعلن أن'],['demander si','يسأل ما إذا'],['un témoignage','شهادة أو إفادة'],['selon lui','بحسب قوله'],['un compte rendu','محضر أو تقرير موجز']
], [
['Elle affirme qu’elle connaît déjà la procédure.','تؤكد أنها تعرف الإجراء بالفعل.'],['Il a expliqué qu’il avait perdu son dossier.','شرح أنه كان قد أضاع ملفه.'],['Le responsable a annoncé que le service serait fermé.','أعلن المسؤول أن الخدمة ستكون مغلقة.'],['La journaliste demande si les témoins sont disponibles.','تسأل الصحفية ما إذا كان الشهود متاحين.']
], [
['«Elle dit : “Je suis prête”» devient…',['Elle dit qu’elle est prête.','Elle dit qu’elle était prête hier.','Elle dit si elle est prête.'],'Elle dit qu’elle est prête.','Au discours indirect au présent, le présent reste généralement au présent.'],
['Après «Il a expliqué que», on emploie souvent…',['un temps adapté au décalage temporel','toujours le présent sans changement','uniquement l’impératif'],'un temps adapté au décalage temporel','Quand le verbe introducteur est au passé, les temps peuvent se décaler selon le contexte.'],
['«Demander si» sert à rapporter…',['سؤالاً مغلقاً','un ordre direct','une comparaison'],'سؤالاً مغلقاً','Si introduit une question indirecte à réponse oui ou non.'],
['Un compte rendu est…',['تقرير موجز عما جرى','une invitation personnelle','une promesse'],'تقرير موجز عما جرى','Un compte rendu restitue les faits ou les échanges de manière organisée.']
]),
L(32, "La voix passive dans les informations et les rapports", [
['être publié','يُنشر'],['être annoncé','يُعلن عنه'],['être organisé','يُنظّم'],['être remplacé','يُستبدل'],['une décision','قرار'],['une procédure','إجراء'],['un responsable','مسؤول'],['un bénéficiaire','مستفيد']
], [
['La nouvelle procédure sera publiée demain.','سيُنشر الإجراء الجديد غداً.'],['Les travaux ont été organisés par la municipalité.','نظمت البلدية أعمال الصيانة.'],['Le document a été remplacé par une version plus récente.','استُبدلت الوثيقة بنسخة أحدث.'],['Les bénéficiaires seront informés par courrier.','سيُبلّغ المستفيدون عبر البريد.']
], [
['La voix passive met souvent en valeur…',['المفعول به أو نتيجة الفعل','uniquement la personne qui agit','une question'],'المفعول به أو نتيجة الفعل','Le sujet de la phrase passive reçoit l’action et devient le point de départ du message.'],
['Quelle phrase est au passif ?',['Le rapport a été publié.','Le directeur publie le rapport.','Le directeur publiera le rapport.'],'Le rapport a été publié.','Être + participe passé forme ici le passif au passé composé.'],
['Dans «par la municipalité», «par» introduit…',['الجهة التي قامت بالفعل','la date de publication','le destinataire'],'الجهة التي قامت بالفعل','Le complément d’agent indique qui réalise l’action.'],
['Au passif, le participe passé s’accorde généralement avec…',['الفاعل النحوي الجديد','le complément d’agent uniquement','le temps du verbe'],'الفاعل النحوي الجديد','Le participe passé s’accorde avec le sujet du verbe passif.']
]),
L(33, "Exprimer la cause, la conséquence et le résultat", [
['étant donné que','نظراً لأن'],['dans la mesure où','بما أن'],['faute de','بسبب عدم وجود'],['entraîner','يؤدي إلى'],['provoquer','يسبب'],['par conséquent','وبناءً على ذلك'],['d’où','ومن هنا'],['un impact','تأثير']
], [
['Étant donné que le train est annulé, nous prendrons le bus.','نظراً لإلغاء القطار، سنستقل الحافلة.'],['Le manque de personnel a entraîné des retards.','أدى نقص الموظفين إلى تأخيرات.'],['La demande a augmenté ; par conséquent, les délais sont plus longs.','ازداد الطلب؛ وبناءً على ذلك أصبحت المهل أطول.'],['Faute de preuves suffisantes, l’enquête se poursuit.','لعدم كفاية الأدلة، يستمر التحقيق.']
], [
['«Étant donné que» introduit…',['سبباً','une conséquence','une opposition'],'سبباً','Cette locution présente la raison qui explique la situation.'],
['«Par conséquent» annonce…',['نتيجة','une condition','un exemple'],'نتيجة','Par conséquent relie une situation à ce qui en découle.'],
['«Faute de temps» signifie…',['بسبب عدم توفر الوقت','grâce au temps disponible','après avoir pris son temps'],'بسبب عدم توفر الوقت','Faute de indique l’absence de quelque chose nécessaire.'],
['Un impact est…',['تأثير أو أثر','une intention','un rendez-vous'],'تأثير أو أثر','Un impact est l’effet produit par une action ou un événement.']
]),
L(34, "La concession et les nuances dans un débat", [
['bien que','رغم أن'],['quoique','مع أن'],['même si','حتى لو'],['malgré','بالرغم من'],['avoir beau','يفعل دون أن ينجح في'],['toutefois','ومع ذلك'],['certes','صحيح أن'],['une réserve','تحفظ']
], [
['Bien que le trajet soit long, elle vient chaque semaine.','رغم أن الطريق طويل، فإنها تأتي كل أسبوع.'],['Même si le budget est limité, le projet reste possible.','حتى لو كانت الميزانية محدودة، يظل المشروع ممكناً.'],['Il a beau expliquer la situation, personne ne l’écoute.','مهما شرح الوضع، لا أحد يستمع إليه.'],['Certes, cette option est coûteuse ; toutefois, elle est fiable.','صحيح أن هذا الخيار مكلف؛ ومع ذلك فهو موثوق.']
], [
['«Bien que» est normalement suivi du…',['subjonctif','futur antérieur','conditionnel passé'],'subjonctif','Bien que introduit une concession et demande normalement le subjonctif.'],
['«Même si» peut être suivi de…',['l’indicatif','le subjonctif obligatoire','un nom sans verbe'],'l’indicatif','Même si se construit normalement avec l’indicatif.'],
['«Il a beau essayer» signifie…',['يحاول دون أن يحقق النتيجة المرجوة','il refuse d’essayer','il a déjà réussi'],'يحاول دون أن يحقق النتيجة المرجوة','Avoir beau + infinitif exprime un effort qui ne change pas le résultat.'],
['«Certes… toutefois» sert à…',['عرض إقرار ثم تقديم تحفظ','annoncer deux dates','exprimer une obligation'],'عرض إقرار ثم تقديم تحفظ','Certes reconnaît un point avant que toutefois n’introduise une nuance.']
]),
L(35, "Les hypothèses avec si et les conséquences possibles", [
['à condition que','بشرط أن'],['pourvu que','على أن'],['dans le cas où','في حالة أن'],['au cas où','تحسباً لأن'],['une éventualité','احتمال وارد'],['prévoir','يتوقع أو يخطط'],['une condition','شرط'],['une conséquence','نتيجة']
], [
['Si nous recevons la confirmation, nous réserverons la salle.','إذا تلقينا التأكيد، فسنحجز القاعة.'],['À condition que chacun participe, nous terminerons à temps.','بشرط أن يشارك الجميع، سننتهي في الوقت المحدد.'],['Dans le cas où le paiement serait refusé, contactez le service client.','في حال رُفض الدفع، اتصلوا بخدمة العملاء.'],['Au cas où vous auriez besoin d’aide, voici mon numéro.','تحسباً لاحتياجكم إلى المساعدة، هذا رقمي.']
], [
['«Si + présent» peut être suivi de…',['futur simple','subjonctif passé obligatoire','plus-que-parfait uniquement'],'futur simple','Une condition réelle peut associer le présent dans la proposition en si au futur dans la conséquence.'],
['«À condition que» est suivi du…',['subjonctif','passé composé obligatoire','infinitif sans sujet'],'subjonctif','À condition que introduit une condition et demande le subjonctif.'],
['«Au cas où» est souvent suivi du…',['conditionnel','impératif obligatoire','présent du subjonctif'],'conditionnel','Au cas où présente une éventualité et se construit couramment avec le conditionnel.'],
['Une éventualité est…',['احتمال ممكن الحدوث','une certitude absolue','un fait déjà terminé'],'احتمال ممكن الحدوث','Une éventualité est une possibilité envisagée.']
]),
L(36, "Les pronoms doubles et l’ordre des compléments", [
['le lui donner','يعطيه إياه'],['la leur envoyer','يرسلها إليهم'],['me les présenter','يقدمهم لي'],['nous y rendre','نذهب إلى هناك'],['s’en souvenir','يتذكره'],['un complément direct','مفعول به مباشر'],['un complément indirect','مفعول به غير مباشر'],['un ordre des pronoms','ترتيب الضمائر']
], [
['Je vais le lui expliquer après la réunion.','سأشرح الأمر له بعد الاجتماع.'],['Elle nous les a envoyés hier.','أرسلتها إلينا أمس.'],['Peux-tu me la présenter ?','هل يمكنك تقديمها لي؟'],['Ils veulent s’en souvenir pour plus tard.','يريدون تذكر ذلك لاحقاً.']
], [
['Dans «Je le lui donne», «le» représente…',['المفعول المباشر','المتلقي','المكان'],'المفعول المباشر','Le remplace ici la chose donnée ; lui représente la personne qui la reçoit.'],
['Quelle formulation respecte l’ordre des pronoms compléments ?',['Je vais la leur envoyer.','Je vais leur la envoyer.','Je vais envoyer leur la.'],'Je vais la leur envoyer.','À l’infinitif, les pronoms se placent devant le verbe et suivent l’ordre grammatical attendu.'],
['Dans «Elle nous les a montrés», «nous» indique…',['لمن تم العرض','ما الذي عُرض','أين وقع العرض'],'لمن تم العرض','Nous est le complément indirect qui indique les destinataires.'],
['«S’en souvenir» signifie…',['يتذكر ذلك','يبيعه','يبتعد عنه'],'يتذكر ذلك','Se souvenir de quelque chose est repris par le pronom en.']
]),
L(37, "Le futur antérieur et l’antériorité dans le futur", [
['d’ici là','بحلول ذلك الوقت'],['une fois que','بمجرد أن'],['avoir terminé','يكون قد أنهى'],['être arrivé','يكون قد وصل'],['une échéance','موعد نهائي'],['achever','يُتم'],['auparavant','قبل ذلك'],['une étape préalable','خطوة سابقة لازمة']
], [
['D’ici vendredi, nous aurons terminé le rapport.','بحلول الجمعة سنكون قد أنهينا التقرير.'],['Quand vous serez arrivés, nous commencerons la visite.','عندما تكونون قد وصلتم، سنبدأ الجولة.'],['Une fois que le paiement aura été confirmé, la commande sera expédiée.','بمجرد تأكيد الدفع، سيُرسل الطلب.'],['Elle aura achevé cette étape avant la réunion.','ستكون قد أتمت هذه المرحلة قبل الاجتماع.']
], [
['Le futur antérieur exprime souvent…',['حدثاً سيكتمل قبل حدث مستقبلي آخر','une habitude passée','un ordre immédiat'],'حدثاً سيكتمل قبل حدث مستقبلي آخر','Le futur antérieur marque une action future considérée comme déjà accomplie à un moment donné.'],
['Quelle forme est au futur antérieur ?',['nous aurons fini','nous finissions','nous finirons'],'nous aurons fini','Le futur antérieur se forme avec avoir ou être au futur simple et le participe passé.'],
['«D’ici vendredi» indique…',['موعداً أقصى في المستقبل','une date passée','une durée sans limite'],'موعداً أقصى في المستقبل','D’ici fixe une limite temporelle à atteindre.'],
['Avec un verbe pronominal, l’auxiliaire du futur antérieur est généralement…',['être','avoir uniquement','aller'],'être','Les verbes pronominaux se conjuguent avec être dans les temps composés.']
]),
L(38, "Rédiger une demande formelle et diplomatique", [
['je me permets de','أسمح لنفسي بأن'],['je vous saurais gré de','أكون شاكراً لكم إذا'],['veuillez trouver','يرجى الاطلاع على'],['dans les meilleurs délais','في أقرب وقت ممكن'],['une suite favorable','استجابة إيجابية'],['un justificatif','مستند إثبات'],['une démarche','إجراء أو مسعى'],['une formule de politesse','عبارة مجاملة وختام']
], [
['Je me permets de vous contacter au sujet de ma demande.','أسمح لنفسي بالتواصل معكم بشأن طلبي.'],['Je vous saurais gré de bien vouloir confirmer la réception du dossier.','أكون شاكراً لكم إذا تفضلتم بتأكيد استلام الملف.'],['Veuillez trouver ci-joint le justificatif demandé.','يرجى الاطلاع على مستند الإثبات المطلوب المرفق.'],['Je vous remercie par avance de votre réponse dans les meilleurs délais.','أشكركم مقدماً على ردكم في أقرب وقت ممكن.']
], [
['«Je me permets de vous contacter» est une formule…',['مهذبة ورسمية','familière et agressive','réservée aux amis proches'],'مهذبة ورسمية','Cette formule atténue la demande et convient à une correspondance professionnelle.'],
['«Ci-joint» signifie…',['مرفقاً','في الأسفل دائماً','بعد شهر'],'مرفقاً','Ci-joint annonce un document transmis avec le message.'],
['«Je vous saurais gré de» introduit…',['طلباً مهذباً','une menace','une information passée'],'طلباً مهذباً','Cette expression est une manière formelle et courtoise de demander quelque chose.'],
['Une formule de politesse sert à…',['إنهاء الرسالة بأسلوب لائق','présenter les chiffres uniquement','remplacer le sujet'],'إنهاء الرسالة بأسلوب لائق','La formule de politesse clôt une lettre ou un courriel avec le registre approprié.']
]),
L(39, "Comparer des sources et distinguer les points de vue", [
['selon cette source','وفقاً لهذا المصدر'],['contrairement à','على خلاف'],['mettre en évidence','يبرز'],['souligner','يشدد على'],['nuancer','يضيف تمييزاً أو تحفظاً'],['un point de vue','وجهة نظر'],['une donnée fiable','بيان موثوق'],['une divergence','اختلاف في الرأي']
], [
['Selon cette source, les coûts ont diminué de manière régulière.','وفقاً لهذا المصدر، انخفضت التكاليف بصورة منتظمة.'],['Contrairement au premier rapport, la seconde étude souligne les risques.','على خلاف التقرير الأول، تشدد الدراسة الثانية على المخاطر.'],['Les deux articles mettent en évidence des aspects différents.','يبرز المقالان جوانب مختلفة.'],['Il faut nuancer cette conclusion en tenant compte de la période étudiée.','ينبغي تدقيق هذا الاستنتاج مع أخذ الفترة المدروسة في الحسبان.']
], [
['«Contrairement à» introduit…',['اختلافاً أو تعارضاً','une conséquence certaine','une date'],'اختلافاً أو تعارضاً','Cette expression compare deux éléments en soulignant leur différence.'],
['«Mettre en évidence» signifie…',['إبراز أو توضيح','cacher volontairement','supprimer une donnée'],'إبراز أو توضيح','Mettre en évidence consiste à rendre un élément particulièrement visible ou clair.'],
['Nuancer une conclusion consiste à…',['تقديمها بدقة مع ذكر الحدود أو التحفظات','la répéter sans explication','la transformer en question'],'تقديمها بدقة مع ذكر الحدود أو التحفظات','Nuancer évite une affirmation trop générale et précise les conditions de validité.'],
['Une divergence est…',['اختلاف أو تباين','un accord total','une preuve définitive'],'اختلاف أو تباين','Une divergence est une différence entre des opinions, des résultats ou des positions.']
]),
L(40, "Synthétiser une discussion et formuler une recommandation", [
['en définitive','في نهاية المطاف'],['il ressort que','يتضح أن'],['au regard de','بالنظر إلى'],['il serait préférable de','من الأفضل أن'],['recommander','يوصي'],['une synthèse','خلاصة مركزة'],['un critère de choix','معيار للاختيار'],['une recommandation','توصية']
], [
['Il ressort de la discussion que le calendrier doit être adapté.','يتضح من النقاش أن الجدول الزمني يجب تعديله.'],['Au regard des résultats, il serait préférable de reporter le lancement.','بالنظر إلى النتائج، من الأفضل تأجيل الإطلاق.'],['En définitive, nous recommandons la solution la plus durable.','في نهاية المطاف، نوصي بالحل الأكثر استدامة.'],['Cette synthèse reprend les arguments essentiels sans répéter chaque détail.','تعرض هذه الخلاصة الحجج الأساسية دون تكرار كل تفصيل.']
], [
['«Il ressort que» sert à introduire…',['استنتاجاً مستخلصاً من المعلومات','une salutation','une hypothèse sans indice'],'استنتاجاً مستخلصاً من المعلومات','Cette expression présente ce qui apparaît clairement après examen des éléments.'],
['«Au regard de» signifie…',['بالنظر إلى أو استناداً إلى','malgré toute information','avant de commencer'],'بالنظر إلى أو استناداً إلى','La locution introduit les éléments pris en considération pour juger une situation.'],
['Une synthèse doit…',['جمع الأفكار الأساسية بصورة منظمة ومختصرة','copier tous les détails','ajouter des informations sans rapport'],'جمع الأفكار الأساسية بصورة منظمة ومختصرة','Une synthèse sélectionne et organise les idées principales.'],
['«Il serait préférable de» exprime…',['توصية أو اقتراحاً مهذباً','une certitude passée','une interdiction absolue'],'توصية أو اقتراحاً مهذباً','Le conditionnel rend la recommandation plus nuancée et diplomatique.']
]),
L(41,"Organiser un raisonnement avec des connecteurs",[
['tout d’abord','أولاً'],['ensuite','بعد ذلك'],['en revanche','في المقابل'],['par ailleurs','من جهة أخرى'],['en outre','فضلاً عن ذلك'],['dès lors','ومن ثم'],['en somme','وخلاصة القول'],['un enchaînement logique','تسلسل منطقي']
],[
['Tout d’abord, définissons le problème ; ensuite, comparons les solutions.','أولاً لنحدد المشكلة، ثم نقارن الحلول.'],['Le dispositif est coûteux ; en revanche, il réduit les délais.','الجهاز مكلف، لكنه في المقابل يقلل المدد الزمنية.'],['Par ailleurs, plusieurs usagers ont signalé la même difficulté.','ومن جهة أخرى، أبلغ عدة مستخدمين عن الصعوبة نفسها.'],['Les données concordent ; dès lors, cette hypothèse mérite une étude.','البيانات متوافقة، ومن ثم يستحق هذا الافتراض دراسة.']
],[
['«En revanche» introduit…',['مقابلة أو تباين','une chronologie','une cause'],'مقابلة أو تباين','En revanche introduit un élément qui contraste avec ce qui précède.'],
['Quel connecteur ajoute une information ?',['En outre','Malgré','Afin que'],'En outre','En outre ajoute un argument supplémentaire.'],
['«Dès lors» peut annoncer…',['نتيجة','une salutation','une quantité'],'نتيجة','Dès lors marque une conséquence tirée des éléments précédents.'],
['Un raisonnement cohérent exige…',['ترابط الأفكار','des phrases sans lien','la répétition'],'ترابط الأفكار','Les connecteurs rendent explicites les relations entre les idées.']
]),
L(42,"Maîtriser les verbes suivis de prépositions",[
['s’intéresser à','يهتم بـ'],['dépendre de','يعتمد على'],['participer à','يشارك في'],['renoncer à','يتخلى عن'],['se méfier de','يحذر من'],['contribuer à','يساهم في'],['aspirer à','يطمح إلى'],['être responsable de','يكون مسؤولاً عن']
],[
['Elle s’intéresse aux politiques publiques.','تهتم بالسياسات العامة.'],['La réussite dépend de la préparation.','يعتمد النجاح على التحضير.'],['Nous voulons participer à la consultation.','نريد المشاركة في المشاورة.'],['Cette mesure contribue à améliorer la sécurité.','يساهم هذا الإجراء في تحسين السلامة.']
],[
['On dit «dépendre…»',['de','à','sur'],'de','Le verbe dépendre se construit avec de.'],
['Quelle proposition emploie la préposition requise par le verbe ?',['Elle participe au projet.','Elle participe le projet.','Elle participe du projet à.'],'Elle participe au projet.','Participer se construit avec à.'],
['«Se méfier de» signifie…',['يحذر من','يوافق تلقائياً','يستفيد من'],'يحذر من','Se méfier exprime la prudence ou le manque de confiance.'],
['«Contribuer à» exprime…',['المساهمة في','الانسحاب من','الاعتماد على'],'المساهمة في','Contribuer à indique une participation à un résultat.']
]),
L(43,"Le subjonctif après la nécessité et le jugement",[
['il est indispensable que','من الضروري أن'],['il vaut mieux que','من الأفضل أن'],['il est regrettable que','من المؤسف أن'],['il est possible que','من الممكن أن'],['exiger que','يشترط أن'],['souhaiter que','يتمنى أن'],['un impératif','أمر لا بد منه'],['une appréciation','تقييم أو حكم']
],[
['Il est indispensable que chaque dossier soit complet.','من الضروري أن يكون كل ملف مكتملاً.'],['Il vaut mieux que vous preniez rendez-vous.','من الأفضل أن تحجزوا موعداً.'],['La direction exige que les consignes soient respectées.','تشترط الإدارة الالتزام بالتعليمات.'],['Il est regrettable que la réponse arrive si tard.','من المؤسف أن يصل الرد متأخراً جداً.']
],[
['Après «Il est indispensable que», on emploie…',['le subjonctif','le futur uniquement','l’infinitif passé'],'le subjonctif','Une nécessité suivie de que appelle normalement le subjonctif.'],
['«Il faut que tu…»',['viennes','viens','viendras'],'viennes','Venir au subjonctif présent donne que tu viennes.'],
['«Il est regrettable que» exprime…',['حكماً أو شعوراً','une certitude mathématique','un lieu'],'حكماً أو شعوراً','Cette expression présente une appréciation et se construit avec le subjonctif.'],
['«Exiger que» signifie…',['يشترط أن','يتردد في','يتذكر أن'],'يشترط أن','Exiger que introduit une demande ferme.']
]),
L(44,"Employer les pronoms relatifs composés",[
['auquel','الذي إليه'],['à laquelle','التي إليها'],['auxquels','الذين إليهم'],['duquel','الذي منه أو عنه'],['de laquelle','التي منها'],['desquels','الذين منهم'],['un antécédent','اسم سابق'],['une préposition','حرف جر']
],[
['Le sujet auquel nous réfléchissons est complexe.','الموضوع الذي نفكر فيه معقد.'],['Voici la règle à laquelle vous devez vous référer.','هذه القاعدة التي يجب أن ترجعوا إليها.'],['Les partenaires avec lesquels nous travaillons sont expérimentés.','الشركاء الذين نعمل معهم ذوو خبرة.'],['Le bâtiment près duquel se trouve la gare sera rénové.','سيُرمم المبنى الذي تقع المحطة بالقرب منه.']
],[
['Quelle contraction obtient-on avec «à + lequel» ?',['à + lequel','de + lequel','pour + qui'],'à + lequel','Auquel est la contraction de à et lequel.'],
['«La décision… je fais référence»',['à laquelle','auquel','duquel'],'à laquelle','Décision est féminin et faire référence se construit avec à.'],
['«Avec lesquels» renvoie à…',['مرجع مذكر جمع','مرجع مؤنث مفرد','مرجع محايد'],'مرجع مذكر جمع','Lesquels s’accorde avec un antécédent masculin pluriel.'],
['On emploie «duquel» lorsque…',['التعبير يتطلب de','الاسم مؤنث دائماً','الجملة سؤال'],'التعبير يتطلب de','Duquel reprend un antécédent après la préposition de.']
]),
L(45,"Atténuer une demande avec le conditionnel",[
['pourriez-vous','هل يمكنكم'],['je souhaiterais','أود'],['il semblerait que','يبدو أن'],['à mon avis','في رأيي'],['sous réserve de','رهناً بـ'],['éventuellement','عند الاقتضاء'],['une formulation atténuée','صياغة مخففة'],['une réserve','تحفظ']
],[
['Pourriez-vous transmettre la version définitive ?','هل يمكنكم إرسال النسخة النهائية؟'],['Je souhaiterais obtenir quelques précisions.','أود الحصول على بعض التوضيحات.'],['Il semblerait que le calendrier doive être révisé.','يبدو أن الجدول الزمني يحتاج إلى مراجعة.'],['Nous accepterions cette proposition sous réserve de modifications.','سنقبل هذا المقترح رهناً بالتعديلات.']
],[
['«Pourriez-vous… ?» sert à…',['تلطيف الطلب','donner un ordre','décrire une habitude'],'تلطيف الطلب','Le conditionnel rend la demande plus courtoise.'],
['«Je souhaiterais» exprime…',['رغبة مهذبة','un passé composé','une interdiction'],'رغبة مهذبة','Le conditionnel atténue l’expression du souhait.'],
['«Sous réserve de» signifie…',['مع مراعاة شرط','sans condition','à cause de'],'مع مراعاة شرط','Cette locution indique qu’un accord dépend de conditions.'],
['Une formulation atténuée vise à…',['تقليل حدة العبارة','rendre le message agressif','supprimer le sens'],'تقليل حدة العبارة','L’atténuation permet de communiquer avec tact.']
]),
L(46,"Utiliser la nominalisation dans les rapports",[
['une amélioration','تحسين'],['la mise en œuvre','التنفيذ'],['un renouvellement','تجديد'],['une réduction','خفض'],['l’élargissement','توسيع'],['une évaluation','تقييم'],['une hausse','ارتفاع'],['un transfert','نقل أو تحويل']
],[
['La mise en œuvre du programme commencera en juin.','سيبدأ تنفيذ البرنامج في يونيو.'],['La réduction des délais est une priorité.','تقليل المدد الزمنية أولوية.'],['Une évaluation indépendante sera publiée chaque année.','سيُنشر تقييم مستقل كل عام.'],['L’élargissement du réseau facilitera l’accès aux services.','سيسهل توسيع الشبكة الوصول إلى الخدمات.']
],[
['La nominalisation consiste à…',['تحويل الفعل أو الصفة إلى اسم','transformer une phrase en question','supprimer le sujet'],'تحويل الفعل أو الصفة إلى اسم','La nominalisation présente une action ou une qualité sous forme nominale.'],
['Le nom de «évaluer» est…',['une évaluation','un évaluage','une évaluante'],'une évaluation','Le nom courant dérivé est évaluation.'],
['Elle est fréquente dans les rapports pour…',['تركيز المعلومات وتكثيفها','rendre le texte familier','éviter toute précision'],'تركيز المعلومات وتكثيفها','Elle permet de condenser l’information et de mettre l’accent sur les processus.'],
['«La mise en œuvre» signifie…',['التطبيق والتنفيذ','la suppression','une intention'],'التطبيق والتنفيذ','La mise en œuvre désigne le passage à l’action.']
]),
L(47,"Exprimer la durée et les limites temporelles",[
['depuis lors','منذ ذلك الحين'],['jusqu’à présent','حتى الآن'],['au fil des années','على مر السنين'],['à long terme','على المدى الطويل'],['à court terme','على المدى القصير'],['désormais','من الآن فصاعداً'],['ponctuellement','على نحو متقطع'],['une période de référence','فترة مرجعية']
],[
['Depuis lors, les procédures ont été simplifiées.','منذ ذلك الحين، بُسّطت الإجراءات.'],['Jusqu’à présent, aucune solution durable n’a été retenue.','حتى الآن لم يُعتمد حل مستدام.'],['Au fil des années, les habitudes ont évolué.','تطورت العادات على مر السنين.'],['À long terme, cette mesure pourrait réduire les coûts.','على المدى الطويل قد يقلل هذا الإجراء التكاليف.']
],[
['«Depuis lors» renvoie à…',['بداية سابقة واستمرار التطور','un événement futur','une fréquence obligatoire'],'بداية سابقة واستمرار التطور','Depuis lors situe une évolution à partir d’un moment déjà mentionné.'],
['Le contraire de «à long terme» est…',['à court terme','à cette époque','de temps en temps'],'à court terme','À court terme désigne une période proche.'],
['«Désormais» signifie…',['ابتداءً من الآن','avant toute chose','hier seulement'],'ابتداءً من الآن','Désormais marque un changement à partir du présent.'],
['Une action ponctuelle est…',['مرتبطة بمناسبة محددة','continue sans interruption','répétée constamment'],'مرتبطة بمناسبة محددة','Ponctuellement indique une action occasionnelle ou circonstancielle.']
]),
L(48,"Décrire une évolution statistique",[
['augmenter de','يزداد بمقدار'],['augmenter à','يرتفع ليصل إلى'],['diminuer de moitié','ينخفض إلى النصف'],['se stabiliser','يستقر'],['connaître un recul','يشهد تراجعاً'],['une tendance','اتجاه أو منحى'],['un écart','فارق'],['une proportion','نسبة']
],[
['Le taux a augmenté de trois points en un an.','ارتفع المعدل ثلاث نقاط في عام.'],['La production est passée de 800 à 950 unités.','ارتفع الإنتاج من 800 إلى 950 وحدة.'],['Après une forte baisse, les ventes se sont stabilisées.','بعد انخفاض حاد، استقرت المبيعات.'],['L’écart entre les régions reste limité.','لا يزال الفارق بين المناطق محدوداً.']
],[
['«Augmenter de 10 %» indique…',['مقدار الزيادة','la valeur finale uniquement','une baisse'],'مقدار الزيادة','De introduit la quantité de variation.'],
['«Passer de 20 à 30» exprime…',['قيمة البداية والنهاية','une durée','une proportion inconnue'],'قيمة البداية والنهاية','La construction de…à… présente le départ et l’arrivée.'],
['Se stabiliser signifie…',['يستقر بعد تغير','augmenter sans limite','disparaître'],'يستقر بعد تغير','Se stabiliser indique que les variations cessent ou deviennent faibles.'],
['Un écart est…',['فرق بين قيمتين','une moyenne','une date'],'فرق بين قيمتين','Un écart mesure une différence entre deux valeurs.']
]),
L(49,"Défendre une position avec tact",[
['je comprends votre point de vue','أتفهم وجهة نظركم'],['je ne partage pas entièrement','لا أوافق تماماً'],['cela dit','ومع ذلك'],['il convient de rappeler que','يجدر التذكير بأن'],['un argument solide','حجة قوية'],['étayer une position','يدعم موقفاً بالأدلة'],['un désaccord constructif','اختلاف بنّاء'],['une objection','اعتراض']
],[
['Je comprends votre point de vue ; cela dit, les chiffres indiquent une autre tendance.','أتفهم وجهة نظركم، ومع ذلك تشير الأرقام إلى اتجاه آخر.'],['Je ne partage pas entièrement cette conclusion.','لا أوافق تماماً على هذا الاستنتاج.'],['Il convient de rappeler que cette mesure était provisoire.','يجدر التذكير بأن هذا الإجراء كان مؤقتاً.'],['Nous pouvons étayer notre position avec les résultats de l’enquête.','يمكننا دعم موقفنا بنتائج الاستطلاع.']
],[
['«Je comprends votre point de vue» permet de…',['الاعتراف برأي الآخر قبل الرد','rejeter toute discussion','changer de sujet'],'الاعتراف برأي الآخر قبل الرد','Cette formule montre que l’on a entendu l’autre personne.'],
['«Étayer un argument» signifie…',['دعمه بالأدلة','le répéter plus fort','le retirer'],'دعمه بالأدلة','Étayer consiste à apporter des éléments qui renforcent une affirmation.'],
['Quel connecteur introduit une réserve ?',['Cela dit','Parce que','Afin de'],'Cela dit','Cela dit permet d’ajouter une nuance ou une réserve.'],
['Un désaccord constructif cherche à…',['مناقشة الفكرة باحترام','humilier l’interlocuteur','éviter les raisons'],'مناقشة الفكرة باحترام','Il porte sur les arguments et vise une meilleure compréhension.']
]),
L(50,"Rédiger une synthèse comparative",[
['un point commun','نقطة مشتركة'],['une différence majeure','اختلاف جوهري'],['tandis que','بينما'],['alors que','في حين أن'],['contrairement à','على خلاف'],['dans l’ensemble','بوجه عام'],['un bilan comparatif','حصيلة مقارنة'],['une conclusion nuancée','خلاصة متوازنة']
],[
['Les deux propositions poursuivent le même objectif, tandis que leurs méthodes diffèrent.','يسعى المقترحان إلى الهدف نفسه، بينما تختلف طرقهما.'],['Contrairement au premier scénario, le second prévoit une mise en œuvre progressive.','على خلاف السيناريو الأول، يتوقع الثاني تنفيذاً تدريجياً.'],['Dans l’ensemble, les résultats confirment les avantages de la seconde approche.','بوجه عام، تؤكد النتائج مزايا النهج الثاني.'],['Une conclusion nuancée tient compte des limites de chaque option.','تأخذ الخلاصة المتوازنة حدود كل خيار في الحسبان.']
],[
['«Tandis que» sert à…',['مقارنة عنصرين','exprimer une conséquence','annoncer une date'],'مقارنة عنصرين','Tandis que met en parallèle deux faits ou situations.'],
['Un point commun est…',['عنصر مشترك','une différence de prix','une conclusion'],'عنصر مشترك','Un point commun est une caractéristique partagée.'],
['Une synthèse comparative doit…',['عرض التشابه والاختلاف بمعايير واضحة','présenter une opinion seule','juxtaposer des chiffres'],'عرض التشابه والاختلاف بمعايير واضحة','La comparaison repose sur des critères explicites.'],
['Une conclusion nuancée évite…',['التعميم المفرط','toute prise de position','la mention des limites'],'التعميم المفرط','Une conclusion nuancée reconnaît les limites des éléments disponibles.']
])
,
L(51, "La concession et l’opposition dans un débat", [
['bien que','رغم أن'],['quoique','مع أن'],['même si','حتى لو'],['malgré','على الرغم من'],['en dépit de','بالرغم من'],['toutefois','ومع ذلك'],['néanmoins','رغم ذلك'],['une réserve','تحفّظ']
], [
['Bien que le délai soit court, nous pouvons terminer cette analyse.','رغم أن المهلة قصيرة، يمكننا إنهاء هذا التحليل.'],['Même si les avis divergent, un accord reste possible.','حتى لو اختلفت الآراء، يظل الاتفاق ممكناً.'],['Malgré les difficultés, l’équipe a respecté ses engagements.','على الرغم من الصعوبات، أوفى الفريق بالتزاماته.'],['Le projet est coûteux ; néanmoins, ses bénéfices sont durables.','المشروع مكلف؛ ومع ذلك فإن فوائده مستدامة.']
], [
['Après «bien que», on emploie généralement…',['le subjonctif','le futur antérieur uniquement','l’infinitif sans préposition'],'le subjonctif','Bien que introduit une concession et se construit normalement avec le subjonctif.'],
['«Malgré» est suivi de…',['un nom ou un groupe nominal','une phrase conjuguée directement','un verbe au subjonctif sans que'],'un nom ou un groupe nominal','Malgré est une préposition : malgré la pluie, malgré les difficultés.'],
['Quel lien logique marque «néanmoins» dans un argument ?',['une opposition ou une restriction','une cause directe','une chronologie'],'une opposition ou une restriction','Néanmoins introduit une information qui limite ou contraste avec la précédente.'],
['Quelle formulation exprime correctement la concession ?',['Bien qu’il soit tard, elle continue.','Bien qu’il est tard, elle continue.','Bien que tard, elle continue est.'],'Bien qu’il soit tard, elle continue.','Le subjonctif soit suit bien que dans cette phrase.']
]),
L(52, "La condition et les hypothèses complexes", [
['à condition que','بشرط أن'],['pourvu que','شريطة أن'],['à moins que','ما لم'],['dans l’hypothèse où','في حال افتراض أن'],['faute de','لعدم وجود'],['une éventualité','احتمال'],['une condition préalable','شرط مسبق'],['sous réserve de','رهناً بـ']
], [
['Nous accepterons la proposition à condition que les garanties soient précisées.','سنقبل المقترح بشرط توضيح الضمانات.'],['À moins qu’un imprévu ne survienne, la livraison aura lieu lundi.','ما لم يطرأ أمر غير متوقع، سيتم التسليم يوم الاثنين.'],['Dans l’hypothèse où le budget serait réduit, il faudrait revoir le calendrier.','في حال خُفّضت الميزانية، سيتعين مراجعة الجدول الزمني.'],['Faute de preuves suffisantes, la décision sera reportée.','لعدم كفاية الأدلة، سيُؤجّل القرار.']
], [
['«À condition que» est généralement suivi du…',['subjonctif','passé composé','conditionnel passé'],'subjonctif','Cette locution exprime une condition et appelle le subjonctif.'],
['«À moins que» signifie…',['sauf si ou excepté si','parce que','à mesure que'],'sauf si ou excepté si','À moins que introduit une condition négative ou une exception.'],
['Comment interpréter l’expression «faute de temps» ?',['par manque de temps','grâce au temps disponible','après un long délai'],'par manque de temps','Faute de indique une absence ou un manque.'],
['Quelle formulation exprime une condition préalable ?',['Sous réserve de validation, le contrat sera signé.','Le contrat a été signé hier sans condition.','Le contrat est signé parce qu’il pleut.'],'Sous réserve de validation, le contrat sera signé.','Sous réserve de précise qu’une validation doit intervenir avant la réalisation.']
]),
L(53, "La mise en relief et les structures emphatiques", [
['c’est… qui','إنه… الذي (للفاعل)'],['c’est… que','إنه… الذي (للمفعول)'],['ce qui','ما الذي / الشيء الذي'],['ce que','ما الذي / الشيء الذي'],['ce dont','ما الذي… منه'],['mettre en évidence','يبرز'],['précisément','على وجه التحديد'],['un élément déterminant','عنصر حاسم']
], [
['C’est la qualité du service qui explique cette fidélité.','جودة الخدمة هي التي تفسر هذا الولاء.'],['Ce que nous devons améliorer, c’est la communication interne.','ما يجب علينا تحسينه هو التواصل الداخلي.'],['Ce dont les participants ont besoin, c’est d’informations fiables.','ما يحتاج إليه المشاركون هو معلومات موثوقة.'],['C’est précisément cette différence qui rend la comparaison utile.','هذا الاختلاف تحديداً هو ما يجعل المقارنة مفيدة.']
], [
['Dans «C’est Léa qui a proposé cette solution», «qui» introduit…',['le sujet mis en relief','un complément de lieu','une conséquence'],'le sujet mis en relief','La structure c’est… qui met en relief le sujet Léa.'],
['«Ce dont» remplace un complément construit avec…',['de','à','pour'],'de','Dont reprend un complément introduit par de, notamment après avoir besoin de.'],
['Dans «Ce que je souhaite», «que» est…',['le complément direct de souhaite','le sujet de souhaite','une préposition'],'le complément direct de souhaite','Souhaiter quelque chose : ce que reprend le complément direct.'],
['Quelle phrase met correctement le sujet en relief ?',['C’est le directeur qui prendra la décision.','C’est le directeur que prendra la décision.','C’est qui le directeur prendra la décision.'],'C’est le directeur qui prendra la décision.','Le directeur est le sujet du verbe prendra ; on utilise qui.']
]),
L(54, "Les temps du passé : plus-que-parfait et antériorité", [
['auparavant','سابقاً'],['jusque-là','حتى ذلك الحين'],['déjà','بالفعل'],['un contretemps','طارئ'],['se produire','يحدث'],['achever','ينجز'],['une fois que','بمجرد أن'],['l’antériorité','السبق الزمني']
], [
['Lorsque le train est arrivé, nous avions déjà acheté les billets.','عندما وصل القطار، كنا قد اشترينا التذاكر بالفعل.'],['Elle a retrouvé le fichier qu’elle avait supprimé par erreur.','عثرت على الملف الذي كانت قد حذفَته بالخطأ.'],['Nous avions terminé la réunion avant que le client ne téléphone.','كنا قد أنهينا الاجتماع قبل أن يتصل العميل.'],['Il ne comprenait pas pourquoi le calendrier avait changé.','لم يكن يفهم لماذا تغيّر الجدول الزمني.']
], [
['Le plus-que-parfait indique généralement…',['une action antérieure à un autre moment passé','une action future certaine','une habitude actuelle'],'une action antérieure à un autre moment passé','Il situe un fait avant un autre repère dans le passé.'],
['Dans «J’avais fermé la porte quand il est arrivé», fermer est…',['antérieur à son arrivée','postérieur à son arrivée','simultané dans tous les cas'],'antérieur à son arrivée','Le plus-que-parfait marque ici l’action déjà accomplie.'],
['Quels auxiliaire et participe passé composent le plus-que-parfait ?',['l’imparfait de l’auxiliaire et le participe passé','le futur de l’auxiliaire et l’infinitif','le présent et le gérondif'],'l’imparfait de l’auxiliaire et le participe passé','Exemple : j’avais compris, elle était partie.'],
['Quelle phrase exprime correctement l’antériorité ?',['Il avait réservé avant notre arrivée.','Il réservera avant notre arrivée hier.','Il réservait demain avant notre arrivée.'],'Il avait réservé avant notre arrivée.','Le plus-que-parfait présente la réservation comme déjà faite.']
]),
L(55, "Les tournures impersonnelles et l’évaluation", [
['il convient de','من المناسب أن'],['il est indispensable que','من الضروري أن'],['il ressort que','يتضح أن'],['il s’avère que','يتبين أن'],['il est peu probable que','من غير المرجح أن'],['une exigence','متطلب'],['un constat','ملاحظة واقعية'],['une démarche','إجراء أو مسار']
], [
['Il convient de vérifier les chiffres avant de publier le rapport.','من المناسب التحقق من الأرقام قبل نشر التقرير.'],['Il est indispensable que chaque service transmette ses données.','من الضروري أن يرسل كل قسم بياناته.'],['Il ressort de l’enquête que les usagers souhaitent plus de clarté.','يتضح من الاستطلاع أن المستخدمين يريدون مزيداً من الوضوح.'],['Il est peu probable que cette mesure suffise à elle seule.','من غير المرجح أن يكون هذا الإجراء كافياً بمفرده.']
], [
['«Il convient de» est suivi de…',['l’infinitif','un nom propre obligatoirement','le subjonctif sans que'],'l’infinitif','La tournure il convient de se construit avec un infinitif.'],
['«Il est indispensable que» appelle normalement…',['le subjonctif','le conditionnel passé','le participe présent'],'le subjonctif','L’expression de nécessité suivie de que demande le subjonctif.'],
['«Il ressort de l’enquête que» introduit…',['un résultat ou un constat','une hypothèse irréelle','un ordre personnel'],'un résultat ou un constat','Cette tournure présente une conclusion tirée d’éléments observés.'],
['Quelle tournure impersonnelle est construite correctement ?',['Il est possible que les résultats évoluent.','Il est possible que les résultats évoluentent.','Il est possible les résultats évoluent que.'],'Il est possible que les résultats évoluent.','La tournure impersonnelle est suivie de que et du subjonctif.']
]),
L(56, "Les connecteurs de progression et de structuration", [
['dans un premier temps','في مرحلة أولى'],['par la suite','لاحقاً'],['en amont','في مرحلة سابقة'],['en aval','في مرحلة لاحقة'],['à cet égard','في هذا الصدد'],['en outre','علاوة على ذلك'],['dès lors','ومن ثم'],['en définitive','في نهاية المطاف']
], [
['Dans un premier temps, nous analyserons les besoins des apprenants.','في مرحلة أولى، سنحلل احتياجات المتعلمين.'],['En amont, une consultation des équipes permettra d’anticiper les difficultés.','في مرحلة سابقة، ستتيح استشارة الفرق توقع الصعوبات.'],['À cet égard, les retours des utilisateurs sont particulièrement utiles.','في هذا الصدد، تعد ملاحظات المستخدمين مفيدة بشكل خاص.'],['En définitive, la qualité dépend aussi du suivi régulier.','في نهاية المطاف، تعتمد الجودة أيضاً على المتابعة المنتظمة.']
], [
['«En amont» renvoie à…',['une étape préalable','une conséquence finale','un lieu situé en hauteur uniquement'],'une étape préalable','En amont désigne ce qui se situe avant une étape ou un processus.'],
['«En outre» sert à…',['ajouter un argument','opposer deux idées','exprimer une condition'],'ajouter un argument','En outre est un connecteur d’addition.'],
['«Dès lors» peut introduire…',['une conséquence ou une conclusion','un souvenir d’enfance','une comparaison de taille'],'une conséquence ou une conclusion','Dès lors marque souvent une suite logique.'],
['«En définitive» signifie…',['au terme du raisonnement','au début du processus','sans aucun lien logique'],'au terme du raisonnement','Cette expression annonce un bilan ou une conclusion.']
]),
L(57, "La reformulation, la précision et la définition", [
['autrement dit','بعبارة أخرى'],['en d’autres termes','بمعنى آخر'],['à savoir','أي / وتحديداً'],['plus précisément','بدقة أكبر'],['entendre par','يقصد بـ'],['désigner','يسمي أو يدل على'],['une nuance','دلالة دقيقة'],['un périmètre','نطاق']
], [
['Le dispositif est évolutif ; autrement dit, il peut être adapté aux besoins.','النظام قابل للتطور؛ وبعبارة أخرى، يمكن تكييفه مع الاحتياجات.'],['Trois critères seront retenus, à savoir le coût, le délai et la fiabilité.','سيُعتمد ثلاثة معايير، وهي التكلفة والمهلة والموثوقية.'],['Par «accès équitable», nous entendons une possibilité réelle pour chacun.','نقصد بـ«الوصول المنصف» إتاحة فرصة حقيقية للجميع.'],['Plus précisément, le périmètre couvre les services destinés aux nouveaux inscrits.','وبدقة أكبر، يشمل النطاق الخدمات الموجهة للمسجلين الجدد.']
], [
['«Autrement dit» introduit…',['une reformulation','une opposition','une cause'],'une reformulation','L’expression reprend une idée en la formulant différemment.'],
['«À savoir» sert souvent à…',['préciser ou énumérer','exprimer un doute','marquer une concession'],'préciser ou énumérer','À savoir annonce des éléments qui explicitent ce qui précède.'],
['«Entendre par» signifie ici…',['donner le sens attribué à une expression','écouter attentivement un bruit','refuser une proposition'],'donner le sens attribué à une expression','On précise ainsi la définition retenue dans un contexte.'],
['Quelle expression ajoute une précision ?',['Plus précisément, le délai est de trois semaines.','Malgré cela, le délai est de trois semaines.','Auparavant, le délai est de trois semaines.'],'Plus précisément, le délai est de trois semaines.','Plus précisément annonce une information plus détaillée.']
]),
L(58, "La comparaison avancée et les proportions", [
['à la différence de','على خلاف'],['à proportion de','بقدر'],['dans une moindre mesure','بدرجة أقل'],['nettement supérieur','أعلى بوضوح'],['sensiblement inférieur','أقل بصورة ملحوظة'],['un écart','فارق'],['une proportion','نسبة'],['un ordre de grandeur','رتبة مقدار']
], [
['À la différence du trimestre précédent, les dépenses ont diminué.','على خلاف الربع السابق، انخفضت النفقات.'],['La demande progresse, mais dans une moindre mesure que prévu.','يزداد الطلب، لكن بدرجة أقل مما كان متوقعاً.'],['Le second échantillon est nettement supérieur au premier.','العينة الثانية أكبر من الأولى بوضوح.'],['L’écart entre les deux estimations reste relativement faible.','يظل الفارق بين التقديرين محدوداً نسبياً.']
], [
['«Dans une moindre mesure» signifie…',['avec une intensité plus faible','dans une proportion identique','de façon absolument certaine'],'avec une intensité plus faible','L’expression indique que le phénomène existe, mais à un degré réduit.'],
['«À la différence de» introduit…',['un contraste entre deux éléments','une conséquence obligatoire','une condition temporelle'],'un contraste entre deux éléments','Cette locution met en opposition deux situations ou objets.'],
['Un «ordre de grandeur» donne…',['une estimation de l’échelle ou du niveau','une valeur toujours exacte au centime','une opinion sans référence'],'une estimation de l’échelle ou du niveau','Il s’agit d’une approximation permettant de situer une quantité.'],
['Quelle phrase compare correctement deux résultats ?',['Le taux A est sensiblement inférieur au taux B.','Le taux A est sensiblement inférieur que le taux B.','Le taux A est inférieur sensiblement de le taux B.'],'Le taux A est sensiblement inférieur au taux B.','Inférieur se construit avec à : inférieur au taux B.']
]),
L(59, "La prise de position et la réfutation argumentée", [
['il n’en demeure pas moins que','ومع ذلك لا يزال صحيحاً أن'],['rien ne permet d’affirmer que','لا شيء يتيح الجزم بأن'],['remettre en question','يشكك في'],['réfuter','يدحض'],['étayer','يدعم بالأدلة'],['un contre-argument','حجة مضادة'],['une objection','اعتراض'],['une prémisse','مقدمة منطقية']
], [
['Rien ne permet d’affirmer que cette corrélation implique une causalité.','لا شيء يتيح الجزم بأن هذا الارتباط يعني وجود علاقة سببية.'],['Cette objection mérite d’être examinée avant de conclure.','يستحق هذا الاعتراض الدراسة قبل الوصول إلى نتيجة.'],['Les données disponibles étayent l’hypothèse sans la démontrer définitivement.','تدعم البيانات المتاحة الفرضية دون إثباتها بصورة نهائية.'],['Il n’en demeure pas moins que les risques doivent être évalués.','ومع ذلك، تظل المخاطر بحاجة إلى التقييم.']
], [
['«Étayer une hypothèse» signifie…',['la soutenir par des éléments','la supprimer sans examen','la répéter sans preuve'],'la soutenir par des éléments','Étayer consiste à apporter des arguments ou des données à l’appui.'],
['«Réfuter» signifie…',['montrer qu’un argument est erroné','confirmer sans réserve','résumer sans analyser'],'montrer qu’un argument est erroné','Réfuter une thèse revient à en contester la validité par un raisonnement.'],
['Une prémisse est…',['une proposition de départ dans un raisonnement','la conclusion finale uniquement','un exemple décoratif'],'une proposition de départ dans un raisonnement','Les prémisses servent de base à une déduction ou à un argument.'],
['Quelle phrase distingue corrélation et causalité ?',['Une corrélation ne prouve pas à elle seule un lien causal.','Toute corrélation démontre nécessairement une cause.','Une cause et une corrélation sont toujours identiques.'],'Une corrélation ne prouve pas à elle seule un lien causal.','La phrase évite de confondre association statistique et relation de cause à effet.']
]),
L(60, "La synthèse critique et la hiérarchisation des informations", [
['hiérarchiser','يرتب حسب الأهمية'],['une donnée probante','بيّنة داعمة'],['un élément secondaire','عنصر ثانوي'],['un enjeu central','قضية محورية'],['mettre en perspective','يضع في سياقه'],['une limite méthodologique','قيد منهجي'],['un bilan critique','تقييم نقدي'],['une conclusion étayée','خلاصة مدعومة']
], [
['Il faut hiérarchiser les informations selon leur pertinence et leur fiabilité.','ينبغي ترتيب المعلومات بحسب صلتها بالموضوع وموثوقيتها.'],['Cette donnée est probante, mais elle doit être mise en perspective.','هذه البيانات داعمة، لكن ينبغي وضعها في سياقها.'],['La synthèse distingue les enjeux centraux des éléments secondaires.','تميز الخلاصة بين القضايا المحورية والعناصر الثانوية.'],['Une conclusion étayée tient compte des résultats et des limites méthodologiques.','تراعي الخلاصة المدعومة النتائج والقيود المنهجية.']
], [
['«Hiérarchiser les informations» consiste à…',['les classer selon leur importance','les présenter au hasard','supprimer toute source'],'les classer selon leur importance','Hiérarchiser revient à établir un ordre de priorité.'],
['«Mettre en perspective» signifie…',['interpréter un élément dans son contexte','le répéter sans explication','le considérer isolément obligatoirement'],'interpréter un élément dans son contexte','La mise en perspective relie une information à son contexte et à d’autres éléments.'],
['Une limite méthodologique concerne…',['les contraintes de la méthode utilisée','le prix de vente uniquement','la ponctuation du titre'],'les contraintes de la méthode utilisée','Elle signale ce que la méthode ne permet pas de mesurer ou de conclure.'],
['Une conclusion étayée doit…',['s’appuyer sur des éléments analysés et reconnaître leurs limites','ignorer les résultats contradictoires','affirmer davantage que les données ne permettent'],'s’appuyer sur des éléments analysés et reconnaître leurs limites','Une conclusion solide relie les preuves à la portée réelle du raisonnement.']
])
,
L(61, "Le discours indirect et la concordance des temps", [
['rapporter les propos','ينقل الكلام'],['un témoignage','شهادة'],['selon lui','بحسب قوله'],['prétendre que','يدّعي أن'],['déclarer que','يصرّح بأن'],['la concordance des temps','توافق الأزمنة'],['un propos rapporté','قول منقول'],['une déclaration','تصريح']
], [
['Elle a expliqué qu’elle terminerait le rapport le lendemain.','أوضحت أنها ستنهي التقرير في اليوم التالي.'],['Le témoin a déclaré qu’il avait entendu un bruit inhabituel.','صرّح الشاهد بأنه سمع صوتاً غير معتاد.'],['Il affirme qu’il connaît déjà les nouvelles règles.','يؤكد أنه يعرف القواعد الجديدة بالفعل.'],['La responsable a précisé que la réunion commencerait à neuf heures.','أوضحت المسؤولة أن الاجتماع سيبدأ في التاسعة.']
], [
['Après «il a expliqué que», un futur peut devenir…',['un conditionnel présent','un impératif','un passé simple obligatoire'],'un conditionnel présent','Dans un récit au passé, le futur est souvent transposé au conditionnel présent.'],
['«Elle a dit : je suis prête» devient…',['Elle a dit qu’elle était prête.','Elle a dit qu’elle est prête hier.','Elle a dit être prête demain hier.'],'Elle a dit qu’elle était prête.','Le présent se transpose généralement à l’imparfait après un verbe introducteur au passé.'],
['«Il avait terminé» reste généralement…',['au plus-que-parfait','au futur simple','à l’impératif'],'au plus-que-parfait','Le plus-que-parfait marque une antériorité déjà située dans le passé.'],
['Quelle phrase rapporte correctement une question ?',['Elle a demandé si nous étions disponibles.','Elle a demandé que si nous sommes disponibles ?','Elle a demandé étions-nous disponibles.'],'Elle a demandé si nous étions disponibles.','Une question fermée indirecte est introduite par si et adopte l’ordre déclaratif.']
]),
L(62, "Les pronoms relatifs composés", [
['auquel','الذي / التي إليه'],['à laquelle','التي إليها'],['auxquels','الذين / التي إليهم'],['duquel','الذي منه'],['de laquelle','التي منها'],['desquels','الذين منهم'],['au sujet duquel','الذي بشأنه'],['un antécédent','اسم سابق يعود عليه الضمير']
], [
['Le projet auquel elle participe sera présenté demain.','المشروع الذي تشارك فيه سيُعرض غداً.'],['Voici la question à laquelle nous devons répondre.','هذا هو السؤال الذي علينا الإجابة عنه.'],['Les organismes auprès desquels nous intervenons ont adopté un nouveau calendrier.','الهيئات التي نتعاون معها اعتمدت جدولاً جديداً.'],['Le contexte dans lequel cette décision a été prise est complexe.','السياق الذي اتُّخذ فيه هذا القرار معقد.']
], [
['«Participer à un projet» devient «le projet…»',['auquel je participe','duquel je participe','que je participe'],'auquel je participe','Le verbe participer se construit avec à ; on emploie auquel pour reprendre projet.'],
['Le féminin singulier de «auquel» est…',['à laquelle','duquel','auxquels'],'à laquelle','Le pronom s’accorde en genre et en nombre avec son antécédent.'],
['«Les collègues avec… je travaille» demande…',['lesquels','auquel','duquel'],'lesquels','Avec est suivi du pronom relatif composé lesquels au masculin pluriel.'],
['Quelle proposition utilise correctement le pronom relatif composé ?',['La raison pour laquelle il est parti reste inconnue.','La raison auquel il est parti reste inconnue.','La raison duquel il est parti reste inconnue.'],'La raison pour laquelle il est parti reste inconnue.','Pour laquelle s’accorde avec raison, féminin singulier.']
]),
L(63, "Le gérondif et l’expression de la simultanéité", [
['en faisant','أثناء القيام بـ'],['tout en sachant','مع العلم بـ'],['un gérondif','صيغة المصدر مع en'],['simultanément','في الوقت نفسه'],['un moyen','وسيلة'],['une manière','طريقة'],['éviter de','يتجنب أن'],['progresser','يتقدم']
], [
['Elle a appris le vocabulaire en lisant chaque jour.','تعلمت المفردات من خلال القراءة يومياً.'],['Tout en reconnaissant les difficultés, il propose une solution.','مع اعترافه بالصعوبات، يقترح حلاً.'],['On peut réduire les erreurs en vérifiant les accords.','يمكن تقليل الأخطاء عبر التحقق من المطابقة.'],['Il a répondu calmement tout en prenant des notes.','أجاب بهدوء بينما كان يدون الملاحظات.']
], [
['Le gérondif se forme avec…',['en + participe présent','avoir + participe passé','de + infinitif'],'en + participe présent','Le gérondif est formé de en suivi du participe présent.'],
['Dans «Il progresse en écoutant», quelle relation le gérondif souligne-t-il ?',['le moyen ou la manière','une possession','une obligation passée'],'le moyen ou la manière','La pratique est le moyen par lequel elle apprend.'],
['Le sujet du gérondif est normalement…',['le même que celui du verbe principal','toujours différent','un objet inanimé uniquement'],'le même que celui du verbe principal','Le sujet implicite du gérondif doit normalement correspondre au sujet de la proposition principale.'],
['Quelle formulation emploie correctement le gérondif ?',['Tout en travaillant, il écoute un cours.','Tout travaillant en, il écoute un cours.','En tout travaille, il écoute un cours.'],'Tout en travaillant, il écoute un cours.','Tout en peut renforcer le gérondif pour souligner la simultanéité ou le contraste.']
]),
L(64, "La voix passive et la mise en avant du résultat", [
['être publié','يُنشر'],['être adopté','يُعتمد'],['un agent','القائم بالفعل'],['un complément d’agent','متمم يذكر الفاعل'],['une procédure','إجراء'],['une mesure','تدبير'],['mettre l’accent sur','يركز على'],['un résultat','نتيجة']
], [
['Le rapport sera publié par le comité la semaine prochaine.','سيُنشر التقرير من قبل اللجنة الأسبوع المقبل.'],['Les nouvelles règles ont été adoptées à l’unanimité.','اعتُمدت القواعد الجديدة بالإجماع.'],['La décision est annoncée aux participants.','يُعلن القرار للمشاركين.'],['Les dossiers doivent être vérifiés avant leur archivage.','يجب التحقق من الملفات قبل أرشفتها.']
], [
['La voix passive se construit avec…',['être + participe passé','avoir + infinitif','aller + gérondif'],'être + participe passé','Le passif utilise être conjugué au temps voulu, suivi du participe passé accordé avec le sujet.'],
['«Le comité adopte la règle» au passif devient…',['La règle est adoptée par le comité.','La règle adopte le comité.','Le comité est adopté par la règle.'],'La règle est adoptée par le comité.','Le complément direct devient sujet de la phrase passive.'],
['Dans une phrase passive, le complément d’agent est souvent introduit par…',['par','depuis','chez'],'par','Par introduit généralement l’auteur de l’action dans une construction passive.'],
['Quelle phrase passive est correctement accordée ?',['Les décisions ont été prises.','Les décisions a été pris.','Les décisions sont pris.'],'Les décisions ont été prises.','Le participe passé prises s’accorde avec le sujet féminin pluriel décisions.']
]),
L(65, "Le subjonctif après les expressions de doute et de sentiment", [
['bien que','bien que / رغم أن'],['quoique','مع أن'],['craindre que','يخشى أن'],['regretter que','يأسف لأن'],['être surpris que','يتفاجأ بأن'],['il est douteux que','من المشكوك فيه أن'],['une incertitude','عدم يقين'],['une émotion','انفعال']
], [
['Je regrette que nous ne puissions pas rester plus longtemps.','يؤسفني أننا لا نستطيع البقاء مدة أطول.'],['Elle craint que le délai ne soit trop court.','تخشى أن تكون المهلة قصيرة جداً.'],['Bien que la tâche soit difficile, ils poursuivent leurs efforts.','رغم أن المهمة صعبة، يواصلون جهودهم.'],['Il est douteux que cette estimation soit exacte.','من المشكوك فيه أن يكون هذا التقدير دقيقاً.']
], [
['Après «je regrette que», on emploie généralement…',['le subjonctif','le futur simple','l’infinitif sans préposition'],'le subjonctif','Le regret exprimé par une proposition en que appelle normalement le subjonctif.'],
['«Il est douteux que» exprime…',['une incertitude','une certitude absolue','une conséquence temporelle'],'une incertitude','Le doute porte sur la réalisation du fait et entraîne le subjonctif.'],
['Dans «Elle craint que cela ne change», le ne est…',['explétif et ne marque pas une négation','une négation obligatoire du verbe','un article'],'explétif et ne marque pas une négation','Après certaines expressions de crainte, ne peut être explétif sans valeur négative.'],
['Quelle proposition appelle le subjonctif dans ce contexte ?',['Quoique le trajet soit long, nous partirons.','Quoique le trajet est long, nous partirons.','Quoique le trajet sera long, nous partirons.'],'Quoique le trajet soit long, nous partirons.','Quoique exprime la concession et est normalement suivi du subjonctif.']
]),
L(66, "Les hypothèses avec si et les conséquences", [
['si + imparfait','إذا + الماضي الناقص'],['si + plus-que-parfait','إذا + الماضي الأسبق'],['une conséquence probable','نتيجة محتملة'],['une hypothèse irréelle','فرضية غير واقعية'],['à supposer que','على افتراض أن'],['dans le cas où','في الحالة التي'],['sinon','وإلا'],['un scénario','سيناريو']
], [
['Si nous avions davantage de temps, nous approfondirions cette question.','لو كان لدينا وقت أكثر، لتعمقنا في هذه المسألة.'],['Si elle avait vérifié le document, elle aurait repéré l’erreur.','لو تحققت من الوثيقة لكانت اكتشفت الخطأ.'],['Dans le cas où le train serait annulé, prévoyez un autre trajet.','في حال إلغاء القطار، خططوا لمسار آخر.'],['À supposer que les chiffres soient exacts, le résultat reste préoccupant.','على افتراض أن الأرقام صحيحة، تظل النتيجة مثيرة للقلق.']
], [
['«Si + imparfait» peut être suivi de…',['conditionnel présent','subjonctif passé obligatoirement','impératif passé'],'conditionnel présent','Cette structure exprime une hypothèse et sa conséquence éventuelle au conditionnel présent.'],
['La structure «si + plus-que-parfait» se combine souvent avec…',['conditionnel passé','présent de l’indicatif','futur simple'],'conditionnel passé','Elle exprime une hypothèse passée non réalisée et sa conséquence imaginaire.'],
['Quelle phrase respecte la concordance des temps ?',['Si j’avais su, je serais venu.','Si j’aurais su, je serais venu.','Si je saurais, je serais venu.'],'Si j’avais su, je serais venu.','Après si dans une hypothèse passée, on emploie le plus-que-parfait, jamais le conditionnel.'],
['«À supposer que» est suivi normalement du…',['subjonctif','passé simple','participe passé seul'],'subjonctif','Cette locution introduit une hypothèse et appelle le subjonctif.']
]),
L(67, "Les articulateurs de cause, de conséquence et de but", [
['étant donné que','نظراً إلى أن'],['dans la mesure où','بما أن / بقدر ما'],['si bien que','بحيث إن'],['de sorte que','على نحو يجعل'],['afin que','لكي'],['de peur que','خشية أن'],['une finalité','غاية'],['un enchaînement logique','تسلسل منطقي']
], [
['Étant donné que les places sont limitées, inscrivez-vous rapidement.','نظراً إلى أن الأماكن محدودة، سجلوا بسرعة.'],['La demande a augmenté, si bien que les délais se sont allongés.','ازداد الطلب، بحيث طالت المهل.'],['Nous clarifions les consignes afin que chacun puisse participer.','نوضح التعليمات لكي يتمكن الجميع من المشاركة.'],['Il a sauvegardé le fichier de peur que les données ne soient perdues.','حفظ الملف خشية ضياع البيانات.']
], [
['Quel rôle joue «étant donné que» dans cette phrase ?',['une cause','une opposition','une comparaison'],'une cause','Cette locution présente la raison qui explique la situation.'],
['«Si bien que» introduit généralement…',['une conséquence','une condition négative','un discours rapporté'],'une conséquence','Si bien que relie un fait à son résultat.'],
['Après «afin que», on emploie normalement…',['le subjonctif','l’indicatif futur','l’infinitif sans sujet dans tous les cas'],'le subjonctif','Afin que introduit un but avec un sujet exprimé et le subjonctif.'],
['Quelle phrase exprime correctement la finalité ?',['Elle répète la consigne afin que tous comprennent.','Elle répète la consigne étant donné que tous comprennent.','Elle répète la consigne si bien que tous comprennent.'],'Elle répète la consigne afin que tous comprennent.','Afin que exprime le but recherché, et non la cause ou le résultat.']
]),
L(68, "Les prépositions et les constructions verbales", [
['dépendre de','يعتمد على'],['assister à','يحضر'],['se souvenir de','يتذكر'],['renoncer à','يتخلى عن'],['s’occuper de','يهتم بـ'],['contribuer à','يساهم في'],['un complément','متمم'],['une construction verbale','تركيب الفعل']
], [
['La réussite dépend de la régularité du travail.','يعتمد النجاح على انتظام العمل.'],['Plusieurs experts assisteront à la conférence.','سيحضر عدة خبراء المؤتمر.'],['Elle se souvient de la première leçon.','تتذكر الدرس الأول.'],['Cette initiative contribue à améliorer les échanges.','تسهم هذه المبادرة في تحسين التبادلات.']
], [
['«Dépendre» se construit avec…',['de','à','sur obligatoirement'],'de','On dit dépendre de quelque chose ou de quelqu’un.'],
['La construction correcte est…',['assister à une réunion','assister de une réunion','assister une réunion dans ce sens'],'assister à une réunion','Assister à signifie être présent à un événement.'],
['«Renoncer» se construit avec…',['à','de','par'],'à','On renonce à un projet, à une habitude ou à une possibilité.'],
['Quelle phrase respecte la préposition exigée par le verbe ?',['Elle s’occupe des inscriptions.','Elle s’occupe à les inscriptions.','Elle s’occupe par les inscriptions.'],'Elle s’occupe des inscriptions.','S’occuper de exige la préposition de, qui se contracte avec les.']
]),
L(69, "Les expressions de quantité, de restriction et de nuance", [
['la plupart de','معظم'],['une minorité de','أقلية من'],['à peine','بالكاد'],['tout au plus','على الأكثر'],['d’autant plus que','ولا سيما أن'],['ne… guère','نادراً / ليس كثيراً'],['une quantité','كمية'],['une réserve','تحفظ']
], [
['La plupart des participants ont répondu avant la date limite.','أجاب معظم المشاركين قبل الموعد النهائي.'],['Il reste à peine quelques minutes pour terminer.','لم يتبق سوى بضع دقائق بالكاد للانتهاء.'],['Cette solution est d’autant plus utile qu’elle est facile à appliquer.','هذا الحل مفيد أكثر لأنه سهل التطبيق.'],['Les résultats ne diffèrent guère de ceux de l’année précédente.','لا تختلف النتائج كثيراً عن نتائج العام السابق.']
], [
['«La plupart de» est suivi d’un nom qui indique…',['un ensemble majoritaire','une négation totale','une comparaison obligatoire'],'un ensemble majoritaire','La locution désigne la majorité d’un groupe.'],
['«À peine» signifie ici…',['presque pas ou tout juste','en grande quantité','avec certitude absolue'],'presque pas ou tout juste','À peine marque une quantité ou une intensité très faible.'],
['«Ne… guère» exprime…',['une négation atténuée','une obligation','une cause'],'une négation atténuée','Guère signifie peu ou pas beaucoup dans une construction négative.'],
['Quelle formulation exprime correctement une nuance de quantité ?',['La plupart des dossiers sont complets.','La plupart de dossiers est complet.','La plupart les dossiers sont complet.'],'La plupart des dossiers sont complets.','La plupart de se contracte en des devant les, et le verbe s’accorde généralement avec le sens pluriel.']
]),
L(70, "La rédaction structurée et la cohésion d’un texte", [
['une introduction','مقدمة'],['une transition','انتقال بين الأفكار'],['un paragraphe argumentatif','فقرة حجاجية'],['une thèse','أطروحة'],['un exemple pertinent','مثال مناسب'],['une conclusion','خاتمة'],['la cohésion','تماسك النص'],['un fil conducteur','خيط ناظم']
], [
['Une introduction efficace présente le sujet et annonce le plan.','تقدم المقدمة الفعالة الموضوع وتعلن الخطة.'],['Chaque paragraphe développe une idée principale à l’aide d’arguments.','تطور كل فقرة فكرة رئيسية باستخدام الحجج.'],['Une transition claire relie les différentes étapes du raisonnement.','يربط الانتقال الواضح بين مراحل الاستدلال المختلفة.'],['La conclusion répond à la problématique sans introduire un argument entièrement nouveau.','تجيب الخاتمة عن الإشكالية دون تقديم حجة جديدة تماماً.']
], [
['Une introduction structurée doit notamment…',['présenter le sujet et orienter le lecteur','répéter toute la conclusion','multiplier les exemples sans thème'],'présenter le sujet et orienter le lecteur','L’introduction situe le sujet et annonce le parcours du texte.'],
['Un paragraphe argumentatif efficace contient…',['une idée directrice et des éléments qui la soutiennent','plusieurs sujets sans lien','une liste de mots sans phrase'],'une idée directrice et des éléments qui la soutiennent','La cohérence d’un paragraphe dépend d’une idée principale développée et justifiée.'],
['Une transition sert à…',['assurer le lien logique entre deux parties','remplacer tous les verbes','supprimer la progression du texte'],'assurer le lien logique entre deux parties','Les transitions rendent explicite la relation entre les étapes du raisonnement.'],
['Quelle conclusion est la plus pertinente ?',['Elle répond à la question en synthétisant les arguments essentiels.','Elle ajoute un sujet sans rapport avec le texte.','Elle répète le titre sans apporter de bilan.'],'Elle répond à la question en synthétisant les arguments essentiels.','Une conclusion efficace formule un bilan cohérent avec le développement.']
]),
L(71, "La gestion des désaccords et la négociation", [["un désaccord","خلاف"],["un compromis","حل وسط"],["un enjeu","رهان / مسألة مهمة"],["une concession","تنازل"],["un argument","حجة"],["un point de vue","وجهة نظر"],["un terrain d’entente","أرضية مشتركة"],["une négociation","مفاوضات"]], [["Les deux équipes ont trouvé un terrain d’entente après plusieurs échanges.","توصل الفريقان إلى أرضية مشتركة بعد نقاشات عدة."],["Un compromis durable suppose des concessions réciproques.","يتطلب الحل الوسط المستدام تنازلات متبادلة."],["Elle a reformulé son argument afin d’éviter un malentendu.","أعادت صياغة حجتها لتجنب سوء الفهم."],["La négociation porte autant sur les priorités que sur les moyens.","تتناول المفاوضات الأولويات والوسائل معاً."]], [["Un compromis est…",["une solution acceptable pour les parties","un refus de discuter","une décision imposée sans échange"],"une solution acceptable pour les parties","Un compromis rapproche des positions différentes."],["Une concession consiste à…",["abandonner une partie de ses exigences","renforcer toutes ses demandes","interrompre la conversation"],"abandonner une partie de ses exigences","Faire une concession signifie céder sur un point."],["«Reformuler» un argument permet de…",["l’exprimer autrement plus clairement","le supprimer définitivement","changer de sujet"],"l’exprimer autrement plus clairement","La reformulation vérifie la compréhension et clarifie le propos."],["Quelle expression indique une recherche d’accord ?",["trouver un terrain d’entente","rompre tout dialogue","rejeter chaque proposition"],"trouver un terrain d’entente","Cette expression désigne un point d’accord possible."]]),
L(72, "Les médias, les sources et la fiabilité de l’information", [["une source fiable","مصدر موثوق"],["un témoignage","شهادة"],["une rumeur","شائعة"],["un recoupement","تحقق من مصادر متعددة"],["un biais","تحيز"],["une donnée vérifiable","معلومة قابلة للتحقق"],["la désinformation","تضليل إعلامي"],["un fait établi","حقيقة مثبتة"]], [["Avant de partager cette nouvelle, vérifiez l’origine de la source.","قبل مشاركة هذا الخبر، تحققوا من مصدره."],["Le recoupement de plusieurs témoignages renforce la crédibilité de l’enquête.","تعزز مقارنة عدة شهادات مصداقية التحقيق."],["Un titre spectaculaire peut masquer un biais dans la présentation des faits.","قد يخفي العنوان المثير تحيزاً في عرض الوقائع."],["Il faut distinguer une donnée vérifiable d’une simple rumeur.","ينبغي التمييز بين معلومة قابلة للتحقق وشائعة عابرة."]], [["Le recoupement consiste à…",["comparer plusieurs sources indépendantes","répéter une seule rumeur","ignorer les contradictions"],"comparer plusieurs sources indépendantes","Le recoupement permet de vérifier une information par plusieurs voies."],["Un biais est…",["une déformation liée à un point de vue","une preuve irréfutable","une donnée toujours neutre"],"une déformation liée à un point de vue","Un biais influence la sélection ou l’interprétation des faits."],["La désinformation vise à…",["induire le public en erreur","corriger une faute de frappe","présenter une source complète"],"induire le public en erreur","La désinformation diffuse volontairement des informations trompeuses."],["Quelle démarche est la plus rigoureuse ?",["vérifier l’auteur, la date et les sources","se fier uniquement au titre","partager avant de lire"],"vérifier l’auteur, la date et les sources","La vérification porte sur l’origine et la corroboration de l’information."]]),
L(73, "Les démarches administratives et les documents officiels", [["un justificatif","مستند إثبات"],["un formulaire","استمارة"],["une échéance","موعد نهائي"],["un dossier complet","ملف مكتمل"],["une pièce jointe","مرفق"],["un récépissé","إيصال استلام"],["une démarche","إجراء"],["un renouvellement","تجديد"]], [["Veuillez joindre un justificatif de domicile au formulaire.","يرجى إرفاق إثبات السكن بالاستمارة."],["Le dossier doit être déposé avant l’échéance indiquée.","يجب تقديم الملف قبل الموعد المحدد."],["Un récépissé vous sera remis après l’enregistrement de la demande.","سيُسلّم إليك إيصال بعد تسجيل الطلب."],["La procédure de renouvellement exige deux pièces supplémentaires.","يتطلب إجراء التجديد مستندين إضافيين."]], [["Un justificatif sert à…",["apporter une preuve","remplacer une signature","annuler une échéance"],"apporter une preuve","Un justificatif confirme une information déclarée."],["Une pièce jointe est…",["un document ajouté à un envoi","un rendez-vous oral","un formulaire vide"],"un document ajouté à un envoi","Une pièce jointe accompagne un courrier ou un courriel."],["Un récépissé confirme généralement…",["la réception d’un document ou d’une demande","le refus automatique d’un dossier","la date de naissance"],"la réception d’un document ou d’une demande","Le récépissé atteste qu’un dépôt a été reçu."],["«Avant l’échéance» signifie…",["avant la date limite","après plusieurs mois","sans aucune date"],"avant la date limite","L’échéance est la date à laquelle une action doit être faite."]]),
L(74, "L’environnement urbain et l’aménagement du territoire", [["un aménagement","تهيئة"],["un espace vert","مساحة خضراء"],["la mobilité douce","التنقل المستدام"],["un réseau de transport","شبكة نقل"],["la densification","زيادة الكثافة العمرانية"],["une infrastructure","بنية تحتية"],["la périphérie","الضواحي"],["la qualité de vie","جودة الحياة"]], [["La ville investit dans les pistes cyclables et les espaces verts.","تستثمر المدينة في مسارات الدراجات والمساحات الخضراء."],["Un réseau de transport cohérent réduit la dépendance à la voiture.","تقلل شبكة النقل المتناسقة الاعتماد على السيارة."],["La densification doit s’accompagner d’infrastructures adaptées.","ينبغي أن تصاحب زيادة الكثافة العمرانية بنية تحتية مناسبة."],["Les habitants de la périphérie réclament des services de proximité.","يطالب سكان الضواحي بخدمات قريبة."]], [["La mobilité douce comprend notamment…",["la marche et le vélo","les vols long-courriers","le transport de marchandises uniquement"],"la marche et le vélo","La mobilité douce privilégie les déplacements peu polluants."],["La densification urbaine désigne…",["une augmentation de la concentration des constructions et habitants","la disparition de tout logement","l’éloignement des services"],"une augmentation de la concentration des constructions et habitants","La densification augmente l’intensité d’occupation d’un espace."],["Un espace vert est…",["un lieu végétalisé accessible ou aménagé","une zone industrielle fermée","un parking souterrain"],"un lieu végétalisé accessible ou aménagé","Les espaces verts contribuent au cadre de vie."],["Quelle formulation exprime une condition nécessaire ?",["La densification doit s’accompagner d’infrastructures adaptées.","La densification remplace tous les services.","Les infrastructures sont toujours inutiles."],"La densification doit s’accompagner d’infrastructures adaptées.","S’accompagner de marque ici une exigence complémentaire."]]),
L(75, "La santé publique et la prévention", [["la prévention","وقاية"],["un dépistage","فحص مبكر"],["une campagne de sensibilisation","حملة توعية"],["un facteur de risque","عامل خطر"],["une prise en charge","رعاية / متابعة"],["une mesure sanitaire","إجراء صحي"],["une habitude de vie","عادة معيشية"],["une population vulnérable","فئة معرضة للخطر"]], [["Le dépistage précoce facilite parfois une prise en charge adaptée.","يسهل الكشف المبكر أحياناً تقديم رعاية مناسبة."],["La campagne insiste sur les facteurs de risque évitables.","تركز الحملة على عوامل الخطر التي يمكن تجنبها."],["Les mesures sanitaires doivent tenir compte des populations vulnérables.","ينبغي أن تراعي التدابير الصحية الفئات الأكثر عرضة للخطر."],["La prévention repose aussi sur l’accès à une information claire.","تعتمد الوقاية أيضاً على الوصول إلى معلومات واضحة."]], [["Le dépistage vise à…",["repérer précocement un problème éventuel","remplacer tous les traitements","garantir une absence totale de risque"],"repérer précocement un problème éventuel","Le dépistage cherche à identifier tôt une situation qui nécessite une évaluation."],["Un facteur de risque est…",["un élément associé à une probabilité accrue","une garantie de guérison","un document administratif"],"un élément associé à une probabilité accrue","Un facteur de risque augmente une probabilité sans rendre l’issue certaine."],["Une campagne de sensibilisation cherche à…",["informer et faire évoluer les comportements","cacher les informations au public","supprimer le débat"],"informer et faire évoluer les comportements","La sensibilisation vise la compréhension et la prévention."],["«Une prise en charge adaptée» signifie…",["un accompagnement correspondant aux besoins","une réponse identique dans tous les cas","un refus de suivi"],"un accompagnement correspondant aux besoins","La prise en charge tient compte de la situation de la personne."]]),
L(76, "Le travail en équipe et la conduite de projet", [["un cahier des charges","دفتر الشروط"],["un livrable","مخرج / تسليم"],["une répartition des tâches","توزيع المهام"],["un échéancier","جدول زمني"],["un retour constructif","ملاحظات بناءة"],["un obstacle","عائق"],["une coordination","تنسيق"],["un bilan d’étape","تقييم مرحلي"]], [["Le cahier des charges précise les objectifs et les contraintes du projet.","يحدد دفتر الشروط أهداف المشروع وقيوده."],["La répartition des tâches doit rester claire et équilibrée.","ينبغي أن يظل توزيع المهام واضحاً ومتوازناً."],["Un bilan d’étape permet de repérer les retards éventuels.","يسمح التقييم المرحلي باكتشاف التأخيرات المحتملة."],["Les retours constructifs améliorent la qualité des livrables.","تحسن الملاحظات البناءة جودة المخرجات."]], [["Un livrable est…",["un résultat concret à remettre","une réunion sans objectif","un obstacle imprévu"],"un résultat concret à remettre","Un livrable est un élément produit dans le cadre d’un projet."],["Un échéancier présente…",["les étapes et leurs dates prévues","les opinions personnelles","les dépenses d’un autre projet"],"les étapes et leurs dates prévues","L’échéancier organise le calendrier du travail."],["Un retour constructif doit…",["aider à améliorer le travail","humilier son destinataire","éviter tout exemple précis"],"aider à améliorer le travail","Un retour utile décrit les points à renforcer et propose des pistes."],["Un bilan d’étape sert à…",["évaluer l’avancement et ajuster le plan","remplacer le cahier des charges","clore le projet avant son début"],"évaluer l’avancement et ajuster le plan","Le bilan intermédiaire mesure la progression et aide à décider."]]),
L(77, "Les émotions, les réactions et la communication nuancée", [["un ressenti","شعور داخلي"],["un malentendu","سوء فهم"],["une appréhension","توجس"],["un soulagement","ارتياح"],["une frustration","إحباط"],["une réaction mesurée","رد فعل متزن"],["faire preuve d’empathie","إظهار التعاطف"],["prendre du recul","التروي والنظر من بعيد"]], [["Elle a pris du recul avant de répondre à la critique.","تمهلت قبل الرد على النقد."],["Un malentendu peut être dissipé par une question précise.","يمكن إزالة سوء الفهم بسؤال محدد."],["Il a exprimé son désaccord avec une réaction mesurée.","عبّر عن اعتراضه برد فعل متزن."],["Faire preuve d’empathie ne signifie pas renoncer à son point de vue.","إظهار التعاطف لا يعني التخلي عن وجهة النظر."]], [["Prendre du recul signifie…",["examiner la situation avec davantage de distance","réagir immédiatement sans réfléchir","refuser toute explication"],"examiner la situation avec davantage de distance","L’expression invite à ne pas se laisser emporter par la réaction immédiate."],["Dissiper un malentendu, c’est…",["clarifier ce qui a été mal compris","aggraver volontairement le conflit","changer de sujet sans explication"],"clarifier ce qui a été mal compris","Dissiper signifie faire disparaître une confusion."],["Une réaction mesurée est…",["proportionnée et réfléchie","excessive et impulsive","toujours silencieuse"],"proportionnée et réfléchie","Mesuré indique une réaction contrôlée et adaptée."],["L’empathie consiste à…",["essayer de comprendre le vécu d’autrui","imposer son avis","nier les émotions des autres"],"essayer de comprendre le vécu d’autrui","L’empathie suppose de considérer le point de vue d’une autre personne."]]),
L(78, "Les conditions, les hypothèses et les conséquences", [["une hypothèse","فرضية"],["une éventualité","احتمال"],["à condition que","بشرط أن"],["pourvu que","شريطة أن"],["dans la mesure où","بقدر ما / بما أن"],["une conséquence indirecte","نتيجة غير مباشرة"],["un scénario","سيناريو"],["une réserve","تحفظ"]], [["Le projet sera prolongé à condition que les résultats soient concluants.","سيتم تمديد المشروع بشرط أن تكون النتائج حاسمة."],["Pourvu que chacun respecte le calendrier, le travail avancera.","شريطة أن يحترم الجميع الجدول، سيتقدم العمل."],["Cette mesure est pertinente dans la mesure où elle répond au besoin identifié.","هذا الإجراء مناسب بقدر ما يستجيب للحاجة المحددة."],["Il faut envisager les conséquences indirectes de chaque scénario.","ينبغي دراسة النتائج غير المباشرة لكل سيناريو."]], [["«À condition que» introduit…",["une condition","une opposition","une comparaison"],"une condition","Cette locution introduit une condition nécessaire."],["Après «à condition que», on emploie généralement…",["le subjonctif","l’infinitif passé uniquement","le futur simple obligatoirement"],"le subjonctif","La locution à condition que est suivie du subjonctif."],["«Pourvu que» exprime…",["un souhait ou une condition","une certitude passée","une conséquence déjà réalisée"],"un souhait ou une condition","Pourvu que introduit une condition souhaitée."],["Une conséquence indirecte est…",["un effet qui résulte d’une situation sans être immédiat","la cause initiale","une répétition exacte"],"un effet qui résulte d’une situation sans être immédiat","Une conséquence indirecte apparaît par l’intermédiaire d’autres effets."]]),
L(79, "La consommation responsable et les choix du quotidien", [["un circuit court","سلسلة توريد قصيرة"],["la traçabilité","قابلية التتبع"],["un emballage réutilisable","عبوة قابلة لإعادة الاستخدام"],["la durabilité","الاستدامة"],["un achat raisonné","شراء مدروس"],["le gaspillage","هدر"],["une étiquette","ملصق"],["un producteur local","منتج محلي"]], [["La traçabilité permet de mieux connaître l’origine des produits.","تتيح قابلية التتبع معرفة أصل المنتجات بصورة أفضل."],["Privilégier les circuits courts peut soutenir les producteurs locaux.","قد يدعم تفضيل سلاسل التوريد القصيرة المنتجين المحليين."],["Un achat raisonné tient compte de l’utilité et de la durée de vie.","يراعي الشراء المدروس المنفعة والعمر الافتراضي."],["Réduire le gaspillage suppose de planifier les achats.","يتطلب تقليل الهدر التخطيط للمشتريات."]], [["La traçabilité permet de…",["suivre l’origine et le parcours d’un produit","masquer sa provenance","garantir qu’il ne sera jamais utilisé"],"suivre l’origine et le parcours d’un produit","La traçabilité documente les étapes du parcours d’un produit."],["Un circuit court cherche à…",["réduire le nombre d’intermédiaires","multiplier les étapes inutiles","supprimer toute relation commerciale"],"réduire le nombre d’intermédiaires","Les circuits courts rapprochent producteurs et consommateurs."],["Un achat raisonné est…",["un achat réfléchi selon des besoins réels","un achat systématiquement impulsif","un achat sans information"],"un achat réfléchi selon des besoins réels","Raisonné souligne une décision fondée sur l’évaluation."],["Pour réduire le gaspillage alimentaire, il est utile de…",["planifier les quantités nécessaires","acheter sans vérifier les stocks","jeter les produits encore consommables"],"planifier les quantités nécessaires","La planification limite les achats excédentaires et les pertes."]]),
L(80, "La synthèse, la reformulation et la restitution", [["une synthèse","خلاصة مركزة"],["une reformulation","إعادة صياغة"],["une idée essentielle","فكرة أساسية"],["un élément secondaire","عنصر ثانوي"],["une citation","اقتباس"],["un compte rendu","تقرير موجز"],["une restitution fidèle","عرض أمين"],["un fil argumentatif","مسار حجاجي"]], [["La synthèse rassemble les idées essentielles sans reproduire tout le texte.","تجمع الخلاصة الأفكار الأساسية دون إعادة النص كله."],["Une reformulation fidèle conserve le sens tout en changeant la structure.","تحافظ إعادة الصياغة الأمينة على المعنى مع تغيير التركيب."],["Le compte rendu distingue les faits des commentaires personnels.","يميز التقرير الموجز بين الوقائع والتعليقات الشخصية."],["Il convient de hiérarchiser les arguments avant de rédiger la synthèse.","ينبغي ترتيب الحجج حسب أهميتها قبل كتابة الخلاصة."]], [["Une synthèse efficace doit…",["sélectionner et organiser les idées essentielles","reproduire chaque phrase du texte","ajouter des opinions sans les signaler"],"sélectionner et organiser les idées essentielles","La synthèse condense l’information en conservant les points majeurs."],["Reformuler fidèlement signifie…",["conserver le sens avec une autre formulation","modifier volontairement la conclusion","supprimer les liens logiques"],"conserver le sens avec une autre formulation","La reformulation change les mots ou la structure sans déformer le sens."],["Hiérarchiser les arguments consiste à…",["les classer selon leur importance","les présenter au hasard","les supprimer tous"],"les classer selon leur importance","Hiérarchiser établit un ordre de priorité."],["Un compte rendu rigoureux distingue…",["les faits rapportés et les commentaires","les titres et les couleurs","les citations et les dates uniquement"],"les faits rapportés et les commentaires","Cette distinction évite de confondre information et interprétation."]]),
L(81, "Les relations professionnelles", [["la fiabilité","الموثوقية"],["l’autonomie","الاستقلالية"],["l’initiative","المبادرة"],["la ponctualité","الالتزام بالمواعيد"],["la coopération","التعاون"],["la disponibilité","التفرغ"],["la bienveillance","حسن التعامل"],["un engagement","التزام"]], [["La fiabilité renforce la confiance au sein de l’équipe.","تعزز الموثوقية الثقة داخل الفريق."],["Prendre une initiative suppose d’évaluer les conséquences.","تتطلب المبادرة تقييم النتائج."],["La ponctualité facilite l’organisation des réunions.","يسهل الالتزام بالمواعيد تنظيم الاجتماعات."],["La coopération repose sur une communication respectueuse.","يقوم التعاون على التواصل المحترم."]], [["La fiabilité désigne…",["la capacité à tenir ses engagements","une hésitation permanente","un refus de collaborer"],"la capacité à tenir ses engagements","Une personne fiable respecte ses engagements."],["Faire preuve d’autonomie signifie…",["agir avec une indépendance adaptée","attendre toujours des instructions","refuser toute responsabilité"],"agir avec une indépendance adaptée","L’autonomie permet d’avancer sans supervision constante."],["Une initiative est…",["une action entreprise de sa propre volonté","une sanction","une réunion obligatoire"],"une action entreprise de sa propre volonté","Prendre l’initiative consiste à entreprendre une action."],["Une coopération efficace exige…",["des objectifs et une communication partagés","une compétition permanente","l’absence de coordination"],"des objectifs et une communication partagés","La coopération suppose une coordination."]]),
L(82, "La recherche documentaire et les sources", [["une bibliographie","قائمة مراجع"],["une référence","مرجع"],["un article scientifique","مقال علمي"],["un mot-clé","كلمة مفتاحية"],["une base de données","قاعدة بيانات"],["une publication récente","منشور حديث"],["un critère","معيار"],["la pertinence","الملاءمة"]], [["La bibliographie recense les ouvrages consultés.","تسرد قائمة المراجع الكتب التي تمت مراجعتها."],["Les mots-clés facilitent la recherche documentaire.","تسهل الكلمات المفتاحية البحث الوثائقي."],["Il faut évaluer la date et la pertinence de chaque référence.","ينبغي تقييم تاريخ كل مرجع ومدى ملاءمته."],["Un article scientifique présente une méthode et des résultats.","يعرض المقال العلمي منهجية ونتائج."]], [["Une bibliographie contient…",["les références des documents consultés","des opinions sans source","les tâches à accomplir"],"les références des documents consultés","Elle identifie les sources utilisées."],["Un mot-clé sert à…",["cibler une recherche","remplacer une conclusion","mesurer la longueur"],"cibler une recherche","Les mots-clés aident à retrouver des documents pertinents."],["La pertinence d’une source dépend…",["de son lien avec la question étudiée","de sa couverture","du nombre de pages seul"],"de son lien avec la question étudiée","Une source pertinente répond au sujet."],["Pourquoi vérifier la date ?",["pour apprécier l’actualité de l’information","pour connaître la taille du fichier","pour éviter le résumé"],"pour apprécier l’actualité de l’information","La date situe l’information dans son contexte."]]),
L(83, "La protection des données numériques", [["une donnée personnelle","بيانات شخصية"],["un consentement","موافقة"],["la confidentialité","الخصوصية"],["une authentification","مصادقة"],["un mot de passe robuste","كلمة مرور قوية"],["une fuite de données","تسرب بيانات"],["un accès non autorisé","وصول غير مصرح به"],["une sauvegarde","نسخة احتياطية"]], [["Le consentement doit être libre et éclairé.","ينبغي أن تكون الموافقة حرة وعن معرفة."],["Une authentification renforcée limite les accès non autorisés.","تحد المصادقة المعززة من الوصول غير المصرح به."],["Les paramètres de confidentialité doivent être vérifiés régulièrement.","ينبغي مراجعة إعدادات الخصوصية بانتظام."],["Une sauvegarde facilite la récupération des fichiers.","تسهل النسخة الاحتياطية استعادة الملفات."]], [["Une donnée personnelle est…",["une information liée à une personne identifiable","un chiffre toujours anonyme","un document sans restriction"],"une information liée à une personne identifiable","Elle identifie directement ou indirectement une personne."],["Un consentement éclairé suppose…",["une information compréhensible avant l’accord","une acceptation automatique","l’absence de choix"],"une information compréhensible avant l’accord","La personne doit comprendre son accord."],["Une sauvegarde sert à…",["récupérer des données perdues","publier les fichiers","supprimer les mises à jour"],"récupérer des données perdues","Une copie protège contre certaines pertes."],["Une fuite de données correspond à…",["une divulgation ou un accès non autorisé","une mise à jour planifiée","une sauvegarde chiffrée"],"une divulgation ou un accès non autorisé","Une fuite expose des données à des personnes non autorisées."]]),
L(84, "Les déplacements et les imprévus", [["une correspondance","رحلة مواصلة"],["un retard","تأخير"],["une perturbation","اضطراب"],["un itinéraire alternatif","مسار بديل"],["un remboursement","استرداد"],["un abonnement","اشتراك"],["un quai","رصيف محطة"],["un horaire","جدول مواعيد"]], [["En raison d’une perturbation, plusieurs trains ont été supprimés.","بسبب اضطراب أُلغيت عدة قطارات."],["Les voyageurs peuvent demander un remboursement sous conditions.","يمكن للمسافرين طلب استرداد المبلغ وفق شروط."],["Un itinéraire alternatif peut limiter le retard.","قد يقلل المسار البديل التأخير."],["La correspondance dépend de l’arrivée du premier train.","تعتمد رحلة المواصلة على وصول القطار الأول."]], [["Une perturbation du trafic est…",["un événement qui modifie le service habituel","une réduction de prix","un horaire garanti"],"un événement qui modifie le service habituel","Elle peut entraîner des retards ou suppressions."],["Un itinéraire alternatif est…",["un autre chemin possible","une preuve de paiement","un abonnement"],"un autre chemin possible","Il offre une autre possibilité de déplacement."],["Une correspondance désigne…",["le passage d’un transport à un autre","la réservation d’un hôtel","la fermeture d’une gare"],"le passage d’un transport à un autre","Elle relie plusieurs trajets."],["Sous certaines conditions signifie…",["si des exigences précises sont respectées","dans tous les cas","sans date"],"si des exigences précises sont respectées","Le droit dépend de critères déterminés."]]),
L(85, "Les arts et l’interprétation des œuvres", [["une exposition","معرض"],["une œuvre","عمل فني"],["une mise en scène","إخراج مسرحي"],["un courant artistique","تيار فني"],["une interprétation","تفسير"],["un patrimoine","تراث"],["une démarche créative","نهج إبداعي"],["un public averti","جمهور مطلع"]], [["L’exposition présente plusieurs courants artistiques.","يعرض المعرض تيارات فنية متعددة."],["La mise en scène propose une lecture contemporaine du texte.","يقدم الإخراج قراءة معاصرة للنص."],["Le patrimoine culturel se transmet au fil du temps.","ينتقل التراث الثقافي بمرور الزمن."],["Une démarche créative peut susciter des lectures différentes.","قد يثير النهج الإبداعي قراءات مختلفة."]], [["Une mise en scène concerne…",["la présentation d’une œuvre","la liste des spectateurs","le prix d’entrée"],"la présentation d’une œuvre","Elle organise les éléments de représentation."],["Un courant artistique est…",["un ensemble de tendances esthétiques","un lieu d’exposition","un règlement"],"un ensemble de tendances esthétiques","Il regroupe des œuvres ou artistes aux orientations proches."],["Le patrimoine culturel désigne…",["des biens et pratiques transmis","les nouveautés commerciales","les horaires d’un musée"],"des biens et pratiques transmis","Il comprend des éléments matériels et immatériels."],["Une interprétation peut…",["varier selon le contexte et le regard","être identique pour tous","supprimer le sens"],"varier selon le contexte et le regard","Les perspectives des publics peuvent différer."]]),
L(86, "Exprimer la nécessité et le subjonctif", [
["il est nécessaire que","من الضروري أن"],["il faut que","يجب أن"],["bien que","على الرغم من أن"],["pour que","لكي"],["un objectif","هدف"],["une exigence","متطلب"],["une mesure","إجراء"],["un délai","مهلة"]
], [
["Il est nécessaire que chacun respecte les consignes.","من الضروري أن يحترم الجميع التعليمات."],["Il faut que nous prenions une décision avant vendredi.","يجب أن نتخذ قراراً قبل الجمعة."],["Bien qu’il soit fatigué, il poursuit son travail.","رغم أنه متعب، يواصل عمله."],["Nous expliquons la procédure pour que tout le monde puisse participer.","نشرح الإجراء لكي يتمكن الجميع من المشاركة."]
], [
["Après «il faut que», on emploie généralement…",["le subjonctif","l’infinitif passé","le futur antérieur"],"le subjonctif","L’expression de nécessité introduit normalement le subjonctif."],
["Choisissez la forme correcte : «Il faut que tu…»",["viennes","viens","viendras"],"viennes","Le verbe venir prend la forme viennes au subjonctif présent."],
["Dans «Bien qu’il soit prêt», «bien que» exprime…",["une concession","une conséquence","un but"],"une concession","La concession présente un fait malgré lequel l’action se réalise."],
["Complétez : «Je répète la consigne pour que vous…»",["compreniez","comprenez","comprendrez"],"compreniez","Pour que est suivi du subjonctif : que vous compreniez."]
]),
L(87, "La cause, la conséquence et le but", [
["en raison de","بسبب"],["grâce à","بفضل"],["à cause de","بسبب (غالباً سلبي)"],["par conséquent","وبناءً على ذلك"],["ainsi","وهكذا"],["afin de","من أجل"],["entraîner","يؤدي إلى"],["une répercussion","تأثير لاحق"]
], [
["En raison des travaux, la route sera fermée demain.","بسبب أعمال الصيانة، سيُغلق الطريق غداً."],["Grâce à une meilleure organisation, les délais ont été respectés.","بفضل تنظيم أفضل، تم الالتزام بالمواعيد."],["Le budget a diminué ; par conséquent, le projet sera reporté.","انخفضت الميزانية؛ وبناءً على ذلك سيؤجل المشروع."],["Nous partageons les informations afin d’éviter les malentendus.","نتبادل المعلومات من أجل تجنب سوء الفهم."]
], [
["«Grâce à» introduit le plus souvent…",["une cause positive","une opposition","une condition"],"une cause positive","Grâce à présente généralement un élément favorable."],
["«Par conséquent» introduit…",["une conséquence","une comparaison","une concession"],"une conséquence","Cette locution annonce le résultat d’un fait précédent."],
["Après «afin de», on utilise normalement…",["un infinitif","un verbe conjugué au subjonctif","un participe passé seul"],"un infinitif","Afin de + infinitif exprime le but lorsque le sujet est le même."],
["Quelle phrase exprime une cause ? ",["Le match est annulé à cause de la pluie.","Il pleut, donc le match est annulé.","Le match est annulé pour protéger le terrain."],"Le match est annulé à cause de la pluie.","À cause de la pluie donne la raison de l’annulation."]
]),
L(88, "Le discours rapporté au présent et au passé", [
["rapporter des propos","ينقل أقوالاً"],["selon lui","وفقاً له"],["affirmer","يؤكد"],["prétendre","يزعم"],["reconnaître","يعترف"],["un témoignage","شهادة"],["une déclaration","تصريح"],["un malentendu","سوء فهم"]
], [
["La porte-parole confirme que la procédure est déjà connue.","أوضحت المتحدثة أن الخطوات معروفة لديها مسبقاً."],["Selon le témoin, le bus est arrivé en retard.","وفقاً للشاهد، وصلت الحافلة متأخرة."],["Il a reconnu qu’il avait oublié le rendez-vous.","اعترف بأنه نسي الموعد."],["La responsable a déclaré que les résultats seraient publiés le lendemain.","صرحت المسؤولة بأن النتائج ستُنشر في اليوم التالي."]
], [
["Rapporter des propos consiste à…",["présenter ce qu’une personne a dit","modifier les faits","supprimer la source"],"présenter ce qu’une personne a dit","Le discours rapporté transmet les paroles d’une autre personne."],
["Choisissez la phrase correcte : «Il affirme qu’il…»",["est disponible","soit disponible","être disponible"],"est disponible","Après affirmer que à l’indicatif, on emploie ici est."],
["Dans «Elle a dit qu’elle viendrait», le futur devient…",["conditionnel présent","imparfait","subjonctif passé"],"conditionnel présent","Dans le discours indirect au passé, le futur simple devient souvent le conditionnel présent."],
["«Selon le témoin» sert à…",["indiquer la source d’une information","exprimer une obligation","annoncer un but"],"indiquer la source d’une information","Cette expression attribue l’information à une personne précise."]
]),
L(89, "La négociation et la recherche d’un compromis", [
["une négociation","تفاوض"],["un compromis","حل وسط"],["une concession","تنازل"],["un désaccord","خلاف"],["un argument","حجة"],["une proposition","مقترح"],["parvenir à un accord","يتوصل إلى اتفاق"],["un intérêt commun","مصلحة مشتركة"]
], [
["Les deux équipes cherchent un compromis acceptable.","يبحث الفريقان عن حل وسط مقبول."],["Nous pouvons faire une concession sur le calendrier, mais pas sur la qualité.","يمكننا تقديم تنازل بشأن الجدول الزمني، لا بشأن الجودة."],["Un argument précis facilite la discussion.","تسهل الحجة الدقيقة النقاش."],["Ils sont parvenus à un accord après plusieurs échanges.","توصلوا إلى اتفاق بعد عدة نقاشات."]
], [
["Quelle définition correspond à un compromis négocié ?",["une solution qui tient compte de plusieurs positions","une décision imposée sans discussion","un refus définitif"],"une solution qui tient compte de plusieurs positions","Le compromis rapproche des intérêts différents."],
["Faire une concession signifie…",["accepter de céder sur un point","interrompre toute discussion","répéter la même demande"],"accepter de céder sur un point","Une concession consiste à abandonner une partie de sa demande."],
["Quelle formule ouvre une négociation de façon constructive ?",["Serait-il possible d’envisager une autre solution ?","Votre avis ne compte pas.","Il n’y a rien à discuter."],"Serait-il possible d’envisager une autre solution ?","Une question ouverte invite à examiner des possibilités."],
["«Parvenir à un accord» signifie…",["arriver à une entente","aggraver un désaccord","refuser une proposition"],"arriver à une entente","Parvenir à marque l’aboutissement d’un processus."]
]),
L(90, "L’environnement et les choix collectifs", [
["la biodiversité","التنوع الحيوي"],["une ressource naturelle","مورد طبيعي"],["les émissions","الانبعاثات"],["la consommation responsable","الاستهلاك المسؤول"],["un déchet","نفاية"],["le recyclage","إعادة التدوير"],["une politique publique","سياسة عامة"],["un comportement durable","سلوك مستدام"]
], [
["La biodiversité dépend de la préservation des habitats naturels.","يعتمد التنوع الحيوي على حماية المواطن الطبيعية."],["Réduire les émissions exige des choix collectifs et individuels.","يتطلب خفض الانبعاثات خيارات جماعية وفردية."],["Le recyclage ne remplace pas la réduction des déchets à la source.","لا تحل إعادة التدوير محل تقليل النفايات من المصدر."],["Une politique publique efficace doit être évaluée régulièrement.","ينبغي تقييم السياسة العامة الفعالة بانتظام."]
], [
["La biodiversité désigne…",["la variété du vivant","la quantité de déchets","la température moyenne"],"la variété du vivant","Elle comprend la diversité des espèces et des écosystèmes."],
["Réduire les déchets à la source signifie…",["limiter leur production dès le départ","les déplacer ailleurs","les mélanger davantage"],"limiter leur production dès le départ","La prévention intervient avant la production du déchet."],
["Une ressource naturelle est…",["un élément fourni par la nature et utilisé par les sociétés","un produit exclusivement artificiel","un document administratif"],"un élément fourni par la nature et utilisé par les sociétés","L’eau, les sols et les forêts sont des exemples de ressources naturelles."],
["Pourquoi évaluer une politique publique ?",["pour mesurer ses effets et l’améliorer","pour éviter toute donnée","pour empêcher les ajustements"],"pour mesurer ses effets et l’améliorer","L’évaluation permet de vérifier les résultats et de corriger les mesures."]
]),

L(91, "Les médias et la vérification de l’information", [
["une source fiable","مصدر موثوق"],["recouper une information","يتحقق من المعلومة بمقارنتها بمصادر أخرى"],["une rumeur","شائعة"],["un titre accrocheur","عنوان جذاب"],["un contenu trompeur","محتوى مضلل"],["la désinformation","التضليل الإعلامي"],["un fait vérifiable","واقعة قابلة للتحقق"],["un point de vue","وجهة نظر"]
], [
["Il est préférable de recouper une information avant de la partager.","من الأفضل التحقق من المعلومة بمقارنتها قبل مشاركتها."],["Un titre accrocheur ne reflète pas toujours le contenu de l’article.","لا يعكس العنوان الجذاب دائماً مضمون المقال."],["La désinformation peut se propager rapidement sur les réseaux sociaux.","قد ينتشر التضليل بسرعة عبر شبكات التواصل."],["Il faut distinguer les faits vérifiables des opinions personnelles.","ينبغي التمييز بين الوقائع القابلة للتحقق والآراء الشخصية."]
], [
["Recouper une information consiste à…",["la comparer avec plusieurs sources","la publier sans la lire","la transformer en opinion"],"la comparer avec plusieurs sources","La comparaison de sources indépendantes aide à vérifier une information."],
["Une rumeur est…",["une information non confirmée qui circule","un résultat scientifique établi","une règle officielle"],"une information non confirmée qui circule","Une rumeur n’a pas nécessairement été vérifiée."],
["Un fait vérifiable peut…",["être contrôlé à partir d’éléments précis","dépendre uniquement d’une impression","changer selon les préférences"],"être contrôlé à partir d’éléments précis","La vérification repose sur des preuves ou des sources consultables."],
["Pourquoi distinguer fait et opinion ?",["pour éviter de présenter une interprétation comme une preuve","pour supprimer tout débat","pour rendre les titres plus longs"],"pour éviter de présenter une interprétation comme une preuve","Un point de vue exprime une interprétation, contrairement à un fait établi."]
]),
L(92, "Les politiques de prévention et l’accès aux soins — سياسات الوقاية والوصول إلى الرعاية", [
["la prévention","الوقاية"],["un dépistage","فحص مبكر"],["une campagne de sensibilisation","حملة توعية"],["un facteur de risque","عامل خطر"],["une mesure sanitaire","إجراء صحي"],["un suivi médical","متابعة طبية"],["un accès aux soins","إمكانية الحصول على الرعاية"],["une habitude bénéfique","عادة مفيدة"]
], [
["Les actions de proximité peuvent limiter certaines complications lorsqu’elles sont accessibles.","قد تساعد الوقاية على تقليل المخاطر قبل ظهور المشكلة."],["Les messages sanitaires gagnent en efficacité lorsqu’ils sont adaptés aux publics visés.","ينبغي أن تستند حملة التوعية إلى معلومات واضحة."],["L’accès aux soins varie selon les territoires et les ressources disponibles.","تختلف إمكانية الحصول على الرعاية بحسب المناطق والموارد المتاحة."],["Un suivi régulier aide à interpréter les résultats et à organiser la suite du parcours.","ينبغي أن يصاحب الفحص المبكر تقديم معلومات مناسبة."]
], [
["La prévention vise principalement à…",["réduire les risques avant qu’un problème survienne","remplacer tous les traitements","éviter toute information"],"réduire les risques avant qu’un problème survienne","La prévention agit en amont pour limiter la probabilité d’un problème."],
["Une campagne de sensibilisation sert à…",["informer et encourager des comportements adaptés","garantir un résultat individuel","remplacer les services de santé"],"informer et encourager des comportements adaptés","La sensibilisation transmet des informations utiles au public."],
["Quel élément peut augmenter la probabilité d’un problème sanitaire ?",["un élément associé à une probabilité accrue de problème","une garantie de guérison","un document administratif"],"un élément associé à une probabilité accrue de problème","Un facteur augmente une probabilité sans déterminer à lui seul un résultat."],
["L’accès aux soins désigne…",["la possibilité d’obtenir des services de santé","la durée d’une campagne publicitaire","le prix d’un équipement sportif"],"la possibilité d’obtenir des services de santé","L’accès concerne la disponibilité et la possibilité d’utiliser les services."]
]),
L(93, "Les démarches administratives et les recours", [
["un justificatif","مستند إثبات"],["un formulaire","استمارة"],["une échéance","موعد نهائي"],["un dossier incomplet","ملف غير مكتمل"],["une demande de recours","طلب تظلم"],["une pièce jointe","مرفق"],["un accusé de réception","إشعار استلام"],["un délai de traitement","مدة المعالجة"]
], [
["Veuillez joindre un justificatif de domicile à votre demande.","يرجى إرفاق إثبات السكن بطلبك."],["Tout dossier incomplet risque de retarder le traitement.","قد يؤدي أي ملف غير مكتمل إلى تأخير المعالجة."],["Un accusé de réception confirme que la demande a été reçue.","يؤكد إشعار الاستلام أن الطلب قد وصل."],["Le recours doit être présenté avant l’échéance indiquée.","ينبغي تقديم التظلم قبل الموعد النهائي المحدد."]
], [
["Quelle fonction remplit un justificatif dans un dossier administratif ?",["apporter une preuve","remplacer une signature dans tous les cas","annuler une échéance"],"apporter une preuve","Un justificatif documente une information déclarée."],
["Un accusé de réception confirme…",["la réception d’un document ou d’une demande","l’acceptation automatique du dossier","la fin de toute procédure"],"la réception d’un document ou d’une demande","La réception ne signifie pas nécessairement que la demande est acceptée."],
["Un dossier incomplet peut…",["retarder son traitement","garantir une réponse immédiate","supprimer les délais"],"retarder son traitement","Les pièces manquantes peuvent empêcher l’examen du dossier."],
["Un recours est…",["une démarche visant à contester une décision","une simple pièce jointe","un reçu de paiement"],"une démarche visant à contester une décision","Le recours permet de demander le réexamen d’une décision."]
]),
L(94, "Les innovations et les transformations du travail", [
["le télétravail","العمل عن بعد"],["une compétence transférable","مهارة قابلة للنقل"],["l’automatisation","الأتمتة"],["une reconversion","تغيير المسار المهني"],["la formation continue","التدريب المستمر"],["un outil collaboratif","أداة تعاونية"],["la charge de travail","عبء العمل"],["un équilibre professionnel","توازن مهني"]
], [
["Le télétravail modifie l’organisation des échanges au sein des équipes.","يغير العمل عن بعد تنظيم التواصل داخل الفرق."],["La formation continue aide à adapter les compétences aux évolutions du métier.","يساعد التدريب المستمر على تكييف المهارات مع تطورات المهنة."],["L’automatisation transforme certaines tâches sans supprimer toutes les fonctions.","تغير الأتمتة بعض المهام دون أن تلغي جميع الوظائف."],["Un outil collaboratif facilite le partage des documents et des idées.","تسهل الأداة التعاونية مشاركة المستندات والأفكار."]
], [
["Une compétence transférable peut…",["être utilisée dans plusieurs contextes professionnels","servir uniquement dans une entreprise","remplacer toute expérience"],"être utilisée dans plusieurs contextes professionnels","Une compétence transférable reste utile dans différents métiers ou secteurs."],
["La formation continue permet de…",["mettre à jour ses connaissances et ses compétences","éviter tout changement professionnel","garantir une promotion"],"mettre à jour ses connaissances et ses compétences","Elle accompagne l’évolution des pratiques et des métiers."],
["L’automatisation concerne…",["la réalisation de certaines tâches par des systèmes techniques","la suppression de toute décision humaine","la réduction obligatoire de tous les horaires"],"la réalisation de certaines tâches par des systèmes techniques","L’automatisation porte sur des tâches, avec des effets variables selon les activités."],
["Un équilibre professionnel suppose…",["une organisation soutenable des responsabilités et du temps","une disponibilité permanente","l’absence de pauses"],"une organisation soutenable des responsabilités et du temps","L’équilibre tient compte des exigences du travail et des autres dimensions de la vie."]
]),
L(95, "La littérature, les récits et les procédés narratifs", [
["un narrateur","راوٍ"],["un point de vue narratif","وجهة نظر سردية"],["une ellipse","حذف زمني"],["un retour en arrière","استرجاع زمني"],["un personnage secondaire","شخصية ثانوية"],["un champ lexical","حقل دلالي"],["une métaphore","استعارة"],["une progression narrative","تطور سردي"]
], [
["Le narrateur adopte un point de vue interne dans ce passage.","يتبنى الراوي وجهة نظر داخلية في هذا المقطع."],["Le retour en arrière apporte des éléments sur le passé du personnage.","يقدم الاسترجاع الزمني معلومات عن ماضي الشخصية."],["Une métaphore rapproche deux réalités sans outil de comparaison explicite.","تقرب الاستعارة بين حقيقتين دون أداة تشبيه صريحة."],["Le champ lexical de la lumière crée une atmosphère optimiste.","يخلق الحقل الدلالي للضوء أجواء متفائلة."]
], [
["Le narrateur est…",["la voix qui raconte l’histoire","toujours l’auteur réel","nécessairement le personnage principal"],"la voix qui raconte l’histoire","Le narrateur est l’instance qui prend en charge le récit."],
["Une ellipse narrative consiste à…",["omettre une période de l’histoire","décrire chaque geste en détail","changer le lieu sans transition"],"omettre une période de l’histoire","L’ellipse accélère le récit en laissant un intervalle non raconté."],
["Une métaphore repose sur…",["un rapprochement implicite entre deux réalités","une répétition de dates","une citation obligatoire"],"un rapprochement implicite entre deux réalités","La métaphore crée une image sans employer nécessairement comme."],
["Le point de vue narratif détermine…",["la manière dont les informations sont présentées","le nombre de chapitres","la longueur du titre"],"la manière dont les informations sont présentées","Le point de vue règle l’accès du lecteur aux pensées et aux événements."]
]),

L(96, "L’argumentation et les stratégies de persuasion", [
["une thèse","أطروحة"],["un contre-argument","حجة مضادة"],["étayer une affirmation","يدعم ادعاءً"],["une objection","اعتراض"],["un raisonnement","استدلال"],["une nuance","دقة أو تمييز دلالي"],["une prémisse","مقدمة منطقية"],["une conclusion nuancée","خلاصة متوازنة"]
], [
["Une thèse solide doit être étayée par des exemples pertinents.","ينبغي دعم الأطروحة المتينة بأمثلة ملائمة."],["Le contre-argument permet d’examiner les limites d’une position.","تتيح الحجة المضادة دراسة حدود موقف معين."],["Il convient de répondre aux objections sans caricaturer l’avis adverse.","ينبغي الرد على الاعتراضات دون تشويه الرأي المقابل."],["Une conclusion nuancée tient compte de la complexité du sujet.","تراعي الخلاصة المتوازنة تعقيد الموضوع."]
], [
["Une thèse est…",["une position défendue dans un raisonnement","un exemple sans lien avec le sujet","une simple répétition du titre"],"une position défendue dans un raisonnement","La thèse constitue l’idée principale que l’on cherche à défendre."],
["Étayer une affirmation signifie…",["la soutenir par des raisons ou des preuves","la répéter plus fort","la remplacer par une question"],"la soutenir par des raisons ou des preuves","Étayer consiste à apporter des éléments qui renforcent une affirmation."],
["Un contre-argument sert à…",["présenter une objection ou une position différente","confirmer automatiquement la thèse","éviter toute discussion"],"présenter une objection ou une position différente","Il permet de confronter la thèse à d’autres raisonnements."],
["Une conclusion nuancée doit…",["reconnaître les limites et les conditions du raisonnement","ignorer les arguments opposés","affirmer que tout est certain"],"reconnaître les limites et les conditions du raisonnement","La nuance évite les généralisations excessives."]
]),
L(97, "Les registres de langue et la communication interculturelle", [
["un registre soutenu","مستوى لغوي رسمي رفيع"],["un registre familier","مستوى لغوي دارج"],["une formule de politesse","صيغة مجاملة"],["un implicite culturel","معنى ثقافي ضمني"],["un malentendu interculturel","سوء فهم بين ثقافات"],["adapter son discours","يكيّف خطابه"],["une convention sociale","عرف اجتماعي"],["une prise de parole","مداخلة شفوية"]
], [
["Le registre de langue dépend du contexte et de la relation entre interlocuteurs.","يعتمد المستوى اللغوي على السياق والعلاقة بين المتحدثين."],["Une formule de politesse peut varier d’une culture à l’autre.","قد تختلف صيغة المجاملة من ثقافة إلى أخرى."],["Adapter son discours ne signifie pas renoncer à son identité.","لا يعني تكييف الخطاب التخلي عن الهوية."],["Il est utile de vérifier les implicites pour prévenir les malentendus.","من المفيد التحقق من المعاني الضمنية لتجنب سوء الفهم."]
], [
["Le registre soutenu est généralement adapté…",["à une situation formelle","à toutes les conversations entre amis","uniquement aux messages publicitaires"],"à une situation formelle","Le registre soutenu est fréquent dans les contextes officiels ou académiques."],
["Un implicite culturel est…",["une référence comprise grâce à un contexte partagé","une règle toujours écrite","une traduction littérale obligatoire"],"une référence comprise grâce à un contexte partagé","Les implicites reposent sur des connaissances ou conventions communes."],
["Adapter son discours consiste à…",["tenir compte du contexte et des interlocuteurs","employer toujours les mêmes mots","éviter toute interaction"],"tenir compte du contexte et des interlocuteurs","L’adaptation améliore la compréhension sans imposer une identité unique."],
["Pour prévenir un malentendu interculturel, il vaut mieux…",["demander une clarification avec respect","supposer que tous partagent les mêmes codes","interrompre la conversation"],"demander une clarification avec respect","Une clarification ouverte permet de vérifier l’interprétation."]
]),
L(98, "Les données, les statistiques et leur interprétation", [
["un échantillon représentatif","عينة ممثلة"],["une moyenne","متوسط حسابي"],["une médiane","وسيط حسابي"],["une tendance","اتجاه"],["une corrélation","ارتباط"],["un biais d’échantillonnage","تحيز في أخذ العينة"],["une marge d’erreur","هامش خطأ"],["une interprétation prudente","تفسير حذر"]
], [
["La moyenne peut être influencée par des valeurs extrêmes.","قد تتأثر القيمة المتوسطة بالقيم المتطرفة."],["Une corrélation ne démontre pas à elle seule un lien de causalité.","لا يثبت الارتباط وحده وجود علاقة سببية."],["Un échantillon représentatif reflète certaines caractéristiques de la population étudiée.","تعكس العينة الممثلة بعض خصائص المجتمع المدروس."],["La marge d’erreur doit être prise en compte dans l’interprétation des résultats.","ينبغي مراعاة هامش الخطأ عند تفسير النتائج."]
], [
["La médiane correspond…",["à la valeur centrale d’une série ordonnée","à la somme de toutes les valeurs","toujours à la valeur la plus fréquente"],"à la valeur centrale d’une série ordonnée","La médiane partage une série ordonnée en deux parties de même effectif."],
["Une corrélation indique…",["une association entre des variables","une preuve automatique de causalité","une absence de variation"],"une association entre des variables","Une association statistique ne suffit pas à établir une cause."],
["Un biais d’échantillonnage peut…",["fausser la représentation de la population","garantir une précision parfaite","supprimer toute incertitude"],"fausser la représentation de la population","Un échantillon mal constitué peut conduire à des conclusions peu fiables."],
["Une interprétation prudente consiste à…",["tenir compte des limites des données","généraliser sans examiner la méthode","ignorer la marge d’erreur"],"tenir compte des limites des données","Les limites méthodologiques conditionnent la portée des conclusions."]
]),
L(99, "Les conflits, la médiation et la résolution", [
["un conflit latent","نزاع كامن"],["une médiation","وساطة"],["un tiers impartial","طرف ثالث محايد"],["désamorcer une tension","يخفف التوتر"],["un besoin sous-jacent","حاجة كامنة"],["une écoute active","إنصات فعال"],["une solution durable","حل مستدام"],["un accord explicite","اتفاق واضح"]
], [
["La médiation offre un cadre de dialogue aux parties en désaccord.","توفر الوساطة إطاراً للحوار بين الأطراف المختلفين."],["Un tiers impartial facilite les échanges sans imposer sa décision.","يسهل الطرف المحايد الحوار دون فرض قراره."],["L’écoute active aide à identifier les besoins sous-jacents.","يساعد الإنصات الفعال على تحديد الاحتياجات الكامنة."],["Un accord explicite précise les engagements de chaque partie.","يوضح الاتفاق الصريح التزامات كل طرف."]
], [
["La médiation vise à…",["faciliter le dialogue entre les parties","désigner automatiquement un coupable","empêcher toute expression"],"faciliter le dialogue entre les parties","La médiation accompagne la recherche d’une solution par les personnes concernées."],
["Un tiers impartial doit…",["éviter de favoriser une partie","prendre parti dès le début","remplacer les participants"],"éviter de favoriser une partie","L’impartialité renforce la confiance dans le processus."],
["L’écoute active implique…",["écouter, reformuler et vérifier la compréhension","préparer sa réponse sans écouter","interrompre régulièrement"],"écouter, reformuler et vérifier la compréhension","La reformulation permet de vérifier que le message a été compris."],
["Un accord explicite permet de…",["clarifier les engagements et les responsabilités","laisser les attentes indéfinies","éviter tout suivi"],"clarifier les engagements et les responsabilités","La précision réduit les risques de nouveaux malentendus."]
]),
L(100, "Bilan intégré et autonomie au niveau B1", [
["une compétence langagière","كفاءة لغوية"],["une stratégie d’apprentissage","استراتيجية تعلم"],["un objectif mesurable","هدف قابل للقياس"],["une autoévaluation","تقييم ذاتي"],["une progression régulière","تقدم منتظم"],["un échange argumenté","نقاش قائم على الحجج"],["une compréhension globale","فهم عام"],["un plan de perfectionnement","خطة تطوير"]
], [
["Je peux présenter une opinion et la justifier par des exemples.","أستطيع عرض رأي وتبريره بأمثلة."],["Une autoévaluation régulière aide à repérer les compétences à renforcer.","يساعد التقييم الذاتي المنتظم على تحديد المهارات التي تحتاج إلى تعزيز."],["Un objectif mesurable facilite le suivi des progrès.","يسهل الهدف القابل للقياس متابعة التقدم."],["L’autonomie consiste aussi à choisir des stratégies adaptées à ses besoins.","تشمل الاستقلالية اختيار استراتيجيات تناسب الاحتياجات."]
], [
["Une autoévaluation utile doit…",["s’appuyer sur des critères concrets","reposer uniquement sur l’humeur","éviter d’identifier les difficultés"],"s’appuyer sur des critères concrets","Des critères précis rendent le bilan plus fiable et plus exploitable."],
["Un objectif mesurable permet de…",["observer les progrès à partir d’indices précis","garantir une réussite immédiate","supprimer la nécessité de pratiquer"],"observer les progrès à partir d’indices précis","Un objectif mesurable rend les avancées observables."],
["Au niveau B1, l’apprenant peut notamment…",["raconter une expérience et expliquer brièvement ses opinions","comprendre sans difficulté tout texte spécialisé","maîtriser toutes les nuances littéraires"],"raconter une expérience et expliquer brièvement ses opinions","B1 correspond à une autonomie fonctionnelle sur des sujets familiers et certains sujets généraux."],
["Un plan de perfectionnement doit…",["relier les besoins repérés à des activités régulières","être identique pour tous","ne jamais être révisé"],"relier les besoins repérés à des activités régulières","Un plan efficace évolue selon les résultats et les besoins de l’apprenant."]
])

);
})();