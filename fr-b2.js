(function () {
'use strict';

/* LUGHAT GLOBAL — Français B2
   Upper-intermediate foundation batch 001–010. French remains unpublished until A1–C1 and runtime integration are complete. */
window.LESSONS_B2 = [];
const L = (n, t, w, s, c) => ({
  id: 'fr-b2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

window.LESSONS_B2.push(
L(1, "Le subjonctif dans les propositions complexes", [
["à condition que","بشرط أن"],["pourvu que","على أن / شريطة أن"],["à moins que","ما لم"],["bien que","رغم أن"],["quoique","مع أن"],["il est peu probable que","من غير المرجح أن"],["il est essentiel que","من الضروري أن"],["une éventualité","احتمال"]
], [
["Le projet aboutira à condition que les partenaires respectent leurs engagements.","سينجح المشروع بشرط أن يلتزم الشركاء بتعهداتهم."],["Bien que les délais soient serrés, l’équipe maintient la qualité.","رغم ضيق المواعيد، يحافظ الفريق على الجودة."],["Il est essentiel que chaque proposition soit examinée attentivement.","من الضروري أن يُدرس كل مقترح بعناية."],["Nous poursuivrons les négociations, à moins qu’un obstacle majeur ne survienne.","سنواصل المفاوضات ما لم يظهر عائق كبير."]
], [
["Après «à condition que», on emploie généralement…",["le subjonctif","l’indicatif futur","l’infinitif passé"],"le subjonctif","Cette locution introduit une condition et demande le subjonctif."],
["Choisissez la forme correcte : «Bien que les résultats… encourageants»",["soient","sont","seront"],"soient","Bien que est suivi du subjonctif : que les résultats soient."],
["«À moins que» exprime…",["une exception ou une condition restrictive","une certitude passée","une comparaison"],"une exception ou une condition restrictive","La locution présente ce qui pourrait empêcher la réalisation de l’action."],
["Complétez : «Il faut que cette mesure… appliquée.»",["soit","est","sera"],"soit","Après une expression de nécessité, le subjonctif est attendu."]
]),
L(2, "Le conditionnel passé et les regrets", [
["j’aurais préféré","كنت أفضل"],["un regret","ندم"],["une occasion manquée","فرصة ضائعة"],["si j’avais su","لو كنت أعلم"],["une conséquence irréelle","نتيجة غير واقعية"],["reprocher","يلوم"],["un choix rétrospectif","اختيار عند مراجعة الماضي"],["il aurait fallu","كان ينبغي"]
], [
["Si nous avions reçu l’information plus tôt, nous aurions évité ce retard.","لو تلقينا المعلومة مبكراً، لتجنبنا هذا التأخير."],["Il aurait fallu vérifier les chiffres avant de publier le rapport.","كان ينبغي التحقق من الأرقام قبل نشر التقرير."],["J’aurais préféré que la décision soit expliquée plus clairement.","كنت أفضل أن يُشرح القرار بصورة أوضح."],["Elle regrette de ne pas avoir saisi cette occasion.","تندم على عدم اغتنام تلك الفرصة."]
], [
["Le conditionnel passé se forme avec…",["l’auxiliaire au conditionnel présent et le participe passé","l’imparfait et l’infinitif","le présent et le gérondif"],"l’auxiliaire au conditionnel présent et le participe passé","On utilise aurais ou serais suivi du participe passé."],
["Dans «Si j’avais su, je serais venu», la proposition avec si est…",["à l’imparfait plus-que-parfait","au conditionnel passé","au futur antérieur"],"à l’imparfait plus-que-parfait","Une hypothèse irréelle du passé se construit avec si + plus-que-parfait."],
["«Il aurait fallu» exprime…",["une nécessité non réalisée ou envisagée après coup","une obligation actuelle certaine","une action habituelle"],"une nécessité non réalisée ou envisagée après coup","Cette forme présente rétrospectivement ce qui aurait été nécessaire."],
["Choisissez la phrase correcte.",["Nous aurions accepté si les conditions avaient été claires.","Nous aurions accepté si les conditions seraient claires.","Nous accepterions si les conditions avaient été claires hier."],"Nous aurions accepté si les conditions avaient été claires.","La structure standard associe si + plus-que-parfait et conditionnel passé."]
]),
L(3, "La voix passive et les tournures impersonnelles", [
["être tenu de","يكون ملزماً بـ"],["faire l’objet de","يكون موضوعاً لـ"],["une décision est prise","يُتخذ قرار"],["il est admis que","من المسلم به أن"],["il convient de","ينبغي أن"],["une procédure est engagée","يُباشر إجراء"],["une responsabilité est assumée","تُتحمل مسؤولية"],["un point est soulevé","تُثار نقطة"]
], [
["La proposition sera examinée par une commission indépendante.","سيدرس مقترح لجنة مستقلة."],["Il est admis que cette réforme nécessite un suivi régulier.","من المسلم به أن هذا الإصلاح يتطلب متابعة منتظمة."],["Plusieurs réserves ont été formulées pendant la consultation.","أُبديت عدة تحفظات أثناء المشاورة."],["Il convient de préciser les responsabilités avant le lancement.","ينبغي توضيح المسؤوليات قبل الانطلاق."]
], [
["À la voix passive, le sujet…",["subit l’action exprimée par le verbe","réalise toujours l’action","disparaît nécessairement"],"subit l’action exprimée par le verbe","La voix passive met en avant l’élément qui reçoit l’action."],
["«La décision a été prise» est…",["une construction passive","une construction pronominale","un impératif"],"une construction passive","Être suivi du participe passé forme ici le passif."],
["«Il convient de» signifie…",["il est approprié ou nécessaire de","il est interdit de","il est certain que"],"il est approprié ou nécessaire de","Cette tournure impersonnelle introduit une recommandation."],
["Quelle phrase est impersonnelle ?",["Il est nécessaire de revoir le calendrier.","Les équipes révisent le calendrier.","Le calendrier a été révisé."],"Il est nécessaire de revoir le calendrier.","La tournure impersonnelle utilise il sans référent personnel précis."]
]),
L(4, "La concession et l’opposition argumentée", [
["avoir beau","يظل يفعل رغم ذلك"],["même si","حتى لو"],["tandis que","في حين أن"],["en revanche","في المقابل"],["pour autant","مع ذلك"],["un contraste","تباين"],["une réserve","تحفظ"],["nuancer","يدقق أو يخفف حدة الرأي"]
], [
["Bien que la solution soit coûteuse, elle pourrait réduire les dépenses à long terme.","رغم أن الحل مكلف، فقد يقلل النفقات على المدى الطويل."],["Il a beau multiplier les explications, certaines objections demeurent.","مهما أكثر من الشروحات، تظل بعض الاعتراضات قائمة."],["Le premier scénario privilégie la rapidité, tandis que le second mise sur la stabilité.","يعطي السيناريو الأول الأولوية للسرعة، في حين يركز الثاني على الاستقرار."],["Cette mesure présente des avantages ; pour autant, ses limites doivent être reconnues.","لهذا الإجراء مزايا؛ ومع ذلك ينبغي الاعتراف بحدوده."]
], [
["«Avoir beau» sert à exprimer…",["un effort sans effet sur le résultat attendu","une cause certaine","une condition suffisante"],"un effort sans effet sur le résultat attendu","La tournure souligne que l’action ne change pas la situation."],
["Après «même si», on emploie normalement…",["l’indicatif","le subjonctif obligatoirement","l’infinitif seul"],"l’indicatif","Même si introduit une hypothèse ou une concession à l’indicatif."],
["«Tandis que» peut marquer…",["une opposition ou une simultanéité","une conséquence obligatoire","une interdiction"],"une opposition ou une simultanéité","Le contexte détermine la valeur de contraste ou de temps."],
["Nuancer une affirmation consiste à…",["en préciser la portée et les limites","la rendre absolue","supprimer tout argument"],"en préciser la portée et les limites","La nuance évite les généralisations et rend l’argumentation plus précise."]
]),
L(5, "Les pronoms relatifs composés", [
["auquel","الذي / التي يُشار إليه"],["à laquelle","التي يُشار إليها"],["duquel","الذي منه"],["à propos duquel","الذي بشأنه"],["lesquelles","اللواتي / التي"],["au sein duquel","الذي في داخله"],["une référence","إحالة"],["un antécédent","اسم سابق يعود عليه الضمير"]
], [
["Le comité auquel nous avons écrit se réunira demain.","ستجتمع اللجنة التي راسلناها غداً."],["La question à laquelle elle répond est particulièrement complexe.","السؤال الذي تجيب عنه معقد بصورة خاصة."],["Voici le rapport au sujet duquel plusieurs débats ont eu lieu.","هذا هو التقرير الذي دارت بشأنه عدة نقاشات."],["Les institutions auprès desquelles il a travaillé sont reconnues.","المؤسسات التي عمل لديها معروفة."]
], [
["«Auquel» résulte de la contraction de…",["à + lequel","de + lequel","avec + lequel"],"à + lequel","Auquel combine la préposition à et le pronom lequel."],
["On utilise «à laquelle» avec…",["un antécédent féminin singulier","un antécédent masculin pluriel","un antécédent neutre"],"un antécédent féminin singulier","La forme s’accorde en genre et en nombre avec l’antécédent."],
["Dans «le sujet duquel», la forme contractée correspond à…",["de + lequel","à + lequel","pour + lequel"],"de + lequel","Duquel combine de et lequel."],
["Complétez : «Les raisons pour… il insiste sont connues.»",["lesquelles","laquelle","lequel"],"lesquelles","Le pronom s’accorde avec raisons, féminin pluriel."]
]),
L(6, "Les connecteurs logiques et la cohésion du discours", [
["dès lors","منذ ذلك الحين / بناءً على ذلك"],["en dépit de","على الرغم من"],["dans la mesure où","بقدر ما / بما أن"],["à cet égard","في هذا الصدد"],["qui plus est","وفوق ذلك"],["à défaut de","في غياب"],["en amont","في مرحلة سابقة"],["en aval","في مرحلة لاحقة"]
], [
["Dans la mesure où les données sont incomplètes, la conclusion reste provisoire.","بما أن البيانات غير مكتملة، تظل الخلاصة مؤقتة."],["En dépit des contraintes, le calendrier a été respecté.","على الرغم من القيود، تم الالتزام بالجدول الزمني."],["À cet égard, les résultats confirment la nécessité d’un suivi.","في هذا الصدد، تؤكد النتائج ضرورة المتابعة."],["La prévention doit être organisée en amont afin de limiter les difficultés en aval.","ينبغي تنظيم الوقاية مسبقاً للحد من الصعوبات اللاحقة."]
], [
["«Qui plus est» introduit…",["un argument ou élément supplémentaire","une opposition","une condition"],"un argument ou élément supplémentaire","Cette locution ajoute une information qui renforce le propos."],
["«En dépit de» est suivi généralement…",["d’un nom ou groupe nominal","d’un verbe conjugué directement","d’un infinitif sans préposition"],"d’un nom ou groupe nominal","En dépit de + nom exprime la concession."],
["«En amont» désigne…",["une étape antérieure dans un processus","une conséquence finale","une exception grammaticale"],"une étape antérieure dans un processus","L’expression situe une action avant une autre étape."],
["La cohésion d’un texte dépend notamment…",["des liens logiques entre ses idées","du nombre de paragraphes uniquement","de la répétition du même connecteur"],"des liens logiques entre ses idées","Les connecteurs rendent explicites les relations entre les idées."]
]),
L(7, "La nominalisation et le style formel", [
["la mise en œuvre","التنفيذ"],["l’accroissement","الزيادة"],["la remise en question","إعادة النظر"],["l’élargissement","التوسيع"],["la prise en charge","التكفل"],["un aboutissement","نتيجة نهائية"],["une formulation concise","صياغة موجزة"],["un style administratif","أسلوب إداري"]
], [
["La mise en œuvre de la réforme exige une coordination étroite.","يتطلب تنفيذ الإصلاح تنسيقاً وثيقاً."],["L’accroissement des coûts a conduit à une révision du budget.","أدت زيادة التكاليف إلى مراجعة الميزانية."],["La remise en question de cette hypothèse repose sur de nouvelles données.","تستند إعادة النظر في هذه الفرضية إلى بيانات جديدة."],["Une formulation concise facilite la lecture d’un rapport officiel.","تسهل الصياغة الموجزة قراءة التقرير الرسمي."]
], [
["La nominalisation consiste à…",["transformer une action ou une qualité en nom","supprimer tous les noms","remplacer un nom par un adverbe"],"transformer une action ou une qualité en nom","La nominalisation permet de condenser l’information dans un groupe nominal."],
["«L’élargissement» est lié au verbe…",["élargir","élire","éloigner"],"élargir","Le nom élargissement désigne l’action d’élargir."],
["Le style formel privilégie généralement…",["la précision et une formulation adaptée au contexte","les abréviations familières","les expressions vagues"],"la précision et une formulation adaptée au contexte","Un style formel vise une communication claire et appropriée."],
["Quel groupe nominal correspond à «mettre en œuvre» ?",["la mise en œuvre","la mise en route de œuvre","le met en œuvre"],"la mise en œuvre","La nominalisation conventionnelle est la mise en œuvre."]
]),
L(8, "Le discours rapporté et la concordance des temps", [
["un propos rapporté","قول منقول"],["la concordance des temps","توافق الأزمنة"],["un verbe introducteur","فعل تمهيدي"],["soutenir que","يؤكد أن"],["mettre en doute","يشكك في"],["reconnaître que","يقر بأن"],["un témoignage indirect","شهادة غير مباشرة"],["une déclaration antérieure","تصريح سابق"]
], [
["La directrice a indiqué que les résultats seraient communiqués le lendemain.","أوضحت المديرة أن النتائج ستُعلن في اليوم التالي."],["Il soutenait que la décision avait été prise sans consultation.","كان يؤكد أن القرار اتُخذ دون مشاورة."],["Elle a reconnu qu’elle avait sous-estimé les difficultés.","أقرت بأنها قللت من تقدير الصعوبات."],["Le porte-parole affirme que les négociations se poursuivent.","يؤكد المتحدث الرسمي أن المفاوضات مستمرة."]
], [
["Après un verbe introducteur au passé, le futur devient souvent…",["le conditionnel présent","le passé simple","le subjonctif présent"],"le conditionnel présent","La concordance des temps transforme souvent le futur en conditionnel."],
["Dans le discours indirect, «hier» peut devenir…",["la veille","le lendemain","maintenant"],"la veille","Le repère temporel change selon le moment du verbe introducteur."],
["«Elle a reconnu qu’elle avait oublié» présente…",["une action antérieure au verbe introducteur","une action future","une habitude actuelle"],"une action antérieure au verbe introducteur","Le plus-que-parfait marque l’antériorité par rapport au passé."],
["«Mettre en doute» signifie…",["exprimer un doute sur la validité de quelque chose","confirmer sans réserve","résumer fidèlement"],"exprimer un doute sur la validité de quelque chose","L’expression indique que l’on questionne la certitude d’une affirmation."]
]),
L(9, "Les expressions idiomatiques et le sens figuré", [
["mettre en lumière","يسلط الضوء على"],["tirer les conclusions","يستخلص النتائج"],["prendre du recul","ينظر إلى الأمر من منظور أوسع"],["faire fi de","يتجاهل"],["aller de pair avec","يترافق مع"],["mettre en perspective","يضع في سياقه"],["une portée symbolique","دلالة رمزية"],["un sens figuré","معنى مجازي"]
], [
["Cette étude met en lumière les inégalités persistantes.","تسلط هذه الدراسة الضوء على أوجه عدم المساواة المستمرة."],["Il faut prendre du recul avant de tirer des conclusions définitives.","ينبغي التريث والنظر من منظور أوسع قبل استخلاص نتائج نهائية."],["La croissance économique va souvent de pair avec des transformations sociales.","غالباً ما يترافق النمو الاقتصادي مع تحولات اجتماعية."],["Comparer plusieurs périodes permet de mettre les résultats en perspective.","تتيح مقارنة فترات متعددة وضع النتائج في سياقها."]
], [
["«Mettre en lumière» signifie…",["rendre un élément plus visible ou compréhensible","le cacher volontairement","le mesurer physiquement"],"rendre un élément plus visible ou compréhensible","L’expression signifie révéler ou souligner un aspect."],
["«Faire fi de» signifie…",["ignorer ou ne pas tenir compte de","examiner attentivement","approuver officiellement"],"ignorer ou ne pas tenir compte de","Cette locution indique que l’on néglige volontairement un élément."],
["«Prendre du recul» consiste à…",["examiner une situation avec davantage de distance","agir sans réfléchir","refuser toute analyse"],"examiner une situation avec davantage de distance","Le recul favorise une analyse moins immédiate et plus objective."],
["Un sens figuré est…",["un sens non littéral","une définition technique obligatoire","une faute de syntaxe"],"un sens non littéral","Le sens figuré s’écarte du sens concret ou littéral."]
]),
L(10, "La synthèse de documents et la reformulation avancée", [
["une problématique","إشكالية"],["un axe de réflexion","محور تفكير"],["confronter des sources","يقارن بين مصادر"],["une idée directrice","فكرة محورية"],["un élément convergent","عنصر متوافق"],["une divergence","اختلاف"],["une synthèse transversale","خلاصة موضوعية شاملة"],["une reformulation fidèle","إعادة صياغة أمينة"]
], [
["La synthèse confronte les documents autour d’une problématique commune.","تقارن الخلاصة بين الوثائق حول إشكالية مشتركة."],["Les sources convergent sur les enjeux, mais divergent sur les solutions.","تتفق المصادر بشأن التحديات لكنها تختلف بشأن الحلول."],["Une reformulation fidèle conserve les idées sans reprendre les phrases originales.","تحافظ إعادة الصياغة الأمينة على الأفكار دون نقل الجمل الأصلية."],["Il convient de distinguer les informations centrales des exemples secondaires.","ينبغي التمييز بين المعلومات الأساسية والأمثلة الثانوية."]
], [
["Une problématique est…",["la question centrale qui organise une réflexion","une liste de mots sans relation","une conclusion déjà démontrée"],"la question centrale qui organise une réflexion","La problématique formule l’enjeu auquel les documents apportent des éléments de réponse."],
["Confronter des sources signifie…",["les comparer pour identifier accords et divergences","les recopier séparément","choisir la plus longue uniquement"],"les comparer pour identifier accords et divergences","La confrontation met en relation les informations issues de plusieurs documents."],
["Une synthèse transversale doit…",["organiser les idées communes et les différences","résumer chaque document sans lien","ajouter des opinions personnelles non signalées"],"organiser les idées communes et les différences","La synthèse construit une vue d’ensemble à partir de plusieurs sources."],
["Une reformulation fidèle doit…",["préserver le sens sans copier la formulation","modifier la thèse de l’auteur","supprimer les nuances"],"préserver le sens sans copier la formulation","La fidélité porte sur le sens et les nuances, non sur les mots exacts."]
])
,
L(11, "Les hypothèses et les structures conditionnelles avancées", [
["dans l’hypothèse où","في حال افتراض أن"],["à supposer que","على افتراض أن"],["quand bien même","حتى لو"],["faute de quoi","وإلا"],["une condition préalable","شرط مسبق"],["un scénario alternatif","سيناريو بديل"],["une réserve","تحفظ"],["une conséquence éventuelle","نتيجة محتملة"]
], [
["Dans l’hypothèse où le financement serait refusé, un plan alternatif serait activé.","في حال رُفض التمويل، فسيُفعّل بديل."],["À supposer que les négociations aboutissent, la mise en œuvre prendra plusieurs mois.","على افتراض نجاح المفاوضات، سيستغرق التنفيذ عدة أشهر."],["Quand bien même les coûts augmenteraient, le service serait maintenu.","حتى لو ارتفعت التكاليف، فستستمر الخدمة."],["Veuillez transmettre les pièces avant vendredi, faute de quoi le dossier sera reporté.","يرجى إرسال المستندات قبل الجمعة، وإلا فسيؤجل الملف."]
], [
["«Dans l’hypothèse où» introduit…",["un scénario envisagé","un fait déjà prouvé","une interdiction"],"un scénario envisagé","La locution ouvre une situation supposée dont on examine les effets."],
["«Faute de quoi» signifie…",["sinon, avec une conséquence possible","grâce à cela","en même temps"],"sinon, avec une conséquence possible","Cette expression annonce ce qui pourrait arriver si une condition n’est pas remplie."],
["«Quand bien même» exprime…",["une concession hypothétique","une cause certaine","une comparaison de quantité"],"une concession hypothétique","La locution présente une hypothèse qui ne modifierait pas la position principale."],
["Après «à supposer que», on emploie généralement…",["le subjonctif","le futur simple directement","le participe présent seul"],"le subjonctif","Cette locution hypothétique est suivie du subjonctif."]
]),
L(12, "Les temps du passé et la chronologie complexe", [
["un fait antérieur","واقعة سابقة"],["une action concomitante","فعل متزامن"],["un événement déclencheur","حدث محفز"],["le plus-que-parfait","الماضي الأسبق"],["le passé antérieur","الماضي السابق"],["une rupture temporelle","انقطاع زمني"],["une rétrospection","استرجاع سردي"],["un enchaînement","تتابع"]
], [
["Lorsqu’il est arrivé, la réunion avait déjà commencé.","عندما وصل، كان الاجتماع قد بدأ بالفعل."],["Elle travaillait sur le dossier depuis des semaines quand la décision est tombée.","كانت تعمل على الملف منذ أسابيع عندما صدر القرار."],["Dès qu’il eut signé le document, il quitta la salle.","ما إن وقّع المستند حتى غادر القاعة."],["Le récit alterne entre les événements présents et des retours sur le passé.","يتناوب السرد بين الأحداث الحالية والاسترجاع إلى الماضي."]
], [
["Le plus-que-parfait marque généralement…",["une action antérieure à un autre moment passé","une action future","une habitude actuelle"],"une action antérieure à un autre moment passé","Il situe un fait avant un autre repère passé."],
["Dans «la réunion avait commencé», l’auxiliaire est à…",["l’imparfait","au futur","au passé simple"],"l’imparfait","Le plus-que-parfait se forme avec l’auxiliaire à l’imparfait et le participe passé."],
["«Dès qu’il eut signé» utilise…",["le passé antérieur","le conditionnel présent","le subjonctif imparfait"],"le passé antérieur","Le passé antérieur peut marquer une action achevée juste avant une autre au passé simple."],
["Une rétrospection narrative sert à…",["revenir sur un événement antérieur","annoncer obligatoirement la fin","supprimer les repères temporels"],"revenir sur un événement antérieur","La rétrospection interrompt le fil chronologique pour éclairer le passé."]
]),
L(13, "Les verbes suivis de prépositions et les constructions", [
["s’attendre à ce que","يتوقع أن"],["veiller à ce que","يحرص على أن"],["s’opposer à ce que","يعارض أن"],["contribuer à","يساهم في"],["aboutir à","يفضي إلى"],["se conformer à","يلتزم بـ"],["tenir compte de","يأخذ في الاعتبار"],["remédier à","يعالج"]
], [
["Nous veillerons à ce que chaque participant reçoive les documents.","سنحرص على أن يتلقى كل مشارك المستندات."],["Le comité s’attend à ce que les propositions soient argumentées.","تتوقع اللجنة أن تكون المقترحات مدعومة بالحجج."],["Cette mesure contribue à améliorer la transparence.","يساهم هذا الإجراء في تحسين الشفافية."],["Il faut tenir compte des contraintes avant de remédier au problème.","ينبغي مراعاة القيود قبل معالجة المشكلة."]
], [
["«Veiller à ce que» est suivi de…",["subjonctif","indicatif passé composé obligatoirement","infinitif sans sujet"],"subjonctif","La locution exprime une vigilance portant sur une action souhaitée."],
["«Se conformer à» signifie…",["respecter une règle ou une exigence","contester systématiquement","oublier une consigne"],"respecter une règle ou une exigence","Se conformer à implique de suivre une norme."],
["«Remédier à un problème» signifie…",["apporter une solution au problème","aggraver la difficulté","décrire sans agir"],"apporter une solution au problème","Remédier à signifie corriger ou traiter une difficulté."],
["Complétez : «Il faut tenir compte… délais.»",["des","aux","les"],"des","La construction correcte est tenir compte de, ici de + les = des."]
]),
L(14, "La mise en relief et les structures emphatiques", [
["ce qui importe","ما يهم"],["ce dont il est question","ما يدور الحديث عنه"],["c’est… qui","إنه… الذي"],["mettre l’accent sur","يركز على"],["un élément déterminant","عنصر حاسم"],["une focalisation","تركيز"],["un contraste syntaxique","تباين تركيبي"],["une reformulation emphatique","إعادة صياغة توكيدية"]
], [
["Ce qui importe, c’est la cohérence de l’ensemble.","ما يهم هو اتساق العمل ككل."],["C’est la qualité du dialogue qui permettra de dépasser le désaccord.","جودة الحوار هي التي ستتيح تجاوز الخلاف."],["Ce dont les usagers ont besoin, c’est d’une information accessible.","ما يحتاج إليه المستخدمون هو معلومات يسهل الوصول إليها."],["L’auteur met surtout l’accent sur les conséquences à long terme.","يركز الكاتب بصورة خاصة على النتائج بعيدة المدى."]
], [
["La structure «c’est… qui» sert à…",["mettre un élément en relief","exprimer une durée","introduire une condition"],"mettre un élément en relief","La tournure emphatique attire l’attention sur un constituant."],
["Dans «Ce dont il parle», «dont» reprend…",["un complément introduit par de","un complément introduit par à","un sujet sans préposition"],"un complément introduit par de","Dont remplace un complément construit avec de."],
["«Mettre l’accent sur» signifie…",["insister sur un aspect","supprimer un argument","changer de sujet"],"insister sur un aspect","L’expression indique l’élément que l’on veut souligner."],
["Quelle phrase met le sujet en relief ?",["C’est le comité qui prendra la décision.","Le comité prendra la décision demain.","La décision sera prise demain."],"C’est le comité qui prendra la décision.","La structure c’est… qui focalise le sujet."]
]),
L(15, "Les nuances lexicales et les synonymes en contexte", [
["une distinction subtile","تمييز دقيق"],["une connotation","إيحاء دلالي"],["un terme péjoratif","لفظ سلبي"],["un synonyme approximatif","مرادف تقريبي"],["une polysémie","تعدد المعاني"],["un registre spécialisé","مستوى تخصصي"],["un choix lexical","اختيار مفرداتي"],["une ambiguïté","التباس"]
], [
["Deux synonymes peuvent présenter des connotations différentes.","قد يحمل مرادفان إيحاءات مختلفة."],["Le choix lexical doit tenir compte du registre et du contexte.","ينبغي أن يراعي الاختيار المفرداتي المستوى اللغوي والسياق."],["La polysémie d’un terme peut créer une ambiguïté dans un texte technique.","قد يؤدي تعدد معاني مصطلح إلى التباس في نص تقني."],["Une distinction subtile permet d’exprimer une idée avec davantage de précision.","يتيح التمييز الدقيق التعبير عن الفكرة بمزيد من الدقة."]
], [
["Une connotation désigne…",["une valeur évocatrice associée à un mot","sa seule définition grammaticale","sa longueur écrite"],"une valeur évocatrice associée à un mot","La connotation correspond aux associations affectives ou culturelles d’un terme."],
["Un terme péjoratif porte…",["un jugement négatif","une neutralité absolue","une valeur numérique"],"un jugement négatif","Péjoratif indique une nuance dévalorisante."],
["La polysémie est…",["la capacité d’un mot à avoir plusieurs sens","la répétition d’une syllabe","l’absence de sens"],"la capacité d’un mot à avoir plusieurs sens","Un mot polysémique possède plusieurs acceptions selon le contexte."],
["Pour éviter une ambiguïté, il faut…",["choisir un terme adapté et préciser le contexte","multiplier les synonymes au hasard","supprimer les informations utiles"],"choisir un terme adapté et préciser le contexte","Le contexte et la précision lexicale guident l’interprétation."]
])
,
L(16, "Les expressions de la cause et de la justification", [
["du fait que","نظراً لأن"],["sous prétexte que","بحجة أن"],["étant donné que","بما أن"],["découler de","ينتج عن"],["être imputable à","يُعزى إلى"],["une justification","تبرير"],["un facteur déterminant","عامل حاسم"],["une origine multiple","أصل متعدد"]
], [
["Étant donné que les ressources sont limitées, les priorités doivent être définies.","بما أن الموارد محدودة، ينبغي تحديد الأولويات."],["Le retard découle principalement d’un changement de procédure.","ينتج التأخير أساساً عن تغيير في الإجراء."],["La baisse est imputable à plusieurs facteurs simultanés.","يُعزى الانخفاض إلى عدة عوامل متزامنة."],["Il a refusé de participer sous prétexte qu’il manquait de temps.","رفض المشاركة بحجة ضيق الوقت."]
], [
["«Étant donné que» introduit…",["une cause présentée comme acquise","une conséquence future","une comparaison"],"une cause présentée comme acquise","La locution donne une raison considérée comme établie dans le contexte."],
["«Découler de» signifie…",["être la conséquence de","être indépendant de","être contraire à"],"être la conséquence de","Découler de exprime un lien d’origine ou de conséquence."],
["«Sous prétexte que» peut suggérer…",["une justification contestable","une preuve mathématique","une concession obligatoire"],"une justification contestable","La locution peut marquer une raison présentée comme un prétexte."],
["Dans «une erreur imputable à la méthode», la méthode est…",["la cause attribuée à l’erreur","la conséquence de l’erreur","un exemple sans rapport"],"la cause attribuée à l’erreur","Imputable à désigne ce à quoi l’on attribue la responsabilité."]
]),
L(17, "La comparaison complexe et les degrés d’intensité", [
["d’autant plus que","ولا سيما أن"],["bien davantage","بقدر أكبر بكثير"],["à la différence de","على خلاف"],["dans une moindre mesure","بدرجة أقل"],["un écart significatif","فارق ملحوظ"],["un degré d’intensité","درجة شدة"],["proportionnellement à","بما يتناسب مع"],["un terme de comparaison","طرف المقارنة"]
], [
["La réforme est d’autant plus urgente que les besoins augmentent rapidement.","يصبح الإصلاح أكثر إلحاحاً لا سيما أن الاحتياجات تتزايد بسرعة."],["À la différence du premier modèle, le second privilégie la flexibilité.","على خلاف النموذج الأول، يعطي الثاني الأولوية للمرونة."],["Les effets sont perceptibles, mais dans une moindre mesure en zone rurale.","الآثار ملحوظة، ولكن بدرجة أقل في المناطق الريفية."],["Les coûts évoluent proportionnellement au volume traité.","تتغير التكاليف بما يتناسب مع الحجم المعالج."]
], [
["«D’autant plus que» sert à…",["renforcer une affirmation par une raison supplémentaire","introduire une condition contraire","indiquer une date"],"renforcer une affirmation par une raison supplémentaire","La locution ajoute un motif qui accentue le constat."],
["«À la différence de» introduit…",["un contraste","une conséquence","une concession temporelle"],"un contraste","Elle met en évidence une différence entre deux éléments."],
["«Dans une moindre mesure» signifie…",["avec une intensité plus faible","de manière identique","sans aucune limite"],"avec une intensité plus faible","L’expression indique un degré inférieur."],
["«Proportionnellement à» exprime…",["une relation de proportion","une opposition morale","une certitude passée"],"une relation de proportion","La locution établit un rapport entre deux quantités ou évolutions."]
]),
L(18, "Les participes présents et les gérondifs", [
["tout en reconnaissant","مع الاعتراف في الوقت نفسه"],["étant donné","نظراً إلى"],["une action simultanée","فعل متزامن"],["un participe présent","اسم فاعل / تصريف حاضر"],["un gérondif","صيغة gerund"],["un sujet commun","فاعل مشترك"],["une circonstance","ملابسة"],["une concession implicite","تنازل ضمني"]
], [
["Tout en reconnaissant les difficultés, elle défend le principe de la réforme.","مع اعترافها بالصعوبات، تدافع عن مبدأ الإصلاح."],["En examinant les données, nous avons découvert une incohérence.","أثناء فحص البيانات، اكتشفنا تناقضاً."],["Les personnes souhaitant participer doivent s’inscrire avant lundi.","على الراغبين في المشاركة التسجيل قبل الاثنين."],["Étant donné les circonstances, le calendrier a été adapté.","نظراً إلى الظروف، تم تعديل الجدول الزمني."]
], [
["Le gérondif se forme avec…",["en + participe présent","avoir + participe passé","être + infinitif"],"en + participe présent","Le gérondif utilise la préposition en suivie du participe présent."],
["Le gérondif exprime souvent…",["la simultanéité ou la manière","une action future certaine","une obligation juridique"],"la simultanéité ou la manière","La valeur exacte dépend du contexte de la phrase."],
["Dans «les candidats souhaitant participer», le participe présent…",["qualifie les candidats","remplace un temps futur","exprime une interdiction"],"qualifie les candidats","Le participe présent peut avoir une fonction proche d’une relative."],
["Quel point faut-il vérifier avec un gérondif ?",["le sujet doit normalement être le même que celui du verbe principal","il doit toujours être au pluriel","il ne peut jamais exprimer la manière"],"le sujet doit normalement être le même que celui du verbe principal","Le sujet implicite du gérondif est généralement celui du verbe principal."]
]),
L(19, "La précision des quantificateurs et des déterminants", [
["la plupart de","معظم"],["une minorité de","أقلية من"],["bon nombre de","عدد كبير من"],["quelque peu","قليلاً"],["nullement","مطلقاً"],["à peine","بالكاد"],["une quantité négligeable","كمية ضئيلة"],["une proportion considérable","نسبة كبيرة"]
], [
["La plupart des participants ont approuvé la proposition.","وافق معظم المشاركين على المقترح."],["Une minorité de répondants a exprimé des réserves.","أبدت أقلية من المشاركين تحفظات."],["Les coûts ont quelque peu diminué depuis le dernier trimestre.","انخفضت التكاليف قليلاً منذ الربع السابق."],["Cette différence est loin d’être négligeable.","هذا الفارق بعيد عن أن يكون ضئيلاً."]
], [
["«La plupart de» exprime…",["une majorité","une absence totale","une quantité exacte de deux"],"une majorité","La locution désigne la plus grande partie d’un ensemble."],
["«Nullement» signifie…",["pas du tout","presque","assez souvent"],"pas du tout","Nullement renforce la négation."],
["«À peine» indique généralement…",["une quantité ou intensité très faible","une totalité","une certitude absolue"],"une quantité ou intensité très faible","L’expression marque un degré minimal."],
["Dans «une minorité de répondants a exprimé», l’accord du verbe dépend ici…",["du noyau minorité","du mot répondants automatiquement","du complément de temps"],"du noyau minorité","Le sujet grammatical est minorité, féminin singulier."]
]),
L(20, "L’analyse critique des arguments et des sources", [
["la solidité d’un argument","متانة الحجة"],["une généralisation hâtive","تعميم متسرع"],["un raisonnement circulaire","استدلال دائري"],["une preuve indirecte","دليل غير مباشر"],["un argument fallacieux","حجة مغلوطة"],["la crédibilité d’une source","مصداقية المصدر"],["une limite méthodologique","قيد منهجي"],["une conclusion étayée","خلاصة مدعومة"]
], [
["Une conclusion solide doit reposer sur des arguments vérifiables.","ينبغي أن تستند الخلاصة المتينة إلى حجج قابلة للتحقق."],["La généralisation hâtive tire une règle générale de quelques cas isolés.","يستخلص التعميم المتسرع قاعدة عامة من حالات قليلة ومعزولة."],["La crédibilité d’une source dépend notamment de sa méthode et de sa transparence.","تعتمد مصداقية المصدر، من جملة أمور، على منهجه وشفافيته."],["Il faut signaler les limites méthodologiques avant d’interpréter les résultats.","ينبغي توضيح القيود المنهجية قبل تفسير النتائج."]
], [
["Une généralisation hâtive consiste à…",["conclure trop largement à partir de cas insuffisants","vérifier plusieurs échantillons représentatifs","présenter une limite clairement"],"conclure trop largement à partir de cas insuffisants","Le nombre ou la qualité des cas ne justifie pas une conclusion générale."],
["Un raisonnement circulaire…",["utilise la conclusion comme justification de départ","repose sur des données indépendantes","présente deux hypothèses testables"],"utilise la conclusion comme justification de départ","La justification répète l’idée à démontrer au lieu de l’établir."],
["La crédibilité d’une source se juge notamment par…",["sa méthode, ses références et sa transparence","la longueur de son titre uniquement","le nombre de couleurs utilisées"],"sa méthode, ses références et sa transparence","Une source fiable permet d’examiner l’origine et la méthode de ses informations."],
["Une limite méthodologique doit être…",["prise en compte dans l’interprétation","cachée pour renforcer l’argument","confondue avec une preuve"],"prise en compte dans l’interprétation","Les limites déterminent jusqu’où les résultats peuvent être généralisés."]
])
,
L(21, "Le discours indirect et les transformations avancées", [
["rapporter une question","ينقل سؤالاً"],["une interrogation indirecte","استفهام غير مباشر"],["un ordre rapporté","أمر منقول"],["demander si","يسأل ما إذا"],["vouloir savoir","يريد أن يعرف"],["un changement de repère","تغيير مرجعي"],["une consigne","تعليمات"],["un propos reformulé","قول معاد الصياغة"]
], [
["La responsable a demandé si le rapport avait déjà été transmis.","سألت المسؤولة عما إذا كان التقرير قد أُرسل بالفعل."],["Il voulait savoir pourquoi la procédure avait été modifiée.","أراد أن يعرف لماذا تم تعديل الإجراء."],["Le formateur nous a demandé de remettre le travail avant midi.","طلب منا المدرب تسليم العمل قبل الظهر."],["Elle a conseillé aux participants de vérifier leurs coordonnées.","نصحت المشاركين بالتحقق من بيانات الاتصال."]
], [
["Une interrogation indirecte se termine généralement par…",["un point","un point d’interrogation obligatoire","un point-virgule"],"un point","La question est intégrée à une phrase déclarative."],
["Pour rapporter une question fermée, on utilise souvent…",["si","que","dont"],"si","Si introduit une interrogation indirecte à réponse oui ou non."],
["«Il a demandé : “Où habites-tu ?”» devient…",["Il a demandé où j’habitais.","Il a demandé que j’habite où.","Il a demandé si où j’habite."],"Il a demandé où j’habitais.","Le mot interrogatif est conservé et l’ordre devient celui d’une proposition subordonnée."],
["«Elle leur a conseillé de vérifier» rapporte…",["un conseil","une certitude scientifique","une comparaison"],"un conseil","Conseiller à quelqu’un de + infinitif permet de rapporter une recommandation."]
]),
L(22, "Les pronoms doubles et l’ordre des compléments", [
["le lui transmettre","le lui transmettre"],["la leur expliquer","la leur expliquer"],["s’en souvenir","s’en souvenir"],["y réfléchir","y réfléchir"],["un complément indirect","مفعول غير مباشر"],["un complément direct","مفعول مباشر"],["un antécédent","مرجع سابق"],["un ordre pronominal","ترتيب الضمائر"]
], [
["Je te le transmettrai dès que le document sera signé.","سأرسله إليك فور توقيع المستند."],["Elle nous l’a expliqué avec beaucoup de précision.","شرحته لنا بدقة كبيرة."],["Ils s’en souviennent malgré les années écoulées.","ما زالوا يتذكرونه رغم مرور السنوات."],["Nous devons y réfléchir avant de leur répondre.","ينبغي أن نفكر في الأمر قبل الرد عليهم."]
], [
["Dans «Je te le donne», «le» représente…",["le complément direct","le complément de lieu","le sujet"],"le complément direct","Le pronom le remplace l’objet donné."],
["Dans «Nous y réfléchissons», «y» remplace généralement…",["un complément introduit par à","un complément introduit par de","un sujet personnel"],"un complément introduit par à","Y reprend notamment un complément de lieu ou construit avec à."],
["Choisissez l’ordre correct.",["Je le lui présenterai.","Je lui le présenterai.","Je présenterai le lui."],"Je le lui présenterai.","Devant le verbe, les pronoms compléments suivent un ordre déterminé."],
["«S’en souvenir» signifie…",["se rappeler quelque chose","se déplacer vers un lieu","parler à quelqu’un"],"se rappeler quelque chose","Se souvenir de quelque chose est repris par en."]
]),
L(23, "Les adjectifs, les nuances et la place dans la phrase", [
["un ancien collègue","زميل سابق"],["un collègue ancien","زميل متقدم في السن"],["un grand homme","رجل عظيم"],["un homme grand","رجل طويل"],["une nuance de sens","دلالة دقيقة"],["un adjectif qualificatif","صفة نعتية"],["une valeur appréciative","قيمة تقييمية"],["une ambiguïté lexicale","التباس معجمي"]
], [
["Un ancien collègue a présenté le projet lors de la réunion.","قدم زميل سابق المشروع أثناء الاجتماع."],["La place de l’adjectif peut modifier le sens de l’expression.","قد يغير موضع الصفة معنى التعبير."],["Il s’agit d’un grand homme, reconnu pour son intégrité.","إنه رجل عظيم معروف بنزاهته."],["Le rapport décrit un bâtiment ancien situé au centre-ville.","يصف التقرير مبنى قديماً يقع في وسط المدينة."]
], [
["«Un ancien collègue» désigne généralement…",["un collègue d’autrefois","un collègue âgé","un collègue très grand"],"un collègue d’autrefois","Placée avant le nom, la forme ancien peut signifier précédent ou d’autrefois."],
["«Un homme grand» signifie…",["un homme de grande taille","un homme admirable","un homme plus âgé"],"un homme de grande taille","Après le nom, grand décrit ici la taille physique."],
["Pourquoi la place de l’adjectif est-elle importante ?",["elle peut modifier le sens ou la nuance","elle change toujours le genre du nom","elle supprime l’accord"],"elle peut modifier le sens ou la nuance","Certains adjectifs changent de valeur selon leur position."],
["Dans «un grand homme», grand exprime…",["une valeur appréciative","une mesure de taille uniquement","une durée"],"une valeur appréciative","Avant le nom, grand peut souligner l’importance ou la qualité."]
]),
L(24, "La rhétorique, les figures de style et l’effet produit", [
["une question rhétorique","سؤال بلاغي"],["une antithèse","طباق"],["une hyperbole","مبالغة"],["une litote","تقليل بلاغي"],["une répétition","تكرار"],["un effet d’insistance","أثر توكيدي"],["une image frappante","صورة مؤثرة"],["un procédé stylistique","أسلوب بلاغي"]
], [
["La question rhétorique invite le lecteur à réfléchir sans attendre de réponse.","يدعو السؤال البلاغي القارئ إلى التفكير دون انتظار إجابة."],["L’antithèse rapproche deux idées opposées pour souligner leur contraste.","تقرب المقابلة بين فكرتين متضادتين لإبراز التباين."],["L’hyperbole amplifie volontairement une réalité.","تضخم المبالغة حقيقة ما بصورة مقصودة."],["La répétition donne du rythme et renforce le message.","يمنح التكرار إيقاعاً ويعزز الرسالة."]
], [
["Une question rhétorique…",["vise surtout à produire un effet de réflexion","demande toujours une information inconnue","interdit toute interprétation"],"vise surtout à produire un effet de réflexion","Elle fonctionne comme un procédé argumentatif plutôt que comme une demande réelle."],
["L’antithèse repose sur…",["la mise en regard d’idées opposées","la répétition d’un même son","une comparaison chiffrée"],"la mise en regard d’idées opposées","L’antithèse souligne un contraste entre deux termes ou idées."],
["L’hyperbole consiste à…",["exagérer volontairement","atténuer systématiquement","définir un terme au sens propre"],"exagérer volontairement","L’hyperbole amplifie l’expression pour produire un effet."],
["La litote exprime souvent…",["une idée forte par une formulation atténuée","une exagération manifeste","une opposition grammaticale"],"une idée forte par une formulation atténuée","La litote dit moins pour laisser entendre davantage."]
]),
L(25, "La correspondance formelle et les formulations diplomatiques", [
["je vous saurais gré de","أكون شاكراً لكم إذا"],["veuillez trouver ci-joint","يرجى الاطلاع على المرفق"],["sous réserve de","رهناً بـ"],["nous vous prions de bien vouloir","نرجو منكم التكرم بـ"],["une demande circonstanciée","طلب مفصل"],["une formule de clôture","صيغة ختامية"],["un ton mesuré","نبرة متزنة"],["une réserve diplomatique","تحفظ دبلوماسي"]
], [
["Je vous saurais gré de bien vouloir confirmer la réception du dossier.","أكون شاكراً لكم إذا تكرمتم بتأكيد استلام الملف."],["Veuillez trouver ci-joint les pièces demandées.","يرجى الاطلاع على المستندات المطلوبة المرفقة."],["Cette proposition pourrait être retenue sous réserve d’une validation budgétaire.","يمكن اعتماد هذا المقترح رهناً بالموافقة المالية."],["Nous vous prions de bien vouloir nous faire part de vos observations.","نرجو منكم التكرم بإفادتنا بملاحظاتكم."]
], [
["«Je vous saurais gré de» introduit…",["une demande polie et formelle","un ordre familier","une menace"],"une demande polie et formelle","La formule atténue la demande et convient à la correspondance officielle."],
["«Veuillez trouver ci-joint» annonce…",["un document annexé","une date passée","une objection"],"un document annexé","La formule indique qu’un élément est joint au message."],
["«Sous réserve de» signifie…",["à condition que","malgré tout","sans tenir compte de"],"à condition que","L’expression indique une condition dont dépend la validité."],
["Un ton diplomatique cherche à…",["exprimer une position avec mesure et respect","supprimer toute précision","imposer un jugement personnel"],"exprimer une position avec mesure et respect","La diplomatie privilégie la précision sans agressivité."]
])
,
L(26, "Les articulateurs de cause et de conséquence", [
["dans la mesure où","بما أن / بقدر ما"],["faute de quoi","وإلا / وإلا فإن"],["d’autant que","لا سيما أن"],["de ce fait","وبناءً على ذلك"],["en raison de","بسبب"],["découler de","ينتج عن"],["entraîner","يؤدي إلى"],["une incidence","أثر / تبعات"]
], [
["La décision a été reportée dans la mesure où plusieurs pièces manquaient.","أُجل القرار بما أن عدة مستندات كانت ناقصة."],["Les critères doivent être publiés, faute de quoi la procédure manquerait de transparence.","يجب نشر المعايير، وإلا افتقرت الإجراءات إلى الشفافية."],["Les coûts ont augmenté ; de ce fait, le calendrier doit être révisé.","ارتفعت التكاليف؛ وبناءً على ذلك يجب مراجعة الجدول الزمني."],["Cette modification découle d’une consultation menée auprès des équipes.","ينتج هذا التعديل عن مشاورة أُجريت مع الفرق."]
], [
["«Faute de quoi» annonce…",["une conséquence négative si une condition n’est pas remplie","une concession déjà acceptée","une comparaison de quantité"],"une conséquence négative si une condition n’est pas remplie","La locution prévient de ce qui risque d’arriver si l’action demandée n’est pas réalisée."],
["«D’autant que» sert à…",["ajouter une raison qui renforce l’argument","introduire une opposition absolue","indiquer une chronologie passée"],"ajouter une raison qui renforce l’argument","Cette expression apporte un motif supplémentaire à l’appui d’une affirmation."],
["«Découler de» signifie…",["avoir pour origine ou conséquence logique","être indépendant de toute cause","être remplacé par"],"avoir pour origine ou conséquence logique","On dit qu’un résultat découle d’un fait lorsqu’il en résulte."],
["Quel connecteur marque une conséquence ?",["de ce fait","bien que","à condition que"],"de ce fait","De ce fait introduit un résultat ou une conséquence."]
]),
L(27, "Les temps du passé et la perspective narrative", [
["un fait accompli","حدث مكتمل"],["un arrière-plan","خلفية الأحداث"],["un événement ponctuel","حدث لحظي"],["le plus-que-parfait","الماضي الأسبق"],["le passé antérieur","الماضي السابق الأدبي"],["une rupture temporelle","انقطاع زمني"],["un récit rétrospectif","سرد استرجاعي"],["situer un événement","يحدد زمن حدث"]
], [
["Lorsque la délégation est arrivée, les négociations avaient déjà commencé.","عندما وصل الوفد، كانت المفاوضات قد بدأت بالفعل."],["Pendant que les experts examinaient le dossier, la direction préparait une réponse.","بينما كان الخبراء يدرسون الملف، كانت الإدارة تعد رداً."],["Il avait relu le contrat avant de le signer.","كان قد راجع العقد قبل توقيعه."],["À peine eut-elle terminé son exposé que les questions commencèrent.","ما إن أنهت عرضها حتى بدأت الأسئلة."]
], [
["Le plus-que-parfait exprime généralement…",["un fait antérieur à un autre fait passé","une action future certaine","une habitude actuelle"],"un fait antérieur à un autre fait passé","Il situe un événement avant un autre repère situé dans le passé."],
["L’imparfait sert souvent à présenter…",["un arrière-plan, une durée ou une habitude passée","un ordre futur","un résultat instantané uniquement"],"un arrière-plan, une durée ou une habitude passée","L’imparfait installe le cadre ou décrit une situation en cours."],
["Dans «avait déjà commencé», l’action est…",["antérieure à l’arrivée","postérieure à l’arrivée","simultanée à un futur"],"antérieure à l’arrivée","Le plus-que-parfait marque ici l’antériorité par rapport à l’arrivée."],
["Le passé antérieur apparaît surtout…",["dans un registre littéraire, souvent avec le passé simple","dans les conversations familières au présent","uniquement dans les consignes"],"dans un registre littéraire, souvent avec le passé simple","Ce temps sert notamment à exprimer une action achevée avant une autre action passée dans le récit littéraire."]
]),
L(28, "Les prépositions complexes et les constructions verbales", [
["être confronté à","يواجه"],["pallier une difficulté","يتدارك صعوبة"],["remédier à","يعالج"],["se conformer à","يمتثل لـ"],["prévaloir sur","يفوق / تكون له الأولوية على"],["au regard de","بالنظر إلى"],["à l’égard de","تجاه"],["être tributaire de","يعتمد على"]
], [
["L’équipe doit remédier aux lacunes relevées pendant l’audit.","يجب على الفريق معالجة أوجه القصور التي رُصدت أثناء التدقيق."],["Toute demande sera étudiée au regard des critères publiés.","ستُدرس كل مطالبة بالنظر إلى المعايير المنشورة."],["Les prestataires sont tenus de se conformer aux exigences contractuelles.","يلتزم مقدمو الخدمات بالامتثال للمتطلبات التعاقدية."],["La réussite du programme demeure tributaire d’un financement stable.","يظل نجاح البرنامج معتمداً على تمويل مستقر."]
], [
["Quel verbe se construit avec «à» ?",["remédier à","pallier à","dépendre sur"],"remédier à","On dit remédier à un problème ; pallier s’emploie directement sans préposition."],
["«Pallier une difficulté» est correct parce que…",["pallier est transitif direct","pallier exige toujours de","pallier se construit avec sur"],"pallier est transitif direct","Le complément suit directement le verbe : pallier un manque, une difficulté."],
["«Au regard de» signifie…",["en tenant compte de / selon","à l’opposé de","sans relation avec"],"en tenant compte de / selon","La locution introduit le critère ou l’angle à partir duquel on évalue."],
["«Être tributaire de» exprime…",["une dépendance à l’égard de quelque chose","une opposition systématique","une certitude indépendante"],"une dépendance à l’égard de quelque chose","L’expression indique qu’un résultat dépend d’un facteur."]
]),
L(29, "L’argumentation nuancée et la réfutation", [
["certes… toutefois","صحيح… ومع ذلك"],["il n’en demeure pas moins que","ومع ذلك تظل الحقيقة أن"],["réfuter un argument","يدحض حجة"],["concéder un point","يسلّم بنقطة"],["une objection fondée","اعتراض وجيه"],["un contre-exemple","مثال مضاد"],["à première vue","للوهلة الأولى"],["en dernière analyse","في التحليل النهائي"]
], [
["Certes, cette mesure est ambitieuse ; toutefois, son financement reste incertain.","صحيح أن هذا الإجراء طموح؛ غير أن تمويله لا يزال غير مؤكد."],["Il n’en demeure pas moins que les résultats doivent être vérifiés indépendamment.","ومع ذلك تظل ضرورة التحقق المستقل من النتائج قائمة."],["On peut concéder ce point sans accepter la conclusion générale.","يمكن التسليم بهذه النقطة دون قبول الخلاصة العامة."],["Un contre-exemple pertinent suffit parfois à réfuter une règle trop absolue.","قد يكفي مثال مضاد مناسب لدحض قاعدة مفرطة في إطلاقها."]
], [
["Concéder un point consiste à…",["reconnaître provisoirement la validité d’un élément","accepter nécessairement toute la thèse","éviter de répondre"],"reconnaître provisoirement la validité d’un élément","La concession admet un aspect limité tout en maintenant la discussion sur le reste."],
["«Il n’en demeure pas moins que» introduit…",["un élément qui reste vrai malgré ce qui précède","une conséquence mathématique","une question directe"],"un élément qui reste vrai malgré ce qui précède","La locution maintient une affirmation malgré une concession précédente."],
["Un contre-exemple sert à…",["mettre à l’épreuve ou limiter une affirmation générale","confirmer automatiquement chaque hypothèse","remplacer les données par une opinion"],"mettre à l’épreuve ou limiter une affirmation générale","Il montre qu’une règle présentée comme générale connaît au moins une limite."],
["Une réfutation solide doit…",["répondre aux raisons et aux preuves de l’argument","attaquer la personne qui parle","ignorer les objections"],"répondre aux raisons et aux preuves de l’argument","La réfutation porte sur le raisonnement et ses éléments vérifiables."]
]),
L(30, "La rédaction d’une note de synthèse structurée", [
["un constat","ملاحظة / نتيجة رصد"],["une recommandation opérationnelle","توصية تنفيذية"],["un enjeu prioritaire","قضية ذات أولوية"],["un point de vigilance","نقطة تستدعي الانتباه"],["une mesure corrective","إجراء تصحيحي"],["un échéancier","جدول زمني"],["un indicateur de suivi","مؤشر متابعة"],["une conclusion décisionnelle","خلاصة تساعد على اتخاذ القرار"]
], [
["La présente note expose les principaux constats et propose trois mesures correctives.","تعرض هذه المذكرة أبرز النتائج وتقترح ثلاثة إجراءات تصحيحية."],["Un échéancier réaliste doit préciser les responsabilités et les indicateurs de suivi.","ينبغي أن يحدد جدول زمني واقعي المسؤوليات ومؤشرات المتابعة."],["Le principal point de vigilance concerne la disponibilité des ressources humaines.","تتعلق نقطة الانتباه الرئيسية بتوفر الموارد البشرية."],["Au vu des éléments présentés, il est recommandé de procéder par étapes.","في ضوء العناصر المعروضة، يُوصى بالتنفيذ على مراحل."]
], [
["Une note de synthèse vise principalement à…",["présenter l’essentiel de façon structurée pour éclairer une décision","reproduire intégralement chaque document source","défendre une opinion personnelle sans preuve"],"présenter l’essentiel de façon structurée pour éclairer une décision","Elle sélectionne et organise les informations utiles à un destinataire."],
["Un indicateur de suivi permet de…",["observer l’évolution d’une action ou d’un objectif","remplacer toutes les responsabilités","garantir un résultat sans mesure"],"observer l’évolution d’une action ou d’un objectif","Un indicateur fournit un repère mesurable pour suivre la mise en œuvre."],
["Une recommandation opérationnelle doit être…",["concrète, réalisable et liée au constat","vague et sans responsable","sans rapport avec les données"],"concrète, réalisable et liée au constat","Une recommandation utile précise une action applicable et justifiée."],
["Quel ordre est le plus cohérent pour une note décisionnelle ?",["constats, analyse, recommandations","remerciements, anecdotes, slogans","conclusion, données absentes, titre"],"constats, analyse, recommandations","Le lecteur découvre d’abord les faits, puis leur interprétation et enfin les actions proposées."]
])

,
L(31, "Les verbes pronominaux et les changements de sens", [
["s’apercevoir de","يلاحظ / ينتبه إلى"],["s’attendre à","يتوقع"],["s’en prendre à","يهاجم / يلوم"],["se rendre compte de","يدرك"],["s’abstenir de","يمتنع عن"],["se fier à","يثق بـ"],["s’engager à","يتعهد بـ"],["se heurter à","يصطدم بـ"]
], [
["Nous nous sommes aperçus d’une incohérence dans les chiffres.","لاحظنا وجود تناقض في الأرقام."],["Le comité s’est engagé à publier un compte rendu détaillé.","تعهدت اللجنة بنشر محضر مفصل."],["Il faut s’abstenir de tirer une conclusion hâtive.","ينبغي الامتناع عن استخلاص نتيجة متسرعة."],["Les négociateurs se sont heurtés à plusieurs difficultés juridiques.","واجه المفاوضون عدة صعوبات قانونية."]
], [
["«S’apercevoir de» signifie…",["remarquer ou constater","se préparer à","se débarrasser de"],"remarquer ou constater","Le verbe exprime le fait de prendre conscience d’un élément."],
["«S’abstenir de» se construit avec…",["de + infinitif ou nom","à + infinitif uniquement","sur + nom"],"de + infinitif ou nom","On dit s’abstenir de parler ou s’abstenir de toute intervention."],
["Dans «elle s’est rendu compte», le participe passé…",["reste invariable dans cette locution","s’accorde toujours avec elle","prend toujours un s"],"reste invariable dans cette locution","Dans se rendre compte de, compte est le complément direct et rendu reste invariable dans l’usage normatif courant."],
["«Se fier à» exprime…",["la confiance accordée à quelqu’un ou quelque chose","une opposition","une obligation juridique"],"la confiance accordée à quelqu’un ou quelque chose","La construction signifie faire confiance à."]
]),
L(32, "Les subordonnées circonstancielles avancées", [
["pour peu que","بمجرد أن / إذا كان ولو قليلاً"],["si tant est que","إن صح أن"],["du moment que","ما دام"],["quitte à ce que","حتى لو اقتضى الأمر أن"],["de peur que","خشية أن"],["de sorte que","بحيث / مما يؤدي إلى"],["sans que","دون أن"],["à supposer que","على افتراض أن"]
], [
["À supposer que les fonds soient disponibles, le projet pourrait commencer en juin.","على افتراض توفر الأموال، يمكن أن يبدأ المشروع في يونيو."],["Elle a reformulé sa demande de peur que son intention ne soit mal comprise.","أعادت صياغة طلبها خشية أن يُساء فهم مقصدها."],["Le protocole a été simplifié de sorte que chacun puisse l’appliquer.","بُسط البروتوكول بحيث يستطيع الجميع تطبيقه."],["Il a poursuivi les échanges sans que les tensions s’aggravent.","واصل المحادثات دون أن تتفاقم التوترات."]
], [
["«À supposer que» est normalement suivi du…",["subjonctif","futur simple","participe passé seul"],"subjonctif","La locution introduit une hypothèse et appelle le subjonctif."],
["«De peur que» exprime…",["la crainte d’une conséquence","une certitude passée","une comparaison"],"la crainte d’une conséquence","La subordonnée présente ce que l’on cherche à éviter."],
["«Sans que» est généralement suivi du…",["subjonctif","conditionnel passé","infinitif passé obligatoirement"],"subjonctif","Sans que introduit une action non réalisée ou non constatée, au subjonctif."],
["«Du moment que» peut exprimer…",["une condition considérée comme suffisante","une opposition irréconciliable","un regret passé"],"une condition considérée comme suffisante","La locution signifie pourvu que ou dès lors que selon le contexte."]
]),
L(33, "Les déterminants, les reprises et la référence dans un texte", [
["ce dernier","هذا الأخير"],["la première des deux","الأولى من الاثنتين"],["ledit document","المستند المذكور"],["un tel dispositif","مثل هذا النظام"],["chacun d’eux","كل واحد منهم"],["l’ensemble des parties","جميع الأطراف"],["une reprise anaphorique","إحالة نصية لاحقة"],["un référent ambigu","مرجع ملتبس"]
], [
["Le rapport et son annexe ont été transmis ; ce dernier document contient les tableaux détaillés.","أُرسل التقرير وملحقه؛ ويحتوي هذا المستند الأخير على الجداول التفصيلية."],["Chaque service doit désigner un représentant ; chacun d’eux participera à la réunion.","على كل إدارة تعيين ممثل؛ وسيشارك كل واحد منهم في الاجتماع."],["Ledit dispositif fera l’objet d’une évaluation annuelle.","سيخضع النظام المذكور لتقييم سنوي."],["Il convient d’éviter les pronoms dont le référent pourrait être ambigu.","ينبغي تجنب الضمائر التي قد يكون مرجعها ملتبساً."]
], [
["Une reprise anaphorique sert à…",["renvoyer à un élément déjà mentionné","introduire toujours un élément futur","supprimer les liens entre phrases"],"renvoyer à un élément déjà mentionné","Elle reprend un référent antérieur pour assurer la cohésion du texte."],
["Pourquoi éviter un référent ambigu ?",["pour que le lecteur identifie clairement l’élément désigné","pour allonger les phrases","pour multiplier les pronoms"],"pour que le lecteur identifie clairement l’élément désigné","Une référence imprécise peut rendre l’interprétation incertaine."],
["«Ledit document» appartient surtout à…",["un registre administratif ou juridique","un registre familier","un registre enfantin"],"un registre administratif ou juridique","Ledit signifie mentionné précédemment et s’emploie dans des écrits formels."],
["«Chacun d’eux» reprend…",["chaque membre d’un ensemble déjà identifié","un événement futur indéfini","une quantité exacte"],"chaque membre d’un ensemble déjà identifié","Le pronom distributif renvoie séparément aux éléments d’un groupe."]
]),
L(34, "Les collocations et la précision du vocabulaire professionnel", [
["prendre acte de","يحيط علماً بـ"],["formuler une réserve","يبدي تحفظاً"],["engager des démarches","يشرع في إجراءات"],["mener une enquête","يجري تحقيقاً"],["apporter des précisions","يقدم توضيحات"],["susciter des interrogations","يثير تساؤلات"],["assurer le suivi","يتولى المتابعة"],["respecter une échéance","يلتزم بموعد نهائي"]
], [
["La direction a pris acte des observations formulées par les partenaires.","أحاطت الإدارة علماً بالملاحظات التي أبداها الشركاء."],["Le service compétent engagera les démarches nécessaires dès réception du dossier.","ستباشر الجهة المختصة الإجراءات اللازمة فور استلام الملف."],["Cette annonce a suscité plusieurs interrogations parmi les usagers.","أثار هذا الإعلان عدة تساؤلات بين المستخدمين."],["Un responsable sera désigné pour assurer le suivi des engagements.","سيُعين مسؤول لمتابعة التعهدات."]
], [
["On dit naturellement…",["prendre acte d’une décision","prendre acte sur une décision","prendre acte à une décision"],"prendre acte d’une décision","La collocation correcte est prendre acte de quelque chose."],
["«Formuler une réserve» signifie…",["exprimer une objection ou une limite","confirmer sans nuance","annuler automatiquement un contrat"],"exprimer une objection ou une limite","Une réserve signale un point sur lequel on ne donne pas un accord sans condition."],
["«Respecter une échéance» signifie…",["terminer ou agir avant la date fixée","modifier librement la date","éviter toute planification"],"terminer ou agir avant la date fixée","Une échéance est une date limite à laquelle il faut se conformer."],
["Pourquoi apprendre les collocations ?",["pour employer les mots dans des associations idiomatiques","pour traduire chaque mot isolément","pour éviter les contextes"],"pour employer les mots dans des associations idiomatiques","Les associations lexicales naturelles améliorent la précision et la fluidité."]
]),
L(35, "La reformulation, la paraphrase et l’intégrité des sources", [
["en d’autres termes","بعبارة أخرى"],["autrement dit","بمعنى آخر"],["restituer fidèlement","ينقل بأمانة"],["une citation indirecte","اقتباس غير مباشر"],["une idée attribuée","فكرة منسوبة إلى صاحبها"],["une source primaire","مصدر أولي"],["une paraphrase","إعادة صياغة"],["un plagiat involontaire","انتحال غير مقصود"]
], [
["Autrement dit, la réforme vise moins à réduire les effectifs qu’à réorganiser les responsabilités.","بمعنى آخر، لا يستهدف الإصلاح تقليص عدد العاملين بقدر ما يستهدف إعادة تنظيم المسؤوليات."],["Toute idée empruntée doit être attribuée à sa source, même lorsqu’elle est reformulée.","يجب نسبة كل فكرة مقتبسة إلى مصدرها، حتى عند إعادة صياغتها."],["Une paraphrase fidèle conserve le sens sans reprendre mécaniquement la formulation originale.","تحافظ إعادة الصياغة الأمينة على المعنى دون نسخ الصياغة الأصلية آلياً."],["La source primaire permet de consulter directement le document ou le témoignage d’origine.","يتيح المصدر الأولي الرجوع مباشرة إلى الوثيقة أو الشهادة الأصلية."]
], [
["Une paraphrase correcte doit…",["préserver le sens et attribuer l’idée à sa source","changer quelques mots sans citer la source","supprimer les nuances du texte initial"],"préserver le sens et attribuer l’idée à sa source","Reformuler ne dispense pas de reconnaître l’origine de l’idée."],
["Une source primaire est…",["un document ou témoignage de première main","un résumé anonyme d’un résumé","une opinion sans origine identifiable"],"un document ou témoignage de première main","Elle donne accès à une information issue directement de l’événement ou de l’auteur concerné."],
["«Autrement dit» introduit…",["une reformulation explicative","une contradiction obligatoire","une chronologie future"],"une reformulation explicative","L’expression présente le même contenu sous une autre formulation."],
["Le plagiat involontaire peut être évité en…",["notant précisément les sources pendant la recherche","supprimant toutes les références","présentant toute idée consultée comme personnelle"],"notant précisément les sources pendant la recherche","Une traçabilité rigoureuse des sources réduit le risque d’attribution incorrecte."]
])

,
L(36, "Les nominalisations et le style abstrait", [
["la mise en œuvre","التنفيذ"],["l’approfondissement","التعمق"],["la prise en charge","التكفل / المعالجة"],["la remise en question","إعادة النظر / التشكيك"],["la concrétisation","التجسيد العملي"],["un allègement","تخفيف"],["un renforcement","تعزيز"],["une rationalisation","ترشيد / تنظيم أكثر كفاءة"]
], [
["La mise en œuvre de la réforme nécessitera une coordination étroite.","سيتطلب تنفيذ الإصلاح تنسيقاً وثيقاً."],["L’approfondissement du dialogue a permis de clarifier les désaccords.","أتاح تعميق الحوار توضيح نقاط الخلاف."],["La prise en charge des demandes sera centralisée afin d’éviter les doublons.","ستتم معالجة الطلبات مركزياً لتجنب التكرار."],["La rationalisation des procédures devrait réduire les délais de traitement.","من المتوقع أن يؤدي ترشيد الإجراءات إلى تقليل فترات المعالجة."]
], [
["La nominalisation consiste notamment à…",["transformer une action ou une qualité en nom","remplacer tous les noms par des verbes","supprimer les relations logiques"],"transformer une action ou une qualité en nom","Elle permet de condenser une information autour d’un nom abstrait."],
["Quel nom correspond à «mettre en œuvre» ?",["la mise en œuvre","la mise en place de faire","le mettre œuvre"],"la mise en œuvre","La locution nominale courante est la mise en œuvre."],
["La nominalisation peut rendre un texte…",["plus dense et institutionnel","toujours plus familier","nécessairement plus court et plus clair"],"plus dense et institutionnel","Elle favorise la concision, mais un excès peut alourdir le style."],
["Quel est le risque d’un excès de nominalisations ?",["un style abstrait et difficile à lire","une disparition de tous les noms","une meilleure oralité automatique"],"un style abstrait et difficile à lire","Il faut équilibrer noms abstraits et verbes d’action."]
]),
L(37, "Le conditionnel passé et les hypothèses irréelles", [
["j’aurais souhaité","كنت أودّ"],["il aurait fallu","كان ينبغي"],["une hypothèse non réalisée","فرضية لم تتحقق"],["un regret rétrospectif","ندم بأثر رجعي"],["si j’avais su","لو كنت أعلم"],["à défaut de","في غياب / بدلاً من"],["faute d’avoir","لعدم"],["une possibilité passée","احتمال في الماضي"]
], [
["Si nous avions reçu les données plus tôt, nous aurions pu éviter ce retard.","لو تلقينا البيانات مبكراً، لتمكنا من تجنب هذا التأخير."],["Il aurait fallu vérifier les références avant la publication.","كان ينبغي التحقق من المراجع قبل النشر."],["J’aurais souhaité que les parties soient consultées en amont.","كنت أود أن تتم استشارة الأطراف مسبقاً."],["Faute d’avoir obtenu une réponse, le comité a suspendu la procédure.","لعدم تلقي رد، علقت اللجنة الإجراءات."]
], [
["Dans une hypothèse irréelle du passé, la structure classique est…",["si + plus-que-parfait, conditionnel passé","si + futur, présent","si + présent, impératif passé"],"si + plus-que-parfait, conditionnel passé","La condition non réalisée est au plus-que-parfait et sa conséquence au conditionnel passé."],
["«Il aurait fallu» exprime souvent…",["un conseil ou une nécessité non satisfaite dans le passé","une certitude future","un ordre actuel direct"],"un conseil ou une nécessité non satisfaite dans le passé","Cette forme permet notamment de formuler un reproche ou un regret atténué."],
["Après «si» hypothétique, on évite…",["le conditionnel dans la proposition introduite par si","le plus-que-parfait","l’imparfait"],"le conditionnel dans la proposition introduite par si","On dit si j’avais su, et non si j’aurais su."],
["«Faute d’avoir reçu» signifie…",["parce qu’on n’a pas reçu","bien qu’on ait reçu","dès qu’on recevra"],"parce qu’on n’a pas reçu","Faute de indique ici l’absence d’un élément nécessaire."]
]),
L(38, "Les registres de langue et l’adaptation au destinataire", [
["un registre soutenu","مستوى لغوي رفيع"],["un registre courant","مستوى لغوي مألوف"],["une tournure familière","صياغة عامية / مألوفة"],["un destinataire institutionnel","مخاطَب مؤسسي"],["une formule de courtoisie","عبارة مجاملة"],["une atténuation","تلطيف"],["un ton péremptoire","نبرة جازمة متسلطة"],["une formulation inclusive","صياغة جامعة"]
], [
["Nous vous saurions gré de bien vouloir nous transmettre les pièces requises.","نكون شاكرين لو تفضلتم بإرسال المستندات المطلوبة."],["Pourriez-vous nous indiquer les suites envisagées à cet égard ?","هل يمكنكم إبلاغنا بالإجراءات المزمع اتخاذها بهذا الشأن؟"],["La formulation doit être adaptée au statut du destinataire et à la situation.","ينبغي تكييف الصياغة مع صفة المخاطَب والموقف."],["Une demande atténuée peut rester ferme tout en préservant la relation professionnelle.","يمكن للطلب الملطف أن يظل حازماً مع الحفاظ على العلاقة المهنية."]
], [
["Un registre soutenu convient particulièrement…",["à une correspondance officielle ou académique","à tous les échanges entre amis","uniquement aux messages publicitaires"],"à une correspondance officielle ou académique","Le registre soutenu répond à des situations formelles et à des destinataires institutionnels."],
["Une atténuation sert à…",["exprimer une demande ou une critique avec tact","rendre le propos insultant","supprimer le contenu de la demande"],"exprimer une demande ou une critique avec tact","Elle réduit la brutalité de la formulation sans nécessairement affaiblir le fond."],
["Quel énoncé est le plus adapté à un courrier formel ?",["Nous vous saurions gré de nous répondre.","Répondez-nous vite, merci.","Alors, vous faites quoi ?"],"Nous vous saurions gré de nous répondre.","La formule est polie et adaptée à un échange institutionnel."],
["Un ton péremptoire risque de…",["fermer le dialogue en imposant une affirmation","renforcer automatiquement la coopération","marquer une hésitation"],"fermer le dialogue en imposant une affirmation","Une formulation trop catégorique peut être perçue comme autoritaire."]
]),
L(39, "Les adverbes de degré, de fréquence et de portée", [
["à peine","بالكاد"],["guère","نادراً / ليس كثيراً"],["nullement","مطلقاً"],["sensiblement","بشكل ملحوظ"],["considérablement","بدرجة كبيرة"],["respectivement","على التوالي"],["globalement","بوجه عام"],["systématiquement","بصورة منهجية / دائماً"]
], [
["Les délais ont sensiblement diminué depuis la réorganisation.","انخفضت المدد بشكل ملحوظ منذ إعادة التنظيم."],["Les deux équipes comptent respectivement huit et onze membres.","يضم الفريقان ثمانية وأحد عشر عضواً على التوالي."],["Cette mesure ne remet nullement en cause les engagements antérieurs.","لا يقوض هذا الإجراء مطلقاً الالتزامات السابقة."],["Les demandes incomplètes sont systématiquement renvoyées pour correction.","تُعاد الطلبات غير المكتملة بصورة منهجية للتصحيح."]
], [
["«Respectivement» sert à…",["associer des éléments dans le même ordre","exprimer une négation absolue","indiquer une fréquence quotidienne"],"associer des éléments dans le même ordre","L’adverbe établit une correspondance terme à terme dans l’ordre donné."],
["«Nullement» renforce…",["la négation","la comparaison","la concession"],"la négation","Il signifie aucunement ou pas du tout."],
["«Sensiblement» signifie ici…",["de manière perceptible ou notable","sans aucune différence","à intervalles réguliers"],"de manière perceptible ou notable","L’adverbe indique une variation suffisamment importante pour être remarquée."],
["Dans un rapport, «globalement» introduit…",["une appréciation d’ensemble","un détail isolé uniquement","une citation exacte"],"une appréciation d’ensemble","Il présente une tendance générale sans détailler chaque cas."]
]),
L(40, "La lecture critique des données et des graphiques", [
["une tendance à la hausse","اتجاه تصاعدي"],["une baisse marginale","انخفاض طفيف"],["un écart significatif","فارق ذو دلالة"],["une donnée brute","بيان خام"],["un échantillon représentatif","عينة ممثلة"],["un biais de sélection","تحيز في اختيار العينة"],["une corrélation","ارتباط"],["un lien de causalité","علاقة سببية"]
], [
["Le graphique révèle une tendance à la hausse, mais ne permet pas à lui seul d’établir une causalité.","يكشف الرسم البياني اتجاهاً تصاعدياً، لكنه لا يكفي وحده لإثبات علاقة سببية."],["L’écart observé doit être interprété en tenant compte de la taille de l’échantillon.","ينبغي تفسير الفارق المرصود مع مراعاة حجم العينة."],["Un biais de sélection peut limiter la représentativité des résultats.","قد يحد تحيز اختيار العينة من تمثيل النتائج للمجتمع."],["La corrélation entre deux variables ne prouve pas que l’une provoque l’autre.","لا يثبت الارتباط بين متغيرين أن أحدهما يسبب الآخر."]
], [
["Une corrélation démontre-t-elle à elle seule une causalité ?",["non, d’autres explications peuvent exister","oui, dans tous les cas","seulement si le graphique est coloré"],"non, d’autres explications peuvent exister","Une association statistique ne suffit pas à établir un mécanisme causal."],
["Un échantillon représentatif doit…",["refléter les caractéristiques pertinentes de la population étudiée","être composé uniquement de volontaires proches","être choisi après lecture des résultats souhaités"],"refléter les caractéristiques pertinentes de la population étudiée","La représentativité dépend de la méthode d’échantillonnage et de la population cible."],
["Une baisse marginale est…",["une diminution faible","une disparition totale","une augmentation rapide"],"une diminution faible","Marginal qualifie ici une variation limitée."],
["Face à un graphique, il faut d’abord vérifier…",["les unités, l’échelle, la période et la source","uniquement le titre","la couleur préférée du lecteur"],"les unités, l’échelle, la période et la source","Ces éléments conditionnent l’interprétation correcte des données."]
])

,
L(41, "Les verbes de perception et les constructions infinitives", [
["laisser entendre","يوحي / يترك انطباعاً"],["faire observer","يلفت النظر"],["voir se dessiner","يرى ملامح تتشكل"],["entendre dire","يسمع أن"],["s’avérer être","يتبين أنه"],["paraître avoir","يبدو أنه يمتلك"],["se voir confier","يُسند إليه"],["être censé faire","من المفترض أن يفعل"]
], [
["Les premiers résultats laissent entrevoir une amélioration progressive.","تتيح النتائج الأولية استشراف تحسن تدريجي."],["La responsable s’est vu confier la coordination du projet.","أُسند إلى المسؤولة تنسيق المشروع."],["Cette mesure est censée renforcer la transparence des échanges.","من المفترض أن يعزز هذا الإجراء شفافية التبادلات."],["Les difficultés paraissent avoir été sous-estimées au départ.","يبدو أن الصعوبات قد قُدّر حجمها بأقل من الواقع في البداية."]
], [
["«Se voir confier une mission» signifie…",["recevoir officiellement la responsabilité d’une mission","refuser une mission","observer quelqu’un sans intervenir"],"recevoir officiellement la responsabilité d’une mission","La construction exprime l’attribution d’une responsabilité à une personne."],
["«Être censé» exprime…",["ce qui est attendu ou prévu","une certitude scientifique absolue","une action déjà interdite"],"ce qui est attendu ou prévu","La locution indique une attente, une règle ou une intention supposée."],
["«Laisser entrevoir» signifie…",["permettre d’apercevoir de manière partielle","cacher complètement","prouver définitivement"],"permettre d’apercevoir de manière partielle","L’expression suggère une perspective sans la présenter comme entièrement acquise."],
["Dans «paraissent avoir été sous-estimées», l’infinitif passé marque…",["l’antériorité par rapport à l’impression actuelle","une action future","une répétition habituelle"],"l’antériorité par rapport à l’impression actuelle","L’infinitif passé situe l’évaluation avant le moment où l’on constate."]
]),
L(42, "Les concessions complexes et les limites d’une affirmation", [
["quand bien même","حتى لو"],["encore que","مع أن / رغم أن"],["tout en admettant que","مع التسليم بأن"],["si… que","مهما يكن… فإن"],["cela étant","ومع ذلك"],["sous réserve de","رهناً بـ / مع مراعاة"],["dans certaines limites","ضمن حدود معينة"],["ne serait-ce que","ولو لمجرد"]
], [
["Quand bien même les ressources seraient disponibles, le calendrier resterait contraint.","حتى لو توفرت الموارد، فسيظل الجدول الزمني محدوداً."],["Encore que cette interprétation soit plausible, elle demande à être étayée.","مع أن هذا التفسير معقول، فإنه يحتاج إلى أدلة تدعمه."],["Sous réserve de validation juridique, le projet peut être transmis aux partenaires.","رهناً بالموافقة القانونية، يمكن إحالة المشروع إلى الشركاء."],["Cette mesure est utile, ne serait-ce que pour clarifier les responsabilités.","هذا الإجراء مفيد، ولو لمجرد توضيح المسؤوليات."]
], [
["«Quand bien même» introduit…",["une concession hypothétique","une cause certaine","une conséquence automatique"],"une concession hypothétique","La locution signifie même si et appelle généralement le conditionnel dans cette construction."],
["«Sous réserve de validation» signifie…",["à condition que la validation soit obtenue","sans aucune vérification","après une annulation"],"à condition que la validation soit obtenue","La réserve pose une condition dont dépend la portée de l’énoncé."],
["«Ne serait-ce que» sert à…",["mettre en valeur une raison minimale mais suffisante","nier toute utilité","introduire une chronologie"],"mettre en valeur une raison minimale mais suffisante","La locution souligne qu’un seul motif limité suffit déjà à justifier l’affirmation."],
["«Cela étant» marque souvent…",["une transition nuancée après ce qui précède","une répétition exacte","un ordre direct"],"une transition nuancée après ce qui précède","L’expression permet de reconnaître un point tout en introduisant une nuance."]
]),
L(43, "Les préfixes, suffixes et familles lexicales", [
["prévisible / imprévisible","متوقع / غير متوقع"],["réévaluer","يعيد التقييم"],["sous-estimer","يقلل من التقدير"],["surévaluer","يبالغ في التقييم"],["une incompatibilité","عدم توافق"],["un élargissement","توسيع"],["une décentralisation","لامركزية"],["un dysfonctionnement","خلل في الأداء"]
], [
["Il serait imprudent de sous-estimer les effets indirects de cette décision.","سيكون من غير الحكمة التقليل من الآثار غير المباشرة لهذا القرار."],["Une réévaluation des priorités s’impose à la lumière des nouvelles données.","تفرض البيانات الجديدة إعادة تقييم الأولويات."],["Le dysfonctionnement constaté ne remet pas en cause l’ensemble du dispositif.","لا يطعن الخلل المرصود في النظام بأكمله."],["La décentralisation peut favoriser une meilleure adaptation aux besoins locaux.","قد تسهم اللامركزية في تحسين التكيف مع الاحتياجات المحلية."]
], [
["Le préfixe «im-» dans «imprévisible» exprime…",["la négation ou l’absence","une répétition","une supériorité numérique"],"la négation ou l’absence","Le préfixe forme ici l’antonyme de prévisible."],
["«Réévaluer» signifie…",["évaluer de nouveau","évaluer à distance uniquement","refuser toute évaluation"],"évaluer de nouveau","Le préfixe ré- marque la répétition de l’action."],
["Quel mot désigne un mauvais fonctionnement ?",["dysfonctionnement","élargissement","décentralisation"],"dysfonctionnement","Le préfixe dys- renvoie à une difficulté ou une anomalie."],
["Pourquoi étudier les familles lexicales ?",["pour déduire le sens et enrichir le vocabulaire","pour éviter les contextes","pour traduire chaque suffixe isolément"],"pour déduire le sens et enrichir le vocabulaire","La morphologie aide à reconnaître les relations entre les mots et à formuler avec précision."]
]),
L(44, "La médiation et la résolution de désaccords", [
["dégager un terrain d’entente","يحدد أرضية مشتركة"],["désamorcer une tension","يحتوي توتراً"],["un différend","خلاف"],["une position de principe","موقف مبدئي"],["une concession réciproque","تنازل متبادل"],["un compromis acceptable","حل وسط مقبول"],["un point de blocage","نقطة تعثر"],["faciliter les échanges","يسهل الحوار"]
], [
["La médiatrice a proposé de reformuler les demandes afin de dégager un terrain d’entente.","اقترحت الوسيطة إعادة صياغة المطالب لتحديد أرضية مشتركة."],["Une concession réciproque peut permettre de dépasser le principal point de blocage.","قد يتيح التنازل المتبادل تجاوز نقطة التعثر الرئيسية."],["Il importe de distinguer les intérêts essentiels des positions de principe.","من المهم التمييز بين المصالح الأساسية والمواقف المبدئية."],["Le compte rendu doit restituer les accords sans masquer les différends persistants.","ينبغي أن ينقل المحضر الاتفاقات دون إخفاء الخلافات المستمرة."]
], [
["Un terrain d’entente désigne…",["une base commune permettant un accord","un lieu géographique de réunion uniquement","une décision imposée unilatéralement"],"une base commune permettant un accord","L’expression désigne les éléments sur lesquels les parties peuvent se rejoindre."],
["Désamorcer une tension consiste à…",["réduire le risque d’escalade","aggraver volontairement le conflit","ignorer les interlocuteurs"],"réduire le risque d’escalade","Le verbe évoque le fait de neutraliser une situation potentiellement explosive."],
["Un compromis acceptable suppose généralement…",["des ajustements mutuels","la victoire totale d’une seule partie","l’absence de toute discussion"],"des ajustements mutuels","Un compromis repose sur des concessions jugées supportables par les parties."],
["Un bon compte rendu de médiation doit…",["distinguer les accords obtenus et les désaccords restants","présenter les souhaits comme des décisions","effacer les réserves"],"distinguer les accords obtenus et les désaccords restants","La fidélité du compte rendu exige de séparer les résultats acquis des points encore ouverts."]
]),
L(45, "La rédaction d’un courriel professionnel délicat", [
["faire suite à","إشارة إلى / متابعة لـ"],["porter à votre attention","يلفت انتباهكم إلى"],["solliciter un arbitrage","يطلب حسم الخلاف"],["accuser réception","يؤكد الاستلام"],["un délai supplémentaire","مهلة إضافية"],["une relance courtoise","متابعة مهذبة"],["un malentendu","سوء فهم"],["rester à votre disposition","يبقى رهن إشارتكم"]
], [
["Je fais suite à notre échange du 12 mai concernant les pièces manquantes.","أتابع مراسلتنا بتاريخ 12 مايو بشأن المستندات الناقصة."],["Je me permets de porter à votre attention un écart dans la version transmise.","أسمح لنفسي بلفت انتباهكم إلى اختلاف في النسخة المرسلة."],["Nous vous remercions de nous accuser réception de ce message.","نشكركم على تأكيد استلام هذه الرسالة."],["Afin d’éviter tout malentendu, je vous propose de récapituler les points convenus.","تفادياً لأي سوء فهم، أقترح تلخيص النقاط المتفق عليها."]
], [
["Une relance courtoise doit…",["rappeler l’objet avec tact et précision","accuser le destinataire","menacer immédiatement"],"rappeler l’objet avec tact et précision","Une relance efficace reste claire, factuelle et respectueuse."],
["«Accuser réception» signifie…",["confirmer que le message ou document a été reçu","formuler une accusation","refuser un dossier"],"confirmer que le message ou document a été reçu","Il s’agit d’une formule administrative signifiant confirmer la réception."],
["Pour éviter un malentendu, il est utile de…",["reformuler les points convenus","multiplier les sous-entendus","omettre les décisions"],"reformuler les points convenus","La reformulation permet de vérifier que les interlocuteurs partagent la même compréhension."],
["«Je me permets de porter à votre attention» relève…",["d’un registre professionnel formel","d’un registre argotique","d’une conversation enfantine"],"d’un registre professionnel formel","La tournure atténuée convient à une communication professionnelle."]
])

);
})();