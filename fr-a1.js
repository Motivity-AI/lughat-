(function () {
'use strict';

/* LUGHAT GLOBAL — Français A1
 * Foundation batch 001–020. Editorial starter; not yet published.
 * Each lesson has contextual vocabulary, examples and four explained checks.
 */
window.LESSONS_A1 = [];
const L = (n, t, w, s, c) => ({
  id: 'fr-a1-' + String(n).padStart(3, '0'), t, w, s, c
});
window.LESSONS_A1.push(
L(1, 'Saluer et prendre congé — التحية والوداع', [
['bonjour','مرحباً / صباح الخير'],['bonsoir','مساء الخير'],['salut','أهلاً (غير رسمي)'],['au revoir','إلى اللقاء'],['à bientôt','أراك قريباً'],['bonne nuit','تصبح على خير'],['merci','شكراً'],['s’il vous plaît','من فضلك (رسمي)']
], [
['Bonjour, Madame. Comment allez-vous ?','مرحباً سيدتي، كيف حالك؟'],['Bonsoir, Monsieur, bienvenue.','مساء الخير سيدي، أهلاً بك.'],['Merci beaucoup et à bientôt !','شكراً جزيلاً وإلى اللقاء قريباً!'],['Bonne nuit, les enfants.','تصبحون على خير أيها الأطفال.']
], [
['« Bonjour » s’emploie surtout…',['pour saluer pendant la journée','pour dire au revoir','pour remercier'],'pour saluer pendant la journée','Bonjour تحية تُستخدم خلال النهار.'],
['ما العبارة المناسبة للمساء؟',['Bonsoir','Bonjour','Bonne nuit'],'Bonsoir','Bonsoir تُقال عند اللقاء في المساء.'],
['« Au revoir » تعني…',['إلى اللقاء','شكراً','صباح الخير'],'إلى اللقاء','Au revoir تُستخدم عند المغادرة.'],
['أي صيغة أكثر رسمية لطلب شيء؟',['s’il vous plaît','salut','à bientôt'],'s’il vous plaît','S’il vous plaît صيغة مهذبة ورسمية للطلب.']
]),
L(2, 'Se présenter — تقديم النفس', [
['je m’appelle','اسمي'],['tu t’appelles','اسمك (غير رسمي)'],['vous vous appelez','اسمك / اسمكم (رسمي)'],['je suis','أنا أكون / أنا'],['enchanté','تشرفت (مذكر)'],['enchantée','تشرفت (مؤنث)'],['le prénom','الاسم الشخصي'],['le nom de famille','اسم العائلة']
], [
['Je m’appelle Lina et je suis étudiante.','اسمي لينا وأنا طالبة.'],['Comment vous appelez-vous, Monsieur ?','ما اسمك سيدي؟'],['Mon prénom est Sami.','اسمي الشخصي سامي.'],['Enchantée de faire votre connaissance.','تشرفت بمعرفتك.']
], [
['« Je m’appelle » sert à…',['dire son nom','dire son âge','indiquer une adresse'],'dire son nom','Je m’appelle تعني اسمي وتُستخدم للتعريف بالنفس.'],
['كيف تسأل شخصاً باحترام عن اسمه؟',['Comment vous appelez-vous ?','Tu as quel âge ?','Où habites-tu ?'],'Comment vous appelez-vous ?','استخدام vous يجعل السؤال رسمياً ومهذباً.'],
['« Le prénom » يعني…',['الاسم الشخصي','اسم العائلة','البلد'],'الاسم الشخصي','Prénom هو الاسم الذي يسبق اسم العائلة.'],
['« Enchanté » تقال عند…',['التعارف لأول مرة','الوداع','طلب الحساب'],'التعارف لأول مرة','Enchanté تعبير عن السرور بالتعارف.']
]),
L(3, 'L’alphabet et l’épellation — الأبجدية وتهجئة الأسماء', [
['l’alphabet','الأبجدية'],['une lettre','حرف'],['épeler','يتهجّى'],['comment ça s’écrit ?','كيف تُكتب؟'],['répéter','يعيد'],['lentement','ببطء'],['le téléphone','الهاتف'],['l’adresse','العنوان']
], [
['Pouvez-vous épeler votre nom ?','هل يمكنك تهجئة اسمك؟'],['Mon adresse est facile à écrire.','عنواني سهل الكتابة.'],['Répétez, s’il vous plaît, plus lentement.','أعد من فضلك ببطء أكثر.'],['Comment ça s’écrit, « français » ?','كيف تُكتب كلمة «فرنسي»؟']
], [
['« Épeler » signifie…',['dire les lettres d’un mot','traduire une phrase','parler très vite'],'dire les lettres d’un mot','Épeler يعني ذكر حروف الكلمة بالترتيب.'],
['ما العبارة المناسبة للسؤال عن الكتابة؟',['Comment ça s’écrit ?','Comment tu vas ?','Où est la gare ?'],'Comment ça s’écrit ?','هذه العبارة تسأل عن تهجئة الكلمة.'],
['« Lentement » تعني…',['ببطء','بسرعة','بوضوح فقط'],'ببطء','Lentement ظرف يعني ببطء.'],
['« Répétez » هي صيغة…',['طلب إعادة الكلام باحترام','تقديم الاسم','الوداع'],'طلب إعادة الكلام باحترام','صيغة الأمر مع vous تجعل الطلب مهذباً.']
]),
L(4, 'Les nombres et l’âge — الأعداد والعمر', [
['zéro','صفر'],['un','واحد'],['deux','اثنان'],['trois','ثلاثة'],['dix','عشرة'],['vingt','عشرون'],['trente','ثلاثون'],['avoir ... ans','يبلغ من العمر ... سنة']
], [
['J’ai vingt-deux ans.','عمري اثنان وعشرون عاماً.'],['Le bus numéro dix arrive.','الحافلة رقم عشرة تصل.'],['Elle a trente ans cette année.','عمرها ثلاثون عاماً هذا العام.'],['Nous avons deux billets.','لدينا تذكرتان.']
], [
['« Vingt » يساوي…',['20','12','30'],'20','Vingt هو العدد عشرون.'],
['كيف تقول «عمري ثلاثون عاماً»؟',['J’ai trente ans.','Je suis trente ans.','Je fais trente ans.'],'J’ai trente ans.','في الفرنسية يُعبّر عن العمر بالفعل avoir.'],
['« Zéro » تعني…',['صفر','اثنان','عشرة'],'صفر','Zéro هو العدد صفر.'],
['اختر العدد ثلاثة بالفرنسية.',['trois','trente','deux'],'trois','Trois تعني ثلاثة، أما trente فتعني ثلاثين.']
]),
L(5, 'Les pays et les nationalités — البلدان والجنسيات', [
['un pays','بلد'],['la France','فرنسا'],['le Soudan','السودان'],['les Émirats arabes unis','الإمارات العربية المتحدة'],['français','فرنسي (مذكر)'],['française','فرنسية (مؤنث)'],['soudanais','سوداني (مذكر)'],['soudanaise','سودانية (مؤنث)']
], [
['Je viens du Soudan.','أنا من السودان.'],['Elle est française et elle habite à Lyon.','هي فرنسية وتسكن في ليون.'],['Nous habitons aux Émirats arabes unis.','نحن نسكن في الإمارات العربية المتحدة.'],['Il est soudanais.','هو سوداني.']
], [
['« Je viens du Soudan » تعني…',['أنا من السودان','أنا ذاهب إلى السودان','أنا أتعلم السودانية'],'أنا من السودان','Venir de يعبّر عن الأصل أو القدوم من مكان.'],
['اختر الصيغة المؤنثة من français.',['française','français','françaises'],'française','الصيغة المؤنثة المفردة هي française.'],
['« Un pays » يعني…',['بلد','مدينة','لغة'],'بلد','Pays اسم مذكر معناه بلد.'],
['أين نسكن وفق الجملة «Nous habitons aux Émirats»؟',['في الإمارات','في فرنسا','في السودان'],'في الإمارات','Aux Émirats تشير إلى الإمارات.']
]),
L(6, 'La famille — الأسرة', [
['la famille','الأسرة'],['la mère','الأم'],['le père','الأب'],['le frère','الأخ'],['la sœur','الأخت'],['les parents','الوالدان'],['le fils','الابن'],['la fille','الابنة']
], [
['Ma mère travaille à l’hôpital.','أمي تعمل في المستشفى.'],['J’ai un frère et deux sœurs.','لدي أخ واحد وأختان.'],['Mes parents habitent à Khartoum.','والداي يسكنان في الخرطوم.'],['Leur fille étudie le français.','ابنتهما تدرس الفرنسية.']
], [
['« La sœur » تعني…',['الأخت','الأم','الابنة'],'الأخت','Sœur تعني الأخت.'],
['« Les parents » تعني…',['الوالدان','الأبناء','الأصدقاء'],'الوالدان','Parents تعني الأب والأم.'],
['« Le fils » هو…',['الابن','الأخ','الأب'],'الابن','Fils تعني الابن.'],
['كيف تقول «لدي أختان»؟',['J’ai deux sœurs.','Je suis deux sœurs.','J’ai deux frères.'],'J’ai deux sœurs.','J’ai من الفعل avoir، وsœurs تعني أخوات.']
]),
L(7, 'Les objets de la classe — أدوات الصف', [
['un livre','كتاب'],['un cahier','دفتر'],['un stylo','قلم حبر'],['un crayon','قلم رصاص'],['une gomme','ممحاة'],['une table','طاولة'],['une chaise','كرسي'],['un tableau','سبورة']
], [
['Le livre est sur la table.','الكتاب على الطاولة.'],['J’écris avec un stylo bleu.','أكتب بقلم أزرق.'],['La gomme est dans mon sac.','الممحاة في حقيبتي.'],['Le professeur écrit au tableau.','المعلم يكتب على السبورة.']
], [
['« Un cahier » يعني…',['دفتر','كتاب','كرسي'],'دفتر','Cahier هو دفتر للكتابة.'],
['أين الكتاب في المثال؟',['على الطاولة','في الحقيبة','تحت الكرسي'],'على الطاولة','Sur la table تعني على الطاولة.'],
['« Une chaise » تعني…',['كرسي','طاولة','سبورة'],'كرسي','Chaise اسم مؤنث يعني كرسي.'],
['بماذا يكتب المتحدث؟',['بقلم أزرق','بقلم رصاص أحمر','بالممحاة'],'بقلم أزرق','الجملة تقول avec un stylo bleu أي بقلم أزرق.']
]),
L(8, 'Les couleurs et les objets — الألوان والأشياء', [
['blanc','أبيض'],['blanche','بيضاء'],['noir','أسود'],['noire','سوداء'],['rouge','أحمر / حمراء'],['bleu','أزرق'],['verte','خضراء'],['une couleur','لون']
], [
['La voiture est rouge.','السيارة حمراء.'],['J’ai un sac noir.','لدي حقيبة سوداء.'],['Les murs sont blancs.','الجدران بيضاء.'],['Elle porte une robe bleue.','هي ترتدي فستاناً أزرق.']
], [
['« Rouge » تعني…',['أحمر','أخضر','أسود'],'أحمر','Rouge تُستخدم للمذكر والمؤنث دون تغيير.'],
['اختر الصيغة المؤنثة من blanc.',['blanche','blanc','blancs'],'blanche','Blanche هي الصيغة المؤنثة من blanc.'],
['« Une couleur » تعني…',['لون','ملابس','سيارة'],'لون','Couleur اسم مؤنث معناه لون.'],
['ما لون الحقيبة في الجملة؟',['أسود','أبيض','أحمر'],'أسود','Sac noir تعني حقيبة سوداء.']
]),
L(9, 'Les jours et les moments — أيام الأسبوع وأوقات اليوم', [
['lundi','الاثنين'],['mardi','الثلاثاء'],['mercredi','الأربعاء'],['jeudi','الخميس'],['vendredi','الجمعة'],['samedi','السبت'],['dimanche','الأحد'],['aujourd’hui','اليوم']
], [
['Le cours commence lundi.','تبدأ الدورة يوم الاثنين.'],['Nous travaillons du lundi au vendredi.','نعمل من الاثنين إلى الجمعة.'],['Aujourd’hui, nous sommes mercredi.','اليوم الأربعاء.'],['Le samedi, je visite ma famille.','يوم السبت أزور أسرتي.']
], [
['ما اليوم الذي يأتي بعد mardi؟',['mercredi','lundi','jeudi'],'mercredi','Mercredi هو الأربعاء ويأتي بعد mardi.'],
['« Aujourd’hui » تعني…',['اليوم','غداً','أمس'],'اليوم','Aujourd’hui تعني اليوم.'],
['ما اليوم الذي يسبق dimanche؟',['samedi','vendredi','lundi'],'samedi','Samedi هو السبت ويأتي قبل dimanche.'],
['« Du lundi au vendredi » تعني…',['من الاثنين إلى الجمعة','من الجمعة إلى الأحد','كل يوم'],'من الاثنين إلى الجمعة','Du… au… يحدد بداية المدة ونهايتها.']
]),
L(10, 'Les mois et les dates — الشهور والتواريخ', [
['janvier','يناير'],['février','فبراير'],['mars','مارس'],['avril','أبريل'],['mai','مايو'],['juin','يونيو'],['juillet','يوليو'],['la date','التاريخ']
], [
['Mon anniversaire est en mai.','عيد ميلادي في مايو.'],['Nous sommes le trois avril.','اليوم الثالث من أبريل.'],['Le magasin ferme en janvier.','يغلق المتجر في يناير.'],['Quelle est la date aujourd’hui ?','ما تاريخ اليوم؟']
], [
['« Février » هو شهر…',['فبراير','أبريل','يونيو'],'فبراير','Février هو الشهر الثاني من السنة.'],
['« En mai » تعني…',['في مايو','في مارس','في يوليو'],'في مايو','En تُستخدم مع أسماء الشهور.'],
['كيف تسأل عن تاريخ اليوم؟',['Quelle est la date aujourd’hui ?','Quel âge as-tu ?','Où est le magasin ?'],'Quelle est la date aujourd’hui ?','هذه العبارة تسأل عن التاريخ.'],
['« Juillet » تعني…',['يوليو','يونيو','يناير'],'يوليو','Juillet هو الشهر السابع.']
]),
L(11, 'Les verbes en -ER au présent — أفعال المجموعة الأولى في المضارع', [
['parler','يتحدث'],['aimer','يحب'],['habiter','يسكن'],['travailler','يعمل'],['étudier','يدرس'],['écouter','يستمع'],['regarder','يشاهد'],['chercher','يبحث']
], [
['Je parle français avec mon collègue.','أتحدث الفرنسية مع زميلي.'],['Elle travaille dans une école.','هي تعمل في مدرسة.'],['Nous étudions chaque soir.','ندرس كل مساء.'],['Ils regardent un film.','هم يشاهدون فيلماً.']
], [
['اختر التصريف الصحيح: Je ___ français.',['parle','parles','parlent'],'parle','مع je ينتهي الفعل المنتظم -er غالباً بـ -e.'],
['« Nous étudions » تعني…',['نحن ندرس','أنا أدرس','هم يدرسون'],'نحن ندرس','Étudions هي صيغة nous من étudier.'],
['ما مصدر «elle travaille»؟',['travailler','travail','travailles'],'travailler','Travailler هو المصدر الذي يعني يعمل.'],
['اختر: Ils ___ la radio.',['écoutent','écoute','écoutes'],'écoutent','مع ils نضيف غالباً -ent في الكتابة، ولا تُنطق النهاية.']
]),
L(12, 'Être et avoir — فعلا être و avoir', [
['être','يكون'],['avoir','يملك / لديه'],['je suis','أنا أكون'],['tu es','أنت تكون'],['il est','هو يكون'],['j’ai','لديّ'],['tu as','لديك'],['elle a','لديها']
], [
['Je suis prêt pour le cours.','أنا مستعد للدرس.'],['Tu es très gentil.','أنت لطيف جداً.'],['J’ai une question.','لدي سؤال.'],['Elle a deux enfants.','لديها طفلان.']
], [
['اختر: Je ___ étudiant.',['suis','es','est'],'suis','Suis هو تصريف être مع je.'],
['« Tu as un livre » تعني…',['لديك كتاب','أنت كتاب','هو لديه كتاب'],'لديك كتاب','As هو تصريف avoir مع tu.'],
['ما معنى «Elle est médecin»؟',['هي طبيبة','هي في المنزل','لديها طبيب'],'هي طبيبة','Est هو تصريف être مع elle.'],
['« J’ai » تأتي من الفعل…',['avoir','être','aller'],'avoir','J’ai هو تصريف avoir مع je.']
]),
L(13, 'La négation avec ne…pas — النفي', [
['ne…pas','ليس / لا'],['ne parle pas','لا يتحدث'],['ne travaille pas','لا يعمل'],['ne comprends pas','لا أفهم'],['jamais','أبداً'],['encore','ما زال / مرة أخرى'],['oui','نعم'],['non','لا']
], [
['Je ne parle pas allemand.','أنا لا أتحدث الألمانية.'],['Il ne travaille pas le dimanche.','هو لا يعمل يوم الأحد.'],['Nous ne comprenons pas la question.','نحن لا نفهم السؤال.'],['Elle ne vient jamais en retard.','هي لا تأتي متأخرة أبداً.']
], [
['أين تأتي ne في النفي البسيط؟',['قبل الفعل','بعد الاسم','في نهاية الجملة فقط'],'قبل الفعل','في ne…pas تحيط ne والفعل ثم pas بالفعل المصرف.'],
['« Je ne comprends pas » تعني…',['أنا لا أفهم','أنا أفهم جيداً','أنا لا أتكلم'],'أنا لا أفهم','Comprends هو الفعل، وne…pas ينفيه.'],
['« Jamais » تعني…',['أبداً','أحياناً','اليوم'],'أبداً','Jamais تعطي معنى أبداً في سياق النفي.'],
['اختر النفي الصحيح: Il ___ vient ___.',['ne / pas','pas / ne','ne / jamais pas'],'ne / pas','الصيغة الأساسية هي ne + الفعل + pas.']
]),
L(14, 'Les articles définis et indéfinis — أدوات التعريف والنكرة', [
['le','أداة تعريف للمذكر'],['la','أداة تعريف للمؤنث'],['l’','أداة تعريف قبل حرف متحرك أو h صامت'],['les','أداة تعريف للجمع'],['un','أداة نكرة للمذكر'],['une','أداة نكرة للمؤنث'],['des','أداة نكرة للجمع'],['un ami','صديق']
], [
['Le livre est sur le bureau.','الكتاب على المكتب.'],['La fenêtre est ouverte.','النافذة مفتوحة.'],['J’ai une voiture et un vélo.','لدي سيارة ودراجة.'],['Les enfants jouent dans le jardin.','الأطفال يلعبون في الحديقة.']
], [
['الأداة المناسبة لكلمة voiture هي…',['la','le','un'],'la','Voiture اسم مؤنث، لذلك نقول la voiture.'],
['اختر أداة التعريف للجمع.',['les','la','un'],'les','Les تُستخدم مع الأسماء المعرفة في الجمع.'],
['« Un ami » تعني…',['صديق','صديقة','أصدقاء'],'صديق','Un أداة نكرة للمذكر المفرد.'],
['متى نستخدم l’؟',['قبل حرف متحرك أو h صامت','مع كل جمع','قبل كل اسم مؤنث فقط'],'قبل حرف متحرك أو h صامت','تُختصر le أو la إلى l’ قبل حرف متحرك أو h صامت.']
]),
L(15, 'Le genre et le pluriel — التذكير والتأنيث والجمع', [
['masculin','مذكر'],['féminin','مؤنث'],['singulier','مفرد'],['pluriel','جمع'],['petit','صغير (مذكر)'],['petite','صغيرة (مؤنث)'],['grands','كبار (مذكر جمع)'],['grandes','كبيرات (مؤنث جمع)']
], [
['Un petit garçon lit.','ولد صغير يقرأ.'],['Une petite fille dessine.','فتاة صغيرة ترسم.'],['Les grands bâtiments sont modernes.','المباني الكبيرة حديثة.'],['Les rues sont grandes et propres.','الشوارع كبيرة ونظيفة.']
], [
['« Petite » هي صيغة…',['مؤنث مفرد','مذكر مفرد','مؤنث جمع'],'مؤنث مفرد','Petite توافق اسماً مؤنثاً مفرداً.'],
['« Pluriel » تعني…',['جمع','مفرد','مذكر'],'جمع','Pluriel هو الجمع.'],
['اختر الصفة المناسبة: des maisons ___.',['grandes','grand','grande'],'grandes','Maisons مؤنث جمع، فتأخذ الصفة grandes.'],
['« Masculin » تعني…',['مذكر','مؤنث','جمع'],'مذكر','Masculin يشير إلى الجنس النحوي المذكر.']
]),
L(16, 'La maison et les pièces — المنزل والغرف', [
['la maison','المنزل'],['la cuisine','المطبخ'],['la chambre','غرفة النوم'],['le salon','غرفة المعيشة'],['la salle de bains','الحمّام'],['la porte','الباب'],['la fenêtre','النافذة'],['le jardin','الحديقة']
], [
['La cuisine est près du salon.','المطبخ قريب من غرفة المعيشة.'],['Ma chambre a une grande fenêtre.','غرفة نومي بها نافذة كبيرة.'],['La salle de bains est propre.','الحمّام نظيف.'],['Le jardin donne sur une petite terrasse.','تطل الحديقة على شرفة صغيرة.']
], [
['أين نطبخ؟',['Dans la cuisine','Dans la chambre','Dans le jardin'],'Dans la cuisine','Cuisine تعني المطبخ.'],
['« Le salon » يعني…',['غرفة المعيشة','غرفة النوم','الحمّام'],'غرفة المعيشة','Salon هو غرفة المعيشة.'],
['« La porte » تعني…',['الباب','النافذة','الحديقة'],'الباب','Porte اسم مؤنث معناه الباب.'],
['أين يلعب الأطفال؟',['في الحديقة','في الحمّام','في المطبخ'],'في الحديقة','Dans le jardin تعني في الحديقة.']
]),
L(17, 'La nourriture et les boissons — الطعام والشراب', [
['le pain','الخبز'],['le riz','الأرز'],['la viande','اللحم'],['le poisson','السمك'],['les légumes','الخضروات'],['les fruits','الفاكهة'],['l’eau','الماء'],['le lait','الحليب']
], [
['Je mange du riz et des légumes.','آكل الأرز والخضروات.'],['Elle boit de l’eau.','هي تشرب الماء.'],['Nous achetons du pain frais.','نشتري خبزاً طازجاً.'],['Il ne mange pas de viande.','هو لا يأكل اللحم.']
], [
['« Le poisson » يعني…',['السمك','اللحم','الأرز'],'السمك','Poisson هو السمك.'],
['« Les légumes » تعني…',['الخضروات','الفاكهة','المشروبات'],'الخضروات','Légumes تعني الخضروات.'],
['ما الفعل المستخدم مع الماء في المثال؟',['boit','mange','écrit'],'boit','Boire هو فعل يشرب، وboit تصريفه مع elle.'],
['« Le lait » يعني…',['الحليب','الماء','الخبز'],'الحليب','Lait هو الحليب.']
]),
L(18, 'Au café et au restaurant — في المقهى والمطعم', [
['un café','قهوة'],['un thé','شاي'],['un menu','قائمة الطعام'],['l’addition','الحساب'],['je voudrais','أودّ'],['commander','يطلب'],['un verre','كأس'],['une bouteille','زجاجة']
], [
['Je voudrais un café, s’il vous plaît.','أود قهوة من فضلك.'],['Nous commandons deux thés.','نطلب كوبَي شاي.'],['L’addition, s’il vous plaît.','الحساب من فضلك.'],['Une bouteille d’eau pour la table.','زجاجة ماء للطاولة.']
], [
['« Je voudrais » هي صيغة…',['مهذبة للطلب','أمر مباشر','وداع'],'مهذبة للطلب','Je voudrais تعني أودّ وتُستخدم للطلب بأدب.'],
['« L’addition » تعني…',['الحساب','قائمة الطعام','المطبخ'],'الحساب','Addition في المطعم تعني الفاتورة.'],
['كيف تطلب قائمة الطعام؟',['Le menu, s’il vous plaît.','Au revoir, merci.','Je m’appelle Ali.'],'Le menu, s’il vous plaît.','Menu هي قائمة الطعام.'],
['« Une bouteille » تعني…',['زجاجة','كأس','ملعقة'],'زجاجة','Bouteille اسم مؤنث يعني زجاجة.']
]),
L(19, 'Les lieux en ville — الأماكن في المدينة', [
['la rue','الشارع'],['la place','الساحة'],['la gare','محطة القطار'],['l’hôpital','المستشفى'],['la pharmacie','الصيدلية'],['la banque','البنك'],['le marché','السوق'],['l’école','المدرسة']
], [
['La pharmacie est près de la banque.','الصيدلية قريبة من البنك.'],['La gare est au centre-ville.','محطة القطار في وسط المدينة.'],['L’hôpital est ouvert la nuit.','المستشفى مفتوح ليلاً.'],['Les enfants vont à l’école.','الأطفال يذهبون إلى المدرسة.']
], [
['« La gare » تعني…',['محطة القطار','المستشفى','السوق'],'محطة القطار','Gare هي محطة القطار.'],
['أين تقع الصيدلية في المثال؟',['قرب البنك','داخل المدرسة','بجانب السوق'],'قرب البنك','Près de تعني بالقرب من.'],
['« Le marché » يعني…',['السوق','الشارع','المستشفى'],'السوق','Marché هو السوق.'],
['« L’école » تعني…',['المدرسة','الصيدلية','البنك'],'المدرسة','École اسم مؤنث معناه المدرسة.']
]),
L(20, 'Demander son chemin — السؤال عن الطريق', [
['où ?','أين؟'],['à droite','إلى اليمين'],['à gauche','إلى اليسار'],['tout droit','مباشرة إلى الأمام'],['près de','بالقرب من'],['loin de','بعيداً عن'],['tourner','ينعطف'],['traverser','يعبر']
], [
['Où est la gare, s’il vous plaît ?','أين محطة القطار من فضلك؟'],['Tournez à droite après la banque.','انعطف يميناً بعد البنك.'],['Continuez tout droit jusqu’à la place.','واصل مباشرة حتى الساحة.'],['La pharmacie est loin de l’école.','الصيدلية بعيدة عن المدرسة.']
], [
['« À gauche » تعني…',['إلى اليسار','إلى اليمين','إلى الأمام'],'إلى اليسار','Gauche تعني اليسار.'],
['« Tout droit » تعني…',['مباشرة إلى الأمام','إلى الخلف','إلى اليمين'],'مباشرة إلى الأمام','Tout droit تعني السير في خط مستقيم.'],
['« Où est la gare ? » تسأل عن…',['مكان محطة القطار','سعر التذكرة','موعد القطار'],'مكان محطة القطار','Où est…? تسأل عن مكان شيء.'],
['« Traverser » تعني…',['يعبر','ينعطف','يتوقف'],'يعبر','Traverser تعني عبور شارع أو مكان.']
])
);

/* Foundation batch 021–030: everyday routines, family, food and practical communication. */
window.LESSONS_A1.push(
L(21, 'La famille élargie — العائلة الممتدة', [
['un grand-père','جد'],['une grand-mère','جدة'],['un oncle','عم أو خال'],['une tante','عمة أو خالة'],['un cousin','ابن العم أو الخال'],['une cousine','ابنة العم أو الخال'],['un neveu','ابن الأخ أو الأخت'],['une nièce','ابنة الأخ أو الأخت']
], [
['Mon grand-père habite à Marseille.','يسكن جدي في مارسيليا.'],['Ma tante a deux enfants.','لدى عمتي طفلان.'],['Mon cousin étudie le français.','يدرس ابن عمي اللغة الفرنسية.'],['Nous visitons nos grands-parents dimanche.','نزور جدينا يوم الأحد.']
], [
['« Un grand-père » تعني…',['جد','خال','ابن عم'],'جد','Grand-père تعني الجد.'],
['كيف تقول «خالتي أو عمتي» بالفرنسية؟',['une tante','une cousine','une nièce'],'une tante','Tante تُستخدم للعمة أو الخالة.'],
['« Un neveu » هو…',['ابن الأخ أو الأخت','ابن العم أو الخال','الجد'],'ابن الأخ أو الأخت','Neveu تعني ابن الأخ أو الأخت.'],
['« Nous visitons nos grands-parents » تعني…',['نزور جدينا','نزور أعمامنا','نزور أبناءنا'],'نزور جدينا','Grands-parents تعني الجد والجدة.']
]),
L(22, 'La routine quotidienne — الروتين اليومي', [
['se réveiller','يستيقظ'],['se lever','ينهض من السرير'],['se laver','يغتسل'],['s’habiller','يرتدي ملابسه'],['prendre le petit-déjeuner','يتناول الإفطار'],['partir','يغادر'],['rentrer','يعود إلى المنزل'],['se coucher','يذهب إلى النوم']
], [
['Je me réveille à sept heures.','أستيقظ في الساعة السابعة.'],['Elle prend le petit-déjeuner avec ses enfants.','تتناول الإفطار مع أطفالها.'],['Nous rentrons à la maison après le travail.','نعود إلى المنزل بعد العمل.'],['Ils se couchent assez tôt.','يذهبون إلى النوم مبكراً إلى حد ما.']
], [
['« Se réveiller » تعني…',['يستيقظ','يعمل','يطبخ'],'يستيقظ','Se réveiller هو الاستيقاظ من النوم.'],
['متى يتناول الشخص الإفطار في المثال؟',['مع أطفاله','بعد منتصف الليل','في المدرسة'],'مع أطفاله','الجملة تقول avec ses enfants أي مع أطفاله.'],
['« Rentrer à la maison » تعني…',['العودة إلى المنزل','مغادرة المدينة','فتح الباب'],'العودة إلى المنزل','Rentrer تعني الرجوع، وmaison تعني المنزل.'],
['« Se coucher » تعني…',['الذهاب إلى النوم','الاستيقاظ','ارتداء الملابس'],'الذهاب إلى النوم','Se coucher تعبير عن الذهاب إلى الفراش.']
]),
L(23, 'Les repas et les aliments — الوجبات والأطعمة', [
['le petit-déjeuner','وجبة الإفطار'],['le déjeuner','وجبة الغداء'],['le dîner','وجبة العشاء'],['le pain','الخبز'],['le fromage','الجبن'],['les légumes','الخضروات'],['les fruits','الفواكه'],['l’eau','الماء']
], [
['Je mange du pain et du fromage le matin.','آكل الخبز والجبن صباحاً.'],['Nous prenons le déjeuner à midi.','نتناول الغداء عند الظهر.'],['Elle achète des fruits au marché.','تشتري الفواكه من السوق.'],['Pour le dîner, je voudrais de la soupe.','أود حساءً على العشاء.']
], [
['« Le déjeuner » هو…',['الغداء','الإفطار','العشاء'],'الغداء','Déjeuner تعني وجبة الغداء.'],
['ما معنى «les légumes»؟',['الخضروات','الفواكه','الحلويات'],'الخضروات','Légumes هي الخضروات.'],
['« Je voudrais de l’eau » تعني…',['أود بعض الماء','أنا أبيع الماء','الماء بارد'],'أود بعض الماء','Je voudrais صيغة مهذبة للتعبير عن الرغبة.'],
['متى يتناولون الغداء في المثال؟',['عند الظهر','في المساء','عند الفجر'],'عند الظهر','À midi تعني عند الظهر.']
]),
L(24, 'Commander au restaurant — الطلب في المطعم', [
['la carte','قائمة الطعام'],['une table','طاولة'],['une réservation','حجز'],['commander','يطلب'],['l’addition','الفاتورة'],['un serveur','نادل'],['une boisson','مشروب'],['le pourboire','إكرامية']
], [
['Une table pour deux, s’il vous plaît.','طاولة لشخصين من فضلك.'],['Nous avons une réservation à huit heures.','لدينا حجز في الساعة الثامنة.'],['Je voudrais commander un café.','أود طلب قهوة.'],['L’addition, s’il vous plaît.','الفاتورة من فضلك.']
], [
['أي وثيقة مالية يطلبها الزبون بعد تناول الطعام؟',['الفاتورة','قائمة الطعام','الحجز'],'الفاتورة','Addition هي الفاتورة في المطعم.'],
['كيف تطلب طاولة لشخصين؟',['Une table pour deux','Deux cafés à emporter','La carte, merci'],'Une table pour deux','Pour deux تعني لشخصين.'],
['« Commander » تعني…',['يطلب','يدفع','يحجز'],'يطلب','Commander تُستخدم لطلب الطعام أو الشراب.'],
['« Une réservation » هي…',['حجز','وجبة','إكرامية'],'حجز','Réservation تعني حجز طاولة أو موعد.']
]),
L(25, 'Les vêtements et les couleurs — الملابس والألوان', [
['un pantalon','بنطال'],['une chemise','قميص'],['une robe','فستان'],['une veste','سترة'],['des chaussures','أحذية'],['noir / noire','أسود / سوداء'],['blanc / blanche','أبيض / بيضاء'],['rouge','أحمر']
], [
['Je porte une chemise blanche.','أرتدي قميصاً أبيض.'],['Elle achète une robe rouge.','تشتري فستاناً أحمر.'],['Mes chaussures sont noires.','حذائي أسود.'],['Il met une veste avant de sortir.','يرتدي سترة قبل الخروج.']
], [
['« Une robe » تعني…',['فستان','قميص','حذاء'],'فستان','Robe اسم مؤنث معناه فستان.'],
['ما لون «rouge»؟',['أحمر','أبيض','أسود'],'أحمر','Rouge تعني اللون الأحمر.'],
['« Je porte » تعني…',['أرتدي','أشتري','أغسل'],'أرتدي','Porter تعني يرتدي أو يحمل بحسب السياق.'],
['لماذا جاءت «noires» في المثال؟',['لأن chaussures جمع مؤنث','لأن pantalon مفرد','لأن اللون لا يتغير'],'لأن chaussures جمع مؤنث','الصفة تتوافق مع الاسم في الجنس والعدد.']
]),
L(26, 'La météo et les saisons — الطقس والفصول', [
['le temps','الطقس'],['il fait chaud','الجو حار'],['il fait froid','الجو بارد'],['il pleut','تمطر'],['il neige','تتساقط الثلوج'],['le soleil','الشمس'],['le printemps','الربيع'],['l’hiver','الشتاء']
], [
['Aujourd’hui, il fait très chaud.','الجو حار جداً اليوم.'],['En hiver, il neige parfois.','في الشتاء تتساقط الثلوج أحياناً.'],['Il pleut, prends ton parapluie.','إنها تمطر، خذ مظلتك.'],['Le printemps commence en mars.','يبدأ الربيع في مارس.']
], [
['« Il pleut » تعني…',['إنها تمطر','إنها تثلج','الشمس مشرقة'],'إنها تمطر','Pleuvoir هو فعل هطول المطر.'],
['ما الفصل الذي يأتي بعد الشتاء؟',['الربيع','الخريف','الصيف'],'الربيع','Le printemps هو الربيع.'],
['« Il fait froid » تصف…',['الطقس البارد','الطقس الحار','الطقس المشمس'],'الطقس البارد','Froid تعني بارد.'],
['متى يبدأ الربيع في المثال؟',['في مارس','في ديسمبر','في أغسطس'],'في مارس','الجملة تذكر en mars أي في مارس.']
]),
L(27, 'Les transports et les déplacements — المواصلات والتنقل', [
['le bus','الحافلة'],['le train','القطار'],['le métro','مترو الأنفاق'],['un billet','تذكرة'],['un arrêt','موقف'],['la station','محطة'],['partir','يغادر'],['arriver','يصل']
], [
['Je prends le bus pour aller au travail.','أستقل الحافلة للذهاب إلى العمل.'],['Le train arrive à neuf heures.','يصل القطار في الساعة التاسعة.'],['Où est la station de métro ?','أين محطة المترو؟'],['J’achète un billet aller-retour.','أشتري تذكرة ذهاب وإياب.']
], [
['« Un billet » تعني…',['تذكرة','حافلة','محطة'],'تذكرة','Billet هو تذكرة السفر أو الدخول.'],
['كيف يذهب المتحدث إلى العمل؟',['بالحافلة','بالطائرة','سيراً فقط'],'بالحافلة','Prendre le bus تعني استقلال الحافلة.'],
['« Arriver » تعني…',['يصل','يغادر','ينتظر'],'يصل','Arriver هو الوصول إلى مكان.'],
['« Aller-retour » تعني…',['ذهاب وإياب','ذهاب فقط','تأخير'],'ذهاب وإياب','Aller-retour تعني رحلة ذهاب وعودة.']
]),
L(28, 'La maison et les meubles — المنزل والأثاث', [
['la cuisine','المطبخ'],['la chambre','غرفة النوم'],['le salon','غرفة الجلوس'],['la salle de bains','الحمّام'],['une fenêtre','نافذة'],['une porte','باب'],['une chaise','كرسي'],['une table','طاولة']
], [
['La cuisine est à côté du salon.','المطبخ بجانب غرفة الجلوس.'],['Il y a une fenêtre dans ma chambre.','توجد نافذة في غرفة نومي.'],['Les clés sont sur la table.','المفاتيح على الطاولة.'],['La salle de bains est au bout du couloir.','الحمّام في نهاية الممر.']
], [
['« La chambre » تعني…',['غرفة النوم','المطبخ','الحديقة'],'غرفة النوم','Chambre تعني غرفة، وغالباً غرفة النوم في هذا السياق.'],
['أين المفاتيح في المثال؟',['على الطاولة','تحت السرير','قرب الباب'],'على الطاولة','Sur la table تعني على الطاولة.'],
['« À côté de » تعني…',['بجانب','بعيداً عن','داخل'],'بجانب','À côté de تدل على القرب والمجاورة.'],
['« Une fenêtre » هي…',['نافذة','باب','كرسي'],'نافذة','Fenêtre اسم مؤنث معناه نافذة.']
]),
L(29, 'Les loisirs et les activités — الهوايات والأنشطة', [
['lire','يقرأ'],['écouter de la musique','يستمع إلى الموسيقى'],['regarder un film','يشاهد فيلماً'],['jouer au football','يلعب كرة القدم'],['nager','يسبح'],['danser','يرقص'],['dessiner','يرسم'],['se promener','يتنزه']
], [
['J’aime lire avant de dormir.','أحب القراءة قبل النوم.'],['Le samedi, nous jouons au football.','نلعب كرة القدم يوم السبت.'],['Elle écoute de la musique dans le bus.','تستمع إلى الموسيقى في الحافلة.'],['Ils se promènent dans le parc.','يتنزهون في الحديقة.']
], [
['« Nager » تعني…',['يسبح','يرسم','يرقص'],'يسبح','Nager هو السباحة.'],
['ماذا يفعلون يوم السبت؟',['يلعبون كرة القدم','يشاهدون فيلماً','يطبخون'],'يلعبون كرة القدم','La phrase indique jouent au football.'],
['« Se promener » تعني…',['يتنزه','ينام','يكتب'],'يتنزه','Se promener تعني القيام بنزهة أو المشي للترفيه.'],
['« J’aime lire » تعني…',['أحب القراءة','أحب السباحة','أحب الطبخ'],'أحب القراءة','Aimer + infinitif يُستخدم للتعبير عن الإعجاب بنشاط.']
]),
L(30, 'Les rendez-vous et l’heure — المواعيد والوقت', [
['un rendez-vous','موعد'],['être en retard','يتأخر'],['être à l’heure','يكون في الموعد'],['quelle heure ?','كم الساعة؟'],['à midi','عند الظهر'],['à minuit','عند منتصف الليل'],['demain','غداً'],['la semaine prochaine','الأسبوع القادم']
], [
['J’ai un rendez-vous chez le médecin.','لدي موعد عند الطبيب.'],['Le bus est en retard de dix minutes.','الحافلة متأخرة عشر دقائق.'],['Le cours commence à neuf heures précises.','يبدأ الدرس في التاسعة تماماً.'],['Nous partirons la semaine prochaine.','سنغادر الأسبوع القادم.']
], [
['« Un rendez-vous » تعني…',['موعد','عطلة','عنوان'],'موعد','Rendez-vous هو موعد محدد مع شخص أو جهة.'],
['« Être en retard » تعني…',['يتأخر','يصل مبكراً','يكون مستعداً'],'يتأخر','En retard تعني متأخراً عن الوقت المحدد.'],
['« À minuit » تعني…',['عند منتصف الليل','عند الظهر','في الصباح'],'عند منتصف الليل','Minuit هو منتصف الليل.'],
['متى سيغادرون في المثال؟',['الأسبوع القادم','أمس','الآن'],'الأسبوع القادم','La semaine prochaine تعني الأسبوع القادم.']
])
);


/* Foundation batch 031–040: shopping, health, grammar and useful interactions. */
window.LESSONS_A1.push(
L(31, 'Faire les courses — التسوق وشراء الحاجيات', [
['faire les courses','يتسوق لشراء الحاجيات'],['un magasin','متجر'],['un supermarché','سوبرماركت'],['un panier','سلة'],['un prix','سعر'],['coûter','يكلّف'],['payer','يدفع'],['la monnaie','النقود المعدنية / الباقي']
], [
['Je fais les courses au supermarché.','أتسوق لشراء الحاجيات من السوبرماركت.'],['Combien coûte ce panier ?','كم سعر هذه السلة؟'],['Je paie par carte bancaire.','أدفع بالبطاقة المصرفية.'],['Le magasin ferme à vingt heures.','يغلق المتجر في الساعة الثامنة مساءً.']
], [
['« Un magasin » تعني…',['متجر','مستشفى','محطة'],'متجر','Magasin هو متجر أو محل.'],
['كيف تسأل عن السعر؟',['Combien ça coûte ?','Où habitez-vous ?','Quelle heure est-il ?'],'Combien ça coûte ?','Combien ça coûte تعني كم يكلف هذا؟'],
['« Payer par carte » تعني…',['الدفع بالبطاقة','الدفع نقداً فقط','طلب بطاقة جديدة'],'الدفع بالبطاقة','Par carte تعني باستخدام البطاقة.'],
['« La monnaie » قد تعني في المتجر…',['الباقي النقدي','قائمة الطعام','المقعد'],'الباقي النقدي','Monnaie تشير إلى النقود المعدنية أو الباقي المعاد.']
]),
L(32, 'Les quantités et les achats — الكميات والمشتريات', [
['un kilo','كيلوغرام واحد'],['un litre','لتر واحد'],['une bouteille','زجاجة'],['un morceau','قطعة'],['un peu de','قليل من'],['beaucoup de','الكثير من'],['assez de','كمية كافية من'],['combien de ?','كم عدد / كمية؟']
], [
['Je voudrais un kilo de pommes.','أريد كيلوغراماً من التفاح.'],['Nous achetons deux bouteilles d’eau.','نشتري زجاجتين من الماء.'],['Il reste un peu de fromage.','تبقى قليل من الجبن.'],['Combien de personnes viennent ce soir ?','كم شخصاً سيأتي هذا المساء؟']
], [
['« Un litre » وحدة لقياس…',['السوائل','المسافة','الوقت'],'السوائل','Litre وحدة قياس الحجم والسوائل.'],
['« Deux bouteilles » تعني…',['زجاجتان','زجاجة واحدة','ثلاث زجاجات'],'زجاجتان','Deux تعني اثنين وbouteilles جمع زجاجة.'],
['« Un peu de » تعني…',['قليل من','الكثير من','لا شيء من'],'قليل من','Un peu de تدل على كمية صغيرة.'],
['« Combien de personnes ? » تسأل عن…',['عدد الأشخاص','مكان الأشخاص','أعمار الأشخاص'],'عدد الأشخاص','Combien de تسأل عن العدد أو الكمية.']
]),
L(33, 'Le corps humain — جسم الإنسان', [
['la tête','الرأس'],['le visage','الوجه'],['les yeux','العينان'],['le nez','الأنف'],['la bouche','الفم'],['la main','اليد'],['le bras','الذراع'],['la jambe','الساق']
], [
['J’ai mal à la tête.','أشعر بألم في رأسي.'],['Elle a les yeux marron.','عيناها بنيتان.'],['L’enfant se lave les mains.','يغسل الطفل يديه.'],['Il lève le bras pour poser une question.','يرفع ذراعه لطرح سؤال.']
], [
['« La tête » تعني…',['الرأس','اليد','الساق'],'الرأس','Tête هي الرأس.'],
['كيف تقول «يدي»؟',['ma main','mon nez','mes yeux'],'ma main','Main اسم مؤنث، لذا نقول ma main.'],
['« J’ai mal à la tête » تعني…',['أشعر بصداع','أشعر بالجوع','أشعر بالبرد'],'أشعر بصداع','J’ai mal à تعبير يستخدم لوصف الألم.'],
['« Les yeux » تعني…',['العينان','الأذنان','القدمان'],'العينان','Yeux هي صيغة الجمع غير المنتظمة لكلمة œil.']
]),
L(34, 'Chez le médecin — عند الطبيب', [
['un médecin','طبيب'],['un rendez-vous','موعد'],['une douleur','ألم'],['la fièvre','حمّى'],['tousser','يسعل'],['être malade','يكون مريضاً'],['un médicament','دواء'],['une ordonnance','وصفة طبية']
], [
['J’ai de la fièvre depuis hier.','أعاني من الحمى منذ أمس.'],['Le médecin arrive dans cinq minutes.','سيصل الطبيب خلال خمس دقائق.'],['Je tousse beaucoup la nuit.','أسعل كثيراً في الليل.'],['Prenez ce médicament après le repas.','تناول هذا الدواء بعد الوجبة.']
], [
['« La fièvre » تعني…',['الحمّى','السعال','الوصفة'],'الحمّى','Fièvre هي ارتفاع درجة حرارة الجسم.'],
['من يكتب الوصفة الطبية؟',['الطبيب','السائق','النادل'],'الطبيب','Le médecin هو الطبيب الذي يقيّم الحالة ويصف العلاج.'],
['« Depuis hier » تعني…',['منذ أمس','غداً','قبل أسبوع'],'منذ أمس','Depuis يحدد بداية فترة مستمرة حتى الآن.'],
['متى يؤخذ الدواء في المثال؟',['بعد الوجبة','قبل النوم فقط','قبل الإفطار'],'بعد الوجبة','Après le repas تعني بعد الوجبة.']
]),
L(35, 'Les verbes du premier groupe en -ER — أفعال المجموعة الأولى', [
['parler','يتحدث'],['travailler','يعمل'],['habiter','يسكن'],['aimer','يحب'],['écouter','يستمع'],['regarder','يشاهد'],['chercher','يبحث'],['trouver','يجد']
], [
['Je parle français avec mes collègues.','أتحدث الفرنسية مع زملائي.'],['Nous travaillons dans une école.','نعمل في مدرسة.'],['Tu habites près du centre-ville.','تسكن قرب وسط المدينة.'],['Elles regardent un documentaire.','يشاهدن فيلماً وثائقياً.']
], [
['ما نهاية الفعل parler مع je؟',['-e','-ons','-ez'],'-e','أفعال المجموعة الأولى تأخذ غالباً النهاية e مع je.'],
['« Nous travaillons » تعني…',['نحن نعمل','أنا أعمل','أنتم تعملون'],'نحن نعمل','Nous مع أفعال -er تأخذ النهاية -ons.'],
['اختر تصريف habiter مع tu.',['tu habites','tu habitez','tu habitons'],'tu habites','النهاية مع tu في أفعال -er هي -es.'],
['« Elles regardent » تعني…',['هنّ يشاهدن','هم يشاهدون','أنت تشاهد'],'هنّ يشاهدن','Elles جمع مؤنث، وتصريف -er معها ينتهي بـ -ent.']
]),
L(36, 'Le verbe être au présent — تصريف être في المضارع', [
['je suis','أنا أكون'],['tu es','أنت تكون'],['il est','هو يكون'],['elle est','هي تكون'],['nous sommes','نحن نكون'],['vous êtes','أنتم / حضرتك تكونون'],['ils sont','هم يكونون'],['elles sont','هنّ يكنّ']
], [
['Je suis étudiant à Paris.','أنا طالب في باريس.'],['Vous êtes très aimable.','حضرتك لطيف جداً.'],['Nous sommes prêts pour le cours.','نحن مستعدون للدرس.'],['Elles sont dans le jardin.','هنّ في الحديقة.']
], [
['ما التصريف الصحيح مع nous؟',['nous sommes','nous êtes','nous sont'],'nous sommes','Sommes هو تصريف être مع nous.'],
['« Tu es gentil » تعني…',['أنت لطيف','هو لطيف','أنا لطيف'],'أنت لطيف','Es هو تصريف être مع tu.'],
['اختر التصريف المناسب: «Ils ___ ici».',['sont','sommes','êtes'],'sont','Sont هو تصريف être مع ils.'],
['« Vous êtes » تستخدم مع…',['أنتم أو المخاطب الرسمي','أنا فقط','هي فقط'],'أنتم أو المخاطب الرسمي','Vous تأخذ êtes في المضارع.']
]),
L(37, 'Le verbe avoir au présent — تصريف avoir في المضارع', [
['j’ai','لديّ'],['tu as','لديك'],['il a','لديه'],['elle a','لديها'],['nous avons','لدينا'],['vous avez','لديكم / لديك'],['ils ont','لديهم'],['elles ont','لديهنّ']
], [
['J’ai vingt ans.','عمري عشرون عاماً.'],['Tu as un nouveau téléphone.','لديك هاتف جديد.'],['Vous avez trois billets pour le spectacle.','اشتريت ثلاث تذاكر للعرض.'],['Ils ont beaucoup de travail.','لديهم الكثير من العمل.']
], [
['ما معنى «J’ai vingt ans»؟',['عمري عشرون عاماً','لدي عشرون كتاباً','أنا في العشرين من الشهر'],'عمري عشرون عاماً','في الفرنسية يستخدم avoir للتعبير عن العمر.'],
['اختر التصريف مع nous.',['nous avons','nous avez','nous ont'],'nous avons','Avons هو تصريف avoir مع nous.'],
['«Elle a un frère» تعني…',['لديها أخ','لديها أخت','هي أخ'],'لديها أخ','A هو تصريف avoir مع elle.'],
['ما التصريف الصحيح مع vous؟',['vous avez','vous avons','vous ont'],'vous avez','Avez هو تصريف avoir مع vous.']
]),
L(38, 'Les prépositions de lieu — حروف الجر المكانية', [
['dans','داخل / في'],['sur','على'],['sous','تحت'],['devant','أمام'],['derrière','خلف'],['entre','بين'],['à côté de','بجانب'],['en face de','مقابل']
], [
['Le dictionnaire est posé sur le bureau.','وُضع القاموس فوق المكتب.'],['Le chat dort sous la chaise.','تنام القطة تحت الكرسي.'],['La banque est en face de la poste.','البنك مقابل مكتب البريد.'],['Le vélo est entre les deux voitures.','الدراجة بين السيارتين.']
], [
['« Sous » تعني…',['تحت','فوق','أمام'],'تحت','Sous تدل على موقع أسفل شيء.'],
['ما موضع الكتاب بالنسبة إلى الطاولة؟',['على الطاولة','تحت الكرسي','داخل الحقيبة'],'على الطاولة','Sur la table تعني على الطاولة.'],
['« En face de » تعني…',['مقابل','خلف','بين'],'مقابل','En face de تصف موقعاً مقابلاً لشيء آخر.'],
['« Entre » تعني…',['بين','داخل','بجانب'],'بين','Entre تستخدم لبيان الموقع بين عنصرين أو أكثر.']
]),
L(39, 'Les pronoms personnels sujets — ضمائر الفاعل', [
['je','أنا'],['tu','أنت'],['il','هو'],['elle','هي'],['on','نحن / المرء'],['nous','نحن'],['vous','أنتم / حضرتك'],['ils / elles','هم / هنّ']
], [
['Je travaille et tu étudies.','أنا أعمل وأنت تدرس.'],['Elle habite ici, mais il habite loin.','هي تسكن هنا لكنه يسكن بعيداً.'],['On parle français en classe.','نتحدث الفرنسية في الصف.'],['Vous êtes prêts ?','هل أنتم مستعدون؟']
], [
['أي ضمير يعني «هي»؟',['elle','il','ils'],'elle','Elle ضمير الفاعل للمؤنث المفرد.'],
['« On » قد تعني في الحديث اليومي…',['نحن','أنتن فقط','هم فقط'],'نحن','On كثيراً ما تستخدم بمعنى نحن في الفرنسية المحكية.'],
['أي ضمير يناسب «___ étudions»؟',['nous','elle','tu'],'nous','Étudions هو تصريف الفعل مع nous.'],
['« Vous » يمكن أن تكون…',['جمعاً أو مفرداً رسمياً','مفرداً غير رسمي فقط','ضمير غائب'],'جمعاً أو مفرداً رسمياً','Vous تستخدم للجمع وللمخاطبة الرسمية المفردة.']
]),
L(40, 'Les questions simples — تكوين الأسئلة البسيطة', [
['qui ?','من؟'],['que / qu’est-ce que ?','ماذا؟'],['où ?','أين؟'],['quand ?','متى؟'],['pourquoi ?','لماذا؟'],['comment ?','كيف؟'],['combien ?','كم؟'],['quel / quelle ?','أيّ؟']
], [
['Qui est votre professeur ?','من هو أستاذكم؟'],['Où est la bibliothèque ?','أين المكتبة؟'],['Pourquoi apprends-tu le français ?','لماذا تتعلم الفرنسية؟'],['Comment allez-vous aujourd’hui ?','كيف حالك اليوم؟']
], [
['« Quand ? » تسأل عن…',['الوقت','المكان','السبب'],'الوقت','Quand تستخدم للسؤال عن الزمن أو الموعد.'],
['كيف تسأل «أين المحطة؟»؟',['Où est la station ?','Qui est la station ?','Quand est la station ?'],'Où est la station ?','Où هي أداة السؤال عن المكان.'],
['« Pourquoi ? » تعني…',['لماذا؟','كيف؟','كم؟'],'لماذا؟','Pourquoi تسأل عن السبب.'],
['« Combien ? » تعني…',['كم؟','من؟','أين؟'],'كم؟','Combien تستخدم للسؤال عن العدد أو الكمية.']
])
);


/* Foundation batch 041–050: daily communication, services and essential grammar. */
window.LESSONS_A1.push(
L(41, 'Les jours et les dates — الأيام والتواريخ', [
['lundi','الاثنين'],['mardi','الثلاثاء'],['mercredi','الأربعاء'],['jeudi','الخميس'],['vendredi','الجمعة'],['samedi','السبت'],['dimanche','الأحد'],['la date','التاريخ']
], [
['Nous avons un cours le lundi.','لدينا درس يوم الاثنين.'],['Le magasin est fermé le dimanche.','المتجر مغلق يوم الأحد.'],['Nous sommes le quinze juin.','موعدنا في الخامس عشر من يونيو.'],['Mon anniversaire est le quinze juin.','عيد ميلادي في الخامس عشر من يونيو.']
], [
['« Mercredi » هو…',['الأربعاء','الخميس','الجمعة'],'الأربعاء','Mercredi هو يوم الأربعاء.'],
['أي يوم يأتي بعد vendredi؟',['samedi','jeudi','mardi'],'samedi','Samedi يأتي بعد vendredi.'],
['أي سؤال يطلب معرفة تاريخ اليوم؟',['Quelle est la date aujourd’hui ?','Quel âge as-tu ?','Où est la date ?'],'Quelle est la date aujourd’hui ?','هذه صيغة السؤال عن تاريخ اليوم.'],
['« Le dimanche » تعني…',['يوم الأحد','يوم الاثنين','يوم السبت'],'يوم الأحد','Dimanche هو الأحد.']
]),
L(42, 'Les mois et les anniversaires — الشهور وأعياد الميلاد', [
['janvier','يناير'],['février','فبراير'],['mars','مارس'],['avril','أبريل'],['mai','مايو'],['juin','يونيو'],['juillet','يوليو'],['août','أغسطس']
], [
['L’année commence en janvier.','تبدأ السنة في يناير.'],['Mon anniversaire est en avril.','عيد ميلادي في أبريل.'],['Nous partons en juillet.','نسافر في يوليو.'],['Il fait souvent chaud en août.','غالباً ما يكون الجو حاراً في أغسطس.']
], [
['ما الشهر الذي يأتي بعد mars؟',['avril','mai','février'],'avril','Avril يأتي بعد mars.'],
['« En janvier » تعني…',['في يناير','في يونيو','في أكتوبر'],'في يناير','En مع الشهر تعني في ذلك الشهر.'],
['ما معنى «anniversaire»؟',['عيد ميلاد / ذكرى','عطلة أسبوعية','موعد طبي'],'عيد ميلاد / ذكرى','Anniversaire تشير إلى عيد الميلاد أو ذكرى سنوية.'],
['« Juillet » هو…',['يوليو','أغسطس','مارس'],'يوليو','Juillet هو الشهر السابع.']
]),
L(43, 'Les nombres de 20 à 100 — الأعداد من 20 إلى 100', [
['vingt','عشرون'],['trente','ثلاثون'],['quarante','أربعون'],['cinquante','خمسون'],['soixante','ستون'],['soixante-dix','سبعون'],['quatre-vingts','ثمانون'],['cent','مئة']
], [
['Ce livre coûte trente euros.','سعر هذا الكتاب ثلاثون يورو.'],['Mon grand-père a quatre-vingts ans.','جدي عمره ثمانون عاماً.'],['La salle accueille cent personnes.','تستوعب القاعة مئة شخص.'],['Il y a soixante élèves dans l’école.','يوجد ستون تلميذاً في المدرسة.']
], [
['« Quarante » تعني…',['أربعون','أربعون؟','خمسون'],'أربعون','Quarante هو العدد 40.'],
['« Cent » تعني…',['مئة','عشرة','ألف'],'مئة','Cent هو العدد 100.'],
['كم يساوي «soixante»؟',['60','70','80'],'60','Soixante هو العدد 60.'],
['« Quatre-vingts » تعني…',['80','40','90'],'80','Quatre-vingts هو العدد 80.']
]),
L(44, 'Les professions — المهن', [
['un professeur','معلّم / أستاذ'],['un étudiant','طالب'],['un ingénieur','مهندس'],['un médecin','طبيب'],['un vendeur','بائع'],['une infirmière','ممرضة'],['un chauffeur','سائق'],['un cuisinier','طاهٍ']
], [
['Mon frère est ingénieur.','أخي مهندس.'],['Elle travaille comme infirmière.','هي تعمل ممرضة.'],['Le professeur explique la leçon.','يشرح الأستاذ الدرس.'],['Mon père est chauffeur de bus.','أبي سائق حافلة.']
], [
['« Un ingénieur » تعني…',['مهندس','ممرضة','سائق'],'مهندس','Ingénieur هو المهندس.'],
['من تعمل كممرضة في المثال؟',['هي','أخي','الأستاذ'],'هي','Elle تشير إلى هي.'],
['« Un cuisinier » هو…',['طاهٍ','بائع','طالب'],'طاهٍ','Cuisinier هو الشخص الذي يطبخ مهنياً.'],
['« Un professeur » تعني…',['أستاذ','طبيب','سائق'],'أستاذ','Professeur هو المعلم أو الأستاذ.']
]),
L(45, 'Se repérer dans le quartier — تحديد المواقع في الحي', [
['la mairie','مبنى البلدية'],['la poste','مكتب البريد'],['la banque','البنك'],['la pharmacie','الصيدلية'],['la gare','محطة القطار'],['le marché','السوق'],['le musée','المتحف'],['le parc','الحديقة العامة']
], [
['La poste se trouve derrière la mairie.','يقع مكتب البريد خلف البلدية.'],['Je vais à la poste pour envoyer une lettre.','أذهب إلى مكتب البريد لإرسال رسالة.'],['Le musée se situe près de la rivière.','يقع المتحف بالقرب من النهر.'],['Les enfants jouent dans le parc.','يلعب الأطفال في الحديقة العامة.']
], [
['ما المرفق الذي تشير إليه كلمة «gare»؟',['محطة القطار','الصيدلية','المتحف'],'محطة القطار','Gare هي محطة القطار.'],
['في أي مكان يلعب الأطفال بحسب الجملة؟',['في الحديقة','في البنك','في البريد'],'في الحديقة','Dans le parc تعني في الحديقة العامة.'],
['« La mairie » هي…',['مبنى البلدية','السوق','المحطة'],'مبنى البلدية','Mairie هي مقر إدارة البلدية.'],
['لماذا يذهب المتحدث إلى البريد؟',['لإرسال رسالة','لشراء دواء','لرؤية لوحة فنية'],'لإرسال رسالة','Envoyer une lettre تعني إرسال رسالة.']
]),
L(46, 'Comprendre un itinéraire — فهم مسار الطريق', [
['à gauche','إلى اليسار'],['à droite','إلى اليمين'],['tout droit','إلى الأمام مباشرة'],['près de','قريب من'],['loin de','بعيد عن'],['au coin de','عند ناصية'],['traverser','يعبر'],['tourner','ينعطف']
], [
['Tournez à droite au prochain carrefour.','انعطف يميناً عند التقاطع القادم.'],['Continuez tout droit pendant cinq minutes.','واصل السير مباشرة خمس دقائق.'],['La banque est près de la gare.','البنك قريب من محطة القطار.'],['Traversez la rue avec prudence.','اعبر الشارع بحذر.']
], [
['عندما تسمع «à gauche»، إلى أي جهة تتجه؟',['إلى اليسار','إلى اليمين','إلى الخلف'],'إلى اليسار','Gauche تعني اليسار.'],
['ما معنى «tout droit»؟',['مباشرة إلى الأمام','إلى اليسار','إلى الخلف'],'مباشرة إلى الأمام','Tout droit تعني السير دون انعطاف.'],
['« Traverser la rue » تعني…',['عبور الشارع','إغلاق الشارع','تسمية الشارع'],'عبور الشارع','Traverser تعني العبور من جانب إلى آخر.'],
['« Loin de » تعني…',['بعيد عن','قريب من','داخل'],'بعيد عن','Loin de تدل على المسافة والبعد.']
]),
L(47, 'Les loisirs du week-end — أنشطة عطلة نهاية الأسبوع', [
['le week-end','عطلة نهاية الأسبوع'],['se reposer','يستريح'],['visiter','يزور'],['rencontrer','يقابل'],['inviter','يدعو'],['une sortie','نزهة / خرجة'],['un concert','حفل موسيقي'],['un match','مباراة']
], [
['Le week-end, je me repose à la maison.','في عطلة نهاية الأسبوع أستريح في المنزل.'],['Nous visitons nos grands-parents dimanche.','نزور أجدادنا يوم الأحد.'],['Elle invite ses amis à dîner.','تدعو أصدقاءها لتناول العشاء.'],['Ils vont voir un match samedi.','سيذهبون لمشاهدة مباراة يوم السبت.']
], [
['« Se reposer » تعني…',['يستريح','يسافر','يشتري'],'يستريح','Se reposer هو أخذ قسط من الراحة.'],
['متى يزورون الأجداد؟',['يوم الأحد','يوم الاثنين','يوم الجمعة'],'يوم الأحد','Dimanche تعني يوم الأحد.'],
['« Inviter ses amis » تعني…',['يدعو أصدقاءه','يودع أصدقاءه','يبحث عن أصدقائه'],'يدعو أصدقاءه','Inviter تعني دعوة شخص إلى مناسبة أو مكان.'],
['« Un match » تعني…',['مباراة','حفلة','رحلة'],'مباراة','Match تعني مباراة رياضية.']
]),
L(48, 'Les goûts et les préférences — الأذواق والتفضيلات', [
['préférer','يفضّل'],['détester','يكره'],['adorer','يعشق'],['aimer bien','يحب / يستلطف'],['la musique classique','الموسيقى الكلاسيكية'],['le sport','الرياضة'],['la cuisine','الطبخ'],['à mon avis','في رأيي']
], [
['Je préfère le thé au café.','أفضل الشاي على القهوة.'],['Elle adore la musique classique.','هي تعشق الموسيقى الكلاسيكية.'],['Nous aimons bien voyager.','نحب السفر.'],['À mon avis, ce film est intéressant.','في رأيي، هذا الفيلم ممتع.']
], [
['« Préférer » تعني…',['يفضّل','يكره','ينسى'],'يفضّل','Préférer تعني اختيار شيء على آخر.'],
['« Détester » تعني…',['يكره','يعشق','يحتاج'],'يكره','Détester تعبر عن عدم الإعجاب الشديد.'],
['كيف تقول «في رأيي»؟',['à mon avis','à bientôt','à côté'],'à mon avis','À mon avis تستخدم لإبداء الرأي.'],
['« Elle adore la musique » تعني…',['هي تعشق الموسيقى','هي تكره الموسيقى','هي تعزف الموسيقى'],'هي تعشق الموسيقى','Adorer تعني يحب بشدة أو يعشق.']
]),
L(49, 'La négation avec ne…pas — النفي باستخدام ne…pas', [
['ne…pas','لا / ليس'],['ne… jamais','لا… أبداً'],['ne… plus','لم يعد'],['ne… rien','لا شيء'],['ne… personne','لا أحد'],['oui','نعم'],['non','لا'],['pas du tout','أبداً / إطلاقاً']
], [
['Je ne bois plus de café le soir.','لم أعد أشرب القهوة مساءً.'],['Il ne travaille jamais le dimanche.','هو لا يعمل يوم الأحد أبداً.'],['Nous ne mangeons plus ici.','لم نعد نأكل هنا.'],['Elle ne connaît personne dans cette ville.','هي لا تعرف أحداً في هذه المدينة.']
], [
['أين تأتي «pas» في النفي المعتاد؟',['بعد الفعل داخل ne…pas','قبل الفاعل دائماً','في نهاية الفقرة فقط'],'بعد الفعل داخل ne…pas','في المضارع يحيط ne وpas بالفعل المصرف.'],
['« Je ne parle pas » تعني…',['أنا لا أتحدث','أنا أتحدث كثيراً','أنا لا أسمع'],'أنا لا أتحدث','Ne…pas تنفي الفعل parler.'],
['أي معنى زمني تضيفه «jamais» إلى الجملة المنفية؟',['أبداً','دائماً','أحياناً'],'أبداً','Ne…jamais تنفي حدوث الفعل في أي وقت.'],
['« Ne…plus » تعني…',['لم يعد','ليس بعد','لا أحد'],'لم يعد','Ne…plus تدل على توقف حالة أو فعل كان يحدث سابقاً.']
]),
L(50, 'Les adjectifs et l’accord — الصفات والتوافق', [
['grand / grande','كبير / كبيرة'],['petit / petite','صغير / صغيرة'],['beau / belle','جميل / جميلة'],['nouveau / nouvelle','جديد / جديدة'],['heureux / heureuse','سعيد / سعيدة'],['facile','سهل / سهلة'],['difficile','صعب / صعبة'],['intéressant / intéressante','ممتع / ممتعة']
], [
['C’est un grand bâtiment.','إنه مبنى كبير.'],['Elle habite dans une petite maison.','تسكن في منزل صغير.'],['Nous avons une nouvelle voiture.','لدينا سيارة جديدة.'],['Les exercices sont faciles.','التمارين سهلة.']
], [
['ما مؤنث «petit»؟',['petite','petits','petit'],'petite','غالباً نضيف e لتكوين المؤنث في هذه الصفة.'],
['« Une nouvelle voiture » تعني…',['سيارة جديدة','سيارة صغيرة','سيارة جميلة'],'سيارة جديدة','Nouvelle صفة مؤنثة توافق voiture.'],
['لماذا «faciles» في المثال؟',['لأنها جمع','لأنها مؤنث مفرد','لأنها فعل'],'لأنها جمع','Faciles توافق exercices في الجمع.'],
['« Beau / belle » تعني…',['جميل / جميلة','كبير / كبيرة','سهل / سهلة'],'جميل / جميلة','Beau للمذكر وbelle للمؤنث.']
])
);


/* Foundation batch 051–060: food, home, transport and everyday transactions. */
window.LESSONS_A1.push(
L(51, 'Les aliments et les boissons — الأطعمة والمشروبات', [
['le pain','الخبز'],['le fromage','الجبن'],['le riz','الأرز'],['le poulet','الدجاج'],['les légumes','الخضروات'],['les fruits','الفواكه'],['l’eau','الماء'],['le jus','العصير']
], [
['Je mange du pain et du fromage.','آكل الخبز والجبن.'],['Nous préparons du riz avec du poulet.','نحضّر الأرز مع الدجاج.'],['Elle boit un verre d’eau.','تشرب كوباً من الماء.'],['Les fruits sont frais aujourd’hui.','الفواكه طازجة اليوم.']
], [
['« Le fromage » تعني…',['الجبن','الخبز','الأرز'],'الجبن','Fromage هو الجبن.'],
['ماذا تشرب في المثال؟',['الماء','العصير','الحليب'],'الماء','Un verre d’eau تعني كوب ماء.'],
['ما المقصود بكلمة «légumes» عند الحديث عن الطعام؟',['الخضروات','الفواكه','الحلويات'],'الخضروات','Légumes هي الخضروات.'],
['« Le poulet » هو…',['الدجاج','السمك','اللحم البقري'],'الدجاج','Poulet تعني الدجاج.']
]),
L(52, 'Au restaurant — في المطعم', [
['une table','طاولة'],['le menu','قائمة الطعام'],['commander','يطلب'],['l’addition','الحساب'],['un plat','طبق'],['une boisson','مشروب'],['délicieux / délicieuse','لذيذ / لذيذة'],['réserver','يحجز']
], [
['Nous voudrions une table pour deux.','نود طاولة لشخصين.'],['Puis-je voir le menu, s’il vous plaît ?','هل يمكنني رؤية قائمة الطعام من فضلك؟'],['Je voudrais commander un plat de poisson.','أود طلب طبق سمك.'],['Pourriez-vous nous apporter la facture ?','هل يمكن أن تحضروا لنا الفاتورة؟']
], [
['في نهاية الوجبة، ماذا يطلب الزبون بعبارة «l’addition»؟',['الحساب','قائمة الطعام','الحجز'],'الحساب','L’addition هي فاتورة المطعم.'],
['كيف تطلب قائمة الطعام بأدب؟',['Puis-je voir le menu ?','Où est la gare ?','Je ne sais pas.'],'Puis-je voir le menu ?','هذه صيغة مهذبة لطلب رؤية القائمة.'],
['« Réserver une table » تعني…',['حجز طاولة','تنظيف طاولة','شراء طاولة'],'حجز طاولة','Réserver تعني إجراء حجز مسبق.'],
['« Délicieux » تعني…',['لذيذ','بارد','باهظ'],'لذيذ','Délicieux تصف الطعام أو الشراب بأنه شهي.']
]),
L(53, 'Faire les courses — التسوق وشراء الاحتياجات', [
['faire les courses','يتسوق لشراء الاحتياجات'],['un supermarché','سوبرماركت'],['un panier','سلة'],['un kilo','كيلوغرام'],['un litre','لتر'],['acheter','يشتري'],['payer','يدفع'],['une caisse','صندوق الدفع']
], [
['Je fais les courses au supermarché.','أتسوق في السوبرماركت.'],['Nous achetons un kilo de pommes.','نشتري كيلوغراماً من التفاح.'],['Elle paie à la caisse.','تدفع عند صندوق المحاسبة.'],['Il prend un litre de lait.','يأخذ لتراً من الحليب.']
], [
['« Un kilo de pommes » تعني…',['كيلوغرام من التفاح','لتر من الحليب','سلة تفاح'],'كيلوغرام من التفاح','Kilo وحدة وزن وتأتي هنا مع pommes.'],
['أين تدفع؟',['عند صندوق الدفع','في الحديقة','في المحطة'],'عند صندوق الدفع','À la caisse تعني عند صندوق المحاسبة.'],
['« Acheter » تعني…',['يشتري','يبيع','يستعير'],'يشتري','Acheter هو فعل الشراء.'],
['« Faire les courses » تعني…',['التسوق للاحتياجات','ممارسة الرياضة','الذهاب للعمل'],'التسوق للاحتياجات','التعبير يشير إلى شراء حاجات المنزل والطعام.']
]),
L(54, 'Décrire un logement — وصف السكن', [
['une maison','منزل'],['un appartement','شقة'],['la cuisine','المطبخ'],['le salon','غرفة الجلوس'],['la chambre','غرفة النوم'],['la salle de bains','الحمّام'],['un balcon','شرفة'],['un jardin','حديقة']
], [
['Mon appartement a deux chambres.','شقتي فيها غرفتا نوم.'],['Nous mangeons dans la cuisine.','نأكل في المطبخ.'],['Le salon est lumineux.','غرفة الجلوس مضيئة.'],['La salle de séjour donne sur un balcon.','يلعب الأطفال في الحديقة.']
], [
['أي غرفة في المنزل مخصصة للنوم؟',['غرفة النوم','المطبخ','الشرفة'],'غرفة النوم','Chambre تعني غرفة، وتستخدم هنا لغرفة النوم.'],
['أين يأكلون؟',['في المطبخ','في الحديقة','في الحمام'],'في المطبخ','Dans la cuisine تعني في المطبخ.'],
['« Un appartement » هو…',['شقة','منزل ريفي','حديقة'],'شقة','Appartement تعني شقة سكنية.'],
['« Lumineux » تعني…',['مضيء','ضيق','قديم'],'مضيء','Lumineux تصف مكاناً تصله الإضاءة.']
]),
L(55, 'Les meubles et les objets — الأثاث والأغراض', [
['une chaise','كرسي'],['une table','طاولة'],['un canapé','أريكة'],['un lit','سرير'],['une armoire','خزانة'],['une lampe','مصباح'],['un réfrigérateur','ثلاجة'],['une clé','مفتاح']
], [
['La lampe est sur la table.','المصباح فوق الطاولة.'],['Le canapé est devant la fenêtre.','الأريكة أمام النافذة.'],['Je cherche la clé de la maison.','أبحث عن مفتاح المنزل.'],['Le réfrigérateur est dans la cuisine.','الثلاجة في المطبخ.']
], [
['« Un lit » تعني…',['سرير','كرسي','مصباح'],'سرير','Lit هو السرير.'],
['أين المصباح؟',['فوق الطاولة','تحت السرير','خلف الباب'],'فوق الطاولة','Sur تعني فوق أو على سطح الشيء.'],
['« Une armoire » هي…',['خزانة','نافذة','ثلاجة'],'خزانة','Armoire تعني خزانة لحفظ الملابس أو الأشياء.'],
['« La clé » تعني…',['المفتاح','النافذة','الأريكة'],'المفتاح','Clé هي الأداة التي تفتح القفل.']
]),
L(56, 'Les transports — وسائل النقل', [
['le bus','الحافلة'],['le train','القطار'],['le métro','المترو'],['un taxi','سيارة أجرة'],['un billet','تذكرة'],['un aller simple','ذهاب فقط'],['un aller-retour','ذهاب وإياب'],['un arrêt','موقف']
], [
['Le tramway me dépose devant le bureau.','تقلني عربة الترام إلى أمام المكتب.'],['Le train arrive à huit heures.','يصل القطار في الساعة الثامنة.'],['Je voudrais un billet aller-retour.','أريد تذكرة ذهاب وإياب.'],['L’arrêt de bus est devant la banque.','موقف الحافلة أمام البنك.']
], [
['ما الوثيقة التي يحتاج إليها المسافر للصعود إلى القطار؟',['تذكرة','حقيبة','مقعد'],'تذكرة','Billet تعني تذكرة سفر أو دخول.'],
['ما معنى «aller-retour»؟',['ذهاب وإياب','ذهاب فقط','رحلة مجانية'],'ذهاب وإياب','Aller-retour تذكرة للذهاب والعودة.'],
['بماذا يذهب إلى العمل؟',['بالحافلة','بالقطار','بسيارة أجرة'],'بالحافلة','Je prends le bus تعني أستقل الحافلة.'],
['« Un arrêt » هو…',['موقف','محطة طعام','مطار'],'موقف','Arrêt هو مكان توقف وسيلة النقل.']
]),
L(57, 'Acheter un billet — شراء تذكرة', [
['un guichet','شباك التذاكر'],['un départ','مغادرة'],['une arrivée','وصول'],['à quelle heure ?','في أي ساعة؟'],['complet','ممتلئ / مكتمل'],['disponible','متاح'],['coûter','يكلّف'],['un siège','مقعد']
], [
['À quelle heure est le prochain train ?','في أي ساعة ينطلق القطار القادم؟'],['Le départ est prévu à neuf heures.','المغادرة مقررة في التاسعة.'],['Combien coûte un billet pour Lyon ?','كم سعر تذكرة إلى ليون؟'],['Il reste deux sièges disponibles.','ما زال هناك مقعدان متاحان.']
], [
['« Un départ » تعني…',['مغادرة','وصول','توقف'],'مغادرة','Départ هو وقت أو حدث الانطلاق.'],
['أي سؤال يُستخدم لمعرفة ثمن التذكرة؟',['Combien coûte… ?','Où habitez-vous ?','Quel jour sommes-nous ?'],'Combien coûte… ?','Combien coûte تسأل عن تكلفة شيء.'],
['« Disponible » تعني…',['متاح','ممتلئ','متأخر'],'متاح','Disponible تعني أن الشيء متوفر.'],
['« Une arrivée » تعني…',['وصول','مغادرة','حجز'],'وصول','Arrivée هي الوصول إلى الوجهة.']
]),
L(58, 'Les vêtements — الملابس', [
['un pantalon','بنطال'],['une chemise','قميص'],['une robe','فستان'],['une jupe','تنورة'],['des chaussures','أحذية'],['un manteau','معطف'],['la taille','المقاس'],['essayer','يجرّب / يقيس']
], [
['Je cherche une chemise blanche.','أبحث عن قميص أبيض.'],['Cette veste en lin convient à la saison.','هذا الفستان جميل جداً.'],['Puis-je essayer ce pantalon ?','هل يمكنني قياس هذا البنطال؟'],['Vous avez cette veste en quelle taille ?','بأي مقاس لديكم هذه السترة؟']
], [
['أي قطعة ملابس نسائية تشير إليها كلمة «robe»؟',['فستان','قميص','معطف'],'فستان','Robe هي الفستان.'],
['كيف تطلب تجربة البنطال؟',['Puis-je essayer ce pantalon ?','Puis-je payer demain ?','Où est le bus ?'],'Puis-je essayer ce pantalon ?','Essayer تعني تجربة أو قياس الملابس.'],
['« La taille » تعني في متجر الملابس…',['المقاس','اللون','السعر'],'المقاس','Taille تشير إلى مقاس الملابس.'],
['« Des chaussures » تعني…',['أحذية','قبعات','جوارب'],'أحذية','Chaussures هي الأحذية.']
]),
L(59, 'Décrire le climat quotidien — وصف الطقس اليومي', [
['le temps','الطقس'],['il fait chaud','الجو حار'],['il fait froid','الجو بارد'],['il pleut','إنها تمطر'],['il neige','تتساقط الثلوج'],['le printemps','الربيع'],['l’été','الصيف'],['l’hiver','الشتاء']
], [
['La température dépasse trente degrés cet après-midi.','تتجاوز الحرارة ثلاثين درجة بعد الظهر.'],['Le vent souffle fort en montagne.','تهب الرياح بقوة في الجبال.'],['Il pleut depuis ce matin.','إنها تمطر منذ هذا الصباح.'],['Le printemps est ma saison préférée.','الربيع فصلي المفضل.']
], [
['« Il fait froid » تعني…',['الجو بارد','الجو حار','الجو مشمس'],'الجو بارد','Froid تعني بارد.'],
['في أي فصل تتساقط الثلوج في المثال؟',['الشتاء','الصيف','الربيع'],'الشتاء','Hiver تعني الشتاء.'],
['ما حالة الطقس التي تصفها الجملة «il pleut»؟',['إنها تمطر','إنها تثلج','إنها تشرق'],'إنها تمطر','Pleuvoir هو فعل هطول المطر.'],
['« Le printemps » هو…',['الربيع','الخريف','الصيف'],'الربيع','Printemps هو فصل الربيع.']
]),
L(60, 'Les verbes pronominaux et la routine — الأفعال الانعكاسية والروتين', [
['se réveiller','يستيقظ'],['se lever','ينهض'],['se laver','يغتسل'],['s’habiller','يرتدي ملابسه'],['se coucher','يذهب إلى الفراش'],['se dépêcher','يسرع'],['se promener','يتمشى'],['se préparer','يستعد']
], [
['Elle se réveille avant le lever du soleil.','تستيقظ قبل شروق الشمس.'],['Elle se lave avant le petit-déjeuner.','تغتسل قبل الإفطار.'],['Nous nous promenons après le dîner.','نتمشى بعد العشاء.'],['Ils se couchent tôt pendant la semaine.','يذهبون إلى الفراش مبكراً خلال الأسبوع.']
], [
['أي فعل يصف الانتقال من النوم إلى اليقظة؟',['يستيقظ','ينام','يأكل'],'يستيقظ','Se réveiller هو الاستيقاظ من النوم.'],
['ما الضمير مع «nous» في «se promener»؟',['nous','vous','se'],'nous','مع nous يصبح الضمير الانعكاسي nous: nous nous promenons.'],
['أي تعبير يصف الذهاب إلى الفراش ليلاً؟',['يذهب إلى الفراش','ينهض','يتمشى'],'يذهب إلى الفراش','Se coucher تعني الذهاب للنوم أو الاستلقاء للنوم.'],
['متى يتمشون؟',['بعد العشاء','قبل الفجر','أثناء العمل'],'بعد العشاء','Après le dîner تعني بعد العشاء.']
])
);


/* Foundation batch 061–070: practical requests, plans, past events and daily services. */
window.LESSONS_A1.push(
L(61, 'Les demandes polies — الطلبات المهذبة', [
['s’il vous plaît','من فضلك'],['excusez-moi','عذراً'],['pourriez-vous… ?','هل يمكنكم…؟'],['aider','يساعد'],['répéter','يعيد'],['expliquer','يشرح'],['un renseignement','معلومة'],['bien sûr','بالتأكيد']
], [
['Excusez-moi, pourriez-vous m’aider ?','عذراً، هل يمكنكم مساعدتي؟'],['Pourriez-vous répéter, s’il vous plaît ?','هل يمكنكم الإعادة من فضلكم؟'],['Je voudrais un renseignement.','أود الحصول على معلومة.'],['Bien sûr, je peux vous expliquer.','بالتأكيد، يمكنني أن أشرح لكم.']
], [
['« Excusez-moi » تُستخدم من أجل…',['لفت الانتباه بأدب','إنهاء الطعام','تحديد السعر'],'لفت الانتباه بأدب','Excusez-moi صيغة مهذبة لبدء السؤال أو الاعتذار.'],
['كيف تطلب إعادة الكلام بأدب؟',['Pourriez-vous répéter ?','Où est la sortie ?','Je prends le bus.'],'Pourriez-vous répéter ?','Pourriez-vous صيغة مهذبة لطلب شيء.'],
['« Un renseignement » تعني…',['معلومة','موعد','هدية'],'معلومة','Renseignement تعني معلومة أو استفساراً.'],
['« Bien sûr » تعني…',['بالتأكيد','ربما','مطلقاً'],'بالتأكيد','Bien sûr تعبر عن الموافقة أو التأكيد.']
]),
L(62, 'Téléphoner et communiquer — الاتصال والتواصل', [
['téléphoner','يتصل هاتفياً'],['un téléphone','هاتف'],['un numéro','رقم'],['appeler','يتصل / ينادي'],['un message','رسالة'],['laisser un message','يترك رسالة'],['rappeler','يعاود الاتصال'],['être disponible','يكون متاحاً']
], [
['Je vous appelle demain matin.','سأتصل بكم صباح الغد.'],['Quel est votre numéro de téléphone ?','ما رقم هاتفكم؟'],['Elle laisse un message après le signal.','تترك رسالة بعد الإشارة.'],['Je ne suis pas disponible maintenant.','لست متاحاً الآن.']
], [
['« Rappeler » تعني…',['يعاود الاتصال','يرسل طرداً','يشتري هاتفاً'],'يعاود الاتصال','Rappeler تعني الاتصال بشخص مرة أخرى.'],
['كيف تسأل عن رقم الهاتف؟',['Quel est votre numéro ?','Quelle est votre adresse ?','À quelle heure partez-vous ?'],'Quel est votre numéro ?','Numéro تعني رقم، والسؤال يطلب رقم الشخص.'],
['« Laisser un message » تعني…',['يترك رسالة','يحذف رقماً','يجيب فوراً'],'يترك رسالة','Laisser تعني يترك، وmessage تعني رسالة.'],
['« Je ne suis pas disponible » تعني…',['لست متاحاً','أنا في المنزل','سأتصل الآن'],'لست متاحاً','Ne…pas تنفي être disponible.']
]),
L(63, 'Le futur proche — المستقبل القريب', [
['aller','يذهب'],['je vais','سوف / أنا ذاهب'],['tu vas','سوف / أنت ذاهب'],['il va','سوف / هو ذاهب'],['nous allons','سوف / نحن ذاهبون'],['visiter','يزور'],['bientôt','قريباً'],['la semaine prochaine','الأسبوع القادم']
], [
['Je vais visiter Paris demain.','سأزور باريس غداً.'],['Nous allons apprendre le français.','سنتعلم الفرنسية.'],['Elle va téléphoner à sa sœur.','ستتصل بأختها.'],['Ils vont partir la semaine prochaine.','سيغادرون الأسبوع القادم.']
], [
['كيف نكوّن المستقبل القريب؟',['aller في المضارع + مصدر الفعل','être + اسم','avoir + صفة'],'aller في المضارع + مصدر الفعل','يتكوّن futur proche من aller المصرف ثم مصدر الفعل.'],
['« Nous allons apprendre » تعني…',['سنتعلم','تعلمنا','نحن نتعلم الآن فقط'],'سنتعلم','Allons + apprendre يدل على المستقبل القريب.'],
['ما مصدر الفعل بعد «va»؟',['visiter','visite','visités'],'visiter','بعد va نستخدم مصدر الفعل دون تصريف.'],
['« La semaine prochaine » تعني…',['الأسبوع القادم','الأسبوع الماضي','كل أسبوع'],'الأسبوع القادم','Prochaine تعني القادمة.']
]),
L(64, 'Le passé composé avec avoir — الماضي المركب مع avoir', [
['hier','أمس'],['la semaine dernière','الأسبوع الماضي'],['j’ai mangé','أكلت'],['j’ai regardé','شاهدت'],['j’ai acheté','اشتريت'],['j’ai travaillé','عملت'],['un film','فيلم'],['un repas','وجبة']
], [
['Hier, j’ai regardé un film.','شاهدت فيلماً أمس.'],['Nous avons mangé au restaurant.','أكلنا في المطعم.'],['Elle a acheté du pain.','اشترت خبزاً.'],['Ils ont travaillé lundi.','عملوا يوم الاثنين.']
], [
['ما المساعد المستخدم في هذه الأمثلة؟',['avoir','être','aller'],'avoir','الأفعال هنا تستخدم avoir في الماضي المركب.'],
['« J’ai regardé » تعني…',['شاهدت','سأشاهد','أشاهد'],'شاهدت','J’ai + participe passé يعبّر عن حدث ماضٍ مكتمل.'],
['ما صيغة participe passé من regarder؟',['regardé','regarder','regardez'],'regardé','أفعال -ER تأخذ غالباً النهاية é في اسم المفعول.'],
['« Hier » تعني…',['أمس','غداً','اليوم'],'أمس','Hier تشير إلى اليوم السابق.']
]),
L(65, 'Raconter une journée passée — الحديث عن يوم مضى', [
['d’abord','أولاً'],['ensuite','بعد ذلك'],['puis','ثم'],['enfin','أخيراً'],['se lever','ينهض'],['prendre le petit-déjeuner','يتناول الإفطار'],['rentrer','يعود إلى المنزل'],['se reposer','يستريح']
], [
['D’abord, j’ai pris le petit-déjeuner.','أولاً، تناولت الإفطار.'],['Ensuite, nous avons visité le musée.','بعد ذلك، زرنا المتحف.'],['Puis, elle a retrouvé ses amis au centre-ville.','ثم عادت إلى المنزل.'],['Enfin, ils se sont reposés.','أخيراً، استراحوا.']
], [
['« Ensuite » تُستخدم من أجل…',['ترتيب الحدث التالي','التعبير عن السبب','السؤال عن السعر'],'ترتيب الحدث التالي','Ensuite أداة ربط لترتيب الأحداث.'],
['« Enfin » تعني…',['أخيراً','أولاً','غداً'],'أخيراً','Enfin تشير إلى الخطوة الأخيرة.'],
['ماذا تفعل الشخصية بعد مغادرة المكان والعودة إلى منزلها؟',['العودة إلى المنزل','مغادرة المدينة','تنظيف المنزل'],'العودة إلى المنزل','Rentrer تعني الرجوع أو العودة.'],
['أي تعبير يبدأ تسلسل الأحداث؟',['D’abord','Enfin','Jamais'],'D’abord','D’abord تعني أولاً وتبدأ السرد.']
]),
L(66, 'À la pharmacie — في الصيدلية', [
['une pharmacie','صيدلية'],['un médicament','دواء'],['une ordonnance','وصفة طبية'],['un comprimé','قرص دواء'],['la fièvre','الحمّى'],['un mal de tête','صداع'],['une douleur','ألم'],['un pansement','ضمادة']
], [
['Où se trouve la pharmacie ?','أين تقع الصيدلية؟'],['J’ai mal à la tête.','أعاني من صداع.'],['Voici mon ordonnance.','هذه وصفتي الطبية.'],['Je voudrais un médicament, s’il vous plaît.','أريد دواءً من فضلك.']
], [
['« Une ordonnance » تعني…',['وصفة طبية','ضمادة','فاتورة'],'وصفة طبية','Ordonnance هي الوصفة التي يكتبها الطبيب.'],
['أي عبارة تصف ألماً في منطقة الرأس؟',['أعاني من صداع','أعاني من ألم في القدم','أشعر بالجوع'],'أعاني من صداع','L’expression avoir mal à تعني الشعور بالألم في موضع ما.'],
['« Un comprimé » هو…',['قرص دواء','شراب','ضمادة'],'قرص دواء','Comprimé هو شكل من أشكال الدواء الصلب.'],
['أين تشتري الدواء؟',['في الصيدلية','في محطة القطار','في المكتبة'],'في الصيدلية','Pharmacie تعني صيدلية.']
]),
L(67, 'À la poste — في مكتب البريد', [
['la poste','مكتب البريد'],['une lettre','رسالة'],['un colis','طرد'],['un timbre','طابع بريدي'],['une adresse','عنوان'],['envoyer','يرسل'],['un formulaire','استمارة'],['signer','يوقّع']
], [
['Je voudrais envoyer cette lettre.','أود إرسال هذه الرسالة.'],['Le colis arrive demain.','يصل الطرد غداً.'],['Écrivez votre adresse ici.','اكتبوا عنوانكم هنا.'],['Il faut signer le formulaire.','يجب توقيع الاستمارة.']
], [
['« Un colis » تعني…',['طرد','طابع','عنوان'],'طرد','Colis تعني طرداً بريدياً.'],
['ما معنى « envoyer »؟',['يرسل','يستلم','يوقّع'],'يرسل','Envoyer هو فعل الإرسال.'],
['« Un timbre » هو…',['طابع بريدي','استمارة','رسالة إلكترونية'],'طابع بريدي','Timbre هنا يعني الطابع المستخدم لإرسال الرسائل.'],
['ماذا يجب أن يفعل بالاستمارة؟',['يوقّعها','يمزقها','يرسلها فارغة'],'يوقّعها','Signer تعني يوقّع.']
]),
L(68, 'Inviter et célébrer — الدعوات والاحتفالات', [
['inviter','يدعو'],['une invitation','دعوة'],['un anniversaire','عيد ميلاد'],['une fête','حفلة'],['un cadeau','هدية'],['venir','يأتي'],['avec plaisir','بكل سرور'],['désolé / désolée','آسف / آسفة']
], [
['Je t’invite à mon anniversaire.','أدعوك إلى عيد ميلادي.'],['Tu peux venir samedi ?','هل يمكنك المجيء يوم السبت؟'],['Avec plaisir, merci pour l’invitation !','بكل سرور، شكراً على الدعوة!'],['Désolé, je ne peux pas venir.','آسف، لا أستطيع المجيء.']
], [
['« Une invitation » تعني…',['دعوة','هدية','حفلة'],'دعوة','Invitation هي الدعوة إلى مناسبة.'],
['كيف تقبل الدعوة؟',['Avec plaisir !','Je ne sais pas.','À quelle heure ferme-t-il ?'],'Avec plaisir !','Avec plaisir تعبير طبيعي لقبول الدعوة.'],
['« Un cadeau » تعني…',['هدية','تذكرة','رسالة'],'هدية','Cadeau هو الشيء الذي نقدمه لشخص.'],
['« Je ne peux pas venir » تعني…',['لا أستطيع المجيء','سآتي بالتأكيد','أنا في الطريق'],'لا أستطيع المجيء','Pouvoir في صيغة peux مع ne…pas يدل على عدم الاستطاعة.']
]),
L(69, 'Comparer des choses — المقارنة بين الأشياء', [
['plus… que','أكثر… من'],['moins… que','أقل… من'],['aussi… que','بقدر… مثل'],['cher / chère','غالٍ / غالية'],['bon / bonne','جيد / جيدة'],['rapide','سريع'],['lent / lente','بطيء / بطيئة'],['confortable','مريح']
], [
['Ce sac est moins cher que l’autre.','هذه الحقيبة أقل سعراً من الأخرى.'],['Le train est plus rapide que le bus.','القطار أسرع من الحافلة.'],['Ma chambre est aussi grande que la tienne.','غرفتي كبيرة بقدر غرفتك.'],['Cette chaise est plus confortable.','هذا الكرسي أكثر راحة.']
], [
['« Plus… que » تُستخدم للتعبير عن…',['زيادة الصفة في المقارنة','النفي','الماضي'],'زيادة الصفة في المقارنة','Plus…que تعني أكثر من عند مقارنة صفتين.'],
['« Moins cher » تعني…',['أقل سعراً','أكثر سرعة','أكبر حجماً'],'أقل سعراً','Moins تخفّض درجة الصفة في المقارنة.'],
['كيف نقول «بقدر… مثل»؟',['aussi… que','plus… que','ne…pas'],'aussi… que','Aussi…que تدل على المساواة في الصفة.'],
['« Le train est plus rapide que le bus » تعني…',['القطار أسرع من الحافلة','الحافلة أسرع من القطار','القطار أبطأ من الحافلة'],'القطار أسرع من الحافلة','Plus rapide que تعني أسرع من.']
]),
L(70, 'Les consignes et l’impératif — التعليمات وصيغة الأمر', [
['écouter','يستمع'],['regarder','ينظر'],['ouvrir','يفتح'],['fermer','يغلق'],['attendre','ينتظر'],['tourner','ينعطف'],['prendre','يأخذ / يسلك'],['continuer','يواصل']
], [
['Écoutez le professeur, s’il vous plaît.','استمعوا إلى المعلم من فضلكم.'],['Ouvrez le livre à la page dix.','افتحوا الكتاب على الصفحة العاشرة.'],['Tournez à gauche au prochain carrefour.','انعطفوا يساراً عند التقاطع القادم.'],['Continuez tout droit.','واصلوا السير إلى الأمام.']
], [
['« Ouvrez ! » تعني…',['افتحوا!','أغلقوا!','انتظروا!'],'افتحوا!','Ouvrez هي صيغة الأمر من ouvrir مع vous.'],
['في تعليمات الطريق، ما الاتجاه الذي تدل عليه «à gauche»؟',['إلى اليسار','إلى اليمين','إلى الأمام'],'إلى اليسار','Gauche تعني اليسار.'],
['أي صيغة تستخدم لإعطاء تعليمات؟',['l’impératif','le passé composé','le futur proche'],'l’impératif','L’impératif يستخدم للأوامر والتعليمات والطلبات المباشرة.'],
['« Continuez tout droit » تعني…',['واصلوا إلى الأمام','توقفوا هنا','انعطفوا يميناً'],'واصلوا إلى الأمام','Tout droit تعني مباشرة إلى الأمام.']
])
);


/* Foundation batch 071–080: core grammar and everyday travel situations. */
window.LESSONS_A1.push(
L(71, 'À l’hôtel — في الفندق', [
['une réservation','حجز'],['une chambre simple','غرفة لشخص واحد'],['une chambre double','غرفة مزدوجة'],['la réception','الاستقبال'],['une nuit','ليلة'],['le petit-déjeuner','الإفطار'],['la clé','المفتاح'],['libre / disponible','شاغر / متاح']
], [
['J’ai une réservation au nom de Martin.','لدي حجز باسم مارتان.'],['Avez-vous une chambre double pour deux nuits ?','هل لديكم غرفة مزدوجة لليلتين؟'],['Le petit-déjeuner est à sept heures.','الإفطار في الساعة السابعة.'],['Voici la clé de votre chambre.','هذا مفتاح غرفتك.']
], [
['« La réception » تعني…',['الاستقبال','المطعم','المطار'],'الاستقبال','Réception هي مكتب استقبال النزلاء في الفندق.'],
['« Pour deux nuits » تعني…',['لمدة ليلتين','لشخصين','في الساعة الثانية'],'لمدة ليلتين','Nuit تعني ليلة، وdeux nuits تعني ليلتين.'],
['كيف تسأل عن غرفة مزدوجة؟',['Avez-vous une chambre double ?','Où est la pharmacie ?','Quel âge avez-vous ?'],'Avez-vous une chambre double ?','هذه صيغة سؤال مهذبة عن توفر غرفة.'],
['« Le petit-déjeuner » هو…',['الإفطار','الغداء','العشاء'],'الإفطار','Petit-déjeuner تعني وجبة الصباح.']
]),
L(72, 'À l’aéroport — في المطار', [
['un aéroport','مطار'],['un avion','طائرة'],['un passeport','جواز سفر'],['une carte d’embarquement','بطاقة صعود الطائرة'],['un bagage','أمتعة'],['une valise','حقيبة سفر'],['un vol','رحلة جوية'],['la porte','البوابة']
], [
['Où est le comptoir d’enregistrement ?','أين مكتب تسجيل الوصول؟'],['Voici mon passeport et ma carte d’embarquement.','هذا جواز سفري وبطاقة صعود الطائرة.'],['Mon vol part à midi.','تقلع رحلتي عند الظهر.'],['Ma valise est très lourde.','حقيبتي ثقيلة جداً.']
], [
['« Un passeport » تعني…',['جواز سفر','تذكرة قطار','حقيبة'],'جواز سفر','Passeport هي وثيقة السفر الرسمية.'],
['« Un vol » تعني في المطار…',['رحلة جوية','مقعد','بوابة'],'رحلة جوية','Vol تعني رحلة بالطائرة في هذا السياق.'],
['« À midi » تعني…',['عند الظهر','منتصف الليل','في الصباح'],'عند الظهر','Midi هو وقت الظهر.'],
['« Une valise » هي…',['حقيبة سفر','بطاقة صعود','طائرة'],'حقيبة سفر','Valise هي الحقيبة التي نضع فيها الملابس أثناء السفر.']
]),
L(73, 'Les adjectifs possessifs — صفات الملكية', [
['mon','لي / خاصتي للمذكر'],['ma','لي / خاصتي للمؤنث'],['mes','لي / خاصتي للجمع'],['ton','لك للمذكر'],['ta','لك للمؤنث'],['tes','لك للجمع'],['son','له / لها للمذكر'],['ses','له / لها للجمع']
], [
['Mon frère habite à Lyon.','أخي يسكن في ليون.'],['Ma sœur parle français.','أختي تتحدث الفرنسية.'],['Mes parents travaillent ici.','والداي يعملان هنا.'],['Elle cherche ses clés.','هي تبحث عن مفاتيحها.']
], [
['ما صفة الملكية المناسبة مع «ma sœur»؟',['ma','mon','mes'],'ma','Sœur مؤنث مفرد، لذلك نستخدم ma.'],
['« Mes parents » تعني…',['والداي','أخي','أختي'],'والداي','Mes تستخدم مع الاسم الجمع.'],
['أي صيغة تناسب «ton père»؟',['ton','ta','tes'],'ton','Père مذكر مفرد، لذلك نستخدم ton.'],
['« Ses clés » تعني…',['مفاتيحه / مفاتيحها','مفتاحي','مفاتيحك'],'مفاتيحه / مفاتيحها','Ses صفة ملكية للجمع مع هو أو هي.']
]),
L(74, 'Les adjectifs démonstratifs — أسماء الإشارة', [
['ce','هذا للمذكر'],['cet','هذا قبل صوت متحرك'],['cette','هذه للمؤنث'],['ces','هؤلاء / هذه للجمع'],['ce livre','هذا الكتاب'],['cette maison','هذا المنزل / هذا البيت'],['cet hôtel','هذا الفندق'],['ces chaussures','هذه الأحذية']
], [
['Ce livre est intéressant.','هذا الكتاب ممتع.'],['Cette maison est ancienne.','هذا المنزل قديم.'],['Cet hôtel est près de la gare.','هذا الفندق قريب من المحطة.'],['Ces chaussures sont confortables.','هذه الأحذية مريحة.']
], [
['ما الأداة المناسبة مع «maison»؟',['cette','ce','cet'],'cette','Maison مؤنث مفرد، لذلك نستخدم cette.'],
['لماذا نقول «cet hôtel»؟',['لأن hôtel يبدأ بصوت متحرك','لأنه جمع','لأنه مؤنث'],'لأن hôtel يبدأ بصوت متحرك','Cet تستخدم قبل الاسم المذكر المفرد الذي يبدأ بصوت متحرك أو h صامتة.'],
['« Ces chaussures » تعني…',['هذه الأحذية','هذا الحذاء','تلك الحقيبة'],'هذه الأحذية','Ces تستخدم مع الأسماء في الجمع.'],
['« Ce livre » تعني…',['هذا الكتاب','هذه المجلة','هذان القلمان'],'هذا الكتاب','Ce تستخدم مع الاسم المذكر المفرد.']
]),
L(75, 'Il y a et c’est — التعبير عن الوجود والتعريف', [
['il y a','يوجد / هناك'],['c’est','إنه / هذه هي'],['ce sont','هؤلاء هم / هذه هي'],['un problème','مشكلة'],['une solution','حل'],['près de','بالقرب من'],['loin de','بعيد عن'],['beaucoup de','الكثير من']
], [
['Il y a un café près de la gare.','يوجد مقهى بالقرب من المحطة.'],['C’est une bonne idée.','إنها فكرة جيدة.'],['Ce sont mes amis.','هؤلاء أصدقائي.'],['Il y a beaucoup de magasins dans cette rue.','يوجد الكثير من المتاجر في هذا الشارع.']
], [
['« Il y a » تُستخدم للتعبير عن…',['وجود شيء','ملكية شخص','حدث في الماضي فقط'],'وجود شيء','Il y a تعني يوجد أو هناك.'],
['ما الصيغة المناسبة قبل «mes amis»؟',['ce sont','c’est','il est'],'ce sont','Ce sont تستخدم مع اسم أو مجموعة في الجمع.'],
['« Près de » تعني…',['بالقرب من','بعيد عن','داخل'],'بالقرب من','Près de تدل على القرب المكاني.'],
['« C’est une bonne idée » تعني…',['إنها فكرة جيدة','هذه مشكلة كبيرة','هؤلاء أصدقائي'],'إنها فكرة جيدة','C’est تستخدم للتعريف أو وصف شيء مفرد.']
]),
L(76, 'Les verbes en -IR au présent — أفعال المجموعة الثانية في المضارع', [
['finir','ينهي'],['choisir','يختار'],['réussir','ينجح'],['grandir','يكبر'],['je finis','أنهي'],['tu choisis','تختار'],['nous réussissons','ننجح'],['ils grandissent','يكبرون']
], [
['Je finis mes devoirs à six heures.','أنهي واجباتي في السادسة.'],['Tu choisis un livre intéressant.','تختار كتاباً ممتعاً.'],['Nous réussissons cet exercice.','ننجح في هذا التمرين.'],['Les enfants grandissent vite.','الأطفال يكبرون بسرعة.']
], [
['مصدر «je finis» هو…',['finir','finis','finissons'],'finir','Finir هو المصدر، وfinis تصريفه مع je.'],
['ما نهاية الفعل مع «nous» في أفعال -IR المنتظمة؟',['-issons','-ez','-ent'],'-issons','في مثل finir نقول nous finissons.'],
['« Choisir » تعني…',['يختار','ينهي','يكبر'],'يختار','Choisir هو فعل الاختيار.'],
['« Les enfants grandissent » تعني…',['الأطفال يكبرون','الأطفال ينامون','الأطفال يكتبون'],'الأطفال يكبرون','Grandissent هي صيغة الجمع من grandir.']
]),
L(77, 'Les verbes aller et venir — الفعلان aller و venir', [
['aller','يذهب'],['venir','يأتي'],['je vais','أذهب'],['tu vas','تذهب'],['il vient','يأتي'],['nous venons','نأتي'],['vous allez','تذهبون'],['ils viennent','يأتون']
], [
['Je vais au marché à pied.','أذهب إلى السوق مشياً.'],['Tu viens avec nous ?','هل تأتي معنا؟'],['Nous venons de Marseille.','نحن قادمون من مرسيليا.'],['Ils vont à l’école en bus.','يذهبون إلى المدرسة بالحافلة.']
], [
['« Je vais » هو تصريف أي فعل؟',['aller','venir','faire'],'aller','Je vais هو المضارع من aller مع je.'],
['« Tu viens avec nous ? » تعني…',['هل تأتي معنا؟','هل تذهب وحدك؟','هل تعمل اليوم؟'],'هل تأتي معنا؟','Viens هو تصريف venir مع tu.'],
['ما معنى «à pied»؟',['مشياً على الأقدام','بالقطار','بالسيارة'],'مشياً على الأقدام','À pied تعني السير دون وسيلة نقل.'],
['« Nous venons » تعني…',['نحن نأتي','نحن نذهب','نحن نغادر'],'نحن نأتي','Venons هو تصريف venir مع nous.']
]),
L(78, 'Les articles partitifs — أدوات التجزئة والكميات', [
['du','بعض / من للمذكر'],['de la','بعض / من للمؤنث'],['de l’','بعض قبل صوت متحرك'],['des','بعض للجمع'],['du pain','بعض الخبز'],['de la soupe','بعض الحساء'],['de l’eau','بعض الماء'],['des légumes','بعض الخضروات']
], [
['Je mange du pain au petit-déjeuner.','آكل بعض الخبز في الإفطار.'],['Elle prépare de la soupe.','تحضّر بعض الحساء.'],['Nous buvons de l’eau.','نشرب الماء.'],['Ils achètent des légumes frais.','يشترون بعض الخضروات الطازجة.']
], [
['ما الأداة المناسبة مع «soupe»؟',['de la','du','des'],'de la','Soupe مؤنث مفرد، لذلك نستخدم de la.'],
['لماذا نقول «de l’eau»؟',['لأن الاسم يبدأ بصوت متحرك','لأنه جمع','لأنه مذكر يبدأ بحرف ساكن'],'لأن الاسم يبدأ بصوت متحرك','De l’ تستخدم قبل اسم يبدأ بصوت متحرك أو h صامتة.'],
['« Du pain » تعني…',['بعض الخبز','قطعة أثاث','كوب ماء'],'بعض الخبز','Du تستخدم مع الاسم المذكر المفرد في هذا السياق.'],
['ما الأداة المناسبة مع «légumes»؟',['des','de la','du'],'des','Des تستخدم مع الأسماء في الجمع.']
]),
L(79, 'Les adverbes de fréquence — ظروف التكرار', [
['toujours','دائماً'],['souvent','غالباً'],['parfois','أحياناً'],['rarement','نادراً'],['jamais','أبداً'],['chaque jour','كل يوم'],['une fois par semaine','مرة في الأسبوع'],['de temps en temps','من وقت لآخر']
], [
['Je prends toujours le petit-déjeuner.','أتناول الإفطار دائماً.'],['Elle va souvent à la bibliothèque.','تذهب غالباً إلى المكتبة.'],['Nous regardons parfois un film.','نشاهد أحياناً فيلماً.'],['Il fait du sport deux fois par semaine.','يمارس الرياضة مرتين في الأسبوع.']
], [
['« Souvent » تعني…',['غالباً','نادراً','أبداً'],'غالباً','Souvent تدل على تكرار متكرر.'],
['« De temps en temps » تعني…',['من وقت لآخر','كل يوم','دائماً'],'من وقت لآخر','هذا التعبير يعني أحياناً وليس باستمرار.'],
['« Toujours » تعني…',['دائماً','أحياناً','نادراً'],'دائماً','Toujours تدل على الاستمرار أو التكرار الدائم.'],
['« Une fois par semaine » تعني…',['مرة في الأسبوع','مرتين في اليوم','كل شهر'],'مرة في الأسبوع','Une fois تعني مرة واحدة وpar semaine تعني في الأسبوع.']
]),
L(80, 'Les prépositions avec les villes et les pays — حروف الجر مع المدن والبلدان', [
['à Paris','في باريس / إلى باريس'],['à Rome','في روما / إلى روما'],['en France','في فرنسا'],['en Italie','في إيطاليا'],['au Canada','في كندا'],['aux États-Unis','في الولايات المتحدة'],['de Paris','من باريس'],['du Canada','من كندا']
], [
['J’habite à Paris.','أسكن في باريس.'],['Elle travaille en Italie.','تعمل في إيطاليا.'],['Nous allons au Canada en été.','نذهب إلى كندا في الصيف.'],['Ils viennent des États-Unis.','هم قادمون من الولايات المتحدة.']
], [
['أي حرف جر نستخدم مع مدينة مثل Paris؟',['à','en','au'],'à','مع أسماء المدن نستخدم غالباً à للدلالة على الوجود أو الاتجاه.'],
['« en France » تعني…',['في فرنسا','إلى كندا','من باريس'],'في فرنسا','En تستخدم مع كثير من أسماء البلدان المؤنثة.'],
['ما الصيغة الصحيحة مع Canada؟',['au Canada','à Canada','en Canada'],'au Canada','Canada اسم بلد مذكر، فنستخدم au.'],
['« de Paris » تعني…',['من باريس','في باريس','إلى باريس'],'من باريس','De تدل هنا على المصدر أو نقطة الانطلاق.']
])
);


/* Foundation batch 081–090: communication, obligations, everyday services and descriptions. */
window.LESSONS_A1.push(
L(81, 'Les pronoms toniques — الضمائر المنفصلة', [
['moi','أنا'],['toi','أنت'],['lui','هو'],['elle','هي'],['nous','نحن'],['vous','أنتم / حضرتك'],['eux','هم'],['elles','هن']
], [
['Moi, j’habite à Paris.','أما أنا فأسكن في باريس.'],['Tu viens avec moi ?','هل تأتي معي؟'],['Ce cadeau est pour elle.','هذه الهدية لها.'],['Eux, ils préfèrent le train.','أما هم فيفضلون القطار.']
], [
['« Moi » تعني…',['أنا','أنت','هو'],'أنا','Moi ضمير منفصل يُستخدم للتأكيد أو بعد بعض حروف الجر.'],
['ما الضمير المنفصل الذي يعني «هي»؟',['elle','lui','eux'],'elle','Elle تعني هي، وتستخدم أيضاً كضمير منفصل.'],
['« Avec toi » تعني…',['معك','معي','معه'],'معك','Toi هو الضمير المنفصل للمخاطب المفرد.'],
['« Eux » تشير إلى…',['مجموعة مذكر أو مختلطة','امرأة واحدة','المتكلم وحده'],'مجموعة مذكر أو مختلطة','Eux هو الضمير المنفصل لجمع المذكر أو المجموعة المختلطة.']
]),
L(82, 'Les mots interrogatifs — كلمات الاستفهام', [
['qui ?','من؟'],['que / qu’est-ce que ?','ماذا؟'],['où ?','أين؟'],['quand ?','متى؟'],['pourquoi ?','لماذا؟'],['comment ?','كيف؟'],['combien ?','كم؟'],['quel / quelle ?','أيّ؟ / ما؟']
], [
['Qui est votre professeur ?','من معلمكم؟'],['À quelle station devons-nous descendre ?','في أي محطة ينبغي أن ننزل؟'],['Pour quelle raison as-tu choisi d’étudier le français ?','ما الذي دفعك إلى اختيار دراسة الفرنسية؟'],['Combien coûte ce billet ?','كم ثمن هذه التذكرة؟']
], [
['أي كلمة نسأل بها عن المكان؟',['où','qui','quand'],'où','Où تسأل عن المكان.'],
['أي أداة استفهام تبدأ بها سؤالاً عن السبب؟',['لماذا؟','متى؟','كم؟'],'لماذا؟','Pourquoi تسأل عن السبب.'],
['كيف نسأل عن السعر؟',['Combien coûte… ?','Qui est-ce ?','Où vas-tu ?'],'Combien coûte… ?','Combien تسأل عن الكمية أو السعر.'],
['أي أداة تُستخدم للسؤال عن موعد أو زمن؟',['الوقت','الشخص','الطريقة'],'الوقت','Quand تعني متى وتسأل عن الزمن.']
]),
L(83, 'Les expressions du temps — تعبيرات الزمن', [
['avant','قبل'],['après','بعد'],['pendant','أثناء / لمدة'],['depuis','منذ'],['bientôt','قريباً'],['tôt','مبكراً'],['tard','متأخراً'],['à l’heure','في الموعد']
], [
['Je prends un café avant le travail.','أشرب قهوة قبل العمل.'],['Après le cours, je rentre chez moi.','بعد الدرس أعود إلى المنزل.'],['Il habite ici depuis deux ans.','يسكن هنا منذ سنتين.'],['Nous étudions pendant une heure.','ندرس لمدة ساعة.']
], [
['« Avant » تعني…',['قبل','بعد','أثناء'],'قبل','Avant تحدد وقتاً يسبق حدثاً آخر.'],
['« Depuis deux ans » تعني…',['منذ سنتين','لمدة ساعتين فقط','بعد سنتين'],'منذ سنتين','Depuis تربط بداية حالة مستمرة بالوقت الحالي.'],
['« Pendant une heure » تعني…',['لمدة ساعة','قبل ساعة','بعد ساعة'],'لمدة ساعة','Pendant تحدد مدة زمنية.'],
['« À l’heure » تعني…',['في الموعد','متأخراً','مبكراً جداً'],'في الموعد','À l’heure تعني في الوقت المحدد.']
]),
L(84, 'Pouvoir, vouloir et devoir — أفعال الاستطاعة والرغبة والوجوب', [
['pouvoir','يستطيع'],['vouloir','يريد'],['devoir','يجب عليه'],['je peux','أستطيع'],['je veux','أريد'],['je dois','يجب عليّ'],['il faut','من الضروري'],['un rendez-vous','موعد']
], [
['Je peux venir demain.','أستطيع المجيء غداً.'],['Nous voulons apprendre le français.','نريد تعلم الفرنسية.'],['Tu dois arriver à l’heure.','يجب أن تصل في الموعد.'],['Il faut réserver une table.','من الضروري حجز طاولة.']
], [
['« Je peux » تعني…',['أستطيع','أريد','يجب عليّ'],'أستطيع','Peux هو تصريف pouvoir مع je.'],
['أي فعل يعبّر عن الرغبة؟',['vouloir','devoir','pouvoir'],'vouloir','Vouloir يعني يريد أو يرغب.'],
['« Tu dois arriver » تعني…',['يجب أن تصل','يمكنك المغادرة','تريد أن تنام'],'يجب أن تصل','Devoir يعبر عن الواجب أو الضرورة.'],
['بعد «il faut» نستخدم عادة…',['مصدر الفعل','صفة مؤنثة فقط','ضمير ملكية'],'مصدر الفعل','Il faut + infinitif تعبر عن ضرورة عامة.']
]),
L(85, 'Le sport et les activités — الرياضة والأنشطة', [
['faire du sport','يمارس الرياضة'],['jouer au football','يلعب كرة القدم'],['nager','يسبح'],['courir','يجري'],['danser','يرقص'],['faire du vélo','يركب الدراجة'],['une équipe','فريق'],['un match','مباراة']
], [
['Je fais du sport trois fois par semaine.','أمارس الرياضة ثلاث مرات في الأسبوع.'],['Elle joue au football avec son équipe.','تلعب كرة القدم مع فريقها.'],['Nous aimons nager en été.','نحب السباحة في الصيف.'],['Ils regardent un match samedi.','يشاهدون مباراة يوم السبت.']
], [
['أي نشاط رياضي يُمارس داخل الماء؟',['يسبح','يجري','يرقص'],'يسبح','Nager هو فعل السباحة.'],
['كيف نقول «يلعب كرة القدم»؟',['jouer au football','faire du vélo','courir vite'],'jouer au football','مع كرة القدم نستخدم jouer au football.'],
['« Une équipe » تعني…',['فريق','مباراة','دراجة'],'فريق','Équipe تعني فريقاً رياضياً أو مجموعة عمل.'],
['« Faire du vélo » تعني…',['يركب الدراجة','يلعب كرة القدم','يسبح'],'يركب الدراجة','Vélo تعني دراجة، والتعبير يعني ركوبها.']
]),
L(86, 'Les tâches ménagères — الأعمال المنزلية', [
['faire le ménage','ينظف المنزل'],['faire la vaisselle','يغسل الأطباق'],['faire la lessive','يغسل الملابس'],['ranger','يرتب'],['nettoyer','ينظف'],['cuisiner','يطبخ'],['sortir les poubelles','يخرج القمامة'],['repasser','يكوي']
], [
['Je fais la vaisselle après le dîner.','أغسل الأطباق بعد العشاء.'],['Elle fait la lessive le samedi.','تغسل الملابس يوم السبت.'],['Nous rangeons le salon ensemble.','نرتب غرفة الجلوس معاً.'],['Il sort les poubelles le soir.','يخرج القمامة مساءً.']
], [
['« Faire la vaisselle » تعني…',['غسل الأطباق','كي الملابس','طبخ الطعام'],'غسل الأطباق','Vaisselle تعني الأواني والأطباق.'],
['« Repasser » تعني…',['يكوي','يرتب','يكنس'],'يكوي','Repasser تعني كي الملابس بالمكواة.'],
['متى تغسل الملابس في المثال؟',['يوم السبت','كل صباح','يوم الاثنين'],'يوم السبت','Le samedi تعني يوم السبت.'],
['« Sortir les poubelles » تعني…',['إخراج القمامة','تنظيف النافذة','ترتيب السرير'],'إخراج القمامة','Poubelles تعني حاويات أو أكياس القمامة.']
]),
L(87, 'À la banque et au distributeur — في البنك والصراف الآلي', [
['une banque','بنك'],['un compte','حساب'],['une carte bancaire','بطاقة مصرفية'],['un distributeur','صراف آلي'],['retirer de l’argent','يسحب نقوداً'],['déposer','يودع'],['un code secret','رقم سري'],['un billet de banque','ورقة نقدية']
], [
['Je voudrais ouvrir un compte bancaire.','أود فتح حساب مصرفي.'],['Je retire de l’argent au distributeur.','أسحب نقوداً من الصراف الآلي.'],['Ma carte bancaire ne fonctionne pas.','بطاقتي المصرفية لا تعمل.'],['N’oubliez pas votre code secret.','لا تنسوا رقمكم السري.']
], [
['« Un compte bancaire » تعني…',['حساب مصرفي','بطاقة هوية','تذكرة سفر'],'حساب مصرفي','Compte bancaire هو حساب لدى البنك.'],
['« Retirer de l’argent » تعني…',['يسحب نقوداً','يودع رسالة','يفتح حقيبة'],'يسحب نقوداً','Retirer تعني سحب المال من الحساب.'],
['أين يسحب المال في المثال؟',['من الصراف الآلي','من مكتب البريد','من الفندق'],'من الصراف الآلي','Distributeur تعني الصراف الآلي في هذا السياق.'],
['« Un code secret » هو…',['رقم سري','رقم هاتف عام','عنوان المنزل'],'رقم سري','Code secret هو الرقم الشخصي الذي يحمي البطاقة.']
]),
L(88, 'Louer un logement — استئجار سكن', [
['louer','يستأجر'],['un logement','مسكن'],['un loyer','إيجار'],['les charges','رسوم الخدمات'],['un propriétaire','مالك العقار'],['un locataire','مستأجر'],['une visite','زيارة / معاينة'],['un contrat','عقد']
], [
['Je cherche un appartement à louer.','أبحث عن شقة للإيجار.'],['Le loyer est de huit cents euros par mois.','الإيجار ثمانمئة يورو شهرياً.'],['Quand pouvons-nous visiter le logement ?','متى يمكننا معاينة المسكن؟'],['Le propriétaire prépare le contrat.','يجهز مالك العقار العقد.']
], [
['« Un loyer » تعني…',['إيجار','ملكية','مفتاح'],'إيجار','Loyer هو المبلغ المدفوع مقابل استئجار السكن.'],
['« Un locataire » هو…',['مستأجر','مالك العقار','جار'],'مستأجر','Locataire هو الشخص الذي يستأجر المكان.'],
['« À louer » تعني…',['للإيجار','للبيع','مغلق'],'للإيجار','Louer تعني الاستئجار أو التأجير بحسب السياق.'],
['« Une visite » في هذا السياق تعني…',['معاينة السكن','دفع الإيجار','توقيع العقد'],'معاينة السكن','Visite هي زيارة المكان لمشاهدته قبل الاستئجار.']
]),
L(89, 'L’école et l’emploi du temps — المدرسة والجدول الدراسي', [
['une matière','مادة دراسية'],['les mathématiques','الرياضيات'],['l’histoire','التاريخ'],['les sciences','العلوم'],['un cours','درس'],['un emploi du temps','جدول زمني'],['une pause','استراحة'],['un examen','امتحان']
], [
['Mon cours de français commence à neuf heures.','يبدأ درس الفرنسية في التاسعة.'],['Les mathématiques sont difficiles pour moi.','الرياضيات صعبة بالنسبة لي.'],['Nous avons une pause à midi.','لدينا استراحة عند الظهر.'],['L’examen est vendredi matin.','الامتحان صباح الجمعة.']
], [
['« Une matière » تعني…',['مادة دراسية','استراحة','حقيبة'],'مادة دراسية','Matière تشير إلى مادة يتعلمها الطالب.'],
['« Un emploi du temps » هو…',['جدول زمني','امتحان','كتاب'],'جدول زمني','Emploi du temps هو جدول الدروس أو المواعيد.'],
['متى تبدأ حصة الفرنسية؟',['في التاسعة','عند الظهر','في المساء'],'في التاسعة','À neuf heures تعني في الساعة التاسعة.'],
['« Une pause » تعني…',['استراحة','مادة','نتيجة'],'استراحة','Pause هي فترة توقف قصيرة.']
]),
L(90, 'Décrire une personne — وصف الأشخاص', [
['grand / grande','طويل / طويلة'],['petit / petite','قصير / قصيرة'],['jeune','شاب / شابة'],['âgé / âgée','كبير في السن'],['sympathique','لطيف'],['gentil / gentille','طيب / طيبة'],['sérieux / sérieuse','جاد / جادة'],['drôle','مرح']
], [
['Mon frère est grand et sympathique.','أخي طويل ولطيف.'],['Elle est jeune et très gentille.','هي شابة وطيبة جداً.'],['Notre professeur est sérieux mais drôle.','معلمنا جاد لكنه مرح.'],['Mes grands-parents sont âgés.','أجدادي كبار في السن.']
], [
['« Sympathique » تعني…',['لطيف','غاضب','متعب'],'لطيف','Sympathique تصف شخصاً ودوداً ومحبوباً.'],
['ما مؤنث «gentil»؟',['gentille','gentils','gentil'],'gentille','Gentille هي صيغة المؤنث من gentil.'],
['« Drôle » تعني…',['مرح / مضحك','جاد','قصير'],'مرح / مضحك','Drôle تصف شخصاً أو شيئاً مضحكاً.'],
['« Âgé » تعني…',['كبير في السن','شاب','طويل'],'كبير في السن','Âgé تعني متقدم العمر.']
])
);


/* Foundation batch 091–100: useful services, feelings and integrated A1 communication. */
window.LESSONS_A1.push(
L(91, 'Les verbes faire, prendre et mettre — أفعال faire و prendre و mettre', [
['faire','يفعل / يصنع'],['prendre','يأخذ'],['mettre','يضع / يرتدي'],['je fais','أفعل'],['je prends','آخذ'],['je mets','أضع'],['un choix','اختيار'],['ensemble','معاً']
], [
['Je fais mes devoirs après le cours.','أؤدي واجباتي بعد الدرس.'],['Nous prenons le métro à huit heures.','نستقل المترو في الثامنة.'],['Elle met son manteau avant de sortir.','ترتدي معطفها قبل الخروج.'],['Ils font du sport ensemble.','يمارسون الرياضة معاً.']
], [
['« Prendre le métro » تعني…',['يستقل المترو','يشتري المترو','ينظف المترو'],'يستقل المترو','Prendre le métro تعبير شائع لاستخدام المترو.'],
['ما معنى «mettre»؟',['يضع / يرتدي','يأخذ','يفعل'],'يضع / يرتدي','Mettre تعني وضع شيء أو ارتداءه بحسب السياق.'],
['« Je fais mes devoirs » تعني…',['أؤدي واجباتي','أشتري كتبي','أذهب إلى المدرسة'],'أؤدي واجباتي','Faire mes devoirs تعني القيام بالواجبات الدراسية.'],
['« Ensemble » تعني…',['معاً','وحدي','غداً'],'معاً','Ensemble تعني القيام بشيء مع الآخرين.']
]),
L(92, 'Chez le coiffeur — عند الحلاق', [
['un coiffeur','حلاق'],['une coiffeuse','مصففة شعر'],['les cheveux','الشعر'],['couper','يقص'],['court','قصير'],['long','طويل'],['une coupe','قَصّة شعر'],['un rendez-vous','موعد']
], [
['Je voudrais couper mes cheveux.','أود قص شعري.'],['J’ai rendez-vous chez le coiffeur à dix heures.','لدي موعد عند الحلاق في العاشرة.'],['Je préfère les cheveux courts.','أفضل الشعر القصير.'],['Cette coupe me plaît beaucoup.','تعجبني قصة الشعر هذه كثيراً.']
], [
['« Les cheveux » تعني…',['الشعر','الوجه','اليدين'],'الشعر','Cheveux هي كلمة الشعر في الفرنسية.'],
['كيف تقول «أود قص شعري»؟',['Je voudrais couper mes cheveux.','Je voudrais acheter un billet.','Je voudrais fermer la porte.'],'Je voudrais couper mes cheveux.','Couper تعني يقص، وmes cheveux تعني شعري.'],
['« Court » تعني…',['قصير','طويل','مبلل'],'قصير','Court هو المذكر من صفة قصير.'],
['أين لديه موعد؟',['عند الحلاق','في البنك','في المطار'],'عند الحلاق','Chez le coiffeur تعني عند الحلاق.']
]),
L(93, 'Au magasin : échanger et retourner — الاستبدال والإرجاع في المتجر', [
['échanger','يستبدل'],['retourner','يعيد / يرجع'],['un reçu','إيصال'],['un remboursement','استرداد المال'],['la taille','المقاس'],['la couleur','اللون'],['défectueux / défectueuse','معيب'],['garder','يحتفظ']
], [
['Je voudrais échanger cette chemise.','أود استبدال هذا القميص.'],['Voici le reçu de mon achat.','هذا إيصال مشترياتي.'],['La fermeture est défectueuse.','السحّاب معيب.'],['Est-ce que je peux obtenir un remboursement ?','هل يمكنني استرداد المبلغ؟']
], [
['« Un reçu » تعني…',['إيصال','حقيبة','مقاس'],'إيصال','Reçu هو مستند يثبت عملية الشراء.'],
['« Échanger » تعني…',['يستبدل','يحتفظ','يستريح'],'يستبدل','Échanger تعني استبدال شيء بآخر.'],
['ما معنى «défectueux»؟',['معيب','جديد','مجاني'],'معيب','Défectueux يصف شيئاً لا يعمل كما ينبغي.'],
['« Un remboursement » هو…',['استرداد المال','خصم إضافي','إيصال شراء'],'استرداد المال','Remboursement تعني إعادة المبلغ المدفوع.']
]),
L(94, 'Les émotions et les sentiments — المشاعر والأحاسيس', [
['content / contente','راضٍ / راضية'],['heureux / heureuse','سعيد / سعيدة'],['triste','حزين'],['fatigué / fatiguée','متعب / متعبة'],['inquiet / inquiète','قلق / قلقة'],['surpris / surprise','متفاجئ / متفاجئة'],['avoir peur','يخاف'],['être en colère','غاضب']
], [
['Je suis très heureux aujourd’hui.','أنا سعيد جداً اليوم.'],['Elle est fatiguée après le travail.','هي متعبة بعد العمل.'],['Nous sommes inquiets pour notre ami.','نحن قلقون على صديقنا.'],['Il a peur des chiens.','هو يخاف من الكلاب.']
], [
['« Fatiguée » تعني…',['متعبة','سعيدة','متفاجئة'],'متعبة','Fatiguée هي صيغة المؤنث من fatigué.'],
['كيف نقول «يخاف»؟',['avoir peur','être content','être surpris'],'avoir peur','Avoir peur تعبير يعني الشعور بالخوف.'],
['« En colère » تعني…',['غاضب','هادئ','سعيد'],'غاضب','Être en colère تعني أن الشخص غاضب.'],
['« Inquiet » تعني…',['قلق','مرتاح','مندهش'],'قلق','Inquiet تصف شخصاً يشعر بالقلق.']
]),
L(95, 'Demander de l’aide — طلب المساعدة', [
['au secours !','النجدة!'],['aidez-moi','ساعدوني'],['un problème','مشكلة'],['perdu / perdue','تائه / تائهة'],['une adresse','عنوان'],['un téléphone','هاتف'],['la police','الشرطة'],['un hôpital','مستشفى']
], [
['Excusez-moi, je suis perdu.','عذراً، أنا تائه.'],['Pouvez-vous m’aider à trouver cette adresse ?','هل يمكنكم مساعدتي في العثور على هذا العنوان؟'],['Appelez la police, s’il vous plaît.','اتصلوا بالشرطة من فضلكم.'],['Où se trouve l’hôpital le plus proche ?','أين يقع أقرب مستشفى؟']
], [
['« Aidez-moi » تعني…',['ساعدوني','اتبعوني','انتظروني'],'ساعدوني','Aidez-moi صيغة أمر مهذبة للجمع مع طلب المساعدة.'],
['« Perdu » تعني…',['تائه','سعيد','مشغول'],'تائه','Perdu تصف شخصاً لا يعرف مكانه أو طريقه.'],
['كيف تسأل عن أقرب مستشفى؟',['Où se trouve l’hôpital le plus proche ?','Combien coûte ce livre ?','Quand arrive le train ?'],'Où se trouve l’hôpital le plus proche ?','Le plus proche تعني الأقرب.'],
['« Au secours ! » تستخدم عند…',['طلب النجدة','الترحيب بصديق','شراء تذكرة'],'طلب النجدة','Au secours صيحة طلب المساعدة العاجلة.']
]),
L(96, 'Les petits messages — الرسائل القصيرة', [
['un message','رسالة'],['bonjour','مرحباً'],['à bientôt','إلى اللقاء قريباً'],['merci','شكراً'],['désolé','آسف'],['je suis en retard','أنا متأخر'],['j’arrive','أنا قادم'],['à demain','إلى الغد']
], [
['Bonjour, je suis en retard de dix minutes.','مرحباً، سأتأخر عشر دقائق.'],['Désolé, je ne peux pas venir ce soir.','آسف، لا أستطيع المجيء هذا المساء.'],['Merci pour ton message !','شكراً على رسالتك!'],['J’arrive dans cinq minutes.','سأصل خلال خمس دقائق.']
], [
['« Je suis en retard » تعني…',['أنا متأخر','أنا مبكر','أنا مريض'],'أنا متأخر','En retard تعني متأخراً عن الموعد.'],
['« J’arrive » تعني…',['أنا قادم / سأصل','أنا أغادر غداً','أنا أنتظر'],'أنا قادم / سأصل','Arriver تعني الوصول، وj’arrive تعني أنا في الطريق أو سأصل.'],
['« À demain » تعني…',['إلى الغد','إلى الأبد','إلى المساء'],'إلى الغد','Demain تعني غداً.'],
['ما العبارة المناسبة للاعتذار؟',['Désolé','À bientôt','Bonjour'],'Désolé','Désolé تعني آسف وتستخدم للاعتذار.']
]),
L(97, 'Organiser une sortie — تنظيم نزهة أو لقاء', [
['une sortie','نزهة / خرجة'],['un parc','حديقة عامة'],['un cinéma','سينما'],['se retrouver','يلتقي'],['proposer','يقترح'],['samedi soir','مساء السبت'],['à quelle heure ?','في أي ساعة؟'],['ça marche','اتفقنا / مناسب']
], [
['On se retrouve au parc samedi ?','هل نلتقي في الحديقة يوم السبت؟'],['Je te propose d’aller au cinéma.','أقترح عليك الذهاب إلى السينما.'],['À quelle heure est-ce qu’on se retrouve ?','في أي ساعة نلتقي؟'],['D’accord, ça marche !','حسناً، اتفقنا!']
], [
['« Une sortie » تعني…',['نزهة أو خرجة','امتحان','فاتورة'],'نزهة أو خرجة','Sortie تعني نشاطاً خارج المنزل أو لقاءً ترفيهياً.'],
['« Se retrouver » تعني…',['يلتقي','يستيقظ','يشتري'],'يلتقي','Se retrouver تعني الالتقاء في مكان أو وقت متفق عليه.'],
['« Ça marche » في الحوار تعني…',['اتفقنا','لا أفهم','أنا متعب'],'اتفقنا','Ça marche تعبير غير رسمي للموافقة.'],
['أين سيلتقيان؟',['في الحديقة','في البنك','في المطار'],'في الحديقة','Au parc تعني في الحديقة العامة.']
]),
L(98, 'Les verbes irréguliers essentiels — أهم الأفعال غير المنتظمة', [
['être','يكون'],['avoir','يملك / لديه'],['aller','يذهب'],['faire','يفعل'],['venir','يأتي'],['prendre','يأخذ'],['vouloir','يريد'],['pouvoir','يستطيع']
], [
['Je suis étudiant et j’ai vingt ans.','أنا طالب وعمري عشرون عاماً.'],['Nous allons au marché et nous faisons les courses.','نذهب إلى السوق ونتسوق.'],['Elle vient avec nous et prend le bus.','تأتي معنا وتستقل الحافلة.'],['Ils veulent apprendre et peuvent étudier ici.','يريدون التعلم ويستطيعون الدراسة هنا.']
], [
['« Nous allons » من الفعل…',['aller','venir','avoir'],'aller','Allons هو تصريف aller مع nous.'],
['« J’ai vingt ans » تعني…',['عمري عشرون عاماً','لدي عشرون كتاباً','أنا في العشرين من الشهر'],'عمري عشرون عاماً','في الفرنسية نستخدم avoir للتعبير عن العمر.'],
['« Elle vient » تعني…',['هي تأتي','هي تذهب','هي تأخذ'],'هي تأتي','Vient هو تصريف venir مع elle.'],
['« Ils peuvent » تعني…',['هم يستطيعون','هم يريدون','هم يملكون'],'هم يستطيعون','Peuvent هو تصريف pouvoir مع ils.']
]),
L(99, 'Un dialogue au quotidien — حوار يومي متكامل', [
['bonjour','مرحباً'],['comment allez-vous ?','كيف حالكم؟'],['je voudrais','أود'],['s’il vous plaît','من فضلكم'],['combien','كم'],['où','أين'],['merci beaucoup','شكراً جزيلاً'],['bonne journée','يوماً سعيداً']
], [
['Bonjour, un chocolat chaud sans sucre, s’il vous plaît.','مرحباً، أود قهوة من فضلك.'],['Combien coûte ce café ?','كم سعر هذه القهوة؟'],['Où sont les toilettes, s’il vous plaît ?','أين دورة المياه من فضلك؟'],['Merci beaucoup et bonne journée !','شكراً جزيلاً ويوماً سعيداً!']
], [
['« Je voudrais » تعني…',['أود','لا أستطيع','أنا أذهب'],'أود','Je voudrais صيغة مهذبة لطلب شيء.'],
['في المقهى، ما العبارة التي تستفسر بها عن تكلفة المشروب؟',['Combien coûte… ?','Où sont… ?','Comment allez-vous ?'],'Combien coûte… ?','Combien coûte تسأل عن ثمن شيء.'],
['« Où » تعني…',['أين','متى','لماذا'],'أين','Où تستخدم للسؤال عن المكان.'],
['ما العبارة المناسبة لإنهاء الحوار بأدب؟',['Bonne journée','Au secours','Je suis perdu'],'Bonne journée','Bonne journée تعني يوماً سعيداً وتستخدم عند الوداع.']
]),
L(100, 'Bilan A1 : communiquer avec confiance — مراجعة A1 والتواصل بثقة', [
['se présenter','يعرّف بنفسه'],['poser une question','يطرح سؤالاً'],['comprendre','يفهم'],['répondre','يجيب'],['demander','يطلب / يسأل'],['expliquer','يشرح'],['répéter','يعيد'],['communiquer','يتواصل']
], [
['Bonjour, je m’appelle Lina et j’habite à Lyon.','مرحباً، اسمي لينا وأسكن في ليون.'],['Je voudrais un billet pour Paris, s’il vous plaît.','أود تذكرة إلى باريس من فضلك.'],['Pouvez-vous répéter plus lentement ?','هل يمكنكم الإعادة ببطء أكثر؟'],['Merci, j’ai compris. Bonne journée !','شكراً، لقد فهمت. يوماً سعيداً!']
], [
['كيف تبدأ بتقديم نفسك؟',['Bonjour, je m’appelle…','Combien coûte… ?','Où est la gare ?'],'Bonjour, je m’appelle…','Je m’appelle هي صيغة أساسية لذكر الاسم.'],
['ما العبارة التي تطلب بها الإعادة ببطء؟',['Pouvez-vous répéter plus lentement ?','Je prends le train.','Il fait beau.'],'Pouvez-vous répéter plus lentement ?','Répéter تعني الإعادة، وplus lentement تعني ببطء أكثر.'],
['« J’ai compris » تعني…',['لقد فهمت','لقد نسيت','أنا متأخر'],'لقد فهمت','Compris هو اسم المفعول من comprendre.'],
['ما الذي يعبّر عن تواصل مهذب؟',['s’il vous plaît','jamais','en colère'],'s’il vous plaît','S’il vous plaît تضيف الأدب والاحترام إلى الطلب.']
])
);

})();
