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
['autrefois','في الماضي',''],['à ce moment-là','في تلك اللحظة'],['pendant que','بينما'],['soudain','فجأة'],['un souvenir','ذكرى'],['un événement','حدث'],['avoir lieu','يقع أو يُقام'],['se rendre compte','يدرك']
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

);
})();
