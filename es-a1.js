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
])
);
})();
