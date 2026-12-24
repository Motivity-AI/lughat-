(function () {
'use strict';

/* LUGHAT GLOBAL — Español A1
   Foundation batch 001–010. Each lesson includes vocabulary, contextual
   examples and four explained checks. Spanish remains unpublished. */
window.LESSONS_A1 = [];

const L = (n, t, w, s, c) => ({
  id: 'es-a1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

window.LESSONS_A1.push(
L(1, 'Saludos y presentaciones — التحيات والتعارف', [
  ['hola','مرحباً'], ['buenos días','صباح الخير'], ['buenas tardes','مساء الخير / طاب مساؤك'], ['buenas noches','مساء الخير / تصبح على خير'], ['adiós','وداعاً'], ['hasta luego','أراك لاحقاً'], ['por favor','من فضلك'], ['muchas gracias','شكراً جزيلاً']
], [
  ['Hola, me llamo Ana.','مرحباً، اسمي آنا.'], ['Buenos días, señor García.','صباح الخير، سيد غارسيا.'], ['Muchas gracias por tu ayuda.','شكراً جزيلاً على مساعدتك.'], ['Hasta luego, nos vemos mañana.','أراك لاحقاً، نلتقي غداً.']
], [
  ['«Hola» تعني…',['مرحباً','شكراً','إلى اللقاء'],'مرحباً','Hola هي التحية الإسبانية الشائعة عند اللقاء.'],
  ['ما العبارة المناسبة للصباح؟',['Buenos días','Buenas noches','Adiós'],'Buenos días','Buenos días تعني صباح الخير وتستخدم في الصباح.'],
  ['«Por favor» تعني…',['من فضلك','عفواً','غداً'],'من فضلك','Por favor تستخدم عند الطلب بأدب.'],
  ['«Hasta luego» تعني…',['أراك لاحقاً','صباح الخير','أنا جائع'],'أراك لاحقاً','Hasta luego عبارة وداع تعني أراك لاحقاً.']
]),
L(2, 'Presentarse y dar información personal — تقديم النفس والمعلومات الشخصية', [
  ['me llamo','اسمي'], ['¿cómo te llamas?','ما اسمك؟'], ['soy','أنا أكون / أنا'], ['tengo','لديّ / عمري'], ['mucho gusto','تشرفت بمعرفتك'], ['el apellido','اسم العائلة'], ['la ciudad','المدينة'], ['el país','البلد']
], [
  ['Me llamo Omar y soy de Sudán.','اسمي عمر وأنا من السودان.'], ['¿Cómo te llamas?','ما اسمك؟'], ['Tengo veinticinco años.','عمري خمسة وعشرون عاماً.'], ['Mucho gusto, señora López.','تشرفت بمعرفتك، سيدتي لوبيز.']
], [
  ['«Me llamo» تستخدم من أجل…',['ذكر الاسم','ذكر العمر','ذكر العنوان'],'ذكر الاسم','Me llamo تعني اسمي وتأتي بعدها تسمية الشخص.'],
  ['«¿Cómo te llamas?» تعني…',['ما اسمك؟','أين تسكن؟','كم عمرك؟'],'ما اسمك؟','السؤال يطلب اسم الشخص بطريقة غير رسمية.'],
  ['«Tengo veinte años» تعني…',['عمري عشرون عاماً','لدي عشرون كتاباً','أنا في العشرين من الشهر'],'عمري عشرون عاماً','في الإسبانية يُعبّر عن العمر بالفعل tener أي يملك.'],
  ['«Mucho gusto» تعني…',['تشرفت بمعرفتك','إلى اللقاء','من فضلك'],'تشرفت بمعرفتك','تقال عند التعارف لأول مرة.']
]),
L(3, 'El alfabeto, los números y los datos — الأبجدية والأرقام والبيانات', [
  ['el alfabeto','الأبجدية'], ['la letra','الحرف'], ['el número','الرقم'], ['cero','صفر'], ['uno','واحد'], ['diez','عشرة'], ['veinte','عشرون'], ['¿puedes repetir?','هل يمكنك الإعادة؟']
], [
  ['Mi número de teléfono empieza por cero.','رقم هاتفي يبدأ بصفر.'], ['¿Cómo se escribe tu apellido?','كيف يُكتب اسم عائلتك؟'], ['Mi dirección tiene el número veinte.','عنواني يحمل الرقم عشرين.'], ['¿Puedes repetir la última letra, por favor?','هل يمكنك إعادة الحرف الأخير من فضلك؟']
], [
  ['«Cero» تعني…',['صفر','واحد','عشرة'],'صفر','Cero هو الرقم صفر.'],
  ['«Veinte» تعني…',['عشرون','اثنا عشر','ثلاثون'],'عشرون','Veinte هو العدد 20.'],
  ['ما السؤال المناسب لطلب إعادة الكلام؟',['¿Puedes repetir?','¿Cuántos años tienes?','¿Dónde vives?'],'¿Puedes repetir?','هذه العبارة تطلب من المتحدث أن يعيد ما قاله.'],
  ['«La letra» تعني…',['الحرف','المدينة','الرقم'],'الحرف','Letra تعني حرفاً من حروف الأبجدية.']
]),
L(4, 'La familia y las relaciones — الأسرة والعلاقات', [
  ['la familia','الأسرة'], ['la madre','الأم'], ['el padre','الأب'], ['el hermano','الأخ'], ['la hermana','الأخت'], ['el hijo','الابن'], ['la hija','الابنة'], ['los padres','الوالدان']
], [
  ['Mi madre vive en Jartum.','أمي تعيش في الخرطوم.'], ['Tengo un hermano y dos hermanas.','لدي أخ واحد وأختان.'], ['Mis padres son amables.','والداي لطيفان.'], ['La hija de Sara estudia español.','ابنة سارة تدرس الإسبانية.']
], [
  ['«La madre» تعني…',['الأم','الأخت','الابنة'],'الأم','Madre هي الأم.'],
  ['«El hermano» تعني…',['الأخ','الأب','الابن'],'الأخ','Hermano هو الأخ، وhermana هي الأخت.'],
  ['«Los padres» تعني…',['الوالدان','الأبناء','الأصدقاء'],'الوالدان','Padres بصيغة الجمع تعني الأب والأم.'],
  ['«Tengo dos hermanas» تعني…',['لدي أختان','لدي أخوان','أنا أختان'],'لدي أختان','Hermanas جمع مؤنث ويعني الأخوات.']
]),
L(5, 'Los verbos regulares en -AR — الأفعال المنتظمة المنتهية بـ AR', [
  ['hablar','يتحدث'], ['trabajar','يعمل'], ['estudiar','يدرس'], ['escuchar','يستمع'], ['comprar','يشتري'], ['necesitar','يحتاج'], ['buscar','يبحث عن'], ['practicar','يتدرب / يمارس']
], [
  ['Yo hablo español en clase.','أنا أتحدث الإسبانية في الصف.'], ['Ella trabaja en una oficina.','هي تعمل في مكتب.'], ['Nosotros estudiamos cada día.','نحن ندرس كل يوم.'], ['¿Practicas español por la mañana?','هل تمارس الإسبانية في الصباح؟']
], [
  ['«Yo hablo» تعني…',['أنا أتحدث','هو يتحدث','نحن نتحدث'],'أنا أتحدث','مع yo ينتهي الفعل المنتظم -ar غالباً بـ o.'],
  ['اختر التصريف الصحيح: Ella ___ español.',['estudia','estudio','estudias'],'estudia','مع ella نستخدم صيغة الغائب المفرد وتنتهي هنا بـ a.'],
  ['«Trabajamos» تعني…',['نحن نعمل','أنا أعمل','هم يعملون'],'نحن نعمل','النهاية -amos تدل على nosotros في أفعال -ar.'],
  ['أي فعل يعني «يستمع»؟',['escuchar','comprar','buscar'],'escuchar','Escuchar هو الفعل الذي يعني يستمع.']
]),
L(6, 'Ser y estar: identidad y estado — الفعلان Ser وEstar للهوية والحالة', [
  ['ser','يكون للهوية والصفة الأساسية'], ['estar','يكون للحالة أو الموقع'], ['soy','أنا أكون (ser)'], ['eres','أنت تكون (ser)'], ['estoy','أنا أكون (estar)'], ['está','هو / هي يكون (estar)'], ['amable','لطيف'], ['cansado','متعب']
], [
  ['Soy estudiante.','أنا طالب.'], ['Ella es médica.','هي طبيبة.'], ['Estoy cansado hoy.','أنا متعب اليوم.'], ['El libro está en la mesa.','الكتاب على الطاولة.']
], [
  ['«Soy estudiante» تستخدم للتعبير عن…',['الهوية أو المهنة','الموقع المؤقت','الشعور بالتعب'],'الهوية أو المهنة','Ser يستخدم للتعريف بالهوية والمهنة.'],
  ['«Estoy cansado» تعني…',['أنا متعب','أنا طبيب','أنا من إسبانيا'],'أنا متعب','Estar يستخدم هنا لوصف حالة مؤقتة.'],
  ['اختر: El café ___ caliente.',['está','soy','eres'],'está','نستخدم estar لوصف حالة القهوة الحالية.'],
  ['«Ella es médica» تعني…',['هي طبيبة','هي في المكتب','هي متعبة'],'هي طبيبة','Es هو تصريف ser مع ella للتعريف بالمهنة.']
]),
L(7, 'Preguntas y negación — الأسئلة والنفي', [
  ['qué','ماذا / ما'], ['quién','من'], ['dónde','أين'], ['cuándo','متى'], ['por qué','لماذا'], ['cómo','كيف'], ['no','لا / أداة نفي'], ['porque','لأن']
], [
  ['¿Dónde vives?','أين تسكن؟'], ['¿Qué estudias?','ماذا تدرس؟'], ['No trabajo los domingos.','لا أعمل أيام الأحد.'], ['Estudio español porque me gusta.','أدرس الإسبانية لأنني أحبها.']
], [
  ['«Dónde» تستخدم للسؤال عن…',['المكان','السبب','الوقت'],'المكان','Dónde تعني أين وتطلب تحديد المكان.'],
  ['«Cuándo» تعني…',['متى','من','كيف'],'متى','Cuándo تستخدم للسؤال عن الزمن.'],
  ['كيف نقول «لا أعمل»؟',['No trabajo','Trabajo no','No trabaja'],'No trabajo','أداة النفي no تأتي قبل الفعل في الجملة البسيطة.'],
  ['«Porque» تعني…',['لأن','أين','ماذا'],'لأن','Porque تقدم سبباً أو تفسيراً.']
]),
L(8, 'La comida y el café — الطعام والمقهى', [
  ['el agua','الماء'], ['el café','القهوة'], ['el té','الشاي'], ['el pan','الخبز'], ['la leche','الحليب'], ['la fruta','الفاكهة'], ['la cuenta','الحساب'], ['tener hambre','يشعر بالجوع']
], [
  ['Quiero un café con leche, por favor.','أريد قهوة بالحليب من فضلك.'], ['Bebemos agua durante el almuerzo.','نشرب الماء أثناء الغداء.'], ['La fruta está fresca.','الفاكهة طازجة.'], ['¿Puede traer la cuenta?','هل يمكنك إحضار الحساب؟']
], [
  ['«La cuenta» في المطعم تعني…',['الحساب','القائمة','الطاولة'],'الحساب','Cuenta هي الفاتورة أو الحساب في المطعم.'],
  ['«Quiero un té» تعني…',['أريد شايًا','أريد خبزاً','أريد ماءً'],'أريد شايًا','Quiero تعني أريد، وté تعني الشاي.'],
  ['«Tener hambre» تعني…',['يشعر بالجوع','يشعر بالنعاس','يشعر بالبرد'],'يشعر بالجوع','التعبير الإسباني يستخدم tener مع hambre للتعبير عن الجوع.'],
  ['ما العبارة المهذبة لطلب الحساب؟',['¿Puede traer la cuenta?','¿Dónde está la escuela?','Me llamo Luis.'],'¿Puede traer la cuenta?','هذه صيغة مهذبة لطلب إحضار الحساب.']
]),
L(9, 'La ciudad y las direcciones — المدينة والاتجاهات', [
  ['la calle','الشارع'], ['la plaza','الساحة'], ['la estación','المحطة'], ['el banco','البنك'], ['el hospital','المستشفى'], ['a la derecha','إلى اليمين'], ['a la izquierda','إلى اليسار'], ['todo recto','إلى الأمام مباشرة']
], [
  ['El banco está cerca de la plaza.','البنك قريب من الساحة.'], ['Gira a la derecha en la calle Mayor.','انعطف يميناً في شارع مايور.'], ['La estación está a la izquierda.','المحطة على اليسار.'], ['Sigue todo recto hasta el hospital.','واصل السير مباشرة حتى المستشفى.']
], [
  ['«A la derecha» تعني…',['إلى اليمين','إلى اليسار','إلى الخلف'],'إلى اليمين','Derecha تعني اليمين.'],
  ['«La estación» تعني…',['المحطة','المستشفى','الساحة'],'المحطة','Estación قد تعني محطة قطار أو حافلات حسب السياق.'],
  ['«Todo recto» تعني…',['إلى الأمام مباشرة','انعطف يساراً','توقف هنا'],'إلى الأمام مباشرة','Todo recto تعني واصل السير في خط مستقيم.'],
  ['«Cerca de» تعني…',['بالقرب من','بعيداً عن','داخل'],'بالقرب من','Cerca de تستخدم لوصف القرب المكاني.']
]),
L(10, 'La rutina diaria — الروتين اليومي', [
  ['despertarse','يستيقظ'], ['levantarse','ينهض من السرير'], ['desayunar','يتناول الإفطار'], ['ir al trabajo','يذهب إلى العمل'], ['volver a casa','يعود إلى المنزل'], ['cenar','يتناول العشاء'], ['dormir','ينام'], ['todos los días','كل يوم']
], [
  ['Me despierto a las seis.','أستيقظ في السادسة.'], ['Desayunamos juntos por la mañana.','نتناول الإفطار معاً في الصباح.'], ['Vuelvo a casa a las cinco.','أعود إلى المنزل في الخامسة.'], ['Duermo ocho horas todos los días.','أنام ثماني ساعات كل يوم.']
], [
  ['«Desayunar» تعني…',['يتناول الإفطار','يتناول العشاء','يذهب إلى العمل'],'يتناول الإفطار','Desayunar هو تناول وجبة الإفطار.'],
  ['«Todos los días» تعني…',['كل يوم','كل أسبوع','كل شهر'],'كل يوم','Todos los días تعبير يدل على التكرار اليومي.'],
  ['«Vuelvo a casa» تعني…',['أعود إلى المنزل','أغادر المنزل','أستيقظ'],'أعود إلى المنزل','Volver تعني يعود، وvuelvo تصريفها مع yo.'],
  ['«Dormir» تعني…',['ينام','يأكل','يعمل'],'ينام','Dormir هو الفعل الإسباني الذي يعني ينام.']
]),

L(11, 'Ser, estar y tener — أفعال الكينونة والملكية الأساسية', [
  ['ser','يكون للهوية والصفة'], ['estar','يكون للحالة أو الموقع'], ['tener','يملك / لديه'], ['somos','نحن نكون (ser)'], ['están','هم يكونون (estar)'], ['tengo','لديّ'], ['tienes','لديك'], ['tienen','لديهم']
], [
  ['Somos amigos y vivimos cerca.','نحن أصدقاء ونسكن بالقرب من بعضنا.'], ['Mis llaves están en la mesa.','مفاتيحي على الطاولة.'], ['Tengo una pregunta.','لدي سؤال.'], ['¿Tienes tiempo esta tarde?','هل لديك وقت بعد ظهر اليوم؟']
], [
  ['«Tengo» تعني…',['لديّ','نحن نكون','هم يكونون'],'لديّ','Tengo هو تصريف tener مع yo.'],
  ['اختر: Nosotros ___ estudiantes.',['somos','estamos','tienen'],'somos','Ser يستخدم للتعريف بالهوية أو الصفة الأساسية.'],
  ['«Las llaves están aquí» تعني…',['المفاتيح هنا','المفاتيح جديدة','أريد مفاتيح'],'المفاتيح هنا','Están هو تصريف estar مع الجمع ويصف الموقع.'],
  ['«¿Tienes tiempo?» تعني…',['هل لديك وقت؟','هل أنت متعب؟','أين الوقت؟'],'هل لديك وقت؟','Tienes هو تصريف tener مع tú.']
]),
L(12, 'Artículos, género y plural — أدوات التعريف والتذكير والتأنيث والجمع', [
  ['el libro','الكتاب'], ['la casa','المنزل'], ['los libros','الكتب'], ['las casas','المنازل'], ['un amigo','صديق'], ['una amiga','صديقة'], ['unos zapatos','بعض الأحذية'], ['unas flores','بعض الزهور']
], [
  ['El libro está sobre la mesa.','الكتاب فوق الطاولة.'], ['Tengo una amiga de México.','لدي صديقة من المكسيك.'], ['Las casas son grandes.','المنازل كبيرة.'], ['Compramos unos zapatos nuevos.','اشترينا بعض الأحذية الجديدة.']
], [
  ['أداة التعريف المناسبة لكلمة «casa» هي…',['la','el','los'],'la','Casa اسم مؤنث مفرد، لذلك نستخدم la.'],
  ['جمع «el libro» هو…',['los libros','las libros','el libros'],'los libros','الأسماء المذكرة تأخذ los في الجمع.'],
  ['«Una amiga» تعني…',['صديقة','صديق','أصدقاء'],'صديقة','Una أداة نكرة مؤنثة مفردة.'],
  ['«Unas flores» تعني…',['بعض الزهور','زهرة واحدة','الكتب'],'بعض الزهور','Unas أداة نكرة مؤنثة للجمع.']
]),
L(13, 'Adjetivos y concordancia — الصفات والمطابقة', [
  ['grande','كبير'], ['pequeño','صغير (مذكر)'], ['pequeña','صغيرة (مؤنث)'], ['bonito','جميل (مذكر)'], ['bonita','جميلة (مؤنث)'], ['nuevo','جديد'], ['nueva','جديدة'], ['interesante','مثير للاهتمام']
], [
  ['Mi casa es pequeña pero bonita.','منزلي صغير لكنه جميل.'], ['Tenemos un coche nuevo.','لدينا سيارة جديدة.'], ['La película es interesante.','الفيلم ممتع.'], ['Los edificios son grandes.','المباني كبيرة.']
], [
  ['اختر الصفة المناسبة: una casa ___.',['bonita','bonito','bonitos'],'bonita','الصفة تطابق الاسم المؤنث casa.'],
  ['«Un coche nuevo» تعني…',['سيارة جديدة','منزل جديد','سيارات جديدة'],'سيارة جديدة','Coche مذكر مفرد، لذلك جاءت الصفة nuevo.'],
  ['أي صفة لا يتغير شكلها غالباً بين المذكر والمؤنث؟',['interesante','pequeño','bonito'],'interesante','Interesante تنتهي بـ e وتستخدم للمذكر والمؤنث.'],
  ['«Los edificios grandes» تعني…',['المباني الكبيرة','المبنى الصغير','البيوت الجميلة'],'المباني الكبيرة','Los edificios جمع مذكر، والصفة grandes توافقه في العدد.']
]),
L(14, 'Preposiciones básicas — حروف الجر الأساسية', [
  ['en','في / على'], ['de','من / لـ'], ['a','إلى'], ['con','مع'], ['sin','بدون'], ['para','من أجل'], ['desde','منذ / من'], ['hasta','حتى / إلى']
], [
  ['Vivo en Abu Dabi.','أعيش في أبوظبي.'], ['Este regalo es para ti.','هذه الهدية لك.'], ['Voy al trabajo con mi hermano.','أذهب إلى العمل مع أخي.'], ['La tienda abre desde las nueve hasta las seis.','يفتح المتجر من التاسعة حتى السادسة.']
], [
  ['«Con mi hermano» تعني…',['مع أخي','بدون أخي','من أخي'],'مع أخي','Con تعني مع.'],
  ['«Para ti» تعني…',['من أجلك / لك','منك','إلى الداخل'],'من أجلك / لك','Para تستخدم للدلالة على الغاية أو الجهة المستفيدة.'],
  ['«En Abu Dabi» تعني…',['في أبوظبي','إلى أبوظبي','من أبوظبي'],'في أبوظبي','En تستخدم للموقع أو المكان.'],
  ['«Desde… hasta…» تعني…',['من… حتى…','مع… وبدون…','قبل… وبعد…'],'من… حتى…','Desde تحدد نقطة البداية وhasta تحدد النهاية.']
]),
L(15, 'Los días, los meses y la fecha — أيام الأسبوع والشهور والتاريخ', [
  ['lunes','الاثنين'], ['martes','الثلاثاء'], ['miércoles','الأربعاء'], ['jueves','الخميس'], ['viernes','الجمعة'], ['sábado','السبت'], ['domingo','الأحد'], ['el mes','الشهر']
], [
  ['La reunión es el martes.','الاجتماع يوم الثلاثاء.'], ['Trabajo de lunes a viernes.','أعمل من الاثنين إلى الجمعة.'], ['Mi cumpleaños es en agosto.','عيد ميلادي في أغسطس.'], ['Hoy es miércoles, diez de junio.','اليوم الأربعاء، العاشر من يونيو.']
], [
  ['«Viernes» تعني…',['الجمعة','الأربعاء','الأحد'],'الجمعة','Viernes هو يوم الجمعة.'],
  ['«De lunes a viernes» تعني…',['من الاثنين إلى الجمعة','من السبت إلى الأحد','كل يوم'],'من الاثنين إلى الجمعة','De…a تحدد المدة من يوم إلى آخر.'],
  ['«El mes» تعني…',['الشهر','الأسبوع','السنة'],'الشهر','Mes هو الشهر.'],
  ['أي عبارة تعني «في أغسطس»؟',['en agosto','a agosto','con agosto'],'en agosto','أسماء الشهور تأتي عادة بعد en عند ذكر الشهر.']
]),
L(16, 'El tiempo y las estaciones — الطقس والفصول', [
  ['el tiempo','الطقس'], ['hace calor','الجو حار'], ['hace frío','الجو بارد'], ['llueve','تمطر'], ['hace viento','الجو عاصف'], ['el verano','الصيف'], ['el invierno','الشتاء'], ['la primavera','الربيع']
], [
  ['Hoy hace mucho calor.','الجو حار جداً اليوم.'], ['En invierno hace frío.','يكون الجو بارداً في الشتاء.'], ['Mañana llueve en la ciudad.','ستمطر غداً في المدينة.'], ['La primavera es mi estación favorita.','الربيع فصلي المفضل.']
], [
  ['«Hace frío» تعني…',['الجو بارد','الجو حار','تمطر'],'الجو بارد','Hace frío تعبير شائع لوصف الطقس البارد.'],
  ['«Llueve» تعني…',['تمطر','تشرق الشمس','تهب الرياح'],'تمطر','Llover هو فعل المطر، وllueve صيغة الغائب.'],
  ['«El verano» هو…',['الصيف','الشتاء','الربيع'],'الصيف','Verano تعني فصل الصيف.'],
  ['«Hace viento» تعني…',['الجو عاصف','الجو مشمس','الجو بارد جداً'],'الجو عاصف','Viento تعني الرياح.']
]),
L(17, 'Las compras y los precios — التسوق والأسعار', [
  ['¿cuánto cuesta?','كم سعره؟'], ['el precio','السعر'], ['barato','رخيص'], ['caro','غالي'], ['la tienda','المتجر'], ['el mercado','السوق'], ['pagar','يدفع'], ['en efectivo','نقداً']
], [
  ['¿Cuánto cuesta esta camisa?','كم سعر هذا القميص؟'], ['El mercado está abierto hoy.','السوق مفتوح اليوم.'], ['Prefiero pagar en efectivo.','أفضل الدفع نقداً.'], ['Estos zapatos son demasiado caros.','هذه الأحذية غالية جداً.']
], [
  ['«¿Cuánto cuesta?» تعني…',['كم سعره؟','أين المتجر؟','هل هو جديد؟'],'كم سعره؟','هذا السؤال يستخدم للاستفسار عن السعر.'],
  ['«Barato» تعني…',['رخيص','غالي','جميل'],'رخيص','Barato صفة للمذكر وتعني منخفض السعر.'],
  ['«En efectivo» تعني…',['نقداً','بالبطاقة','مجاناً'],'نقداً','Efectivo تعني الدفع بالنقد.'],
  ['«La tienda» تعني…',['المتجر','المحطة','المكتب'],'المتجر','Tienda هي المحل أو المتجر.']
]),
L(18, 'El transporte y los viajes — المواصلات والسفر', [
  ['el autobús','الحافلة'], ['el tren','القطار'], ['el avión','الطائرة'], ['el taxi','سيارة الأجرة'], ['el billete','التذكرة'], ['la estación','المحطة'], ['el aeropuerto','المطار'], ['viajar','يسافر']
], [
  ['Viajo a Madrid en tren.','أسافر إلى مدريد بالقطار.'], ['El autobús llega a las ocho.','تصل الحافلة في الثامنة.'], ['Necesito un billete de ida.','أحتاج إلى تذكرة ذهاب.'], ['El aeropuerto está lejos del centro.','المطار بعيد عن وسط المدينة.']
], [
  ['«El aeropuerto» تعني…',['المطار','المحطة','الفندق'],'المطار','Aeropuerto هو المطار.'],
  ['«El billete» تعني…',['التذكرة','الحقيبة','جواز السفر'],'التذكرة','Billete تعني تذكرة سفر أو دخول حسب السياق.'],
  ['«Viajar» تعني…',['يسافر','يشتري','ينتظر'],'يسافر','Viajar هو الفعل الذي يعني السفر.'],
  ['«En tren» تعني…',['بالقطار','بالحافلة','بالطائرة'],'بالقطار','En tren تعبير يستخدم لوسيلة النقل بالقطار.']
]),
L(19, 'Los gustos y el tiempo libre — الأذواق ووقت الفراغ', [
  ['gustar','يعجب / يحب'], ['me gusta','يعجبني'], ['me encanta','أحبه كثيراً'], ['leer','يقرأ'], ['bailar','يرقص'], ['nadar','يسبح'], ['la música','الموسيقى'], ['el tiempo libre','وقت الفراغ']
], [
  ['Me gusta leer por la noche.','أحب القراءة في الليل.'], ['A mi hermana le encanta bailar.','أختي تحب الرقص كثيراً.'], ['Nos gusta escuchar música.','نحب الاستماع إلى الموسيقى.'], ['¿Qué haces en tu tiempo libre?','ماذا تفعل في وقت فراغك؟']
], [
  ['«Me gusta leer» تعني…',['أحب القراءة','أحب السباحة','أحب الرقص'],'أحب القراءة','Me gusta يتبعها الفعل بالمصدر عند التعبير عن نشاط يعجبك.'],
  ['«Me encanta» تعني…',['أحبه كثيراً','لا أحبه','أحتاج إليه'],'أحبه كثيراً','Encantar تعبر عن إعجاب قوي.'],
  ['«Nadar» تعني…',['يسبح','يقرأ','يعمل'],'يسبح','Nadar هو الفعل الذي يعني السباحة.'],
  ['«El tiempo libre» تعني…',['وقت الفراغ','وقت العمل','الطقس'],'وقت الفراغ','Tiempo libre هو الوقت غير المخصص للعمل أو الدراسة.']
]),
L(20, 'Proyecto A1: una conversación completa — مشروع A1: محادثة متكاملة', [
  ['presentarse','يقدم نفسه'], ['dar información','يعطي معلومات'], ['hacer una pregunta','يطرح سؤالاً'], ['pedir ayuda','يطلب المساعدة'], ['expresar gustos','يعبر عن الأذواق'], ['describir un lugar','يصف مكاناً'], ['despedirse','يودع'], ['comprender','يفهم']
], [
  ['Hola, me llamo Elena y vivo en Sevilla.','مرحباً، اسمي إلينا وأعيش في إشبيلية.'], ['Trabajo en una tienda y estudio inglés por la tarde.','أعمل في متجر وأدرس الإنجليزية بعد الظهر.'], ['Me gusta viajar, pero hoy estoy en casa.','أحب السفر، لكنني اليوم في المنزل.'], ['Mucho gusto. ¡Hasta mañana!','تشرفت بمعرفتك. أراك غداً!']
], [
  ['ما العبارة التي تقدم الاسم والمكان؟',['Me llamo Elena y vivo en Sevilla','Tengo hambre','Hace frío'],'Me llamo Elena y vivo en Sevilla','الجملة تقدم الاسم ومكان السكن.'],
  ['«Estudio inglés por la tarde» تعني…',['أدرس الإنجليزية بعد الظهر','أعمل في الصباح','أسافر مساءً'],'أدرس الإنجليزية بعد الظهر','Por la tarde تعني في فترة بعد الظهر أو المساء المبكر.'],
  ['«Me gusta viajar» تعني…',['أحب السفر','أحب الطبخ','أحب النوم'],'أحب السفر','Gustar مع me expresa ما يعجب المتحدث.'],
  ['أي عبارة مناسبة لإنهاء المحادثة؟',['¡Hasta mañana!','¿Cuánto cuesta?','¿Dónde vives?'],'¡Hasta mañana!','Hasta mañana عبارة وداع تعني أراك غداً.']
])
,

L(21, 'Las profesiones y el trabajo — المهن والعمل', [
  ['el profesor','المعلم'], ['la médica','الطبيبة'], ['el ingeniero','المهندس'], ['la dependienta','البائعة'], ['el conductor','السائق'], ['la oficina','المكتب'], ['el hospital','المستشفى'], ['trabajar en','يعمل في']
], [
  ['Mi hermana es profesora de español.','أختي معلمة للغة الإسبانية.'], ['El ingeniero trabaja en una empresa.','المهندس يعمل في شركة.'], ['La médica está en el hospital.','الطبيبة في المستشفى.'], ['¿Dónde trabajas?','أين تعمل؟']
], [
  ['«El conductor» تعني…',['السائق','المعلم','الطبيب'],'السائق','Conductor هو الشخص الذي يقود مركبة.'],
  ['«La oficina» تعني…',['المكتب','المستشفى','المدرسة'],'المكتب','Oficina تعني مكان العمل أو المكتب.'],
  ['اختر: Mi padre ___ ingeniero.',['es','están','tengo'],'es','Ser يستخدم للتعريف بالمهنة.'],
  ['«¿Dónde trabajas?» تسأل عن…',['مكان العمل','العمر','الاسم'],'مكان العمل','Dónde تسأل عن المكان، وtrabajas تعني تعمل.']
]),
L(22, 'La casa y los muebles — المنزل والأثاث', [
  ['la habitación','الغرفة'], ['la cocina','المطبخ'], ['el dormitorio','غرفة النوم'], ['el baño','الحمام'], ['el salón','غرفة الجلوس'], ['la puerta','الباب'], ['la ventana','النافذة'], ['la silla','الكرسي']
], [
  ['La cocina es pequeña y luminosa.','المطبخ صغير ومضيء.'], ['Hay una silla junto a la ventana.','يوجد كرسي بجوار النافذة.'], ['Mi dormitorio tiene una cama grande.','غرفة نومي فيها سرير كبير.'], ['El baño está al lado del salón.','الحمام بجوار غرفة الجلوس.']
], [
  ['«La cocina» تعني…',['المطبخ','الحمام','النافذة'],'المطبخ','Cocina هي المطبخ.'],
  ['«La ventana» تعني…',['النافذة','الباب','الكرسي'],'النافذة','Ventana هي النافذة.'],
  ['«Al lado de» تعني…',['بجوار','بعيداً عن','فوق'],'بجوار','Al lado de تستخدم لتحديد شيء قريب بجانب شيء آخر.'],
  ['«El dormitorio» هو…',['غرفة النوم','غرفة الجلوس','المطبخ'],'غرفة النوم','Dormitorio هو المكان المخصص للنوم.']
]),
L(23, 'La ropa y los colores — الملابس والألوان', [
  ['la camisa','القميص'], ['los pantalones','السروال'], ['el vestido','الفستان'], ['los zapatos','الأحذية'], ['la chaqueta','السترة'], ['rojo','أحمر'], ['azul','أزرق'], ['negro','أسود']
], [
  ['Llevo una camisa blanca.','أرتدي قميصاً أبيض.'], ['Los zapatos negros son cómodos.','الأحذية السوداء مريحة.'], ['Ella compra un vestido rojo.','هي تشتري فستاناً أحمر.'], ['¿Te gusta esta chaqueta azul?','هل تعجبك هذه السترة الزرقاء؟']
], [
  ['«El vestido» تعني…',['الفستان','القميص','الحذاء'],'الفستان','Vestido هو الفستان.'],
  ['ما معنى «azul»؟',['أزرق','أحمر','أسود'],'أزرق','Azul هو اللون الأزرق.'],
  ['اختر: una camisa ___.',['roja','rojo','rojos'],'roja','Camisa اسم مؤنث، والصفة roja تطابقه.'],
  ['«Los pantalones» تعني…',['السروال / البنطال','السترة','الفستان'],'السروال / البنطال','Pantalones كلمة جمع تستخدم للبنطال.']
]),
L(24, 'Los verbos regulares en -ER e -IR — الأفعال المنتظمة المنتهية بـ ER وIR', [
  ['comer','يأكل'], ['beber','يشرب'], ['aprender','يتعلم'], ['vender','يبيع'], ['vivir','يعيش'], ['escribir','يكتب'], ['abrir','يفتح'], ['recibir','يستلم']
], [
  ['Como fruta todos los días.','آكل الفاكهة كل يوم.'], ['Bebemos agua después de correr.','نشرب الماء بعد الجري.'], ['Ellos viven en Valencia.','هم يعيشون في فالنسيا.'], ['Escribo un mensaje a mi amiga.','أكتب رسالة إلى صديقتي.']
], [
  ['«Comer» تعني…',['يأكل','يشرب','يكتب'],'يأكل','Comer هو الفعل الذي يعني يأكل.'],
  ['اختر: Nosotros ___ español.',['aprendemos','aprendo','aprenden'],'aprendemos','مع nosotros في أفعال -er نستخدم النهاية -emos.'],
  ['«Viven» تعني…',['هم يعيشون','أنا أعيش','أنت تعيش'],'هم يعيشون','Viven تصريف vivir مع ellos أو ellas.'],
  ['أي فعل يعني «يستلم»؟',['recibir','abrir','vender'],'recibir','Recibir يعني يستلم أو يتلقى.']
]),
L(25, 'Ir, venir y los lugares — الذهاب والإتيان والأماكن', [
  ['ir','يذهب'], ['venir','يأتي'], ['voy','أذهب'], ['vienes','تأتي'], ['vamos','نذهب'], ['vienen','يأتون'], ['el centro','وسط المدينة'], ['la universidad','الجامعة']
], [
  ['Voy al centro en autobús.','أذهب إلى وسط المدينة بالحافلة.'], ['¿Vienes a mi casa esta noche?','هل تأتي إلى منزلي هذه الليلة؟'], ['Vamos a la universidad por la mañana.','نذهب إلى الجامعة صباحاً.'], ['Mis amigos vienen mañana.','أصدقائي يأتون غداً.']
], [
  ['«Voy» تعني…',['أذهب','تأتي','يأتون'],'أذهب','Voy هو تصريف ir مع yo.'],
  ['«Vamos» تعني…',['نذهب','أذهب','يذهبون'],'نذهب','Vamos هو تصريف ir مع nosotros.'],
  ['«La universidad» تعني…',['الجامعة','المتجر','المحطة'],'الجامعة','Universidad هي الجامعة.'],
  ['«¿Vienes a mi casa?» تعني…',['هل تأتي إلى منزلي؟','هل أذهب إلى منزلك؟','هل تسكن هنا؟'],'هل تأتي إلى منزلي؟','Vienes هو تصريف venir مع tú.']
]),
L(26, 'La hora y los horarios — الساعة والمواعيد', [
  ['¿qué hora es?','كم الساعة؟'], ['es la una','الساعة الواحدة'], ['son las dos','الساعة الثانية'], ['y media','والنصف'], ['menos cuarto','إلا ربعاً'], ['por la mañana','في الصباح'], ['por la tarde','بعد الظهر'], ['a tiempo','في الوقت المحدد']
], [
  ['¿Qué hora es? Son las tres y media.','كم الساعة؟ إنها الثالثة والنصف.'], ['La clase empieza a las nueve.','يبدأ الدرس في التاسعة.'], ['Trabajo por la mañana y estudio por la tarde.','أعمل صباحاً وأدرس بعد الظهر.'], ['Llegamos a tiempo a la reunión.','وصلنا إلى الاجتماع في الوقت المحدد.']
], [
  ['«¿Qué hora es?» تعني…',['كم الساعة؟','ما التاريخ؟','أين المكان؟'],'كم الساعة؟','هذا السؤال يستخدم لمعرفة الوقت.'],
  ['«Y media» تعني…',['والنصف','إلا ربعاً','تماماً'],'والنصف','Media تعني نصف ساعة.'],
  ['«Por la mañana» تعني…',['في الصباح','في المساء','في الليل'],'في الصباح','Mañana تعني الصباح في هذا التعبير.'],
  ['«A tiempo» تعني…',['في الوقت المحدد','متأخراً','مبكراً جداً'],'في الوقت المحدد','A tiempo تعني في الموعد أو دون تأخير.']
]),
L(27, 'Verbos frecuentes: hacer, poder y querer — أفعال شائعة: يفعل ويستطيع ويريد', [
  ['hacer','يفعل / يصنع'], ['poder','يستطيع'], ['querer','يريد / يحب'], ['hago','أفعل'], ['puedo','أستطيع'], ['quiero','أريد'], ['¿puedo?','هل أستطيع؟'], ['¿quieres?','هل تريد؟']
], [
  ['Hago ejercicio tres veces por semana.','أمارس الرياضة ثلاث مرات في الأسبوع.'], ['¿Puedes ayudarme, por favor?','هل تستطيع مساعدتي من فضلك؟'], ['Quiero aprender español.','أريد تعلم الإسبانية.'], ['¿Quieres un café?','هل تريد قهوة؟']
], [
  ['«Quiero aprender» تعني…',['أريد أن أتعلم','أستطيع أن أتعلم','أنا أتعلم الآن'],'أريد أن أتعلم','Quiero هو تصريف querer مع yo ويعني أريد.'],
  ['«¿Puedes ayudarme?» تعني…',['هل تستطيع مساعدتي؟','هل تريد المغادرة؟','أين أساعدك؟'],'هل تستطيع مساعدتي؟','Puedes هو تصريف poder مع tú.'],
  ['«Hago ejercicio» تعني…',['أمارس الرياضة','أشاهد التلفاز','أذهب إلى العمل'],'أمارس الرياضة','Hacer ejercicio تعبير يعني ممارسة التمارين.'],
  ['اختر: Yo ___ un café.',['quiero','puedes','quiere'],'quiero','مع yo نستخدم quiero من الفعل querer.']
]),
L(28, 'El cuerpo y la salud básica — الجسم والصحة الأساسية', [
  ['la cabeza','الرأس'], ['la mano','اليد'], ['el brazo','الذراع'], ['la pierna','الساق'], ['el pie','القدم'], ['el médico','الطبيب'], ['me duele','يؤلمني'], ['estar enfermo','يكون مريضاً']
], [
  ['Me duele la cabeza.','رأسي يؤلمني.'], ['Tengo dolor en la pierna.','لدي ألم في الساق.'], ['Necesito hablar con el médico.','أحتاج إلى التحدث مع الطبيب.'], ['Mi hijo está enfermo hoy.','ابني مريض اليوم.']
], [
  ['«La cabeza» تعني…',['الرأس','اليد','القدم'],'الرأس','Cabeza هي الرأس.'],
  ['«Me duele» تستخدم للتعبير عن…',['الألم','الجوع','السعادة'],'الألم','Me duele تعني أن شيئاً يؤلم المتحدث.'],
  ['«El médico» تعني…',['الطبيب','المعلم','السائق'],'الطبيب','Médico هو الطبيب.'],
  ['«Está enfermo» تعني…',['هو مريض','هو سعيد','هو جائع'],'هو مريض','Estar enfermo يصف حالة المرض.']
]),
L(29, 'Invitaciones y planes sencillos — الدعوات والخطط البسيطة', [
  ['¿te gustaría?','هل ترغب؟'], ['vamos a…','هيا بنا إلى… / سوف…'], ['esta noche','هذه الليلة'], ['mañana','غداً'], ['el fin de semana','عطلة نهاية الأسبوع'], ['aceptar','يقبل'], ['rechazar','يرفض'], ['quizás','ربما']
], [
  ['¿Te gustaría cenar conmigo?','هل ترغب في تناول العشاء معي؟'], ['Vamos a visitar el museo mañana.','سنزور المتحف غداً.'], ['Quizás voy al parque el fin de semana.','ربما أذهب إلى الحديقة في عطلة نهاية الأسبوع.'], ['Gracias por la invitación, pero no puedo.','شكراً على الدعوة، لكنني لا أستطيع.']
], [
  ['«Esta noche» تعني…',['هذه الليلة','غداً صباحاً','الأسبوع القادم'],'هذه الليلة','Esta noche تشير إلى مساء اليوم أو ليلته.'],
  ['«Vamos a visitar» تعني…',['سنزور','زرنا','لا نريد الزيارة'],'سنزور','Vamos a مع المصدر تستخدم للتعبير عن خطة مستقبلية قريبة.'],
  ['«Quizás» تعني…',['ربما','بالتأكيد','أبداً'],'ربما','Quizás تعبر عن احتمال أو عدم يقين.'],
  ['أي عبارة ترفض الدعوة بأدب؟',['Gracias, pero no puedo','Sí, por supuesto','Me encanta'],'Gracias, pero no puedo','شكر الشخص ثم الاعتذار صيغة مهذبة لرفض الدعوة.']
]),
L(30, 'Proyecto A1: mi vida y mis planes — مشروع A1: حياتي وخططي', [
  ['la experiencia','التجربة'], ['la presentación','التقديم'], ['la información personal','المعلومات الشخصية'], ['la actividad','النشاط'], ['la preferencia','التفضيل'], ['el horario','الجدول الزمني'], ['el destino','الوجهة'], ['el plan','الخطة']
], [
  ['Me llamo Nadia, soy de Sudán y vivo en Abu Dabi.','اسمي نادية، أنا من السودان وأعيش في أبوظبي.'], ['Trabajo por la mañana y estudio español por la tarde.','أعمل صباحاً وأدرس الإسبانية بعد الظهر.'], ['Me gusta viajar y quiero visitar España.','أحب السفر وأريد زيارة إسبانيا.'], ['El sábado voy al centro con mis amigos.','يوم السبت أذهب إلى وسط المدينة مع أصدقائي.']
], [
  ['أي جملة تقدم معلومات شخصية؟',['Me llamo Nadia y vivo en Abu Dabi','Hace frío hoy','La cuenta, por favor'],'Me llamo Nadia y vivo en Abu Dabi','الجملة تقدم الاسم ومكان السكن.'],
  ['«Quiero visitar España» تعني…',['أريد زيارة إسبانيا','أعيش في إسبانيا','لا أحب إسبانيا'],'أريد زيارة إسبانيا','Quiero + المصدر يعبر عن الرغبة في فعل شيء.'],
  ['«Por la tarde» تعني…',['بعد الظهر','في الصباح','في منتصف الليل'],'بعد الظهر','Por la tarde تستخدم لفترة بعد الظهر.'],
  ['«El sábado voy al centro» تعني…',['يوم السبت أذهب إلى وسط المدينة','يوم الأحد أعمل في المكتب','غداً أعود إلى المنزل'],'يوم السبت أذهب إلى وسط المدينة','Voy هو تصريف ir مع yo، وal centro تعني إلى وسط المدينة.']
])
,

L(31, 'El aula y el aprendizaje — الصف والتعلم', [
  ['el aula','الصف الدراسي'], ['el cuaderno','الدفتر'], ['el lápiz','قلم الرصاص'], ['la pizarra','السبورة'], ['la pregunta','السؤال'], ['la respuesta','الإجابة'], ['la tarea','الواجب'], ['el examen','الاختبار']
], [
  ['El profesor escribe una palabra en la pizarra.','يكتب المعلم كلمة على السبورة.'], ['Tengo un cuaderno nuevo.','لدي دفتر جديد.'], ['La tarea es fácil.','الواجب سهل.'], ['¿Puedes repetir la pregunta?','هل يمكنك إعادة السؤال؟']
], [
  ['«La pizarra» تعني…',['السبورة','الدفتر','القلم'],'السبورة','Pizarra هي السبورة التي يكتب عليها المعلم.'],
  ['«El examen» تعني…',['الاختبار','الواجب','الإجابة'],'الاختبار','Examen هو الاختبار أو الامتحان.'],
  ['«La respuesta» تعني…',['الإجابة','السؤال','الصف'],'الإجابة','Respuesta هي الإجابة، أما pregunta فهي السؤال.'],
  ['«La tarea» تعني…',['الواجب','السبورة','الكتاب'],'الواجب','Tarea تعني الواجب أو المهمة الدراسية.']
]),
L(32, 'La frecuencia y los hábitos — التكرار والعادات', [
  ['siempre','دائماً'], ['a menudo','غالباً'], ['a veces','أحياناً'], ['casi nunca','نادراً جداً'], ['nunca','أبداً'], ['temprano','مبكراً'], ['tarde','متأخراً / بعد الظهر'], ['después','بعد ذلك']
], [
  ['Siempre desayuno en casa.','أتناول الإفطار دائماً في المنزل.'], ['A menudo camino al trabajo.','غالباً أمشي إلى العمل.'], ['A veces estudio por la noche.','أحياناً أدرس في الليل.'], ['Nunca llego tarde a clase.','لا أتأخر أبداً عن الصف.']
], [
  ['«Siempre» تعني…',['دائماً','أحياناً','أبداً'],'دائماً','Siempre تدل على التكرار الدائم.'],
  ['«A veces» تعني…',['أحياناً','غالباً','مبكراً'],'أحياناً','A veces تعني في بعض الأوقات.'],
  ['«Nunca» تعني…',['أبداً','دائماً','بعد ذلك'],'أبداً','Nunca تنفي حدوث الفعل في أي وقت.'],
  ['«Temprano» تعني…',['مبكراً','متأخراً','نادراً'],'مبكراً','Temprano تعني في وقت مبكر.']
]),
L(33, 'Los alimentos y las cantidades — الأطعمة والكميات', [
  ['el arroz','الأرز'], ['las verduras','الخضروات'], ['la carne','اللحم'], ['el pescado','السمك'], ['un kilo de','كيلوغرام من'], ['un litro de','لتر من'], ['una botella de','زجاجة من'], ['un paquete de','عبوة من']
], [
  ['Quiero un kilo de arroz.','أريد كيلوغراماً من الأرز.'], ['Compramos verduras frescas.','نشتري خضروات طازجة.'], ['Necesito una botella de agua.','أحتاج إلى زجاجة ماء.'], ['¿Tiene un paquete de café?','هل لديك عبوة قهوة؟']
], [
  ['«Un kilo de arroz» تعني…',['كيلوغرام من الأرز','لتر من الأرز','زجاجة أرز'],'كيلوغرام من الأرز','Kilo وحدة وزن وتأتي بعدها de ثم اسم المادة.'],
  ['«Las verduras» تعني…',['الخضروات','الفواكه','اللحوم'],'الخضروات','Verduras تعني الخضروات.'],
  ['«Un litro de leche» تعني…',['لتر من الحليب','كيلوغرام من الحليب','زجاجة ماء'],'لتر من الحليب','Litro وحدة قياس حجم.'],
  ['«El pescado» تعني…',['السمك','اللحم','الأرز'],'السمك','Pescado هو السمك كطعام.']
]),
L(34, 'Los servicios del barrio — خدمات الحي', [
  ['la farmacia','الصيدلية'], ['el supermercado','السوبرماركت'], ['la biblioteca','المكتبة'], ['la oficina de correos','مكتب البريد'], ['la peluquería','صالون الحلاقة'], ['el parque','الحديقة'], ['cerca','قريب'], ['lejos','بعيد']
], [
  ['La farmacia está cerca del supermercado.','الصيدلية قريبة من السوبرماركت.'], ['Leo en la biblioteca los sábados.','أقرأ في المكتبة أيام السبت.'], ['La oficina de correos está lejos.','مكتب البريد بعيد.'], ['Los niños juegan en el parque.','الأطفال يلعبون في الحديقة.']
], [
  ['«La farmacia» تعني…',['الصيدلية','المكتبة','الحديقة'],'الصيدلية','Farmacia هي الصيدلية.'],
  ['«Lejos» تعني…',['بعيد','قريب','مفتوح'],'بعيد','Lejos عكس cerca.'],
  ['«La oficina de correos» هي…',['مكتب البريد','المستشفى','المتجر'],'مكتب البريد','Correos تعني البريد، والعبارة هي مكتب البريد.'],
  ['«Cerca del supermercado» تعني…',['بالقرب من السوبرماركت','داخل السوبرماركت','بعيداً عن السوبرماركت'],'بالقرب من السوبرماركت','Cerca de تعني بالقرب من، وdel اختصار de + el.']
]),
L(35, 'El teléfono y la comunicación digital — الهاتف والتواصل الرقمي', [
  ['el teléfono móvil','الهاتف المحمول'], ['llamar','يتصل'], ['enviar','يرسل'], ['el mensaje','الرسالة'], ['el correo electrónico','البريد الإلكتروني'], ['la pantalla','الشاشة'], ['la contraseña','كلمة المرور'], ['cargar el teléfono','يشحن الهاتف']
], [
  ['Te envío un mensaje ahora.','سأرسل لك رسالة الآن.'], ['Mi teléfono móvil está en la mesa.','هاتفي المحمول على الطاولة.'], ['Necesito cargar el teléfono.','أحتاج إلى شحن الهاتف.'], ['¿Puedes llamar a Ana?','هل يمكنك الاتصال بآنا؟']
], [
  ['«Enviar» تعني…',['يرسل','يتصل','يشحن'],'يرسل','Enviar هو الفعل الذي يعني يرسل.'],
  ['«La contraseña» تعني…',['كلمة المرور','الشاشة','الرسالة'],'كلمة المرور','Contraseña هي كلمة المرور المستخدمة للدخول.'],
  ['«Cargar el teléfono» تعني…',['يشحن الهاتف','يطفئ الهاتف','يشتري الهاتف'],'يشحن الهاتف','Cargar تعني يشحن عند الحديث عن بطارية الهاتف.'],
  ['«El correo electrónico» هو…',['البريد الإلكتروني','البريد الورقي فقط','رقم الهاتف'],'البريد الإلكتروني','Correo electrónico هو البريد عبر الإنترنت.']
]),
L(36, 'Las emociones y los estados — المشاعر والحالات', [
  ['contento','سعيد (مذكر)'], ['contenta','سعيدة (مؤنث)'], ['triste','حزين'], ['preocupado','قلق'], ['ocupado','مشغول'], ['libre','متفرغ / حر'], ['tranquilo','هادئ'], ['nervioso','متوتر']
], [
  ['Estoy contenta porque hoy es viernes.','أنا سعيدة لأن اليوم الجمعة.'], ['Mi hermano está ocupado ahora.','أخي مشغول الآن.'], ['¿Estás preocupado por el examen?','هل أنت قلق بشأن الاختبار؟'], ['Estamos tranquilos en casa.','نحن هادئون في المنزل.']
], [
  ['«Estoy contento» تعني…',['أنا سعيد','أنا مشغول','أنا مريض'],'أنا سعيد','Contento صفة تصف شعور المتحدث المذكر.'],
  ['«Ocupado» تعني…',['مشغول','متفرغ','حزين'],'مشغول','Ocupado تعني أن الشخص لديه ما يشغله.'],
  ['«Triste» تعني…',['حزين','سعيد','هادئ'],'حزين','Triste تعني حزين وتستخدم للمذكر والمؤنث.'],
  ['اختر: Mi hermana está ___.',['contenta','contento','contentos'],'contenta','الصفة تطابق hermana وهي مؤنث مفرد.']
]),
L(37, 'Las tareas de casa — الأعمال المنزلية', [
  ['limpiar','ينظف'], ['cocinar','يطبخ'], ['lavar','يغسل'], ['ordenar','يرتب'], ['abrir','يفتح'], ['cerrar','يغلق'], ['sacar la basura','يخرج القمامة'], ['poner la mesa','يجهز المائدة']
], [
  ['Limpio mi habitación los sábados.','أنظف غرفتي أيام السبت.'], ['Mi padre cocina la cena.','أبي يطبخ العشاء.'], ['¿Puedes poner la mesa?','هل يمكنك تجهيز المائدة؟'], ['Cerramos la puerta por la noche.','نغلق الباب في الليل.']
], [
  ['«Limpiar» تعني…',['ينظف','يطبخ','يغسل'],'ينظف','Limpiar هو الفعل الذي يعني التنظيف.'],
  ['«Sacar la basura» تعني…',['يخرج القمامة','يغسل الملابس','يرتب الغرفة'],'يخرج القمامة','Sacar تعني يخرج، وbasura تعني القمامة.'],
  ['«Poner la mesa» تعني…',['يجهز المائدة','يغلق النافذة','ينظف الأرض'],'يجهز المائدة','التعبير يعني وضع الأطباق والأدوات استعداداً للطعام.'],
  ['«Abrir» هو عكس…',['cerrar','lavar','cocinar'],'cerrar','Abrir تعني يفتح، وعكسها cerrar أي يغلق.']
]),
L(38, 'Demostrativos y objetos cotidianos — أسماء الإشارة والأشياء اليومية', [
  ['este','هذا (مذكر)'], ['esta','هذه (مؤنث)'], ['estos','هؤلاء / هذه (جمع مذكر)'], ['estas','هذه (جمع مؤنث)'], ['eso','ذلك / هذا الشيء'], ['la llave','المفتاح'], ['la mochila','الحقيبة المدرسية'], ['el reloj','الساعة']
], [
  ['Este libro es interesante.','هذا الكتاب مثير للاهتمام.'], ['Esta mochila es nueva.','هذه الحقيبة جديدة.'], ['¿Cuánto cuestan estos zapatos?','كم سعر هذه الأحذية؟'], ['Estas llaves son de mi madre.','هذه المفاتيح تخص أمي.']
], [
  ['«Esta» تستخدم مع اسم…',['مؤنث مفرد','مذكر مفرد','مذكر جمع'],'مؤنث مفرد','Esta اسم إشارة مؤنث مفرد.'],
  ['اختر: ___ reloj es nuevo.',['Este','Esta','Estas'],'Este','Reloj اسم مذكر مفرد، لذلك نستخدم este.'],
  ['«La llave» تعني…',['المفتاح','الحقيبة','الساعة'],'المفتاح','Llave هي المفتاح.'],
  ['«Estos zapatos» تعني…',['هذه الأحذية','هذا الحذاء','هذه الحقيبة'],'هذه الأحذية','Estos تستخدم مع اسم مذكر جمع مثل zapatos.']
]),
L(39, 'La ropa según el tiempo — الملابس بحسب الطقس', [
  ['el abrigo','المعطف'], ['el paraguas','المظلة'], ['la camiseta','القميص الخفيف'], ['los calcetines','الجوارب'], ['las botas','الأحذية الطويلة'], ['ponerse','يرتدي'], ['quitarse','يخلع'], ['porque','لأن']
], [
  ['Me pongo el abrigo porque hace frío.','أرتدي المعطف لأن الجو بارد.'], ['Lleva un paraguas porque llueve.','يحمل مظلة لأن المطر يهطل.'], ['Me quito las botas en casa.','أخلع الحذاء الطويل في المنزل.'], ['En verano usamos camisetas ligeras.','في الصيف نرتدي قمصاناً خفيفة.']
], [
  ['«El abrigo» تعني…',['المعطف','المظلة','الجوارب'],'المعطف','Abrigo هو المعطف الذي يلبس في البرد.'],
  ['«Ponerse» تعني…',['يرتدي','يخلع','يغسل'],'يرتدي','Ponerse يستخدم للتعبير عن ارتداء الملابس.'],
  ['«Me quito las botas» تعني…',['أخلع الحذاء الطويل','أرتدي المعطف','أشتري الجوارب'],'أخلع الحذاء الطويل','Quitarse يعني خلع ما يرتديه الشخص.'],
  ['«El paraguas» هو…',['المظلة','المعطف','القميص'],'المظلة','Paraguas هي المظلة التي تحمي من المطر.']
]),
L(40, 'Proyecto A1: comunicarme en situaciones cotidianas — مشروع A1: التواصل في المواقف اليومية', [
  ['resolver una situación','يحل موقفاً'], ['pedir información','يطلب معلومات'], ['explicar una necesidad','يوضح حاجة'], ['describir una rutina','يصف روتيناً'], ['hacer una compra','يقوم بعملية شراء'], ['dar una dirección','يعطي عنواناً'], ['expresar una emoción','يعبر عن شعور'], ['mantener una conversación','يحافظ على محادثة']
], [
  ['Buenos días, necesito una botella de agua y un kilo de arroz.','صباح الخير، أحتاج إلى زجاجة ماء وكيلوغرام من الأرز.'], ['La farmacia está cerca del parque, a la derecha.','الصيدلية قريبة من الحديقة، إلى اليمين.'], ['Estoy un poco cansado, pero quiero estudiar español.','أنا متعب قليلاً، لكنني أريد دراسة الإسبانية.'], ['Gracias por la información. ¡Hasta luego!','شكراً على المعلومات. أراك لاحقاً!']
], [
  ['ما العبارة المناسبة لطلب معلومات؟',['¿Puede ayudarme, por favor?','Tengo una camisa azul','Son las tres'],'¿Puede ayudarme, por favor?','هذه صيغة مهذبة لطلب المساعدة أو المعلومات.'],
  ['«Un kilo de arroz» تستخدم عند…',['شراء كمية من الطعام','السؤال عن الوقت','وصف المشاعر'],'شراء كمية من الطعام','Kilo وحدة وزن تستخدم عند التسوق.'],
  ['Si la farmacia está a la derecha, ¿hacia dónde debes girar?',['إلى اليمين','إلى اليسار','إلى الأمام'],'إلى اليمين','Derecha تعني اليمين.'],
  ['أي عبارة تنهي المحادثة بأدب؟',['Gracias por la información. ¡Hasta luego!','¿Cuánto cuesta?','Estoy en casa.'],'Gracias por la información. ¡Hasta luego!','الشكر ثم الوداع طريقة مناسبة لإنهاء محادثة يومية.']
])
,

L(41, 'La ubicación y las posiciones — الموقع والمواضع', [
  ['delante de','أمام'], ['detrás de','خلف'], ['encima de','فوق'], ['debajo de','تحت'], ['entre','بين'], ['enfrente de','مقابل'], ['dentro de','داخل'], ['fuera de','خارج']
], [
  ['El coche está delante de la casa.','السيارة أمام المنزل.'], ['El gato duerme debajo de la mesa.','القطة تنام تحت الطاولة.'], ['La farmacia está enfrente del banco.','الصيدلية مقابل البنك.'], ['Las llaves están dentro del bolso.','المفاتيح داخل الحقيبة.']
], [
  ['«Debajo de» تعني…',['تحت','فوق','أمام'],'تحت','Debajo de تحدد موقع شيء أسفل شيء آخر.'],
  ['«Enfrente de» تعني…',['مقابل','خلف','داخل'],'مقابل','Enfrente de تصف موقعاً في الجهة المقابلة.'],
  ['«Delante de» تعني…',['أمام','بين','خارج'],'أمام','Delante de تعني في مقدمة شيء.'],
  ['«Dentro de» تعني…',['داخل','خارج','فوق'],'داخل','Dentro de تستخدم للدلالة على الوجود في الداخل.']
]),
L(42, 'Los meses y las celebraciones — الشهور والمناسبات', [
  ['enero','يناير'], ['febrero','فبراير'], ['marzo','مارس'], ['abril','أبريل'], ['mayo','مايو'], ['junio','يونيو'], ['julio','يوليو'], ['diciembre','ديسمبر']
], [
  ['El curso empieza en enero.','تبدأ الدورة في يناير.'], ['Mi cumpleaños es en marzo.','عيد ميلادي في مارس.'], ['En julio visitamos a nuestra familia.','في يوليو نزور أسرتنا.'], ['La fiesta es el veinte de diciembre.','الحفلة في العشرين من ديسمبر.']
], [
  ['«Enero» تعني…',['يناير','يونيو','ديسمبر'],'يناير','Enero هو الشهر الأول من السنة.'],
  ['«Junio» تعني…',['يونيو','يوليو','مارس'],'يونيو','Junio هو الشهر السادس.'],
  ['أي عبارة تعني «في مارس»؟',['en marzo','a marzo','con marzo'],'en marzo','نستخدم en قبل اسم الشهر لتحديد موعد في ذلك الشهر.'],
  ['«La fiesta» تعني…',['الحفلة','الدورة','العائلة'],'الحفلة','Fiesta تعني حفلة أو مناسبة احتفالية.']
]),
L(43, 'Describir a las personas — وصف الأشخاص', [
  ['alto','طويل القامة'], ['bajo','قصير القامة'], ['joven','شاب'], ['mayor','كبير السن'], ['el pelo','الشعر'], ['los ojos','العينان'], ['llevar gafas','يرتدي نظارات'], ['simpático','ودود']
], [
  ['Mi hermano es alto y simpático.','أخي طويل وودود.'], ['Mi abuela tiene el pelo blanco.','جدتي شعرها أبيض.'], ['La profesora lleva gafas.','المعلمة ترتدي نظارات.'], ['Los niños tienen los ojos marrones.','عيون الأطفال بنية.']
], [
  ['«Alto» تصف شخصاً…',['طويل القامة','قصير القامة','متعباً'],'طويل القامة','Alto تصف الطول.'],
  ['«El pelo» تعني…',['الشعر','العينين','النظارات'],'الشعر','Pelo تعني الشعر.'],
  ['«Lleva gafas» تعني…',['يرتدي نظارات','لديه شعر أبيض','هو طويل'],'يرتدي نظارات','Llevar gafas تعبير يعني ارتداء النظارات.'],
  ['«Simpático» تعني…',['ودود / لطيف','حزين','مشغول'],'ودود / لطيف','Simpático صفة إيجابية لوصف شخصية محبوبة.']
]),
L(44, 'Las acciones personales — الأفعال الشخصية اليومية', [
  ['ducharse','يستحم'], ['vestirse','يرتدي ملابسه'], ['peinarse','يمشط شعره'], ['afeitarse','يحلق ذقنه'], ['acostarse','يذهب إلى الفراش'], ['despertarse','يستيقظ'], ['lavarse','يغتسل / يغسل نفسه'], ['prepararse','يستعد']
], [
  ['Me ducho por la mañana.','أستحم في الصباح.'], ['Ella se viste antes del desayuno.','هي ترتدي ملابسها قبل الإفطار.'], ['Nos acostamos a las diez.','نذهب إلى الفراش في العاشرة.'], ['Mi padre se afeita todos los días.','أبي يحلق ذقنه كل يوم.']
], [
  ['«Ducharse» تعني…',['يستحم','يمشط شعره','يستيقظ'],'يستحم','Ducharse فعل انعكاسي يعني الاستحمام.'],
  ['«Se viste» تعني…',['يرتدي ملابسه','يخلع ملابسه','يذهب للعمل'],'يرتدي ملابسه','Vestirse تعني ارتداء الملابس.'],
  ['«Acostarse» تعني…',['يذهب إلى الفراش','يتناول الإفطار','يستحم'],'يذهب إلى الفراش','Acostarse هو الذهاب إلى السرير للنوم.'],
  ['اختر: Yo ___ por la mañana.',['me peino','se peina','te peinas'],'me peino','مع yo نستخدم الضمير me في الفعل الانعكاسي.']
]),
L(45, 'Pedir ayuda con cortesía — طلب المساعدة بأدب', [
  ['perdón','عذراً'], ['disculpe','اعذرني (رسمي)'], ['lo siento','أنا آسف'], ['¿puede ayudarme?','هل يمكنك مساعدتي؟'], ['necesito','أحتاج'], ['claro','بالتأكيد'], ['por supuesto','بالطبع'], ['no hay problema','لا توجد مشكلة']
], [
  ['Disculpe, ¿puede ayudarme?','اعذرني، هل يمكنك مساعدتي؟'], ['Lo siento, no entiendo la pregunta.','أنا آسف، لا أفهم السؤال.'], ['Necesito información sobre el autobús.','أحتاج إلى معلومات عن الحافلة.'], ['Claro, no hay problema.','بالتأكيد، لا توجد مشكلة.']
], [
  ['«Disculpe» تستخدم عادةً…',['للاعتذار أو لفت الانتباه بأدب','للتعبير عن الجوع','لإنهاء الطعام'],'للاعتذار أو لفت الانتباه بأدب','Disculpe صيغة مهذبة ورسمية للاعتذار أو بدء الحديث.'],
  ['«Lo siento» تعني…',['أنا آسف','بالطبع','شكراً'],'أنا آسف','Lo siento تعبير للاعتذار أو إظهار الأسف.'],
  ['«Por supuesto» تعني…',['بالطبع','ربما','أبداً'],'بالطبع','Por supuesto تعني بالتأكيد أو بالطبع.'],
  ['«¿Puede ayudarme?» تعني…',['هل يمكنك مساعدتي؟','هل تستطيع الذهاب؟','هل تريد القهوة؟'],'هل يمكنك مساعدتي؟','Puede صيغة رسمية من poder مع usted.']
]),
L(46, 'En el hotel — في الفندق', [
  ['el hotel','الفندق'], ['la recepción','الاستقبال'], ['la habitación','الغرفة'], ['la reserva','الحجز'], ['la llave','المفتاح'], ['el desayuno','الإفطار'], ['una noche','ليلة واحدة'], ['el pasaporte','جواز السفر']
], [
  ['Tengo una reserva para dos noches.','لدي حجز لليلتين.'], ['La recepción está a la derecha.','مكتب الاستقبال على اليمين.'], ['Aquí tiene mi pasaporte.','تفضل جواز سفري.'], ['¿El desayuno está incluido?','هل الإفطار مشمول؟']
], [
  ['«La reserva» تعني…',['الحجز','المفتاح','الإفطار'],'الحجز','Reserva تعني حجزاً مسبقاً.'],
  ['«La recepción» في الفندق هي…',['مكتب الاستقبال','غرفة النوم','المطعم'],'مكتب الاستقبال','Recepción هي منطقة استقبال النزلاء.'],
  ['«Una noche» تعني…',['ليلة واحدة','أسبوع واحد','شهر واحد'],'ليلة واحدة','Noche تعني ليلة.'],
  ['«¿El desayuno está incluido?» تسأل عن…',['هل الإفطار مشمول؟','أين المطار؟','كم سعر التذكرة؟'],'هل الإفطار مشمول؟','Incluido تعني مشمولاً ضمن السعر أو الخدمة.']
]),
L(47, 'Los números grandes y el dinero — الأعداد الكبيرة والمال', [
  ['cien','مئة'], ['doscientos','مئتان'], ['quinientos','خمسمئة'], ['mil','ألف'], ['el dinero','المال'], ['el euro','اليورو'], ['la moneda','العملة المعدنية'], ['el cambio','الباقي / الصرف']
], [
  ['El libro cuesta cien euros.','سعر الكتاب مئة يورو.'], ['Tengo quinientos pesos.','لدي خمسمئة بيزو.'], ['¿Tiene cambio de veinte euros?','هل لديك صرف لعشرين يورو؟'], ['El billete cuesta mil pesos.','سعر التذكرة ألف بيزو.']
], [
  ['«Cien» تعني…',['مئة','ألف','خمسمئة'],'مئة','Cien هو العدد 100.'],
  ['«Mil» تعني…',['ألف','مئة','مئتان'],'ألف','Mil هو العدد 1000.'],
  ['«El dinero» تعني…',['المال','الوقت','الطعام'],'المال','Dinero تعني المال.'],
  ['«El cambio» في المتجر قد يعني…',['الباقي النقدي','الحقيبة','السعر الأصلي'],'الباقي النقدي','Cambio قد تعني الباقي الذي يعيده البائع بعد الدفع.']
]),
L(48, 'Conectores sencillos — أدوات الربط البسيطة', [
  ['y','و'], ['pero','لكن'], ['también','أيضاً'], ['tampoco','ولا أيضاً'], ['primero','أولاً'], ['luego','ثم'], ['finalmente','أخيراً'], ['entonces','إذن / عندئذ']
], [
  ['Estudio español y trabajo por la tarde.','أدرس الإسبانية وأعمل بعد الظهر.'], ['Quiero salir, pero estoy cansado.','أريد الخروج، لكنني متعب.'], ['Primero desayuno y luego voy al trabajo.','أولاً أتناول الإفطار ثم أذهب إلى العمل.'], ['No tengo coche y tampoco tengo bicicleta.','ليس لدي سيارة ولا دراجة أيضاً.']
], [
  ['«Pero» تعني…',['لكن','و','أخيراً'],'لكن','Pero تستخدم للربط مع معنى الاستدراك أو التضاد.'],
  ['«Luego» تعني…',['ثم','أولاً','أبداً'],'ثم','Luego ترتب حدثاً يأتي بعد حدث آخر.'],
  ['«También» تعني…',['أيضاً','ولا أيضاً','لكن'],'أيضاً','También تضيف معلومة مشابهة.'],
  ['«Primero» تعني…',['أولاً','أخيراً','بعد ذلك'],'أولاً','Primero تستخدم لبدء ترتيب الخطوات.']
]),
L(49, 'Organizar una salida — تنظيم نزهة أو لقاء', [
  ['quedar','يتفق على لقاء'], ['el sábado','يوم السبت'], ['a las seis','في السادسة'], ['el restaurante','المطعم'], ['el cine','السينما'], ['la entrada','التذكرة / المدخل'], ['confirmar','يؤكد'], ['cambiar el plan','يغير الخطة']
], [
  ['¿Quedamos el sábado a las seis?','هل نلتقي يوم السبت في السادسة؟'], ['Podemos cenar en un restaurante.','يمكننا تناول العشاء في مطعم.'], ['Tengo dos entradas para el cine.','لدي تذكرتان للسينما.'], ['Te llamo para confirmar el plan.','سأتصل بك لتأكيد الخطة.']
], [
  ['«Quedar» في هذا السياق تعني…',['يتفق على لقاء','يشتري','يستيقظ'],'يتفق على لقاء','Quedar se utiliza para acordar una cita o encuentro.'],
  ['«A las seis» تعني…',['في السادسة','بعد السادسة','ست مرات'],'في السادسة','A las + hora تستخدم لتحديد موعد.'],
  ['«La entrada» قد تعني…',['التذكرة','المطبخ','الحقيبة'],'التذكرة','Entrada قد تعني تذكرة الدخول أو المدخل حسب السياق.'],
  ['«Confirmar» تعني…',['يؤكد','يرفض','ينسى'],'يؤكد','Confirmar تعني تأكيد الموعد أو المعلومة.']
]),
L(50, 'Proyecto A1: una jornada completa — مشروع A1: يوم كامل', [
  ['organizar el día','ينظم اليوم'], ['describir actividades','يصف الأنشطة'], ['indicar la hora','يحدد الوقت'], ['hablar de preferencias','يتحدث عن التفضيلات'], ['pedir un servicio','يطلب خدمة'], ['explicar una ubicación','يوضح موقعاً'], ['resolver una necesidad','يلبي حاجة'], ['cerrar una conversación','ينهي محادثة']
], [
  ['Me despierto temprano, desayuno y voy al trabajo.','أستيقظ مبكراً، وأتناول الإفطار، وأذهب إلى العمل.'], ['A las dos compro comida en el supermercado.','في الثانية أشتري الطعام من السوبرماركت.'], ['Por la tarde estudio español y después llamo a mi hermana.','بعد الظهر أدرس الإسبانية ثم أتصل بأختي.'], ['Por la noche ceno con mis amigos y vuelvo a casa.','في الليل أتناول العشاء مع أصدقائي وأعود إلى المنزل.']
], [
  ['أي عبارة ترتب أحداث اليوم؟',['Me despierto, desayuno y voy al trabajo','¿Cuánto cuesta?','La ventana es azul'],'Me despierto, desayuno y voy al trabajo','تسرد الجملة أنشطة متتابعة في الروتين اليومي.'],
  ['«A las dos» تعني…',['في الثانية','في الثانية عشرة','بعد الظهر دائماً'],'في الثانية','A las dos تحدد الساعة الثانية.'],
  ['«Después» تعني…',['بعد ذلك','قبل ذلك','أبداً'],'بعد ذلك','Después تستخدم لترتيب حدث يأتي لاحقاً.'],
  ['ما العبارة المناسبة لإنهاء حديث مهذب؟',['Muchas gracias. Hasta luego.','¿Dónde está el baño?','Quiero un kilo de arroz.'],'Muchas gracias. Hasta luego.','الشكر ثم الوداع صيغة مناسبة لإنهاء محادثة.']
])
,

L(51, 'En el restaurante — في المطعم', [
  ['el menú','قائمة الطعام'], ['el camarero','النادل'], ['la mesa','الطاولة'], ['el plato','الطبق'], ['la sopa','الحساء'], ['el postre','الحلوى'], ['reservar una mesa','يحجز طاولة'], ['la propina','الإكرامية']
], [
  ['¿Podemos reservar una mesa para dos?','هل يمكننا حجز طاولة لشخصين؟'], ['El camarero trae el menú.','النادل يحضر قائمة الطعام.'], ['Quiero sopa y pescado, por favor.','أريد حساءً وسمكاً من فضلك.'], ['El postre está delicioso.','الحلوى لذيذة.']
], [
  ['«El menú» تعني…',['قائمة الطعام','الحساب','المطبخ'],'قائمة الطعام','Menú هي قائمة الأطعمة والمشروبات المتاحة.'],
  ['«Reservar una mesa» تعني…',['يحجز طاولة','يدفع الحساب','يطلب الحلوى'],'يحجز طاولة','Reservar تعني يحجز، وmesa تعني طاولة.'],
  ['«El camarero» هو…',['النادل','الطاهي','الزبون'],'النادل','Camarero هو الشخص الذي يقدم الخدمة في المطعم.'],
  ['«El postre» تعني…',['الحلوى','الحساء','الطبق الرئيسي'],'الحلوى','Postre هي الحلوى التي تؤكل غالباً بعد الوجبة.']
]),
L(52, 'En la estación de tren — في محطة القطار', [
  ['el andén','رصيف القطار'], ['la salida','المغادرة'], ['la llegada','الوصول'], ['el horario','جدول المواعيد'], ['el retraso','التأخير'], ['el equipaje','الأمتعة'], ['de ida','ذهاب فقط'], ['de ida y vuelta','ذهاب وعودة']
], [
  ['El tren sale del andén número tres.','ينطلق القطار من الرصيف رقم ثلاثة.'], ['La llegada está prevista para las cinco.','من المتوقع الوصول في الخامسة.'], ['Hay un retraso de veinte minutos.','هناك تأخير لمدة عشرين دقيقة.'], ['Necesito un billete de ida y vuelta.','أحتاج إلى تذكرة ذهاب وعودة.']
], [
  ['«El andén» يعني…',['رصيف القطار','المطار','الحقيبة'],'رصيف القطار','Andén هو الرصيف الذي يصعد منه المسافرون إلى القطار.'],
  ['«La llegada» تعني…',['الوصول','المغادرة','التأخير'],'الوصول','Llegada هي الوصول، وعكسها salida أي المغادرة.'],
  ['«De ida y vuelta» تعني…',['ذهاب وعودة','ذهاب فقط','رحلة بلا تذكرة'],'ذهاب وعودة','التعبير يصف تذكرة للذهاب والعودة.'],
  ['«El retraso» تعني…',['التأخير','الوصول','جدول المواعيد'],'التأخير','Retraso يعني التأخير عن الوقت المحدد.']
]),
L(53, 'Cruzar la ciudad — عبور المدينة واتباع الاتجاهات', [
  ['cruzar','يعبر'], ['girar','ينعطف'], ['la esquina','الزاوية'], ['el semáforo','إشارة المرور'], ['el puente','الجسر'], ['la manzana','مربع سكني'], ['el mapa','الخريطة'], ['seguir','يتابع / يواصل']
], [
  ['Cruza la calle en el semáforo.','اعبر الشارع عند إشارة المرور.'], ['Gira a la izquierda en la esquina.','انعطف يساراً عند الزاوية.'], ['El puente está después del parque.','الجسر بعد الحديقة.'], ['Sigue dos manzanas y verás el banco.','واصل السير مربعين وسترى البنك.']
], [
  ['«Cruzar» تعني…',['يعبر','ينعطف','ينتظر'],'يعبر','Cruzar تعني الانتقال من جانب إلى الجانب الآخر.'],
  ['«El semáforo» هو…',['إشارة المرور','الجسر','الخريطة'],'إشارة المرور','Semáforo هو جهاز تنظيم المرور عند التقاطعات.'],
  ['«La esquina» تعني…',['الزاوية','المحطة','الساحة'],'الزاوية','Esquina هي زاوية الشارع أو المبنى.'],
  ['«Sigue» في الاتجاهات تعني…',['واصل السير','توقف','ارجع'],'واصل السير','Sigue هو أمر غير رسمي من seguir أي يواصل.']
]),
L(54, 'Una visita al médico — زيارة الطبيب', [
  ['la cita','الموعد'], ['la fiebre','الحمى'], ['el dolor','الألم'], ['el síntoma','العَرَض'], ['el medicamento','الدواء'], ['descansar','يرتاح'], ['la receta','الوصفة الطبية'], ['me siento mal','أشعر أنني لست بخير']
], [
  ['Tengo una cita con el médico a las diez.','لدي موعد مع الطبيب في العاشرة.'], ['Me duele la garganta y tengo fiebre.','حلقي يؤلمني ولدي حمى.'], ['El médico escribe una receta.','الطبيب يكتب وصفة طبية.'], ['Necesito descansar hoy.','أحتاج إلى الراحة اليوم.']
], [
  ['«La fiebre» تعني…',['الحمى','الألم','الوصفة'],'الحمى','Fiebre هي ارتفاع درجة حرارة الجسم.'],
  ['«La cita» تعني…',['الموعد','الدواء','الطبيب'],'الموعد','Cita تعني موعداً محدداً.'],
  ['«Me siento mal» تعني…',['أشعر أنني لست بخير','أشعر بالجوع','أنا سعيد'],'أشعر أنني لست بخير','Sentirse mal تعبير عن الشعور بالتعب أو المرض.'],
  ['«La receta» في العيادة هي…',['الوصفة الطبية','الفاتورة','بطاقة الهوية'],'الوصفة الطبية','Receta هي الوصفة التي يكتبها الطبيب للدواء.']
]),
L(55, 'Instrucciones en clase — التعليمات في الصف', [
  ['escuchar','يستمع'], ['leer','يقرأ'], ['escribir','يكتب'], ['repetir','يكرر'], ['comprender','يفهم'], ['hablar despacio','يتحدث ببطء'], ['abrir el libro','يفتح الكتاب'], ['cerrar el cuaderno','يغلق الدفتر']
], [
  ['Escucha y repite la frase.','استمع وكرر العبارة.'], ['Lee el texto en voz alta.','اقرأ النص بصوت مرتفع.'], ['Escribe tu nombre en el cuaderno.','اكتب اسمك في الدفتر.'], ['¿Puede hablar más despacio, por favor?','هل يمكنك التحدث ببطء أكثر من فضلك؟']
], [
  ['«Repetir» تعني…',['يكرر','يقرأ','يكتب'],'يكرر','Repetir تعني قول أو فعل الشيء مرة أخرى.'],
  ['«En voz alta» تعني…',['بصوت مرتفع','بصمت','بسرعة'],'بصوت مرتفع','Voz alta تعني صوتاً مسموعاً وواضحاً.'],
  ['«Hablar despacio» تعني…',['يتحدث ببطء','يتحدث بصوت عالٍ','يكتب ببطء'],'يتحدث ببطء','Despacio تعني ببطء.'],
  ['«Comprender» تعني…',['يفهم','يستمع فقط','يكرر'],'يفهم','Comprender مرادف للفعل entender ويعني يفهم.']
]),
L(56, 'Los deportes y el ejercicio — الرياضة والتمارين', [
  ['el fútbol','كرة القدم'], ['el baloncesto','كرة السلة'], ['la natación','السباحة'], ['correr','يجري'], ['caminar','يمشي'], ['el equipo','الفريق'], ['el partido','المباراة'], ['entrenar','يتدرب']
], [
  ['Juego al fútbol los viernes.','ألعب كرة القدم أيام الجمعة.'], ['Mi equipo tiene un partido mañana.','لفريقي مباراة غداً.'], ['Me gusta caminar por el parque.','أحب المشي في الحديقة.'], ['Entrenamos dos veces por semana.','نتدرب مرتين في الأسبوع.']
], [
  ['«El baloncesto» تعني…',['كرة السلة','كرة القدم','السباحة'],'كرة السلة','Baloncesto هي كرة السلة.'],
  ['«Correr» تعني…',['يجري','يمشي','يسبح'],'يجري','Correr هو الجري.'],
  ['«El equipo» تعني…',['الفريق','الملعب','المدرب'],'الفريق','Equipo تعني فريقاً رياضياً أو مجموعة عمل.'],
  ['«Entrenar» تعني…',['يتدرب','يفوز','يستريح'],'يتدرب','Entrenar هو ممارسة التدريب لتحسين الأداء.']
]),
L(57, 'El fin de semana — عطلة نهاية الأسبوع', [
  ['el fin de semana','عطلة نهاية الأسبوع'], ['visitar','يزور'], ['quedarse en casa','يبقى في المنزل'], ['salir con amigos','يخرج مع الأصدقاء'], ['la playa','الشاطئ'], ['el museo','المتحف'], ['hacer una excursión','يقوم برحلة قصيرة'], ['descansar','يرتاح']
], [
  ['El sábado visitamos a nuestros amigos.','يوم السبت نزور أصدقاءنا.'], ['El domingo me quedo en casa y descanso.','يوم الأحد أبقى في المنزل وأرتاح.'], ['Vamos a la playa si hace buen tiempo.','نذهب إلى الشاطئ إذا كان الطقس جيداً.'], ['Quiero visitar el museo este fin de semana.','أريد زيارة المتحف في عطلة نهاية الأسبوع.']
], [
  ['«Quedarse en casa» تعني…',['يبقى في المنزل','يخرج مع الأصدقاء','يزور المتحف'],'يبقى في المنزل','Quedarse en casa تعني عدم الخروج والبقاء في المنزل.'],
  ['«La playa» تعني…',['الشاطئ','المتحف','الحديقة'],'الشاطئ','Playa هي الشاطئ.'],
  ['«Hacer una excursión» تعني…',['يقوم برحلة قصيرة','ينظف المنزل','يذهب إلى العمل'],'يقوم برحلة قصيرة','Excursión تعني رحلة أو نزهة قصيرة.'],
  ['«Este fin de semana» تعني…',['عطلة نهاية الأسبوع هذه','الأسبوع الماضي','كل صباح'],'عطلة نهاية الأسبوع هذه','Este تشير إلى عطلة نهاية الأسبوع الحالية أو القادمة حسب السياق.']
]),
L(58, 'La casa y la convivencia — المنزل والتعايش', [
  ['compartir','يشارك'], ['el vecino','الجار'], ['la vecina','الجارة'], ['el alquiler','الإيجار'], ['la habitación libre','الغرفة الشاغرة'], ['el ruido','الضجيج'], ['ayudar','يساعد'], ['vivir juntos','يعيشون معاً']
], [
  ['Comparto el piso con dos amigos.','أشارك الشقة مع صديقين.'], ['Mi vecina es muy amable.','جارتي لطيفة جداً.'], ['El alquiler incluye el agua.','الإيجار يشمل الماء.'], ['¿Puedes ayudarme a limpiar la cocina?','هل يمكنك مساعدتي في تنظيف المطبخ؟']
], [
  ['«El vecino» تعني…',['الجار','المالك','الضيف'],'الجار','Vecino هو الشخص الذي يسكن بالقرب منك.'],
  ['«El alquiler» تعني…',['الإيجار','الضجيج','المفتاح'],'الإيجار','Alquiler هو المبلغ المدفوع مقابل السكن أو الاستعمال.'],
  ['«Compartir» تعني…',['يشارك','يغلق','ينتقل'],'يشارك','Compartir تعني تقاسم شيء مع الآخرين.'],
  ['«El ruido» تعني…',['الضجيج','الهدوء','المساعدة'],'الضجيج','Ruido هو الصوت المرتفع أو غير المرغوب فيه.']
]),
L(59, 'Invitar y responder — الدعوة والرد عليها', [
  ['te invito','أدعوك'], ['¿vienes conmigo?','هل تأتي معي؟'], ['me encantaría','يسعدني ذلك'], ['lo siento, no puedo','آسف، لا أستطيع'], ['quizá otro día','ربما في يوم آخر'], ['de acuerdo','موافق'], ['qué buena idea','يا لها من فكرة جيدة'], ['gracias por invitarme','شكراً على دعوتي']
], [
  ['Te invito a cenar el viernes.','أدعوك إلى العشاء يوم الجمعة.'], ['Me encantaría ir al cine contigo.','يسعدني الذهاب إلى السينما معك.'], ['Lo siento, no puedo esta noche.','آسف، لا أستطيع هذه الليلة.'], ['De acuerdo, nos vemos a las siete.','موافق، نلتقي في السابعة.']
], [
  ['«Me encantaría» تعني…',['يسعدني ذلك كثيراً','لا أستطيع','ربما غداً'],'يسعدني ذلك كثيراً','Me encantaría تعبير مهذب لقبول فكرة أو دعوة بحماس.'],
  ['«De acuerdo» تعني…',['موافق','آسف','وداعاً'],'موافق','De acuerdo تستخدم للموافقة.'],
  ['«Quizá otro día» تعني…',['ربما في يوم آخر','اليوم بالتأكيد','كل يوم'],'ربما في يوم آخر','Quizá تعبر عن الاحتمال وotro día تعني يوماً آخر.'],
  ['«Gracias por invitarme» تعني…',['شكراً على دعوتي','أدعوك غداً','أين نلتقي؟'],'شكراً على دعوتي','Invitar تعني يدعو، وpor invitarme تعني على دعوتي.']
]),
L(60, 'Capstone A1: comunicarme con confianza — ختام A1: التواصل بثقة', [
  ['iniciar una conversación','يبدأ محادثة'], ['presentar a alguien','يقدم شخصاً'], ['pedir una aclaración','يطلب توضيحاً'], ['describir una experiencia','يصف تجربة'], ['hacer una sugerencia','يقدم اقتراحاً'], ['aceptar una invitación','يقبل دعوة'], ['expresar una necesidad','يعبر عن حاجة'], ['despedirse cordialmente','يودع بود']
], [
  ['Hola, soy Karim. Te presento a mi amiga Elena.','مرحباً، أنا كريم. أقدم لك صديقتي إلينا.'], ['¿Puedes explicar otra vez cómo llegar a la estación?','هل يمكنك شرح كيفية الوصول إلى المحطة مرة أخرى؟'], ['Me gustaría ir al museo, pero primero necesito comprar un billete.','أود الذهاب إلى المتحف، لكنني أحتاج أولاً إلى شراء تذكرة.'], ['Muchas gracias por tu ayuda. ¡Que tengas un buen día!','شكراً جزيلاً على مساعدتك. أتمنى لك يوماً سعيداً!']
], [
  ['«Te presento a mi amiga» تعني…',['أقدم لك صديقتي','أزور صديقتي','أتصل بصديقتي'],'أقدم لك صديقتي','Presentar a alguien تعني تعريف شخص بشخص آخر.'],
  ['«Pedir una aclaración» تعني…',['يطلب توضيحاً','يطلب الطعام','يغير الموعد'],'يطلب توضيحاً','Aclaración هي توضيح معلومة غير مفهومة.'],
  ['«Me gustaría ir» تعني…',['أود الذهاب','ذهبت بالفعل','لا أريد الذهاب'],'أود الذهاب','Me gustaría صيغة مهذبة للتعبير عن الرغبة.'],
  ['أي عبارة ختامية مهذبة؟',['Muchas gracias. ¡Que tengas un buen día!','¿Cuánto cuesta?','Estoy en la estación.'],'Muchas gracias. ¡Que tengas un buen día!','الشكر وتمني يوم سعيد طريقة ودودة لإنهاء الحديث.']
])
,

L(61, 'En el aeropuerto — في المطار', [
  ['el aeropuerto','المطار'], ['el vuelo','الرحلة الجوية'], ['la puerta de embarque','بوابة الصعود'], ['la tarjeta de embarque','بطاقة الصعود'], ['la maleta','الحقيبة'], ['el control de seguridad','التفتيش الأمني'], ['despegar','تقلع الطائرة'], ['aterrizar','تهبط الطائرة']
], [
  ['Mi vuelo sale a las nueve.','رحلتي الجوية تغادر في التاسعة.'], ['La puerta de embarque es la número doce.','بوابة الصعود رقم اثني عشر.'], ['Tengo una maleta pequeña.','لدي حقيبة صغيرة.'], ['El avión aterriza a tiempo.','تهبط الطائرة في الوقت المحدد.']
], [
  ['«La puerta de embarque» تعني…',['بوابة الصعود','باب المنزل','مكتب الاستقبال'],'بوابة الصعود','هي البوابة التي يصعد منها المسافرون إلى الطائرة.'],
  ['«La tarjeta de embarque» تعني…',['بطاقة الصعود','جواز السفر','تذكرة القطار'],'بطاقة الصعود','Tarjeta de embarque هي بطاقة الصعود إلى الطائرة.'],
  ['«Despegar» تعني…',['تقلع الطائرة','تهبط الطائرة','تتوقف الطائرة'],'تقلع الطائرة','Despegar هو الإقلاع، وعكسه aterrizar أي يهبط.'],
  ['«La maleta» تعني…',['الحقيبة','البوابة','الطائرة'],'الحقيبة','Maleta هي حقيبة السفر.']
]),
L(62, 'Los aparatos de casa — الأجهزة المنزلية', [
  ['el frigorífico','الثلاجة'], ['la lavadora','الغسالة'], ['el horno','الفرن'], ['la televisión','التلفاز'], ['el ventilador','المروحة'], ['el aire acondicionado','مكيف الهواء'], ['encender','يشغل'], ['apagar','يطفئ']
], [
  ['La leche está en el frigorífico.','الحليب في الثلاجة.'], ['Uso la lavadora los domingos.','أستخدم الغسالة أيام الأحد.'], ['¿Puedes encender el ventilador?','هل يمكنك تشغيل المروحة؟'], ['Apaga la televisión, por favor.','أطفئ التلفاز من فضلك.']
], [
  ['«La lavadora» تعني…',['الغسالة','الثلاجة','المروحة'],'الغسالة','Lavadora هي الغسالة.'],
  ['«El horno» تعني…',['الفرن','التلفاز','المكيف'],'الفرن','Horno هو الفرن.'],
  ['«Encender» تعني…',['يشغل','يطفئ','ينظف'],'يشغل','Encender تعني تشغيل جهاز، وعكسها apagar.'],
  ['«Apagar la televisión» تعني…',['يطفئ التلفاز','يشغل التلفاز','يشاهد التلفاز'],'يطفئ التلفاز','Apagar تعني إطفاء الجهاز.']
]),
L(63, 'Cocinar en casa — الطبخ في المنزل', [
  ['cortar','يقطع'], ['hervir','يغلي'], ['freír','يقلي'], ['mezclar','يخلط'], ['la receta','الوصفة'], ['los ingredientes','المكونات'], ['la sartén','المقلاة'], ['la olla','القدر']
], [
  ['Corto las verduras para la sopa.','أقطع الخضروات للحساء.'], ['Hervimos el agua en una olla.','نغلي الماء في قدر.'], ['Mezcla los ingredientes en un bol.','اخلط المكونات في وعاء.'], ['Esta receta es muy fácil.','هذه الوصفة سهلة جداً.']
], [
  ['«Cortar» تعني…',['يقطع','يخلط','يغلي'],'يقطع','Cortar هو الفعل الذي يعني القطع.'],
  ['«Hervir» تعني…',['يغلي','يقلي','يخبز'],'يغلي','Hervir تعني جعل السائل يصل إلى الغليان.'],
  ['«Los ingredientes» تعني…',['المكونات','الأدوات','الأطباق'],'المكونات','Ingredientes هي المواد المستخدمة في إعداد الطعام.'],
  ['«La sartén» هي…',['المقلاة','القدر','الفرن'],'المقلاة','Sartén هي المقلاة المستخدمة للقلي.']
]),
L(64, 'Las comidas del día — وجبات اليوم', [
  ['el desayuno','الإفطار'], ['el almuerzo','الغداء'], ['la merienda','وجبة خفيفة بعد الظهر'], ['la cena','العشاء'], ['tener sed','يشعر بالعطش'], ['tener hambre','يشعر بالجوع'], ['dulce','حلو'], ['salado','مالح']
], [
  ['Desayuno pan y queso.','أتناول الخبز والجبن في الإفطار.'], ['El almuerzo es a la una.','الغداء في الواحدة.'], ['Tomamos fruta en la merienda.','نتناول الفاكهة في الوجبة الخفيفة.'], ['No quiero comida salada.','لا أريد طعاماً مالحاً.']
], [
  ['«El almuerzo» تعني…',['الغداء','الإفطار','العشاء'],'الغداء','Almuerzo هي وجبة منتصف اليوم.'],
  ['«La merienda» تعني…',['وجبة خفيفة بعد الظهر','وجبة العشاء','وجبة الصباح فقط'],'وجبة خفيفة بعد الظهر','Merienda وجبة خفيفة غالباً بين الغداء والعشاء.'],
  ['«Tener sed» تعني…',['يشعر بالعطش','يشعر بالجوع','يشعر بالبرد'],'يشعر بالعطش','Sed تعني العطش ويستخدم معها الفعل tener.'],
  ['«Salado» تعني…',['مالح','حلو','حامض'],'مالح','Salado تصف الطعام ذي الطعم المالح.']
]),
L(65, 'Los planes de vacaciones — خطط العطلة', [
  ['las vacaciones','العطلة'], ['el viaje','الرحلة'], ['la maleta','الحقيبة'], ['la reserva','الحجز'], ['la montaña','الجبل'], ['el mar','البحر'], ['visitar un lugar','يزور مكاناً'], ['hacer fotos','يلتقط صوراً']
], [
  ['En agosto tenemos vacaciones.','لدينا عطلة في أغسطس.'], ['Quiero viajar a la montaña.','أريد السفر إلى الجبل.'], ['Hacemos fotos cerca del mar.','نلتقط صوراً بالقرب من البحر.'], ['La reserva del hotel está confirmada.','حجز الفندق مؤكد.']
], [
  ['«Las vacaciones» تعني…',['العطلة','الرحلة اليومية','العمل'],'العطلة','Vacaciones تعني فترة الإجازة أو العطلة.'],
  ['«La montaña» تعني…',['الجبل','البحر','المدينة'],'الجبل','Montaña هي الجبل.'],
  ['«Hacer fotos» تعني…',['يلتقط صوراً','يحجز غرفة','يحزم حقيبة'],'يلتقط صوراً','Hacer fotos تعبير يعني التقاط الصور.'],
  ['«El viaje» تعني…',['الرحلة','الحقيبة','الحجز'],'الرحلة','Viaje هو السفر أو الرحلة.']
]),
L(66, 'Comparaciones sencillas — المقارنات البسيطة', [
  ['más… que','أكثر… من'], ['menos… que','أقل… من'], ['tan… como','بقدر… مثل'], ['mejor','أفضل'], ['peor','أسوأ'], ['más grande','أكبر'], ['más pequeño','أصغر'], ['el mismo','نفس الشيء (مذكر)']
], [
  ['Mi casa es más grande que tu casa.','منزلي أكبر من منزلك.'], ['Este libro es menos caro que aquel.','هذا الكتاب أقل سعراً من ذاك.'], ['Ana es tan alta como María.','آنا بطول ماريا نفسه.'], ['Hoy estoy mejor que ayer.','أنا اليوم أفضل من الأمس.']
], [
  ['«Más… que» تستخدم للمقارنة بمعنى…',['أكثر… من','أقل… من','مساوٍ لـ'],'أكثر… من','Más…que تبين أن الصفة أو الكمية أكبر.'],
  ['«Menos… que» تعني…',['أقل… من','أكثر… من','أفضل من'],'أقل… من','Menos…que تستخدم للمقارنة بدرجة أقل.'],
  ['«Tan… como» تعني…',['بقدر… مثل','أكثر من','أقل من'],'بقدر… مثل','Tan…como تفيد المساواة في الصفة.'],
  ['«Mejor» تعني…',['أفضل','أسوأ','أكبر'],'أفضل','Mejor هي صيغة تفضيل غير منتظمة وتعني أفضل.']
]),
L(67, 'Las estaciones y el clima durante el año — الفصول والطقس خلال السنة', [
  ['el otoño','الخريف'], ['la estación','الفصل'], ['soleado','مشمس'], ['nublado','غائم'], ['húmedo','رطب'], ['seco','جاف'], ['la temperatura','درجة الحرارة'], ['la lluvia','المطر']
], [
  ['En otoño hace viento y llueve.','في الخريف تهب الرياح وتهطل الأمطار.'], ['Hoy está nublado, pero no hace frío.','الجو غائم اليوم لكنه ليس بارداً.'], ['La temperatura es de treinta grados.','درجة الحرارة ثلاثون درجة.'], ['El clima es seco en esta región.','المناخ جاف في هذه المنطقة.']
], [
  ['«El otoño» هو…',['الخريف','الربيع','الصيف'],'الخريف','Otoño هو فصل الخريف.'],
  ['«Nublado» تعني…',['غائم','مشمس','جاف'],'غائم','Nublado تصف السماء المليئة بالغيوم.'],
  ['«La temperatura» تعني…',['درجة الحرارة','الرطوبة','الرياح'],'درجة الحرارة','Temperatura هي درجة الحرارة.'],
  ['«Seco» تعني…',['جاف','رطب','بارد'],'جاف','Seco عكس húmedo أي رطب.']
]),
L(68, 'Los servicios y las gestiones — الخدمات والإجراءات اليومية', [
  ['el banco','البنك'], ['la cuenta bancaria','الحساب المصرفي'], ['sacar dinero','يسحب نقوداً'], ['el cajero automático','الصراف الآلي'], ['la oficina','المكتب'], ['el formulario','الاستمارة'], ['firmar','يوقع'], ['mostrar el documento','يُظهر الوثيقة']
], [
  ['Voy al banco para sacar dinero.','أذهب إلى البنك لسحب النقود.'], ['El cajero automático está fuera.','الصراف الآلي في الخارج.'], ['Necesito rellenar este formulario.','أحتاج إلى تعبئة هذه الاستمارة.'], ['Firme aquí, por favor.','وقع هنا من فضلك.']
], [
  ['«Sacar dinero» تعني…',['يسحب نقوداً','يودع رسالة','يشتري طعاماً'],'يسحب نقوداً','Sacar dinero تعبير يعني سحب المال.'],
  ['«El cajero automático» هو…',['الصراف الآلي','الموظف','الحساب'],'الصراف الآلي','Cajero automático هو جهاز سحب النقود.'],
  ['«Firmar» تعني…',['يوقع','يقرأ','يدفع'],'يوقع','Firmar تعني وضع التوقيع على مستند.'],
  ['«El formulario» تعني…',['الاستمارة','البطاقة','الطاولة'],'الاستمارة','Formulario هو نموذج أو استمارة لملء البيانات.']
]),
L(69, 'Los sentimientos y las preferencias — المشاعر والتفضيلات', [
  ['preferir','يفضل'], ['me interesa','يهمني'], ['me preocupa','يقلقني'], ['estar feliz','يكون سعيداً'], ['estar aburrido','يشعر بالملل'], ['tener miedo','يشعر بالخوف'], ['estar sorprendido','يشعر بالدهشة'], ['disfrutar','يستمتع']
], [
  ['Prefiero el té al café.','أفضل الشاي على القهوة.'], ['Me interesa la música española.','تهمني الموسيقى الإسبانية.'], ['Estoy feliz porque mis amigos vienen.','أنا سعيد لأن أصدقائي قادمون.'], ['Disfrutamos mucho del viaje.','استمتعنا كثيراً بالرحلة.']
], [
  ['«Preferir» تعني…',['يفضل','يخاف','ينسى'],'يفضل','Preferir تعني اختيار شيء على شيء آخر.'],
  ['«Me preocupa» تعني…',['يقلقني','يسعدني','يعجبني'],'يقلقني','Preocupar تعني يسبب القلق.'],
  ['«Tener miedo» تعني…',['يشعر بالخوف','يشعر بالعطش','يشعر بالملل'],'يشعر بالخوف','Miedo تعني الخوف وتستخدم مع tener.'],
  ['«Disfrutar» تعني…',['يستمتع','يعمل','يستيقظ'],'يستمتع','Disfrutar هو الاستمتاع بنشاط أو تجربة.']
]),
L(70, 'Proyecto A1: viajar y resolver situaciones — مشروع A1: السفر وحل المواقف', [
  ['planificar un viaje','يخطط لرحلة'], ['confirmar una reserva','يؤكد حجزاً'], ['comprar un billete','يشتري تذكرة'], ['preguntar por una dirección','يسأل عن اتجاه'], ['pedir en un restaurante','يطلب في مطعم'], ['explicar un problema','يشرح مشكلة'], ['comparar opciones','يقارن الخيارات'], ['agradecer la ayuda','يشكر على المساعدة']
], [
  ['Tengo una reserva en un hotel para tres noches.','لدي حجز في فندق لثلاث ليالٍ.'], ['¿Dónde está la estación y cómo llego allí?','أين المحطة وكيف أصل إليها؟'], ['Quiero comprar un billete de ida y vuelta.','أريد شراء تذكرة ذهاب وعودة.'], ['Muchas gracias por ayudarme. Ahora entiendo el camino.','شكراً جزيلاً لمساعدتي. أفهم الطريق الآن.']
], [
  ['«Confirmar una reserva» تعني…',['يؤكد حجزاً','يلغي رحلة','يطلب الطعام'],'يؤكد حجزاً','Confirmar تعني التأكيد، وreserva تعني الحجز.'],
  ['«De ida y vuelta» تصف تذكرة…',['ذهاب وعودة','ذهاب فقط','بلا موعد'],'ذهاب وعودة','هذا التعبير يحدد رحلة في الاتجاهين.'],
  ['«¿Cómo llego allí?» تعني…',['كيف أصل إلى هناك؟','متى أصل؟','كم السعر؟'],'كيف أصل إلى هناك؟','Cómo تسأل عن الطريقة، وllego تعني أصل.'],
  ['ما العبارة المناسبة لشكر المساعدة؟',['Muchas gracias por ayudarme','¿Cuánto cuesta?','Estoy aburrido'],'Muchas gracias por ayudarme','هذه عبارة مباشرة ومهذبة للشكر على المساعدة.']
])
,

L(71, 'Estar + gerundio: acciones de ahora — الأفعال المستمرة الآن', [
  ['estoy hablando','أنا أتحدث الآن'], ['estás leyendo','أنت تقرأ الآن'], ['está comiendo','هو يأكل الآن'], ['estamos trabajando','نحن نعمل الآن'], ['están estudiando','هم يدرسون الآن'], ['ahora mismo','في هذه اللحظة'], ['en este momento','في هذا الوقت'], ['todavía','ما زال']
], [
  ['Estoy aprendiendo español ahora mismo.','أنا أتعلم الإسبانية في هذه اللحظة.'], ['Mi madre está cocinando en la cocina.','أمي تطبخ في المطبخ الآن.'], ['Estamos esperando el autobús.','نحن ننتظر الحافلة.'], ['Los niños están jugando en el parque.','الأطفال يلعبون في الحديقة الآن.']
], [
  ['«Estoy hablando» تعني…',['أنا أتحدث الآن','أنا أتحدث كل يوم','سأتحدث غداً'],'أنا أتحدث الآن','Estar + gerundio يصف فعلاً يحدث في الوقت الحالي.'],
  ['«Ahora mismo» تعني…',['في هذه اللحظة','غداً','أمس'],'في هذه اللحظة','Ahora mismo تشير إلى الوقت الحالي مباشرة.'],
  ['اختر: Ellos ___ español.',['están estudiando','está estudiando','estoy estudiando'],'están estudiando','مع ellos نستخدم están ثم صيغة gerundio.'],
  ['«Todavía» تعني…',['ما زال','أبداً','أخيراً'],'ما زال','Todavía تشير إلى استمرار الحالة أو الفعل.']
]),
L(72, 'Verbos útiles: venir, salir y poner — أفعال مفيدة: يأتي ويخرج ويضع', [
  ['venir','يأتي'], ['salir','يخرج'], ['poner','يضع'], ['vengo','آتي'], ['salgo','أخرج'], ['pongo','أضع'], ['la mesa','الطاولة'], ['la chaqueta','السترة']
], [
  ['Vengo a tu casa después del trabajo.','آتي إلى منزلك بعد العمل.'], ['Salgo de casa a las siete.','أخرج من المنزل في السابعة.'], ['Pongo las llaves en la mesa.','أضع المفاتيح على الطاولة.'], ['Me pongo la chaqueta porque hace frío.','أرتدي السترة لأن الجو بارد.']
], [
  ['«Vengo» تعني…',['آتي','أخرج','أضع'],'آتي','Vengo هو تصريف venir مع yo.'],
  ['«Salgo de casa» تعني…',['أخرج من المنزل','أعود إلى المنزل','أنظف المنزل'],'أخرج من المنزل','Salgo هو تصريف salir مع yo.'],
  ['«Pongo las llaves» تعني…',['أضع المفاتيح','أبحث عن المفاتيح','أشتري المفاتيح'],'أضع المفاتيح','Pongo هو تصريف poner مع yo.'],
  ['«Me pongo la chaqueta» تعني…',['أرتدي السترة','أخلع السترة','أغسل السترة'],'أرتدي السترة','Ponerse تعني ارتداء الملابس.']
]),
L(73, 'La tecnología y el internet — التقنية والإنترنت', [
  ['el ordenador','الحاسوب'], ['el portátil','الحاسوب المحمول'], ['internet','الإنترنت'], ['la página web','صفحة الويب'], ['buscar información','يبحث عن معلومات'], ['descargar','ينزّل'], ['la aplicación','التطبيق'], ['la conexión','الاتصال']
], [
  ['Uso el ordenador para estudiar.','أستخدم الحاسوب للدراسة.'], ['La conexión a internet es lenta.','اتصال الإنترنت بطيء.'], ['Descargo una aplicación en el móvil.','أنزّل تطبيقاً على الهاتف.'], ['Busco información para mi trabajo.','أبحث عن معلومات لعملي.']
], [
  ['«El portátil» يعني…',['الحاسوب المحمول','الهاتف الثابت','التلفاز'],'الحاسوب المحمول','Portátil هو الحاسوب الذي يمكن حمله بسهولة.'],
  ['«Descargar» تعني…',['ينزّل','يرسل','يطبع'],'ينزّل','Descargar تعني تنزيل ملف أو تطبيق.'],
  ['«La conexión» تعني…',['الاتصال','الشاشة','كلمة المرور'],'الاتصال','Conexión تشير إلى الاتصال بالشبكة أو الإنترنت.'],
  ['«Buscar información» تعني…',['يبحث عن معلومات','يحذف ملفاً','يشاهد فيلماً'],'يبحث عن معلومات','Buscar تعني يبحث عن شيء.']
]),
L(74, 'La música y la cultura — الموسيقى والثقافة', [
  ['la canción','الأغنية'], ['el cantante','المغني'], ['el concierto','الحفل الموسيقي'], ['el instrumento','الآلة الموسيقية'], ['el cine','السينما'], ['la película','الفيلم'], ['el teatro','المسرح'], ['la entrada','التذكرة']
], [
  ['Escucho una canción española.','أستمع إلى أغنية إسبانية.'], ['El concierto empieza a las ocho.','يبدأ الحفل الموسيقي في الثامنة.'], ['La película es muy divertida.','الفيلم ممتع جداً.'], ['Compramos dos entradas para el teatro.','اشترينا تذكرتين للمسرح.']
], [
  ['«El concierto» يعني…',['الحفل الموسيقي','الفيلم','الكتاب'],'الحفل الموسيقي','Concierto هو عرض موسيقي مباشر.'],
  ['«La canción» تعني…',['الأغنية','الآلة','المسرح'],'الأغنية','Canción هي الأغنية.'],
  ['«El teatro» يعني…',['المسرح','السينما','المتحف'],'المسرح','Teatro هو المسرح.'],
  ['«El cantante» هو…',['المغني','المشاهد','الممثل'],'المغني','Cantante هو الشخص الذي يغني.']
]),
L(75, 'Alojarse y reservar — الإقامة والحجز', [
  ['alojarse','يقيم'], ['reservar una habitación','يحجز غرفة'], ['la habitación doble','غرفة مزدوجة'], ['la habitación individual','غرفة فردية'], ['la fecha de entrada','تاريخ الوصول'], ['la fecha de salida','تاريخ المغادرة'], ['el ascensor','المصعد'], ['el desayuno incluido','الإفطار مشمول']
], [
  ['Quiero reservar una habitación doble.','أريد حجز غرفة مزدوجة.'], ['La fecha de entrada es el lunes.','تاريخ الوصول يوم الاثنين.'], ['¿Dónde está el ascensor?','أين المصعد؟'], ['¿El desayuno está incluido en el precio de la habitación?','هل يشمل سعر الغرفة وجبة الإفطار؟']
], [
  ['«Habitación doble» تعني…',['غرفة مزدوجة','غرفة فردية','غرفة صغيرة'],'غرفة مزدوجة','Doble تعني مزدوج أو لشخصين.'],
  ['«La fecha de salida» تعني…',['تاريخ المغادرة','تاريخ الوصول','تاريخ الحجز'],'تاريخ المغادرة','Salida هي المغادرة، وentrada هي الوصول.'],
  ['«El ascensor» يعني…',['المصعد','السلم','الممر'],'المصعد','Ascensor هو المصعد.'],
  ['«Desayuno incluido» تعني…',['الإفطار مشمول','الإفطار غير متاح','العشاء مشمول'],'الإفطار مشمول','Incluido تعني مشمولاً ضمن الخدمة أو السعر.']
]),
L(76, 'Pedir información en la ciudad — طلب المعلومات في المدينة', [
  ['¿cómo puedo llegar?','كيف يمكنني الوصول؟'], ['¿está muy lejos?','هل هو بعيد جداً؟'], ['la parada','الموقف'], ['la línea','الخط'], ['el centro histórico','وسط المدينة التاريخي'], ['la entrada principal','المدخل الرئيسي'], ['gratuito','مجاني'], ['abierto','مفتوح']
], [
  ['¿Cómo puedo llegar al centro histórico?','كيف يمكنني الوصول إلى وسط المدينة التاريخي؟'], ['La parada está delante del hotel.','الموقف أمام الفندق.'], ['El museo está abierto hoy.','المتحف مفتوح اليوم.'], ['La entrada principal es gratuita.','المدخل الرئيسي مجاني.']
], [
  ['«La parada» في المواصلات تعني…',['الموقف','التذكرة','الخط'],'الموقف','Parada هي موقف الحافلة أو وسيلة النقل.'],
  ['«¿Está muy lejos?» تعني…',['هل هو بعيد جداً؟','هل هو مفتوح؟','كم سعره؟'],'هل هو بعيد جداً؟','Lejos تعني بعيداً.'],
  ['«Gratuito» تعني…',['مجاني','مغلق','مزدحم'],'مجاني','Gratuito تعني دون مقابل مالي.'],
  ['«La entrada principal» تعني…',['المدخل الرئيسي','المخرج الخلفي','الموقف القريب'],'المدخل الرئيسي','Principal تعني رئيسي أو أساسي.']
]),
L(77, 'Preferencias de comida y alergias — تفضيلات الطعام والحساسية', [
  ['soy alérgico a','لدي حساسية من (مذكر)'], ['soy alérgica a','لدي حساسية من (مؤنث)'], ['sin azúcar','بدون سكر'], ['sin leche','بدون حليب'], ['vegetariano','نباتي'], ['picante','حار'], ['suave','خفيف / غير حار'], ['los frutos secos','المكسرات']
], [
  ['Soy alérgica a los frutos secos.','لدي حساسية من المكسرات.'], ['Quiero un café sin azúcar.','أريد قهوة بدون سكر.'], ['¿Este plato es vegetariano?','هل هذا الطبق نباتي؟'], ['Prefiero la comida suave, no picante.','أفضل الطعام الخفيف غير الحار.']
], [
  ['«Sin leche» تعني…',['بدون حليب','مع الحليب','حليب ساخن'],'بدون حليب','Sin تعني بدون.'],
  ['«Picante» تصف طعاماً…',['حاراً','حلواً','بارداً'],'حاراً','Picante تعني حاراً من حيث التوابل.'],
  ['«Vegetariano» تعني…',['نباتي','مالح','مشوي'],'نباتي','Vegetariano يصف الطعام الذي لا يحتوي على لحوم.'],
  ['«Los frutos secos» تعني…',['المكسرات','الفواكه الطازجة','الخضروات'],'المكسرات','Frutos secos تعني المكسرات مثل اللوز والجوز.']
]),
L(78, 'Ordenar el tiempo y las actividades — ترتيب الوقت والأنشطة', [
  ['antes de','قبل'], ['después de','بعد'], ['durante','أثناء'], ['por fin','أخيراً / في النهاية'], ['al principio','في البداية'], ['más tarde','لاحقاً'], ['esta semana','هذا الأسبوع'], ['la próxima semana','الأسبوع القادم']
], [
  ['Antes de trabajar, desayuno.','قبل العمل أتناول الإفطار.'], ['Después de clase voy a la biblioteca.','بعد الدرس أذهب إلى المكتبة.'], ['Durante el viaje escucho música.','أثناء الرحلة أستمع إلى الموسيقى.'], ['La próxima semana visitamos a nuestros amigos.','الأسبوع القادم نزور أصدقاءنا.']
], [
  ['«Antes de» تعني…',['قبل','بعد','أثناء'],'قبل','Antes de تستخدم لتحديد ما يحدث قبل حدث آخر.'],
  ['«Durante» تعني…',['أثناء','قبل','لاحقاً'],'أثناء','Durante تحدد الفترة التي يحدث فيها شيء.'],
  ['«Al principio» تعني…',['في البداية','في النهاية','الأسبوع القادم'],'في البداية','Principio تعني البداية.'],
  ['«La próxima semana» تعني…',['الأسبوع القادم','هذا الأسبوع','الأسبوع الماضي'],'الأسبوع القادم','Próxima تعني القادم أو التالي.']
]),
L(79, 'Hacer una receta sencilla — إعداد وصفة بسيطة', [
  ['primero','أولاً'], ['añadir','يضيف'], ['después','بعد ذلك'], ['mezclar bien','يخلط جيداً'], ['calentar','يسخن'], ['servir','يقدم الطعام'], ['listo','جاهز'], ['¡buen provecho!','بالهناء والشفاء']
], [
  ['Primero, corta las verduras.','أولاً، قطّع الخضروات.'], ['Añade un poco de sal.','أضف قليلاً من الملح.'], ['Mezcla bien y calienta la sopa.','اخلط جيداً وسخّن الحساء.'], ['La comida está lista. ¡Buen provecho!','الطعام جاهز. بالهناء والشفاء!']
], [
  ['«Añadir» تعني…',['يضيف','يقطع','يقدم'],'يضيف','Añadir تعني إضافة شيء إلى شيء آخر.'],
  ['«Calentar» تعني…',['يسخن','يبرد','يغسل'],'يسخن','Calentar هو جعل الطعام أو الشراب ساخناً.'],
  ['«Servir» تعني في الطعام…',['يقدم الطعام','يشتري الطعام','يقطع الطعام'],'يقدم الطعام','Servir تعني تقديم الطعام للآخرين.'],
  ['«¡Buen provecho!» تقال…',['قبل أو أثناء تناول الطعام','عند المغادرة فقط','عند الاستيقاظ'],'قبل أو أثناء تناول الطعام','عبارة ودية تتمنى للآخرين وجبة شهية.']
]),
L(80, 'Proyecto A1: resolver una jornada de viaje — مشروع A1: إدارة يوم سفر', [
  ['consultar el horario','يراجع جدول المواعيد'], ['hacer el registro','ينهي إجراءات التسجيل'], ['encontrar la puerta','يعثر على البوابة'], ['pedir indicaciones','يطلب الاتجاهات'], ['elegir un restaurante','يختار مطعماً'], ['explicar una alergia','يوضح حساسية'], ['confirmar la hora','يؤكد الوقت'], ['agradecer y despedirse','يشكر ويودع']
], [
  ['Consulto el horario y confirmo la hora de salida.','أراجع جدول المواعيد وأؤكد وقت المغادرة.'], ['En el aeropuerto encuentro la puerta de embarque.','في المطار أعثر على بوابة الصعود.'], ['En el restaurante explico que soy alérgico a los frutos secos.','في المطعم أوضح أن لدي حساسية من المكسرات.'], ['Pido indicaciones, doy las gracias y continúo mi viaje.','أطلب الاتجاهات وأشكر وأواصل رحلتي.']
], [
  ['«Consultar el horario» تعني…',['يراجع جدول المواعيد','يحجز غرفة','يطلب الطعام'],'يراجع جدول المواعيد','Consultar تعني يراجع أو يستعلم.'],
  ['«La puerta de embarque» هي…',['بوابة الصعود','بوابة الفندق','باب القطار'],'بوابة الصعود','هي البوابة المخصصة للصعود إلى الطائرة.'],
  ['«Soy alérgico a los frutos secos» تعني…',['لدي حساسية من المكسرات','أحب المكسرات','أشتري المكسرات'],'لدي حساسية من المكسرات','Alérgico a تعني لديه حساسية من شيء.'],
  ['ما الترتيب الأنسب لإنهاء التفاعل؟',['pedir indicaciones, agradecer y despedirse','despedirse, pedir ayuda y saludar','comprar, dormir y estudiar'],'pedir indicaciones, agradecer y despedirse','الترتيب المنطقي هو طلب المعلومة ثم الشكر ثم الوداع.']
])
,

L(81, 'En la oficina — في المكتب', [
  ['el compañero','الزميل'], ['la reunión','الاجتماع'], ['el documento','المستند'], ['el ordenador portátil','الحاسوب المحمول'], ['la impresora','الطابعة'], ['la agenda','جدول المواعيد'], ['enviar un correo','يرسل بريداً إلكترونياً'], ['tener una reunión','لديه اجتماع']
], [
  ['Tengo una reunión a las diez.','لدي اجتماع في العاشرة.'], ['Mi compañero imprime el documento.','زميلي يطبع المستند.'], ['Envío un correo a mi directora.','أرسل بريداً إلكترونياً إلى مديرتي.'], ['La agenda está sobre el escritorio.','جدول المواعيد على المكتب.']
], [
  ['«El compañero» تعني…',['الزميل','المدير','العميل'],'الزميل','Compañero هو شخص يعمل أو يدرس معك.'],
  ['«La reunión» تعني…',['الاجتماع','الاستراحة','المهمة'],'الاجتماع','Reunión هي اجتماع مجموعة من الأشخاص.'],
  ['«Enviar un correo» تعني…',['يرسل بريداً إلكترونياً','يطبع مستنداً','يحجز موعداً'],'يرسل بريداً إلكترونياً','Enviar تعني يرسل، وcorreo تعني البريد.'],
  ['«La impresora» هي…',['الطابعة','الشاشة','لوحة المفاتيح'],'الطابعة','Impresora هي جهاز الطباعة.']
]),
L(82, 'En la escuela y en el curso — في المدرسة والدورة', [
  ['el curso','الدورة'], ['la asignatura','المادة الدراسية'], ['el horario de clase','جدول الحصص'], ['la biblioteca escolar','مكتبة المدرسة'], ['el compañero de clase','زميل الصف'], ['aprobar','ينجح'], ['estudiar para un examen','يدرس لاختبار'], ['hacer los deberes','يؤدي الواجبات']
], [
  ['Mi asignatura favorita es español.','مادتي المفضلة هي الإسبانية.'], ['Estudio para el examen de mañana.','أدرس لاختبار الغد.'], ['Hacemos los deberes después de clase.','نؤدي الواجبات بعد الدرس.'], ['El curso empieza el próximo lunes.','تبدأ الدورة يوم الاثنين القادم.']
], [
  ['«La asignatura» تعني…',['المادة الدراسية','المدرسة','الاستراحة'],'المادة الدراسية','Asignatura هي مادة يتعلمها الطالب.'],
  ['«Aprobar» تعني…',['ينجح','يرسب','يتغيب'],'ينجح','Aprobar تعني اجتياز اختبار أو مادة بنجاح.'],
  ['«Hacer los deberes» تعني…',['يؤدي الواجبات','يقدم امتحاناً','يشرح الدرس'],'يؤدي الواجبات','Deberes هي الواجبات المدرسية.'],
  ['«El horario de clase» يعني…',['جدول الحصص','كتاب الطالب','قاعة الدراسة'],'جدول الحصص','Horario يحدد أوقات الدروس.']
]),
L(83, 'Resolver pequeños problemas — حل المشكلات البسيطة', [
  ['perder','يفقد / يضيع'], ['olvidar','ينسى'], ['romper','يكسر'], ['funcionar','يعمل (الجهاز)'], ['no funciona','لا يعمل'], ['necesitar ayuda','يحتاج إلى مساعدة'], ['buscar','يبحث'], ['encontrar','يعثر على']
], [
  ['He perdido mi tarjeta.','أضعت بطاقتي.'], ['Mi teléfono no funciona.','هاتفي لا يعمل.'], ['Olvido siempre dónde pongo las llaves.','أنسى دائماً أين أضع المفاتيح.'], ['Necesito ayuda para encontrar la estación.','أحتاج إلى مساعدة للعثور على المحطة.']
], [
  ['«Perder» تعني…',['يفقد / يضيع','يجد','يصل'],'يفقد / يضيع','Perder تعني فقدان شيء أو عدم العثور عليه.'],
  ['«No funciona» تعني…',['لا يعمل','يعمل جيداً','مغلق'],'لا يعمل','Funcionar تستخدم لوصف عمل الأجهزة أو الأنظمة.'],
  ['«Olvidar» تعني…',['ينسى','يتذكر','يشرح'],'ينسى','Olvidar هو نسيان شيء.'],
  ['«Encontrar» تعني…',['يعثر على','يبحث عن فقط','يخسر'],'يعثر على','Encontrar تعني العثور على الشيء المطلوب.']
]),
L(84, 'Cambios durante un viaje — التغييرات أثناء السفر', [
  ['cancelar','يلغي'], ['cambiar','يغير'], ['el billete','التذكرة'], ['la plataforma','الرصيف / المنصة'], ['la información','المعلومات'], ['la hora nueva','الوقت الجديد'], ['esperar','ينتظر'], ['pedir ayuda','يطلب المساعدة']
], [
  ['El tren está cancelado.','تم إلغاء القطار.'], ['Tenemos que cambiar el billete.','علينا تغيير التذكرة.'], ['La nueva hora de salida es las seis.','وقت المغادرة الجديد هو السادسة.'], ['Esperamos en la plataforma número cuatro.','ننتظر على الرصيف رقم أربعة.']
], [
  ['«Cancelar» تعني…',['يلغي','يؤكد','ينتظر'],'يلغي','Cancelar تعني إلغاء الحجز أو الرحلة أو الموعد.'],
  ['«Cambiar el billete» تعني…',['يغير التذكرة','يشتري حقيبة','يلغي الفندق'],'يغير التذكرة','Cambiar تعني إجراء تغيير.'],
  ['«Esperar» تعني…',['ينتظر','يغادر','يصل'],'ينتظر','Esperar تعني الانتظار.'],
  ['«La nueva hora» تعني…',['الوقت الجديد','الوقت القديم','وقت الوصول فقط'],'الوقت الجديد','Nueva تعني جديد، وhora تعني الوقت أو الساعة.']
]),
L(85, 'Buscar una vivienda — البحث عن سكن', [
  ['el apartamento','الشقة'], ['el dormitorio','غرفة النوم'], ['el balcón','الشرفة'], ['el alquiler mensual','الإيجار الشهري'], ['los gastos','المصاريف'], ['amueblado','مفروش'], ['disponible','متاح'], ['visitar el apartamento','يعاين الشقة']
], [
  ['Busco un apartamento cerca del trabajo.','أبحث عن شقة قريبة من العمل.'], ['El alquiler mensual incluye los gastos.','الإيجار الشهري يشمل المصاريف.'], ['El apartamento está amueblado.','الشقة مفروشة.'], ['¿Podemos visitar el apartamento mañana?','هل يمكننا معاينة الشقة غداً؟']
], [
  ['«El apartamento» تعني…',['الشقة','الحديقة','المكتب'],'الشقة','Apartamento هو مسكن مستقل داخل مبنى.'],
  ['«Amueblado» تعني…',['مفروش','فارغ','بعيد'],'مفروش','Amueblado يصف مكاناً يحتوي على أثاث.'],
  ['«Disponible» تعني…',['متاح','محجوز','مغلق'],'متاح','Disponible تعني متاحاً أو متوفراً.'],
  ['«El alquiler mensual» يعني…',['الإيجار الشهري','الإيجار اليومي','فاتورة الكهرباء'],'الإيجار الشهري','Mensual تعني شهري.']
]),
L(86, 'En la farmacia — في الصيدلية', [
  ['la farmacia','الصيدلية'], ['el farmacéutico','الصيدلي'], ['la pastilla','الحبة الدوائية'], ['el jarabe','الشراب الدوائي'], ['la dosis','الجرعة'], ['tomar un medicamento','يتناول دواءً'], ['dos veces al día','مرتين في اليوم'], ['sin receta','من دون وصفة']
], [
  ['¿Tiene algo para el dolor de cabeza?','هل لديك شيء لصداع الرأس؟'], ['El farmacéutico explica la dosis.','الصيدلي يشرح الجرعة.'], ['Tome una pastilla dos veces al día.','تناول حبة مرتين في اليوم.'], ['Este producto se vende sin receta.','هذا المنتج يباع من دون وصفة.']
], [
  ['«El farmacéutico» هو…',['الصيدلي','الطبيب','الممرض'],'الصيدلي','Farmacéutico هو المختص الذي يعمل في الصيدلية.'],
  ['«La dosis» تعني…',['الجرعة','الدواء','الألم'],'الجرعة','Dosis هي كمية الدواء التي تؤخذ في مرة محددة.'],
  ['«Dos veces al día» تعني…',['مرتين في اليوم','مرة في الأسبوع','كل ساعتين'],'مرتين في اليوم','Dos veces تعني مرتين، وal día تعني في اليوم.'],
  ['«Sin receta» تعني…',['من دون وصفة','بوصفة طبية','من دون دواء'],'من دون وصفة','Sin تعني بدون، وreceta تعني وصفة.']
]),
L(87, 'Celebraciones y cumpleaños — الاحتفالات وأعياد الميلاد', [
  ['el cumpleaños','عيد الميلاد'], ['la fiesta','الحفلة'], ['el regalo','الهدية'], ['la tarta','الكعكة'], ['las velas','الشموع'], ['felicidades','تهانينا'], ['invitar a los amigos','يدعو الأصدقاء'], ['celebrar','يحتفل']
], [
  ['¡Feliz cumpleaños! Te deseo lo mejor.','عيد ميلاد سعيد! أتمنى لك كل خير.'], ['Preparamos una tarta de chocolate.','نحضر كعكة بالشوكولاتة.'], ['Mi hermana invita a sus amigos a la fiesta.','أختي تدعو أصدقاءها إلى الحفلة.'], ['Abrimos los regalos después de la cena.','نفتح الهدايا بعد العشاء.']
], [
  ['«El regalo» تعني…',['الهدية','الكعكة','الشمعة'],'الهدية','Regalo هو الشيء الذي يقدم لشخص في مناسبة.'],
  ['«Las velas» تعني…',['الشموع','الهدايا','الأصدقاء'],'الشموع','Velas جمع vela وتعني الشموع.'],
  ['«Celebrar» تعني…',['يحتفل','يدعو','يطبخ'],'يحتفل','Celebrar هو إقامة مناسبة أو الاحتفال بها.'],
  ['«Felicidades» تستخدم للتعبير عن…',['التهنئة','الاعتذار','الاستئذان'],'التهنئة','Felicidades تقال لتهنئة شخص في مناسبة سعيدة.']
]),
L(88, 'Los eventos culturales — الفعاليات الثقافية', [
  ['la exposición','المعرض'], ['la entrada gratuita','الدخول المجاني'], ['el espectáculo','العرض'], ['la visita guiada','الجولة الإرشادية'], ['el horario de apertura','ساعات الفتح'], ['el visitante','الزائر'], ['la fotografía','الصورة الفوتوغرافية'], ['el arte','الفن']
], [
  ['La exposición abre a las diez.','يفتح المعرض في العاشرة.'], ['La entrada es gratuita los domingos.','الدخول مجاني أيام الأحد.'], ['Hacemos una visita guiada al museo.','نقوم بجولة إرشادية في المتحف.'], ['Me gusta el arte y la fotografía.','أحب الفن والتصوير الفوتوغرافي.']
], [
  ['«La exposición» تعني…',['المعرض','المسرحية','المكتبة'],'المعرض','Exposición هي مجموعة أعمال معروضة للجمهور.'],
  ['«La visita guiada» تعني…',['الجولة الإرشادية','التذكرة المجانية','ساعات الفتح'],'الجولة الإرشادية','Visita guiada جولة يقودها مرشد.'],
  ['«El visitante» هو…',['الزائر','المرشد','الفنان'],'الزائر','Visitante هو الشخص الذي يزور المكان.'],
  ['«El arte» تعني…',['الفن','التاريخ','الطعام'],'الفن','Arte تعني الفن.']
]),
L(89, 'Moverse en transporte público — التنقل بالمواصلات العامة', [
  ['el metro','مترو الأنفاق'], ['el tranvía','الترام'], ['la tarjeta de transporte','بطاقة المواصلات'], ['el abono mensual','اشتراك شهري'], ['hacer transbordo','يبدل خط المواصلات'], ['la parada siguiente','الموقف التالي'], ['bajarse','ينزل من وسيلة النقل'], ['subirse','يركب وسيلة النقل']
], [
  ['Tomo el metro para ir al centro.','أستقل المترو للذهاب إلى وسط المدينة.'], ['Necesito una tarjeta de transporte.','أحتاج إلى بطاقة مواصلات.'], ['Bájate en la parada siguiente.','انزل في الموقف التالي.'], ['Hacemos transbordo en la estación central.','نبدل خط المواصلات في المحطة المركزية.']
], [
  ['«El tranvía» تعني…',['الترام','المترو','الحافلة'],'الترام','Tranvía هو وسيلة نقل تسير غالباً على سكك في الشوارع.'],
  ['«Bajarse» تعني…',['ينزل من وسيلة النقل','يركب وسيلة النقل','يشتري تذكرة'],'ينزل من وسيلة النقل','Bajarse فعل انعكاسي يعني النزول من وسيلة نقل.'],
  ['«Hacer transbordo» تعني…',['يبدل خط المواصلات','يمشي إلى المنزل','يحجز مقعداً'],'يبدل خط المواصلات','Transbordo هو الانتقال من خط أو وسيلة إلى أخرى.'],
  ['«El abono mensual» يعني…',['اشتراك شهري','تذكرة ذهاب فقط','بطاقة هوية'],'اشتراك شهري','Abono mensual هو اشتراك يغطي فترة شهر.']
]),
L(90, 'Proyecto A1: vivir, trabajar y viajar — مشروع A1: الحياة والعمل والسفر', [
  ['desenvolverse','يتدبر أموره'], ['comunicarse','يتواصل'], ['solicitar un servicio','يطلب خدمة'], ['describir un problema','يصف مشكلة'], ['buscar una solución','يبحث عن حل'], ['organizar una actividad','ينظم نشاطاً'], ['dar las gracias','يشكر'], ['mantener el contacto','يحافظ على التواصل']
], [
  ['Trabajo en una oficina y estudio español por la noche.','أعمل في مكتب وأدرس الإسبانية في الليل.'], ['Si tengo un problema, pido ayuda y busco una solución.','إذا واجهت مشكلة أطلب المساعدة وأبحث عن حل.'], ['Los fines de semana visito a mis amigos o voy al museo.','في عطلات نهاية الأسبوع أزور أصدقائي أو أذهب إلى المتحف.'], ['Me comunico por teléfono y mantengo el contacto con mi familia.','أتواصل عبر الهاتف وأحافظ على التواصل مع أسرتي.']
], [
  ['«Comunicarse» تعني…',['يتواصل','يسافر','يعمل'],'يتواصل','Comunicarse تعني تبادل المعلومات مع الآخرين.'],
  ['«Solicitar un servicio» تعني…',['يطلب خدمة','يلغي موعداً','يدفع فاتورة'],'يطلب خدمة','Solicitar تعني يقدم طلباً للحصول على خدمة.'],
  ['«Buscar una solución» تعني…',['يبحث عن حل','يشرح مشكلة فقط','يؤجل العمل'],'يبحث عن حل','Solución تعني الحل، وbuscar تعني البحث.'],
  ['«Mantener el contacto» تعني…',['يحافظ على التواصل','ينهي المحادثة','يغير رقم الهاتف'],'يحافظ على التواصل','Mantener تعني يحافظ، وcontacto تعني التواصل.']
])
,

L(91, 'Pedir y confirmar información — طلب المعلومات وتأكيدها', [
  ['¿podría decirme?','هل يمكن أن تخبرني؟'], ['¿está seguro?','هل أنت متأكد؟'], ['confirmar','يؤكد'], ['la dirección exacta','العنوان الدقيق'], ['el número de teléfono','رقم الهاتف'], ['la fecha','التاريخ'], ['la hora','الوقت'], ['muchas gracias de antemano','شكراً جزيلاً مقدماً']
], [
  ['¿Podría decirme la dirección exacta?','هل يمكن أن تخبرني بالعنوان الدقيق؟'], ['Quiero confirmar la fecha de la reunión.','أريد تأكيد تاريخ الاجتماع.'], ['¿Está seguro de que la tienda está abierta?','هل أنت متأكد أن المتجر مفتوح؟'], ['Muchas gracias de antemano por su ayuda.','شكراً جزيلاً مقدماً على مساعدتك.']
], [
  ['«La dirección exacta» تعني…',['العنوان الدقيق','رقم الهاتف','التاريخ القديم'],'العنوان الدقيق','Dirección هي العنوان، وexacta تعني دقيق.'],
  ['¿Qué haces para verificar que la fecha de una reunión es correcta?',['يؤكد','يلغي','ينسى'],'يؤكد','Confirmar تعني التأكد من صحة الموعد أو المعلومة.'],
  ['«¿Podría decirme…?» هي صيغة…',['مهذبة لطلب معلومة','لرفض دعوة','لإنهاء الطعام'],'مهذبة لطلب معلومة','Podría صيغة شرطية مهذبة من poder.'],
  ['«De antemano» تعني…',['مقدماً','لاحقاً','أبداً'],'مقدماً','De antemano تعني مسبقاً أو مقدماً.']
]),
L(92, 'Las redes y los mensajes — الشبكات والرسائل', [
  ['la red social','الشبكة الاجتماعية'], ['publicar','ينشر'], ['compartir','يشارك'], ['el comentario','التعليق'], ['la foto','الصورة'], ['el enlace','الرابط'], ['el perfil','الملف الشخصي'], ['privado','خاص']
], [
  ['Publico una foto en mi perfil.','أنشر صورة في ملفي الشخصي.'], ['Comparto el enlace con mis amigos.','أشارك الرابط مع أصدقائي.'], ['Escribo un comentario corto.','أكتب تعليقاً قصيراً.'], ['Mi cuenta es privada.','حسابي خاص.']
], [
  ['«Publicar» تعني…',['ينشر','يحذف','يشتري'],'ينشر','Publicar تعني نشر محتوى للآخرين.'],
  ['«El enlace» تعني…',['الرابط','التعليق','الصورة'],'الرابط','Enlace هو رابط صفحة أو محتوى على الإنترنت.'],
  ['«Privado» تعني…',['خاص','عام','مجاني'],'خاص','Privado عكس público أي عام.'],
  ['«El perfil» يعني…',['الملف الشخصي','الرسالة','كلمة المرور'],'الملف الشخصي','Perfil هو الصفحة التي تعرض معلومات المستخدم.']
]),
L(93, 'Mi jornada de trabajo y estudio — يومي في العمل والدراسة', [
  ['la jornada','اليوم العملي / مدة العمل'], ['el descanso','الاستراحة'], ['la pausa','فترة التوقف'], ['la tarea pendiente','المهمة المتبقية'], ['terminar','ينهي'], ['empezar','يبدأ'], ['continuar','يواصل'], ['estar ocupado','يكون مشغولاً']
], [
  ['Empiezo a trabajar a las ocho.','أبدأ العمل في الثامنة.'], ['Hago una pausa para tomar café.','آخذ استراحة لشرب القهوة.'], ['Termino mis tareas a las cinco.','أنهي مهامي في الخامسة.'], ['Después de trabajar, continúo estudiando español.','بعد العمل أواصل دراسة الإسبانية.']
], [
  ['«La pausa» تعني…',['الاستراحة','المهمة','النهاية'],'الاستراحة','Pausa تعني توقفاً قصيراً للراحة.'],
  ['«Terminar» تعني…',['ينهي','يبدأ','يواصل'],'ينهي','Terminar هو إنهاء نشاط أو مهمة.'],
  ['«La tarea pendiente» تعني…',['المهمة المتبقية','المهمة المنتهية','الاستراحة'],'المهمة المتبقية','Pendiente تعني ما زال مطلوباً أو لم يكتمل.'],
  ['«Continuar» تعني…',['يواصل','يتوقف','يبدأ'],'يواصل','Continuar تعني الاستمرار في نشاط.']
]),
L(94, 'Pedir ayuda en una situación urgente — طلب المساعدة في موقف عاجل', [
  ['¡ayuda!','النجدة / المساعدة!'], ['la emergencia','حالة الطوارئ'], ['la policía','الشرطة'], ['los bomberos','الإطفاء'], ['la ambulancia','سيارة الإسعاف'], ['estoy perdido','أنا تائه'], ['necesito llamar','أحتاج إلى الاتصال'], ['aquí','هنا']
], [
  ['¡Ayuda, por favor! Estoy perdido.','المساعدة من فضلك! أنا تائه.'], ['Necesito llamar a la policía.','أحتاج إلى الاتصال بالشرطة.'], ['Hay una emergencia en esta calle.','هناك حالة طوارئ في هذا الشارع.'], ['La ambulancia está aquí.','سيارة الإسعاف هنا.']
], [
  ['«La emergencia» تعني…',['حالة الطوارئ','الموعد','الرحلة'],'حالة الطوارئ','Emergencia موقف يحتاج إلى استجابة عاجلة.'],
  ['«Los bomberos» هم…',['رجال الإطفاء','الشرطة','المسافرون'],'رجال الإطفاء','Bomberos هم العاملون في إطفاء الحرائق والإنقاذ.'],
  ['«Estoy perdido» تعني…',['أنا تائه','أنا متعب','أنا مشغول'],'أنا تائه','Perdido تعني ضائع أو لا يعرف الطريق.'],
  ['«Necesito llamar» تعني…',['أحتاج إلى الاتصال','أريد النوم','أستطيع الانتظار'],'أحتاج إلى الاتصال','Necesito تعني أحتاج، وllamar تعني يتصل.']
]),
L(95, 'Llegar y registrarse — الوصول وإجراءات التسجيل', [
  ['llegar','يصل'], ['registrarse','يسجل الوصول'], ['el mostrador','منضدة الخدمة'], ['la identificación','بطاقة إثبات الهوية'], ['la confirmación','التأكيد'], ['el número de reserva','رقم الحجز'], ['el equipaje de mano','أمتعة اليد'], ['la habitación está lista','الغرفة جاهزة']
], [
  ['Llegamos al hotel por la tarde.','نصل إلى الفندق بعد الظهر.'], ['Me registro en el mostrador de recepción.','أسجل الوصول عند منضدة الاستقبال.'], ['Aquí está el número de reserva.','هذا رقم الحجز.'], ['¿La habitación está lista?','هل الغرفة جاهزة؟']
], [
  ['«Registrarse» في الفندق تعني…',['يسجل الوصول','يلغي الحجز','يغادر الفندق'],'يسجل الوصول','Registrarse هو إتمام إجراءات الوصول وتسجيل بيانات النزيل.'],
  ['«El mostrador» يعني…',['منضدة الخدمة','غرفة النوم','المصعد'],'منضدة الخدمة','Mostrador هو المنضدة التي تقدم عندها الخدمة.'],
  ['«El equipaje de mano» يعني…',['أمتعة اليد','الأمتعة المشحونة','جواز السفر'],'أمتعة اليد','Equipaje de mano هو ما يحمله المسافر معه داخل الطائرة.'],
  ['«La confirmación» تعني…',['التأكيد','الإلغاء','التأخير'],'التأكيد','Confirmación هي إثبات أو رسالة تأكيد.']
]),
L(96, 'Cambios y devoluciones en una tienda — التبديل والإرجاع في المتجر', [
  ['devolver','يعيد / يرجع سلعة'], ['cambiar de talla','يبدل المقاس'], ['la talla','المقاس'], ['el recibo','الإيصال'], ['la devolución','الإرجاع'], ['no me queda bien','لا يناسبني'], ['demasiado grande','كبير جداً'], ['demasiado pequeño','صغير جداً']
], [
  ['Quiero cambiar esta camisa de talla.','أريد تبديل مقاس هذا القميص.'], ['No me queda bien; es demasiado grande.','لا يناسبني؛ إنه كبير جداً.'], ['¿Necesita el recibo para la devolución?','هل تحتاج إلى الإيصال للإرجاع؟'], ['Prefiero una talla más pequeña.','أفضل مقاساً أصغر.']
], [
  ['«La talla» تعني…',['المقاس','السعر','اللون'],'المقاس','Talla تشير إلى مقاس الملابس أو الأحذية.'],
  ['«El recibo» تعني…',['الإيصال','الحقيبة','الخصم'],'الإيصال','Recibo هو مستند يثبت عملية الشراء.'],
  ['«Devolver» تعني…',['يرجع سلعة','يشتري سلعة','يصل إلى المتجر'],'يرجع سلعة','Devolver تعني إعادة شيء إلى البائع أو صاحبه.'],
  ['«Demasiado pequeño» تعني…',['صغير جداً','كبير جداً','مناسب تماماً'],'صغير جداً','Demasiado تعني أكثر من اللازم، وpequeño تعني صغير.']
]),
L(97, 'Describir mi semana — وصف أسبوعي', [
  ['entre semana','خلال أيام الأسبوع'], ['los días laborables','أيام العمل'], ['el día libre','يوم الإجازة'], ['normalmente','عادةً'], ['a primera hora','في أول الوقت'], ['por la noche','في الليل'], ['una vez al mes','مرة في الشهر'], ['cada semana','كل أسبوع']
], [
  ['Entre semana trabajo y estudio español.','خلال أيام الأسبوع أعمل وأدرس الإسبانية.'], ['Normalmente hago deporte por la noche.','عادةً أمارس الرياضة في الليل.'], ['Mi día libre es el viernes.','يوم إجازتي هو الجمعة.'], ['Visito a mis padres una vez al mes.','أزور والديّ مرة في الشهر.']
], [
  ['«Entre semana» تعني…',['خلال أيام الأسبوع','في عطلة نهاية الأسبوع','مرة في الشهر'],'خلال أيام الأسبوع','Entre semana تشير إلى أيام العمل أو الدراسة.'],
  ['«Normalmente» تعني…',['عادةً','نادراً','فجأة'],'عادةً','Normalmente تصف ما يحدث في معظم الأوقات.'],
  ['«Una vez al mes» تعني…',['مرة في الشهر','مرتين في الأسبوع','كل يوم'],'مرة في الشهر','Una vez تعني مرة واحدة، وal mes تعني في الشهر.'],
  ['«El día libre» تعني…',['يوم الإجازة','يوم الاختبار','يوم السفر'],'يوم الإجازة','Día libre هو اليوم الذي لا يعمل فيه الشخص عادةً.']
]),
L(98, 'Mis gustos y mi entorno — أذواقي ومحيطي', [
  ['el entorno','المحيط'], ['la naturaleza','الطبيعة'], ['la ciudad','المدينة'], ['el campo','الريف'], ['ruidoso','صاخب'], ['tranquilo','هادئ'], ['preferir vivir','يفضل العيش'], ['estar cerca de','يكون قريباً من']
], [
  ['Prefiero vivir en una ciudad tranquila.','أفضل العيش في مدينة هادئة.'], ['Mi casa está cerca de un parque.','منزلي قريب من حديقة.'], ['El centro es ruidoso por la noche.','وسط المدينة صاخب في الليل.'], ['Me gusta pasar tiempo en la naturaleza.','أحب قضاء الوقت في الطبيعة.']
], [
  ['«El entorno» تعني…',['المحيط','الموعد','المتجر'],'المحيط','Entorno هو المكان والظروف المحيطة بالشخص.'],
  ['«El campo» في مقابل المدينة يعني…',['الريف','المطار','المكتب'],'الريف','Campo قد تعني الريف أو المناطق خارج المدينة.'],
  ['«Ruidoso» تعني…',['صاخب','هادئ','بعيد'],'صاخب','Ruidoso تصف مكاناً فيه ضوضاء كثيرة.'],
  ['«La naturaleza» تعني…',['الطبيعة','التكنولوجيا','المواصلات'],'الطبيعة','Naturaleza تشمل البيئة الطبيعية والنباتات والحيوانات.']
]),
L(99, 'Una conversación práctica completa — محادثة عملية متكاملة', [
  ['dar la bienvenida','يرحب'], ['explicar el motivo','يوضح السبب'], ['hacer una petición','يقدم طلباً'], ['responder con claridad','يرد بوضوح'], ['comprobar un dato','يتحقق من معلومة'], ['resolver una duda','يحل استفساراً'], ['aceptar una propuesta','يقبل اقتراحاً'], ['cerrar el diálogo','ينهي الحوار']
], [
  ['Buenos días, tengo una reserva a nombre de Sara.','صباح الخير، لدي حجز باسم سارة.'], ['Quisiera confirmar la hora de salida, por favor.','أود تأكيد وقت المغادرة من فضلك.'], ['La salida es a las once y el desayuno está incluido.','المغادرة في الحادية عشرة والإفطار مشمول.'], ['Perfecto, muchas gracias por la información.','ممتاز، شكراً جزيلاً على المعلومات.']
], [
  ['«A nombre de Sara» تعني…',['باسم سارة','من منزل سارة','مع سارة'],'باسم سارة','A nombre de تعني أن الحجز أو الوثيقة مسجلة باسم شخص.'],
  ['«Quisiera confirmar» تعني…',['أود أن أؤكد','لا أريد التأكيد','أكدت أمس'],'أود أن أؤكد','Quisiera صيغة مهذبة للتعبير عن الرغبة.'],
  ['«La salida es a las once» تعني…',['المغادرة في الحادية عشرة','الوصول في التاسعة','الإفطار في الحادية عشرة'],'المغادرة في الحادية عشرة','Salida تعني المغادرة، وa las once تحدد الساعة.'],
  ['«Perfecto, muchas gracias» تستخدم من أجل…',['الموافقة والشكر','الاعتذار','السؤال عن الاتجاهات'],'الموافقة والشكر','Perfecto تعبر عن قبول أو رضا، ثم يأتي الشكر.']
]),
L(100, 'Evaluación final A1: comunicarme de forma básica — التقييم النهائي A1: التواصل الأساسي', [
  ['comprensión básica','الفهم الأساسي'], ['presentación personal','التعريف بالنفس'], ['interacción cotidiana','التفاعل اليومي'], ['vocabulario frecuente','المفردات الشائعة'], ['frase sencilla','جملة بسيطة'], ['pregunta directa','سؤال مباشر'], ['respuesta adecuada','إجابة مناسبة'], ['confianza al hablar','الثقة أثناء التحدث']
], [
  ['Puedo presentarme, hablar de mi familia y describir mi rutina.','أستطيع تقديم نفسي والتحدث عن أسرتي ووصف روتيني.'], ['Puedo pedir comida, comprar un billete y preguntar por una dirección.','أستطيع طلب الطعام وشراء تذكرة والسؤال عن اتجاه.'], ['Si no entiendo, pido que repitan o hablen más despacio.','إذا لم أفهم أطلب منهم الإعادة أو التحدث ببطء أكثر.'], ['Puedo mantener una conversación sencilla en situaciones conocidas.','أستطيع إجراء محادثة بسيطة في المواقف المألوفة.']
], [
  ['ما المهارة التي يصفها «Puedo presentarme»؟',['التعريف بالنفس','حجز رحلة','وصف الطقس'],'التعريف بالنفس','Presentarse تعني تقديم النفس وذكر المعلومات الأساسية.'],
  ['«Pedir que repitan» تعني…',['طلب إعادة الكلام','طلب الحساب','طلب تذكرة'],'طلب إعادة الكلام','Repetir تعني يكرر، وpedir que تعني طلب أن يقوم شخص بفعل.'],
  ['«Una conversación sencilla» تعني…',['محادثة بسيطة','مقال أكاديمي','خطاب رسمي طويل'],'محادثة بسيطة','Sencilla تعني بسيطة أو غير معقدة.'],
  ['ما التصرف المناسب إذا لم تفهم؟',['أطلب الإعادة أو التحدث ببطء','أتظاهر بالفهم','أنهي الحديث فوراً'],'أطلب الإعادة أو التحدث ببطء','طلب التوضيح استراتيجية تواصل أساسية لمتعلم A1.']
])

);
})();
