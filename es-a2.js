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
])
);
})();
