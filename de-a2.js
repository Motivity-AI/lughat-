(function () {
'use strict';

window.LESSONS_A2 = [];

const L = (n, t, w, s, c) => ({
  id: 'de-a2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_A2.push(

L(1, 'الماضي المستمر (Präteritum mit „gerade“)', [
  ['war am Lesen', 'كنت أقرأ'], ['waren am Spielen', 'كانوا يلعبون'], ['gerade', 'في تلك اللحظة'], ['als', 'عندما'],
  ['damals', 'في ذلك الوقت'], ['gestern um 5', 'أمس الساعة 5'], ['am Schlafen', 'نائم'], ['am Arbeiten', 'يعمل']
], [
  ['كنت أقرأ عندما اتصلت.', 'Ich war gerade am Lesen, als du angerufen hast.'],
  ['كانوا يلعبون في الحديقة.', 'Sie waren im Garten am Spielen.'],
  ['بينما كنت أطبخ رنّ الهاتف.', 'Während ich am Kochen war, klingelte das Telefon.'],
  ['ماذا كنت تفعل في ذلك الوقت؟', 'Was hast du damals gerade gemacht?']
], [
  ['Ich ___ am Lesen, als er kam.', ['war', 'bin', 'werde'], 'war', 'الماضي: war + am + Infinitiv.'],
  ['Sie ___ am Spielen.', ['waren', 'sind', 'werden'], 'waren', 'مع sie (هم) نستخدم waren.'],
  ['„am + Infinitiv“ drückt aus:', ['حدث مستمر', 'عادة', 'مستقبل'], 'حدث مستمر', 'am-Progressiv يعبر عن حدث مستمر.'],
  ['„Während“ wird gefolgt von:', ['einem Satz', 'einem Nomen', 'einem Adjektiv'], 'einem Satz', 'Während + جملة.']
]),

L(2, 'الماضي المستمر مقابل الماضي البسيط', [
  ['während', 'بينما'], ['als', 'عندما'], ['unterbrach', 'قاطع'], ['begann', 'بدأ'],
  ['klingelte', 'رنّ'], ['am Gehen', 'يمشي'], ['am Essen', 'يتعشون'], ['plötzlich', 'فجأة']
], [
  ['بينما كنت أمشي، بدأت تمطر.', 'Während ich am Gehen war, begann es zu regnen.'],
  ['عندما وصلتُ، كانوا يتعشون.', 'Als ich ankam, waren sie am Essen.'],
  ['كنت أستحم عندما رنّ الهاتف.', 'Ich war am Duschen, als das Telefon klingelte.'],
  ['ماذا حدث بينما كنت نائماً؟', 'Was ist passiert, während du am Schlafen warst?']
], [
  ['Während ich ___ war, rief sie an.', ['am Kochen', 'koche', 'kochen'], 'am Kochen', 'Während + am + Infinitiv.'],
  ['Als er ankam, ___ ich am Lesen.', ['war', 'bin', 'werde'], 'war', 'الحدث المستمر = war + am + Infinitiv.'],
  ['Die kurze Handlung steht im:', ['Präteritum', 'am-Progressiv', 'Präsens'], 'Präteritum', 'الحدث القاطع في الماضي البسيط.'],
  ['„Plötzlich“ leitet ein:', ['kurzes Ereignis', 'langes Ereignis', 'Gewohnheit'], 'kurzes Ereignis', 'Plötzlich للحدث المفاجئ.']
]),

L(3, 'المضارع التام: schon einmal / noch nie', [
  ['schon einmal', 'هل سبق لك'], ['noch nie', 'أبداً'], ['warst du', 'زرت'], ['gegessen', 'أكل'],
  ['gesehen', 'رأى'], ['probiert', 'جرّب'], ['vorher', 'من قبل'], ['hast du', 'هل سبق لك']
], [
  ['هل زرت لندن من قبل؟', 'Warst du schon einmal in London?'],
  ['لم آكل السوشي من قبل.', 'Ich habe noch nie Sushi gegessen.'],
  ['هل جرّبت السباحة؟', 'Hast du schon einmal Schwimmen probiert?'],
  ['لم أرَ هذا الفيلم من قبل.', 'Ich habe diesen Film noch nie gesehen.']
], [
  ['Warst du ___ in Paris?', ['schon einmal', 'noch nie', 'gerade'], 'schon einmal', 'Schon einmal في السؤال.'],
  ['Ich habe ___ Sushi gegessen.', ['noch nie', 'schon einmal', 'gerade'], 'noch nie', 'Noch nie في النفي.'],
  ['„schon einmal“ wird verwendet in:', ['Fragen', 'Negation', 'Befehlen'], 'Fragen', 'Schon einmal في الأسئلة.'],
  ['Perfekt-Struktur:', ['haben/sein + Partizip II', 'haben + Infinitiv', 'sein + Infinitiv'], 'haben/sein + Partizip II', 'المضارع التام: haben/sein + التصريف الثالث.']
]),

L(4, 'المضارع التام: gerade / schon / noch nicht', [
  ['gerade', 'للتو'], ['eben', 'للتو'], ['schon', 'بالفعل'], ['noch nicht', 'ليس بعد'],
  ['vor Kurzem', 'مؤخراً'], ['neulich', 'حديثاً'], ['fertig', 'انتهى'], ['angekommen', 'وصل']
], [
  ['وصلتُ للتو.', 'Ich bin gerade angekommen.'],
  ['انتهيت من واجبي بالفعل.', 'Ich habe meine Hausaufgaben schon gemacht.'],
  ['لم ينتهِ بعد.', 'Er ist noch nicht fertig.'],
  ['هل وصلت بعد؟', 'Bist du schon angekommen?']
], [
  ['Ich bin ___ angekommen.', ['gerade', 'noch nicht', 'schon'], 'gerade', 'Gerade = للتو.'],
  ['Sie hat ___ gegessen.', ['schon', 'noch nicht', 'gerade'], 'schon', 'Schon في الإثبات.'],
  ['___ du fertig?', ['Bist', 'Hast', 'Wirst'], 'Bist', 'Fertig مع sein.'],
  ['„noch nicht“ wird verwendet in:', ['Negation', 'Fragen', 'Befehlen'], 'Negation', 'Noch nicht في النفي.']
]),

L(5, 'المضارع التام: seit', [
  ['seit', 'منذ'], ['Jahren', 'سنوات'], ['Monaten', 'أشهر'], ['lang', 'طويل'],
  ['vor', 'منذ (مضى)'], ['gekannt', 'عرف'], ['gelebt', 'عاش'], ['gearbeitet', 'عمل']
], [
  ['أعيش هنا منذ 2010.', 'Ich lebe hier seit 2010.'],
  ['أعمل هناك منذ خمس سنوات.', 'Ich arbeite seit fünf Jahren dort.'],
  ['أعرفه منذ الطفولة.', 'Ich kenne ihn seit der Kindheit.'],
  ['هل تعيش هنا منذ وقت طويل؟', 'Lebst du schon lange hier?']
], [
  ['Ich lebe hier ___ 2015.', ['seit', 'vor', 'für'], 'seit', 'Seit مع نقطة زمنية.'],
  ['Ich arbeite hier ___ 3 Jahren.', ['seit', 'vor', 'für'], 'seit', 'Seit + Dativ.'],
  ['„seit“ wird verwendet mit:', ['Zeitpunkt', 'Zeitraum', 'Dauer'], 'Zeitpunkt', 'Seit + نقطة بداية.'],
  ['„vor“ + Zeit bedeutet:', ['vor ... (Vergangenheit)', 'seit', 'in'], 'vor ... (Vergangenheit)', 'Vor + فترة = منذ.']
]),

L(6, 'المضارع التام مقابل الماضي البسيط', [
  ['gestern', 'أمس'], ['letztes Jahr', 'العام الماضي'], ['schon einmal', 'أبداً'], ['noch nie', 'أبداً'],
  ['vor Kurzem', 'مؤخراً'], ['vor', 'مضى'], ['Erfahrung', 'خبرة'], ['Perfekt', 'المضارع التام']
], [
  ['زرت لندن العام الماضي.', 'Ich habe letztes Jahr London besucht.'],
  ['لقد زرت لندن مرتين.', 'Ich habe London zweimal besucht.'],
  ['أكلت منذ ساعة.', 'Ich habe vor einer Stunde gegessen.'],
  ['هل أكلت منذ قليل؟', 'Hast du vor Kurzem gegessen?']
], [
  ['Ich ___ London letztes Jahr.', ['besuchte', 'habe besucht', 'besuche'], 'besuchte', 'زمن محدد → Präteritum.'],
  ['Ich ___ London zweimal.', ['habe besucht', 'besuchte', 'besuche'], 'habe besucht', 'تجربة → Perfekt.'],
  ['Perfekt wird verwendet mit:', ['unbestimmter Zeit', 'gestern', 'letzter Woche'], 'unbestimmter Zeit', 'مع وقت غير محدد.'],
  ['Präteritum wird verwendet mit:', ['bestimmter Vergangenheit', 'schon einmal', 'noch nie'], 'bestimmter Vergangenheit', 'مع وقت محدد.']
]),

L(7, 'المستقبل مع werden', [
  ['werde', 'سوف (أنا)'], ['wirst', 'سوف (أنت)'], ['wird', 'سوف (هو)'], ['werden', 'سوف (نحن)'],
  ['werdet', 'سوف (أنتم)'], ['sie werden', 'سوف (هم)'], ['morgen', 'غداً'], ['bald', 'قريباً']
], [
  ['سأساعدك.', 'Ich werde dir helfen.'],
  ['أعتقد أنها ستمطر.', 'Ich glaube, es wird regnen.'],
  ['لن أتأخر.', 'Ich werde nicht zu spät kommen.'],
  ['هل ستأتي غداً؟', 'Wirst du morgen kommen?']
], [
  ['Ich ___ dir helfen.', ['werde', 'bin', 'habe'], 'werde', 'Futur I: werden + Infinitiv.'],
  ['Sie ___ kommen.', ['wird nicht', 'ist nicht', 'hat nicht'], 'wird nicht', 'النفي: wird nicht.'],
  ['Futur I wird verwendet für:', ['Pläne/Vorhersagen', 'Gewohnheit', 'Vergangenheit'], 'Pläne/Vorhersagen', 'Futur I للخطط والتوقعات.'],
  ['„werden“ wird gefolgt von:', ['Infinitiv', 'Partizip II', 'zu + Infinitiv'], 'Infinitiv', 'Werden + Infinitiv.']
]),

L(8, 'المستقبل مع vorhaben / planen', [
  ['vorhaben', 'ينوي'], ['planen', 'يخطط'], ['Absicht', 'نية'], ['Beweis', 'دليل'],
  ['Wolken', 'غيوم'], ['buchen', 'يحجز'], ['morgen', 'غداً'], ['nächste Woche', 'الأسبوع القادم']
], [
  ['سأسافر غداً.', 'Ich habe vor, morgen zu reisen.'],
  ['انظر إلى الغيوم؛ ستمطر.', 'Sieh dir die Wolken an; es wird gleich regnen.'],
  ['هم سيشترون سيارة.', 'Sie planen, ein Auto zu kaufen.'],
  ['ماذا ستفعل في الصيف؟', 'Was hast du im Sommer vor?']
], [
  ['Ich ___ vor, morgen zu reisen.', ['habe', 'bin', 'werde'], 'habe', 'Vorhaben + zu + Infinitiv.'],
  ['Sieh die Wolken! Es ___ regnen.', ['wird gleich', 'ist', 'hat'], 'wird gleich', 'دليل حالي → wird + Infinitiv.'],
  ['Vorhaben wird verwendet für:', ['Absichten', 'Vergangenheit', 'Gewohnheit'], 'Absichten', 'للنوايا.'],
  ['Struktur:', ['vorhaben + zu + Infinitiv', 'werden + Infinitiv', 'haben + Partizip II'], 'vorhaben + zu + Infinitiv', 'vorhaben + zu + فعل.']
]),

L(9, 'المستقبل مع المضارع (الترتيبات)', [
  ['Treffen', 'اجتماع'], ['Verabredung', 'موعد'], ['Termin', 'موعد'], ['morgen', 'غداً'],
  ['heute Abend', 'الليلة'], ['nächste Woche', 'الأسبوع القادم'], ['Flug', 'رحلة'], ['Abendessen', 'عشاء']
], [
  ['ألتقي أحمد غداً.', 'Ich treffe Ahmed morgen.'],
  ['نحن نتناول العشاء الليلة.', 'Wir essen heute Abend.'],
  ['موعدي عند الطبيب غداً.', 'Ich habe morgen einen Termin beim Arzt.'],
  ['ماذا تفعل غداً مساءً؟', 'Was machst du morgen Abend?']
], [
  ['Ich ___ meinen Freund morgen.', ['treffe', 'werde treffen', 'traf'], 'treffe', 'ترتيب مؤكد → Präsens.'],
  ['Wir ___ heute Abend.', ['essen', 'werden essen', 'aßen'], 'essen', 'ترتيب مسبق.'],
  ['Präsens für Zukunft zeigt:', ['feste Verabredungen', 'Vorhersagen', 'Gewohnheit'], 'feste Verabredungen', 'ترتيبات مؤكدة.'],
  ['Zeitwörter der Zukunft:', ['morgen / nächste Woche', 'gestern', 'vor'], 'morgen / nächste Woche', 'كلمات زمن المستقبل.']
]),

L(10, 'الشرط الأول (Wenn + Präsens → Futur)', [
  ['wenn', 'إذا'], ['Futur', 'سوف'], ['es sei denn', 'ما لم'], ['regnen', 'مطر'],
  ['bestehen', 'ينجح'], ['Prüfung', 'اختبار'], ['sich beeilen', 'يسرع'], ['spät', 'متأخر']
], [
  ['إذا أمطرت، سنبقى في المنزل.', 'Wenn es regnet, werden wir zu Hause bleiben.'],
  ['إذا درست، ستنجح.', 'Wenn du lernst, wirst du bestehen.'],
  ['إن لم نسرع، سنتأخر.', 'Wenn wir uns nicht beeilen, werden wir spät sein.'],
  ['ماذا ستفعل إذا فزت؟', 'Was wirst du tun, wenn du gewinnst?']
], [
  ['Wenn es morgen ___, bleiben wir zu Hause.', ['regnet', 'regnen wird', 'regnete'], 'regnet', 'Wenn + Präsens.'],
  ['Wenn du lernst, ___ du bestehen.', ['wirst', 'werdest', 'würdest'], 'wirst', 'النتيجة: Futur I.'],
  ['Konditional I Struktur:', ['Wenn + Präsens + Futur', 'Wenn + Präteritum + Futur', 'Wenn + Futur + Futur'], 'Wenn + Präsens + Futur', 'Wenn + مضارع → مستقبل.'],
  ['„wenn“ drückt aus:', ['Bedingung', 'Ursache', 'Ziel'], 'Bedingung', 'شرط.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_A2.push(

L(11, 'الشرط الصفري (Wenn + Präsens → Präsens)', [
  ['wenn', 'إذا / عندما'], ['Wasser', 'ماء'], ['kochen', 'يغلي'], ['frieren', 'يتجمد'],
  ['Eis', 'جليد'], ['verursachen', 'يسبب'], ['Ergebnis', 'نتيجة'], ['immer', 'دائماً']
], [
  ['إذا غلى الماء، يتبخر.', 'Wenn Wasser kocht, verdampft es.'],
  ['إذا تجمد الماء، يصبح جليداً.', 'Wenn Wasser friert, wird es zu Eis.'],
  ['إذا لم أنم جيداً، أشعر بالتعب.', 'Wenn ich nicht gut schlafe, fühle ich mich müde.'],
  ['ماذا يحدث إذا سخّنت الجليد؟', 'Was passiert, wenn man Eis erhitzt?']
], [
  ['Wenn man Eis erhitzt, ___.', ['schmilzt es', 'wird es schmelzen', 'schmolz es'], 'schmilzt es', 'حقيقة عامة = Präsens في الجملتين.'],
  ['Konditional 0 Struktur:', ['Wenn + Präsens + Präsens', 'Wenn + Präteritum + Konditional', 'Wenn + Futur + Futur'], 'Wenn + Präsens + Präsens', 'مضارع في الجملتين.'],
  ['Konditional 0 drückt aus:', ['allgemeine Wahrheiten', 'Möglichkeiten', 'Befehle'], 'allgemeine Wahrheiten', 'للحقائق العامة.'],
  ['„wenn“ hier bedeutet:', ['immer wenn', 'vielleicht', 'falls'], 'immer wenn', 'Wenn هنا = كلما.']
]),

L(12, 'الشرط الثاني (Wenn + Konjunktiv II)', [
  ['würde', 'سوف / كان سـ'], ['könnte', 'كان يستطيع'], ['wäre', 'كان'], ['reich', 'غني'],
  ['sich vorstellen', 'يتخيل'], ['wünschen', 'يتمنى'], ['träumen', 'يحلم'], ['gewinnen', 'يفوز']
], [
  ['لو كنت غنياً، لسافرت حول العالم.', 'Wenn ich reich wäre, würde ich um die Welt reisen.'],
  ['لو درست أكثر، ستنجح.', 'Wenn du mehr lernen würdest, würdest du bestehen.'],
  ['ماذا ستفعل إذا فزت باليانصيب؟', 'Was würdest du tun, wenn du im Lotto gewinnen würdest?'],
  ['أتمنى لو كنت طائراً.', 'Ich wünschte, ich wäre ein Vogel.']
], [
  ['Wenn ich du ___, würde ich mich entschuldigen.', ['wäre', 'bin', 'werde sein'], 'wäre', 'Konjunktiv II: wäre.'],
  ['Wenn ich Geld hätte, ___ ich reisen.', ['würde', 'werde', 'bin'], 'würde', 'النتيجة: würde + Infinitiv.'],
  ['Konditional II drückt aus:', ['irreale Situationen', 'Tatsachen', 'Pläne'], 'irreale Situationen', 'مواقف خيالية.'],
  ['Konjunktiv II von „sein“:', ['wäre', 'sei', 'bin'], 'wäre', 'Konjunktiv II من sein = wäre.']
]),

L(13, 'الأفعال الناقصة: sollte / sollte nicht', [
  ['sollte', 'ينبغي'], ['sollte nicht', 'لا ينبغي'], ['Rat', 'نصيحة'], ['sich ausruhen', 'يرتاح'],
  ['Arzt', 'طبيب'], ['gesund', 'صحي'], ['rauchen', 'يدخن'], ['schlafen', 'ينام']
], [
  ['يجب أن ترتاح.', 'Du solltest dich ausruhen.'],
  ['لا ينبغي أن تدخن.', 'Du solltest nicht rauchen.'],
  ['ينبغي أن تأكل أكثر.', 'Du solltest mehr essen.'],
  ['ماذا تنصحني أن أفعل؟', 'Was soll ich tun?']
], [
  ['Du ___ einen Arzt sehen.', ['solltest', 'sollst', 'soll'], 'solltest', 'Rat: solltest + Infinitiv.'],
  ['Du ___ hier rauchen.', ['solltest nicht', 'sollst nicht', 'soll nicht'], 'solltest nicht', 'النفي: solltest nicht.'],
  ['Sollte wird verwendet für:', ['Rat', 'Fähigkeit', 'Bitte'], 'Rat', 'للنصيحة.'],
  ['Nach „solltest“ verwenden wir:', ['Infinitiv', 'zu + Infinitiv', 'Partizip II'], 'Infinitiv', 'Solltest + Infinitiv.']
]),

L(14, 'الأفعال الناقصة: könnte / vielleicht', [
  ['könnte', 'قد'], ['eventuell', 'ربما'], ['möglicherweise', 'ممكن'], ['wahrscheinlich', 'على الأرجح'],
  ['sicher', 'مؤكد'], ['Zukunft', 'مستقبل'], ['regnen', 'مطر'], ['vielleicht', 'ربما']
], [
  ['قد تمطر غداً.', 'Es könnte morgen regnen.'],
  ['ربما أذهب إلى الحفلة.', 'Vielleicht gehe ich zur Party.'],
  ['قد يكون في المنزل.', 'Er könnte zu Hause sein.'],
  ['ربما نحتاج المزيد من الوقت.', 'Wir brauchen möglicherweise mehr Zeit.']
], [
  ['Es ___ regnen.', ['könnte', 'muss', 'sollte'], 'könnte', 'Könnte = قد (احتمال).'],
  ['Which modal verb completes the sentence to express that she might come?', ['könnte', 'muss', 'sollte'], 'könnte', 'Könnte = قد.'],
  ['Könnte/vielleicht drücken aus:', ['Möglichkeit', 'Verpflichtung', 'Rat'], 'Möglichkeit', 'للتعبير عن الاحتمال.'],
  ['Nach „könnte“ verwenden wir:', ['Infinitiv', 'zu + Infinitiv', 'Partizip II'], 'Infinitiv', 'Könnte + Infinitiv.']
]),

L(15, 'الأفعال الناقصة: konnte / könnte (قدرة/طلب مهذب)', [
  ['konnte', 'كان يستطيع'], ['könnte', 'هل يمكن'], ['höflich', 'بلطف'], ['bitten', 'يطلب'],
  ['helfen', 'يساعد'], ['öffnen', 'يفتح'], ['Kind', 'طفل'], ['schwimmen', 'يسبح']
], [
  ['كان يستطيع السباحة عندما كان طفلاً.', 'Er konnte schwimmen, als er ein Kind war.'],
  ['هل يمكنك مساعدتي؟', 'Könntest du mir helfen?'],
  ['هل يمكنك فتح النافذة؟', 'Könnten Sie das Fenster öffnen?'],
  ['لم أستطع الحضور أمس.', 'Ich konnte gestern nicht kommen.']
], [
  ['___ du mir helfen?', ['Könntest', 'Müsstest', 'Solltest'], 'Könntest', 'Könntest للطلب المهذب.'],
  ['Er ___ mit 5 schwimmen.', ['konnte', 'kann', 'könnte'], 'konnte', 'الماضي = konnte.'],
  ['Könntest für höfliche Bitten wird gefolgt von:', ['Infinitiv', 'zu + Infinitiv', 'Partizip II'], 'Infinitiv', 'Könntest + Infinitiv.'],
  ['Vergangenheit von „kann“ ist:', ['konnte', 'könnte', 'gekonnt'], 'konnte', 'Können → konnte.']
]),

L(16, 'الأفعال الناقصة: müssen / nicht müssen / dürfen nicht', [
  ['müssen', 'يجب'], ['nicht müssen', 'غير لازم'], ['dürfen nicht', 'ممنوع'], ['Regel', 'قاعدة'],
  ['Gesetz', 'قانون'], ['erlaubt', 'مسموح'], ['verboten', 'ممنوع'], ['Pflicht', 'إلزامي']
], [
  ['يجب أن أذهب الآن.', 'Ich muss jetzt gehen.'],
  ['ممنوع التدخين هنا.', 'Hier darf man nicht rauchen.'],
  ['عليّ ارتداء الزي الرسمي.', 'Ich muss Uniform tragen.'],
  ['لا يجب أن تأتي مبكراً.', 'Du musst nicht früh kommen.']
], [
  ['Hier ___ man nicht rauchen.', ['darf', 'muss', 'soll'], 'darf', 'Dürfen nicht = ممنوع.'],
  ['Ich ___ am Samstag arbeiten.', ['muss', 'darf', 'soll'], 'muss', 'Müssen = يجب.'],
  ['„nicht müssen“ bedeutet:', ['nicht notwendig', 'verboten', 'erlaubt'], 'nicht notwendig', 'غير لازم.'],
  ['„dürfen nicht“ bedeutet:', ['verboten', 'nicht notwendig', 'erlaubt'], 'verboten', 'ممنوع.']
]),

L(17, 'التعبير عن العادات في الماضي: früher / pflegte zu', [
  ['früher', 'في الماضي'], ['pflegte zu', 'كان يعتاد'], ['Gewohnheit', 'عادة'], ['Kind', 'طفل'],
  ['jetzt', 'الآن'], ['spielen', 'يلعب'], ['wohnen', 'يعيش'], ['damals', 'آنذاك']
], [
  ['كنت ألعب كرة القدم عندما كنت صغيراً.', 'Früher habe ich als Kind Fußball gespielt.'],
  ['لم أكن أستيقظ مبكراً.', 'Früher bin ich nicht früh aufgestanden.'],
  ['كان يعيش في القاهرة.', 'Er wohnte früher in Kairo.'],
  ['هل كنت تلعب التنس؟', 'Hast du früher Tennis gespielt?']
], [
  ['___ habe ich Fußball gespielt.', ['Früher', 'Jetzt', 'Morgen'], 'Früher', 'Früher = في الماضي.'],
  ['Er ___ in Kairo.', ['wohnte früher', 'wohnt jetzt', 'wohnen wird'], 'wohnte früher', 'Früher + Präteritum.'],
  ['„früher“ drückt aus:', ['Gewohnheit in der Vergangenheit', 'Gewohnheit jetzt', 'Zukunft'], 'Gewohnheit in der Vergangenheit', 'عادة في الماضي.'],
  ['„pflegte zu“ wird verwendet für:', ['Gewohnheit', 'Befehl', 'Wunsch'], 'Gewohnheit', 'عادة متكررة.']
]),

L(18, 'المقارنة المتقدمة: so...wie / weniger...als', [
  ['so...wie', 'مثل...مثل'], ['nicht so...wie', 'ليس مثل'], ['weniger', 'أقل'], ['mehr', 'أكثر'],
  ['gleich', 'متساوٍ'], ['dasselbe', 'نفس'], ['anders', 'مختلف'], ['ein bisschen', 'قليلاً']
], [
  ['أحمد طويل مثل علي.', 'Ahmed ist so groß wie Ali.'],
  ['هذا الكتاب ليس ممتعاً مثل ذاك.', 'Dieses Buch ist nicht so interessant wie das andere.'],
  ['هذه السيارة أقل سرعة من تلك.', 'Dieses Auto ist weniger schnell als das andere.'],
  ['أنا أكثر انشغالاً منك.', 'Ich bin beschäftigter als du.']
], [
  ['Ahmed ist ___ groß wie Ali.', ['so', 'mehr', 'weniger'], 'so', 'So...wie للمساواة.'],
  ['Dieses ist nicht so ___ wie das andere.', ['gut', 'besser', 'am besten'], 'gut', 'Nicht so gut wie.'],
  ['Weniger ist das Gegenteil von:', ['mehr', 'so', 'als'], 'mehr', 'Weniger عكس mehr.'],
  ['So...wie drückt aus:', ['Gleichheit', 'Superlativ', 'Mangel'], 'Gleichheit', 'المساواة.']
]),

L(19, 'التفضيل المتقدم: einer der / am wenigsten', [
  ['am meisten', 'الأكثر'], ['am wenigsten', 'الأقل'], ['einer der', 'من بين'], ['in der Welt', 'في العالم'],
  ['beste', 'الأفضل'], ['schlechteste', 'الأسوأ'], ['je', 'أبداً'], ['viel', 'بكثير']
], [
  ['هو أحد أفضل اللاعبين في العالم.', 'Er ist einer der besten Spieler der Welt.'],
  ['هذا أسوأ فيلم شاهدته.', 'Das ist der schlechteste Film, den ich je gesehen habe.'],
  ['هي الأقل تحدثاً.', 'Sie ist die am wenigsten Gesprächige.'],
  ['هذه المدينة أجمل بكثير.', 'Diese Stadt ist viel schöner.']
], [
  ['Er ist einer der ___ Sänger.', ['besten', 'beste', 'am besten'], 'besten', 'Einer der + أفضل صفة + جمع.'],
  ['Das ist der ___ Film, den ich je gesehen habe.', ['schlechteste', 'schlechter', 'schlecht'], 'schlechteste', 'Schlechteste = الأسوأ.'],
  ['„am wenigsten“ bedeutet:', ['الأقل', 'الأكثر', 'الأفضل'], 'الأقل', 'الأقل.'],
  ['„einer der“ wird gefolgt von:', ['Plural', 'Singular', 'Infinitiv'], 'Plural', 'Einer der + جمع.']
]),

L(20, 'too / enough (zu / genug)', [
  ['zu', 'أكثر من اللازم'], ['genug', 'كفاية'], ['nicht genug', 'غير كافٍ'], ['zu viel', 'كثير جداً'],
  ['zu viele', 'عدد كبير جداً'], ['alt genug', 'كبير بما يكفي'], ['reich genug', 'غني بما يكفي'], ['passen', 'يناسب']
], [
  ['هذا القميص كبير جداً.', 'Dieses Hemd ist zu groß.'],
  ['هذا ليس كبيراً بما يكفي.', 'Das ist nicht groß genug.'],
  ['عندي وقت كافٍ.', 'Ich habe genug Zeit.'],
  ['هو صغير جداً على القيادة.', 'Er ist zu jung zum Fahren.']
], [
  ['Diese Tasche ist ___ schwer.', ['zu', 'genug', 'sehr'], 'zu', 'Zu = أكثر من اللازم.'],
  ['Das ist nicht gut ___.', ['genug', 'zu', 'sehr'], 'genug', 'Genug بعد الصفة.'],
  ['„zu“ bedeutet:', ['mehr als nötig', 'genug', 'wenig'], 'mehr als nötig', 'أكثر من اللازم.'],
  ['Struktur mit genug:', ['Adjektiv + genug', 'genug + Adjektiv', 'zu + Adjektiv'], 'Adjektiv + genug', 'صفة + genug.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_A2.push(

L(21, 'so / solch', [
  ['so', 'جداً'], ['solch', 'مثل هذا'], ['so viel', 'كثير جداً'], ['so viele', 'عدد كبير جداً'],
  ['solch ein', 'مثل هذا (مفرد)'], ['sehr', 'جداً'], ['Ergebnis', 'نتيجة'], ['dass', 'ذلك']
], [
  ['الفيلم ممتع جداً لدرجة أنني شاهدته مرتين.', 'Der Film war so interessant, dass ich ihn zweimal gesehen habe.'],
  ['كان يوماً جميلاً.', 'Es war so ein schöner Tag.'],
  ['الناس كانوا لطفاء جداً.', 'Die Leute waren so freundlich.'],
  ['هذا كتاب مثير جداً.', 'Das ist solch ein spannendes Buch.']
], [
  ['Der Film war ___ interessant.', ['so', 'solch', 'solch ein'], 'so', 'So + صفة.'],
  ['Es war ___ schöner Tag.', ['so ein', 'so', 'solch'], 'so ein', 'So ein + صفة + اسم.'],
  ['So wird gefolgt von:', ['Adjektiv / Adverb', 'Nomen', 'Verb'], 'Adjektiv / Adverb', 'So + adj/adv.'],
  ['Solch wird gefolgt von:', ['Nomen', 'Adjektiv nur', 'Verb'], 'Nomen', 'Solch + اسم.']
]),

L(22, 'الجمل الوصلية: der / die / das (للأشخاص)', [
  ['der', 'الذي (مذكر)'], ['die', 'التي (مؤنث)'], ['das', 'الذي (محايد)'], ['Relativsatz', 'جملة وصلية'],
  ['Person', 'شخص'], ['Arzt', 'طبيب'], ['Lehrer', 'معلم'], ['Freund', 'صديق']
], [
  ['الرجل الذي يعمل هنا طبيب.', 'Der Mann, der hier arbeitet, ist Arzt.'],
  ['المعلمة التي تدرّسنا لطيفة.', 'Die Lehrerin, die uns unterrichtet, ist nett.'],
  ['هذا صديقي الذي يعيش في لندن.', 'Das ist mein Freund, der in London lebt.'],
  ['الأشخاص الذين يقرأون أذكياء.', 'Leute, die lesen, sind klug.']
], [
  ['Der Mann, ___ hier arbeitet, ist mein Onkel.', ['der', 'die', 'das'], 'der', 'Der للمذكر.'],
  ['Die Frau, ___ uns unterrichtet, ist nett.', ['die', 'der', 'das'], 'die', 'Die للمؤنث.'],
  ['Relativsätze geben:', ['zusätzliche Information', 'einen Befehl', 'eine Frage'], 'zusätzliche Information', 'معلومة إضافية.'],
  ['Relativpronomen für Personen ist:', ['der/die/das', 'welcher', 'wo'], 'der/die/das', 'Der/die/das للأشخاص.']
]),

L(23, 'الجمل الوصلية: der / die / das (للأشياء)', [
  ['das', 'الذي (محايد)'], ['welcher', 'الذي (بديل)'], ['Sache', 'شيء'], ['Buch', 'كتاب'],
  ['Auto', 'سيارة'], ['Haus', 'منزل'], ['bestimmend', 'تحديدي'], ['nicht bestimmend', 'غير تحديدي']
], [
  ['الكتاب الذي قرأته كان ممتازاً.', 'Das Buch, das ich gelesen habe, war ausgezeichnet.'],
  ['هذه السيارة التي اشتراها أبي.', 'Das ist das Auto, das mein Vater gekauft hat.'],
  ['المنزل الذي نعيش فيه قديم.', 'Das Haus, in dem wir wohnen, ist alt.'],
  ['الطعام الذي أكلناه كان لذيذاً.', 'Das Essen, das wir gegessen haben, war lecker.']
], [
  ['Das Buch, ___ ich gelesen habe, war gut.', ['das', 'der', 'die'], 'das', 'Das للمحايد.'],
  ['Das Auto, ___ er gekauft hat, ist neu.', ['das', 'der', 'die'], 'das', 'Das للمحايد.'],
  ['Relativpronomen für Sachen ist:', ['der/die/das', 'wer', 'wo'], 'der/die/das', 'Der/die/das للأشياء.'],
  ['„welcher“ ist:', ['eine Alternative zu „der“', 'ein Fragewort', 'ein Adverb'], 'eine Alternative zu „der“', 'Welcher بديل لـ der.']
]),

L(24, 'الجمل الوصلية: wo / als / wenn', [
  ['wo', 'حيث (للمكان)'], ['als', 'حين (للزمن الماضي)'], ['wenn', 'حين (للزمن المتكرر)'], ['Ort', 'مكان'],
  ['Zeit', 'وقت'], ['Restaurant', 'مطعم'], ['Moment', 'لحظة'], ['Stadt', 'مدينة']
], [
  ['هذا المطعم الذي نأكل فيه.', 'Das ist das Restaurant, wo wir essen.'],
  ['أتذكر اليوم الذي تقابلنا فيه.', 'Ich erinnere mich an den Tag, als wir uns kennengelernt haben.'],
  ['القاهرة مدينة أعيش فيها.', 'Kairo ist die Stadt, wo ich lebe.'],
  ['تلك كانت اللحظة التي تغير فيها كل شيء.', 'Das war der Moment, als sich alles änderte.']
], [
  ['Das ist das Haus, ___ ich lebe.', ['wo', 'das', 'der'], 'wo', 'Wo للمكان.'],
  ['Ich erinnere mich an den Tag, ___ wir uns trafen.', ['als', 'wo', 'das'], 'als', 'Als للزمن الماضي.'],
  ['Wo bezieht sich auf:', ['Ort', 'Zeit', 'Personen'], 'Ort', 'Wo للمكان.'],
  ['Als bezieht sich auf:', ['einmalige Vergangenheit', 'Gegenwart', 'Zukunft'], 'einmalige Vergangenheit', 'Als لماضٍ مرة واحدة.']
]),

L(25, 'المصدر كاسم (Nominalisierter Infinitiv)', [
  ['das Schwimmen', 'السباحة'], ['das Lesen', 'القراءة'], ['das Kochen', 'الطبخ'], ['genießen', 'يستمتع'],
  ['lieben', 'يحب'], ['hassen', 'يكره'], ['bevorzugen', 'يفضل'], ['gut in', 'جيد في']
], [
  ['السباحة رياضة رائعة.', 'Schwimmen ist ein toller Sport.'],
  ['أحب القراءة.', 'Ich liebe das Lesen.'],
  ['أنا جيد في الطبخ.', 'Ich bin gut im Kochen.'],
  ['التعلم ممتع.', 'Lernen macht Spaß.']
], [
  ['___ ist mein Hobby.', ['Lesen', 'Lese', 'Lesend'], 'Lesen', 'مصدر كاسم.'],
  ['Ich genieße ___.', ['das Schwimmen', 'schwimme', 'zu schwimmen'], 'das Schwimmen', 'Genießen + اسم/مصدر.'],
  ['Nach Präpositionen verwenden wir:', ['Infinitiv mit zu', 'Partizip II', 'Präsens'], 'Infinitiv mit zu', 'بعد حروف الجر: zu + Infinitiv.'],
  ['Nominalisierter Infinitiv ist:', ['ein Nomen', 'ein Verb', 'ein Adjektiv'], 'ein Nomen', 'المصدر كاسم.']
]),

L(26, 'المصدر مع zu + Infinitiv', [
  ['wollen', 'يريد'], ['brauchen', 'يحتاج'], ['entscheiden', 'يقرر'], ['hoffen', 'يأمل'],
  ['planen', 'يخطط'], ['versuchen', 'يحاول'], ['lernen', 'يتعلم'], ['zustimmen', 'يوافق']
], [
  ['أريد أن أتعلم الألمانية.', 'Ich will Deutsch lernen.'],
  ['قررت أن أذهب.', 'Ich habe entschieden zu gehen.'],
  ['أتمنى أن أراك.', 'Ich hoffe, dich zu sehen.'],
  ['نحتاج أن نتحدث.', 'Wir müssen reden.']
], [
  ['Ich will Deutsch ___.', ['lernen', 'lerne', 'gelernt'], 'lernen', 'Wollen + Infinitiv (بدون zu).'],
  ['Sie hat entschieden ___ gehen.', ['zu', 'für', 'an'], 'zu', 'Entscheiden + zu + Infinitiv.'],
  ['Nach „wollen“ verwenden wir:', ['Infinitiv ohne zu', 'zu + Infinitiv', 'Partizip II'], 'Infinitiv ohne zu', 'Wollen + مصدر بدون zu.'],
  ['Nach „versuchen“ verwenden wir:', ['zu + Infinitiv', 'Infinitiv', 'Partizip II'], 'zu + Infinitiv', 'Versuchen + zu + Infinitiv.']
]),

L(27, 'المصدر: zu + Infinitiv مقابل dass-Satz', [
  ['sich erinnern', 'يتذكر'], ['vergessen', 'ينسى'], ['aufhören', 'يتوقف'], ['versuchen', 'يحاول/يجرب'],
  ['mögen', 'يحب'], ['möchten', 'يود'], ['anfangen', 'يبدأ'], ['beginnen', 'يبدأ']
], [
  ['تذكرت أن أغلق الباب.', 'Ich habe daran gedacht, die Tür zu schließen.'],
  ['أتذكر إغلاق الباب.', 'Ich erinnere mich daran, die Tür geschlossen zu haben.'],
  ['توقف عن التدخين.', 'Er hat aufgehört zu rauchen.'],
  ['توقف ليدخن سيجارة.', 'Er hat angehalten, um eine Zigarette zu rauchen.']
], [
  ['Ich will ___ ausruhen.', ['zu', 'ohne zu', 'für'], 'zu', 'Wollen + Infinitiv (بدون zu).'],
  ['Sie genießt ___.', ['zu lesen', 'lesen', 'gelesen'], 'zu lesen', 'Genießen + zu + Infinitiv.'],
  ['„Erinnern zu schließen“ bedeutet:', ['sich erinnern + Handlung', 'Handlung vergessen'], 'sich erinnern + Handlung', 'تذكر أن يفعل.'],
  ['„Aufhören zu rauchen“ bedeutet:', ['mit dem Rauchen aufhören', 'rauchen'], 'mit dem Rauchen aufhören', 'التوقف عن التدخين.']
]),

L(28, 'الأفعال المنفصلة (Trennbare Verben) 1', [
  ['aufstehen', 'ينهض'], ['aufwachen', 'يستيقظ'], ['anmachen', 'يشغل'], ['ausmachen', 'يطفئ'],
  ['anziehen', 'يرتدي'], ['ausziehen', 'يخلع'], ['suchen', 'يبحث عن'], ['herausfinden', 'يكتشف']
], [
  ['أستيقظ في السادسة.', 'Ich wache um sechs Uhr auf.'],
  ['أنهض من السرير.', 'Ich stehe vom Bett auf.'],
  ['أشغل التلفاز.', 'Ich mache den Fernseher an.'],
  ['أبحث عن مفاتيحي.', 'Ich suche meine Schlüssel.']
], [
  ['Bitte ___ das Licht an.', ['mach', 'mache', 'machst'], 'mach', 'Anmachen = يشغل.'],
  ['Ich muss meine Schuhe ___ziehen.', ['an', 'aus', 'auf'], 'an', 'Anziehen = يرتدي.'],
  ['„aufstehen“ bedeutet:', ['ينهض', 'ينام', 'يجلس'], 'ينهض', 'Aufstehen = ينهض.'],
  ['„aufwachen“ bedeutet:', ['يستيقظ', 'ينام', 'يستحم'], 'يستيقظ', 'Aufwachen = يستيقظ.']
]),

L(29, 'الأفعال المنفصلة (Trennbare Verben) 2', [
  ['aufgeben', 'يستسلم'], ['herausfinden', 'يكتشف'], ['zurückkommen', 'يعود'], ['weitermachen', 'يستمر'],
  ['sich kümmern um', 'يعتني بـ'], ['ausgehen', 'ينفد'], ['kaputtgehen', 'يتعطل'], ['gründen', 'يؤسس']
], [
  ['لا تستسلم!', 'Gib nicht auf!'],
  ['اكتشفت الحقيقة.', 'Ich habe die Wahrheit herausgefunden.'],
  ['سأعود قريباً.', 'Ich komme bald zurück.'],
  ['نفد منا الوقت.', 'Uns ist die Zeit ausgegangen.']
], [
  ['Gib nicht ___!', ['auf', 'zu', 'aus'], 'auf', 'Aufgeben = يستسلم.'],
  ['Uns ist das Benzin ___gegangen.', ['aus', 'auf', 'an'], 'aus', 'Ausgehen = ينفد.'],
  ['„sich kümmern um“ bedeutet:', ['يعتني بـ', 'يترك', 'يجد'], 'يعتني بـ', 'Sich kümmern um = يعتني بـ.'],
  ['„herausfinden“ bedeutet:', ['يكتشف', 'يبحث', 'يجد'], 'يكتشف', 'Herausfinden = يكتشف.']
]),

L(30, 'المبني للمجهول: الحاضر (Passiv Präsens)', [
  ['wird gemacht', 'يُصنع'], ['werden gemacht', 'تُصنع'], ['wird benutzt', 'يُستخدم'], ['werden benutzt', 'تُستخدم'],
  ['wird gesprochen', 'يُتحدَّث به'], ['wird gegessen', 'يُؤكل'], ['produziert', 'يُنتج'], ['angebaut', 'يُزرع']
], [
  ['السيارات تُصنع في اليابان.', 'Autos werden in Japan hergestellt.'],
  ['الإنجليزية تُتحدث في العديد من البلدان.', 'Englisch wird in vielen Ländern gesprochen.'],
  ['القهوة تُزرع في البرازيل.', 'Kaffee wird in Brasilien angebaut.'],
  ['هذا التطبيق يُستخدم كثيراً.', 'Diese App wird oft benutzt.']
], [
  ['Autos ___ in Japan hergestellt.', ['werden', 'wird', 'ist'], 'werden', 'جمع + werden + Partizip II.'],
  ['Englisch ___ weltweit gesprochen.', ['wird', 'werden', 'ist'], 'wird', 'مفرد + wird + Partizip II.'],
  ['Passiv Präsens Struktur:', ['werden + Partizip II', 'haben + Partizip II', 'sein + Partizip II'], 'werden + Partizip II', 'المبني للمجهول: werden + التصريف الثالث.'],
  ['„wird gemacht“ bedeutet:', ['يُصنع', 'يصنع', 'صنع'], 'يُصنع', 'مبني للمجهول.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_A2.push(

L(31, 'المبني للمجهول: الماضي (Passiv Präteritum)', [
  ['wurde gebaut', 'بُني'], ['wurden gebaut', 'بُنيت'], ['wurde geschrieben', 'كُتب'], ['wurden geschrieben', 'كُتبت'],
  ['wurde entdeckt', 'اكتُشف'], ['wurde erfunden', 'اختُرع'], ['wurde gegründet', 'أُسس'], ['wurde gemacht', 'صُنع']
], [
  ['بُني هذا المنزل عام 1990.', 'Dieses Haus wurde 1990 gebaut.'],
  ['كُتبت الرواية بالعربية.', 'Der Roman wurde auf Arabisch geschrieben.'],
  ['اكتُشفت أمريكا عام 1492.', 'Amerika wurde 1492 entdeckt.'],
  ['اختُرع الهاتف عام 1876.', 'Das Telefon wurde 1876 erfunden.']
], [
  ['Das Haus ___ 1900 gebaut.', ['wurde', 'wurden', 'ist'], 'wurde', 'مفرد → wurde + Partizip II.'],
  ['Die Pyramiden ___ vor langer Zeit gebaut.', ['wurden', 'wurde', 'sind'], 'wurden', 'جمع → wurden + Partizip II.'],
  ['Passiv Präteritum =', ['wurde/wurden + Partizip II', 'wird + Partizip II', 'hat + Partizip II'], 'wurde/wurden + Partizip II', 'مبني للمجهول الماضي.'],
  ['„wurde geschrieben“ bedeutet:', ['كُتب', 'يكتب', 'سيكتب'], 'كُتب', 'الماضي المبني للمجهول.']
]),

L(32, 'الكلام المنقول: الجمل (Indirekte Rede)', [
  ['sagte', 'قال'], ['erzählte', 'أخبر'], ['dass', 'أن'], ['indirekte Rede', 'الكلام المنقول'],
  ['ändern', 'يغير'], ['Zeit', 'زمن'], ['Pronomen', 'ضمير'], ['Zeitwort', 'كلمة زمن']
], [
  ['قال إنه متعب.', 'Er sagte, dass er müde sei.'],
  ['أخبرتني أنها ستأتي.', 'Sie erzählte mir, dass sie kommen würde.'],
  ['قال إنه يعيش في القاهرة.', 'Er sagte, dass er in Kairo wohne.'],
  ['قالوا إنهم سعداء.', 'Sie sagten, dass sie glücklich seien.']
], [
  ['„Ich bin müde“ → Er sagte, er ___ müde.', ['sei', 'ist', 'war'], 'sei', 'Konjunktiv I: sei.'],
  ['„Ich komme“ → Sie sagte, sie ___ kommen.', ['würde', 'wird', 'kommt'], 'würde', 'Konjunktiv II: würde.'],
  ['Sagen +', ['dass + Satz', 'zu + Infinitiv', 'ob + Satz'], 'dass + Satz', 'Sagen + dass + جملة.'],
  ['Erzählen +', ['Person + dass + Satz', 'zu + Infinitiv', 'ob + Satz'], 'Person + dass + Satz', 'Erzählen + مفعول + جملة.']
]),

L(33, 'الكلام المنقول: الأسئلة', [
  ['fragte', 'سأل'], ['wollte wissen', 'أراد أن يعرف'], ['ob', 'إذا'], ['Fragewort', 'أداة استفهام'],
  ['Ordnung', 'ترتيب'], ['indirekte Frage', 'سؤال غير مباشر'], ['ändern', 'يغير'], ['Zeit', 'زمن']
], [
  ['سألني إذا كنت أعرف أحمد.', 'Er fragte mich, ob ich Ahmed kenne.'],
  ['سألتني أين أعيش.', 'Sie fragte mich, wo ich wohne.'],
  ['أراد أن يعرف ماذا أفعل.', 'Er wollte wissen, was ich mache.'],
  ['سألني إن كنت أستطيع المساعدة.', 'Er fragte, ob ich helfen könnte.']
], [
  ['Er fragte mich, ___ ich müde sei.', ['ob', 'dass', 'was'], 'ob', 'Ob للسؤال المغلق.'],
  ['Sie fragte, wo ich ___.', ['wohne', 'wohnte', 'wohnen werde'], 'wohne', 'Konjunktiv I: wohne.'],
  ['Indirekte Frage Struktur:', ['Verb + Subjekt', 'Subjekt + Verb', 'Frageordnung'], 'Subjekt + Verb', 'ترتيب الجملة الطبيعية.'],
  ['Ja/Nein-Fragen in indirekter Rede:', ['ob', 'dass', 'wer'], 'ob', 'Ob = إذا.']
]),

L(34, 'Question Tags (nicht wahr? / oder? / stimmt\'s?)', [
  ['nicht wahr?', 'أليس كذلك؟'], ['oder?', 'أليس كذلك؟'], ['stimmt\'s?', 'صحيح؟'], ['gell?', 'أليس كذلك؟'],
  ['Tag', 'علامة استفهامية'], ['Gegenteil', 'عكس'], ['Hilfsverb', 'فعل مساعد'], ['bestätigen', 'يؤكد']
], [
  ['أنت طالب، أليس كذلك؟', 'Du bist Student, nicht wahr?'],
  ['هي معلمة، أليس كذلك؟', 'Sie ist Lehrerin, oder?'],
  ['هم ذهبوا، أليس كذلك؟', 'Sie sind gegangen, stimmt\'s?'],
  ['لا تحب القهوة، أليس كذلك؟', 'Du magst keinen Kaffee, oder?']
], [
  ['Du bist Student, ___?', ['nicht wahr?', 'bist du?', 'oder?'], 'nicht wahr?', 'Tag مع الجملة الإيجابية = nicht wahr?'],
  ['Du bist nicht müde, ___?', ['oder?', 'bist du?', 'nicht wahr?'], 'oder?', 'Tag للتأكيد.'],
  ['Question tags verwenden:', ['nicht wahr? / oder?', 'nichts', 'ja'], 'nicht wahr? / oder?', 'Nicht wahr? / oder?'],
  ['Positiver Satz →', ['Tag mit Frage', 'negativer Tag', 'kein Tag'], 'Tag mit Frage', 'Nicht wahr? / oder? للتأكيد.']
]),

L(35, 'حروف الجر للزمن (متقدم)', [
  ['in', 'في (شهر/سنة)'], ['am', 'في (يوم)'], ['um', 'في (ساعة)'], ['während', 'خلال'],
  ['bis', 'حتى'], ['bis spätestens', 'بحلول'], ['für', 'لمدة'], ['seit', 'منذ']
], [
  ['أنا في العطلة في يوليو.', 'Ich bin im Juli in den Ferien.'],
  ['نلتقي يوم الاثنين.', 'Wir treffen uns am Montag.'],
  ['الاجتماع في الساعة الثالثة.', 'Die Besprechung ist um drei Uhr.'],
  ['سأنتهي بحلول الغد.', 'Ich werde bis spätestens morgen fertig sein.']
], [
  ['Wir treffen uns ___ Montag.', ['am', 'im', 'um'], 'am', 'Am مع الأيام.'],
  ['Ich werde ___ 17 Uhr fertig sein.', ['bis', 'für', 'seit'], 'bis', 'Bis = بحلول/حتى.'],
  ['„während“ bedeutet:', ['خلال', 'قبل', 'بعد'], 'خلال', 'خلال.'],
  ['„bis“ bedeutet:', ['حتى', 'منذ', 'خلال'], 'حتى', 'حتى.']
]),

L(36, 'حروف الجر للمكان (متقدم)', [
  ['gegenüber', 'مقابل'], ['entlang', 'على طول'], ['durch', 'عبر'], ['um ... herum', 'حول'],
  ['hinter', 'خلف'], ['vor', 'أمام'], ['neben', 'بجانب'], ['zwischen', 'بين'],
  ['über', 'فوق'], ['unter', 'تحت']
], [
  ['البنك مقابل المدرسة.', 'Die Bank ist gegenüber der Schule.'],
  ['نمشي على طول النهر.', 'Wir gehen den Fluss entlang.'],
  ['القطة تحت الطاولة.', 'Die Katze ist unter dem Tisch.'],
  ['مشينا عبر الحديقة.', 'Wir gingen durch den Park.']
], [
  ['Der Laden ist ___ der Bank.', ['gegenüber', 'in', 'an'], 'gegenüber', 'مقابل.'],
  ['Wir gingen ___ den Wald.', ['durch', 'an', 'in'], 'durch', 'Durch = عبر.'],
  ['„zwischen“ wird verwendet für:', ['mehr als zwei Dinge', 'zwei Dinge', 'einen Ort'], 'zwei Dinge', 'بين شيئين.'],
  ['„neben“ bedeutet:', ['بجانب', 'تحت', 'خلف'], 'بجانب', 'بجانب.']
]),

L(37, 'حروف الجر بعد الأفعال والصفات', [
  ['abhängen von', 'يعتمد على'], ['gut in', 'جيد في'], ['interessiert an', 'مهتم بـ'], ['Angst haben vor', 'خائف من'],
  ['hören auf', 'يستمع إلى'], ['schauen auf', 'ينظر إلى'], ['warten auf', 'ينتظر'], ['ankommen in', 'يصل إلى']
], [
  ['أنا جيد في الرياضيات.', 'Ich bin gut in Mathematik.'],
  ['أنا مهتم بالموسيقى.', 'Ich bin an Musik interessiert.'],
  ['يعتمد الأمر عليك.', 'Es hängt von dir ab.'],
  ['أنا خائف من الظلام.', 'Ich habe Angst vor der Dunkelheit.']
], [
  ['Ich bin gut ___ Englisch.', ['in', 'an', 'auf'], 'in', 'Gut in.'],
  ['Sie ist ___ Kunst interessiert.', ['an', 'in', 'auf'], 'an', 'Interessiert an.'],
  ['Es hängt ___ dir ab.', ['von', 'an', 'in'], 'von', 'Abhängen von.'],
  ['Ich habe Angst ___ Hunden.', ['vor', 'für', 'an'], 'vor', 'Angst haben vor.']
]),

L(38, 'ظروف الدرجة', [
  ['sehr', 'جداً'], ['relativ', 'نسبياً'], ['recht', 'إلى حد ما'], ['einigermaßen', 'إلى حد ما'],
  ['extrem', 'للغاية'], ['total', 'تماماً'], ['wirklich', 'حقاً'], ['ziemlich', 'إلى حد ما']
], [
  ['هذا صعب جداً.', 'Das ist sehr schwierig.'],
  ['الفيلم ممتع حقاً.', 'Der Film ist wirklich interessant.'],
  ['الجو بارد جداً.', 'Es ist extrem kalt.'],
  ['الكتاب جيد إلى حد ما.', 'Das Buch ist ziemlich gut.']
], [
  ['Das ist ___ schwierig.', ['sehr', 'viel', 'ein'], 'sehr', 'Sehr + صفة.'],
  ['Sie ist ___ freundlich.', ['extrem', 'viel', 'sehr viel'], 'extrem', 'Extrem + صفة.'],
  ['Sehr wird gefolgt von:', ['Adjektiv / Adverb', 'Nomen', 'Verb'], 'Adjektiv / Adverb', 'Sehr + adj/adv.'],
  ['„ziemlich“ bedeutet:', ['إلى حد ما', 'جداً', 'قليلاً'], 'إلى حد ما', 'إلى حد ما.']
]),

L(39, 'ظروف الكيفية', [
  ['schnell', 'بسرعة'], ['langsam', 'ببطء'], ['vorsichtig', 'بحذر'], ['laut', 'بصوت عالٍ'],
  ['leise', 'بهدوء'], ['gut', 'بشكل جيد'], ['schlecht', 'بشكل سيئ'], ['leicht', 'بسهولة']
], [
  ['هو يعمل بسرعة.', 'Er arbeitet schnell.'],
  ['هي تدرس بجد.', 'Sie lernt fleißig.'],
  ['اقرأ ببطء.', 'Lies langsam.'],
  ['هو يتحدث الألمانية بشكل جيد.', 'Er spricht gut Deutsch.']
], [
  ['Er läuft ___.', ['schnell', 'schnelle', 'Schnelligkeit'], 'schnell', 'Schnell ظرف.'],
  ['Sie singt ___.', ['gut', 'gute', 'besser'], 'gut', 'Gut = ظرف.'],
  ['„gut“ ist das Adverb von:', ['gut', 'besser', 'am besten'], 'gut', 'Gut ظرف.'],
  ['„langsam“ bedeutet:', ['ببطء', 'بسرعة', 'بهدوء'], 'ببطء', 'Langsam = ببطء.']
]),

L(40, 'روابط الجمل المتقدمة', [
  ['obwohl', 'رغم أن'], ['jedoch', 'لكن'], ['deshalb', 'لذلك'], ['weil', 'لأن'],
  ['also', 'لذلك'], ['während', 'بينما'], ['trotz', 'على الرغم من'], ['außerdem', 'بالإضافة']
], [
  ['رغم أنه متعب، فهو يعمل.', 'Obwohl er müde ist, arbeitet er.'],
  ['الجو بارد، ومع ذلك خرج.', 'Es ist kalt; jedoch ist er hinausgegangen.'],
  ['كان متعباً، لذلك نام.', 'Er war müde, deshalb schlief er.'],
  ['أحب الشاي، بينما تفضل هي القهوة.', 'Ich mag Tee, während sie Kaffee bevorzugt.']
], [
  ['___ er müde ist, arbeitet er.', ['Obwohl', 'Weil', 'Also'], 'Obwohl', 'Obwohl = رغم أن.'],
  ['Er war müde; ___, schlief er.', ['deshalb', 'obwohl', 'aber'], 'deshalb', 'Deshalb = لذلك.'],
  ['„jedoch“ wird verwendet für:', ['Gegensatz', 'Zusatz', 'Grund'], 'Gegensatz', 'لكن / على أي حال.'],
  ['„trotz“ wird gefolgt von:', ['Dativ', 'Nominativ', 'Akkusativ'], 'Dativ', 'Trotz + Dativ.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_A2.push(

L(41, 'مفردات: السفر والسياحة', [
  ['reisen', 'يسافر'], ['Reise', 'رحلة'], ['Tourist', 'سائح'], ['Reiseziel', 'وجهة'],
  ['Aufenthalt', 'إقامة'], ['Reiseroute', 'مسار'], ['Reiseführer', 'مرشد'], ['Gepäck', 'أمتعة']
], [
  ['أحب السفر إلى بلدان جديدة.', 'Ich reise gern in neue Länder.'],
  ['كانت الرحلة ممتعة.', 'Die Reise war angenehm.'],
  ['ما وجهتك القادمة؟', 'Was ist dein nächstes Reiseziel?'],
  ['المرشد السياحي مفيد.', 'Der Reiseführer ist nützlich.']
], [
  ['We went ___ to see the city.', ['auf Reisen', 'in Urlaub', 'in die Küche'], 'auf Reisen', 'في رحلة.'],
  ['A person who travels for pleasure:', ['Tourist', 'Reiseführer', 'Pilot'], 'Tourist', 'السائح.'],
  ['„Reiseziel“ bedeutet:', ['وجهة', 'رحلة', 'أمتعة'], 'وجهة', 'الوجهة.'],
  ['„Gepäck“ bedeutet:', ['أمتعة', 'تذكرة', 'جواز'], 'أمتعة', 'الأمتعة.']
]),

L(42, 'مفردات: المطار', [
  ['Flughafen', 'مطار'], ['Abflug', 'مغادرة'], ['Ankunft', 'وصول'], ['Bordkarte', 'بطاقة صعود'],
  ['Gate', 'بوابة'], ['Flug', 'رحلة جوية'], ['Verspätung', 'تأخير'], ['Check-in', 'تسجيل الوصول']
], [
  ['الرحلة متأخرة ساعتين.', 'Der Flug hat zwei Stunden Verspätung.'],
  ['أين بوابة 12؟', 'Wo ist Gate 12?'],
  ['هذه بطاقتي وجوازي.', 'Hier sind meine Bordkarte und mein Pass.'],
  ['وقت الوصول العاشرة.', 'Die Ankunft ist um zehn Uhr.']
], [
  ['You need a ___ to travel.', ['Pass', 'Speisekarte', 'Rechnung'], 'Pass', 'جواز السفر.'],
  ['„Verspätung“ bedeutet:', ['تأخير', 'وصول', 'مغادرة'], 'تأخير', 'التأخير.'],
  ['„Gate“ hier bedeutet:', ['بوابة', 'باب منزل', 'تذكرة'], 'بوابة', 'بوابة الطائرة.'],
  ['Das Gegenteil von „Abflug“:', ['Ankunft', 'Verspätung', 'Flug'], 'Ankunft', 'الوصول عكس المغادرة.']
]),

L(43, 'مفردات: الفندق', [
  ['Hotel', 'فندق'], ['Reservierung', 'حجز'], ['Rezeption', 'استقبال'], ['Zimmer', 'غرفة'],
  ['Schlüssel', 'مفتاح'], ['Frühstück', 'إفطار'], ['Aufzug', 'مصعد'], ['Etage', 'طابق']
], [
  ['لدي حجز باسم علي.', 'Ich habe eine Reservierung auf den Namen Ali.'],
  ['أريد غرفة مزدوجة.', 'Ich möchte ein Doppelzimmer.'],
  ['المفتاح في الاستقبال.', 'Der Schlüssel ist an der Rezeption.'],
  ['الإفطار من السابعة.', 'Das Frühstück ist ab sieben Uhr.']
], [
  ['I have a ___ for two nights.', ['Reservierung', 'Rezeption', 'Schlüssel'], 'Reservierung', 'الحجز.'],
  ['„check out“ auf Deutsch:', ['Zimmer freigeben', 'reservieren', 'ankommen'], 'Zimmer freigeben', 'تسجيل المغادرة.'],
  ['Room for one person:', ['Einzelzimmer', 'Doppelzimmer', 'Suite'], 'Einzelzimmer', 'غرفة مفردة.'],
  ['„Rezeption“ bedeutet:', ['استقبال', 'حجز', 'غرفة'], 'استقبال', 'الاستقبال.']
]),

L(44, 'مفردات: العمل والوظائف', [
  ['Angestellter', 'موظف'], ['Arbeitgeber', 'صاحب العمل'], ['Kollege', 'زميل'], ['Gehalt', 'راتب'],
  ['Vorstellungsgespräch', 'مقابلة'], ['Bewerbung', 'طلب'], ['Erfahrung', 'خبرة'], ['Fähigkeit', 'مهارة']
], [
  ['أعمل موظفاً في بنك.', 'Ich arbeite als Angestellter in einer Bank.'],
  ['راتبي جيد.', 'Mein Gehalt ist gut.'],
  ['لدي مقابلة عمل غداً.', 'Ich habe morgen ein Vorstellungsgespräch.'],
  ['أحتاج المزيد من الخبرة.', 'Ich brauche mehr Erfahrung.']
], [
  ['I have a job ___ tomorrow.', ['Vorstellungsgespräch', 'Gehalt', 'Fähigkeit'], 'Vorstellungsgespräch', 'مقابلة عمل.'],
  ['A person you work with:', ['Kollege', 'Arbeitgeber', 'Kunde'], 'Kollege', 'زميل.'],
  ['„Gehalt“ bedeutet:', ['راتب', 'عمل', 'مقابلة'], 'راتب', 'الراتب.'],
  ['„Erfahrung“ bedeutet:', ['خبرة', 'مهارة', 'راتب'], 'خبرة', 'الخبرة.']
]),

L(45, 'مفردات: مقابلة العمل', [
  ['sich bewerben', 'يتقدم لـ'], ['Lebenslauf', 'سيرة ذاتية'], ['Stelle', 'منصب'], ['Abschluss', 'شهادة'],
  ['Stärken', 'نقاط قوة'], ['Schwächen', 'نقاط ضعف'], ['selbstbewusst', 'واثق'], ['verfügbar', 'متاح']
], [
  ['تقدمت لوظيفة جديدة.', 'Ich habe mich um einen neuen Job beworben.'],
  ['أحتاج إلى تحديث سيرتي الذاتية.', 'Ich muss meinen Lebenslauf aktualisieren.'],
  ['ما هي نقاط قوتك؟', 'Was sind Ihre Stärken?'],
  ['أنا متاح من الاثنين.', 'Ich bin ab Montag verfügbar.']
], [
  ['I ___ for the job last week.', ['habe mich beworben', 'bewerbe mich', 'werde mich bewerben'], 'habe mich beworben', 'الماضي = Perfekt.'],
  ['My ___ lists my experience.', ['Lebenslauf', 'Gehalt', 'Schlüssel'], 'Lebenslauf', 'السيرة الذاتية.'],
  ['„Stärken“ bedeutet:', ['نقاط قوة', 'ضعف', 'مؤهلات'], 'نقاط قوة', 'نقاط القوة.'],
  ['„verfügbar“ bedeutet:', ['متاح', 'مشغول', 'غائب'], 'متاح', 'متاح.']
]),

L(46, 'مفردات: التعليم', [
  ['Grundschule', 'ابتدائية'], ['Gymnasium', 'ثانوية'], ['Universität', 'جامعة'], ['Abschluss', 'شهادة'],
  ['Fach', 'مادة'], ['Prüfung', 'اختبار'], ['Hausaufgaben', 'واجب'], ['Lehrer', 'معلم']
], [
  ['أدرس في الجامعة.', 'Ich studiere an der Universität.'],
  ['حصلت على شهادة في الهندسة.', 'Ich habe einen Abschluss in Ingenieurwesen.'],
  ['الاختبار غداً.', 'Die Prüfung ist morgen.'],
  ['المعلم يشرح الدرس.', 'Der Lehrer erklärt die Lektion.']
], [
  ['Mein Lieblings___ ist Mathe.', ['fach', 'abschluss', 'schule'], 'fach', 'المادة الدراسية.'],
  ['A school for young children:', ['Grundschule', 'Universität', 'Gymnasium'], 'Grundschule', 'ابتدائية.'],
  ['„Abschluss“ bedeutet:', ['شهادة', 'مادة', 'اختبار'], 'شهادة', 'شهادة جامعية.'],
  ['„Hausaufgaben“ bedeutet:', ['واجب', 'اختبار', 'درس'], 'واجب', 'واجب منزلي.']
]),

L(47, 'مفردات: الحياة الجامعية', [
  ['Vorlesung', 'محاضرة'], ['Professor', 'أستاذ'], ['Bibliothek', 'مكتبة'], ['Studentenvereinigung', 'اتحاد طلابي'],
  ['Stipendium', 'منحة'], ['Campus', 'حرم جامعي'], ['Aufgabe', 'تكليف'], ['Semester', 'فصل دراسي']
], [
  ['المحاضرة تبدأ في التاسعة.', 'Die Vorlesung beginnt um neun.'],
  ['أدرس في المكتبة.', 'Ich studiere in der Bibliothek.'],
  ['حصلت على منحة.', 'Ich habe ein Stipendium bekommen.'],
  ['هذا الفصل الدراسي صعب.', 'Dieses Semester ist schwierig.']
], [
  ['I attend a ___ every Monday.', ['Vorlesung', 'Bibliothek', 'Campus'], 'Vorlesung', 'المحاضرة.'],
  ['A place with many books:', ['Bibliothek', 'Campus', 'Vorlesung'], 'Bibliothek', 'المكتبة.'],
  ['„Stipendium“ bedeutet:', ['منحة', 'مكتبة', 'محاضرة'], 'منحة', 'منحة دراسية.'],
  ['„Semester“ bedeutet:', ['فصل دراسي', 'سنة', 'شهر'], 'فصل دراسي', 'فصل دراسي.']
]),

L(48, 'مفردات: الصحة والمرض', [
  ['Krankheit', 'مرض'], ['Symptom', 'عَرَض'], ['Schmerz', 'ألم'], ['Fieber', 'حمى'],
  ['Husten', 'سعال'], ['Kopfschmerzen', 'صداع'], ['Medizin', 'دواء'], ['sich erholen', 'يتعافى']
], [
  ['أشعر بالصداع.', 'Ich habe Kopfschmerzen.'],
  ['أعراضك خطيرة.', 'Ihre Symptome sind ernst.'],
  ['تناول الدواء مرتين يومياً.', 'Nehmen Sie die Medizin zweimal täglich.'],
  ['تعافى بعد أسبوع.', 'Er hat sich nach einer Woche erholt.']
], [
  ['I have a ___.', ['Kopfschmerzen', 'Arzt', 'Medizin'], 'Kopfschmerzen', 'صداع.'],
  ['Signs of illness are:', ['Symptome', 'Medizin', 'Schmerzen'], 'Symptome', 'الأعراض.'],
  ['„sich erholen“ bedeutet:', ['يتعافى', 'يمرض', 'يعطس'], 'يتعافى', 'يتعافى.'],
  ['„Medizin“ bedeutet:', ['دواء', 'مرض', 'طبيب'], 'دواء', 'الدواء.']
]),

L(49, 'مفردات: عند الطبيب', [
  ['Termin', 'موعد'], ['untersuchen', 'يفحص'], ['Rezept', 'وصفة'], ['Apotheke', 'صيدلية'],
  ['Allergie', 'حساسية'], ['Spritze', 'حقنة'], ['Patient', 'مريض'], ['Praxis', 'عيادة']
], [
  ['لدي موعد مع الطبيب.', 'Ich habe einen Termin beim Arzt.'],
  ['الطبيب سيفحصك الآن.', 'Der Arzt wird Sie jetzt untersuchen.'],
  ['خذ هذه الوصفة للصيدلية.', 'Bringen Sie dieses Rezept zur Apotheke.'],
  ['هل لديك حساسية من البنسلين؟', 'Sind Sie allergisch gegen Penicillin?']
], [
  ['The doctor will ___ you.', ['untersuchen', 'erklären', 'fragen'], 'untersuchen', 'يفحص.'],
  ['A paper for medicine:', ['Rezept', 'Prüfung', 'Termin'], 'Rezept', 'وصفة طبية.'],
  ['Where to get medicine:', ['Apotheke', 'Schule', 'Bank'], 'Apotheke', 'الصيدلية.'],
  ['„Patient“ bedeutet:', ['مريض', 'طبيب', 'ممرض'], 'مريض', 'المريض.']
]),

L(50, 'مفردات: الطعام والطبخ', [
  ['kochen', 'يطبخ'], ['braten', 'يقلي'], ['backen', 'يخبز'], ['grillen', 'يشوي'],
  ['Rezept', 'وصفة'], ['Zutat', 'مكوّن'], ['Salz', 'ملح'], ['Pfeffer', 'فلفل']
], [
  ['أطبخ العشاء.', 'Ich koche das Abendessen.'],
  ['نقلي البيض في الزيت.', 'Wir braten die Eier in Öl.'],
  ['تخبز أمي الكعكة.', 'Meine Mutter backt den Kuchen.'],
  ['أحتاج الوصفة.', 'Ich brauche das Rezept.']
], [
  ['___ das Wasser zuerst.', ['Koche', 'Brate', 'Backe'], 'Koche', 'يغلي.'],
  ['We ___ bread in the oven.', ['backen', 'braten', 'kochen'], 'backen', 'يخبز.'],
  ['„Rezept“ bedeutet:', ['وصفة', 'مكون', 'ملح'], 'وصفة', 'وصفة طعام.'],
  ['„Zutat“ bedeutet:', ['مكوّن', 'وصفة', 'طبق'], 'مكوّن', 'مكوّن.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_A2.push(

L(51, 'مفردات: المطعم', [
  ['Speisekarte', 'قائمة'], ['Kellner', 'نادل'], ['Rechnung', 'فاتورة'], ['bestellen', 'يطلب'],
  ['Vorspeise', 'مقبلات'], ['Hauptgang', 'طبق رئيسي'], ['Dessert', 'حلوى'], ['Trinkgeld', 'بقشيش']
], [
  ['أريد قائمة الطعام.', 'Ich möchte die Speisekarte.'],
  ['ماذا تطلب؟', 'Was möchten Sie bestellen?'],
  ['الفاتورة من فضلك.', 'Die Rechnung, bitte.'],
  ['أريد الحلوى بعد الطعام.', 'Ich möchte ein Dessert nach dem Essen.']
], [
  ['Can I have the ___ please?', ['Rechnung', 'Speisekarte', 'Trinkgeld'], 'Rechnung', 'الفاتورة.'],
  ['First part of meal:', ['Vorspeise', 'Dessert', 'Hauptgang'], 'Vorspeise', 'المقبلات.'],
  ['„Dessert“ bedeutet:', ['حلوى', 'طبق رئيسي', 'فاتورة'], 'حلوى', 'الحلوى.'],
  ['„Trinkgeld“ bedeutet:', ['بقشيش', 'فاتورة', 'قائمة'], 'بقشيش', 'البقشيش.']
]),

L(52, 'مفردات: التسوق', [
  ['Verkäufer', 'بائع'], ['Kunde', 'زبون'], ['Einkaufswagen', 'عربة'], ['Kasse', 'صندوق الدفع'],
  ['Rabatt', 'خصم'], ['Quittung', 'إيصال'], ['Erstattung', 'استرداد'], ['Ausverkauf', 'تخفيضات']
], [
  ['أحتاج عربة تسوق.', 'Ich brauche einen Einkaufswagen.'],
  ['هل هناك خصم؟', 'Gibt es einen Rabatt?'],
  ['أريد إيصالاً.', 'Ich möchte eine Quittung.'],
  ['الدفع عند الصندوق.', 'Die Zahlung erfolgt an der Kasse.']
], [
  ['A person who buys things:', ['Kunde', 'Verkäufer', 'Kellner'], 'Kunde', 'الزبون.'],
  ['„Rabatt“ bedeutet:', ['خصم', 'سعر', 'إيصال'], 'خصم', 'الخصم.'],
  ['„Erstattung“ bedeutet:', ['استرداد', 'دفع', 'خصم'], 'استرداد', 'الاسترداد.'],
  ['Place to pay:', ['Kasse', 'Einkaufswagen', 'Quittung'], 'Kasse', 'صندوق الدفع.']
]),

L(53, 'مفردات: الملابس والموضة', [
  ['Größe', 'مقاس'], ['passen', 'يناسب'], ['Stil', 'نمط'], ['Mode', 'موضة'],
  ['stehen', 'يلائم'], ['passen zu', 'يتطابق'], ['anprobieren', 'يقيس'], ['Trend', 'اتجاه']
], [
  ['ما مقاسك؟', 'Welche Größe haben Sie?'],
  ['هل يناسبني هذا؟', 'Passt mir das?'],
  ['هذا القميص يلائمك.', 'Dieses Hemd steht dir.'],
  ['هل يمكنني تجربته؟', 'Kann ich es anprobieren?']
], [
  ['Can I ___ it on?', ['anprobieren', 'tragen', 'kaufen'], 'anprobieren', 'Anprobieren = يقيس.'],
  ['This dress ___ you well.', ['steht', 'passt', 'gefällt'], 'steht', 'Stehen = يليق.'],
  ['„Mode“ bedeutet:', ['موضة', 'مقاس', 'نوع'], 'موضة', 'الموضة.'],
  ['„Trend“ bedeutet:', ['اتجاه', 'مقاس', 'سعر'], 'اتجاه', 'الاتجاه.']
]),

L(54, 'مفردات: المال والبنوك', [
  ['Konto', 'حساب'], ['Bargeld', 'نقد'], ['Kredit', 'قرض'], ['Kreditkarte', 'بطاقة ائتمان'],
  ['abheben', 'يسحب'], ['einzahlen', 'يودع'], ['Zinsen', 'فائدة'], ['Kontostand', 'رصيد']
], [
  ['أريد فتح حساب.', 'Ich möchte ein Konto eröffnen.'],
  ['أريد سحب مئة دولار.', 'Ich möchte hundert Dollar abheben.'],
  ['ما رصيدي؟', 'Wie ist mein Kontostand?'],
  ['الدفع بالبطاقة ممكن.', 'Die Zahlung mit Karte ist möglich.']
], [
  ['I want to ___ money.', ['abheben', 'einzahlen', 'Kontostand'], 'abheben', 'سحب.'],
  ['To put money in bank:', ['einzahlen', 'abheben', 'leihen'], 'einzahlen', 'إيداع.'],
  ['„Kredit“ bedeutet:', ['قرض', 'حساب', 'رصيد'], 'قرض', 'القرض.'],
  ['„Kontostand“ bedeutet:', ['رصيد', 'قرض', 'فائدة'], 'رصيد', 'الرصيد.']
]),

L(55, 'مفردات: المدينة والحي', [
  ['Viertel', 'حي'], ['Innenstadt', 'وسط المدينة'], ['Vorort', 'ضاحية'], ['Bürgersteig', 'رصيف'],
  ['Verkehr', 'مرور'], ['Kreuzung', 'تقاطع'], ['Bushaltestelle', 'موقف باص'], ['Wolkenkratzer', 'ناطحة سحاب']
], [
  ['أعيش في حي هادئ.', 'Ich wohne in einem ruhigen Viertel.'],
  ['وسط المدينة مزدحم.', 'Die Innenstadt ist überfüllt.'],
  ['المرور سيئ اليوم.', 'Der Verkehr ist heute schlecht.'],
  ['الموقف قريب.', 'Die Bushaltestelle ist nah.']
], [
  ['A quiet part of the city:', ['Viertel', 'Verkehr', 'Kreuzung'], 'Viertel', 'الحي.'],
  ['„Verkehr“ bedeutet:', ['مرور', 'سيارة', 'شارع'], 'مرور', 'المرور.'],
  ['„Innenstadt“ bedeutet:', ['وسط المدينة', 'الضاحية', 'الحي'], 'وسط المدينة', 'وسط المدينة.'],
  ['„Vorort“ bedeutet:', ['ضاحية', 'وسط', 'طريق'], 'ضاحية', 'الضاحية.']
]),

L(56, 'مفردات: المنزل والأثاث', [
  ['Möbel', 'أثاث'], ['Sofa', 'أريكة'], ['Schrank', 'خزانة ملابس'], ['Regal', 'رف'],
  ['Teppich', 'سجادة'], ['Vorhänge', 'ستائر'], ['Decke', 'سقف'], ['Boden', 'أرضية']
], [
  ['أثاث المنزل جديد.', 'Die Möbel sind neu.'],
  ['الأريكة في غرفة المعيشة.', 'Das Sofa ist im Wohnzimmer.'],
  ['الستائر جميلة.', 'Die Vorhänge sind schön.'],
  ['الكتاب على الرف.', 'Das Buch ist im Regal.']
], [
  ['We sit on a ___.', ['Sofa', 'Regal', 'Decke'], 'Sofa', 'الأريكة.'],
  ['We put clothes in a ___.', ['Schrank', 'Teppich', 'Regal'], 'Schrank', 'خزانة الملابس.'],
  ['„Decke“ bedeutet:', ['سقف', 'أرضية', 'جدار'], 'سقف', 'السقف.'],
  ['„Teppich“ bedeutet:', ['سجادة', 'ستارة', 'رف'], 'سجادة', 'السجادة.']
]),

L(57, 'مفردات: التكنولوجيا والإنترنت', [
  ['Webseite', 'موقع'], ['App', 'تطبيق'], ['herunterladen', 'يحمّل'], ['hochladen', 'يرفع'],
  ['Passwort', 'كلمة مرور'], ['Benutzername', 'اسم مستخدم'], ['Wi-Fi', 'واي فاي'], ['aufladen', 'يشحن']
], [
  ['ما اسم المستخدم؟', 'Wie ist der Benutzername?'],
  ['نسيت كلمة المرور.', 'Ich habe das Passwort vergessen.'],
  ['أريد تحميل التطبيق.', 'Ich möchte die App herunterladen.'],
  ['الواي فاي بطيء.', 'Das Wi-Fi ist langsam.']
], [
  ['I need to ___ the file.', ['herunterladen', 'aufladen', 'hochladen'], 'herunterladen', 'يحمّل.'],
  ['You need a ___ to login.', ['Passwort', 'Webseite', 'App'], 'Passwort', 'كلمة المرور.'],
  ['„App“ bedeutet:', ['تطبيق', 'موقع', 'شاشة'], 'تطبيق', 'تطبيق.'],
  ['„aufladen“ bedeutet:', ['يشحن', 'يحمل', 'يرفع'], 'يشحن', 'يشحن.']
]),

L(58, 'مفردات: وسائل التواصل الاجتماعي', [
  ['Beitrag', 'منشور'], ['Gefällt mir', 'إعجاب'], ['Kommentar', 'تعليق'], ['teilen', 'مشاركة'],
  ['Follower', 'متابع'], ['Feed', 'تغذية'], ['Profil', 'ملف شخصي'], ['Benachrichtigung', 'إشعار']
], [
  ['أنشر صورة كل يوم.', 'Ich poste jeden Tag ein Foto.'],
  ['إعجابات كثيرة على الصورة.', 'Viele „Gefällt mir“ auf dem Foto.'],
  ['أضفت تعليقاً.', 'Ich habe einen Kommentar hinzugefügt.'],
  ['لدي إشعارات جديدة.', 'Ich habe neue Benachrichtigungen.']
], [
  ['I ___ a photo yesterday.', ['habe gepostet', 'poste', 'werde posten'], 'habe gepostet', 'الماضي = Perfekt.'],
  ['She has 10,000 ___.', ['Follower', 'Kommentare', 'Beiträge'], 'Follower', 'متابعين.'],
  ['„Profil“ bedeutet:', ['ملف شخصي', 'منشور', 'إعجاب'], 'ملف شخصي', 'الملف الشخصي.'],
  ['„Benachrichtigung“ bedeutet:', ['إشعار', 'تعليق', 'مشاركة'], 'إشعار', 'الإشعار.']
]),

L(59, 'مفردات: الاتصالات', [
  ['Anruf', 'مكالمة'], ['Nachricht', 'رسالة'], ['SMS', 'رسالة نصية'], ['E-Mail', 'بريد إلكتروني'],
  ['Chat', 'دردشة'], ['Antwort', 'رد'], ['Kontakt', 'جهة اتصال'], ['Netzwerk', 'شبكة']
], [
  ['سأرسل لك رسالة.', 'Ich werde dir eine Nachricht schicken.'],
  ['أرسلت بريداً إلكترونياً.', 'Ich habe eine E-Mail geschickt.'],
  ['جاري الشبكة ضعيف.', 'Das Netzwerk ist schwach.'],
  ['يرجى الرد قريباً.', 'Bitte antworte bald.']
], [
  ['I will send you an ___.', ['E-Mail', 'Netzwerk', 'Kontakt'], 'E-Mail', 'بريد إلكتروني.'],
  ['A short digital message:', ['SMS', 'Anruf', 'Netzwerk'], 'SMS', 'رسالة نصية.'],
  ['„Antwort“ bedeutet:', ['رد', 'سؤال', 'اتصال'], 'رد', 'الرد.'],
  ['„Netzwerk“ bedeutet:', ['شبكة', 'هاتف', 'رسالة'], 'شبكة', 'الشبكة.']
]),

L(60, 'مفردات: الطقس والفصول', [
  ['Vorhersage', 'توقعات'], ['Temperatur', 'درجة الحرارة'], ['Luftfeuchtigkeit', 'رطوبة'], ['Brise', 'نسيم'],
  ['Sturm', 'عاصفة'], ['Blitz', 'برق'], ['Donner', 'رعد'], ['Regenbogen', 'قوس قزح']
], [
  ['الجو حار ورطب.', 'Es ist heiß und feucht.'],
  ['هناك عاصفة قادمة.', 'Ein Sturm kommt.'],
  ['درجة الحرارة 30 اليوم.', 'Die Temperatur ist heute 30 Grad.'],
  ['رأيت قوس قزح.', 'Ich habe einen Regenbogen gesehen.']
], [
  ['The ___ is 25 degrees.', ['Temperatur', 'Luftfeuchtigkeit', 'Brise'], 'Temperatur', 'درجة الحرارة.'],
  ['Bright flash in the sky:', ['Blitz', 'Donner', 'Regenbogen'], 'Blitz', 'البرق.'],
  ['Loud sound in a storm:', ['Donner', 'Brise', 'Luftfeuchtigkeit'], 'Donner', 'الرعد.'],
  ['„Vorhersage“ bedeutet:', ['توقعات', 'مطر', 'رياح'], 'توقعات', 'التوقعات.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_A2.push(

L(61, 'مفردات: البيئة', [
  ['Verschmutzung', 'تلوث'], ['Umwelt', 'بيئة'], ['recyceln', 'يعيد التدوير'], ['Abfall', 'نفايات'],
  ['Klimawandel', 'تغير المناخ'], ['Energie', 'طاقة'], ['erneuerbar', 'متجدد'], ['schützen', 'يحمي']
], [
  ['نحتاج لحماية البيئة.', 'Wir müssen die Umwelt schützen.'],
  ['التلوث مشكلة كبيرة.', 'Verschmutzung ist ein großes Problem.'],
  ['يجب إعادة تدوير النفايات.', 'Wir sollten Abfall recyceln.'],
  ['الطاقة المتجددة مهمة.', 'Erneuerbare Energie ist wichtig.']
], [
  ['We must ___ the environment.', ['schützen', 'verschmutzen', 'werfen'], 'schützen', 'يحمي.'],
  ['___ is bad for nature.', ['Verschmutzung', 'Energie', 'Recycling'], 'Verschmutzung', 'التلوث.'],
  ['„erneuerbar“ bedeutet:', ['متجدد', 'محدود', 'نفايات'], 'متجدد', 'متجدد.'],
  ['„recyceln“ bedeutet:', ['يعيد التدوير', 'يرمي', 'يحرق'], 'يعيد التدوير', 'إعادة التدوير.']
]),

L(62, 'مفردات: الحيوانات والطبيعة', [
  ['Wildtier', 'حيوان بري'], ['Wald', 'غابة'], ['Wüste', 'صحراء'], ['Ozean', 'محيط'],
  ['Berg', 'جبل'], ['Fluss', 'نهر'], ['See', 'بحيرة'], ['Insel', 'جزيرة']
], [
  ['الأسد حيوان بري.', 'Der Löwe ist ein Wildtier.'],
  ['الغابة مليئة بالأشجار.', 'Der Wald ist voller Bäume.'],
  ['المحيط مكان جميل.', 'Der Ozean ist ein schöner Ort.'],
  ['هناك جزيرة صغيرة.', 'Es gibt eine kleine Insel.']
], [
  ['A large area of trees:', ['Wald', 'Wüste', 'Ozean'], 'Wald', 'الغابة.'],
  ['A dry area of sand:', ['Wüste', 'Wald', 'See'], 'Wüste', 'الصحراء.'],
  ['„Berg“ bedeutet:', ['جبل', 'نهر', 'بحر'], 'جبل', 'الجبل.'],
  ['„Insel“ bedeutet:', ['جزيرة', 'بحيرة', 'نهر'], 'جزيرة', 'الجزيرة.']
]),

L(63, 'مفردات: الرياضة', [
  ['Fußball', 'كرة القدم'], ['Basketball', 'كرة السلة'], ['Tennis', 'تنس'], ['Schwimmen', 'سباحة'],
  ['Team', 'فريق'], ['Schiedsrichter', 'حكم'], ['Trainer', 'مدرب'], ['Meisterschaft', 'بطولة']
], [
  ['أحب مشاهدة كرة القدم.', 'Ich liebe es, Fußball zu schauen.'],
  ['الفريق فاز بالمباراة.', 'Das Team hat das Spiel gewonnen.'],
  ['الحكم أعطى بطاقة حمراء.', 'Der Schiedsrichter gab eine rote Karte.'],
  ['البطولة تبدأ غداً.', 'Die Meisterschaft beginnt morgen.']
], [
  ['A group of players:', ['Team', 'Spiel', 'Schiedsrichter'], 'Team', 'الفريق.'],
  ['The person in charge of a match:', ['Schiedsrichter', 'Trainer', 'Spieler'], 'Schiedsrichter', 'الحكم.'],
  ['„Trainer“ bedeutet:', ['مدرب', 'لاعب', 'حكم'], 'مدرب', 'المدرب.'],
  ['„Meisterschaft“ bedeutet:', ['بطولة', 'مباراة', 'فريق'], 'بطولة', 'البطولة.']
]),

L(64, 'مفردات: الهوايات ووقت الفراغ', [
  ['Hobby', 'هواية'], ['sammeln', 'يجمع'], ['Fotografie', 'تصوير'], ['Gartenarbeit', 'بستنة'],
  ['Malen', 'رسم'], ['Stricken', 'حياكة'], ['Schach', 'شطرنج'], ['Angeln', 'صيد']
], [
  ['هوايتي التصوير.', 'Mein Hobby ist Fotografie.'],
  ['أحب جمع الطوابع.', 'Ich sammle gern Briefmarken.'],
  ['يلعب الشطرنج كل مساء.', 'Er spielt jeden Abend Schach.'],
  ['البستنة مريحة.', 'Gartenarbeit ist entspannend.']
], [
  ['My ___ is painting.', ['Hobby', 'Arbeit', 'Zeit'], 'Hobby', 'الهواية.'],
  ['She enjoys ___.', ['zu malen', 'male', 'Malen'], 'zu malen', 'Genießen + zu + Infinitiv.'],
  ['„sammeln“ bedeutet:', ['يجمع', 'يرسم', 'يلعب'], 'يجمع', 'يجمع.'],
  ['„Gartenarbeit“ bedeutet:', ['بستنة', 'رسم', 'صيد'], 'بستنة', 'البستنة.']
]),

L(65, 'مفردات: الترفيه والأفلام', [
  ['Film', 'فيلم'], ['Kino', 'سينما'], ['Schauspieler', 'ممثل'], ['Regisseur', 'مخرج'],
  ['Handlung', 'حبكة'], ['Figur', 'شخصية'], ['Fortsetzung', 'جزء ثانٍ'], ['Trailer', 'إعلان']
], [
  ['شاهدت فيلماً رائعاً أمس.', 'Ich habe gestern einen tollen Film gesehen.'],
  ['المخرج مشهور.', 'Der Regisseur ist berühmt.'],
  ['الحبكة مثيرة.', 'Die Handlung ist spannend.'],
  ['شخصيتي المفضلة هي البطل.', 'Meine Lieblingsfigur ist der Held.']
], [
  ['The person who makes a film:', ['Regisseur', 'Schauspieler', 'Figur'], 'Regisseur', 'المخرج.'],
  ['The story of a film:', ['Handlung', 'Trailer', 'Fortsetzung'], 'Handlung', 'الحبكة.'],
  ['„Trailer“ bedeutet:', ['إعلان', 'فيلم', 'مخرج'], 'إعلان', 'الإعلان.'],
  ['„Fortsetzung“ bedeutet:', ['جزء ثانٍ', 'إعلان', 'فيلم أول'], 'جزء ثانٍ', 'الجزء الثاني.']
]),

L(66, 'مفردات: الموسيقى', [
  ['Lied', 'أغنية'], ['Sänger', 'مغنٍ'], ['Band', 'فرقة'], ['Konzert', 'حفل'],
  ['Liedtext', 'كلمات الأغنية'], ['Instrument', 'آلة موسيقية'], ['Album', 'ألبوم'], ['Melodie', 'لحن']
], [
  ['هذه أغنيتي المفضلة.', 'Das ist mein Lieblingslied.'],
  ['المغني مشهور.', 'Der Sänger ist berühmt.'],
  ['لدينا حفل الليلة.', 'Wir haben heute Abend ein Konzert.'],
  ['أعزف على الجيتار.', 'Ich spiele Gitarre.']
], [
  ['I love this ___.', ['Lied', 'Band', 'Album'], 'Lied', 'الأغنية.'],
  ['A group of musicians:', ['Band', 'Album', 'Sänger'], 'Band', 'الفرقة.'],
  ['„Liedtext“ bedeutet:', ['كلمات الأغنية', 'لحن', 'آلة'], 'كلمات الأغنية', 'كلمات الأغنية.'],
  ['„Instrument“ bedeutet:', ['آلة موسيقية', 'أغنية', 'ألبوم'], 'آلة موسيقية', 'الآلة.']
]),

L(67, 'مفردات: القراءة والكتب', [
  ['Roman', 'رواية'], ['Autor', 'مؤلف'], ['Kapitel', 'فصل'], ['Seite', 'صفحة'],
  ['Handlung', 'حبكة'], ['Genre', 'نوع أدبي'], ['Gedicht', 'قصيدة'], ['Verlag', 'ناشر']
], [
  ['أقرأ رواية جديدة.', 'Ich lese einen neuen Roman.'],
  ['المؤلف مشهور.', 'Der Autor ist berühmt.'],
  ['هذا الفصل ممتع.', 'Dieses Kapitel ist interessant.'],
  ['أحب الشعر.', 'Ich mag Lyrik.']
], [
  ['A long story book:', ['Roman', 'Gedicht', 'Seite'], 'Roman', 'رواية.'],
  ['The writer of a book:', ['Autor', 'Verlag', 'Leser'], 'Autor', 'المؤلف.'],
  ['„Genre“ bedeutet:', ['نوع أدبي', 'صفحة', 'فصل'], 'نوع أدبي', 'النوع الأدبي.'],
  ['„Kapitel“ bedeutet:', ['فصل', 'صفحة', 'غلاف'], 'فصل', 'الفصل.']
]),

L(68, 'مفردات: العلاقات', [
  ['Beziehung', 'علاقة'], ['Freundschaft', 'صداقة'], ['Ehe', 'زواج'], ['Vertrauen', 'ثقة'],
  ['Respekt', 'احترام'], ['Liebe', 'حب'], ['Partner', 'شريك'], ['Paar', 'زوجان']
], [
  ['علاقتنا قوية.', 'Unsere Beziehung ist stark.'],
  ['الصداقة كنز.', 'Freundschaft ist ein Schatz.'],
  ['الثقة أساس أي علاقة.', 'Vertrauen ist die Basis jeder Beziehung.'],
  ['هم زوجان سعيدان.', 'Sie sind ein glückliches Paar.']
], [
  ['We have a good ___.', ['Beziehung', 'Ehe', 'Paar'], 'Beziehung', 'العلاقة.'],
  ['You must ___ each other.', ['respektieren', 'vergessen', 'ignorieren'], 'respektieren', 'يحترم.'],
  ['„Vertrauen“ bedeutet:', ['ثقة', 'حب', 'زواج'], 'ثقة', 'الثقة.'],
  ['„Paar“ bedeutet:', ['زوجان', 'فرد', 'عائلة'], 'زوجان', 'الزوجان.']
]),

L(69, 'مفردات: العائلة والأصدقاء', [
  ['Verwandter', 'قريب'], ['enger Freund', 'صديق مقرب'], ['bester Freund', 'أفضل صديق'], ['Nachbar', 'جار'],
  ['Pate', 'عرّاب'], ['Schwiegereltern', 'أهل الزوج'], ['Geschwister', 'الأشقاء'], ['Zwilling', 'توأم']
], [
  ['أخي هو أفضل صديق لي.', 'Mein Bruder ist mein bester Freund.'],
  ['جارنا لطيف.', 'Unser Nachbar ist freundlich.'],
  ['أشقائي ثلاثة.', 'Ich habe drei Geschwister.'],
  ['هم توأم.', 'Sie sind Zwillinge.']
], [
  ['A person living next door:', ['Nachbar', 'Verwandter', 'Zwilling'], 'Nachbar', 'الجار.'],
  ['Brothers and sisters:', ['Geschwister', 'Verwandte', 'Zwillinge'], 'Geschwister', 'الأشقاء.'],
  ['„enger Freund“ bedeutet:', ['صديق مقرب', 'جار', 'قريب'], 'صديق مقرب', 'صديق مقرب.'],
  ['„Zwilling“ bedeutet:', ['توأم', 'ابن عم', 'جار'], 'توأم', 'التوأم.']
]),

L(70, 'مفردات: المشاعر', [
  ['aufgeregt', 'متحمس'], ['nervös', 'متوتر'], ['stolz', 'فخور'], ['eifersüchtig', 'غيور'],
  ['enttäuscht', 'محبط'], ['dankbar', 'ممتن'], ['verwirrt', 'مرتبك'], ['besorgt', 'قلق']
], [
  ['أنا متحمس للرحلة.', 'Ich bin aufgeregt wegen der Reise.'],
  ['أنا قلق على الامتحان.', 'Ich bin besorgt wegen der Prüfung.'],
  ['أنا فخور بك.', 'Ich bin stolz auf dich.'],
  ['أنا ممتن لمساعدتك.', 'Ich bin dankbar für deine Hilfe.']
], [
  ['I am ___ about the exam.', ['besorgt', 'stolz', 'aufgeregt'], 'besorgt', 'قلق.'],
  ['I feel ___ of my son.', ['stolz', 'nervös', 'eifersüchtig'], 'stolz', 'فخور.'],
  ['„dankbar“ bedeutet:', ['ممتن', 'قلق', 'غاضب'], 'ممتن', 'ممتن.'],
  ['„verwirrt“ bedeutet:', ['مرتبك', 'سعيد', 'غاضب'], 'مرتبك', 'مرتبك.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_A2.push(

L(71, 'مفردات: الشخصية', [
  ['gesellig', 'اجتماعي'], ['schüchtern', 'خجول'], ['ehrgeizig', 'طموح'], ['zuverlässig', 'موثوق'],
  ['ehrlich', 'صادق'], ['großzügig', 'كريم'], ['geduldig', 'صبور'], ['egoistisch', 'أناني']
], [
  ['هو شخص اجتماعي.', 'Er ist eine gesellige Person.'],
  ['هي طموحة جداً.', 'Sie ist sehr ehrgeizig.'],
  ['أختي كريمة.', 'Meine Schwester ist großzügig.'],
  ['صديقي موثوق.', 'Mein Freund ist zuverlässig.']
], [
  ['Someone who helps others a lot is ___.', ['großzügig', 'egoistisch', 'schüchtern'], 'großzügig', 'كريم.'],
  ['Someone you can trust is ___.', ['zuverlässig', 'schüchtern', 'faul'], 'zuverlässig', 'موثوق.'],
  ['„gesellig“ bedeutet:', ['اجتماعي', 'خجول', 'أناني'], 'اجتماعي', 'اجتماعي.'],
  ['Gegenteil von egoistisch:', ['großzügig', 'schüchtern', 'faul'], 'großzügig', 'كريم.']
]),

L(72, 'مفردات: وصف الأشخاص (المظهر)', [
  ['lockige Haare', 'شعر مجعد'], ['glatte Haare', 'شعر مستقيم'], ['kahl', 'أصلع'], ['Bart', 'لحية'],
  ['Schnurrbart', 'شارب'], ['Sommersprossen', 'نمش'], ['schlank', 'نحيف'], ['übergewichtig', 'سمين']
], [
  ['أخي لديه شعر مجعد.', 'Mein Bruder hat lockige Haare.'],
  ['الرجل أصلع.', 'Der Mann ist kahl.'],
  ['جدي لديه لحية.', 'Mein Großvater hat einen Bart.'],
  ['هي نحيفة وطويلة.', 'Sie ist schlank und groß.']
], [
  ['He has ___ hair.', ['lockige', 'lockig', 'Locke'], 'lockige', 'شعر مجعد.'],
  ['A man with no hair is ___.', ['kahl', 'behaart', 'schlank'], 'kahl', 'أصلع.'],
  ['Hair above the mouth:', ['Schnurrbart', 'Bart', 'Sommersprossen'], 'Schnurrbart', 'شارب.'],
  ['„schlank“ bedeutet:', ['نحيف', 'سمين', 'طويل'], 'نحيف', 'نحيف.']
]),

L(73, 'مفردات: وصف الأماكن', [
  ['überfüllt', 'مزدحم'], ['friedlich', 'هادئ'], ['verschmutzt', 'ملوث'], ['modern', 'حديث'],
  ['historisch', 'تاريخي'], ['bunt', 'ملوّن'], ['laut', 'صاخب'], ['lebendig', 'حيوي']
], [
  ['المدينة مزدحمة جداً.', 'Die Stadt ist sehr überfüllt.'],
  ['القرية هادئة.', 'Das Dorf ist friedlich.'],
  ['هذا حي تاريخي.', 'Das ist ein historisches Viertel.'],
  ['السوق حيوي.', 'Der Markt ist lebendig.']
], [
  ['A quiet place is ___.', ['friedlich', 'laut', 'überfüllt'], 'friedlich', 'هادئ.'],
  ['A place with many people:', ['überfüllt', 'leer', 'friedlich'], 'überfüllt', 'مزدحم.'],
  ['„historisch“ bedeutet:', ['تاريخي', 'حديث', 'ملوث'], 'تاريخي', 'تاريخي.'],
  ['„lebendig“ bedeutet:', ['حيوي', 'هادئ', 'قذر'], 'حيوي', 'حيوي.']
]),

L(74, 'مفردات: وصف الأشياء', [
  ['weich', 'ناعم'], ['hart', 'صلب'], ['schwer', 'ثقيل'], ['leicht', 'خفيف'],
  ['glatt', 'أملس'], ['rau', 'خشن'], ['scharf', 'حاد'], ['kaputt', 'مكسور']
], [
  ['السرير ناعم.', 'Das Bett ist weich.'],
  ['السكين حاد.', 'Das Messer ist scharf.'],
  ['هذه الحقيبة ثقيلة.', 'Diese Tasche ist schwer.'],
  ['الهاتف مكسور.', 'Das Telefon ist kaputt.']
], [
  ['The knife is very ___.', ['scharf', 'weich', 'glatt'], 'scharf', 'حاد.'],
  ['Gegenteil von schwer:', ['leicht', 'hart', 'scharf'], 'leicht', 'خفيف.'],
  ['„glatt“ bedeutet:', ['أملس', 'خشن', 'حاد'], 'أملس', 'أملس.'],
  ['„kaputt“ bedeutet:', ['مكسور', 'جديد', 'قوي'], 'مكسور', 'مكسور.']
]),

L(75, 'مفردات: وسائل النقل والاتجاهات', [
  ['Kreisverkehr', 'دوّار'], ['Ampel', 'إشارة مرور'], ['Autobahn', 'طريق سريع'], ['Bürgersteig', 'رصيف'],
  ['Kreuzung', 'تقاطع'], ['Brücke', 'جسر'], ['Tunnel', 'نفق'], ['Hin- und Rückfahrt', 'ذهاب وعودة']
], [
  ['انعطف عند الإشارة.', 'Biegen Sie an der Ampel ab.'],
  ['الجسر طويل.', 'Die Brücke ist lang.'],
  ['النفق مظلم.', 'Der Tunnel ist dunkel.'],
  ['أريد تذكرة ذهاب وعودة.', 'Ich möchte eine Hin- und Rückfahrkarte.']
], [
  ['Stop at the ___.', ['Ampel', 'Brücke', 'Tunnel'], 'Ampel', 'إشارة مرور.'],
  ['A road over water:', ['Brücke', 'Tunnel', 'Kreuzung'], 'Brücke', 'جسر.'],
  ['„Kreisverkehr“ bedeutet:', ['دوّار', 'نفق', 'جسر'], 'دوّار', 'الدوّار.'],
  ['„Hin- und Rückfahrt“ bedeutet:', ['ذهاب وعودة', 'ذهاب فقط', 'عودة فقط'], 'ذهاب وعودة', 'ذهاب وعودة.']
]),

L(76, 'مفردات: الأعياد والاحتفالات', [
  ['feiern', 'يحتفل'], ['Tradition', 'تقليد'], ['Feuerwerk', 'ألعاب نارية'], ['Parade', 'استعراض'],
  ['Kerze', 'شمعة'], ['Geschenk', 'هدية'], ['Zeremonie', 'حفل'], ['Gast', 'ضيف']
], [
  ['نحتفل بالعيد غداً.', 'Wir feiern morgen das Fest.'],
  ['هذا تقليد قديم.', 'Das ist eine alte Tradition.'],
  ['هناك ألعاب نارية.', 'Es gibt ein Feuerwerk.'],
  ['نحن مدعوون كضيوف.', 'Wir sind als Gäste eingeladen.']
], [
  ['We ___ the New Year.', ['feiern', 'feiert', 'feiern zu'], 'feiern', 'نحتفل.'],
  ['Bright lights in the sky:', ['Feuerwerk', 'Kerzen', 'Parade'], 'Feuerwerk', 'ألعاب نارية.'],
  ['„Tradition“ bedeutet:', ['تقليد', 'احتفال', 'هدية'], 'تقليد', 'التقليد.'],
  ['„Parade“ bedeutet:', ['استعراض', 'حفل', 'هدية'], 'استعراض', 'الاستعراض.']
]),

L(77, 'مفردات: الثقافة والتقاليد', [
  ['Kultur', 'ثقافة'], ['Brauch', 'عرف'], ['Erbe', 'تراث'], ['Sprache', 'لغة'],
  ['Glaube', 'معتقد'], ['Festival', 'مهرجان'], ['Folklore', 'فلكلور'], ['Generation', 'جيل']
], [
  ['الثقافة العربية غنية.', 'Die arabische Kultur ist reich.'],
  ['هذا عرف قديم.', 'Das ist ein alter Brauch.'],
  ['اللغة جزء من الثقافة.', 'Sprache ist Teil der Kultur.'],
  ['هذا التراث يجب حمايته.', 'Dieses Erbe muss geschützt werden.']
], [
  ['___ is part of our identity.', ['Kultur', 'Wetter', 'Verkehr'], 'Kultur', 'الثقافة.'],
  ['A tradition passed down:', ['Brauch', 'Sprache', 'Glaube'], 'Brauch', 'العرف.'],
  ['„Erbe“ bedeutet:', ['تراث', 'ثقافة', 'لغة'], 'تراث', 'التراث.'],
  ['„Generation“ bedeutet:', ['جيل', 'مهرجان', 'عرف'], 'جيل', 'الجيل.']
]),

L(78, 'مفردات: الأخبار والإعلام', [
  ['Nachrichten', 'أخبار'], ['Zeitung', 'صحيفة'], ['Journalist', 'صحفي'], ['Schlagzeile', 'عنوان رئيسي'],
  ['Artikel', 'مقال'], ['Sendung', 'بث'], ['Sender', 'قناة'], ['Bericht', 'تقرير']
], [
  ['قرأت الخبر اليوم.', 'Ich habe heute die Nachrichten gelesen.'],
  ['الصحفي يكتب مقالاً.', 'Der Journalist schreibt einen Artikel.'],
  ['ما هي القناة المفضلة لديك؟', 'Was ist dein Lieblingssender?'],
  ['التقرير مفصل.', 'Der Bericht ist ausführlich.']
], [
  ['The title of a news story:', ['Schlagzeile', 'Artikel', 'Bericht'], 'Schlagzeile', 'العنوان.'],
  ['A person who writes news:', ['Journalist', 'Fahrer', 'Lehrer'], 'Journalist', 'الصحفي.'],
  ['„Sendung“ bedeutet:', ['بث', 'قراءة', 'كتابة'], 'بث', 'البث.'],
  ['„Sender“ bedeutet:', ['قناة', 'صحيفة', 'مقال'], 'قناة', 'القناة.']
]),

L(79, 'مفردات: المجتمع والسياسة', [
  ['Regierung', 'حكومة'], ['Bürger', 'مواطن'], ['Wahl', 'انتخابات'], ['Stimme', 'تصويت'],
  ['Gesetz', 'قانون'], ['Rechte', 'حقوق'], ['Gesellschaft', 'مجتمع'], ['öffentlich', 'عام']
], [
  ['الحكومة أعلنت قراراً جديداً.', 'Die Regierung hat eine neue Entscheidung angekündigt.'],
  ['لكل مواطن حقوق.', 'Jeder Bürger hat Rechte.'],
  ['الانتخابات الشهر القادم.', 'Die Wahl ist nächsten Monat.'],
  ['القانون يطبق على الجميع.', 'Das Gesetz gilt für alle.']
], [
  ['People choose leaders by ___.', ['Wahl', 'Gesetz', 'Gesellschaft'], 'Wahl', 'الانتخابات.'],
  ['A member of a country:', ['Bürger', 'Tourist', 'Gast'], 'Bürger', 'المواطن.'],
  ['„Regierung“ bedeutet:', ['حكومة', 'قانون', 'مجتمع'], 'حكومة', 'الحكومة.'],
  ['„Rechte“ bedeutet:', ['حقوق', 'قوانين', 'مواطنون'], 'حقوق', 'الحقوق.']
]),

L(80, 'مفردات: الطوارئ', [
  ['Notfall', 'طارئ'], ['Krankenwagen', 'إسعاف'], ['Feuerwehr', 'إطفاء'], ['Unfall', 'حادث'],
  ['verletzt', 'مصاب'], ['Rettung', 'إنقاذ'], ['Warnung', 'تحذير'], ['Gefahr', 'خطر']
], [
  ['اتصل بالإسعاف!', 'Rufen Sie einen Krankenwagen!'],
  ['كان هناك حادث أمس.', 'Gestern gab es einen Unfall.'],
  ['رجل مصاب يحتاج مساعدة.', 'Ein verletzter Mann braucht Hilfe.'],
  ['هذا تحذير خطير.', 'Das ist eine ernste Warnung.']
], [
  ['Call an ___ quickly!', ['Krankenwagen', 'Konto', 'Apfel'], 'Krankenwagen', 'الإسعاف.'],
  ['A person hurt in an accident:', ['verletzt', 'Rettung', 'Gefahr'], 'verletzt', 'مصاب.'],
  ['„Rettung“ bedeutet:', ['إنقاذ', 'خطر', 'تحذير'], 'إنقاذ', 'الإنقاذ.'],
  ['„Warnung“ bedeutet:', ['تحذير', 'إسعاف', 'حادث'], 'تحذير', 'التحذير.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_A2.push(

L(81, 'مفردات: الشرطة والأمن', [
  ['Polizei', 'شرطة'], ['Dieb', 'لص'], ['stehlen', 'يسرق'], ['Diebstahl', 'سرقة'],
  ['Zeuge', 'شاهد'], ['Verdächtiger', 'مشتبه به'], ['verhaften', 'يعتقل'], ['ermitteln', 'يحقق']
], [
  ['اتصل بالشرطة.', 'Rufen Sie die Polizei.'],
  ['اللص سرق حقيبتي.', 'Der Dieb hat meine Tasche gestohlen.'],
  ['الشرطة تحقق في السرقة.', 'Die Polizei ermittelt wegen des Diebstahls.'],
  ['شاهد رأى الحادثة.', 'Ein Zeuge sah den Vorfall.']
], [
  ['He ___ my phone.', ['hat gestohlen', 'stiehlt', 'wird stehlen'], 'hat gestohlen', 'الماضي = Perfekt.'],
  ['The police will ___ him.', ['verhaften', 'stehlen', 'aussagen'], 'verhaften', 'يعتقل.'],
  ['A person who saw the crime:', ['Zeuge', 'Dieb', 'Polizist'], 'Zeuge', 'الشاهد.'],
  ['„ermitteln“ bedeutet:', ['يحقق', 'يعتقل', 'يسرق'], 'يحقق', 'يحقق.']
]),

L(82, 'تعبيرات زمنية', [
  ['morgens', 'في الصباح'], ['nachts', 'في الليل'], ['letzte Woche', 'الأسبوع الماضي'], ['nächstes Jahr', 'العام القادم'],
  ['im Moment', 'في هذه اللحظة'], ['in ein paar Tagen', 'بعد أيام قليلة'], ['bis dahin', 'بحلول ذلك الحين'], ['von jetzt an', 'من الآن']
], [
  ['أذهب للعمل في الصباح.', 'Ich gehe morgens zur Arbeit.'],
  ['أقرأ في الليل.', 'Ich lese nachts.'],
  ['زارني الأسبوع الماضي.', 'Er hat mich letzte Woche besucht.'],
  ['سأبدأ من الآن.', 'Ich beginne von jetzt an.']
], [
  ['I read ___.', ['nachts', 'in der Nacht', 'auf der Nacht'], 'nachts', 'Nachts.'],
  ['We will meet ___ a few days.', ['in', 'an', 'auf'], 'in', 'In + فترة.'],
  ['„von jetzt an“ bedeutet:', ['من الآن', 'قبل الآن', 'بعد غد'], 'من الآن', 'من الآن.'],
  ['„im Moment“ bedeutet:', ['في هذه اللحظة', 'مؤخراً', 'قريباً'], 'في هذه اللحظة', 'في هذه اللحظة.']
]),

L(83, 'الأرقام والقياسات', [
  ['Größe', 'طول'], ['Gewicht', 'وزن'], ['Breite', 'عرض'], ['Tiefe', 'عمق'],
  ['Kilometer', 'كيلومتر'], ['Kilogramm', 'كيلوجرام'], ['Liter', 'لتر'], ['Prozent', 'نسبة مئوية']
], [
  ['ما طولك؟', 'Wie groß bist du?'],
  ['وزني 70 كيلوجراماً.', 'Mein Gewicht ist 70 Kilogramm.'],
  ['المسافة عشرة كيلومترات.', 'Die Entfernung ist zehn Kilometer.'],
  ['عشرون بالمئة خصم.', 'Zwanzig Prozent Rabatt.']
], [
  ['What is your ___?', ['Größe', 'Breite', 'Tiefe'], 'Größe', 'الطول.'],
  ['We measure weight in ___.', ['Kilogramm', 'Liter', 'Meter'], 'Kilogramm', 'الكيلوجرام.'],
  ['„Liter“ wird verwendet für:', ['Flüssigkeiten', 'Länge', 'Gewicht'], 'Flüssigkeiten', 'السوائل.'],
  ['„Prozent“ bedeutet:', ['نسبة مئوية', 'طول', 'وزن'], 'نسبة مئوية', 'النسبة المئوية.']
]),

L(84, 'تكوين الكلمات: أسماء من أفعال', [
  ['entscheiden → Entscheidung', 'يقرر → قرار'], ['zustimmen → Zustimmung', 'يوافق → موافقة'], ['verbessern → Verbesserung', 'يحسن → تحسين'], ['entwickeln → Entwicklung', 'يطور → تطوير'],
  ['produzieren → Produktion', 'ينتج → إنتاج'], ['erfinden → Erfindung', 'يخترع → اختراع'], ['erreichen → Erfolg', 'ينجح → إنجاز'], ['genießen → Genuss', 'يستمتع → استمتاع']
], [
  ['اتخذ قراراً مهماً.', 'Er traf eine wichtige Entscheidung.'],
  ['تطورت المدينة بسرعة.', 'Die Entwicklung der Stadt war schnell.'],
  ['هذا اختراع عظيم.', 'Das ist eine großartige Erfindung.'],
  ['أنجز هدفه.', 'Er hat sein Ziel erreicht.']
], [
  ['He made a ___ to leave.', ['Entscheidung', 'entscheiden', 'entscheidend'], 'Entscheidung', 'اسم من entscheiden.'],
  ['The ___ of the product was successful.', ['Entwicklung', 'entwickeln', 'entwickelnd'], 'Entwicklung', 'اسم من entwickeln.'],
  ['„Erfindung“ kommt von:', ['erfinden', 'Erfinder', 'erfindend'], 'erfinden', 'من فعل erfinden.'],
  ['„Genuss“ kommt von:', ['genießen', 'Genießer', 'genießend'], 'genießen', 'من genießen.']
]),

L(85, 'تكوين الكلمات: صفات من أسماء', [
  ['Schönheit → schön', 'جمال → جميل'], ['Gefahr → gefährlich', 'خطر → خطير'], ['Hilfe → hilfreich', 'مساعدة → مفيد'], ['Sorgfalt → sorgfältig', 'عناية → حذر'],
  ['Gesundheit → gesund', 'صحة → صحي'], ['Kraft → kräftig', 'قوة → قوي'], ['Erfolg → erfolgreich', 'نجاح → ناجح'], ['Komfort → komfortabel', 'راحة → مريح']
], [
  ['الطقس جميل.', 'Das Wetter ist schön.'],
  ['الطريق خطير.', 'Die Straße ist gefährlich.'],
  ['هذا الكتاب مفيد.', 'Dieses Buch ist hilfreich.'],
  ['هو شخص ناجح.', 'Er ist eine erfolgreiche Person.']
], [
  ['The city is ___.', ['schön', 'Schönheit', 'verschönern'], 'schön', 'صفة.'],
  ['Food is important for ___ living.', ['gesundes Leben', 'Gesundheit', 'gesundheitlich'], 'gesundes Leben', 'صفة.'],
  ['„hilfreich“ kommt von:', ['Hilfe', 'helfen', 'hilflos'], 'Hilfe', 'من Hilfe.'],
  ['„komfortabel“ bedeutet:', ['مريح', 'قوي', 'جميل'], 'مريح', 'مريح.']
]),

L(86, 'البادئات الشائعة (Präfixe)', [
  ['un- (unfreundlich)', 'غير'], ['in- (inkorrekt)', 'غير'], ['weg- (weggehen)', 'بعيداً'], ['zurück- (zurückkommen)', 'عودة'],
  ['vor- (vorbereiten)', 'قبل'], ['über- (überladen)', 'مفرط'], ['unter- (unterstreichen)', 'تحت'], ['fehl- (fehlverhalten)', 'سوء']
], [
  ['هذا غير لطيف.', 'Das ist unfreundlich.'],
  ['هذا غير صحيح.', 'Das ist inkorrekt.'],
  ['أعود إلى المكتب بعد الاستراحة.', 'Ich kehre nach der Pause ins Büro zurück.'],
  ['أعد الدرس.', 'Bereite die Lektion vor.']
], [
  ['The opposite of "freundlich":', ['unfreundlich', 'freundlich', 'freundlicherweise'], 'unfreundlich', 'Un- نفي.'],
  ['Opposite of "korrekt":', ['inkorrekt', 'korrekt', 'korrekterweise'], 'inkorrekt', 'In-.'],
  ['„zurück-“ bedeutet:', ['عودة', 'قبل', 'سوء'], 'عودة', 'عودة.'],
  ['„inkorrekt“ bedeutet:', ['غير صحيح', 'صحيح', 'صعب'], 'غير صحيح', 'غير صحيح.']
]),

L(87, 'اللواحق الشائعة (Suffixe)', [
  ['-er (Lehrer)', 'فاعل'], ['-ist (Künstler)', 'شخص'], ['-heit/-keit (Freiheit)', 'اسم'], ['-ung (Bewegung)', 'اسم'],
  ['-lich (freundlich)', 'صفة'], ['-los (sorglos)', 'بدون'], ['-weise (glücklicherweise)', 'ظرف'], ['-bar (machbar)', 'قابل لـ']
], [
  ['المعلم يشرح.', 'Der Lehrer erklärt.'],
  ['الحرية مهمة.', 'Freiheit ist wichtig.'],
  ['هذا مفيد.', 'Das ist machbar.'],
  ['هذا غير مفيد.', 'Das ist nutzlos.']
], [
  ['A person who teaches:', ['Lehrer', 'lehren', 'lehrend'], 'Lehrer', '-er.'],
  ['„Freiheit“ ist ein:', ['Nomen', 'Verb', 'Adverb'], 'Nomen', '-heit اسم.'],
  ['„freundlich“ bedeutet:', ['لطيف', 'غير لطيف', 'سريع'], 'لطيف', '-lich صفة.'],
  ['„sorglos“ bedeutet:', ['مهمل', 'حذر', 'سريع'], 'مهمل', '-los بدون.']
]),

L(88, 'التلازم اللفظي: machen / tun', [
  ['eine Entscheidung treffen', 'يتخذ قراراً'], ['einen Fehler machen', 'يرتكب خطأ'], ['Geld verdienen', 'يكسب مالاً'], ['Fortschritte machen', 'يحرز تقدماً'],
  ['Hausaufgaben machen', 'يعمل واجباً'], ['Geschäfte machen', 'يمارس تجارة'], ['einen Gefallen tun', 'يقدم خدمة'], ['Sport machen', 'يمارس رياضة']
], [
  ['اتخذت قراراً صعباً.', 'Ich habe eine schwierige Entscheidung getroffen.'],
  ['لا ترتكب خطأ.', 'Mach keinen Fehler.'],
  ['أعمل واجبي كل مساء.', 'Ich mache meine Hausaufgaben jeden Abend.'],
  ['هل يمكنك أن تقدم لي خدمة؟', 'Kannst du mir einen Gefallen tun?']
], [
  ['I ___ a decision.', ['habe getroffen', 'habe gemacht', 'habe getan'], 'habe getroffen', 'Eine Entscheidung treffen.'],
  ['She ___ her homework.', ['macht', 'trifft', 'tut'], 'macht', 'Hausaufgaben machen.'],
  ['„einen Fehler machen“ bedeutet:', ['يرتكب خطأ', 'يصحح خطأ', 'ينسى'], 'يرتكب خطأ', 'يرتكب خطأ.'],
  ['„einen Gefallen tun“ bedeutet:', ['يقدم خدمة', 'يأخذ خدمة', 'يرفض'], 'يقدم خدمة', 'يقدم خدمة.']
]),

L(89, 'التلازم اللفظي: haben / nehmen', [
  ['Hunger haben', 'جائع'], ['Durst haben', 'عطشان'], ['Recht haben', 'على حق'], ['Zeit haben', 'لديه وقت'],
  ['ein Foto machen', 'يلتقط صورة'], ['eine Pause machen', 'يأخذ استراحة'], ['den Bus nehmen', 'يستقل باصاً'], ['sich kümmern um', 'يعتني بـ']
], [
  ['أنا جائع.', 'Ich habe Hunger.'],
  ['أنت على حق.', 'Du hast Recht.'],
  ['التقط صورة.', 'Mach ein Foto.'],
  ['خذ استراحة قصيرة.', 'Mach eine kurze Pause.']
], [
  ['I am ___.', ['hungrig', 'Hunger', 'Durst'], 'hungrig', 'تعبير: Hunger haben.'],
  ['You are ___.', ['Recht', 'korrekt', 'richtig'], 'Recht', 'Recht haben.'],
  ['„Durst haben“ bedeutet:', ['عطشان', 'نائم', 'حالم'], 'عطشان', 'عطشان.'],
  ['What does «sich kümmern um» express about taking responsibility for someone or something?', ['يعتني بـ', 'يترك', 'يأخذ'], 'يعتني بـ', 'يعتني بـ.']
]),

L(90, 'التعابير الاصطلاحية (Redewendungen)', [
  ['ein Kinderspiel', 'أمر سهل'], ['das Eis brechen', 'يكسر الجليد'], ['ab und zu', 'من حين لآخر'], ['ein Vermögen kosten', 'غالٍ جداً'],
  ['auf Wolke sieben sein', 'في قمة السعادة'], ['die Katze im Sack kaufen', 'يشتري على غير علم'], ['die Nase voll haben', 'يسأم'], ['ins Wasser fallen', 'يفشل']
], [
  ['هذا الامتحان سهل جداً.', 'Diese Prüfung ist ein Kinderspiel.'],
  ['أحياناً أزوره.', 'Ab und zu besuche ich ihn.'],
  ['هذا غالٍ جداً.', 'Das kostet ein Vermögen.'],
  ['هو في قمة السعادة.', 'Er ist auf Wolke sieben.']
], [
  ['„ein Kinderspiel“ bedeutet:', ['أمر سهل', 'لعبة أطفال', 'صعب'], 'أمر سهل', 'سهل جداً.'],
  ['„ein Vermögen kosten“ bedeutet:', ['غالٍ جداً', 'رخيص', 'مجاني'], 'غالٍ جداً', 'غالٍ جداً.'],
  ['„ab und zu“ bedeutet:', ['من حين لآخر', 'دائماً', 'كل يوم'], 'من حين لآخر', 'من حين لآخر.'],
  ['„die Nase voll haben“ bedeutet:', ['يسأم', 'سعيد', 'غاضب'], 'يسأم', 'يسأم.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_A2.push(

L(91, 'تعبيرات السفر', [
  ['Wie viel kostet?', 'كم السعر؟'], ['Wo ist?', 'أين يوجد؟'], ['Wie komme ich zu?', 'كيف أصل إلى؟'], ['Ist es weit?', 'هل هو بعيد؟'],
  ['Gute Reise', 'رحلة سعيدة'], ['Handgepäck', 'أمتعة يد'], ['Warteraum', 'قاعة انتظار'], ['einchecken', 'يسجل الأمتعة']
], [
  ['كم سعر التذكرة؟', 'Wie viel kostet die Fahrkarte?'],
  ['أين المحطة؟', 'Wo ist der Bahnhof?'],
  ['كيف أصل إلى الفندق؟', 'Wie komme ich zum Hotel?'],
  ['رحلة سعيدة!', 'Gute Reise!']
], [
  ['___ kostet die Fahrkarte?', ['Wie viel', 'Wie', 'Wo'], 'Wie viel', 'كم السعر.'],
  ['___ komme ich zum Hotel?', ['Wie', 'Wie viel', 'Wo'], 'Wie', 'كيف أصل.'],
  ['„Handgepäck“ bedeutet:', ['أمتعة يد', 'حقيبة كبيرة', 'حقيبة ظهر'], 'أمتعة يد', 'أمتعة يد.'],
  ['„einchecken“ bedeutet:', ['يسجل الأمتعة', 'يحمل', 'يطير'], 'يسجل الأمتعة', 'تسجيل الأمتعة.']
]),

L(92, 'تعبيرات الحياة اليومية', [
  ['einkaufen gehen', 'يذهب للتسوق'], ['einkaufen', 'يشتري حاجات'], ['staubsaugen', 'يكنس'], ['den Tisch decken', 'يجهز الطاولة'],
  ['das Bett machen', 'يرتب السرير'], ['das Geschirr spülen', 'يغسل الصحون'], ['den Müll rausbringen', 'يرمي القمامة'], ['durchmachen', 'يسهر']
], [
  ['أذهب للتسوق يوم السبت.', 'Ich gehe samstags einkaufen.'],
  ['أشتري الحاجات كل أسبوع.', 'Ich kaufe jede Woche ein.'],
  ['أرتب السرير كل صباح.', 'Ich mache jeden Morgen das Bett.'],
  ['أرمي القمامة مساءً.', 'Ich bringe abends den Müll raus.']
], [
  ['I ___ the bed every morning.', ['mache', 'decke', 'bringe'], 'mache', 'Das Bett machen.'],
  ['She ___ the dishes.', ['spült', 'macht', 'bringt'], 'spült', 'Das Geschirr spülen.'],
  ['„einkaufen gehen“ bedeutet:', ['يذهب للتسوق', 'يشتري', 'يبيع'], 'يذهب للتسوق', 'يذهب للتسوق.'],
  ['„den Müll rausbringen“ bedeutet:', ['يرمي القمامة', 'يحمل القمامة', 'يشتري'], 'يرمي القمامة', 'يرمي القمامة.']
]),

L(93, 'الطلبات المهذبة', [
  ['Könnten Sie?', 'هل يمكنك؟'], ['Würden Sie?', 'هل تود؟'], ['Können Sie?', 'هل تستطيع؟'], ['Bitte', 'من فضلك'],
  ['Darf ich?', 'هل يمكنني؟'], ['Entschuldigung', 'عذراً'], ['Es tut mir leid', 'آسف'], ['Verzeihung', 'عذراً']
], [
  ['هل يمكنكم شرح هذه الاستمارة لي؟', 'Könnten Sie mir dieses Formular erklären?'],
  ['هل تمانع في إغلاق الباب؟', 'Würden Sie die Tür schließen?'],
  ['هل يمكنني الجلوس هنا؟', 'Darf ich hier sitzen?'],
  ['عذراً، أين الحمام؟', 'Entschuldigung, wo ist die Toilette?']
], [
  ['___ Sie das Fenster öffnen?', ['Könnten', 'Sind', 'Haben'], 'Könnten', 'طلب مهذب.'],
  ['___ ich hier sitzen?', ['Darf', 'Bin', 'Habe'], 'Darf', 'Darf ich…؟ = هل يمكنني.'],
  ['„Könnten Sie?“ ist:', ['مهذب', 'وقح', 'أمر'], 'مهذب', 'مهذب.'],
  ['„Entschuldigung“ bedeutet:', ['عذراً', 'شكراً', 'من فضلك'], 'عذراً', 'عذراً.']
]),

L(94, 'تقديم النصيحة', [
  ['Du solltest', 'ينبغي لك'], ['Du musst', 'يجب عليك'], ['Man sollte', 'ينبغي أن'], ['Warum nicht?', 'لمَ لا'],
  ['An deiner Stelle', 'لو كنت مكانك'], ['Versuch zu', 'حاول أن'], ['Es ist eine gute Idee', 'فكرة جيدة'], ['Ich rate dir', 'أنصحك']
], [
  ['ينبغي أن تنام بما يكفي قبل الاختبار.', 'Du solltest vor der Prüfung ausreichend schlafen.'],
  ['من الأفضل أن ترى الطبيب.', 'Es wäre besser, einen Arzt zu sehen.'],
  ['لو كنت مكانك، سأعتذر.', 'An deiner Stelle würde ich mich entschuldigen.'],
  ['لمَ لا تحاول مرة أخرى؟', 'Warum versuchst du es nicht noch einmal?']
], [
  ['___ einen Arzt sehen.', ['Du solltest', 'Du sollst', 'Du sollst zu'], 'Du solltest', 'نصيحة = solltest.'],
  ['An deiner ___ würde ich gehen.', ['Stelle', 'Platz', 'Ort'], 'Stelle', 'An deiner Stelle.'],
  ['„Warum nicht?“ wird verwendet für:', ['Rat', 'Frage', 'Ablehnung'], 'Rat', 'النصيحة.'],
  ['„Ich rate dir“ wird gefolgt von:', ['zu + Infinitiv', 'dass', 'Infinitiv'], 'zu + Infinitiv', 'Ich rate dir + zu + Infinitiv.']
]),

L(95, 'التعبير عن الرأي', [
  ['Meiner Meinung nach', 'في رأيي'], ['Ich denke', 'أعتقد'], ['Ich glaube', 'أؤمن'], ['Persönlich', 'شخصياً'],
  ['Soweit ich weiß', 'حسب علمي'], ['Aus meiner Sicht', 'من وجهة نظري'], ['Mir scheint', 'يبدو لي'], ['Ich bin sicher', 'أنا متأكد']
], [
  ['في رأيي، هذا أفضل.', 'Meiner Meinung nach ist das besser.'],
  ['أعتقد أنك على حق.', 'Ich denke, du hast Recht.'],
  ['شخصياً، لا أوافق.', 'Persönlich bin ich nicht einverstanden.'],
  ['من وجهة نظري، إنه خيار جيد.', 'Aus meiner Sicht ist es eine gute Wahl.']
], [
  ['___ ist das besser.', ['Meiner Meinung nach', 'Meinung nach', 'Meine Meinung'], 'Meiner Meinung nach', 'Meiner Meinung nach.'],
  ['Ich ___ , du hast Recht.', ['denke', 'denkend', 'Gedanke'], 'denke', 'Ich denke.'],
  ['„Persönlich“ bedeutet:', ['شخصياً', 'رسمياً', 'علنياً'], 'شخصياً', 'شخصياً.'],
  ['„aus meiner Sicht“ bedeutet:', ['من وجهة نظري', 'من أجلي', 'ضدي'], 'من وجهة نظري', 'من وجهة نظري.']
]),

L(96, 'الموافقة والاختلاف', [
  ['Ich stimme zu', 'أوافق'], ['Ich stimme nicht zu', 'لا أوافق'], ['Du hast Recht', 'أنت على حق'], ['Ich glaube nicht', 'لا أعتقد'],
  ['Das ist wahr', 'هذا صحيح'], ['Ich verstehe deinen Punkt', 'أفهم وجهة نظرك'], ['Ich fürchte nein', 'أخشى لا'], ['Genau', 'بالضبط']
], [
  ['أوافق معك.', 'Ich stimme dir zu.'],
  ['لا أوافق.', 'Ich stimme nicht zu.'],
  ['أنت على حق تماماً.', 'Du hast völlig Recht.'],
  ['أخشى أنني لا أوافق.', 'Ich fürchte, ich stimme nicht zu.']
], [
  ['Ich ___ dir zu.', ['stimme', 'bin', 'habe'], 'stimme', 'Zustimmen.'],
  ['Das ist ___ wahr.', ['völlig', 'voll', 'Vollheit'], 'völlig', 'Völlig wahr.'],
  ['To express disagreement:', ['Ich glaube nicht', 'Genau', 'Das ist wahr'], 'Ich glaube nicht', 'لا أعتقد.'],
  ['„Ich verstehe deinen Punkt“ bedeutet:', ['أفهم وجهة نظرك', 'أوافق', 'لا أوافق'], 'أفهم وجهة نظرك', 'أفهم وجهة نظرك.']
]),

L(97, 'تقديم الاقتراحات', [
  ['Lass uns', 'دعنا'], ['Wie wäre es mit', 'ما رأيك بـ'], ['Was wäre wenn', 'ماذا لو'], ['Warum nicht', 'لمَ لا'],
  ['Wir könnten', 'يمكننا'], ['Ich schlage vor', 'أقترح'], ['Was hältst du von', 'ما رأيك في'], ['Das klingt', 'يبدو']
], [
  ['دعنا نخرج الليلة.', 'Lass uns heute Abend ausgehen.'],
  ['ما رأيك في فيلم؟', 'Wie wäre es mit einem Film?'],
  ['لمَ لا نأكل هنا؟', 'Warum essen wir nicht hier?'],
  ['يبدو ذلك جيداً.', 'Das klingt gut.']
], [
  ['___ zum Park gehen.', ['Lass uns', 'Lass', 'Gehen'], 'Lass uns', 'Lass uns = دعنا.'],
  ['Wie wäre es mit ___ Kaffee?', ['einem', 'ein', 'einen'], 'einem', 'Mit + Dativ.'],
  ['„Was wäre wenn“ wird verwendet für:', ['Vorschlag', 'Befehl', 'Ablehnung'], 'Vorschlag', 'الاقتراح.'],
  ['„Das klingt“ wird gefolgt von:', ['Adjektiv', 'Nomen', 'Verb'], 'Adjektiv', 'Das klingt + صفة.']
]),

L(98, 'التسوق والشكاوى', [
  ['sich beschweren', 'يشتكي'], ['defekt', 'معيب'], ['Erstattung', 'استرداد'], ['Umtausch', 'استبدال'],
  ['Garantie', 'ضمان'], ['Manager', 'مدير'], ['Entschuldigung für die Umstände', 'آسف على الإزعاج'], ['lösen', 'يحل']
], [
  ['أريد أن أشتكي.', 'Ich möchte mich beschweren.'],
  ['هذا المنتج معيب.', 'Dieses Produkt ist defekt.'],
  ['أريد استرداد أموالي.', 'Ich möchte mein Geld zurück.'],
  ['هل يمكنني استبداله؟', 'Kann ich es umtauschen?']
], [
  ['This product is ___.', ['defekt', 'gesund', 'nützlich'], 'defekt', 'معيب.'],
  ['I want a ___.', ['Erstattung', 'Speisekarte', 'Schlüssel'], 'Erstattung', 'استرداد.'],
  ['„Garantie“ bedeutet:', ['ضمان', 'فاتورة', 'خصم'], 'ضمان', 'ضمان.'],
  ['„sich beschweren“ bedeutet:', ['يشتكي', 'يشتري', 'يبيع'], 'يشتكي', 'يشتكي.']
]),

L(99, 'المحادثات الهاتفية المتقدمة', [
  ['mit jemandem sprechen', 'يتحدث مع'], ['warten', 'انتظر'], ['eine Nachricht hinterlassen', 'يترك رسالة'], ['zurückrufen', 'يعاود الاتصال'],
  ['Die Leitung ist besetzt', 'الخط مشغول'], ['falsche Nummer', 'رقم خطأ'], ['klingeln', 'يرن'], ['Unterbrechung', 'انقطاع']
], [
  ['هل يمكنني التحدث إلى أحمد؟', 'Kann ich mit Ahmed sprechen?'],
  ['انتظر لحظة من فضلك.', 'Warten Sie bitte einen Moment.'],
  ['سأعاود الاتصال لاحقاً.', 'Ich rufe später zurück.'],
  ['الخط مشغول.', 'Die Leitung ist besetzt.']
], [
  ['Can I ___ to Ali?', ['sprechen', 'sagen', 'erzählen'], 'sprechen', 'Sprechen mit.'],
  ['I will ___ back later.', ['zurückrufen', 'anrufen', 'warten'], 'zurückrufen', 'Zurückrufen.'],
  ['„Die Leitung ist besetzt“ bedeutet:', ['الخط مشغول', 'الخط مقطوع', 'الخط خاطئ'], 'الخط مشغول', 'مشغول.'],
  ['„falsche Nummer“ bedeutet:', ['رقم خطأ', 'الرقم صحيح', 'مكالمة'], 'رقم خطأ', 'رقم خطأ.']
]),

L(100, 'مراجعة نهائية شاملة A2', [
  ['Erfahrung', 'خبرة'], ['verbessern', 'يحسن'], ['erreichen', 'يحقق'], ['Gelegenheit', 'فرصة'],
  ['Herausforderung', 'تحدٍ'], ['selbstbewusst', 'واثق'], ['Erfolg', 'نجاح'], ['Reise', 'رحلة']
], [
  ['تعلمت من تجربتي.', 'Ich habe aus meiner Erfahrung gelernt.'],
  ['أريد تحسين لغتي.', 'Ich möchte meine Sprache verbessern.'],
  ['هذه فرصة رائعة.', 'Das ist eine großartige Gelegenheit.'],
  ['التحديات تجعلنا أقوى.', 'Herausforderungen machen uns stärker.']
], [
  ['Ich möchte mein Deutsch ___.', ['verbessern', 'Verbesserung', 'verbessernd'], 'verbessern', 'فعل = verbessern.'],
  ['Das ist eine große ___.', ['Gelegenheit', 'selbstbewusst', 'Reise'], 'Gelegenheit', 'فرصة.'],
  ['„Erfolg“ bedeutet:', ['نجاح', 'فشل', 'تحدٍ'], 'نجاح', 'النجاح.'],
  ['„selbstbewusst“ bedeutet:', ['واثق', 'خائف', 'حزين'], 'واثق', 'واثق.']
])

);

/* ===== فحص السلامة ===== */
(function validateDeA2() {
  const lessons = window.LESSONS_A2;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'de-a2-' + String(index + 1).padStart(3, '0');
    if (lesson.id !== expectedId) {
      errors.push('معرّف غير صحيح: ' + lesson.id + ' (المتوقع ' + expectedId + ')');
    }
    if (!lesson.t || !Array.isArray(lesson.w) ||
        !Array.isArray(lesson.s) || !Array.isArray(lesson.c)) {
      errors.push('بنية غير صحيحة في الدرس: ' + lesson.id);
    }
    lesson.w.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) {
        errors.push('مفردة غير مكتملة في: ' + lesson.id);
      }
    });
    lesson.s.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) {
        errors.push('جملة غير مكتملة في: ' + lesson.id);
      }
    });
    lesson.c.forEach(item => {
      if (
        !Array.isArray(item) || item.length !== 4 ||
        !Array.isArray(item[1]) || !item[1].includes(item[2])
      ) {
        errors.push('سؤال أو إجابة غير صحيحة في: ' + lesson.id);
      }
    });
  });

  const normalizedNonReviewPrompts = lessons
    .filter(lesson => !/review|revision|revisión|repaso|ripasso|ripetizione|revisione|révision|wiederholung|marudio|mapitio|مراجعة|اختبار/i.test(lesson.t || ''))
    .flatMap(lesson => lesson.c.map(item =>
      String(item[0] || '').normalize('NFKC').toLocaleLowerCase('de-DE').replace(/[\s\p{P}]+/gu, ' ').trim()
    ))
    .filter(Boolean);
  if (new Set(normalizedNonReviewPrompts).size !== normalizedNonReviewPrompts.length) {
    throw new Error('Repeated German assessment stems detected in de-a2.js.');
  }

  if (errors.length) {
    console.error('DE A2 validation errors:', errors);
  } else {
    console.log('DE A2 loaded successfully: 100 lessons.');
  }
})();

})();