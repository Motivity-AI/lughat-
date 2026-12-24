(function () {
'use strict';

/* LUGHAT GLOBAL — Español A2
   Foundation batch 001–010. Spanish remains unpublished. */
window.LESSONS_A2 = [];
const L = (n, t, w, s, c) => ({
  id: 'es-a2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

window.LESSONS_A2.push(
L(1, 'Pretérito perfecto: experiencias recientes — الماضي القريب والتجارب الحديثة', [
  ['he hablado','تحدثتُ'], ['has comido','أكلتَ'], ['ha vivido','عاش / سكن'], ['hemos viajado','سافرنا'], ['han llegado','وصلوا'], ['esta semana','هذا الأسبوع'], ['alguna vez','في أي وقت / من قبل'], ['todavía no','ليس بعد']
], [
  ['Esta semana he trabajado mucho.','عملت كثيراً هذا الأسبوع.'], ['¿Has visitado alguna vez Madrid?','هل زرت مدريد من قبل؟'], ['Hemos comido en un restaurante nuevo.','تناولنا الطعام في مطعم جديد.'], ['Mis amigos todavía no han llegado.','أصدقائي لم يصلوا بعد.']
], [
  ['«He hablado» تتكون من…',['haber + participio','ser + infinitivo','estar + gerundio'],'haber + participio','الماضي القريب يتكون من haber في المضارع واسم المفعول.'],
  ['«¿Has visitado…?» تسأل عن…',['تجربة سابقة مرتبطة بالحاضر','خطة مستقبلية فقط','عادة يومية'],'تجربة سابقة مرتبطة بالحاضر','Pretérito perfecto يستخدم كثيراً للسؤال عن الخبرات والتجارب.'],
  ['«Todavía no han llegado» تعني…',['لم يصلوا بعد','وصلوا أمس','سيصلون غداً'],'لم يصلوا بعد','Todavía no تنفي حدوث الفعل حتى هذه اللحظة.'],
  ['التصريف الصحيح مع nosotros هو…',['hemos viajado','han viajado','he viajado'],'hemos viajado','Nosotros يأخذ hemos في pretérito perfecto.']
]),
L(2, 'Pretérito indefinido regular — الماضي البسيط للأفعال المنتظمة', [
  ['ayer','أمس'], ['anoche','الليلة الماضية'], ['la semana pasada','الأسبوع الماضي'], ['compré','اشتريتُ'], ['comiste','أكلتَ'], ['vivió','عاش / سكن'], ['aprendimos','تعلمنا'], ['escribieron','كتبوا']
], [
  ['Ayer compré un libro interesante.','اشتريت كتاباً ممتعاً أمس.'], ['Anoche cenamos con nuestros vecinos.','تناولنا العشاء مع جيراننا الليلة الماضية.'], ['El año pasado vivió en Sevilla.','عاش في إشبيلية العام الماضي.'], ['Ellos escribieron tres correos.','كتبوا ثلاث رسائل إلكترونية.']
], [
  ['«Ayer» تعني…',['أمس','غداً','اليوم'],'أمس','Ayer تشير إلى يوم مضى وانتهى.'],
  ['اختر تصريف hablar مع yo في الماضي البسيط.',['hablé','hablaba','he hablado'],'hablé','أفعال -ar المنتظمة تأخذ النهاية -é مع yo.'],
  ['«Vivió» تعني…',['عاش / سكن','يعيش الآن','سوف يعيش'],'عاش / سكن','النهاية -ió هي صيغة él/ella لأفعال -ir المنتظمة في indefinido.'],
  ['«La semana pasada» تشير إلى…',['الأسبوع الماضي','الأسبوع القادم','كل أسبوع'],'الأسبوع الماضي','Pasada تعني الماضية، وتحدد فترة انتهت.']
]),
L(3, 'Indefinido irregular: verbos frecuentes — أفعال شائعة غير منتظمة في الماضي', [
  ['fui','ذهبت / كنت'], ['tuve','كان لديّ'], ['hice','فعلت / صنعت'], ['estuve','كنت (حالة أو مكان)'], ['pude','استطعت'], ['dije','قلت'], ['vine','أتيت'], ['puse','وضعت']
], [
  ['Ayer fui al centro en metro.','ذهبت إلى وسط المدينة بالمترو أمس.'], ['Tuve una reunión muy importante.','كان لدي اجتماع مهم جداً.'], ['Hice la cena para mi familia.','أعددت العشاء لأسرتي.'], ['Dijimos la verdad.','قلنا الحقيقة.']
], [
  ['«Fui» قد تكون ماضي أي فعلين؟',['ser e ir','tener y venir','hacer y decir'],'ser e ir','Fui هي صيغة الماضي البسيط لكل من ser وir.'],
  ['«Tuve» هي صيغة الماضي من…',['tener','estar','poner'],'tener','Tener يصبح tuve في صيغة yo من indefinido.'],
  ['«Hice la cena» تعني…',['أعددت العشاء','اشتريت العشاء','تناولت العشاء'],'أعددت العشاء','Hice هو الماضي من hacer.'],
  ['«Pude» تعني…',['استطعت','وضعت','أتيت'],'استطعت','Pude هو الماضي من poder.']
]),
L(4, 'Pretérito imperfecto: hábitos y descripciones — الماضي المستمر للعادات والوصف', [
  ['antes','سابقاً'], ['cuando era niño','عندما كنت طفلاً'], ['solía','كنت معتاداً على'], ['jugaba','كنت ألعب'], ['vivíamos','كنا نعيش'], ['tenía','كان لديّ'], ['hacía buen tiempo','كان الطقس جميلاً'], ['cada verano','كل صيف']
], [
  ['Cuando era niño, jugaba al fútbol.','عندما كنت طفلاً كنت ألعب كرة القدم.'], ['Antes vivíamos cerca del mar.','كنا نعيش سابقاً بالقرب من البحر.'], ['Mi abuela tenía una casa grande.','كانت جدتي تملك منزلاً كبيراً.'], ['Cada verano íbamos a la playa.','كنا نذهب إلى الشاطئ كل صيف.']
], [
  ['Imperfecto يستخدم غالباً للتعبير عن…',['العادات والوصف في الماضي','حدث واحد مكتمل فقط','أمر مستقبلي'],'العادات والوصف في الماضي','Imperfecto يصف الخلفية والعادات والحالات الماضية.'],
  ['«Jugaba» تعني…',['كنت ألعب / كان يلعب','لعبت مرة واحدة','سألعب'],'كنت ألعب / كان يلعب','النهاية -aba تستخدم مع أفعال -ar في imperfecto.'],
  ['«Cada verano» تعني…',['كل صيف','الصيف الماضي فقط','الصيف القادم'],'كل صيف','Cada تشير إلى التكرار المنتظم.'],
  ['اختر: Nosotros ___ en Madrid.',['vivíamos','vivimos ayer','viviremos'],'vivíamos','Vivíamos هي صيغة nosotros من vivir في imperfecto.']
]),
L(5, 'Indefinido o imperfecto — التمييز بين الماضي البسيط والماضي الوصفي', [
  ['de repente','فجأة'], ['mientras','بينما'], ['una vez','ذات مرة'], ['en aquella época','في تلك الفترة'], ['interrumpir','يقاطع'], ['ocurrir','يحدث'], ['la infancia','الطفولة'], ['el recuerdo','الذكرى']
], [
  ['Mientras estudiaba, sonó el teléfono.','بينما كنت أدرس، رن الهاتف.'], ['Ayer llovía cuando salí de casa.','كانت السماء تمطر أمس عندما خرجت من المنزل.'], ['De repente, vimos un coche rojo.','فجأة رأينا سيارة حمراء.'], ['Cuando vivía allí, conocí a muchos vecinos.','عندما كنت أعيش هناك، تعرفت إلى جيران كثيرين.']
], [
  ['في «Mientras estudiaba, sonó el teléfono» الفعل sonó يصف…',['حدثاً وقع وقطع الفعل المستمر','عادة يومية','وصفاً ثابتاً فقط'],'حدثاً وقع وقطع الفعل المستمر','Indefinido يحدد الحدث المكتمل الذي وقع أثناء الخلفية المستمرة.'],
  ['«Mientras» تعني…',['بينما','فجأة','ذات مرة'],'بينما','Mientras تربط حدثين متزامنين غالباً.'],
  ['«De repente» تعني…',['فجأة','عادةً','في المستقبل'],'فجأة','De repente تقدم حدثاً مفاجئاً.'],
  ['أي زمن يناسب وصف عادة قديمة؟',['imperfecto','indefinido دائماً','futuro'],'imperfecto','Imperfecto هو الزمن المعتاد لوصف العادات المتكررة في الماضي.']
]),
L(6, 'Pronombres de objeto directo — ضمائر المفعول به المباشر', [
  ['lo','إياه / ـه للمذكر'], ['la','إياها / ـها للمؤنث'], ['los','إياهم / ـهم'], ['las','إياهن / ـهن'], ['comprarlo','شراؤه'], ['verla','رؤيتها'], ['conocerlos','معرفتهم'], ['necesitarla','الحاجة إليها']
], [
  ['¿Tienes el libro? Sí, lo tengo.','هل لديك الكتاب؟ نعم، لديّه.'], ['¿Conoces a Marta? Sí, la conozco.','هل تعرف مارتا؟ نعم، أعرفها.'], ['Las llaves están aquí; las encontré.','المفاتيح هنا؛ وجدتها.'], ['Quiero comprarlo mañana.','أريد شراءه غداً.']
], [
  ['«Lo» يحل محل مفعول به…',['مذكر مفرد','مؤنث مفرد','جمع مؤنث'],'مذكر مفرد','Lo يستخدم للمفعول به المباشر المذكر المفرد.'],
  ['اختر: ¿Tienes la carta? Sí, ___ tengo.',['la','lo','los'],'la','Carta مؤنث مفرد، لذلك نستخدم la.'],
  ['«Las encontré» تعني…',['وجدتهن','وجدته','وجدناهم'],'وجدتهن','Las تعود على اسم مؤنث جمع مثل llaves.'],
  ['في «Quiero comprarlo»، الضمير lo يعود على…',['شيء مذكر مفرد','شخص مؤنث','أشخاص جمع'],'شيء مذكر مفرد','الضمير lo يرتبط بالمفعول به المذكر المفرد.']
]),
L(7, 'Pronombres de objeto indirecto — ضمائر المفعول به غير المباشر', [
  ['me','لي / إليّ'], ['te','لك / إليك'], ['le','له / لها'], ['nos','لنا / إلينا'], ['os','لكم'], ['les','لهم / لهن'], ['prestar','يعير'], ['explicar','يشرح']
], [
  ['Mi amiga me presta su bicicleta.','صديقتي تعيرني دراجتها.'], ['Te explico el ejercicio ahora.','أشرح لك التمرين الآن.'], ['El profesor les da los resultados.','المعلم يعطيهم النتائج.'], ['¿Puedes enviarnos la dirección?','هل يمكنك إرسال العنوان إلينا؟']
], [
  ['«Me» في «me presta» تعني…',['لي / إليّ','له','لهم'],'لي / إليّ','Me ضمير مفعول غير مباشر مع المتكلم المفرد.'],
  ['«Les» تستخدم للإشارة إلى…',['لهم أو لهن','لي','لك'],'لهم أو لهن','Les ضمير غير مباشر للجمع.'],
  ['اختر: El profesor ___ explica la lección a nosotros.',['nos','les','te'],'nos','A nosotros تقابلها صيغة الضمير nos.'],
  ['«Prestar» تعني…',['يعير','يبيع','يشرح'],'يعير','Prestar تعني إعطاء شيء لشخص ليستعمله ثم يعيده.']
]),
L(8, 'Expresar gustos y reacciones — التعبير عن الأذواق وردود الفعل', [
  ['me encanta','أحب كثيراً'], ['me interesa','يهمني'], ['me preocupa','يقلقني'], ['me sorprende','يدهشني'], ['me parece','يبدو لي'], ['estar de acuerdo','يوافق'], ['no estoy de acuerdo','لا أوافق'], ['tener razón','يكون على حق']
], [
  ['Me interesa aprender otros idiomas.','يهمني تعلم لغات أخرى.'], ['Me preocupa llegar tarde.','يقلقني أن أصل متأخراً.'], ['Me parece una buena idea.','تبدو لي فكرة جيدة.'], ['Estoy de acuerdo contigo.','أنا موافق معك.']
], [
  ['«Me parece» تعني…',['يبدو لي','أنا أملك','أنا أذهب'],'يبدو لي','Parecer يستخدم للتعبير عن الرأي أو الانطباع.'],
  ['«Estoy de acuerdo» تعني…',['أنا موافق','أنا متأخر','أنا قلق'],'أنا موافق','De acuerdo تعبير للموافقة.'],
  ['«Tener razón» تعني…',['يكون على حق','يشعر بالخوف','يحتاج إلى مساعدة'],'يكون على حق','Tener razón تعني أن كلام الشخص صحيح.'],
  ['«Me sorprende» تعني…',['يدهشني','يقلقني','يعجبني دائماً'],'يدهشني','Sorprender تعني إحداث الدهشة.']
]),
L(9, 'Comparativos y superlativos — المقارنة وصيغ التفضيل', [
  ['el más rápido','الأسرع'], ['la más interesante','الأكثر إثارة للاهتمام'], ['tan importante como','بأهمية مثل'], ['mucho mejor','أفضل بكثير'], ['el menos caro','الأقل سعراً'], ['el peor','الأسوأ'], ['la mayoría','الأغلبية'], ['comparar','يقارن']
], [
  ['Este tren es mucho más rápido que el autobús.','هذا القطار أسرع بكثير من الحافلة.'], ['Es la película más interesante del año.','إنه الفيلم الأكثر إثارة للاهتمام في السنة.'], ['Mi habitación es tan grande como la tuya.','غرفتي كبيرة مثل غرفتك.'], ['Esta opción es la menos cara.','هذا الخيار الأقل سعراً.']
], [
  ['«El más rápido» تعني…',['الأسرع','الأبطأ','الأغلى'],'الأسرع','Más مع الصفة يصنع صيغة التفضيل الأعلى عند المقارنة.'],
  ['«Tan… como» تعبر عن…',['المساواة','التفوق','النقص'],'المساواة','Tan…como تستخدم لمقارنة شيئين متساويين في الصفة.'],
  ['«El menos caro» تعني…',['الأقل سعراً','الأكثر سعراً','الأسرع'],'الأقل سعراً','Menos مع الصفة تعبر عن الدرجة الأقل.'],
  ['«Mucho mejor» تعني…',['أفضل بكثير','أسوأ بكثير','أكثر تكلفة'],'أفضل بكثير','Mejor صيغة غير منتظمة للمقارنة وتعني أفضل.']
]),
L(10, 'Planes y futuro próximo — الخطط والمستقبل القريب', [
  ['voy a estudiar','سوف أدرس'], ['vas a salir','سوف تخرج'], ['vamos a viajar','سوف نسافر'], ['el próximo mes','الشهر القادم'], ['dentro de dos días','بعد يومين'], ['tener pensado','ينوي'], ['planear','يخطط'], ['decidir','يقرر']
], [
  ['Voy a visitar a mis padres el domingo.','سأزور والديّ يوم الأحد.'], ['Vamos a viajar dentro de dos días.','سنسافر بعد يومين.'], ['Tengo pensado cambiar de trabajo.','أنوي تغيير عملي.'], ['¿Qué vas a hacer el próximo mes?','ماذا ستفعل الشهر القادم؟']
], [
  ['«Voy a estudiar» تعني…',['سوف أدرس','درست أمس','كنت أدرس'],'سوف أدرس','Ir a + infinitivo يستخدم للتعبير عن المستقبل القريب أو الخطة.'],
  ['«Dentro de dos días» تعني…',['بعد يومين','قبل يومين','كل يومين'],'بعد يومين','Dentro de يحدد زمناً في المستقبل بعد مدة معينة.'],
  ['«Planear» تعني…',['يخطط','ينسى','يصل'],'يخطط','Planear هو وضع خطة لعمل مستقبلي.'],
  ['اختر صيغة المستقبل القريب مع nosotros: ___ a viajar.',['Vamos','Voy','Van'],'Vamos','Nosotros يستخدم vamos a + المصدر.']
]),

L(11, 'Por y para — الفرق بين Por وPara', [
  ['por la mañana','في الصباح'], ['por eso','لذلك'], ['por ejemplo','على سبيل المثال'], ['para mí','بالنسبة لي'], ['para estudiar','من أجل الدراسة'], ['para mañana','بحلول الغد'], ['el motivo','السبب'], ['el objetivo','الهدف']
], [
  ['Estudio español para trabajar en España.','أدرس الإسبانية من أجل العمل في إسبانيا.'], ['Gracias por tu ayuda.','شكراً على مساعدتك.'], ['Salimos por la mañana.','نخرج في الصباح.'], ['Este regalo es para mi hermana.','هذه الهدية لأختي.']
], [
  ['«Para estudiar» تدل على…',['الغاية أو الهدف','السبب السابق فقط','المكان'],'الغاية أو الهدف','Para تستخدم كثيراً للتعبير عن الهدف أو الغاية.'],
  ['«Gracias por tu ayuda» تستخدم por من أجل…',['ذكر سبب الشكر','تحديد وجهة السفر','تحديد موعد'],'ذكر سبب الشكر','Por تأتي هنا لتوضيح سبب الامتنان.'],
  ['«Para mañana» تعني…',['بحلول الغد','منذ الأمس','كل صباح'],'بحلول الغد','Para مع موعد نهائي تعني بحلول ذلك الوقت.'],
  ['«Por ejemplo» تعني…',['على سبيل المثال','من أجل العمل','بسبب ذلك'],'على سبيل المثال','Por ejemplo تقدم مثالاً توضيحياً.']
]),
L(12, 'El imperativo afirmativo — صيغة الأمر المثبتة', [
  ['escucha','استمع'], ['lee','اقرأ'], ['escribe','اكتب'], ['abre','افتح'], ['cierra','أغلق'], ['ven','تعال'], ['haz','افعل'], ['pon','ضع']
], [
  ['Escucha con atención.','استمع بانتباه.'], ['Lee las instrucciones antes de empezar.','اقرأ التعليمات قبل أن تبدأ.'], ['Haz los ejercicios en tu cuaderno.','حل التمارين في دفترك.'], ['Pon las llaves sobre la mesa.','ضع المفاتيح على الطاولة.']
], [
  ['«Haz» هي صيغة الأمر من…',['hacer','tener','venir'],'hacer','Haz هو أمر غير منتظم من hacer.'],
  ['«Cierra la puerta» تعني…',['أغلق الباب','افتح الباب','نظف الباب'],'أغلق الباب','Cierra هو أمر من cerrar.'],
  ['«Ven aquí» تعني…',['تعال هنا','اذهب هناك','اجلس هنا'],'تعال هنا','Ven هو أمر غير منتظم من venir.'],
  ['«Pon el libro aquí» تعني…',['ضع الكتاب هنا','اقرأ الكتاب هنا','اشتر الكتاب هنا'],'ضع الكتاب هنا','Pon هو أمر غير منتظم من poner.']
]),
L(13, 'El imperativo negativo y las instrucciones — الأمر المنفي والتعليمات', [
  ['no hables','لا تتحدث'], ['no comas','لا تأكل'], ['no escribas','لا تكتب'], ['no salgas','لا تخرج'], ['tener cuidado','ينتبه / يحذر'], ['seguir las instrucciones','يتبع التعليمات'], ['prohibido','ممنوع'], ['permitido','مسموح']
], [
  ['No hables durante la película.','لا تتحدث أثناء الفيلم.'], ['No comas en la biblioteca.','لا تأكل في المكتبة.'], ['No salgas sin tu documento.','لا تخرج من دون وثيقتك.'], ['Sigue las instrucciones y ten cuidado.','اتبع التعليمات وانتبه.']
], [
  ['«No hables» تعني…',['لا تتحدث','تحدث','لا تكتب'],'لا تتحدث','النهي مع tú يستخدم no ثم صيغة الأمر المنفي.'],
  ['«Prohibido fumar» تعني…',['التدخين ممنوع','التدخين مسموح','التدخين مطلوب'],'التدخين ممنوع','Prohibido تعني محظور أو ممنوع.'],
  ['«No salgas» هي صيغة نهي من…',['salir','ser','saber'],'salir','Salir يصبح salgas في الأمر المنفي مع tú.'],
  ['«Permitido» تعني…',['مسموح','ممنوع','خطر'],'مسموح','Permitido عكس prohibido.']
]),
L(14, 'Se impersonal y usos de se — استخدام Se للتعميم', [
  ['se habla','يُتحدث / يتحدث الناس'], ['se vive','يعيش الناس'], ['se necesita','هناك حاجة إلى'], ['se puede','يمكن'], ['se vende','يباع'], ['se busca','يُبحث عن'], ['en general','بشكل عام'], ['la norma','القاعدة']
], [
  ['En esta ciudad se habla español.','في هذه المدينة يتحدث الناس الإسبانية.'], ['Aquí se puede pagar con tarjeta.','يمكن الدفع بالبطاقة هنا.'], ['Se necesita experiencia para este trabajo.','هناك حاجة إلى خبرة لهذه الوظيفة.'], ['En esta tienda se venden libros usados.','تباع كتب مستعملة في هذا المتجر.']
], [
  ['«Se puede pagar» تعني…',['يمكن الدفع','يجب الدفع فقط','لا يمكن الدفع'],'يمكن الدفع','Se puede تعبر عن إمكانية عامة دون تحديد الفاعل.'],
  ['«Se habla español» تعني…',['يتحدث الناس الإسبانية','أنا أتحدث الإسبانية','سوف نتحدث الإسبانية'],'يتحدث الناس الإسبانية','Se impersonal يستخدم للتعميم عندما لا نحدد الفاعل.'],
  ['«Se necesita experiencia» تعني…',['هناك حاجة إلى خبرة','الخبرة غير مطلوبة','الخبرة متاحة للجميع'],'هناك حاجة إلى خبرة','Se necesita تعبر عن متطلب عام.'],
  ['«En general» تعني…',['بشكل عام','في الوقت الحالي','في الماضي'],'بشكل عام','En general تقدم حكماً عاماً أو وصفاً واسعاً.']
]),
L(15, 'Presente simple o progresivo — المضارع البسيط والمستمر', [
  ['normalmente trabajo','أعمل عادةً'], ['ahora estoy trabajando','أعمل الآن'], ['cada día estudio','أدرس كل يوم'], ['en este momento leo','أقرأ في هذه اللحظة'], ['la costumbre','العادة'], ['la acción temporal','الفعل المؤقت'], ['habitualmente','عادةً'], ['actualmente','حالياً']
], [
  ['Normalmente trabajo en casa, pero hoy estoy trabajando en la oficina.','أعمل عادةً في المنزل، لكنني أعمل اليوم في المكتب.'], ['Cada día estudio una hora.','أدرس ساعة كل يوم.'], ['Ahora estamos preparando la cena.','نحن نحضر العشاء الآن.'], ['Actualmente vive en otra ciudad.','هو يعيش حالياً في مدينة أخرى.']
], [
  ['المضارع البسيط يستخدم عادةً لوصف…',['العادات والحقائق','فعلاً يحدث الآن فقط','حدثاً انتهى أمس'],'العادات والحقائق','Presente simple يصف العادات والحقائق العامة.'],
  ['«Estoy trabajando ahora» تصف…',['فعلاً جارياً الآن','عادة يومية ثابتة','حدثاً قديماً'],'فعلاً جارياً الآن','Estar + gerundio يركز على فعل مستمر في لحظة الكلام.'],
  ['«Habitualmente» تعني…',['عادةً','فجأة','نادراً جداً'],'عادةً','Habitualmente تدل على التكرار المعتاد.'],
  ['«Actualmente» تعني…',['حالياً','سابقاً','غداً'],'حالياً','Actualmente تشير إلى الفترة الحالية.']
]),
L(16, 'Oraciones relativas con que y donde — جمل الوصل باستخدام Que وDonde', [
  ['la persona que','الشخص الذي'], ['el lugar donde','المكان الذي'], ['el libro que','الكتاب الذي'], ['la ciudad donde','المدينة التي'], ['conocer a alguien','يتعرف إلى شخص'], ['vivir en','يسكن في'], ['explicar','يشرح'], ['describir','يصف']
], [
  ['La mujer que trabaja aquí es mi tía.','المرأة التي تعمل هنا هي عمتي.'], ['Esta es la ciudad donde nací.','هذه هي المدينة التي وُلدت فيها.'], ['El libro que me prestaste es interesante.','الكتاب الذي أعرتني إياه ممتع.'], ['Busco un lugar donde pueda estudiar.','أبحث عن مكان يمكنني الدراسة فيه.']
], [
  ['«Que» في «la persona que trabaja» تربط…',['الاسم بوصف أو معلومة عنه','الفعل بالمستقبل','السؤال بالجواب'],'الاسم بوصف أو معلومة عنه','Que تقدم جملة وصفية تحدد الشخص أو الشيء.'],
  ['«Donde» تستخدم للإشارة إلى…',['المكان','الزمان','السبب'],'المكان','Donde تعني حيث أو المكان الذي.'],
  ['«La ciudad donde nací» تعني…',['المدينة التي وُلدت فيها','المدينة التي سأزورها','المدينة التي أعمل فيها'],'المدينة التي وُلدت فيها','Donde تربط المدينة بالمعلومة المتعلقة بمكان الولادة.'],
  ['«El libro que me prestaste» هو…',['الكتاب الذي أعرتني إياه','الكتاب الذي اشتريته','الكتاب الذي كتبته'],'الكتاب الذي أعرتني إياه','Que تربط الكتاب بالفعل الذي قام به المخاطب.']
]),
L(17, 'Adverbios de cantidad y frecuencia — ظروف الكمية والتكرار', [
  ['demasiado','أكثر من اللازم'], ['bastante','إلى حد كبير / كافٍ'], ['apenas','بالكاد'], ['casi','تقريباً'], ['raramente','نادراً'], ['frecuentemente','بشكل متكرر'], ['por lo menos','على الأقل'], ['la cantidad','الكمية']
], [
  ['Hay demasiada gente en el autobús.','هناك عدد كبير أكثر من اللازم في الحافلة.'], ['Estudio bastante para el examen.','أدرس كثيراً بما يكفي للاختبار.'], ['Apenas tengo tiempo hoy.','ليس لدي وقت تقريباً اليوم.'], ['Voy al gimnasio por lo menos dos veces por semana.','أذهب إلى النادي الرياضي مرتين أسبوعياً على الأقل.']
], [
  ['«Demasiado» تعني…',['أكثر من اللازم','بالكاد','نادراً'],'أكثر من اللازم','Demasiado تدل على كمية أو درجة زائدة.'],
  ['«Apenas» تعني…',['بالكاد','كثيراً جداً','دائماً'],'بالكاد','Apenas تشير إلى مقدار ضئيل جداً.'],
  ['«Por lo menos» تعني…',['على الأقل','على الأكثر','في النهاية'],'على الأقل','Por lo menos تحدد الحد الأدنى.'],
  ['«Frecuentemente» تعني…',['بشكل متكرر','نادراً','مرة واحدة'],'بشكل متكرر','Frecuentemente تعني كثير التكرار.']
]),
L(18, 'Preposiciones de tiempo y lugar — حروف الجر للزمان والمكان', [
  ['desde hace','منذ مدة'], ['durante','خلال'], ['hasta','حتى'], ['hacia','نحو'], ['alrededor de','حوالي'], ['a través de','عبر'], ['junto a','بجوار'], ['enfrente de','مقابل']
], [
  ['Vivo aquí desde hace tres años.','أعيش هنا منذ ثلاث سنوات.'], ['Durante el verano trabajamos menos.','خلال الصيف نعمل أقل.'], ['Caminamos hacia la estación.','نسير نحو المحطة.'], ['La farmacia está junto a la biblioteca.','الصيدلية بجوار المكتبة.']
], [
  ['«Desde hace tres años» تعني…',['منذ ثلاث سنوات','بعد ثلاث سنوات','لمدة ثلاث ساعات'],'منذ ثلاث سنوات','Desde hace تربط بداية حالة مستمرة بالوقت الحالي.'],
  ['«Durante el verano» تعني…',['خلال الصيف','قبل الصيف','بعد الصيف'],'خلال الصيف','Durante تحدد الفترة التي يحدث فيها الفعل.'],
  ['«Hacia la estación» تعني…',['نحو المحطة','داخل المحطة','خارج المحطة'],'نحو المحطة','Hacia تدل على الاتجاه.'],
  ['«Junto a» تعني…',['بجوار','بعيداً عن','في الداخل'],'بجوار','Junto a تصف القرب المكاني.']
]),
L(19, 'Condicional para pedir con cortesía — الشرط للتعبير عن الطلب المهذب', [
  ['me gustaría','أود'], ['podría','هل يمكن / يستطيع؟'], ['querría','أرغب'], ['sería posible','هل سيكون ممكناً؟'], ['hacer el favor','يتفضل'], ['la solicitud','الطلب'], ['la disponibilidad','التوفر'], ['agradecería','سأكون ممتناً']
], [
  ['Me gustaría reservar una habitación.','أود حجز غرفة.'], ['¿Podría ayudarme con este formulario?','هل يمكن أن تساعدني في هذه الاستمارة؟'], ['¿Sería posible cambiar la fecha?','هل سيكون من الممكن تغيير التاريخ؟'], ['Le agradecería una respuesta.','سأكون ممتناً للحصول على رد.']
], [
  ['«Me gustaría» تستخدم للتعبير عن…',['رغبة مهذبة','أمر مباشر','حدث ماضٍ'],'رغبة مهذبة','الشرط يجعل الطلب أقل مباشرة وأكثر تهذيباً.'],
  ['«¿Podría ayudarme?» تعني…',['هل يمكن أن تساعدني؟','هل ساعدتني أمس؟','هل تساعدني دائماً؟'],'هل يمكن أن تساعدني؟','Podría صيغة شرطية مهذبة من poder.'],
  ['«Sería posible» تعني…',['هل سيكون ممكناً؟','كان مستحيلاً','هو ممكن الآن بالتأكيد'],'هل سيكون ممكناً؟','Sería صيغة الشرط من ser.'],
  ['«Le agradecería» تعني…',['سأكون ممتناً لك','أنا غاضب منك','لا أحتاج إلى شيء'],'سأكون ممتناً لك','Agradecería صيغة مهذبة للتعبير عن الامتنان.']
]),
L(20, 'Narrar una experiencia completa — سرد تجربة متكاملة', [
  ['la experiencia inolvidable','التجربة التي لا تُنسى'], ['al principio','في البداية'], ['más tarde','لاحقاً'], ['mientras tanto','في أثناء ذلك'], ['por suerte','لحسن الحظ'], ['al final','في النهاية'], ['sentirse','يشعر'], ['recordar','يتذكر']
], [
  ['El año pasado viajé a Granada por primera vez.','سافرت العام الماضي إلى غرناطة لأول مرة.'], ['Al principio estaba nervioso porque no conocía a nadie.','في البداية كنت متوتراً لأنني لم أكن أعرف أحداً.'], ['Más tarde conocí a una familia muy amable.','لاحقاً تعرفت إلى أسرة لطيفة جداً.'], ['Al final fue una experiencia inolvidable.','في النهاية كانت تجربة لا تُنسى.']
], [
  ['«Al principio» تعني…',['في البداية','في النهاية','في أثناء ذلك'],'في البداية','Al principio تستخدم لتقديم أول مرحلة من السرد.'],
  ['«Mientras tanto» تعني…',['في أثناء ذلك','بعد سنوات','فجأة فقط'],'في أثناء ذلك','Mientras tanto تربط أحداثاً متزامنة.'],
  ['«Por suerte» تعني…',['لحسن الحظ','لسوء الحظ','بالتأكيد'],'لحسن الحظ','Por suerte تقدم نتيجة إيجابية أو أمراً ساراً.'],
  ['في السرد، أي زمن يصف خلفية أو شعوراً مستمراً؟',['imperfecto','imperativo','futuro'],'imperfecto','Imperfecto يصف الخلفية والحالات التي كانت مستمرة في الماضي.']
])
,

L(21, 'Combinación de pronombres: se lo, se la — اجتماع الضمائر', [
  ['se lo doy','أعطيه له / لها'], ['se la envío','أرسلها له / لها'], ['se los compro','أشتريها لهم'], ['se las explico','أشرحها لهم'], ['el destinatario','المستلم'], ['el objeto directo','المفعول به المباشر'], ['el objeto indirecto','المفعول به غير المباشر'], ['la combinación','التركيب']
], [
  ['El libro es para Ana; se lo doy mañana.','الكتاب لآنا؛ سأعطيه لها غداً.'], ['La carta es para mis padres; se la envío hoy.','الرسالة لوالديّ؛ أرسلها لهما اليوم.'], ['Los documentos son para ellos; se los llevo.','المستندات لهم؛ أحضرها لهم.'], ['Las instrucciones son para vosotros; se las explico ahora.','التعليمات لكم؛ أشرحها لكم الآن.']
], [
  ['عند اجتماع le مع lo تتحول le إلى…',['se','me','te'],'se','قبل lo/la/los/las تتحول le وles إلى se.'],
  ['«Se la envío» تعني…',['أرسلها له / لها','أرسلها لنفسي','يرسلها إليّ'],'أرسلها له / لها','Se تمثل المفعول غير المباشر وla تمثل المفعول المباشر المؤنث.'],
  ['في «Se los compro»، الضمير los يعود على…',['أشياء مذكرة جمع','شخص مؤنث مفرد','أشخاص مؤنث جمع'],'أشياء مذكرة جمع','Los هو ضمير المفعول المباشر المذكر الجمع.'],
  ['«El destinatario» هو…',['المستلم','المرسل','المترجم'],'المستلم','Destinatario هو الشخص الذي يتلقى الرسالة أو الشيء.']
]),
L(22, 'Verbos reflexivos en pasado — الأفعال الانعكاسية في الماضي', [
  ['me levanté','نهضتُ'], ['te duchaste','استحممتَ'], ['se vistió','ارتدى ملابسه'], ['nos acostamos','ذهبنا إلى الفراش'], ['se despertaron','استيقظوا'], ['la rutina de ayer','روتين الأمس'], ['temprano','مبكراً'], ['tarde','متأخراً']
], [
  ['Ayer me levanté a las seis.','نهضت أمس في السادسة.'], ['Mi hermana se duchó después de correr.','استحمت أختي بعد الجري.'], ['Nos acostamos muy tarde anoche.','ذهبنا إلى الفراش متأخرين جداً الليلة الماضية.'], ['Los niños se despertaron temprano.','استيقظ الأطفال مبكراً.']
], [
  ['«Me levanté» تعني…',['نهضتُ','أنهض عادةً','سأنهض'],'نهضتُ','Me levanté هي صيغة الماضي البسيط للفعل الانعكاسي levantarse.'],
  ['«Se vistió» تعني…',['ارتدى ملابسه','خلع ملابسه','استحم'],'ارتدى ملابسه','Vestirse في الماضي مع él/ella تصبح se vistió.'],
  ['«Nos acostamos» في سياق أمس تعني…',['ذهبنا إلى الفراش','نذهب كل يوم إلى الفراش','سنذهب إلى الفراش'],'ذهبنا إلى الفراش','السياق الزمني anoche يجعل الفعل ماضياً.'],
  ['الضمير الانعكاسي مع nosotros هو…',['nos','se','les'],'nos','Nos يرافق أفعال nosotros الانعكاسية.']
]),
L(23, 'Futuro simple: predicciones y decisiones — المستقبل البسيط والتوقعات والقرارات', [
  ['viajaré','سأسافر'], ['tendrás','سيكون لديك'], ['podremos','سنستطيع'], ['harán','سيفعلون'], ['habrá','سيكون هناك'], ['probablemente','على الأرجح'], ['el año que viene','العام القادم'], ['en el futuro','في المستقبل']
], [
  ['El año que viene viajaré a Chile.','سأسافر إلى تشيلي العام القادم.'], ['Probablemente tendremos más tiempo.','على الأرجح سيكون لدينا وقت أكثر.'], ['Mañana hará buen tiempo.','سيكون الطقس جميلاً غداً.'], ['En el futuro habrá nuevas oportunidades.','ستكون هناك فرص جديدة في المستقبل.']
], [
  ['«Viajaré» تعني…',['سأسافر','سافرت','كنت أسافر'],'سأسافر','النهاية -é تصنع المستقبل البسيط مع yo.'],
  ['«Habrá» تعني…',['سيكون هناك','كان هناك','يوجد الآن فقط'],'سيكون هناك','Habrá هي صيغة المستقبل من haber.'],
  ['«El año que viene» تعني…',['العام القادم','العام الماضي','هذا الشهر'],'العام القادم','Viene هنا تعني القادم.'],
  ['«Probablemente» تعني…',['على الأرجح','بالتأكيد','نادراً'],'على الأرجح','Probablemente تشير إلى احتمال مرجح.']
]),
L(24, 'Pedir y dar consejos — طلب النصيحة وتقديمها', [
  ['deberías','ينبغي لك'], ['podrías','يمكنك / بإمكانك'], ['te recomiendo','أنصحك'], ['es mejor','من الأفضل'], ['tener que','يجب أن'], ['la sugerencia','الاقتراح'], ['la solución','الحل'], ['el consejo','النصيحة']
], [
  ['Deberías descansar un poco.','ينبغي لك أن ترتاح قليلاً.'], ['Te recomiendo visitar el museo.','أنصحك بزيارة المتحف.'], ['Podrías hablar con tu profesor.','يمكنك التحدث مع معلمك.'], ['Es mejor salir temprano para evitar el tráfico.','من الأفضل الخروج مبكراً لتجنب الازدحام.']
], [
  ['«Deberías» تستخدم لتقديم…',['نصيحة','أمر ماضٍ','وصف مكان'],'نصيحة','Deberías صيغة شرطية من deber وتستخدم للنصيحة.'],
  ['«Te recomiendo» تعني…',['أنصحك','أحذرك','أشكرك'],'أنصحك','Recomendar تعني تقديم توصية أو نصيحة.'],
  ['«Es mejor» تعني…',['من الأفضل','من المستحيل','من المؤكد'],'من الأفضل','Es mejor تقدم خياراً تراه أكثر ملاءمة.'],
  ['«El consejo» تعني…',['النصيحة','القرار','الموعد'],'النصيحة','Consejo هو اقتراح يساعد شخصاً على اتخاذ قرار.']
]),
L(25, 'Marcadores temporales del pasado — مؤشرات الزمن في الماضي', [
  ['hace dos años','منذ عامين'], ['hace un momento','منذ لحظة'], ['el otro día','في اليوم الآخر'], ['la semana anterior','الأسبوع السابق'], ['desde entonces','منذ ذلك الحين'], ['hasta aquel día','حتى ذلك اليوم'], ['recientemente','مؤخراً'], ['ya','بالفعل']
], [
  ['Hace dos años empecé a estudiar español.','بدأت دراسة الإسبانية منذ عامين.'], ['El otro día encontré a un viejo amigo.','التقيت صديقاً قديماً في اليوم الآخر.'], ['Desde entonces vivimos en esta ciudad.','منذ ذلك الحين نعيش في هذه المدينة.'], ['Recientemente he cambiado de trabajo.','غيّرت عملي مؤخراً.']
], [
  ['«Hace dos años» تعني…',['منذ عامين','بعد عامين','كل عامين'],'منذ عامين','Hace مع مدة زمنية تحدد وقتاً مضى.'],
  ['«El otro día» تعني…',['في اليوم الآخر','غداً','كل يوم'],'في اليوم الآخر','التعبير يشير إلى يوم قريب في الماضي.'],
  ['«Desde entonces» تعني…',['منذ ذلك الحين','قبل ذلك','في الوقت نفسه'],'منذ ذلك الحين','Desde entonces تربط حدثاً ماضياً بفترة تالية له.'],
  ['«Recientemente» تعني…',['مؤخراً','سابقاً جداً','في المستقبل'],'مؤخراً','Recientemente تشير إلى وقت قريب.']
]),
L(26, 'Participios irregulares — أسماء المفعول غير المنتظمة', [
  ['hecho','مفعول من hacer'], ['dicho','مفعول من decir'], ['visto','مفعول من ver'], ['escrito','مفعول من escribir'], ['puesto','مفعول من poner'], ['abierto','مفعول من abrir'], ['vuelto','مفعول من volver'], ['roto','مفعول من romper']
], [
  ['He hecho todos los ejercicios.','أنجزت جميع التمارين.'], ['Nunca he visto esa película.','لم أشاهد ذلك الفيلم قط.'], ['¿Has escrito el correo?','هل كتبت البريد الإلكتروني؟'], ['La tienda ha abierto temprano.','فتح المتجر مبكراً.']
], [
  ['«Hecho» هو اسم المفعول من…',['hacer','decir','ver'],'hacer','Hacer له اسم مفعول غير منتظم هو hecho.'],
  ['«Visto» هو اسم المفعول من…',['ver','volver','vivir'],'ver','Ver يتحول إلى visto.'],
  ['«Escrito» هو اسم المفعول من…',['escribir','abrir','romper'],'escribir','Escribir يتحول إلى escrito.'],
  ['«Roto» هو اسم المفعول من…',['romper','poner','volver'],'romper','Romper يتحول إلى roto.']
]),
L(27, 'Verbos como gustar: interesar y encantar — أفعال مثل Gustar', [
  ['me interesa','يهمني'], ['te encanta','تحبه كثيراً'], ['le molesta','يزعجه'], ['nos preocupa','يقلقنا'], ['les sorprende','يدهشهم'], ['la afición','الهواية'], ['la actividad','النشاط'], ['el tema','الموضوع']
], [
  ['Me interesa la historia de España.','يهمني تاريخ إسبانيا.'], ['A mi hermano le encanta cocinar.','أخي يحب الطبخ كثيراً.'], ['Nos preocupa el medio ambiente.','تقلقنا البيئة.'], ['A ellos les sorprende la noticia.','الخبر يدهشهم.']
], [
  ['«Me interesa la historia» تعني…',['يهمني التاريخ','أنا أدرس التاريخ الآن','التاريخ يزعجني'],'يهمني التاريخ','Interesar يتصرف مثل gustar ويأتي الشيء الذي يثير الاهتمام فاعلاً.'],
  ['«Le molesta» تعني…',['يزعجه / يزعجها','يعجبه كثيراً','يقلقه فقط'],'يزعجه / يزعجها','Molestar تعني يسبب الإزعاج لشخص.'],
  ['«Nos preocupa» تعني…',['يقلقنا','يدهشنا','يسعدنا'],'يقلقنا','Nos هو ضمير المتأثر بالفعل مع nosotros.'],
  ['«La afición» تعني…',['الهواية','الموضوع','الخبر'],'الهواية','Afición تعني اهتماماً أو نشاطاً يمارسه الشخص في وقت الفراغ.']
]),
L(28, 'Conectores de causa y consecuencia — أدوات الربط للسبب والنتيجة', [
  ['porque','لأن'], ['como','بما أن'], ['por eso','لذلك'], ['por lo tanto','وبالتالي'], ['así que','لذا'], ['debido a','بسبب'], ['la consecuencia','النتيجة'], ['la causa','السبب']
], [
  ['No salí porque estaba lloviendo.','لم أخرج لأن المطر كان يهطل.'], ['Como estaba cansado, me fui a dormir.','بما أنني كنت متعباً، ذهبت للنوم.'], ['Perdimos el autobús, por eso llegamos tarde.','فاتتنا الحافلة، لذلك وصلنا متأخرين.'], ['Había mucho tráfico, así que tomamos el metro.','كان هناك ازدحام شديد، لذا استقللنا المترو.']
], [
  ['«Por lo tanto» تعني…',['وبالتالي','على سبيل المثال','قبل ذلك'],'وبالتالي','Por lo tanto تقدم نتيجة منطقية.'],
  ['«Debido a» تعني…',['بسبب','رغم','بدلاً من'],'بسبب','Debido a تقدم سبباً يتبعه اسم أو عبارة اسمية.'],
  ['«La consecuencia» تعني…',['النتيجة','السبب','الاقتراح'],'النتيجة','Consecuencia هي ما ينتج عن حدث أو سبب.'],
  ['«Como estaba cansado…» في بداية الجملة تقدم…',['سبباً','نتيجة','مقارنة'],'سبباً','Como في بداية الجملة قد تعني بما أن وتقدم السبب.']
]),
L(29, 'Resolver problemas de viaje — حل مشكلات السفر', [
  ['la reclamación','الشكوى'], ['el equipaje perdido','الأمتعة المفقودة'], ['el vuelo retrasado','الرحلة المتأخرة'], ['la reserva equivocada','الحجز الخاطئ'], ['solicitar información','يطلب معلومات'], ['presentar una queja','يقدم شكوى'], ['el mostrador de ayuda','مكتب المساعدة'], ['la compensación','التعويض']
], [
  ['Quiero presentar una queja por el vuelo retrasado.','أريد تقديم شكوى بسبب تأخر الرحلة.'], ['Mi equipaje no ha llegado.','أمتعتي لم تصل.'], ['La reserva tiene una fecha equivocada.','الحجز يحتوي على تاريخ خاطئ.'], ['¿Dónde está el mostrador de ayuda?','أين مكتب المساعدة؟']
], [
  ['«Presentar una queja» تعني…',['يقدم شكوى','يؤكد حجزاً','يشتري تذكرة'],'يقدم شكوى','Queja تعني شكوى، وpresentar تعني يقدم.'],
  ['«El equipaje perdido» يعني…',['الأمتعة المفقودة','الأمتعة اليدوية','الأمتعة الجديدة'],'الأمتعة المفقودة','Perdido تعني مفقود.'],
  ['«La compensación» تعني…',['التعويض','الحجز','المغادرة'],'التعويض','Compensación هي ما يقدم لمعالجة ضرر أو مشكلة.'],
  ['«Solicitar información» تعني…',['يطلب معلومات','يقدم شكوى','يغير التذكرة'],'يطلب معلومات','Solicitar تعني طلب شيء بطريقة رسمية.']
]),
L(30, 'Proyecto A2: contar, explicar y proponer — مشروع A2: السرد والشرح والاقتراح', [
  ['contar una anécdota','يروي موقفاً طريفاً'], ['explicar una decisión','يشرح قراراً'], ['describir una dificultad','يصف صعوبة'], ['proponer una alternativa','يقترح بديلاً'], ['justificar una opinión','يبرر رأياً'], ['resumir una experiencia','يلخص تجربة'], ['reaccionar con cortesía','يرد بأدب'], ['llegar a un acuerdo','يتوصل إلى اتفاق']
], [
  ['El año pasado tuve un problema durante un viaje, pero encontré una solución.','واجهت مشكلة أثناء رحلة العام الماضي، لكنني وجدت حلاً.'], ['Como el tren estaba retrasado, decidimos tomar un autobús.','بما أن القطار كان متأخراً، قررنا ركوب حافلة.'], ['Te recomiendo reservar con tiempo para evitar problemas.','أنصحك بالحجز مبكراً لتجنب المشكلات.'], ['Al final llegamos a un acuerdo y todos estuvieron contentos.','في النهاية توصلنا إلى اتفاق وكان الجميع سعداء.']
], [
  ['«Proponer una alternativa» تعني…',['يقترح بديلاً','يرفض كل الخيارات','يشرح الماضي'],'يقترح بديلاً','Alternativa هي خيار آخر يمكن اختياره.'],
  ['«Justificar una opinión» تعني…',['يبرر رأياً','يغير موضوعاً','يطلب موعداً'],'يبرر رأياً','Justificar تعني تقديم أسباب تدعم الرأي.'],
  ['«Llegar a un acuerdo» تعني…',['يتوصل إلى اتفاق','يصل إلى المطار','يبدأ نقاشاً'],'يتوصل إلى اتفاق','Acuerdo هو اتفاق بين طرفين أو أكثر.'],
  ['ما العبارة التي تقدم نصيحة؟',['Te recomiendo reservar con tiempo','Ayer tuve un problema','El tren está retrasado'],'Te recomiendo reservar con tiempo','Te recomiendo صيغة واضحة لتقديم نصيحة.']
])
,

L(31, 'Pronombres indefinidos — الضمائر غير المحددة', [
  ['algo','شيء ما'], ['nada','لا شيء'], ['alguien','شخص ما'], ['nadie','لا أحد'], ['alguno','بعض / أحد'], ['ninguno','لا أحد / لا شيء'], ['cualquiera','أيّ شخص / أيّ شيء'], ['cada uno','كل واحد']
], [
  ['¿Hay alguien en la oficina?','هل يوجد أحد في المكتب؟'], ['No necesito nada más.','لا أحتاج إلى أي شيء آخر.'], ['Quiero comprar algo para mi madre.','أريد شراء شيء لأمي.'], ['Nadie sabe la respuesta.','لا أحد يعرف الإجابة.']
], [
  ['«Alguien» تشير إلى…',['شخص ما','شيء ما','لا أحد'],'شخص ما','Alguien تستخدم للإشارة إلى شخص غير محدد.'],
  ['«Nada» تعني…',['لا شيء','شيء ما','كل شيء'],'لا شيء','Nada تنفي وجود شيء أو حدوثه.'],
  ['«Cualquiera» تعني…',['أيّ شخص / أيّ شيء','لا أحد','شخص محدد'],'أيّ شخص / أيّ شيء','Cualquiera تشير إلى اختيار غير محدد.'],
  ['«Nadie sabe» تعني…',['لا أحد يعرف','الجميع يعرف','شخص ما يعرف'],'لا أحد يعرف','Nadie تعني لا أحد وتأتي مع فعل مفرد.']
]),
L(32, 'Pretérito perfecto con ya y todavía — الماضي القريب مع Ya وTodavía', [
  ['ya he terminado','لقد انتهيت بالفعل'], ['todavía no he comido','لم آكل بعد'], ['¿has visto ya?','هل شاهدت بالفعل؟'], ['aún no','ليس بعد'], ['alguna vez','من قبل'], ['nunca he probado','لم أجرب قط'], ['la última vez','المرة الأخيرة'], ['la experiencia','التجربة']
], [
  ['Ya he terminado el informe.','لقد أنهيت التقرير بالفعل.'], ['Todavía no he hablado con Ana.','لم أتحدث مع آنا بعد.'], ['¿Has probado alguna vez la paella?','هل جربت الباييّا من قبل؟'], ['Nunca he viajado a Perú.','لم أسافر إلى بيرو قط.']
], [
  ['«Ya he terminado» تعني…',['انتهيت بالفعل','لم أنته بعد','سأنتهي غداً'],'انتهيت بالفعل','Ya تشير إلى أن الفعل اكتمل قبل الآن.'],
  ['«Todavía no» تعني…',['ليس بعد','بالفعل','من قبل'],'ليس بعد','Todavía no تنفي حدوث الفعل حتى اللحظة.'],
  ['«Nunca he probado» تعني…',['لم أجرب قط','جربت أمس','سأجرب لاحقاً'],'لم أجرب قط','Nunca مع الماضي القريب تعبر عن تجربة لم تحدث مطلقاً.'],
  ['«La última vez» تعني…',['المرة الأخيرة','المرة الأولى','كل مرة'],'المرة الأخيرة','Última تعني الأخيرة أو السابقة في سلسلة.']
]),
L(33, 'Relativos: quien, donde y lo que — أدوات الوصل Quien وDonde وLo que', [
  ['la persona con quien','الشخص الذي معه'], ['el sitio donde','المكان الذي'], ['lo que necesito','ما أحتاج إليه'], ['la razón por la que','السبب الذي من أجله'], ['quien vive aquí','الذي يعيش هنا'], ['lo que pasó','ما حدث'], ['el momento en que','الوقت الذي'], ['la forma en que','الطريقة التي']
], [
  ['La persona con quien trabajo es muy amable.','الشخص الذي أعمل معه لطيف جداً.'], ['No entiendo lo que dices.','لا أفهم ما تقوله.'], ['Este es el sitio donde nos conocimos.','هذا هو المكان الذي تعرفنا فيه.'], ['Explícame la razón por la que llegaste tarde.','اشرح لي السبب الذي جعلك تصل متأخراً.']
], [
  ['«Lo que» تشير إلى…',['ما / الشيء الذي','الشخص الذي','المكان الذي'],'ما / الشيء الذي','Lo que تستخدم للإشارة إلى فكرة أو شيء غير محدد.'],
  ['«Con quien» تعني…',['مع من / الشخص الذي معه','إلى أين','متى'],'مع من / الشخص الذي معه','Quien تشير إلى شخص، وتأتي بعد حرف الجر con هنا.'],
  ['«Donde» تربط الكلام بـ…',['مكان','شخص','سبب'],'مكان','Donde تستخدم للمكان.'],
  ['«La razón por la que» تعني…',['السبب الذي من أجله','المكان الذي فيه','الشخص الذي معه'],'السبب الذي من أجله','Por la que تربط السبب بالشرح الذي يأتي بعده.']
]),
L(34, 'Describir procesos y resultados — وصف العمليات والنتائج', [
  ['primero se prepara','يتم التحضير أولاً'], ['después se añade','ثم تتم الإضافة'], ['se mezcla','يتم الخلط'], ['se sirve','يتم التقديم'], ['el proceso','العملية'], ['el resultado','النتيجة'], ['la instrucción','التعليمة'], ['el ingrediente principal','المكون الرئيسي']
], [
  ['Primero se prepara la masa.','يتم تحضير العجين أولاً.'], ['Después se añaden los ingredientes.','ثم تضاف المكونات.'], ['Todo se mezcla con cuidado.','يتم خلط كل شيء بعناية.'], ['Al final se sirve el plato caliente.','في النهاية يقدم الطبق ساخناً.']
], [
  ['«Se prepara» في وصف الوصفة تعني…',['يتم التحضير','أنا أحضر','سوف يحضر'],'يتم التحضير','Se مع الفعل تستخدم لوصف عملية عامة دون ذكر من يقوم بها.'],
  ['«El proceso» تعني…',['العملية','النتيجة','المكون'],'العملية','Proceso هو تسلسل الخطوات أو الإجراءات.'],
  ['«Se añade» تعني…',['تتم الإضافة','يتم الحذف','يتم التقديم'],'تتم الإضافة','Añadir تعني يضيف، وصيغة se تصف الإجراء بشكل عام.'],
  ['«Al final» تعني…',['في النهاية','في البداية','أثناء ذلك'],'في النهاية','Al final تستخدم لتحديد آخر مرحلة.']
]),
L(35, 'Describir el pasado con detalle — وصف الماضي بتفصيل', [
  ['de pequeño','عندما كنت صغيراً'], ['solía visitar','كنت أزور عادةً'], ['estaba situado','كان يقع'], ['tenía vistas','كان يطل على'], ['el ambiente','الأجواء'], ['la costumbre familiar','العادة العائلية'], ['la infancia','الطفولة'], ['recordar con cariño','يتذكر بمحبة']
], [
  ['De pequeño solía visitar a mis abuelos.','عندما كنت صغيراً كنت أزور أجدادي عادةً.'], ['La casa estaba situada cerca del río.','كان المنزل يقع بالقرب من النهر.'], ['En verano teníamos mucho tiempo libre.','كان لدينا وقت فراغ كثير في الصيف.'], ['Recuerdo con cariño aquellos días.','أتذكر تلك الأيام بمحبة.']
], [
  ['«Solía visitar» تعني…',['كنت أزور عادةً','زرت مرة واحدة','سأزور'],'كنت أزور عادةً','Soler في imperfecto يصف عادة متكررة في الماضي.'],
  ['«Estaba situado» تعني…',['كان يقع','يقع الآن','سيكون قريباً'],'كان يقع','Imperfecto من estar يصف موقعاً أو حالة في الماضي.'],
  ['«De pequeño» تعني…',['عندما كنت صغيراً','في المستقبل','بعد التخرج'],'عندما كنت صغيراً','De pequeño تستخدم للحديث عن مرحلة الطفولة.'],
  ['«Recordar con cariño» تعني…',['يتذكر بمحبة','ينسى بسرعة','يشرح بوضوح'],'يتذكر بمحبة','Cariño تعني المودة أو المحبة.']
]),
L(36, 'Organizar y secuenciar una historia — تنظيم أحداث القصة وتسلسلها', [
  ['al comienzo','في البداية'], ['poco después','بعد ذلك بقليل'], ['de pronto','فجأة'], ['al mismo tiempo','في الوقت نفسه'], ['más adelante','في وقت لاحق'], ['finalmente','أخيراً'], ['la secuencia','التسلسل'], ['el desenlace','الخاتمة']
], [
  ['Al comienzo todo parecía normal.','في البداية بدا كل شيء طبيعياً.'], ['Poco después empezó a llover.','بعد ذلك بقليل بدأ المطر.'], ['De pronto escuchamos un ruido.','فجأة سمعنا صوتاً.'], ['Finalmente encontramos el camino.','أخيراً وجدنا الطريق.']
], [
  ['«Poco después» تعني…',['بعد ذلك بقليل','قبل ذلك بكثير','في النهاية'],'بعد ذلك بقليل','Poco después تحدد حدثاً يأتي بعد وقت قصير.'],
  ['«Al mismo tiempo» تعني…',['في الوقت نفسه','بعد أسبوع','في البداية'],'في الوقت نفسه','تستخدم للتعبير عن التزامن.'],
  ['«El desenlace» يعني…',['الخاتمة','المقدمة','المشكلة'],'الخاتمة','Desenlace هو الجزء الذي تنتهي فيه القصة أو المشكلة.'],
  ['«De pronto» تعني…',['فجأة','ببطء','عادةً'],'فجأة','De pronto تقدم حدثاً غير متوقع.']
]),
L(37, 'Reservas y servicios: cambios y preferencias — الحجوزات والخدمات والتعديلات', [
  ['modificar una reserva','يعدل حجزاً'], ['cancelar sin coste','يلغي دون تكلفة'], ['la habitación disponible','الغرفة المتاحة'], ['la preferencia','التفضيل'], ['la petición especial','الطلب الخاص'], ['confirmar por escrito','يؤكد كتابياً'], ['el alojamiento','مكان الإقامة'], ['la tarifa','التعرفة / السعر']
], [
  ['Quisiera modificar mi reserva para dos personas.','أود تعديل حجزي لشخصين.'], ['¿Puedo cancelar sin coste?','هل يمكنني الإلغاء دون تكلفة؟'], ['Prefiero una habitación con balcón.','أفضل غرفة بشرفة.'], ['¿Puede confirmar el cambio por escrito?','هل يمكنك تأكيد التغيير كتابياً؟']
], [
  ['«Modificar una reserva» تعني…',['يعدل حجزاً','يؤكد الوصول','يدفع الفاتورة'],'يعدل حجزاً','Modificar تعني إجراء تعديل على شيء موجود.'],
  ['«Sin coste» تعني…',['دون تكلفة','بتكلفة إضافية','نقداً فقط'],'دون تكلفة','Coste تعني التكلفة، وsin تعني بدون.'],
  ['«El alojamiento» يعني…',['مكان الإقامة','المواصلات','الطعام'],'مكان الإقامة','Alojamiento يشير إلى الفندق أو مكان السكن المؤقت.'],
  ['«Por escrito» تعني…',['كتابياً','شفهياً','عبر الهاتف فقط'],'كتابياً','Por escrito تعني في صيغة مكتوبة.']
]),
L(38, 'Entrevistas y experiencia laboral — المقابلات والخبرة المهنية', [
  ['la entrevista','المقابلة'], ['la experiencia laboral','الخبرة المهنية'], ['el puesto','الوظيفة'], ['las responsabilidades','المسؤوليات'], ['el horario flexible','الدوام المرن'], ['trabajar en equipo','يعمل ضمن فريق'], ['tener experiencia en','لديه خبرة في'], ['solicitar un empleo','يتقدم لوظيفة']
], [
  ['Tengo experiencia en atención al cliente.','لدي خبرة في خدمة العملاء.'], ['Solicité un puesto en una empresa internacional.','تقدمت لوظيفة في شركة دولية.'], ['Me gusta trabajar en equipo.','أحب العمل ضمن فريق.'], ['La entrevista será el próximo martes.','ستكون المقابلة يوم الثلاثاء القادم.']
], [
  ['«La entrevista» تعني…',['المقابلة','الوظيفة','الراتب'],'المقابلة','Entrevista هي مقابلة عمل أو حوار رسمي.'],
  ['«El puesto» في العمل يعني…',['الوظيفة','المكتب','الاجتماع'],'الوظيفة','Puesto puede referirse al cargo o puesto de trabajo.'],
  ['«Trabajar en equipo» تعني…',['يعمل ضمن فريق','يعمل وحده','يعمل ليلاً'],'يعمل ضمن فريق','Equipo تعني فريقاً.'],
  ['«Solicitar un empleo» تعني…',['يتقدم لوظيفة','يستقيل','يأخذ إجازة'],'يتقدم لوظيفة','Solicitar un empleo تعني تقديم طلب للحصول على وظيفة.']
]),
L(39, 'Opiniones y acuerdos — الآراء والاتفاقات', [
  ['desde mi punto de vista','من وجهة نظري'], ['en mi opinión','في رأيي'], ['estoy convencido','أنا مقتنع'], ['no lo veo así','لا أرى الأمر هكذا'], ['tienes razón','أنت محق'], ['depende de','يعتمد على'], ['la ventaja','الميزة'], ['la desventaja','العيب']
], [
  ['Desde mi punto de vista, esta opción es mejor.','من وجهة نظري، هذا الخيار أفضل.'], ['Estoy convencido de que podemos hacerlo.','أنا مقتنع بأننا نستطيع فعل ذلك.'], ['No lo veo así; prefiero otra solución.','لا أرى الأمر هكذا؛ أفضل حلاً آخر.'], ['La ventaja es que depende de nosotros.','الميزة أنها تعتمد علينا.']
], [
  ['«Desde mi punto de vista» تعني…',['من وجهة نظري','منذ الأمس','في المستقبل'],'من وجهة نظري','تستخدم لتقديم رأي شخصي.'],
  ['«Estoy convencido» تعني…',['أنا مقتنع','أنا متردد','أنا متعب'],'أنا مقتنع','Convencido تعني مقتنعاً أو واثقاً من الرأي.'],
  ['«Depende de» تعني…',['يعتمد على','يختلف عن','يبتعد عن'],'يعتمد على','Depender de تعني أن النتيجة مرتبطة بشيء آخر.'],
  ['«La desventaja» تعني…',['العيب','الميزة','النتيجة'],'العيب','Desventaja هي الجانب السلبي أو العيب.']
]),
L(40, 'Proyecto A2: explicar una experiencia y una opinión — مشروع A2: شرح تجربة ورأي', [
  ['la explicación','الشرح'], ['la opinión personal','الرأي الشخصي'], ['el argumento','الحجة'], ['la evidencia','الدليل'], ['la comparación','المقارنة'], ['la propuesta','المقترح'], ['la conclusión','الخلاصة'], ['la conversación fluida','المحادثة السلسة']
], [
  ['El año pasado cambié de ciudad porque encontré un trabajo mejor.','انتقلت إلى مدينة أخرى العام الماضي لأنني وجدت عملاً أفضل.'], ['Al principio fue difícil, pero después me acostumbré.','كان الأمر صعباً في البداية، لكنني اعتدت عليه لاحقاً.'], ['Desde mi punto de vista, la experiencia fue positiva.','من وجهة نظري، كانت التجربة إيجابية.'], ['Por eso recomiendo prepararse antes de tomar una decisión.','لذلك أنصح بالاستعداد قبل اتخاذ القرار.']
], [
  ['«Me acostumbré» تعني…',['اعتدت على الأمر','رفضت الأمر','نسيت الأمر'],'اعتدت على الأمر','Acostumbrarse تعني التأقلم أو الاعتياد على وضع جديد.'],
  ['«Desde mi punto de vista» تقدم…',['رأياً شخصياً','تاريخاً محدداً','أمراً مباشراً'],'رأياً شخصياً','هذه العبارة تمهد لعرض وجهة نظر المتحدث.'],
  ['«La evidencia» تعني…',['الدليل','المقترح','الخاتمة'],'الدليل','Evidencia هي معلومة أو واقعة تدعم فكرة.'],
  ['«Tomar una decisión» تعني…',['يتخذ قراراً','يؤجل اجتماعاً','يشرح تجربة'],'يتخذ قراراً','Tomar una decisión تعبير يعني اختيار أحد البدائل.']
])
,

L(41, 'Perfecto o indefinido: elegir el pasado — اختيار زمن الماضي المناسب', [
  ['hoy','اليوم'], ['esta mañana','هذا الصباح'], ['el lunes pasado','يوم الاثنين الماضي'], ['en 2020','في عام 2020'], ['hace un año','منذ عام'], ['la semana pasada','الأسبوع الماضي'], ['el periodo actual','الفترة الحالية'], ['el periodo terminado','الفترة المنتهية']
], [
  ['Hoy he hablado con mi jefe.','تحدثت مع مديري اليوم.'], ['Ayer hablé con mi jefe.','تحدثت مع مديري أمس.'], ['Esta semana hemos tenido dos reuniones.','عقدنا اجتماعين هذا الأسبوع.'], ['El mes pasado tuvimos muchas reuniones.','عقدنا اجتماعات كثيرة الشهر الماضي.']
], [
  ['«Hoy he hablado» يستخدم perfecto لأن…',['الفترة الزمنية ما زالت مستمرة','الحدث سيقع غداً','الحدث عادة يومية'],'الفترة الزمنية ما زالت مستمرة','Hoy فترة لم تنته بعد، ولذلك يناسبها perfecto في هذا السياق.'],
  ['«Ayer hablé» يستخدم indefinido لأن…',['الفترة انتهت','الفترة مستمرة','الفعل يحدث الآن'],'الفترة انتهت','Ayer يحدد زمناً ماضياً منتهياً.'],
  ['أي عبارة ترتبط غالباً بـ indefinido؟',['el año pasado','esta semana','hoy'],'el año pasado','El año pasado فترة انتهت.'],
  ['«Esta semana hemos tenido…» تعني…',['عقدنا هذا الأسبوع…','سنُعقد الأسبوع القادم…','كنا نعقد كل أسبوع…'],'عقدنا هذا الأسبوع…','Pretérito perfecto يربط الحدث بالفترة الحالية.']
]),
L(42, 'Futuro irregular — المستقبل غير المنتظم', [
  ['saldré','سأخرج'], ['tendré','سيكون لديّ'], ['haré','سأفعل'], ['dirás','ستقول'], ['vendrán','سيأتون'], ['podrá','سيستطيع'], ['querríamos','نود / كنا سنرغب'], ['el pronóstico','التوقع']
], [
  ['Mañana saldré temprano.','سأخرج مبكراً غداً.'], ['Tendremos noticias la próxima semana.','ستكون لدينا أخبار الأسبوع القادم.'], ['¿Qué harás durante las vacaciones?','ماذا ستفعل خلال العطلة؟'], ['Ellos vendrán después de las seis.','سيأتون بعد السادسة.']
], [
  ['«Saldré» هو المستقبل من…',['salir','ser','saber'],'salir','Salir يصبح saldré في المستقبل.'],
  ['«Tendré» هو المستقبل من…',['tener','tomar','traer'],'tener','Tener يصبح tendré مع yo.'],
  ['«Harás» تعني…',['ستفعل','فعلت','كنت تفعل'],'ستفعل','Harás هي صيغة tú من hacer في المستقبل.'],
  ['«Vendrán» تعني…',['سيأتون','أتوا','يأتون عادةً'],'سيأتون','Vendrán هي صيغة ellos من venir في المستقبل.']
]),
L(43, 'Condicional: deseos y situaciones hipotéticas — الشرط للتمنيات والاحتمالات', [
  ['me gustaría viajar','أود السفر'], ['viviría en','كنت سأعيش في'], ['podríamos salir','يمكننا الخروج'], ['sería interesante','سيكون ممتعاً'], ['si tuviera tiempo','لو كان لدي وقت'], ['la posibilidad','الاحتمال'], ['el deseo','الرغبة'], ['la situación hipotética','الحالة الافتراضية']
], [
  ['Me gustaría aprender italiano también.','أود تعلم الإيطالية أيضاً.'], ['Viviría cerca del mar si pudiera.','كنت سأعيش بالقرب من البحر لو استطعت.'], ['Podríamos visitar el museo mañana.','يمكننا زيارة المتحف غداً.'], ['Sería interesante conocer otra cultura.','سيكون من الممتع التعرف إلى ثقافة أخرى.']
], [
  ['«Me gustaría» تعبر عن…',['رغبة مهذبة أو افتراضية','حدث ماضٍ مؤكد','أمر مباشر'],'رغبة مهذبة أو افتراضية','Condicional يستخدم للتعبير عن رغبة أو احتمال غير مؤكد.'],
  ['«Podríamos» تعني…',['يمكننا / قد نستطيع','استطعنا أمس','نستطيع عادةً'],'يمكننا / قد نستطيع','Podríamos هي صيغة nosotros من poder في الشرط.'],
  ['«La posibilidad» تعني…',['الاحتمال','السبب','النتيجة'],'الاحتمال','Posibilidad تشير إلى إمكانية حدوث شيء.'],
  ['«Si pudiera» تعني…',['لو استطعت','عندما أستطيع دائماً','لأنني استطعت'],'لو استطعت','Pudiera هي صيغة افتراضية من poder.']
]),
L(44, 'Imperativo con pronombres — الأمر مع الضمائر', [
  ['dímelo','قل لي ذلك'], ['cómpralo','اشتره'], ['explícamelo','اشرحه لي'], ['tráemela','أحضرها لي'], ['no me lo digas','لا تقل لي ذلك'], ['no lo compres','لا تشتره'], ['el pronombre unido','الضمير المتصل'], ['la orden negativa','الأمر المنفي']
], [
  ['Dímelo ahora, por favor.','قل لي ذلك الآن من فضلك.'], ['Cómpralo si está barato.','اشتره إذا كان رخيصاً.'], ['Explícamelo otra vez.','اشرحه لي مرة أخرى.'], ['No me lo digas todavía.','لا تقل لي ذلك بعد.']
], [
  ['«Dímelo» تعني…',['قل لي ذلك','لا تقل ذلك','أعطني إياه'],'قل لي ذلك','في الأمر المثبت تتصل الضمائر بالفعل في كلمة واحدة.'],
  ['«Cómpralo» تعني…',['اشتره','لا تشتره','بعْه'],'اشتره','Compra + lo تصبح cómpralo مع علامة النبر.'],
  ['في النهي «No lo compres» يأتي الضمير…',['قبل الفعل','بعد الفعل متصلاً','في نهاية الجملة دائماً'],'قبل الفعل','في الأمر المنفي تسبق الضمائر الفعل.'],
  ['«Explícamelo» تحتوي على…',['ضميرين متصلين بالفعل','ضمير واحد فقط','لا تحتوي على ضمير'],'ضميرين متصلين بالفعل','Me وlo يتصلان بصيغة الأمر explíca.']
]),
L(45, 'Movimiento y dirección — الحركة والاتجاه', [
  ['hacia el norte','نحو الشمال'], ['desde la estación','من المحطة'], ['a través del parque','عبر الحديقة'], ['por el centro','عبر وسط المدينة'], ['alrededor de la plaza','حول الساحة'], ['cruzar el puente','يعبر الجسر'], ['seguir la ruta','يتبع الطريق'], ['el destino final','الوجهة النهائية']
], [
  ['Caminamos hacia el norte durante diez minutos.','نسير نحو الشمال لمدة عشر دقائق.'], ['Vamos desde la estación hasta el museo.','نذهب من المحطة حتى المتحف.'], ['Pasamos a través del parque.','نعبر الحديقة.'], ['La ruta continúa alrededor de la plaza.','يستمر الطريق حول الساحة.']
], [
  ['«Hacia el norte» تعني…',['نحو الشمال','من الشمال','داخل الشمال'],'نحو الشمال','Hacia تشير إلى الاتجاه المقصود.'],
  ['«Desde… hasta…» تحدد…',['نقطة البداية والنهاية','السبب والنتيجة','الفاعل والمفعول'],'نقطة البداية والنهاية','Desde تحدد البداية وhasta تحدد النهاية.'],
  ['«A través de» تعني…',['عبر','حول','بعيداً عن'],'عبر','A través de تصف المرور من داخل مكان أو خلاله.'],
  ['«El destino final» يعني…',['الوجهة النهائية','نقطة البداية','المسار البديل'],'الوجهة النهائية','Destino هو المكان المقصود الوصول إليه.']
]),
L(46, 'Cuantificadores y cantidades — أدوات تحديد الكمية', [
  ['la mayoría de','معظم'], ['la mitad de','نصف'], ['un poco de','قليل من'], ['varios','عدة'], ['cada vez más','أكثر فأكثر'], ['ningún problema','لا مشكلة'], ['la cantidad suficiente','الكمية الكافية'], ['demasiados','عدد كبير أكثر من اللازم']
], [
  ['La mayoría de mis amigos vive cerca.','معظم أصدقائي يسكنون بالقرب.'], ['Necesito un poco de tiempo.','أحتاج إلى قليل من الوقت.'], ['Hay demasiados coches en esta calle.','هناك سيارات كثيرة أكثر من اللازم في هذا الشارع.'], ['Tenemos comida suficiente para todos.','لدينا طعام كافٍ للجميع.']
], [
  ['«La mitad de» تعني…',['نصف','معظم','كل'],'نصف','Mitad تعني نصف الكمية.'],
  ['«Varios» تعني…',['عدة','لا أحد','قليل جداً'],'عدة','Varios تشير إلى عدد من الأشياء أو الأشخاص.'],
  ['«Demasiados coches» تعني…',['سيارات كثيرة أكثر من اللازم','سيارات قليلة','سيارة واحدة'],'سيارات كثيرة أكثر من اللازم','Demasiados توافق الاسم المذكر الجمع coches.'],
  ['«Suficiente» تعني…',['كافٍ','زائد عن الحد','مفقود'],'كافٍ','Suficiente تصف كمية تلبي الحاجة.']
]),
L(47, 'Recomendar y advertir — التوصية والتحذير', [
  ['te aconsejo','أنصحك'], ['te sugiero','أقترح عليك'], ['deberías evitar','ينبغي أن تتجنب'], ['es recomendable','من المستحسن'], ['tener cuidado con','ينتبه من'], ['conviene','من المناسب'], ['el riesgo','الخطر'], ['la precaución','الاحتياط']
], [
  ['Te aconsejo reservar con antelación.','أنصحك بالحجز مسبقاً.'], ['Deberías evitar salir durante la tormenta.','ينبغي أن تتجنب الخروج أثناء العاصفة.'], ['Es recomendable llevar una copia del documento.','من المستحسن حمل نسخة من الوثيقة.'], ['Ten cuidado con el tráfico.','انتبه من حركة المرور.']
], [
  ['«Te aconsejo» تعني…',['أنصحك','أحذرك فقط','أشكرك'],'أنصحك','Aconsejar تعني تقديم نصيحة.'],
  ['«Con antelación» تعني…',['مسبقاً','متأخراً','في اللحظة الأخيرة'],'مسبقاً','Antelación تشير إلى وقت يسبق الموعد.'],
  ['«El riesgo» تعني…',['الخطر','الفرصة','الراحة'],'الخطر','Riesgo هو احتمال حدوث ضرر أو مشكلة.'],
  ['«Ten cuidado» تعني…',['انتبه','أسرع','استرح'],'انتبه','Tener cuidado تعبير للحث على الحذر.']
]),
L(48, 'Quejas y soluciones — الشكاوى والحلول', [
  ['no estoy satisfecho','لست راضياً'], ['el producto defectuoso','المنتج المعيب'], ['el servicio lento','الخدمة البطيئة'], ['solicitar un reembolso','يطلب استرداد المال'], ['cambiar el producto','يبدل المنتج'], ['el comprobante','إثبات الشراء'], ['resolver el problema','يحل المشكلة'], ['la atención al cliente','خدمة العملاء']
], [
  ['No estoy satisfecho con el servicio.','لست راضياً عن الخدمة.'], ['El producto llegó defectuoso.','وصل المنتج معيباً.'], ['Quisiera solicitar un reembolso.','أود طلب استرداد المال.'], ['Espero que podamos resolver el problema.','آمل أن نتمكن من حل المشكلة.']
], [
  ['«Defectuoso» تعني…',['معيب','جديد','مجاني'],'معيب','Defectuoso يصف شيئاً فيه خلل أو عيب.'],
  ['«Solicitar un reembolso» تعني…',['يطلب استرداد المال','يطلب خصماً فقط','يدفع مرة أخرى'],'يطلب استرداد المال','Reembolso هو إعادة المبلغ المدفوع.'],
  ['«El comprobante» تعني…',['إثبات الشراء','المنتج','الخدمة'],'إثبات الشراء','Comprobante مستند يثبت عملية أو معاملة.'],
  ['«No estoy satisfecho» تعني…',['لست راضياً','أنا متحمس','أنا متأخر'],'لست راضياً','Satisfecho تعني راضٍ أو مكتفٍ.']
]),
L(49, 'Experiencias y emociones — التجارب والمشاعر', [
  ['sentirse orgulloso','يشعر بالفخر'], ['estar decepcionado','يشعر بخيبة أمل'], ['quedarse sorprendido','يصاب بالدهشة'], ['sentirse aliviado','يشعر بالارتياح'], ['la expectativa','التوقع'], ['la reacción','رد الفعل'], ['la emoción','الشعور'], ['la experiencia previa','التجربة السابقة']
], [
  ['Me sentí orgulloso de mi resultado.','شعرت بالفخر بنتيجتي.'], ['Se quedó sorprendido con la noticia.','أصيب بالدهشة من الخبر.'], ['Estábamos decepcionados porque el evento se canceló.','كنا نشعر بخيبة أمل لأن الفعالية ألغيت.'], ['Me sentí aliviada después del examen.','شعرت بالارتياح بعد الاختبار.']
], [
  ['«Sentirse orgulloso» تعني…',['يشعر بالفخر','يشعر بالخوف','يشعر بالملل'],'يشعر بالفخر','Orgulloso تعني فخوراً.'],
  ['«Decepcionado» تعني…',['يشعر بخيبة أمل','يشعر بالفرح','يشعر بالراحة'],'يشعر بخيبة أمل','Decepcionado يصف عدم تحقق التوقعات.'],
  ['«Aliviado» تعني…',['يشعر بالارتياح','يشعر بالغضب','يشعر بالدهشة'],'يشعر بالارتياح','Aliviado يصف زوال القلق أو الضغط.'],
  ['«La expectativa» تعني…',['التوقع','النتيجة','القرار'],'التوقع','Expectativa هي ما يتوقع الشخص حدوثه.']
]),
L(50, 'Proyecto A2: resolver, narrar y recomendar — مشروع A2: الحل والسرد والتوصية', [
  ['analizar una situación','يحلل موقفاً'], ['explicar las causas','يشرح الأسباب'], ['describir las consecuencias','يصف النتائج'], ['proponer una solución','يقترح حلاً'], ['recomendar una opción','يوصي بخيار'], ['expresar una queja','يعبر عن شكوى'], ['relatar una experiencia','يروي تجربة'], ['justificar una decisión','يبرر قراراً']
], [
  ['El vuelo se retrasó porque había mal tiempo.','تأخرت الرحلة لأن الطقس كان سيئاً.'], ['Por eso solicité información en el mostrador.','لذلك طلبت معلومات من مكتب الخدمة.'], ['Me recomendaron tomar otro vuelo.','نصحوني بأخذ رحلة أخرى.'], ['Al final resolvimos el problema y llegamos a tiempo.','في النهاية حللنا المشكلة ووصلنا في الوقت المحدد.']
], [
  ['«Explicar las causas» تعني…',['يشرح الأسباب','يصف النتائج','يقترح حلاً'],'يشرح الأسباب','Causa هي السبب الذي أدى إلى حدث.'],
  ['«Proponer una solución» تعني…',['يقترح حلاً','يعبر عن شكوى','يروي ذكرى'],'يقترح حلاً','Proponer تعني تقديم اقتراح، وsolución تعني الحل.'],
  ['«Relatar una experiencia» تعني…',['يروي تجربة','يؤكد حجزاً','يطلب استرداداً'],'يروي تجربة','Relatar تعني سرد أحداث أو تجربة.'],
  ['«Justificar una decisión» تعني…',['يبرر قراراً','يلغي قراراً','ينسى قراراً'],'يبرر قراراً','Justificar تعني تقديم أسباب تفسر القرار.']
])
,

L(51, 'Experiencias de vida — تجارب الحياة', [
  ['alguna vez he','سبق أن فعلت'], ['nunca he','لم أفعل قط'], ['la primera vez','المرة الأولى'], ['la última vez','المرة الأخيرة'], ['la experiencia personal','التجربة الشخصية'], ['atreverse a','يجرؤ على'], ['conseguir','يحقق / يحصل على'], ['aprender de','يتعلم من']
], [
  ['Nunca he vivido en otro país.','لم أعش في بلد آخر قط.'], ['La primera vez que viajé sola fue emocionante.','كانت المرة الأولى التي سافرت فيها وحدي مثيرة.'], ['He conseguido un nuevo trabajo.','حصلت على عمل جديد.'], ['Aprendí mucho de aquella experiencia.','تعلمت كثيراً من تلك التجربة.']
], [
  ['«Nunca he vivido» تعني…',['لم أعش قط','كنت أعيش دائماً','سأعيش قريباً'],'لم أعش قط','Nunca مع pretérito perfecto تنفي حدوث تجربة حتى الآن.'],
  ['«Atreverse a» تعني…',['يجرؤ على','يتجنب','ينسى'],'يجرؤ على','Atreverse a تعبر عن امتلاك الشجاعة لفعل شيء.'],
  ['«Conseguir» تعني…',['يحقق / يحصل على','يخسر','يؤجل'],'يحقق / يحصل على','Conseguir تعني الوصول إلى نتيجة أو الحصول على شيء.'],
  ['«Aprender de una experiencia» تعني…',['يتعلم من تجربة','ينسى تجربة','يكرر تجربة'],'يتعلم من تجربة','Aprender de تعني استخلاص المعرفة من موقف سابق.']
]),
L(52, 'Hablar de cambios personales — الحديث عن التغيرات الشخصية', [
  ['antes era','كنت سابقاً'], ['ahora soy','أنا الآن'], ['he cambiado','تغيرت'], ['acostumbrarse a','يعتاد على'], ['adaptarse a','يتأقلم مع'], ['la etapa','المرحلة'], ['la costumbre','العادة'], ['el cambio','التغيير']
], [
  ['Antes era tímido, pero ahora hablo con más confianza.','كنت خجولاً سابقاً، لكنني الآن أتحدث بثقة أكبر.'], ['Me he acostumbrado a vivir aquí.','اعتدت على العيش هنا.'], ['Mi familia se ha adaptado a la nueva ciudad.','تأقلمت أسرتي مع المدينة الجديدة.'], ['He cambiado mucho desde aquella etapa.','تغيرت كثيراً منذ تلك المرحلة.']
], [
  ['«Acostumbrarse a» تعني…',['يعتاد على','يبتعد عن','يعارض'],'يعتاد على','Acostumbrarse a تعبر عن الاعتياد على وضع أو عادة.'],
  ['«Adaptarse a» تعني…',['يتأقلم مع','يرفض','ينسى'],'يتأقلم مع','Adaptarse تعني التكيف مع ظروف جديدة.'],
  ['«La etapa» تعني…',['المرحلة','العادة','النتيجة'],'المرحلة','Etapa هي فترة أو مرحلة من الحياة.'],
  ['«Antes era tímido» تعني…',['كنت خجولاً سابقاً','أنا خجول الآن فقط','سأكون خجولاً'],'كنت خجولاً سابقاً','Era هو imperfecto من ser لوصف حالة سابقة.']
]),
L(53, 'Expresar posibilidad y probabilidad — التعبير عن الإمكانية والاحتمال', [
  ['es posible que','من الممكن أن'], ['quizá','ربما'], ['a lo mejor','ربما'], ['seguramente','على الأرجح'], ['puede que','قد يكون'], ['es probable','من المحتمل'], ['la posibilidad','الإمكانية'], ['la probabilidad','الاحتمالية']
], [
  ['Es posible que lleguemos tarde por el tráfico.','من الممكن أن نصل متأخرين بسبب الازدحام.'], ['A lo mejor vamos al cine esta noche.','ربما نذهب إلى السينما هذه الليلة.'], ['Seguramente estará en casa.','على الأرجح سيكون في المنزل.'], ['Puede que el museo esté cerrado.','قد يكون المتحف مغلقاً.']
], [
  ['«A lo mejor» تعني…',['ربما','بالتأكيد','أبداً'],'ربما','A lo mejor تقدم احتمالاً غير مؤكد.'],
  ['«Seguramente» تعني…',['على الأرجح','نادراً','مستحيلاً'],'على الأرجح','Seguramente تدل على احتمال قوي.'],
  ['«La probabilidad» تعني…',['الاحتمالية','النتيجة','السبب'],'الاحتمالية','Probabilidad هي مدى احتمال وقوع حدث.'],
  ['«Puede que» تقدم…',['احتمالاً','أمراً مؤكداً','حدثاً منتهياً'],'احتمالاً','Puede que تستخدم لتقديم أمر محتمل.']
]),
L(54, 'Atención al cliente y reservas — خدمة العملاء والحجوزات', [
  ['el servicio de atención','خدمة العملاء'], ['la disponibilidad','التوفر'], ['la confirmación','التأكيد'], ['el cambio de fecha','تغيير التاريخ'], ['la política de cancelación','سياسة الإلغاء'], ['la solicitud','الطلب'], ['el número de referencia','الرقم المرجعي'], ['quedar pendiente','يبقى قيد الانتظار']
], [
  ['Quisiera comprobar la disponibilidad para el viernes.','أود التحقق من التوفر ليوم الجمعة.'], ['Todavía no he recibido la confirmación.','لم أتلق التأكيد بعد.'], ['¿Cuál es la política de cancelación?','ما سياسة الإلغاء؟'], ['Mi solicitud sigue pendiente.','لا يزال طلبي قيد الانتظار.']
], [
  ['«La disponibilidad» تعني…',['التوفر','الإلغاء','التأخير'],'التوفر','Disponible تعني متاح، وdisponibilidad تعني حالة التوفر.'],
  ['«La política de cancelación» تعني…',['سياسة الإلغاء','سياسة الدفع','جدول المواعيد'],'سياسة الإلغاء','Cancelación هي الإلغاء، وpolítica هي السياسة.'],
  ['«Sigue pendiente» تعني…',['لا يزال قيد الانتظار','تم تأكيده','أُلغي نهائياً'],'لا يزال قيد الانتظار','Seguir + pendiente تعني أن الأمر لم يُحسم بعد.'],
  ['«El número de referencia» هو…',['الرقم المرجعي','رقم الغرفة','رقم الهاتف'],'الرقم المرجعي','Referencia تحدد رمزاً يستخدم لتتبع الطلب.']
]),
L(55, 'Comunicación en el trabajo — التواصل في العمل', [
  ['la fecha límite','الموعد النهائي'], ['entregar un informe','يسلم تقريراً'], ['la tarea asignada','المهمة المسندة'], ['el compañero de equipo','زميل الفريق'], ['la prioridad','الأولوية'], ['organizar una reunión','ينظم اجتماعاً'], ['estar disponible','يكون متاحاً'], ['posponer','يؤجل']
], [
  ['La fecha límite del informe es el jueves.','الموعد النهائي للتقرير يوم الخميس.'], ['Mi compañero está disponible por la tarde.','زميلي متاح بعد الظهر.'], ['Tenemos que organizar una reunión.','علينا تنظيم اجتماع.'], ['Vamos a posponer la llamada hasta mañana.','سنؤجل المكالمة إلى الغد.']
], [
  ['«La fecha límite» تعني…',['الموعد النهائي','تاريخ البداية','تاريخ الميلاد'],'الموعد النهائي','Fecha límite تحدد آخر موعد لإنجاز شيء.'],
  ['«Posponer» تعني…',['يؤجل','يقدم الموعد','يلغي'],'يؤجل','Posponer تعني نقل الحدث إلى وقت لاحق.'],
  ['«La prioridad» تعني…',['الأولوية','النتيجة','الاستراحة'],'الأولوية','Prioridad هي ما يجب الاهتمام به أولاً.'],
  ['«Entregar un informe» تعني…',['يسلم تقريراً','يكتب رسالة شخصية','يحضر اجتماعاً'],'يسلم تقريراً','Entregar تعني يسلم، وinforme تعني تقريراً.']
]),
L(56, 'Comparar opciones y tomar decisiones — مقارنة الخيارات واتخاذ القرارات', [
  ['la opción más adecuada','الخيار الأنسب'], ['tener en cuenta','يأخذ في الاعتبار'], ['comparar ventajas','يقارن المزايا'], ['el inconveniente','العيب / العقبة'], ['la alternativa','البديل'], ['elegir entre','يختار بين'], ['tomar una decisión','يتخذ قراراً'], ['depender de','يعتمد على']
], [
  ['Tenemos que comparar las ventajas y los inconvenientes.','علينا مقارنة المزايا والعيوب.'], ['La opción más adecuada depende del presupuesto.','الخيار الأنسب يعتمد على الميزانية.'], ['Debemos tener en cuenta el tiempo disponible.','يجب أن نأخذ الوقت المتاح في الاعتبار.'], ['Al final elegimos la alternativa más sencilla.','في النهاية اخترنا البديل الأبسط.']
], [
  ['«Tener en cuenta» تعني…',['يأخذ في الاعتبار','يتجاهل','يؤجل'],'يأخذ في الاعتبار','التعبير يعني مراعاة معلومة عند اتخاذ القرار.'],
  ['«El inconveniente» تعني…',['العيب / العقبة','الميزة','الحل'],'العيب / العقبة','Inconveniente هو الجانب السلبي أو الصعوبة.'],
  ['«La alternativa» تعني…',['البديل','النتيجة','الميزانية'],'البديل','Alternativa هي خيار آخر.'],
  ['¿Qué hacemos cuando elegimos entre varias alternativas?',['يتخذ قراراً','يطرح سؤالاً','يشرح سبباً'],'يتخذ قراراً','هذا تعبير ثابت يعني اتخاذ قرار.']
]),
L(57, 'Describir personalidad y comportamiento — وصف الشخصية والسلوك', [
  ['responsable','مسؤول'], ['paciente','صبور'], ['generoso','كريم'], ['organizado','منظم'], ['sociable','اجتماعي'], ['reservado','كتوم / متحفظ'], ['de buen humor','مرح'], ['comportarse','يتصرف']
], [
  ['Mi compañera es responsable y muy organizada.','زميلتي مسؤولة ومنظمة جداً.'], ['A veces soy reservado con personas nuevas.','أحياناً أكون متحفظاً مع أشخاص جدد.'], ['Mi abuelo siempre está de buen humor.','جدي دائماً مرح.'], ['Los niños se comportaron muy bien.','تصرف الأطفال بشكل جيد جداً.']
], [
  ['«Responsable» تعني…',['مسؤول','متسرع','متعب'],'مسؤول','Responsable تصف شخصاً يعتمد عليه.'],
  ['«Reservado» تعني…',['متحفظ / كتوم','اجتماعي جداً','غاضب'],'متحفظ / كتوم','Reservado يصف شخصاً لا يتحدث كثيراً عن نفسه.'],
  ['«De buen humor» تعني…',['مرح','قلق','حزين'],'مرح','Buen humor تعني مزاجاً جيداً.'],
  ['«Comportarse» تعني…',['يتصرف','يقرر','يتذكر'],'يتصرف','Comportarse تشير إلى طريقة سلوك الشخص.']
]),
L(58, 'Costumbres y normas sociales — العادات والقواعد الاجتماعية', [
  ['la costumbre local','العادة المحلية'], ['ser puntual','يكون دقيقاً في المواعيد'], ['dar la mano','يصافح'], ['saludar con un beso','يحيي بقبلة'], ['quitarse los zapatos','يخلع الحذاء'], ['la norma social','القاعدة الاجتماعية'], ['respetar','يحترم'], ['acostumbrarse','يعتاد']
], [
  ['En algunas culturas es importante ser puntual.','في بعض الثقافات من المهم الالتزام بالمواعيد.'], ['En mi familia solemos saludar con un abrazo.','في أسرتي نعتاد التحية بالعناق.'], ['Es necesario respetar las normas locales.','من الضروري احترام القواعد المحلية.'], ['Me estoy acostumbrando a las costumbres de aquí.','أنا أعتاد على عادات هذا المكان.']
], [
  ['«Ser puntual» تعني…',['يلتزم بالمواعيد','يصل متأخراً','يتحدث بسرعة'],'يلتزم بالمواعيد','Puntual تعني دقيقاً في الوقت.'],
  ['«Dar la mano» تعني…',['يصافح','يعطي هدية','يمد يده لالتقاط شيء'],'يصافح','Dar la mano تعبير يعني المصافحة.'],
  ['«Respetar» تعني…',['يحترم','يتجاهل','يغير'],'يحترم','Respetar تعني إظهار الاحترام للقواعد أو الأشخاص.'],
  ['«La norma social» تعني…',['القاعدة الاجتماعية','العادة الشخصية فقط','القانون التجاري'],'القاعدة الاجتماعية','Norma social هي قاعدة سلوك متعارف عليها في المجتمع.']
]),
L(59, 'Medio ambiente y hábitos sostenibles — البيئة والعادات المستدامة', [
  ['reciclar','يعيد التدوير'], ['reducir el consumo','يقلل الاستهلاك'], ['ahorrar energía','يوفر الطاقة'], ['separar la basura','يفرز النفايات'], ['el transporte público','المواصلات العامة'], ['la contaminación','التلوث'], ['reutilizar','يعيد الاستخدام'], ['el medio ambiente','البيئة']
], [
  ['Intento reducir el consumo de plástico.','أحاول تقليل استهلاك البلاستيك.'], ['Separamos la basura para reciclarla.','نفرز النفايات لإعادة تدويرها.'], ['Usar el transporte público ayuda a reducir la contaminación.','يساعد استخدام المواصلات العامة على تقليل التلوث.'], ['Apagamos las luces para ahorrar energía.','نطفئ الأنوار لتوفير الطاقة.']
], [
  ['«Reciclar» تعني…',['يعيد التدوير','يهدر','يستهلك'],'يعيد التدوير','Reciclar تعني معالجة المواد لاستخدامها مرة أخرى.'],
  ['«Ahorrar energía» تعني…',['يوفر الطاقة','يستهلك الطاقة','ينقل الطاقة'],'يوفر الطاقة','Ahorrar تعني توفير أو ادخار.'],
  ['«La contaminación» تعني…',['التلوث','النظافة','الطبيعة'],'التلوث','Contaminación تشير إلى تلوث البيئة.'],
  ['«Reutilizar» تعني…',['يعيد الاستخدام','يرمي','يشتري جديداً'],'يعيد الاستخدام','Reutilizar تعني استخدام الشيء مرة أخرى بدلاً من التخلص منه.']
]),
L(60, 'Proyecto A2: comunicarme con autonomía — مشروع A2: التواصل باستقلالية', [
  ['expresar una preferencia','يعبر عن تفضيل'], ['narrar un acontecimiento','يسرد حدثاً'], ['describir una costumbre','يصف عادة'], ['formular una queja','يصوغ شكوى'], ['dar una recomendación','يقدم توصية'], ['comparar alternativas','يقارن البدائل'], ['explicar una consecuencia','يشرح نتيجة'], ['mantener una conversación','يحافظ على محادثة']
], [
  ['Antes vivía en una ciudad pequeña, pero ahora prefiero una ciudad grande.','كنت أعيش سابقاً في مدينة صغيرة، لكنني الآن أفضل مدينة كبيرة.'], ['El mes pasado tuve un problema con una reserva y solicité ayuda.','واجهت مشكلة في حجز الشهر الماضي وطلبت المساعدة.'], ['Me recomendaron cambiar la fecha y la solución funcionó.','نصحوني بتغيير التاريخ ونجح الحل.'], ['Puedo explicar mi opinión y hablar de experiencias pasadas.','أستطيع شرح رأيي والتحدث عن تجارب سابقة.']
], [
  ['«Expresar una preferencia» تعني…',['يعبر عن تفضيل','يسرد حدثاً','يطلب تعويضاً'],'يعبر عن تفضيل','Preferencia تعني الخيار الذي يميل إليه الشخص.'],
  ['«Narrar un acontecimiento» تعني…',['يسرد حدثاً','يصف قاعدة','يقدم نصيحة'],'يسرد حدثاً','Acontecimiento هو حدث أو واقعة.'],
  ['«Solicitar ayuda» تعني…',['يطلب المساعدة','يقدم شكوى','يلغي موعداً'],'يطلب المساعدة','Solicitar تعني تقديم طلب.'],
  ['«Mantener una conversación» تعني…',['يحافظ على محادثة','ينهي النقاش','يكتب تقريراً'],'يحافظ على محادثة','Mantener تعني الاستمرار أو المحافظة على التفاعل.']
])
,

L(61, 'Soler y las costumbres habituales — Soler والعادات المعتادة', [
  ['suelo caminar','أمشي عادةً'], ['sueles estudiar','تدرس عادةً'], ['solía vivir','كنت أعيش عادةً'], ['solíamos salir','كنا نخرج عادةً'], ['la rutina habitual','الروتين المعتاد'], ['cambiar de costumbre','يغير عادة'], ['acostumbrarse','يعتاد'], ['dejar de hacer','يتوقف عن فعل']
], [
  ['Suelo caminar al trabajo cuando hace buen tiempo.','أمشي عادةً إلى العمل عندما يكون الطقس جميلاً.'], ['Antes solía vivir cerca de la universidad.','كنت أعيش سابقاً بالقرب من الجامعة.'], ['Los viernes solemos cenar fuera.','عادةً نتناول العشاء خارج المنزل أيام الجمعة.'], ['He dejado de tomar café por la noche.','توقفت عن شرب القهوة في الليل.']
], [
  ['«Suelo caminar» تعني…',['أمشي عادةً','مشيت أمس','سأمشي غداً'],'أمشي عادةً','Soler + infinitivo يصف عادة متكررة.'],
  ['«Solía vivir» تعني…',['كنت أعيش عادةً','أعيش الآن','سأعيش'],'كنت أعيش عادةً','Solía هي صيغة imperfecto من soler.'],
  ['«Dejar de hacer» تعني…',['يتوقف عن فعل','يبدأ في فعل','يستمر في فعل'],'يتوقف عن فعل','Dejar de + infinitivo تعني التوقف عن نشاط.'],
  ['«La rutina habitual» تعني…',['الروتين المعتاد','التغيير المفاجئ','الخطة المستقبلية'],'الروتين المعتاد','Habitual تعني مألوفاً أو متكرراً.']
]),
L(62, 'Matices de por y para — فروق متقدمة بين Por وPara', [
  ['por culpa de','بسبب (نتيجة سلبية)'], ['por primera vez','لأول مرة'], ['para entonces','بحلول ذلك الوقت'], ['para que','لكي'], ['por lo visto','على ما يبدو'], ['por mi parte','من جهتي'], ['estar a punto de','على وشك'], ['el propósito','الغرض']
], [
  ['Llegamos tarde por culpa del tráfico.','وصلنا متأخرين بسبب الازدحام.'], ['Voy a visitar ese país por primera vez.','سأزور ذلك البلد لأول مرة.'], ['Para entonces ya habremos terminado.','بحلول ذلك الوقت سنكون قد انتهينا.'], ['Te lo explico para que lo entiendas.','أشرح لك ذلك لكي تفهمه.']
], [
  ['«Por culpa de» تقدم…',['سبباً غالباً سلبياً','هدفاً مستقبلياً','مقارنة'],'سبباً غالباً سلبياً','Por culpa de تستخدم لذكر سبب غير مرغوب فيه.'],
  ['«Por primera vez» تعني…',['لأول مرة','للمرة الأخيرة','مرة كل أسبوع'],'لأول مرة','Primera تعني الأولى.'],
  ['«Para que» تعني…',['لكي','بسبب','على الرغم من'],'لكي','Para que تقدم الغاية أو الهدف.'],
  ['«El propósito» تعني…',['الغرض','النتيجة','المشكلة'],'الغرض','Propósito هو الهدف أو الغاية من فعل ما.']
]),
L(63, 'Intensificadores y matices — أدوات تقوية المعنى والفروق الدقيقة', [
  ['sumamente','للغاية'], ['bastante complicado','معقد إلى حد كبير'], ['un poco incómodo','غير مريح قليلاً'], ['totalmente de acuerdo','موافق تماماً'], ['casi imposible','شبه مستحيل'], ['muy recomendable','موصى به جداً'], ['especialmente','خصوصاً'], ['en absoluto','إطلاقاً']
], [
  ['El examen fue bastante complicado.','كان الاختبار معقداً إلى حد كبير.'], ['Estoy totalmente de acuerdo contigo.','أنا موافق معك تماماً.'], ['El hotel es muy recomendable.','الفندق موصى به جداً.'], ['No estoy cansado en absoluto.','لست متعباً إطلاقاً.']
], [
  ['«Sumamente» تعني…',['للغاية','قليلاً','نادراً'],'للغاية','Sumamente تقوي الصفة وتعني بدرجة كبيرة جداً.'],
  ['«En absoluto» تستخدم للتأكيد على…',['النفي التام','الموافقة التامة','الاحتمال'],'النفي التام','En absoluto تأتي غالباً مع النفي لتأكيده.'],
  ['«Especialmente» تعني…',['خصوصاً','تقريباً','بالتأكيد'],'خصوصاً','Especialmente تستخدم لتخصيص أو إبراز شيء.'],
  ['«Totalmente de acuerdo» تعني…',['موافق تماماً','غير متأكد','مختلف تماماً'],'موافق تماماً','Totalmente تقوي معنى الموافقة.']
]),
L(64, 'Preguntas indirectas — الأسئلة غير المباشرة', [
  ['¿sabes si…?','هل تعرف ما إذا…؟'], ['me gustaría saber','أود أن أعرف'], ['no recuerdo dónde','لا أتذكر أين'], ['podrías decirme cuándo','هل يمكنك إخباري متى'], ['la información','المعلومة'], ['la consulta','الاستفسار'], ['la duda','الشك / الاستفسار'], ['averiguar','يتحقق / يستعلم']
], [
  ['¿Sabes si la tienda está abierta?','هل تعرف ما إذا كان المتجر مفتوحاً؟'], ['Me gustaría saber dónde está la estación.','أود أن أعرف أين تقع المحطة.'], ['No recuerdo cuándo empieza la reunión.','لا أتذكر متى يبدأ الاجتماع.'], ['¿Podrías decirme cuánto cuesta?','هل يمكنك إخباري كم سعره؟']
], [
  ['«Me gustaría saber» تعني…',['أود أن أعرف','أعرف بالفعل','لا أريد أن أعرف'],'أود أن أعرف','تستخدم لبدء سؤال غير مباشر بطريقة مهذبة.'],
  ['«¿Sabes si…?» تعني…',['هل تعرف ما إذا…؟','هل تعرف أين…؟','هل تعرف متى…؟'],'هل تعرف ما إذا…؟','Si تقدم سؤالاً غير مباشر بنعم أو لا.'],
  ['في السؤال غير المباشر لا نستخدم عادةً…',['علامات الاستفهام حول الجملة كلها','أداة السؤال','ترتيب الكلمات الطبيعي'],'علامات الاستفهام حول الجملة كلها','السؤال غير المباشر يكون جزءاً من جملة أكبر.'],
  ['«Averiguar» تعني…',['يتحقق / يستعلم','ينسى','يؤجل'],'يتحقق / يستعلم','Averiguar تعني البحث عن معلومة أو التحقق منها.']
]),
L(65, 'Contraste: aunque, sin embargo y a pesar de — أدوات الاستدراك والتناقض', [
  ['aunque','على الرغم من / رغم أن'], ['sin embargo','ومع ذلك'], ['a pesar de','على الرغم من'], ['en cambio','في المقابل'], ['mientras que','بينما'], ['la diferencia','الاختلاف'], ['la contradicción','التناقض'], ['la excepción','الاستثناء']
], [
  ['Aunque estaba cansado, terminé el trabajo.','رغم أنني كنت متعباً، أنهيت العمل.'], ['El hotel era caro; sin embargo, estaba muy limpio.','كان الفندق غالياً؛ ومع ذلك كان نظيفاً جداً.'], ['A pesar de la lluvia, salimos a caminar.','على الرغم من المطر، خرجنا للمشي.'], ['Yo prefiero el tren, mientras que mi hermana prefiere el avión.','أفضل القطار، بينما تفضل أختي الطائرة.']
], [
  ['«Sin embargo» تعني…',['ومع ذلك','لذلك','على سبيل المثال'],'ومع ذلك','Sin embargo تقدم فكرة مخالفة لما سبق.'],
  ['«A pesar de» تعني…',['على الرغم من','بسبب','من أجل'],'على الرغم من','A pesar de تقدم ظرفاً لا يمنع حدوث الفعل.'],
  ['«En cambio» تعني…',['في المقابل','في البداية','في النهاية'],'في المقابل','En cambio تستخدم لإبراز اختلاف بين أمرين.'],
  ['«Mientras que» تربط…',['فكرتين متقابلتين أو متزامنتين','سبباً بنتيجة فقط','سؤالاً بجواب'],'فكرتين متقابلتين أو متزامنتين','Mientras que تستخدم للمقارنة أو المقابلة بين طرفين.']
]),
L(66, 'Problemas de alojamiento — مشكلات الإقامة', [
  ['la habitación ruidosa','الغرفة المزعجة'], ['el aire acondicionado averiado','مكيف الهواء المعطل'], ['la ducha no funciona','الدش لا يعمل'], ['cambiar de habitación','يغير الغرفة'], ['el ruido de la calle','ضجيج الشارع'], ['la limpieza','النظافة'], ['el mantenimiento','الصيانة'], ['presentar una reclamación','يقدم شكوى']
], [
  ['La habitación es muy ruidosa por la noche.','الغرفة مزعجة جداً في الليل.'], ['El aire acondicionado está averiado.','مكيف الهواء معطل.'], ['¿Sería posible cambiar de habitación?','هل سيكون من الممكن تغيير الغرفة؟'], ['Quiero presentar una reclamación sobre la limpieza.','أريد تقديم شكوى بشأن النظافة.']
], [
  ['«Averiado» تعني…',['معطل','نظيف','محجوز'],'معطل','Averiado يصف جهازاً لا يعمل بسبب عطل.'],
  ['«El mantenimiento» تعني…',['الصيانة','الإقامة','التنظيف فقط'],'الصيانة','Mantenimiento يشير إلى إصلاح الأجهزة والمحافظة عليها.'],
  ['«Cambiar de habitación» تعني…',['يغير الغرفة','ينظف الغرفة','يحجز غرفة جديدة فقط'],'يغير الغرفة','Cambiar de habitación تعني الانتقال إلى غرفة أخرى.'],
  ['«Presentar una reclamación» تعني…',['يقدم شكوى','يؤكد الحجز','يدفع الفاتورة'],'يقدم شكوى','Reclamación شكوى رسمية بشأن خدمة أو منتج.']
]),
L(67, 'Salud y recomendaciones — الصحة والتوصيات', [
  ['tener dolor de espalda','يعاني من ألم الظهر'], ['estar resfriado','مصاب بالزكام'], ['la garganta irritada','الحلق المتهيج'], ['la recuperación','التعافي'], ['hacer ejercicio regularmente','يمارس الرياضة بانتظام'], ['dormir lo suficiente','ينام بما يكفي'], ['seguir una dieta','يتبع نظاماً غذائياً'], ['pedir una cita médica','يحجز موعداً طبياً']
], [
  ['Tengo dolor de espalda desde ayer.','أعاني من ألم الظهر منذ أمس.'], ['Estoy resfriado y necesito descansar.','أنا مصاب بالزكام وأحتاج إلى الراحة.'], ['Es importante dormir lo suficiente.','من المهم النوم بما يكفي.'], ['Deberías pedir una cita médica.','ينبغي أن تحجز موعداً طبياً.']
], [
  ['«La recuperación» تعني…',['التعافي','الإصابة','الوصفة'],'التعافي','Recuperación هي العودة إلى الحالة الصحية أو الطبيعية.'],
  ['«Dormir lo suficiente» تعني…',['ينام بما يكفي','ينام قليلاً','لا ينام'],'ينام بما يكفي','Suficiente تعني كمية كافية.'],
  ['«La garganta irritada» تعني…',['الحلق المتهيج','ألم الظهر','الحمى'],'الحلق المتهيج','Garganta هي الحلق، وirritada تعني متهيج.'],
  ['«Pedir una cita médica» تعني…',['يحجز موعداً طبياً','يشتري دواءً','يلغي موعداً'],'يحجز موعداً طبياً','Cita médica هي موعد مع طبيب.']
]),
L(68, 'Banca y gestiones económicas — الخدمات المصرفية والإجراءات المالية', [
  ['transferir dinero','يحول المال'], ['la transferencia','التحويل'], ['retirar efectivo','يسحب نقداً'], ['ingresar dinero','يودع المال'], ['el saldo','الرصيد'], ['la comisión','الرسوم / العمولة'], ['la cuenta corriente','الحساب الجاري'], ['el recibo bancario','الإيصال المصرفي']
], [
  ['Necesito transferir dinero a otra cuenta.','أحتاج إلى تحويل المال إلى حساب آخر.'], ['¿Hay alguna comisión por retirar efectivo?','هل توجد رسوم على سحب النقد؟'], ['Mi saldo es más bajo de lo esperado.','رصيدي أقل مما توقعت.'], ['He ingresado dinero esta mañana.','أودعت المال هذا الصباح.']
], [
  ['«Transferir dinero» تعني…',['يحول المال','يسحب المال','يعد المال'],'يحول المال','Transferir تعني نقل المال من حساب إلى آخر.'],
  ['«El saldo» تعني…',['الرصيد','الرسوم','الإيصال'],'الرصيد','Saldo هو المبلغ المتوفر في الحساب.'],
  ['«La comisión» في البنك تعني…',['الرسوم / العمولة','المبلغ المحول','رقم الحساب'],'الرسوم / العمولة','Comisión مبلغ يفرض مقابل خدمة مالية.'],
  ['«Ingresar dinero» تعني…',['يودع المال','يسحب المال','ينفق المال'],'يودع المال','Ingresar dinero تعني إضافة المال إلى الحساب.']
]),
L(69, 'Cambios y tendencias — التغيرات والاتجاهات', [
  ['cada vez más','أكثر فأكثر'], ['cada vez menos','أقل فأقل'], ['aumentar','يزداد'], ['disminuir','ينخفض'], ['mejorar','يتحسن'], ['empeorar','يسوء'], ['la tendencia','الاتجاه'], ['el desarrollo','التطور']
], [
  ['Cada vez más personas trabajan desde casa.','يعمل عدد أكبر من الأشخاص من المنزل.'], ['El precio ha aumentado este año.','ارتفع السعر هذا العام.'], ['La situación está mejorando poco a poco.','الوضع يتحسن تدريجياً.'], ['El tráfico empeora durante las horas punta.','تزداد حركة المرور سوءاً خلال ساعات الذروة.']
], [
  ['«Aumentar» تعني…',['يزداد','ينخفض','يتوقف'],'يزداد','Aumentar تعني الارتفاع أو الزيادة.'],
  ['«Disminuir» تعني…',['ينخفض','يزداد','يتكرر'],'ينخفض','Disminuir عكس aumentar.'],
  ['«Poco a poco» تعني…',['تدريجياً','فجأة','بسرعة كبيرة'],'تدريجياً','Poco a poco تعني شيئاً فشيئاً.'],
  ['«La tendencia» تعني…',['الاتجاه','النتيجة النهائية','المشكلة'],'الاتجاه','Tendencia تصف مساراً أو نمطاً متكرراً.']
]),
L(70, 'Proyecto A2: describir cambios y resolver gestiones — مشروع A2: وصف التغيرات وإنجاز المعاملات', [
  ['describir una tendencia','يصف اتجاهاً'], ['comparar el pasado y el presente','يقارن الماضي والحاضر'], ['realizar una transferencia','ينفذ تحويلاً'], ['solicitar una reparación','يطلب إصلاحاً'], ['dar una explicación','يقدم تفسيراً'], ['proponer una mejora','يقترح تحسيناً'], ['expresar una condición','يعبر عن شرط'], ['llegar a una solución','يتوصل إلى حل']
], [
  ['Antes pagaba todo en efectivo, pero ahora uso más la tarjeta.','كنت أدفع كل شيء نقداً سابقاً، لكنني الآن أستخدم البطاقة أكثر.'], ['El servicio ha mejorado porque la empresa cambió el sistema.','تحسنت الخدمة لأن الشركة غيرت النظام.'], ['Si el aparato sigue averiado, solicitaré una reparación.','إذا استمر الجهاز معطلاً، سأطلب إصلاحه.'], ['Al final encontramos una solución que funciona para todos.','في النهاية وجدنا حلاً يناسب الجميع.']
], [
  ['«Antes pagaba» تصف…',['عادة في الماضي','قراراً مستقبلياً','حدثاً وقع مرة واحدة'],'عادة في الماضي','Imperfecto يصف عادة كانت متكررة في الماضي.'],
  ['«Ha mejorado» تعني…',['تحسن','ساء','سيتحسن فقط'],'تحسن','Pretérito perfecto يربط التحسن بالفترة الحالية.'],
  ['«Solicitaré una reparación» تعني…',['سأطلب إصلاحاً','طلبت إصلاحاً','أطلب إصلاحاً عادةً'],'سأطلب إصلاحاً','Solicitaré هي صيغة المستقبل من solicitar.'],
  ['«Llegar a una solución» تعني…',['يتوصل إلى حل','يبدأ مشكلة','يؤجل القرار'],'يتوصل إلى حل','Llegar a una solución تعبير يعني الوصول إلى حل.']
])
,

L(71, 'Perífrasis verbales: acabar de, volver a y seguir — تراكيب فعلية شائعة', [
  ['acabar de hacer','انتهى للتو من فعل'], ['volver a intentar','يحاول مرة أخرى'], ['seguir trabajando','يواصل العمل'], ['dejar de fumar','يتوقف عن التدخين'], ['empezar a estudiar','يبدأ الدراسة'], ['ponerse a limpiar','يشرع في التنظيف'], ['la acción repetida','الفعل المتكرر'], ['la acción reciente','الفعل الحديث']
], [
  ['Acabo de llegar a casa.','وصلت إلى المنزل للتو.'], ['Voy a volver a intentarlo mañana.','سأحاول مرة أخرى غداً.'], ['Sigue trabajando aunque está cansado.','يواصل العمل رغم أنه متعب.'], ['Ha dejado de fumar este año.','توقف عن التدخين هذا العام.']
], [
  ['«Acabar de + infinitivo» تعني…',['فعل الشيء للتو','الاستمرار في الفعل','التوقف عن الفعل'],'فعل الشيء للتو','Acabar de تصف حدثاً وقع قبل لحظات.'],
  ['«Volver a intentar» تعني…',['يحاول مرة أخرى','يتوقف عن المحاولة','يحاول للمرة الأولى'],'يحاول مرة أخرى','Volver a تعني تكرار الفعل.'],
  ['«Seguir trabajando» تعني…',['يواصل العمل','يبدأ العمل','ينهي العمل'],'يواصل العمل','Seguir + gerundio تعبر عن استمرار النشاط.'],
  ['«Dejar de fumar» تعني…',['يتوقف عن التدخين','يبدأ التدخين','يدخن أحياناً'],'يتوقف عن التدخين','Dejar de + infinitivo تعني التوقف عن ممارسة الفعل.']
]),
L(72, 'Ser y estar: diferencias de significado — فروق المعنى بين Ser وEstar', [
  ['ser listo','يكون ذكياً'], ['estar listo','يكون مستعداً'], ['ser aburrido','يكون مملاً'], ['estar aburrido','يشعر بالملل'], ['ser bueno','يكون جيداً'], ['estar bueno','يكون لذيذاً / بصحة جيدة'], ['ser verde','يكون أخضر اللون'], ['estar verde','يكون غير ناضج']
], [
  ['Mi hermano es muy listo.','أخي ذكي جداً.'], ['¿Estás listo para salir?','هل أنت مستعد للخروج؟'], ['La película es aburrida.','الفيلم ممل.'], ['Estoy aburrido porque no hay nada que hacer.','أشعر بالملل لأنه لا يوجد ما أفعله.']
], [
  ['«Es listo» تعني…',['هو ذكي','هو مستعد الآن','هو متعب'],'هو ذكي','Ser listo يصف الذكاء، بينما estar listo تعني الاستعداد.'],
  ['«Estoy listo» تعني…',['أنا مستعد','أنا ذكي','أنا مريض'],'أنا مستعد','Estar listo يصف حالة الاستعداد.'],
  ['«La película es aburrida» تعني…',['الفيلم ممل','أنا أشعر بالملل','الفيلم ممتع'],'الفيلم ممل','Ser aburrido يصف الشيء بأنه يسبب الملل.'],
  ['«Estoy aburrido» تعني…',['أشعر بالملل','أنا شخص ممل دائماً','الفيلم ممل'],'أشعر بالملل','Estar aburrido يصف شعور الشخص الحالي.']
]),
L(73, 'Adverbios de modo — ظروف الطريقة', [
  ['cuidadosamente','بعناية'], ['rápidamente','بسرعة'], ['lentamente','ببطء'], ['claramente','بوضوح'], ['fácilmente','بسهولة'], ['correctamente','بشكل صحيح'], ['amablemente','بلطف'], ['la manera','الطريقة']
], [
  ['Lee las instrucciones cuidadosamente.','اقرأ التعليمات بعناية.'], ['El tren avanza rápidamente.','يتحرك القطار بسرعة.'], ['Explicó el problema claramente.','شرح المشكلة بوضوح.'], ['Puedes resolverlo fácilmente.','يمكنك حلها بسهولة.']
], [
  ['«Cuidadosamente» تعني…',['بعناية','بسرعة','بصعوبة'],'بعناية','ظرف الطريقة يوضح كيف يتم الفعل.'],
  ['«Rápidamente» تعني…',['بسرعة','ببطء','بوضوح'],'بسرعة','Rápidamente مشتقة من rápido وتعني بسرعة.'],
  ['«Correctamente» تعني…',['بشكل صحيح','بشكل عشوائي','بصوت مرتفع'],'بشكل صحيح','Correctamente تصف تنفيذ الفعل بطريقة صحيحة.'],
  ['«La manera» تعني…',['الطريقة','النتيجة','السرعة'],'الطريقة','Manera هي الطريقة أو الأسلوب.']
]),
L(74, 'Obligaciones y ausencia de necesidad — الالتزام وعدم الضرورة', [
  ['tener que','يجب أن'], ['hay que','من الضروري أن'], ['deber','ينبغي أن'], ['no hace falta','ليس من الضروري'], ['no es necesario','لا حاجة إلى'], ['estar obligado a','يكون ملزماً بـ'], ['la obligación','الالتزام'], ['la responsabilidad','المسؤولية']
], [
  ['Tenemos que entregar el proyecto el viernes.','يجب أن نسلم المشروع يوم الجمعة.'], ['Hay que llevar el documento de identidad.','من الضروري إحضار وثيقة الهوية.'], ['No hace falta reservar una mesa.','ليس من الضروري حجز طاولة.'], ['No es necesario llegar tan temprano.','لا حاجة إلى الوصول مبكراً جداً.']
], [
  ['«Hay que» تعبر عن…',['ضرورة عامة','رغبة شخصية فقط','حدث ماضٍ'],'ضرورة عامة','Hay que تستخدم للتعبير عن ضرورة عامة دون تحديد الفاعل.'],
  ['«No hace falta» تعني…',['ليس من الضروري','من الضروري جداً','ممنوع'],'ليس من الضروري','Hace falta تعني يلزم، ونفيها يعني عدم الحاجة.'],
  ['«Estar obligado a» تعني…',['يكون ملزماً بـ','يكون قادراً على','يرغب في'],'يكون ملزماً بـ','Obligado تعني ملزم أو مجبر.'],
  ['«La responsabilidad» تعني…',['المسؤولية','الحرية','الفرصة'],'المسؤولية','Responsabilidad هي الواجب أو الالتزام تجاه أمر ما.']
]),
L(75, 'Hablar de noticias y medios — الحديث عن الأخبار ووسائل الإعلام', [
  ['la noticia','الخبر'], ['el titular','العنوان الرئيسي'], ['la fuente','المصدر'], ['el periódico','الصحيفة'], ['la entrevista','المقابلة'], ['la actualidad','الأحداث الجارية'], ['publicar un artículo','ينشر مقالاً'], ['según el informe','وفقاً للتقرير']
], [
  ['He leído una noticia interesante esta mañana.','قرأت خبراً ممتعاً هذا الصباح.'], ['El titular no explica todos los detalles.','العنوان الرئيسي لا يشرح كل التفاصيل.'], ['Según el informe, la situación está mejorando.','وفقاً للتقرير، الوضع يتحسن.'], ['La periodista publicó una entrevista ayer.','نشرت الصحفية مقابلة أمس.']
], [
  ['«El titular» يعني…',['العنوان الرئيسي','المصدر','المقابلة'],'العنوان الرئيسي','Titular هو عنوان الخبر أو المقال.'],
  ['«La fuente» تعني…',['المصدر','الصحيفة','النتيجة'],'المصدر','Fuente هي الجهة أو المرجع الذي جاءت منه المعلومة.'],
  ['«Según el informe» تعني…',['وفقاً للتقرير','قبل التقرير','بعد المقابلة'],'وفقاً للتقرير','Según تعني بحسب أو وفقاً لـ.'],
  ['«La actualidad» تعني…',['الأحداث الجارية','التاريخ القديم','الخيال'],'الأحداث الجارية','Actualidad تشير إلى الأمور والأخبار الحالية.']
]),
L(76, 'Verificar información y expresar dudas — التحقق من المعلومات والتعبير عن الشك', [
  ['comprobar','يتحقق'], ['estar seguro de','يكون متأكداً من'], ['tener dudas','تساوره شكوك'], ['parece que','يبدو أن'], ['no estoy convencido','لست مقتنعاً'], ['la fuente fiable','المصدر الموثوق'], ['la información falsa','المعلومة الزائفة'], ['confirmar un dato','يؤكد معلومة']
], [
  ['Quiero comprobar si la información es correcta.','أريد التحقق مما إذا كانت المعلومة صحيحة.'], ['No estoy seguro de que sea la dirección correcta.','لست متأكداً من أن هذا هو العنوان الصحيح.'], ['Parece que el evento empieza más tarde.','يبدو أن الفعالية تبدأ في وقت لاحق.'], ['Es importante consultar una fuente fiable.','من المهم الرجوع إلى مصدر موثوق.']
], [
  ['«Comprobar» تعني…',['يتحقق','يخمن','يتجاهل'],'يتحقق','Comprobar تعني فحص صحة معلومة أو شيء.'],
  ['«No estoy convencido» تعني…',['لست مقتنعاً','أنا متأكد','أنا موافق تماماً'],'لست مقتنعاً','Convencido تعني مقتنع.'],
  ['«La fuente fiable» تعني…',['المصدر الموثوق','المصدر المجهول','المصدر القديم'],'المصدر الموثوق','Fiable تعني يمكن الاعتماد عليه.'],
  ['«Parece que» تعني…',['يبدو أن','من المؤكد أن','من المستحيل أن'],'يبدو أن','Parece que تقدم انطباعاً أو احتمالاً.']
]),
L(77, 'Expresar planes alternativos — التعبير عن خطط بديلة', [
  ['en caso de que','في حال أن'], ['si no funciona','إذا لم ينجح'], ['como alternativa','كبديل'], ['tener un plan B','يكون لديه خطة بديلة'], ['cambiar de idea','يغير رأيه'], ['buscar otra opción','يبحث عن خيار آخر'], ['la alternativa disponible','البديل المتاح'], ['por si acaso','تحسباً']
], [
  ['Lleva dinero en efectivo por si acaso.','احمل نقوداً نقدية تحسباً لأي طارئ.'], ['Si no funciona el tren, iremos en autobús.','إذا لم يعمل القطار، سنذهب بالحافلة.'], ['Como alternativa, podemos reservar otro hotel.','كبديل، يمكننا حجز فندق آخر.'], ['Tengo un plan B en caso de retraso.','لدي خطة بديلة في حال التأخير.']
], [
  ['«Por si acaso» تعني…',['تحسباً','بالتأكيد','في النهاية'],'تحسباً','Por si acaso تستخدم لاتخاذ احتياط لاحتمال حدوث شيء.'],
  ['«Como alternativa» تعني…',['كبديل','بسبب ذلك','في البداية'],'كبديل','Alternativa تشير إلى خيار آخر.'],
  ['«Cambiar de idea» تعني…',['يغير رأيه','يؤكد رأيه','ينسى موعده'],'يغير رأيه','Idea تعني فكرة أو رأي.'],
  ['«Tener un plan B» تعني…',['لديه خطة بديلة','ليس لديه خطة','ألغى الخطة'],'لديه خطة بديلة','Plan B هو خيار احتياطي عند فشل الخطة الأولى.']
]),
L(78, 'Describir objetos y materiales — وصف الأشياء والمواد', [
  ['de madera','من الخشب'], ['de metal','من المعدن'], ['de plástico','من البلاستيك'], ['de cristal','من الزجاج'], ['resistente','متين'], ['frágil','قابل للكسر'], ['ligero','خفيف الوزن'], ['pesado','ثقيل']
], [
  ['La mesa está hecha de madera.','الطاولة مصنوعة من الخشب.'], ['Este vaso es de cristal y es frágil.','هذا الكوب من الزجاج وهو قابل للكسر.'], ['La maleta es ligera y resistente.','الحقيبة خفيفة ومتينة.'], ['La puerta es de metal y bastante pesada.','الباب من المعدن وثقيل إلى حد كبير.']
], [
  ['«De madera» تعني…',['من الخشب','من المعدن','من الزجاج'],'من الخشب','Madera هي الخشب.'],
  ['«Frágil» تعني…',['قابل للكسر','متين','ثقيل'],'قابل للكسر','Frágil تصف شيئاً سهل الكسر أو التلف.'],
  ['«Ligero» تعني…',['خفيف الوزن','ثقيل','صلب جداً'],'خفيف الوزن','Ligero عكس pesado.'],
  ['«Resistente» تعني…',['متين','هش','شفاف'],'متين','Resistente يصف شيئاً يتحمل الاستخدام أو الضغط.']
]),
L(79, 'Organizar un proyecto en equipo — تنظيم مشروع ضمن فريق', [
  ['repartir tareas','يوزع المهام'], ['establecer un plazo','يحدد موعداً نهائياً'], ['hacer un seguimiento','يتابع التقدم'], ['compartir responsabilidades','يتشارك المسؤوليات'], ['el avance','التقدم'], ['el objetivo común','الهدف المشترك'], ['la reunión de seguimiento','اجتماع المتابعة'], ['cumplir el plazo','يلتزم بالموعد النهائي']
], [
  ['Vamos a repartir las tareas entre todos.','سنوزع المهام على الجميع.'], ['Tenemos que establecer un plazo realista.','علينا تحديد موعد نهائي واقعي.'], ['Hacemos una reunión de seguimiento cada semana.','نعقد اجتماع متابعة كل أسبوع.'], ['El equipo cumplió el plazo y alcanzó el objetivo.','التزم الفريق بالموعد وحقق الهدف.']
], [
  ['«Repartir tareas» تعني…',['يوزع المهام','يؤجل العمل','يلغي المشروع'],'يوزع المهام','Repartir تعني تقسيم شيء بين عدة أشخاص.'],
  ['«Hacer un seguimiento» تعني…',['يتابع التقدم','يبدأ مشروعاً','ينهي الاجتماع'],'يتابع التقدم','Seguimiento هو متابعة سير العمل.'],
  ['«El objetivo común» يعني…',['الهدف المشترك','المهمة الفردية','الموعد النهائي'],'الهدف المشترك','Común تعني مشتركاً بين عدة أشخاص.'],
  ['«Cumplir el plazo» تعني…',['يلتزم بالموعد النهائي','يغير الموعد','يتأخر عن الموعد'],'يلتزم بالموعد النهائي','Cumplir تعني الوفاء بالموعد أو الالتزام به.']
]),
L(80, 'Proyecto A2: explicar, verificar y organizar — مشروع A2: الشرح والتحقق والتنظيم', [
  ['presentar información','يعرض معلومات'], ['verificar una fuente','يتحقق من مصدر'], ['explicar una diferencia','يشرح اختلافاً'], ['organizar un proyecto','ينظم مشروعاً'], ['repartir responsabilidades','يوزع المسؤوليات'], ['prever un problema','يتوقع مشكلة'], ['proponer una alternativa','يقترح بديلاً'], ['evaluar el resultado','يقيّم النتيجة']
], [
  ['Primero verificamos la información y después presentamos el informe.','نتحقق أولاً من المعلومات ثم نقدم التقرير.'], ['Aunque tuvimos dificultades, cumplimos el plazo.','رغم أننا واجهنا صعوبات، التزمنا بالموعد النهائي.'], ['Si surge un problema, tenemos una alternativa preparada.','إذا ظهرت مشكلة، لدينا بديل جاهز.'], ['Al final evaluamos el resultado y compartimos lo aprendido.','في النهاية نقيّم النتيجة ونتشارك ما تعلمناه.']
], [
  ['«Verificar una fuente» تعني…',['يتحقق من مصدر','ينشر خبراً','يكتب عنواناً'],'يتحقق من مصدر','Verificar تعني التأكد من صحة المصدر.'],
  ['«Aunque tuvimos dificultades» تعني…',['رغم أننا واجهنا صعوبات','لأننا لم نواجه صعوبات','قبل أن نبدأ'],'رغم أننا واجهنا صعوبات','Aunque تقدم فكرة متعارضة مع النتيجة اللاحقة.'],
  ['«Surge un problema» تعني…',['تظهر مشكلة','تختفي المشكلة','نحل المشكلة'],'تظهر مشكلة','Surgir تعني الظهور أو الحدوث.'],
  ['«Evaluar el resultado» تعني…',['يقيّم النتيجة','يؤجل النتيجة','يخفي النتيجة'],'يقيّم النتيجة','Evaluar تعني تقدير جودة أو أثر شيء.']
])
,

L(81, 'Condiciones reales con si — الشروط الواقعية باستخدام Si', [
  ['si tengo tiempo','إذا كان لدي وقت'], ['si hace buen tiempo','إذا كان الطقس جميلاً'], ['si llegas temprano','إذا وصلت مبكراً'], ['si no hay tráfico','إذا لم يكن هناك ازدحام'], ['la condición','الشرط'], ['el resultado posible','النتيجة الممكنة'], ['en ese caso','في تلك الحالة'], ['de lo contrario','وإلا']
], [
  ['Si tengo tiempo, te llamaré esta tarde.','إذا كان لدي وقت، سأتصل بك بعد الظهر.'], ['Si hace buen tiempo, iremos a la playa.','إذا كان الطقس جميلاً، سنذهب إلى الشاطئ.'], ['Si no hay tráfico, llegaremos pronto.','إذا لم يكن هناك ازدحام، فسنصل قريباً.'], ['En ese caso, podemos cambiar el plan.','في تلك الحالة يمكننا تغيير الخطة.']
], [
  ['في الشرط الواقعي، بعد si نستخدم غالباً…',['المضارع','المستقبل البسيط دائماً','الماضي التام'],'المضارع','في الشروط الواقعية الممكنة نستخدم المضارع بعد si، ويمكن أن يأتي المستقبل في النتيجة.'],
  ['«De lo contrario» تعني…',['وإلا','في تلك الحالة','على سبيل المثال'],'وإلا','De lo contrario تقدم نتيجة بديلة إذا لم يتحقق الشرط.'],
  ['«Si hace buen tiempo» تعني…',['إذا كان الطقس جميلاً','لأن الطقس جميل','رغم سوء الطقس'],'إذا كان الطقس جميلاً','Hace buen tiempo تعبير لوصف الطقس الجيد.'],
  ['«El resultado posible» يعني…',['النتيجة الممكنة','السبب الماضي','القرار النهائي'],'النتيجة الممكنة','Resultado تعني نتيجة، وposible تعني ممكنة.']
]),
L(82, 'Transmitir lo que otra persona dijo — نقل ما قاله شخص آخر', [
  ['me dijo que','قال لي إن'], ['me contó que','أخبرني أن'], ['preguntó si','سأل ما إذا'], ['explicó que','شرح أن'], ['la conversación','المحادثة'], ['el mensaje original','الرسالة الأصلية'], ['transmitir información','ينقل معلومات'], ['según él','بحسب قوله']
], [
  ['Ana me dijo que estaba ocupada.','قالت لي آنا إنها كانت مشغولة.'], ['Mi jefe explicó que la reunión empezaba a las nueve.','شرح مديري أن الاجتماع يبدأ في التاسعة.'], ['Me preguntaron si podía ayudar.','سألوني ما إذا كنت أستطيع المساعدة.'], ['Según él, el tren llegaría tarde.','بحسب قوله، سيصل القطار متأخراً.']
], [
  ['«Me dijo que» تعني…',['قال لي إن','سألتُه إن','قلت له إن'],'قال لي إن','Dijo هو الماضي من decir، وque تقدم الكلام المنقول.'],
  ['«Preguntó si» تستخدم لنقل…',['سؤال بنعم أو لا','أمر مباشر','وصف مكان'],'سؤال بنعم أو لا','Si تنقل سؤالاً غير مباشر إجابته نعم أو لا.'],
  ['«Me contó que» تعني…',['أخبرني أن','طلب مني أن','وافق على أن'],'أخبرني أن','Contar تعني يخبر أو يروي.'],
  ['«Según él» تعني…',['بحسب قوله','على عكس رأيه','من دون علمه'],'بحسب قوله','Según تعني وفقاً لـ أو بحسب.']
]),
L(83, 'Expresar certeza y duda — التعبير عن اليقين والشك', [
  ['sin duda','بلا شك'], ['seguro que','من المؤكد أن'], ['no creo que','لا أعتقد أن'], ['estoy convencido de','أنا مقتنع بـ'], ['tal vez','ربما'], ['es evidente','من الواضح'], ['no estoy seguro','لست متأكداً'], ['la certeza','اليقين']
], [
  ['Sin duda, esta es la mejor opción.','بلا شك، هذا هو الخيار الأفضل.'], ['Estoy convencido de que podemos terminar hoy.','أنا مقتنع بأننا نستطيع الانتهاء اليوم.'], ['No estoy seguro de la dirección.','لست متأكداً من العنوان.'], ['Tal vez lleguen un poco más tarde.','ربما يصلون متأخرين قليلاً.']
], [
  ['«Sin duda» تعني…',['بلا شك','ربما','نادراً'],'بلا شك','Sin duda تستخدم للتعبير عن يقين قوي.'],
  ['«Tal vez» تعني…',['ربما','بالتأكيد','أبداً'],'ربما','Tal vez تقدم احتمالاً.'],
  ['«La certeza» تعني…',['اليقين','الشك','الاقتراح'],'اليقين','Certeza هي حالة التأكد من معلومة.'],
  ['«No estoy seguro» تعني…',['لست متأكداً','أنا مقتنع','أنا متأكد تماماً'],'لست متأكداً','Seguro تعني متأكد، ونفيها يعني عدم اليقين.']
]),
L(84, 'La voz pasiva y los resultados — المبني للمجهول والنتائج', [
  ['fue construido','تم بناؤه'], ['fue inaugurado','تم افتتاحه'], ['está organizado','منظم'], ['está dividido','مقسّم'], ['ser publicado','يُنشر'], ['ser elegido','يُختار'], ['la construcción','البناء'], ['la inauguración','الافتتاح']
], [
  ['El puente fue construido en 1998.','تم بناء الجسر في عام 1998.'], ['El museo fue inaugurado el año pasado.','تم افتتاح المتحف العام الماضي.'], ['El informe está dividido en tres partes.','التقرير مقسم إلى ثلاثة أجزاء.'], ['La ganadora fue elegida por el jurado.','تم اختيار الفائزة من قبل لجنة التحكيم.']
], [
  ['«Fue construido» تعني…',['تم بناؤه','سيتم بناؤه','يبني الآن'],'تم بناؤه','Ser في الماضي مع اسم المفعول يصنع المبني للمجهول في الماضي.'],
  ['«Fue inaugurado» تعني…',['تم افتتاحه','سيتم إغلاقه','افتتح بنفسه'],'تم افتتاحه','Inaugurado هو اسم المفعول من inaugurar.'],
  ['«Está dividido» تصف…',['حالة أو نتيجة التقسيم','عملية مستقبلية','عادة يومية'],'حالة أو نتيجة التقسيم','Estar + participio يصف الحالة الناتجة.'],
  ['«La construcción» تعني…',['البناء','الافتتاح','الاختيار'],'البناء','Construcción هي عملية البناء.']
]),
L(85, 'Proyectos y etapas de trabajo — المشاريع ومراحل العمل', [
  ['la fase inicial','المرحلة الأولية'], ['la etapa final','المرحلة النهائية'], ['poner en marcha','يبدأ تشغيل'], ['llevar a cabo','ينفذ'], ['el progreso','التقدم'], ['la fecha de entrega','موعد التسليم'], ['revisar el resultado','يراجع النتيجة'], ['hacer ajustes','يجري تعديلات']
], [
  ['Estamos en la fase inicial del proyecto.','نحن في المرحلة الأولية من المشروع.'], ['La empresa va a poner en marcha un nuevo sistema.','ستبدأ الشركة تشغيل نظام جديد.'], ['Tenemos que llevar a cabo varias tareas.','علينا تنفيذ عدة مهام.'], ['Antes de la entrega, revisaremos el resultado.','قبل التسليم سنراجع النتيجة.']
], [
  ['«Poner en marcha» تعني…',['يبدأ تشغيل','يوقف','يؤجل'],'يبدأ تشغيل','Poner en marcha تعبير يعني بدء تشغيل نظام أو مشروع.'],
  ['«Llevar a cabo» تعني…',['ينفذ','يلغي','يؤجل'],'ينفذ','Llevar a cabo تعني تنفيذ خطة أو مهمة.'],
  ['«La fecha de entrega» تعني…',['موعد التسليم','تاريخ البداية','موعد الاجتماع'],'موعد التسليم','Entrega تعني التسليم.'],
  ['«Hacer ajustes» تعني…',['يجري تعديلات','يكتب تقريراً','يؤكد موعداً'],'يجري تعديلات','Ajustes هي تغييرات صغيرة لتحسين شيء.']
]),
L(86, 'Cultura, tradiciones y diferencias — الثقافة والتقاليد والاختلافات', [
  ['la tradición','التقليد'], ['la celebración local','الاحتفال المحلي'], ['la costumbre cultural','العادة الثقافية'], ['la diferencia cultural','الاختلاف الثقافي'], ['la gastronomía','فن الطهي'], ['la artesanía','الحرف اليدوية'], ['la vestimenta tradicional','الملابس التقليدية'], ['la región','المنطقة']
], [
  ['Cada región tiene sus propias tradiciones.','لكل منطقة تقاليدها الخاصة.'], ['La gastronomía local es muy variada.','فن الطهي المحلي متنوع جداً.'], ['La celebración reúne a toda la comunidad.','يجمع الاحتفال المجتمع كله.'], ['Es interesante conocer otras costumbres culturales.','من الممتع التعرف إلى عادات ثقافية أخرى.']
], [
  ['«La gastronomía» تعني…',['فن الطهي','الموسيقى','الملابس'],'فن الطهي','Gastronomía تشير إلى الطعام وثقافة المطبخ.'],
  ['«La artesanía» تعني…',['الحرف اليدوية','الزراعة','التجارة'],'الحرف اليدوية','Artesanía هي المنتجات المصنوعة يدوياً.'],
  ['«La región» تعني…',['المنطقة','المدينة فقط','العائلة'],'المنطقة','Región منطقة جغرافية أو إدارية.'],
  ['«La vestimenta tradicional» تعني…',['الملابس التقليدية','الطعام الشعبي','الموسيقى المحلية'],'الملابس التقليدية','Vestimenta تعني الملابس أو الزي.']
]),
L(87, 'Expresar cambios de opinión — التعبير عن تغيير الرأي', [
  ['al principio pensaba','كنت أعتقد في البداية'], ['ahora opino','أرى الآن'], ['he cambiado de opinión','غيرت رأيي'], ['darme cuenta de','أدرك'], ['reconsiderar','يعيد النظر'], ['la perspectiva','وجهة النظر'], ['la experiencia me enseñó','علمتني التجربة'], ['con el tiempo','مع مرور الوقت']
], [
  ['Al principio pensaba que era difícil.','كنت أعتقد في البداية أنه صعب.'], ['Con el tiempo he cambiado de opinión.','مع مرور الوقت غيرت رأيي.'], ['Me di cuenta de que necesitaba más práctica.','أدركت أنني أحتاج إلى مزيد من التدريب.'], ['La experiencia me enseñó a tener paciencia.','علمتني التجربة التحلي بالصبر.']
], [
  ['«Cambiar de opinión» تعني…',['يغير رأيه','يؤكد رأيه','يشرح رأيه'],'يغير رأيه','Opinión تعني الرأي.'],
  ['«Darse cuenta de» تعني…',['يدرك','ينسى','يقرر'],'يدرك','Darse cuenta de تعبير يعني ملاحظة أو إدراك حقيقة.'],
  ['«La perspectiva» تعني…',['وجهة النظر','النتيجة','العادة'],'وجهة النظر','Perspectiva هي الطريقة التي يرى بها الشخص الموضوع.'],
  ['«Con el tiempo» تعني…',['مع مرور الوقت','في الوقت نفسه','قبل الوقت'],'مع مرور الوقت','Con el tiempo تشير إلى التغير التدريجي خلال الزمن.']
]),
L(88, 'Relaciones y resolución de conflictos — العلاقات وحل الخلافات', [
  ['el malentendido','سوء الفهم'], ['discutir','يتجادل'], ['aclarar','يوضح'], ['pedir disculpas','يعتذر'], ['llegar a un compromiso','يتوصل إلى حل وسط'], ['escuchar con atención','يستمع بانتباه'], ['la confianza','الثقة'], ['el respeto mutuo','الاحترام المتبادل']
], [
  ['Tuvimos un malentendido, pero lo aclaramos.','حدث بيننا سوء فهم، لكننا أوضحناه.'], ['Es importante escuchar con atención.','من المهم الاستماع بانتباه.'], ['Le pedí disculpas por mi error.','اعتذرت له عن خطئي.'], ['Llegamos a un compromiso que nos conviene a todos.','توصلنا إلى حل وسط يناسبنا جميعاً.']
], [
  ['«El malentendido» يعني…',['سوء الفهم','الاتفاق','الثقة'],'سوء الفهم','Malentendido هو فهم خاطئ لكلام أو موقف.'],
  ['«Aclarar» تعني…',['يوضح','يخفي','يعقد'],'يوضح','Aclarar تعني جعل المعلومة واضحة.'],
  ['«Pedir disculpas» تعني…',['يعتذر','يطلب إذناً','يقدم شكوى'],'يعتذر','Disculpas تعني الاعتذار.'],
  ['«El respeto mutuo» يعني…',['الاحترام المتبادل','الخلاف المستمر','المنافسة'],'الاحترام المتبادل','Mutuo تعني متبادل بين طرفين أو أكثر.']
]),
L(89, 'Describir habilidades y capacidades — وصف المهارات والقدرات', [
  ['ser capaz de','يكون قادراً على'], ['tener habilidad para','يمتلك مهارة في'], ['manejar','يتعامل مع / يشغّل'], ['resolver problemas','يحل المشكلات'], ['comunicarse eficazmente','يتواصل بفاعلية'], ['trabajar bajo presión','يعمل تحت الضغط'], ['mejorar una habilidad','يطور مهارة'], ['la capacidad','القدرة']
], [
  ['Soy capaz de organizar un equipo pequeño.','أنا قادر على تنظيم فريق صغير.'], ['Tiene habilidad para resolver problemas.','لديه مهارة في حل المشكلات.'], ['Necesitamos comunicarnos eficazmente.','نحتاج إلى التواصل بفاعلية.'], ['Está aprendiendo a trabajar bajo presión.','يتعلم العمل تحت الضغط.']
], [
  ['«Ser capaz de» تعني…',['يكون قادراً على','يرغب في','يخاف من'],'يكون قادراً على','Capaz تعني قادر.'],
  ['«Manejar» قد تعني…',['يتعامل مع / يشغّل','ينسى','يستريح'],'يتعامل مع / يشغّل','Manejar تستخدم للأجهزة أو المواقف أو المركبات حسب السياق.'],
  ['«Eficazmente» تعني…',['بفاعلية','ببطء','بصعوبة'],'بفاعلية','Eficaz تعني فعال، وeficazmente ظرف الطريقة.'],
  ['«La capacidad» تعني…',['القدرة','الفرصة','المسؤولية'],'القدرة','Capacidad هي القدرة على أداء مهمة أو نشاط.']
]),
L(90, 'Proyecto A2: colaborar y comunicar con claridad — مشروع A2: التعاون والتواصل بوضوح', [
  ['coordinar un equipo','ينسق فريقاً'], ['explicar un procedimiento','يشرح إجراءً'], ['resolver un malentendido','يحل سوء فهم'], ['presentar una propuesta','يعرض مقترحاً'], ['negociar una solución','يفاوض على حل'], ['revisar los resultados','يراجع النتائج'], ['repartir responsabilidades','يوزع المسؤوليات'], ['alcanzar un objetivo','يحقق هدفاً']
], [
  ['Primero coordinamos el equipo y repartimos las responsabilidades.','ننسق الفريق أولاً ونوزع المسؤوليات.'], ['Después presentamos una propuesta y explicamos el procedimiento.','ثم نقدم مقترحاً ونشرح الإجراء.'], ['Si surge un malentendido, lo aclaramos con respeto.','إذا حدث سوء فهم، نوضحه باحترام.'], ['Al final revisamos los resultados y alcanzamos el objetivo.','في النهاية نراجع النتائج ونحقق الهدف.']
], [
  ['«Coordinar un equipo» تعني…',['ينسق فريقاً','يعمل وحده','يؤجل اجتماعاً'],'ينسق فريقاً','Coordinar تعني تنظيم الجهود بين أعضاء الفريق.'],
  ['«Negociar una solución» تعني…',['يفاوض على حل','يرفض كل الحلول','يشرح المشكلة فقط'],'يفاوض على حل','Negociar تعني مناقشة الخيارات للوصول إلى اتفاق.'],
  ['«Aclarar un malentendido» تعني…',['يوضح سوء فهم','يخلق مشكلة','ينهي مشروعاً'],'يوضح سوء فهم','Aclarar تعني إزالة الالتباس أو توضيح المقصود.'],
  ['«Alcanzar un objetivo» تعني…',['يحقق هدفاً','يغير الهدف','يؤجل الهدف'],'يحقق هدفاً','Alcanzar تعني الوصول إلى نتيجة أو هدف.']
])
,

L(91, 'En la estación y los cambios de viaje — في المحطة وتغييرات السفر', [
  ['el panel de salidas','لوحة مواعيد المغادرة'], ['el andén','رصيف القطار'], ['el retraso','التأخير'], ['la cancelación','الإلغاء'], ['el transbordo','تغيير وسيلة أو قطار'], ['el billete de ida y vuelta','تذكرة ذهاب وإياب'], ['reclamar el importe','يطالب باسترداد المبلغ'], ['la conexión','رحلة الربط']
], [
  ['El panel de salidas indica que nuestro tren tiene veinte minutos de retraso.','توضح لوحة المغادرة أن قطارنا متأخر عشرين دقيقة.'], ['Tenemos que cambiar de andén para hacer el transbordo.','علينا تغيير الرصيف لإجراء الانتقال إلى القطار الآخر.'], ['Si cancelan el servicio, podemos reclamar el importe del billete.','إذا ألغوا الخدمة، يمكننا المطالبة باسترداد قيمة التذكرة.'], ['La conexión sale de la estación central a las seis.','تنطلق رحلة الربط من المحطة المركزية في السادسة.']
], [
  ['«El andén» es…',['el lugar donde se espera el tren','la oficina de equipaje','la salida de emergencia'],'el lugar donde se espera el tren','El andén es la plataforma junto a la vía.'],
  ['«El retraso» significa…',['que algo llega más tarde','que algo cuesta menos','que algo está reservado'],'que algo llega más tarde','Un retraso ocurre cuando el servicio no llega a la hora prevista.'],
  ['«Hacer un transbordo» es…',['cambiar de tren o de transporte durante el viaje','comprar comida','perder el equipaje'],'cambiar de tren o de transporte durante el viaje','El transbordo conecta dos trayectos o servicios.'],
  ['¿Qué podemos hacer si cancelan el servicio?',['reclamar el importe del billete','cambiar el nombre de la estación','cerrar la maleta'],'reclamar el importe del billete','Reclamar el importe es pedir que devuelvan el dinero pagado.']
]),
L(92, 'Reservas y servicios de alojamiento — الحجوزات وخدمات الإقامة', [
  ['la reserva','الحجز'], ['la recepción','الاستقبال'], ['la habitación doble','غرفة مزدوجة'], ['la disponibilidad','التوفر'], ['el desayuno incluido','الإفطار مشمول'], ['hacer el registro de entrada','إنهاء إجراءات تسجيل الوصول'], ['hacer el registro de salida','إنهاء إجراءات المغادرة'], ['la fianza','مبلغ التأمين']
], [
  ['Tenemos una reserva a nombre de García para tres noches.','لدينا حجز باسم غارسيا لثلاث ليالٍ.'], ['¿Está incluido el desayuno en el precio de la habitación?','هل الإفطار مشمول في سعر الغرفة؟'], ['La recepción está abierta durante toda la noche.','الاستقبال مفتوح طوال الليل.'], ['Al hacer el registro de salida, nos devolvieron la fianza.','عند تسجيل المغادرة أعادوا إلينا مبلغ التأمين.']
], [
  ['«La disponibilidad» indica…',['si hay habitaciones o servicios libres','el precio final','la hora de salida'],'si hay habitaciones o servicios libres','Disponibilidad se refiere a lo que está libre para reservar.'],
  ['«La habitación doble» suele ser…',['una habitación para dos personas','una habitación sin ventana','una habitación individual'],'una habitación para dos personas','Doble indica una habitación preparada para dos personas.'],
  ['¿Qué pregunta sirve para confirmar el desayuno?',['¿Está incluido el desayuno?','¿Dónde está la estación?','¿Cuánto pesa la maleta?'],'¿Está incluido el desayuno?','Incluido pregunta si el servicio forma parte del precio.'],
  ['«Hacer el registro de salida» significa…',['completar el proceso de dejar el alojamiento','reservar otra habitación','pedir una mesa'],'completar el proceso de dejar el alojamiento','El registro de salida se realiza al terminar la estancia.']
]),
L(93, 'Dar instrucciones y consejos prácticos — إعطاء التعليمات والنصائح العملية', [
  ['siga todo recto','تابع السير إلى الأمام'], ['gire a la derecha','انعطف يميناً'], ['cruce la calle','اعبر الشارع'], ['tenga cuidado','انتبه'], ['no se olvide de','لا تنسَ'], ['es recomendable','من المستحسن'], ['conviene llevar','من الأفضل اصطحاب'], ['la señal','اللافتة / الإشارة']
], [
  ['Siga todo recto y gire a la derecha después del banco.','تابع السير إلى الأمام وانعطف يميناً بعد البنك.'], ['Tenga cuidado al cruzar la calle.','انتبه عند عبور الشارع.'], ['Es recomendable llevar una copia del documento.','من المستحسن اصطحاب نسخة من الوثيقة.'], ['No se olvide de comprobar la señal de la entrada.','لا تنسَ التحقق من لافتة المدخل.']
], [
  ['«Siga todo recto» es…',['una instrucción para continuar en línea recta','una invitación a sentarse','una pregunta sobre el precio'],'una instrucción para continuar en línea recta','Siga es el imperativo formal de seguir.'],
  ['«Tenga cuidado» significa…',['preste atención para evitar un peligro','llegue más tarde','cambie de opinión'],'preste atención para evitar un peligro','Tener cuidado es actuar con atención.'],
  ['¿Cuál es un consejo?',['Es recomendable llevar agua.','Ayer compré un billete.','La tienda está cerrada.'],'Es recomendable llevar agua.','Es recomendable introduce un consejo o sugerencia.'],
  ['«No se olvide de» expresa…',['un recordatorio','una comparación','una cantidad'],'un recordatorio','La expresión recuerda una acción que no debe olvidarse.']
]),
L(94, 'Expresar probabilidad y hablar del futuro — التعبير عن الاحتمال والحديث عن المستقبل', [
  ['quizá','ربما'], ['probablemente','على الأرجح'], ['seguramente','بالتأكيد على الأرجح'], ['dentro de unos días','خلال بضعة أيام'], ['la previsión','التوقع'], ['tener pensado','ينوي'], ['es posible que','من الممكن أن'], ['a lo mejor','ربما']
], [
  ['Quizá lleguemos un poco más tarde por el tráfico.','ربما نصل متأخرين قليلاً بسبب حركة المرور.'], ['Probablemente tendremos noticias dentro de unos días.','على الأرجح ستصلنا أخبار خلال بضعة أيام.'], ['Tengo pensado visitar a mis amigos el próximo fin de semana.','أنوي زيارة أصدقائي في عطلة نهاية الأسبوع القادمة.'], ['A lo mejor cambiamos los planes si llueve.','ربما نغير الخطط إذا هطلت الأمطار.']
], [
  ['«Dentro de unos días» se refiere a…',['un momento futuro','un momento pasado','una hora exacta'],'un momento futuro','Dentro de indica un periodo contado desde ahora.'],
  ['«A lo mejor» expresa…',['posibilidad','obligación','prohibición'],'posibilidad','A lo mejor introduce una posibilidad o una conjetura.'],
  ['¿Qué frase expresa un plan personal?',['Tengo pensado estudiar esta tarde.','Ayer estudié dos horas.','Nunca he visto ese lugar.'],'Tengo pensado estudiar esta tarde.','Tener pensado + infinitivo expresa una intención.'],
  ['«Probablemente» significa…',['con bastante posibilidad','sin ninguna duda matemática','nunca'],'con bastante posibilidad','Probablemente presenta algo como posible o muy probable.']
]),
L(95, 'Valorar ventajas y desventajas antes de elegir — تقييم المزايا والعيوب قبل الاختيار', [
  ['la ventaja','الميزة'], ['la desventaja','العيب'], ['más económico','أوفر'], ['más cómodo','أكثر راحة'], ['estar cerca de','يقع بالقرب من'], ['estar lejos de','يقع بعيداً عن'], ['elegir una opción','يختار خياراً'], ['preferir','يفضل']
], [
  ['La primera opción es más económica, pero está lejos del centro.','الخيار الأول أوفر، لكنه بعيد عن وسط المدينة.'], ['Prefiero el tren porque es más cómodo.','أفضل القطار لأنه أكثر راحة.'], ['Una ventaja del hotel es que está cerca de la estación.','إحدى مزايا الفندق أنه قريب من المحطة.'], ['Después de comparar las opciones, elegimos la más práctica.','بعد مقارنة الخيارات اخترنا الأكثر عملية.']
], [
  ['«La ventaja» es…',['un aspecto positivo','un problema','un precio obligatorio'],'un aspecto positivo','Una ventaja es algo que favorece una opción.'],
  ['¿Qué frase expresa una preferencia?',['Prefiero viajar en tren.','El tren salió ayer.','La estación está abierta.'],'Prefiero viajar en tren.','Preferir indica la opción que una persona considera mejor.'],
  ['«Más económico» significa…',['que cuesta menos','que está más lejos','que dura más'],'que cuesta menos','Económico describe algo que requiere menos dinero.'],
  ['¿Qué conector introduce una desventaja?',['pero','porque','también'],'pero','Pero introduce un contraste entre dos características.']
]),
L(96, 'Trámites y servicios administrativos — المعاملات والخدمات الإدارية', [
  ['el formulario','الاستمارة'], ['el documento de identidad','وثيقة الهوية'], ['la cita previa','موعد مسبق'], ['la ventanilla','شباك الخدمة'], ['el turno','الدور'], ['rellenar un formulario','يملأ استمارة'], ['entregar una copia','يسلم نسخة'], ['recoger un documento','يستلم وثيقة']
], [
  ['Para este trámite necesita una cita previa.','تحتاج إلى موعد مسبق لهذه المعاملة.'], ['Rellene el formulario y entregue una copia de su documento.','املأ الاستمارة وسلم نسخة من وثيقتك.'], ['Espere su turno cerca de la ventanilla número cuatro.','انتظر دورك بالقرب من الشباك رقم أربعة.'], ['Puede recoger el documento el jueves por la mañana.','يمكنك استلام الوثيقة صباح الخميس.']
], [
  ['«La cita previa» es…',['una cita que se organiza antes de ir','una reunión que ya terminó','un documento de identidad'],'una cita que se organiza antes de ir','Cita previa significa que hay que reservar una hora antes.'],
  ['«Rellenar un formulario» significa…',['escribir la información solicitada','romper un documento','esperar en la calle'],'escribir la información solicitada','Rellenar es completar los espacios de un formulario.'],
  ['¿Dónde se atiende normalmente al público?',['en la ventanilla','en el andén','en el dormitorio'],'en la ventanilla','La ventanilla es el lugar de atención en una oficina.'],
  ['«Recoger un documento» significa…',['ir a buscarlo y recibirlo','enviarlo por correo','cambiar su contenido'],'ir a buscarlo y recibirlo','Recoger un documento es retirarlo cuando está preparado.']
]),
L(97, 'Compras por internet y devoluciones — التسوق عبر الإنترنت والإرجاع', [
  ['el pedido','الطلب'], ['el envío','الشحن'], ['el seguimiento','التتبع'], ['la talla','المقاس'], ['la devolución','الإرجاع'], ['el reembolso','استرداد المال'], ['la garantía','الضمان'], ['confirmar la compra','يؤكد الشراء']
], [
  ['Mi pedido todavía está en camino; puedo consultar el seguimiento.','طلبي ما زال في الطريق؛ يمكنني مراجعة التتبع.'], ['Quiero devolver la camisa porque la talla no es correcta.','أريد إرجاع القميص لأن المقاس غير مناسب.'], ['La tienda ofrece un reembolso si el producto llega dañado.','يوفر المتجر استرداداً للمال إذا وصل المنتج تالفاً.'], ['Antes de confirmar la compra, revisa la dirección de envío.','قبل تأكيد الشراء، راجع عنوان الشحن.']
], [
  ['«El seguimiento» permite…',['consultar dónde está un pedido','cambiar el color de una tienda','reservar una habitación'],'consultar dónde está un pedido','El seguimiento muestra el estado y el recorrido del envío.'],
  ['«El reembolso» es…',['la devolución del dinero','un descuento futuro','el coste del envío'],'la devolución del dinero','Reembolso significa que se devuelve el dinero pagado.'],
  ['¿Por qué se puede pedir una devolución?',['porque la talla no es correcta','porque la tienda está cerca','porque el pedido tiene seguimiento'],'porque la talla no es correcta','Una talla incorrecta puede ser motivo para devolver una prenda.'],
  ['«La garantía» ofrece…',['protección según las condiciones del producto','un billete de tren','una cita previa'],'protección según las condiciones del producto','La garantía cubre ciertos problemas durante un periodo establecido.']
]),
L(98, 'Salud y bienestar en la vida cotidiana — الصحة والعافية في الحياة اليومية', [
  ['el síntoma','العَرَض'], ['pedir una cita médica','يطلب موعداً طبياً'], ['la receta','الوصفة الطبية'], ['descansar','يرتاح'], ['la fiebre','الحمى'], ['el dolor de garganta','ألم الحلق'], ['sentirse mejor','يشعر بتحسن'], ['el centro de salud','المركز الصحي']
], [
  ['He pedido una cita médica porque tengo dolor de garganta.','طلبت موعداً طبياً لأن لدي ألماً في الحلق.'], ['La médica me explicó la receta con claridad.','شرحت لي الطبيبة الوصفة بوضوح.'], ['Hoy voy a descansar porque tengo fiebre.','سأرتاح اليوم لأن لدي حمى.'], ['Si los síntomas continúan, volveré al centro de salud.','إذا استمرت الأعراض فسأعود إلى المركز الصحي.']
], [
  ['«El síntoma» es…',['una señal de un problema de salud','una parte de una estación','un tipo de reserva'],'una señal de un problema de salud','Síntoma describe una manifestación que puede acompañar una enfermedad.'],
  ['«Pedir una cita médica» significa…',['solicitar una hora para hablar con un profesional de salud','comprar un billete','cancelar una reserva de hotel'],'solicitar una hora para hablar con un profesional de salud','Una cita médica es una consulta programada.'],
  ['«Descansar» significa…',['parar la actividad para recuperarse','trabajar más horas','hacer una compra'],'parar la actividad para recuperarse','Descansar es dejar de hacer esfuerzos durante un tiempo.'],
  ['¿Qué frase habla de una mejoría?',['Hoy me siento mejor.','Ayer perdí el tren.','La tienda está cerrada.'],'Hoy me siento mejor.','Sentirse mejor expresa una evolución positiva del estado personal.']
]),
L(99, 'Comunicación digital y seguridad básica — التواصل الرقمي والأمان الأساسي', [
  ['la contraseña','كلمة المرور'], ['la cuenta','الحساب'], ['el enlace','الرابط'], ['el archivo adjunto','الملف المرفق'], ['verificar el remitente','يتحقق من المرسل'], ['los datos personales','البيانات الشخصية'], ['el mensaje sospechoso','الرسالة المشبوهة'], ['cerrar sesión','يسجل الخروج']
], [
  ['No compartas tu contraseña con otras personas.','لا تشارك كلمة مرورك مع الآخرين.'], ['Antes de abrir un enlace, verifica quién lo ha enviado.','قبل فتح رابط، تحقق ممن أرسله.'], ['El archivo adjunto no se abre porque el formato no es compatible.','لا يفتح الملف المرفق لأن التنسيق غير متوافق.'], ['Cuando termines, recuerda cerrar sesión en tu cuenta.','عندما تنتهي، تذكر تسجيل الخروج من حسابك.']
], [
  ['«La contraseña» sirve para…',['proteger el acceso a una cuenta','comprar un billete','reservar una mesa'],'proteger el acceso a una cuenta','La contraseña ayuda a controlar quién puede entrar en una cuenta.'],
  ['¿Qué conviene hacer antes de abrir un enlace inesperado?',['verificar el remitente','compartirlo con todos','responder con datos personales'],'verificar el remitente','Comprobar el remitente ayuda a reconocer mensajes sospechosos.'],
  ['«Cerrar sesión» significa…',['salir de una cuenta','crear una cuenta nueva','cambiar el idioma'],'salir de una cuenta','Cerrar sesión termina el acceso activo a una cuenta.'],
  ['«Los datos personales» son…',['información que identifica o describe a una persona','los horarios de tren','los precios de una tienda'],'información que identifica o describe a una persona','Los datos personales deben compartirse con cuidado.']
]),
L(100, 'Proyecto final A2: organizar un viaje y resolver imprevistos — المشروع الختامي A2: تنظيم رحلة وحل الطوارئ', [
  ['comparar itinerarios','يقارن مسارات الرحلة'], ['confirmar una reserva','يؤكد حجزاً'], ['consultar los horarios','يراجع المواعيد'], ['resolver un retraso','يتعامل مع تأخير'], ['buscar una alternativa','يبحث عن بديل'], ['explicar una dificultad','يشرح صعوبة'], ['solicitar ayuda','يطلب المساعدة'], ['llegar a un acuerdo','يتوصل إلى اتفاق']
], [
  ['Primero comparamos los itinerarios y confirmamos la reserva.','أولاً نقارن مسارات الرحلة ونؤكد الحجز.'], ['Cuando consultamos los horarios, descubrimos que el tren tenía un retraso.','عندما راجعنا المواعيد اكتشفنا أن القطار كان متأخراً.'], ['Buscamos una alternativa y explicamos la dificultad en recepción.','بحثنا عن بديل وشرحنا الصعوبة في الاستقبال.'], ['Finalmente solicitamos ayuda y llegamos a un acuerdo con la compañía.','أخيراً طلبنا المساعدة وتوصلنا إلى اتفاق مع الشركة.']
], [
  ['¿Qué se hace antes de viajar?',['comparar itinerarios y confirmar la reserva','cerrar todas las estaciones','ignorar los horarios'],'comparar itinerarios y confirmar la reserva','La planificación incluye comparar opciones y confirmar los servicios.'],
  ['«Buscar una alternativa» significa…',['encontrar otra opción','repetir el mismo error','cancelar toda comunicación'],'encontrar otra opción','Una alternativa es una opción diferente que puede resolver una dificultad.'],
  ['¿Qué expresión sirve para explicar un problema?',['Tenemos una dificultad con la reserva.','La habitación es azul.','Mañana es jueves.'],'Tenemos una dificultad con la reserva.','La frase comunica claramente una dificultad relacionada con la reserva.'],
  ['«Llegar a un acuerdo» significa…',['alcanzar una solución aceptada por las partes','perder un documento','cambiar de estación'],'alcanzar una solución aceptada por las partes','Un acuerdo es una decisión aceptada por quienes participan.']
])

);
})();
