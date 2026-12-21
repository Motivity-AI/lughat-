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

);
})();
