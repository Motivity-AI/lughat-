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
['La cuisine est près du salon.','المطبخ قريب من غرفة المعيشة.'],['Ma chambre a une grande fenêtre.','غرفة نومي بها نافذة كبيرة.'],['La salle de bains est propre.','الحمّام نظيف.'],['Les enfants jouent dans le jardin.','الأطفال يلعبون في الحديقة.']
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
})();