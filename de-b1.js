(function () {
'use strict';

window.LESSONS_B1 = [];

const L = (n, t, w, s, c) => ({
  id: 'de-b1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_B1.push(

L(1, 'Perfekt für andauernde Handlungen', [
  ['seit', 'منذ'], ['lang', 'لمدة'], ['die ganze Zeit', 'طوال الوقت'], ['schon immer', 'دائماً منذ'],
  ['gerade', 'للتو'], ['dauern', 'يستمر'], ['arbeiten', 'يعمل'], ['warten', 'ينتظر'],
  ['studieren', 'يدرس'], ['wohnen', 'يسكن']
], [
  ['Ich arbeite hier seit zwei Stunden.', 'أعمل هنا منذ ساعتين.'],
  ['Ich habe den ganzen Tag studiert.', 'درست طوال اليوم.'],
  ['Wie lange wartest du schon?', 'كم من الوقت تنتظر؟'],
  ['Ich wohne seit 2010 hier.', 'أعيش هنا منذ 2010.']
], [
  ['Ich ___ hier seit zwei Stunden.', ['arbeite', 'arbeitete', 'werde arbeiten'], 'arbeite', 'المضارع مع seit للتعبير عن الاستمرار.'],
  ['Ich habe den ganzen Tag ___', ['studiert', 'studieren', 'studiere'], 'studiert', 'Partizip II مع haben.'],
  ['German uses present tense with:', ['seit', 'vor', 'nach'], 'seit', 'المضارع مع seit.'],
  ['"Wie lange" asks about:', ['المدة', 'المكان', 'السبب'], 'المدة', 'يسأل عن المدة.']
]),

L(2, 'Perfekt einfach vs. Perfekt mit Dauer', [
  ['fertig', 'انتهى'], ['seit', 'منذ'], ['lang', 'لمدة'], ['gerade', 'للتو'],
  ['schon', 'بالفعل'], ['Wie viele', 'كم عدد'], ['Wie lange', 'كم من الوقت'], ['lesen', 'يقرأ']
], [
  ['Ich habe dieses Buch gelesen.', 'لقد قرأت هذا الكتاب.'],
  ['Ich habe zwei Stunden gelesen.', 'قرأت لمدة ساعتين.'],
  ['Ich habe gerade fertig gemacht.', 'لقد انتهيت للتو.'],
  ['Wie viele Seiten hast du gelesen?', 'كم صفحة قرأت؟']
], [
  ['Ich habe das Buch ___', ['gelesen', 'lesend', 'lese'], 'gelesen', 'عمل مكتمل = Partizip II.'],
  ['Ich habe zwei Stunden ___', ['gelesen', 'lesen', 'lese'], 'gelesen', 'استمرار = Partizip II مع Zeitangabe.'],
  ['Perfekt for completed actions:', ['haben/sein + Partizip II', 'haben + Infinitiv', 'sein + Infinitiv'], 'haben/sein + Partizip II', 'التركيب الصحيح.'],
  ['Time expression (zwei Stunden) shows:', ['Dauer', 'Punkt', 'Ort'], 'Dauer', 'المدة.']
]),

L(3, 'Plusquamperfekt', [
  ['hatte gemacht', 'كان قد فعل'], ['war gegangen', 'كان قد ذهب'], ['hatte gesehen', 'كان قد رأى'], ['bevor', 'قبل أن'],
  ['nachdem', 'بعد أن'], ['schon', 'بالفعل'], ['als', 'عندما'], ['noch nie', 'أبداً']
], [
  ['Nachdem ich gegessen hatte, ging ich schlafen.', 'بعد أن أكلت، ذهبت للنوم.'],
  ['Als ich ankam, war er schon gegangen.', 'عندما وصلت، كان قد غادر بالفعل.'],
  ['Ich hatte ihn noch nie gesehen.', 'لم أكن قد رأيته من قبل.'],
  ['Er hatte seine Arbeit vor sechs Uhr beendet.', 'كان قد أنهى عمله قبل السادسة.']
], [
  ['Als ich ankam, ___ er schon gegangen.', ['war', 'hatte', 'ist'], 'war', 'Plusquamperfekt: war + Partizip II.'],
  ['Ich ___ ihn noch nie gesehen.', ['hatte', 'habe', 'war'], 'hatte', 'Plusquamperfekt.'],
  ['Plusquamperfekt structure:', ['hatte/war + Partizip II', 'habe/ist + Partizip II', 'werde + Partizip II'], 'hatte/war + Partizip II', 'hatte/war + التصريف الثالث.'],
  ['"Nachdem" usually goes with:', ['Plusquamperfekt', 'Präsens', 'Futur'], 'Plusquamperfekt', 'مع Plusquamperfekt.']
]),

L(4, 'Plusquamperfekt für andauernde Handlungen', [
  ['hatte gearbeitet', 'كان يعمل'], ['hatte gewartet', 'كان ينتظر'], ['hatte studiert', 'كان يدرس'],
  ['seit', 'منذ'], ['lang', 'لمدة'], ['die ganze Zeit', 'طوال الوقت'], ['als', 'عندما'], ['bevor', 'قبل أن']
], [
  ['Er hatte zwei Stunden gearbeitet, als ich ankam.', 'كان يعمل لمدة ساعتين عندما وصلت.'],
  ['Ich hatte seit dem Morgen gewartet.', 'كنت أنتظر منذ الصباح.'],
  ['Sie hatte den ganzen Tag studiert.', 'كانت تدرس طوال اليوم.'],
  ['Wie lange hattest du dort gearbeitet, bevor du gekündigt hast?', 'كم من الوقت كنت تعمل هناك قبل أن تستقيل؟']
], [
  ['Er ___ zwei Stunden gearbeitet.', ['hatte', 'hat', 'war'], 'hatte', 'Plusquamperfekt.'],
  ['Sie hatten ___ dem Morgen gewartet.', ['seit', 'vor', 'nach'], 'seit', 'Seit + Dativ.'],
  ['Plusquamperfekt with duration:', ['hatte + Partizip II + Zeitangabe', 'habe + Partizip II', 'war + Partizip II'], 'hatte + Partizip II + Zeitangabe', 'التركيب الصحيح.'],
  ['It emphasizes:', ['Dauer vor einem Ereignis in der Vergangenheit', 'Gegenwart', 'Zukunft'], 'Dauer vor einem Ereignis in der Vergangenheit', 'مدة قبل حدث ماضي.']
]),

L(5, 'Plusquamperfekt vs. Präteritum', [
  ['hatte gemacht', 'كان قد فعل'], ['machte', 'فعل'], ['bevor', 'قبل'], ['nachdem', 'بعد'],
  ['dann', 'ثم'], ['als', 'عندما'], ['schon', 'بالفعل'], ['bis', 'بحلول']
], [
  ['Nachdem er gegessen hatte, ging er schlafen.', 'بعد أن أكل، ذهب للنوم.'],
  ['Als ich ankam, war er schon gegangen.', 'عندما وصلت، كان قد رحل.'],
  ['Zuerst beendete ich die Arbeit, dann ging ich raus.', 'أولاً أنهيت العمل، ثم خرجت.'],
  ['Bis ich ankam, war es schon fertig.', 'بحلول الوقت الذي وصلت فيه، كان قد انتهى.']
], [
  ['Nachdem er gegessen ___, ging er.', ['hatte', 'hat', 'war'], 'hatte', 'Plusquamperfekt للحدث الأسبق.'],
  ['Which auxiliary completes the Plusquamperfekt for an action finished before my arrival?', ['war', 'hatte', 'ist'], 'war', 'حدث أسبق = Plusquamperfekt.'],
  ['Plusquamperfekt shows:', ['das frühere Ereignis', 'das spätere Ereignis', 'die Gegenwart'], 'das frühere Ereignis', 'الحدث الأسبق.'],
  ['Präteritum shows:', ['das spätere Ereignis', 'das frühere Ereignis', 'die Gegenwart'], 'das spätere Ereignis', 'الحدث اللاحق.']
]),

L(6, 'Futur I für andauernde Handlungen', [
  ['werde machen', 'سأفعل'], ['werde arbeiten', 'سأعمل'], ['morgen um diese Zeit', 'غداً في هذا الوقت'],
  ['nächste Woche', 'الأسبوع القادم'], ['wenn', 'عندما'], ['während', 'بينما'], ['noch', 'لا يزال'], ['bis', 'بحلول']
], [
  ['Morgen um diese Zeit werde ich arbeiten.', 'غداً في هذا الوقت سأكون أعمل.'],
  ['Nächste Woche um diese Zeit werde ich studieren.', 'الأسبوع القادم في هذا الوقت سأكون أدرس.'],
  ['Wenn du kommst, werde ich warten.', 'عندما تصل، سأكون أنتظرك.'],
  ['Nächstes Jahr werde ich in Kairo leben.', 'العام القادم سأعيش في القاهرة.']
], [
  ['Morgen um diese Zeit ___ ich arbeiten.', ['werde', 'bin', 'war'], 'werde', 'Futur I: werde + Infinitiv.'],
  ['Sie ___ nächste Woche studieren.', ['wird', 'ist', 'war'], 'wird', 'wird + Infinitiv.'],
  ['Futur I structure:', ['werde + Infinitiv', 'habe + Partizip II', 'war + Partizip II'], 'werde + Infinitiv', 'werde + المصدر.'],
  ['It describes:', ['andauernde Handlung in der Zukunft', 'Vergangenheit', 'Gewohnheit'], 'andauernde Handlung in der Zukunft', 'حدث مستمر مستقبلي.']
]),

L(7, 'Futur II', [
  ['werde gemacht haben', 'سأكون قد فعلت'], ['werde fertig sein', 'سأكون قد انتهيت'], ['bis', 'بحلول'],
  ['bis wann', 'بحلول متى'], ['bis dann', 'بحلول ذلك الحين'], ['bevor', 'قبل'],
  ['schon', 'بالفعل'], ['bis nächstes Jahr', 'بحلول العام القادم'], ['fertig', 'منتهٍ'], ['abgeschlossen', 'مكتمل']
], [
  ['Bis fünf Uhr werde ich fertig sein.', 'بحلول الساعة الخامسة سأكون قد انتهيت.'],
  ['Bis nächstes Jahr werde ich meinen Abschluss gemacht haben.', 'بحلول العام القادم سأكون قد تخرجت.'],
  ['Bis du kommst, werde ich fertig sein.', 'بحلول الوقت الذي تصل فيه، سأكون قد انتهيت.'],
  ['Ich werde das Buch vor der Prüfung gelesen haben.', 'سأكون قد قرأت الكتاب قبل الامتحان.']
], [
  ['Bis 5 Uhr ___ ich fertig sein.', ['werde', 'bin', 'war'], 'werde', 'Futur II: werde + Partizip II + haben/sein.'],
  ['Futur II structure:', ['werde + Partizip II + haben/sein', 'werde + Infinitiv', 'habe + Partizip II'], 'werde + Partizip II + haben/sein', 'التركيب الصحيح.'],
  ['Which event is presented as already completed before a future point?', ['abgeschlossene Handlung vor einem Zeitpunkt in der Zukunft', 'andauernde Handlung', 'Gewohnheit'], 'abgeschlossene Handlung vor einem Zeitpunkt in der Zukunft', 'مكتمل قبل مستقبل.'],
  ['"Bis" in Futur II means:', ['بحلول', 'بعد', 'خلال'], 'بحلول', 'بحلول.']
]),

L(8, 'Futur II für andauernde Handlungen', [
  ['werde gearbeitet haben', 'سأكون قد عملت'], ['werde studiert haben', 'سأكون قد درست'], ['lang', 'لمدة'],
  ['bis', 'بحلول'], ['nächsten Monat', 'الشهر القادم'], ['bis dann', 'بحلول ذلك الحين'], ['den ganzen Tag', 'طوال اليوم'],
  ['Stunden', 'ساعات'], ['wenn', 'عندما'], ['Jahre', 'سنوات']
], [
  ['Bis nächsten Monat werde ich fünf Jahre hier gearbeitet haben.', 'بحلول الشهر القادم سأكون قد عملت هنا لمدة 5 سنوات.'],
  ['Bis du kommst, werde ich zwei Stunden studiert haben.', 'بحلول الوقت الذي تصل فيه، سأكون قد درست لمدة ساعتين.'],
  ['Bis zum Ende des Tages werde ich acht Stunden gearbeitet haben.', 'بحلول نهاية اليوم سأكون قد عملت 8 ساعات.']
], [
  ['Bis nächsten Monat ___ ich fünf Jahre hier gearbeitet haben.', ['werde', 'bin', 'war'], 'werde', 'Futur II.'],
  ['Futur II with duration:', ['werde + Partizip II + haben + Zeitangabe', 'werde + Infinitiv', 'habe + Partizip II'], 'werde + Partizip II + haben + Zeitangabe', 'التركيب الصحيح.'],
  ['In a Plusquamperfekt construction with a duration, what aspect is emphasized?', ['Dauer vor einem Zeitpunkt in der Zukunft', 'Vergangenheit', 'Gewohnheit'], 'Dauer vor einem Zeitpunkt in der Zukunft', 'المدة قبل المستقبل.'],
  ['"für fünf Jahre" shows:', ['Dauer', 'Punkt', 'Ursache'], 'Dauer', 'المدة الزمنية.']
]),

L(9, 'Konditional III (Irrealis der Vergangenheit)', [
  ['hätte gemacht', 'كان قد فعل'], ['wäre gegangen', 'كان قد ذهب'], ['wenn', 'لو'], ['Plusquamperfekt', 'الماضي التام'],
  ['Bedauern', 'ندم'], ['sich vorstellen', 'يتخيل'], ['wenn nur', 'لو فقط'], ['hätte nicht', 'ما كان قد']
], [
  ['Wenn ich mehr gelernt hätte, hätte ich bestanden.', 'لو درست أكثر، لنجحت.'],
  ['Wenn ich das gewusst hätte, hätte ich dir geholfen.', 'لو عرفت، لكنت ساعدتك.'],
  ['Wenn wir uns nicht verspätet hätten, hätten wir den Zug nicht verpasst.', 'لو لم نتأخر، لما فاتنا القطار.'],
  ['Wenn ich Zeit gehabt hätte, wäre ich gegangen.', 'لو كان عندي وقت، لكنت ذهبت.']
], [
  ['Wenn ich mehr ___ hätte, hätte ich bestanden.', ['gelernt', 'lerne', 'lernen'], 'gelernt', 'Wenn + Partizip II + hätte.'],
  ['Wenn ich das gewusst hätte, ___ ich dir geholfen.', ['hätte', 'wäre', 'werde'], 'hätte', 'Ergebnis: hätte + Partizip II.'],
  ['Konditional III structure:', ['Wenn + Plusquamperfekt, hätte/wäre + Partizip II', 'Wenn + Präsens, Futur', 'Wenn + Präteritum, würde'], 'Wenn + Plusquamperfekt, hätte/wäre + Partizip II', 'التركيب الصحيح.'],
  ['Which unreal past situation does Konditional III express?', ['irreale Vergangenheit', 'Gegenwart', 'Zukunft'], 'irreale Vergangenheit', 'ماضٍ افتراضي.']
]),

L(10, 'Gemischte Konditionalsätze', [
  ['hätte gemacht', 'كان قد فعل'], ['wäre gegangen', 'كان قد ذهب'], ['wenn', 'لو'], ['wäre', 'سيكون'],
  ['hätte gelernt', 'كان قد درس'], ['jetzt', 'الآن'], ['dann', 'حينها'], ['sich vorstellen', 'يتخيل']
], [
  ['Wenn ich mehr gelernt hätte, wäre ich jetzt an der Universität.', 'لو درست بجد، لكنت الآن في الجامعة.'],
  ['Wenn ich reich wäre, hätte ich letztes Jahr reisen können.', 'لو كنت غنياً، لسافرت العام الماضي.'],
  ['Wenn es gestern nicht geregnet hätte, wären wir gegangen.', 'لو لم تمطر أمس، لكنا ذهبنا.'],
  ['Wenn ich du wäre, hätte ich das nicht gemacht.', 'لو كنت مكانك، لما فعلت ذلك.']
], [
  ['Wenn ich mehr gelernt hätte, ___ ich jetzt an der Universität.', ['wäre', 'hätte', 'werde'], 'wäre', 'Ergebnis in der Gegenwart = wäre/hätte.'],
  ['Mixed conditionals combine:', ['Vergangenheit + Gegenwart', 'Vergangenheit + Vergangenheit', 'Gegenwart + Gegenwart'], 'Vergangenheit + Gegenwart', 'يمزج الأزمنة.'],
  ['Wenn + Plusquamperfekt →', ['wäre/hätte (jetzt)', 'werde', 'bin'], 'wäre/hätte (jetzt)', 'نتيجة حاضرة.'],
  ['Wenn + Konjunktiv II →', ['hätte + Partizip II', 'werde', 'bin'], 'hätte + Partizip II', 'نتيجة ماضية.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_B1.push(

L(11, 'Konjunktiv II: Wünsche (Gegenwart)', [
  ['Wenn ich nur', 'لو فقط'], ['wäre', 'كان'], ['hätte', 'ملك'], ['könnte', 'استطاع'],
  ['ich wünschte', 'أتمنى لو'], ['Gegenwart', 'حاضر'], ['Bedauern', 'ندم'], ['Wirklichkeit', 'واقع']
], [
  ['Wenn ich nur größer wäre.', 'أتمنى لو كنت أطول.'],
  ['Ich wünschte, ich hätte ein Auto.', 'أتمنى لو كان عندي سيارة.'],
  ['Wenn ich nur fliegen könnte.', 'أتمنى لو أستطيع الطيران.'],
  ['Wenn ich nur die Antwort wüsste.', 'لو فقط أعرف الجواب.']
], [
  ['Wenn ich nur größer ___', ['wäre', 'bin', 'werde'], 'wäre', 'Konjunktiv II: wäre.'],
  ['Ich wünschte, ich ___ ein Auto.', ['hätte', 'habe', 'werde haben'], 'hätte', 'Konjunktiv II: hätte.'],
  ['Wish + Konjunktiv II describes:', ['irreale Gegenwart', 'Vergangenheit', 'Zukunft'], 'irreale Gegenwart', 'حاضر افتراضي.'],
  ['"Wenn nur" means:', ['لو فقط', 'إذا', 'لأن'], 'لو فقط', 'لو فقط.']
]),

L(12, 'Konjunktiv II: Wünsche (Vergangenheit)', [
  ['hätte gemacht', 'كان قد فعل'], ['wäre gegangen', 'كان قد ذهب'], ['wenn nur', 'لو فقط'], ['Bedauern', 'ندم'],
  ['Vergangenheit', 'ماضٍ'], ['ich wünschte', 'أتمنى لو'], ['hätte nicht gesagt', 'لم أكن قد قلت'], ['hätte studiert', 'كنت درست']
], [
  ['Ich wünschte, ich hätte mehr gelernt.', 'أتمنى لو درست أكثر.'],
  ['Wenn ich nur das nicht gesagt hätte.', 'لو فقط لم أقل ذلك.'],
  ['Wenn ich nur mitgekommen wäre.', 'لو فقط ذهبت معك.'],
  ['Ich wünschte, ich hätte dieses Auto gekauft.', 'أتمنى لو اشتريت تلك السيارة.']
], [
  ['Ich wünschte, ich ___ mehr gelernt.', ['hätte', 'habe', 'werde haben'], 'hätte', 'Konjunktiv II Vergangenheit.'],
  ['Wish + Plusquamperfekt describes:', ['irreale Vergangenheit', 'Gegenwart', 'Zukunft'], 'irreale Vergangenheit', 'ندم على الماضي.'],
  ['"Bedauern" means:', ['ندم', 'فرح', 'أمل'], 'ندم', 'الندم.'],
  ['Wenn ich nur mitgekommen ___', ['wäre', 'bin', 'werde sein'], 'wäre', 'Konjunktiv II: wäre gegangen.']
]),

L(13, 'Passiv Präsens und Präteritum', [
  ['wird gemacht', 'يُصنع'], ['wurde gemacht', 'صُنع'], ['werden benutzt', 'تُستخدم'], ['wurden benutzt', 'استُخدمت'],
  ['wird gesprochen', 'يُتحدث به'], ['wurde gebaut', 'بُني'], ['wird gewusst', 'يُعرف'], ['wurde geschrieben', 'كُتب'],
  ['von', 'بواسطة'], ['Akteur', 'الفاعل']
], [
  ['Kaffee wird in Brasilien angebaut.', 'القهوة تُزرع في البرازيل.'],
  ['Dieses Haus wurde 1900 gebaut.', 'بُني هذا المنزل عام 1900.'],
  ['Englisch wird überall gesprochen.', 'الإنجليزية تُتحدث في كل مكان.'],
  ['Dieser Roman wurde von Naguib Mahfouz geschrieben.', 'كُتبت هذه الرواية بواسطة نجيب محفوظ.']
], [
  ['Kaffee ___ in Brasilien angebaut.', ['wird', 'werden', 'wurde'], 'wird', 'Passiv Präsens.'],
  ['Das Haus ___ 1900 gebaut.', ['wurde', 'wird', 'werden'], 'wurde', 'Passiv Präteritum.'],
  ['Passiv structure:', ['werden + Partizip II', 'haben + Partizip II', 'sein + Partizip II'], 'werden + Partizip II', 'werden + التصريف الثالث.'],
  ['The agent is introduced by:', ['von', 'mit', 'für'], 'von', 'Von + الفاعل.']
]),

L(14, 'Passiv Futur und Modalverben', [
  ['wird gemacht werden', 'سيُفعل'], ['kann gemacht werden', 'يمكن فعله'], ['muss gemacht werden', 'يجب فعله'], ['sollte gemacht werden', 'ينبغي فعله'],
  ['wird gebaut werden', 'سيُبنى'], ['können gesehen werden', 'يمكن رؤيتها'], ['muss beendet werden', 'يجب إنهاؤه'],
  ['könnte gemacht werden', 'كان يمكن فعله'], ['kann sein', 'قد يكون'], ['von', 'بواسطة']
], [
  ['Das Geschäft wird morgen geöffnet werden.', 'سيُفتتح المتجر غداً.'],
  ['Die Sterne können nachts gesehen werden.', 'يمكن رؤية النجوم بالليل.'],
  ['Die Arbeit muss heute beendet werden.', 'يجب إنهاء العمل اليوم.'],
  ['Der Bericht sollte morgen geschickt werden.', 'ينبغي إرسال التقرير غداً.']
], [
  ['Das Geschäft ___ morgen geöffnet werden.', ['wird', 'ist', 'war'], 'wird', 'Futur Passiv: wird + Partizip II + werden.'],
  ['Die Arbeit muss heute beendet ___', ['werden', 'sein', 'haben'], 'werden', 'Modal + Partizip II + werden.'],
  ['Passiv with modals:', ['modal + Partizip II + werden', 'modal + Partizip II', 'modal + Infinitiv'], 'modal + Partizip II + werden', 'التركيب الصحيح.'],
  ['"können gesehen werden" means:', ['يمكن رؤيتها', 'تُرى', 'رأى'], 'يمكن رؤيتها', 'مبني للمجهول.']
]),

L(15, 'Passiv Perfekt', [
  ['ist gemacht worden', 'تم فعله'], ['war gemacht worden', 'كان قد تم'], ['ist gebaut worden', 'تم بناؤه'],
  ['war geschrieben worden', 'كان قد كُتب'], ['sind verkauft worden', 'تم بيعها'], ['war gefunden worden', 'كان قد وُجد'],
  ['schon', 'بالفعل'], ['gerade', 'للتو'], ['bis', 'بحلول'], ['seit', 'منذ']
], [
  ['Alle Tickets sind verkauft worden.', 'تم بيع كل التذاكر.'],
  ['Die Brücke war vor 2000 gebaut worden.', 'كان قد تم بناء الجسر قبل عام 2000.'],
  ['Der Bericht ist gerade gesendet worden.', 'تم إرسال التقرير للتو.'],
  ['Der Schlüssel ist endlich gefunden worden.', 'تم العثور على المفتاح أخيراً.']
], [
  ['Alle Tickets ___ verkauft worden.', ['sind', 'ist', 'war'], 'sind', 'جمع + sind + Partizip II + worden.'],
  ['Die Brücke ___ gebaut worden.', ['war', 'ist', 'wurde'], 'war', 'Plusquamperfekt Passiv.'],
  ['Perfekt Passiv structure:', ['ist/sind + Partizip II + worden', 'war + Partizip II + worden', 'wird + Partizip II'], 'ist/sind + Partizip II + worden', 'التركيب الصحيح.'],
  ['Plusquamperfekt Passiv structure:', ['war + Partizip II + worden', 'ist + Partizip II + worden', 'wird + Partizip II'], 'war + Partizip II + worden', 'التركيب الصحيح.']
]),

L(16, 'Indirekte Rede: Aussagen', [
  ['sagte', 'قال'], ['erzählte', 'أخبر'], ['dass', 'أن'], ['Konjunktiv I', 'Konjunktiv I'],
  ['behauptete', 'ادّعى'], ['erklärte', 'أوضح'], ['gab zu', 'اعترف'], ['versprach', 'وعد']
], [
  ['Er sagte, er würde am nächsten Tag reisen.', 'قال إنه سيسافر في اليوم التالي.'],
  ['Er gab zu, einen Fehler gemacht zu haben.', 'اعترف بأنه أخطأ.'],
  ['Er versprach, mir zu helfen.', 'وعد بأنه سيساعدني.'],
  ['Er erklärte, dass er beschäftigt sei.', 'أوضح أنه كان مشغولاً.']
], [
  ['Er sagte, er ___ am nächsten Tag reisen.', ['würde', 'wird', 'ist'], 'würde', 'Futur → würde + Infinitiv.'],
  ['Er gab zu, einen Fehler gemacht ___', ['zu haben', 'haben', 'sein'], 'zu haben', 'Perfekt Infinitiv.'],
  ['"sagen" is followed by:', ['dass + Satz', 'Objekt', 'zu + Infinitiv'], 'dass + Satz', 'Sagen + dass + جملة.'],
  ['"erzählen" requires:', ['Objekt', 'dass', 'zu'], 'Objekt', 'Erzählen + شخص.']
]),

L(17, 'Indirekte Rede: Fragen', [
  ['fragte', 'سأل'], ['wollte wissen', 'أراد أن يعرف'], ['ob', 'إذا'], ['Fragewort', 'أداة استفهام'],
  ['warum', 'لماذا'], ['wo', 'أين'], ['wann', 'متى'], ['wie', 'كيف']
], [
  ['Er fragte mich, ob ich ihn kenne.', 'سألني إذا كنت أعرفه.'],
  ['Er wollte wissen, wo ich wohne.', 'أراد أن يعرف أين أسكن.'],
  ['Ich fragte mich, warum er spät kam.', 'تساءلت لماذا تأخر.'],
  ['Sie fragte, ob ich helfen könnte.', 'سألتني إن كنت أستطيع المساعدة.']
], [
  ['Er fragte mich, ___ ich ihn kenne.', ['ob', 'dass', 'was'], 'ob', 'Ob للسؤال المغلق.'],
  ['Er wollte wissen, ___ ich wohne.', ['wo', 'ob', 'dass'], 'wo', 'Wo للسؤال المفتوح.'],
  ['Reported questions use:', ['normal word order', 'question order', 'auxiliary'], 'normal word order', 'ترتيب الجملة الطبيعية.'],
  ['"ob" is similar to:', ['if', 'that', 'what'], 'if', 'Ob ≈ if.']
]),

L(18, 'Indirekte Rede: Befehle und Bitten', [
  ['sagte', 'أخبر'], ['bat', 'طلب'], ['befahl', 'أمر'], ['verlangte', 'طلب رسمياً'],
  ['riet', 'نصح'], ['warnte', 'حذر'], ['erinnerte', 'ذكّر'], ['sollte', 'ينبغي'],
  ['nicht', 'لا'], ['dass', 'أن']
], [
  ['Er sagte mir, ich solle mich setzen.', 'أخبرني أن أجلس.'],
  ['Er bat mich, nicht zu spät zu kommen.', 'طلب مني ألا أتأخر.'],
  ['Er riet mir, mehr zu lernen.', 'نصحني أن أدرس أكثر.'],
  ['Er warnte mich, nicht näher zu kommen.', 'حذرني من الاقتراب.']
], [
  ['Er sagte mir, ich ___ mich setzen.', ['solle', 'soll', 'sollte'], 'solle', 'Konjunktiv I: solle.'],
  ['Er bat mich, nicht zu spät ___', ['zu kommen', 'kommen', 'komme'], 'zu kommen', 'Bitten + zu + Infinitiv.'],
  ['Reported commands use:', ['sollen (Konjunktiv I)', 'dass + Indikativ', 'zu + Infinitiv'], 'sollen (Konjunktiv I)', 'sollen + Konjunktiv I.'],
  ['Negative commands use:', ['nicht + zu + Infinitiv', 'nicht + Infinitiv', 'kein'], 'nicht + zu + Infinitiv', 'النفي الصحيح.']
]),

L(19, 'Indirekte Rede: Zeit- und Ortsangaben', [
  ['heute → an diesem Tag', 'اليوم → ذلك اليوم'], ['morgen → am nächsten Tag', 'غداً → اليوم التالي'],
  ['gestern → am Vortag', 'أمس → اليوم السابق'], ['hier → dort', 'هنا → هناك'],
  ['jetzt → damals', 'الآن → حينها'], ['vor → zuvor', 'مضى → قبل'], ['nächste → folgende', 'القادم → التالي'],
  ['letzte → vorherige', 'الماضي → السابق'], ['diese → jene', 'هذه → تلك'], ['mein → sein', 'لي → له']
], [
  ['"Ich bin hier jetzt" → Er sagte, er sei dort damals.', '"أنا هنا الآن" → قال إنه كان هناك حينها.'],
  ['"Ich sehe dich morgen" → Er sagte, er würde mich am nächsten Tag sehen.', '"سأراك غداً" → قال إنه سيراني في اليوم التالي.'],
  ['"Ich traf ihn gestern" → Er sagte, er habe ihn am Vortag getroffen.', '"التقيت به أمس" → قال إنه التقى به في اليوم السابق.']
], [
  ['"heute" in reported speech becomes:', ['an diesem Tag', 'heute', 'morgen'], 'an diesem Tag', 'Heute → an diesem Tag.'],
  ['"morgen" becomes:', ['am nächsten Tag', 'gestern', 'heute'], 'am nächsten Tag', 'Morgen → am nächsten Tag.'],
  ['"hier" becomes:', ['dort', 'da', 'jetzt'], 'dort', 'Hier → dort.'],
  ['"gestern" becomes:', ['am Vortag', 'am nächsten Tag', 'jetzt'], 'am Vortag', 'Gestern → am Vortag.']
]),

L(20, 'Relativsätze: bestimmend und nicht bestimmend', [
  ['der/die/das', 'الذي'], ['welcher', 'الذي'], ['dessen/deren', 'الذي (ملكية)'], ['wo', 'حيث'],
  ['als', 'حين'], ['bestimmend', 'تحديدي'], ['nicht bestimmend', 'غير تحديدي'], ['Komma', 'فاصلة'],
  ['Zusatzinfo', 'معلومة إضافية'], ['Subjekt', 'فاعل']
], [
  ['Der Mann, der hier arbeitet, ist mein Chef.', 'الرجل الذي يعمل هنا هو مديري.'],
  ['Ahmed, der Arzt ist, ist mein Freund.', 'أحمد، الذي هو طبيب، صديقي.'],
  ['Das Buch, das ich gelesen habe, war gut.', 'الكتاب الذي قرأته كان جيداً.'],
  ['Kairo, das die Hauptstadt Ägyptens ist, ist groß.', 'القاهرة، التي هي عاصمة مصر، كبيرة.']
], [
  ['Der Mann, ___ hier arbeitet, ist mein Chef.', ['der', 'die', 'das'], 'der', 'Der للمذكر.'],
  ['Ahmed, ___ Arzt ist, ist mein Freund.', ['der', 'die', 'das'], 'der', 'Nicht bestimmend تستخدم الفواصل.'],
  ['Nicht bestimmende Relativsätze use:', ['commas', 'that', 'no commas'], 'commas', 'تستخدم الفواصل.'],
  ['"dessen" shows:', ['possession', 'place', 'time'], 'possession', 'الملكية.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_B1.push(

L(21, 'Relativsätze: dessen / deren', [
  ['dessen', 'الذي (ملكية، مذكر/محايد)'], ['deren', 'التي (ملكية، مؤنث/جمع)'], ['dessen Auto', 'سيارته'],
  ['deren Buch', 'كتابه (لها)'], ['dessen Name', 'اسمه'], ['deren Kinder', 'أطفالها'], ['Pose', 'ملكية']
], [
  ['Der Mann, dessen Auto rot ist, ist mein Nachbar.', 'الرجل الذي سيارته حمراء هو جاري.'],
  ['Das Buch, dessen Titel fehlt, ist alt.', 'الكتاب الذي عنوانه مفقود قديم.'],
  ['Die Frau, deren Name Sara ist, ist meine Freundin.', 'المرأة التي اسمها سارة صديقتي.'],
  ['Das Haus, dessen Tür offen ist, ist leer.', 'المنزل الذي بابه مفتوح فارغ.']
], [
  ['Der Mann, ___ Auto rot ist, ist mein Nachbar.', ['dessen', 'der', 'dessen a'], 'dessen', 'Dessen للملكية (مذكر).'],
  ['"dessen" indicates:', ['possession', 'place', 'time'], 'possession', 'الملكية.'],
  ['Die Frau, ___ Name Sara ist, ist meine Freundin.', ['deren', 'dessen', 'der'], 'deren', 'Deren للملكية (مؤنث).'],
  ['"deren" is used for:', ['feminine/plural', 'masculine', 'neuter'], 'feminine/plural', 'للمؤنث والجمع.']
]),

L(22, 'Vermutungen (Präsens)', [
  ['muss sein', 'لا بد أن يكون'], ['kann nicht sein', 'لا يمكن أن يكون'], ['könnte sein', 'قد يكون'], ['vielleicht', 'ربما'],
  ['wahrscheinlich', 'على الأرجح'], ['sicher', 'بالتأكيد'], ['scheint', 'يبدو'], ['offensichtlich', 'من الواضح']
], [
  ['Er muss zu Hause sein, das Licht ist an.', 'لا بد أنه في المنزل، النور مضاء.'],
  ['Sie kann keine Ärztin sein, sie ist zu jung.', 'لا يمكن أن تكون طبيبة، إنها صغيرة جداً.'],
  ['Er könnte bei der Arbeit sein.', 'ربما يكون في العمل.'],
  ['Er scheint müde zu sein.', 'يبدو متعباً.']
], [
  ['Er ___ zu Hause sein, das Licht ist an.', ['muss', 'kann nicht', 'könnte'], 'muss', 'Muss = استنتاج قوي.'],
  ['Sie ___ Ärztin sein, sie ist zu jung.', ['kann nicht', 'muss', 'könnte'], 'kann nicht', 'Kann nicht = استنتاج نفي.'],
  ['"muss sein" means:', ['لا بد أن يكون', 'لا يمكن', 'ربما'], 'لا بد أن يكون', 'استنتاج قوي.'],
  ['"kann nicht sein" means:', ['لا يمكن أن يكون', 'لا بد أن', 'ربما'], 'لا يمكن أن يكون', 'استنتاج نفي.']
]),

L(23, 'Vermutungen (Vergangenheit)', [
  ['muss gemacht haben', 'لا بد أنه فعل'], ['kann nicht gemacht haben', 'لا يمكن أنه فعل'], ['könnte gemacht haben', 'ربما فعل'],
  ['vielleicht', 'ربما'], ['wahrscheinlich', 'على الأرجح'], ['sicher', 'بالتأكيد'], ['scheint gemacht zu haben', 'يبدو أنه فعل'],
  ['muss gewesen sein', 'لا بد أنه كان']
], [
  ['Er muss es vergessen haben.', 'لا بد أنه نسيه.'],
  ['Er kann das nicht gesagt haben.', 'لا يمكن أن يكون قد قال ذلك.'],
  ['Er könnte es vergessen haben.', 'ربما نسيه.'],
  ['Er muss krank gewesen sein.', 'لا بد أنه كان مريضاً.']
], [
  ['Er ___ es vergessen haben.', ['muss', 'kann nicht', 'würde'], 'muss', 'Muss + Partizip II + haben.'],
  ['Er ___ das gesagt haben.', ['kann nicht', 'muss', 'sollte'], 'kann nicht', 'Kann nicht + Partizip II + haben.'],
  ['"muss gemacht haben" means:', ['لا بد أنه فعل', 'لا يمكن أنه فعل', 'ربما'], 'لا بد أنه فعل', 'استنتاج ماضي.'],
  ['"könnte gemacht haben" means:', ['ربما فعل', 'لا بد أنه فعل', 'لا يمكن'], 'ربما فعل', 'احتمال ماضي.']
]),

L(24, 'Modalverben in der Vergangenheit', [
  ['hätte machen sollen', 'كان ينبغي'], ['hätte nicht machen sollen', 'ما كان ينبغي'], ['hätte machen können', 'كان بإمكانه'],
  ['hätte nicht machen können', 'ما كان بإمكانه'], ['hätte gemacht', 'كان سيفعل'], ['hätte nicht gemacht', 'ما كان سيفعل'],
  ['Bedauern', 'ندم'], ['Kritik', 'انتقاد'], ['Vergangenheit', 'ماضٍ'], ['Gelegenheit', 'فرصة']
], [
  ['Du hättest mehr lernen sollen.', 'كان ينبغي أن تدرس أكثر.'],
  ['Du hättest das nicht sagen sollen.', 'ما كان ينبغي أن تقول ذلك.'],
  ['Du hättest gewinnen können.', 'كان بإمكانك الفوز.'],
  ['Ich hätte dir geholfen, aber ich war beschäftigt.', 'كنت سأساعدك لكنني كنت مشغولاً.']
], [
  ['Du ___ mehr lernen sollen.', ['hättest', 'musst', 'solltest'], 'hättest', 'Hätte + Partizip II + sollen = نصيحة ماضية.'],
  ['Du ___ das nicht sagen sollen.', ['hättest', 'solltest', 'musst'], 'hättest', 'Hätte nicht + Partizip II + sollen = انتقاد.'],
  ['"hätte machen sollen" expresses:', ['Bedauern / Kritik', 'Fähigkeit', 'Erlaubnis'], 'Bedauern / Kritik', 'ندم/انتقاد.'],
  ['"hätte machen können" expresses:', ['Möglichkeit in der Vergangenheit', 'Pflicht', 'Gewohnheit'], 'Möglichkeit in der Vergangenheit', 'إمكانية ماضية.']
]),

L(25, 'früher / gewohnt sein / sich gewöhnen', [
  ['früher', 'في الماضي'], ['gewohnt sein', 'معتاد على'], ['sich gewöhnen an', 'يتعوّد على'], ['Gewohnheit', 'عادة'],
  ['Vergangenheit', 'ماضٍ'], ['jetzt', 'الآن'], ['allmählich', 'تدريجياً'], ['vertraut', 'مألوف']
], [
  ['Früher habe ich Tennis gespielt.', 'كنت ألعب التنس في الماضي.'],
  ['Ich bin gewohnt, früh aufzustehen.', 'أنا معتاد على الاستيقاظ مبكراً.'],
  ['Ich habe mich daran gewöhnt, hier zu leben.', 'تعوّدت على الحياة هنا.'],
  ['Sie ist gewohnt, unter Druck zu arbeiten.', 'هي معتادة على العمل تحت الضغط.']
], [
  ['___ habe ich Tennis gespielt.', ['Früher', 'Jetzt', 'Morgen'], 'Früher', 'Früher = في الماضي.'],
  ['Ich bin gewohnt, früh ___.', ['aufzustehen', 'aufstehen', 'aufstand'], 'aufzustehen', 'Gewohnt sein + zu + Infinitiv.'],
  ['"gewohnt sein" is followed by:', ['zu + Infinitiv', 'Infinitiv', 'dass'], 'zu + Infinitiv', 'Gewohnt sein + zu + Infinitiv.'],
  ['"früher" expresses:', ['Gewohnheit in der Vergangenheit', 'Gegenwart', 'Zukunft'], 'Gewohnheit in der Vergangenheit', 'عادة في الماضي.']
]),

L(26, 'Infinitiv mit zu: Verben 1', [
  ['genießen', 'يستمتع'], ['vermeiden', 'يتجنب'], ['vorschlagen', 'يقترح'], ['empfehlen', 'يوصي'],
  ['sich vorstellen', 'يتخيل'], ['aufhören', 'يتوقف'], ['anfangen', 'يبدأ'], ['beginnen', 'يبدأ'],
  ['versuchen', 'يحاول'], ['vergessen', 'ينسى']
], [
  ['Ich genieße es zu lesen.', 'أستمتع بالقراءة.'],
  ['Ich vermeide zu lügen.', 'أتجنب الكذب.'],
  ['Ich schlage vor zu gehen.', 'أقترح الذهاب.'],
  ['Er hat aufgehört zu rauchen.', 'توقف عن التدخين.']
], [
  ['Ich vermeide ___', ['zu lügen', 'lügen', 'lüge'], 'zu lügen', 'Vermeiden + zu + Infinitiv.'],
  ['Er hat aufgehört ___ rauchen.', ['zu', 'mit', 'von'], 'zu', 'Aufhören + zu + Infinitiv.'],
  ['"vorschlagen" is followed by:', ['zu + Infinitiv', 'dass + Satz', 'Infinitiv'], 'zu + Infinitiv', 'Vorschlagen + zu + Infinitiv.'],
  ['"versuchen" is followed by:', ['zu + Infinitiv', 'Infinitiv', 'dass'], 'zu + Infinitiv', 'Versuchen + zu + Infinitiv.']
]),

L(27, 'Infinitiv mit zu: Verben 2', [
  ['entscheiden', 'يقرر'], ['hoffen', 'يأمل'], ['planen', 'يخطط'], ['versprechen', 'يوعد'],
  ['akzeptieren', 'يوافق'], ['sich weigern', 'يرفض'], ['anbieten', 'يعرض'], ['wollen', 'يريد'],
  ['brauchen', 'يحتاج'], ['schaffen', 'يتمكن من']
], [
  ['Ich habe entschieden zu gehen.', 'قررت أن أذهب.'],
  ['Ich hoffe, dich zu sehen.', 'أتمنى أن أراك.'],
  ['Er hat versprochen, mir zu helfen.', 'وعد بأن يساعدني.'],
  ['Er weigerte sich zu gehen.', 'رفض أن يذهب.']
], [
  ['Ich habe entschieden ___ gehen.', ['zu', 'für', 'an'], 'zu', 'Entscheiden + zu + Infinitiv.'],
  ['Er hat versprochen, mir ___ helfen.', ['zu', 'für', 'an'], 'zu', 'Versprechen + zu + Infinitiv.'],
  ['"hoffen" is followed by:', ['zu + Infinitiv', 'Infinitiv', 'dass'], 'zu + Infinitiv', 'Hoffen + zu + Infinitiv.'],
  ['"sich weigern" is followed by:', ['zu + Infinitiv', 'Infinitiv', 'dass'], 'zu + Infinitiv', 'Sich weigern + zu + Infinitiv.']
]),

L(28, 'Infinitiv mit zu: Bedeutungswechsel', [
  ['sich erinnern', 'يتذكر'], ['vergessen', 'ينسى'], ['aufhören', 'يتوقف عن'], ['versuchen', 'يحاول / يجرب'],
  ['bedauern', 'يندم على'], ['bedeuten', 'يعني'], ['brauchen', 'يحتاج'], ['weiter', 'يستمر']
], [
  ['Ich habe daran gedacht, die Tür zu schließen.', 'تذكرت أن أغلق الباب.'],
  ['Ich erinnere mich daran, die Tür geschlossen zu haben.', 'أتذكر إغلاق الباب.'],
  ['Nach dem Streit hat er aufgehört, ständig Nachrichten zu schicken.', 'بعد الخلاف توقف عن إرسال الرسائل باستمرار.'],
  ['Er hat angehalten, um zu rauchen.', 'توقف ليدخن سيجارة.']
], [
  ['Ich erinnere mich daran, die Tür ___ zu haben.', ['geschlossen', 'schließen', 'schloss'], 'geschlossen', 'Erinnern + Partizip II + zu haben = يتذكر حدثاً ماضياً.'],
  ['Which infinitive construction follows «aufhören» when describing the end of an activity?', ['zu', 'mit', 'von'], 'zu', 'Aufhören + zu + Infinitiv = يتوقف عن.'],
  ['Er hat angehalten, ___ rauchen.', ['um zu', 'zu', 'zu dem'], 'um zu', 'Um zu = لـ (هدف).'],
  ['"bedauern + zu + Infinitiv" means:', ['يندم على', 'يحاول', 'يتوقف'], 'يندم على', 'ندم على.']
]),

L(29, 'Kausativ: etwas machen lassen', [
  ['machen lassen', 'يُرتب لفعل شيء'], ['schneiden lassen', 'يقص'], ['reparieren lassen', 'يصلح'], ['streichen lassen', 'يدهن'],
  ['Wartung', 'صيانة'], ['organisieren', 'يرتب'], ['engagieren', 'يستأجر'], ['reparieren', 'يصلح'],
  ['erledigt', 'منتهٍ'], ['lassen', 'يدع']
], [
  ['Ich habe mir die Haare schneiden lassen.', 'قصصت شعري.'],
  ['Ich habe mein Auto reparieren lassen.', 'أصلحت سيارتي.'],
  ['Ich habe das Haus streichen lassen.', 'دهنت منزلي.'],
  ['Ich lasse den Garten reinigen.', 'أنظف الحديقة (عبر شخص آخر).']
], [
  ['Ich habe mir die Haare ___ lassen.', ['schneiden', 'geschnitten', 'schneide'], 'schneiden', 'Kausativ: haben + Partizip II + lassen (lassen في النهاية كـ Infinitiv).'],
  ['Ich habe mein Auto reparieren ___', ['lassen', 'gelassen', 'lasse'], 'lassen', 'Kausativ: lassen في النهاية.'],
  ['Causative structure:', ['etwas + Partizip II + lassen', 'etwas + lassen + Partizip II', 'lassen + Partizip II'], 'etwas + Partizip II + lassen', 'التركيب الصحيح.'],
  ['It means:', ['arrange for something to be done', 'do something yourself', 'refuse to do'], 'arrange for something to be done', 'ترتيب فعل شيء.']
]),

L(30, 'Fragen: Subjekt vs. Objekt', [
  ['wer', 'من'], ['was', 'ماذا'], ['Subjektfrage', 'سؤال الفاعل'], ['Objektfrage', 'سؤال المفعول'],
  ['wen', 'من (مفعول)'], ['wem', 'لمن'], ['Hilfsverb', 'فعل مساعد'], ['Fragewort', 'أداة استفهام']
], [
  ['Wer hat angerufen?', 'من اتصل؟'],
  ['Wen hast du angerufen?', 'من اتصلت به؟'],
  ['Was ist passiert?', 'ماذا حدث؟'],
  ['Was hast du gemacht?', 'ماذا فعلت؟']
], [
  ['___ hat angerufen?', ['Wer', 'Wen', 'Wem'], 'Wer', 'سؤال فاعل بدون مساعد.'],
  ['___ hast du angerufen?', ['Wen', 'Wer', 'Wem'], 'Wen', 'سؤال مفعول (Akkusativ).'],
  ['Subjektfragen don’t use:', ['Hilfsverb', 'Fragewort', 'Verb'], 'Hilfsverb', 'لا تستخدم المساعد.'],
  ['Objektfragen use:', ['Hilfsverb', 'no Hilfsverb', 'dass'], 'Hilfsverb', 'تستخدم المساعد.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_B1.push(

L(31, 'Frageanhängsel (Question tags)', [
  ['nicht wahr?', 'أليس كذلك؟'], ['oder?', 'أليس كذلك؟'], ['stimmt\'s?', 'صحيح؟'], ['gell?', 'أليس كذلك؟'],
  ['oder nicht?', 'أم لا؟'], ['ja?', 'صحيح؟'], ['richtig?', 'صحيح؟'], ['nicht?', 'أليس كذلك؟']
], [
  ['Du bist Student, nicht wahr?', 'أنت طالب، أليس كذلك؟'],
  ['Sie ist Lehrerin, oder?', 'هي معلمة، أليس كذلك؟'],
  ['Du magst keinen Kaffee, oder?', 'لا تحب القهوة، أليس كذلك؟'],
  ['Er ist nicht gekommen, stimmt\'s?', 'هو لم يأتِ، صحيح؟']
], [
  ['Du bist Student, ___?', ['nicht wahr?', 'bist du?', 'ja?'], 'nicht wahr?', 'Tag مع الجملة الإيجابية.'],
  ['Du bist nicht müde, ___?', ['oder?', 'bist du?', 'nicht wahr?'], 'oder?', 'Tag للتأكيد.'],
  ['Question tags use:', ['nicht wahr? / oder?', 'nichts', 'ja'], 'nicht wahr? / oder?', 'Nicht wahr? / oder?'],
  ['Positiver Satz →', ['Tag mit Frage', 'negativer Tag', 'kein Tag'], 'Tag mit Frage', 'Nicht wahr? / oder? للتأكيد.']
]),

L(32, 'Artikel (fortgeschritten)', [
  ['der', 'أداة تعريف مذكر'], ['die', 'أداة تعريف مؤنث'], ['das', 'أداة تعريف محايد'], ['ein', 'أداة تنكير مذكر/محايد'],
  ['eine', 'أداة تنكير مؤنث'], ['einen', 'أداة تنكير Akkusativ مذكر'], ['bestimmt', 'محدد'], ['unbestimmt', 'غير محدد']
], [
  ['Ich sah einen Hund. Der Hund war groß.', 'رأيت كلباً. الكلب كان كبيراً.'],
  ['Die Sonne scheint.', 'الشمس مشرقة.'],
  ['Ich liebe Musik.', 'أحب الموسيقى.'],
  ['Er ist der Beste.', 'هو الأفضل.']
], [
  ['Ich sah ___ Hund.', ['einen', 'eine', 'ein'], 'einen', 'Akkusativ مذكر = einen.'],
  ['___ Sonne scheint.', ['Die', 'Ein', 'Eine'], 'Die', 'فريد = die.'],
  ['We use "die" for:', ['specific / unique', 'general', 'first mention'], 'specific / unique', 'المحدد/الفريد.'],
  ['Zero article is used with:', ['general plural / uncountable', 'specific', 'unique'], 'general plural / uncountable', 'الجمع العام/غير المعدود.']
]),

L(33, 'Quantoren (fortgeschritten)', [
  ['beide', 'كلا'], ['einige', 'بعض'], ['keiner', 'لا هذا ولا ذاك'], ['alle', 'كل'],
  ['jeder', 'كل واحد'], ['viele', 'كثير'], ['wenige', 'قليل'], ['mehrere', 'عدة']
], [
  ['Beide Teams haben gewonnen.', 'كلا الفريقين فاز.'],
  ['Keiner von ihnen kam.', 'لا أحد منهم جاء.'],
  ['Jeder Student muss lesen.', 'كل طالب يجب أن يقرأ.'],
  ['Einige Studenten sind gekommen.', 'بعض الطلاب جاءوا.']
], [
  ['___ Teams haben gewonnen.', ['Beide', 'Alle', 'Einige'], 'Beide', 'Beide للاثنين.'],
  ['___ von ihnen kam.', ['Keiner', 'Jeder', 'Beide'], 'Keiner', 'Keiner = لا أحد.'],
  ['"beide" is used for:', ['اثنين', 'أكثر من اثنين', 'واحد'], 'اثنين', 'للاثنين.'],
  ['"keiner" means:', ['لا هذا ولا ذاك', 'كلاهما', 'أحدهما'], 'لا هذا ولا ذاك', 'لا هذا ولا ذاك.']
]),

L(34, 'so / solch / zu / genug', [
  ['so...dass', 'لدرجة أن'], ['solch...dass', 'لدرجة أن'], ['zu...um zu', 'أكثر من اللازم لـ'], ['genug', 'بما يكفي لـ'],
  ['so viel', 'كثير جداً'], ['so viele', 'عدد كبير جداً'], ['solch ein', 'مثل هذا'], ['zu viel', 'كثير جداً'],
  ['zu viele', 'عدد كبير جداً'], ['zu wenig', 'قليل جداً']
], [
  ['Es war so heiß, dass wir nicht rausgingen.', 'كان الجو حاراً جداً لدرجة أننا لم نخرج.'],
  ['Es war ein so schöner Tag, dass wir rausgingen.', 'كان يوماً جميلاً لدرجة أننا خرجنا.'],
  ['Er ist zu jung zum Fahren.', 'هو صغير جداً على القيادة.'],
  ['Er ist alt genug zum Fahren.', 'هو كبير بما يكفي للقيادة.']
], [
  ['Es war ___ heiß, dass wir nicht rausgingen.', ['so', 'solch', 'zu'], 'so', 'So + صفة + dass.'],
  ['Es war ein ___ schöner Tag, dass wir rausgingen.', ['so', 'solch', 'zu'], 'so', 'So + صفة + اسم.'],
  ['"zu" + adjective + "um zu":', ['zu jung, um zu fahren', 'zu jung für fahren', 'zu jung zum Fahren'], 'zu jung, um zu fahren', 'التركيب الصحيح.'],
  ['"genug" comes:', ['after adjective', 'before adjective', 'before verb'], 'after adjective', 'بعد الصفة.']
]),

L(35, 'Konnektoren: Gegensatz', [
  ['obwohl', 'رغم أن'], ['trotzdem', 'رغم ذلك'], ['jedoch', 'لكن'], ['dennoch', 'ومع ذلك'],
  ['während', 'بينما'], ['aber', 'لكن'], ['trotz', 'على الرغم من'], ['im Gegensatz dazu', 'على النقيض']
], [
  ['Obwohl er müde ist, arbeitet er.', 'رغم أنه متعب، فهو يعمل.'],
  ['Trotz der Müdigkeit arbeitet er.', 'رغم التعب، فهو يعمل.'],
  ['Es ist kalt; jedoch ist er rausgegangen.', 'الجو بارد، لكنه خرج.'],
  ['Ich mag Tee, während sie Kaffee bevorzugt.', 'أحب الشاي بينما تفضل هي القهوة.']
], [
  ['___ er müde ist, arbeitet er.', ['Obwohl', 'Trotz', 'Trotzdem'], 'Obwohl', 'Obwohl + جملة.'],
  ['___ der Müdigkeit arbeitet er.', ['Trotz', 'Obwohl', 'Trotzdem'], 'Trotz', 'Trotz + Genitiv.'],
  ['"trotz" is followed by:', ['Genitiv', 'Dativ', 'Akkusativ'], 'Genitiv', 'Trotz + Genitiv.'],
  ['"jedoch" is a:', ['Konjunktionaladverb', 'Präposition', 'Konjunktion'], 'Konjunktionaladverb', 'ظرف ربط.']
]),

L(36, 'Konnektoren: Ursache und Folge', [
  ['weil', 'لأن'], ['da', 'بما أن'], ['deshalb', 'لذلك'], ['deswegen', 'لهذا السبب'],
  ['wegen', 'بسبب'], ['aufgrund', 'بسبب'], ['infolgedessen', 'نتيجة لذلك'], ['aus diesem Grund', 'لهذا السبب']
], [
  ['Ich war spät, weil der Bus spät war.', 'تأخرت لأن الباص كان متأخراً.'],
  ['Es regnete stark; deshalb gingen wir nicht raus.', 'كان المطر غزيراً، لذلك لم نخرج.'],
  ['Wegen des Wetters wurde die Reise abgesagt.', 'بسبب الطقس، ألغي الرحلة.'],
  ['Ich war müde, aus diesem Grund schlief ich.', 'كنت متعباً، لهذا السبب نمت.']
], [
  ['Ich war spät, ___ der Bus spät war.', ['weil', 'wegen', 'deshalb'], 'weil', 'Weil + جملة.'],
  ['___ des Wetters wurde die Reise abgesagt.', ['Wegen', 'Weil', 'Deshalb'], 'Wegen', 'Wegen + Genitiv.'],
  ['"deshalb" means:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'لذلك.'],
  ['"wegen" is followed by:', ['Genitiv', 'Dativ', 'Akkusativ'], 'Genitiv', 'Genitiv.']
]),

L(37, 'Konnektoren: Zweck und Ergebnis', [
  ['um...zu', 'لكي'], ['damit', 'لكي'], ['zu', 'لـ'], ['für', 'لـ'],
  ['sodass', 'بحيث'], ['so dass', 'بحيث'], ['deshalb', 'لذلك'], ['mit dem Ziel', 'بهدف']
], [
  ['Ich lerne, um zu bestehen.', 'أدرس لأنجح.'],
  ['Ich lerne, damit ich bestehe.', 'أدرس لكي أنجح.'],
  ['Ich bin hier, um zu lernen.', 'أنا هنا للتعلم.']
], [
  ['Ich lerne, ___ zu bestehen.', ['um', 'damit', 'für'], 'um', 'Um + zu + Infinitiv.'],
  ['Ich lerne, ___ ich bestehe.', ['damit', 'um', 'zu'], 'damit', 'Damit + جملة.'],
  ['"um zu" is followed by:', ['Infinitiv', 'dass + Satz', 'Nomen'], 'Infinitiv', 'Um + zu + Infinitiv.'],
  ['"damit" is followed by:', ['Satz', 'Infinitiv', 'Nomen'], 'Satz', 'Damit + جملة.']
]),

L(38, 'Inversion', [
  ['nie', 'أبداً'], ['selten', 'نادراً'], ['kaum', 'بالكاد'], ['sobald', 'ما إن'],
  ['nicht nur', 'ليس فقط'], ['unter keinen Umständen', 'تحت أي ظرف'], ['auf keinen Fall', 'لأي سبب'], ['niemals', 'أبداً']
], [
  ['Nie habe ich so etwas gesehen.', 'لم أرَ شيئاً كهذا من قبل.'],
  ['Selten gehe ich dorthin.', 'نادراً ما أذهب إلى هناك.'],
  ['Nicht nur ist er intelligent, sondern auch fleißig.', 'ليس فقط هو ذكي، بل أيضاً مجتهد.']
], [
  ['Nie ___ ich so etwas gesehen.', ['habe', 'habe ich', 'ich habe'], 'habe', 'بعد Nie نقلب: Verb + Subjekt.'],
  ['Selten ___ ich dorthin.', ['gehe', 'gehe ich', 'ich gehe'], 'gehe', 'بعد Selten نقلب.'],
  ['Inversion means:', ['Verb vor Subjekt', 'Subjekt vor Verb', 'kein Subjekt'], 'Verb vor Subjekt', 'الفعل قبل الفاعل.'],
  ['After "nie" at the beginning:', ['invert Verb/Subjekt', 'normal order', 'no inversion'], 'invert Verb/Subjekt', 'نقلب.']
]),

L(39, 'Spaltsätze (Cleft sentences)', [
  ['Es ist...der', 'إنه...الذي'], ['Es war...der', 'كان...الذي'], ['Was...ist', 'ما...هو'], ['Was ich brauche, ist', 'ما أحتاجه هو'],
  ['Es ist weil', 'إنه بسبب'], ['Der Grund ist', 'السبب هو'], ['Alles was ich will', 'كل ما أريده'], ['Die Sache, die', 'الشيء الذي']
], [
  ['Was ich brauche, ist Geld.', 'ما أحتاجه هو المال.'],
  ['Es war Ahmed, der angerufen hat.', 'كان أحمد هو من اتصل.'],
  ['Es war 1990, als es passierte.', 'كان ذلك في عام 1990.'],
  ['Alles was ich will, ist Frieden.', 'كل ما أريده هو السلام.']
], [
  ['___ ich brauche, ist Geld.', ['Was', 'Dass', 'Es'], 'Was', 'Was ich brauche, ist…'],
  ['Es war Ahmed, ___ angerufen hat.', ['der', 'die', 'das'], 'der', 'Es war… der للأشخاص.'],
  ['Cleft sentences emphasize:', ['part of sentence', 'whole sentence', 'nothing'], 'part of sentence', 'جزءاً من الجملة.'],
  ['"Was ich brauche, ist":', ['structure of cleft', 'question', 'negative'], 'structure of cleft', 'تركيب مشقوق.']
]),

L(40, 'Ellipse und Ersatz (Ich auch / Ich nicht)', [
  ['Ich auch', 'وأنا أيضاً'], ['Ich nicht', 'وأنا لا'], ['Ich auch nicht', 'وأنا أيضاً (نفي)'], ['Ich schon', 'أنا نعم'],
  ['ich ebenfalls nicht', 'وأنا كذلك لا'], ['So ist es', 'هكذا هو'], ['Das stimmt', 'هذا صحيح'], ['Das stimmt nicht', 'هذا غير صحيح']
], [
  ['Ich mag Kaffee. - Ich auch.', 'أحب القهوة. - وأنا أيضاً.'],
  ['Ich mag keinen Tee. - Ich auch nicht.', 'لا أحب الشاي. - وأنا أيضاً.'],
  ['Ich bin müde. - Ich auch.', 'أنا متعب. - وأنا أيضاً.'],
  ['Ich kann nicht schwimmen. - Ich auch nicht.', 'لا أستطيع السباحة. - وأنا أيضاً.']
], [
  ['Ich mag Kaffee. - ___ auch.', ['Ich', 'Mich', 'Mir'], 'Ich', 'Ich auch للإثبات.'],
  ['Ich mag keinen Tee. - Ich auch ___', ['nicht', 'nein', 'kein'], 'nicht', 'Ich auch nicht للنفي.'],
  ['"Ich auch" means:', ['وأنا أيضاً', 'أنا لا', 'ربما'], 'وأنا أيضاً', 'اتفاق إيجابي.'],
  ['"Ich auch nicht" means:', ['وأنا أيضاً (نفي)', 'وأنا أيضاً (إيجاب)', 'لا أعرف'], 'وأنا أيضاً (نفي)', 'اتفاق نفي.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_B1.push(

L(41, 'Beruf und Arbeitsleben', [
  ['Karriere', 'مسار مهني'], ['Beruf', 'مهنة'], ['Beförderung', 'ترقية'], ['Kündigung', 'استقالة'],
  ['Gehalt', 'راتب'], ['Leistungen', 'مزايا'], ['Frist', 'موعد نهائي'], ['Kollege', 'زميل'],
  ['Angestellter', 'موظف'], ['Arbeitgeber', 'صاحب العمل']
], [
  ['Ich möchte meine Karriere verbessern.', 'أريد تحسين مسيرتي المهنية.'],
  ['Ich habe eine Beförderung bekommen.', 'حصلت على ترقية.'],
  ['Ich habe gekündigt.', 'قدمت استقالتي.'],
  ['Das Gehalt ist gut und die Leistungen sind besser.', 'الراتب جيد والمزايا أفضل.']
], [
  ['Er hat eine ___ bekommen.', ['Beförderung', 'Kündigung', 'Frist'], 'Beförderung', 'ترقية.'],
  ['Er hat ___', ['gekündigt', 'befördert', 'gearbeitet'], 'gekündigt', 'استقال.'],
  ['"Karriere" means:', ['مسار مهني', 'وظيفة', 'راتب'], 'مسار مهني', 'المسار المهني.'],
  ['"Leistungen" means:', ['مزايا', 'رواتب', 'خصومات'], 'مزايا', 'المزايا.']
]),

L(42, 'Vorstellungsgespräche', [
  ['Lebenslauf', 'سيرة ذاتية'], ['Anschreiben', 'خطاب تقديم'], ['Referenz', 'توصية'], ['Kandidat', 'مرشح'],
  ['Qualifikation', 'مؤهل'], ['Erfahrung', 'خبرة'], ['Stärken', 'نقاط قوة'], ['Schwächen', 'نقاط ضعف'],
  ['Gehaltsvorstellungen', 'توقعات الراتب'], ['einstellen', 'يوظف']
], [
  ['Ich habe meinen Lebenslauf geschickt.', 'أرسلت سيرتي الذاتية.'],
  ['Ich brauche ein Anschreiben.', 'أحتاج خطاب تقديم.'],
  ['Was sind Ihre Gehaltsvorstellungen?', 'ما هي توقعاتك للراتب؟'],
  ['Was sind Ihre Stärken und Schwächen?', 'ما هي نقاط قوتك وضعفك؟']
], [
  ['Ich habe meinen ___ geschickt.', ['Lebenslauf', 'Referenz', 'Kandidat'], 'Lebenslauf', 'السيرة الذاتية.'],
  ['A person applying for a job:', ['Kandidat', 'Arbeitgeber', 'Referenz'], 'Kandidat', 'المرشح.'],
  ['"Referenz" means:', ['توصية', 'سيرة', 'مقابلة'], 'توصية', 'التوصية.'],
  ['"Gehaltsvorstellungen":', ['توقعات الراتب', 'الراتب الحالي', 'مزايا'], 'توقعات الراتب', 'توقعات الراتب.']
]),

L(43, 'Bildung und Lernen', [
  ['Lehrplan', 'منهج'], ['Stundenplan', 'جدول'], ['Vorlesung', 'محاضرة'], ['Seminar', 'ندوة'],
  ['Tutorium', 'درس تعليمي'], ['Hausarbeit', 'تكليف'], ['Frist', 'موعد نهائي'], ['Note', 'درجة'],
  ['Zertifikat', 'شهادة'], ['Abschluss', 'مؤهل']
], [
  ['Der Lehrplan ist dieses Jahr schwierig.', 'المنهج صعب هذا العام.'],
  ['Ich habe morgen eine Vorlesung.', 'لدي محاضرة غداً.'],
  ['Ich habe die Hausarbeit vor der Frist abgegeben.', 'سلمت التكليف قبل الموعد النهائي.'],
  ['Ich habe ein Zertifikat bekommen.', 'حصلت على شهادة.']
], [
  ['Der ___ ist schwierig.', ['Lehrplan', 'Vorlesung', 'Note'], 'Lehrplan', 'المنهج.'],
  ['Ich habe morgen eine ___', ['Vorlesung', 'Zertifikat', 'Frist'], 'Vorlesung', 'المحاضرة.'],
  ['"Frist" means:', ['موعد نهائي', 'محاضرة', 'درجة'], 'موعد نهائي', 'الموعد النهائي.'],
  ['"Abschluss" means:', ['مؤهل', 'شهادة', 'منهج'], 'مؤهل', 'المؤهل.']
]),

L(44, 'Universitätsleben', [
  ['Campus', 'حرم جامعي'], ['Wohnheim', 'سكن جامعي'], ['Fakultät', 'كلية'], ['Semester', 'فصل دراسي'],
  ['Stipendium', 'منحة'], ['Studiengebühren', 'رسوم دراسية'], ['Abschluss', 'تخرج'], ['Alumnus', 'خريج'],
  ['Studentenvertretung', 'اتحاد الطلاب'], ['Professor', 'أستاذ جامعي']
], [
  ['Der Campus ist groß.', 'الحرم الجامعي كبير.'],
  ['Ich wohne im Wohnheim.', 'أعيش في السكن الجامعي.'],
  ['Ich habe ein Stipendium bekommen.', 'حصلت على منحة دراسية.'],
  ['Der Abschluss ist im Juni.', 'التخرج في يونيو.']
], [
  ['Ich wohne im ___', ['Wohnheim', 'Campus', 'Fakultät'], 'Wohnheim', 'السكن الجامعي.'],
  ['Ich habe ein ___ bekommen.', ['Stipendium', 'Studiengebühren', 'Abschluss'], 'Stipendium', 'المنحة.'],
  ['"Studiengebühren" means:', ['رسوم دراسية', 'منحة', 'فصل'], 'رسوم دراسية', 'الرسوم.'],
  ['"Campus" means:', ['حرم جامعي', 'سكن', 'كلية'], 'حرم جامعي', 'الحرم الجامعي.']
]),

L(45, 'Gesundheit und Fitness', [
  ['Fitness', 'لياقة'], ['Training', 'تمرين'], ['Fitnessstudio', 'نادٍ رياضي'], ['Übung', 'تمرين'],
  ['Muskel', 'عضلة'], ['Ausdauer', 'تحمل'], ['Verletzung', 'إصابة'], ['Aufwärmen', 'إحماء'],
  ['dehnen', 'يتمدد'], ['Trainer', 'مدرب']
], [
  ['Ich gehe jeden Tag ins Fitnessstudio.', 'أذهب إلى النادي كل يوم.'],
  ['Ich brauche ein Training.', 'أحتاج لتمرين.'],
  ['Ich habe mich beim Spiel verletzt.', 'أصبت في المباراة.'],
  ['Aufwärmen ist wichtig.', 'الإحماء مهم.']
], [
  ['Ich gehe ins ___', ['Fitnessstudio', 'Fitness', 'Muskel'], 'Fitnessstudio', 'النادي.'],
  ['Ich habe mich ___', ['verletzt', 'trainiert', 'gedehnt'], 'verletzt', 'أصبت.'],
  ['"Ausdauer" means:', ['تحمل', 'عضلة', 'إحماء'], 'تحمل', 'التحمل.'],
  ['"Training" means:', ['تمرين', 'عضلة', 'نادٍ'], 'تمرين', 'التمرين.']
]),

L(46, 'Ernährung', [
  ['Ernährung', 'تغذية'], ['Diät', 'نظام غذائي'], ['Kalorien', 'سعرات حرارية'], ['Protein', 'بروتين'],
  ['Kohlenhydrate', 'كربوهيدرات'], ['Vitamine', 'فيتامينات'], ['ausgewogene Ernährung', 'نظام متوازن'],
  ['Junkfood', 'طعام غير صحي'], ['Bio', 'عضوي'], ['vegetarisch', 'نباتي']
], [
  ['Du brauchst eine ausgewogene Ernährung.', 'تحتاج نظاماً غذائياً متوازناً.'],
  ['Wie viele Kalorien?', 'كم عدد السعرات؟'],
  ['Protein ist wichtig für Muskeln.', 'البروتين مهم للعضلات.'],
  ['Gesundes Essen ist besser.', 'الأكل الصحي أفضل.']
], [
  ['Du brauchst eine ___ Ernährung.', ['ausgewogene', 'Kalorien', 'Protein'], 'ausgewogene', 'النظام المتوازن.'],
  ['Protein ist wichtig für ___.', ['Muskeln', 'Kalorien', 'Vitamine'], 'Muskeln', 'العضلات.'],
  ['"Kalorien" means:', ['سعرات حرارية', 'بروتين', 'فيتامينات'], 'سعرات حرارية', 'السعرات.'],
  ['"vegetarisch" means:', ['نباتي', 'لحوم', 'عضوي'], 'نباتي', 'نباتي.']
]),

L(47, 'Schlaf und Erholung', [
  ['Schlaflosigkeit', 'أرق'], ['Nickerchen', 'قيلولة'], ['Schlafentzug', 'حرمان من النوم'], ['Schlafenszeit', 'وقت النوم'],
  ['Wecker', 'منبه'], ['erschöpft', 'منهك'], ['erfrischen', 'ينعش'], ['Ruhe', 'راحة'],
  ['Traum', 'حلم'], ['schnarchen', 'يشخر']
], [
  ['Ich leide an Schlaflosigkeit.', 'أعاني من الأرق.'],
  ['Ich mache ein kurzes Nickerchen.', 'آخذ قيلولة قصيرة.'],
  ['Ich bin erschöpft.', 'أنا منهك.'],
  ['Ich brauche Ruhe.', 'أحتاج للراحة.']
], [
  ['Ich leide an ___', ['Schlaflosigkeit', 'Nickerchen', 'Wecker'], 'Schlaflosigkeit', 'الأرق.'],
  ['Ich mache ein kurzes ___', ['Nickerchen', 'Traum', 'Ruhe'], 'Nickerchen', 'قيلولة.'],
  ['"erschöpft" means:', ['منهك', 'منعش', 'نائم'], 'منهك', 'منهك.'],
  ['"erfrischen" means:', ['ينعش', 'ينام', 'يحلم'], 'ينعش', 'ينعش.']
]),

L(48, 'Stress und psychische Gesundheit', [
  ['Stress', 'توتر'], ['Angst', 'قلق'], ['Depression', 'اكتئاب'], ['Therapie', 'علاج'],
  ['sich entspannen', 'يسترخي'], ['Meditation', 'تأمل'], ['Wohlbefinden', 'رفاهية'], ['bewältigen', 'يتعامل'],
  ['Druck', 'ضغط'], ['Unterstützung', 'دعم']
], [
  ['Ich leide an Stress.', 'أعاني من التوتر.'],
  ['Ich muss mich entspannen.', 'أحتاج للاسترخاء.'],
  ['Meditation hilft.', 'التأمل يساعد.'],
  ['Psychische Gesundheit ist wichtig.', 'الصحة النفسية مهمة.']
], [
  ['Which noun completes this sentence about experiencing stress?', ['Stress', 'Unterstützung', 'Therapie'], 'Stress', 'التوتر.'],
  ['___ hilft.', ['Meditation', 'Druck', 'Angst'], 'Meditation', 'التأمل.'],
  ['"Angst" means:', ['قلق', 'توتر', 'اكتئاب'], 'قلق', 'القلق.'],
  ['"bewältigen" means:', ['يتعامل', 'يسترخي', 'ينام'], 'يتعامل', 'يتعامل.']
]),

L(49, 'Umwelt und Klima', [
  ['Klimawandel', 'تغير المناخ'], ['globale Erwärmung', 'الاحتباس الحراري'], ['Treibhauseffekt', 'تأثير الدفيئة'],
  ['CO2-Fußabdruck', 'بصمة كربونية'], ['Emission', 'انبعاث'], ['nachhaltig', 'مستدام'],
  ['erneuerbar', 'متجدد'], ['Abholzung', 'إزالة الغابات'], ['Ökosystem', 'نظام بيئي'], ['Biodiversität', 'تنوع حيوي']
], [
  ['Der Klimawandel ist ein großes Problem.', 'تغير المناخ مشكلة كبيرة.'],
  ['Wir müssen die Emissionen reduzieren.', 'يجب تقليل الانبعاثات.'],
  ['Erneuerbare Energie ist wichtig.', 'الطاقة المتجددة مهمة.'],
  ['Abholzung ist gefährlich.', 'إزالة الغابات خطيرة.']
], [
  ['___ Wandel ist ein Problem.', ['Der Klima', 'Die Fußabdruck', 'Der Treibhaus'], 'Der Klima', 'تغير المناخ.'],
  ['Wir müssen die ___ reduzieren.', ['Emissionen', 'Ökosysteme', 'Fußabdrücke'], 'Emissionen', 'الانبعاثات.'],
  ['"nachhaltig" means:', ['مستدام', 'متجدد', 'خطير'], 'مستدام', 'مستدام.'],
  ['"Biodiversität" means:', ['تنوع حيوي', 'انبعاث', 'غابات'], 'تنوع حيوي', 'التنوع الحيوي.']
]),

L(50, 'Verschmutzung und Recycling', [
  ['Verschmutzung', 'تلوث'], ['Abfall', 'نفايات'], ['recyceln', 'يعيد التدوير'], ['wiederverwenden', 'يعيد الاستخدام'],
  ['reduzieren', 'يقلل'], ['Deponie', 'مكب نفايات'], ['Plastik', 'بلاستيك'], ['giftig', 'سام'],
  ['verschmutzen', 'يلوث'], ['entsorgen', 'يتخلص']
], [
  ['Die Verschmutzung nimmt zu.', 'التلوث يزداد.'],
  ['Wir sollten recyceln.', 'يجب إعادة التدوير.'],
  ['Plastik ist gefährlich.', 'البلاستيك خطر.'],
  ['Entsorge Abfall richtig.', 'تخلص من النفايات بشكل صحيح.']
], [
  ['Wir sollten ___', ['recyceln', 'verschmutzen', 'entsorgen'], 'recyceln', 'إعادة التدوير.'],
  ['___ ist gefährlich.', ['Plastik', 'Abfall', 'Recyceln'], 'Plastik', 'البلاستيك.'],
  ['"giftig" means:', ['سام', 'آمن', 'نظيف'], 'سام', 'سام.'],
  ['"Deponie" means:', ['مكب نفايات', 'مصنع', 'حديقة'], 'مكب نفايات', 'مكب النفايات.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_B1.push(

L(51, 'Erneuerbare Energie', [
  ['Solar', 'شمسي'], ['Wind', 'رياح'], ['Wasser', 'مائي'], ['geothermisch', 'حراري أرضي'],
  ['erneuerbar', 'متجدد'], ['nachhaltig', 'مستدام'], ['fossiler Brennstoff', 'وقود أحفوري'], ['Kohlenstoff', 'كربون'],
  ['Emission', 'انبعاث'], ['Quelle', 'مصدر']
], [
  ['Solarenergie ist sauber.', 'الطاقة الشمسية نظيفة.'],
  ['Windkraft ist erneuerbar.', 'طاقة الرياح متجددة.'],
  ['Wir sollten fossile Brennstoffe aufgeben.', 'يجب التوقف عن الوقود الأحفوري.'],
  ['Wir können erneuerbare Quellen nutzen.', 'يمكن استخدام مصادر متجددة.']
], [
  ['___ Energie ist sauber.', ['Solarenergie', 'Fossil', 'Kohlenstoff'], 'Solarenergie', 'الشمسية.'],
  ['Windkraft ist ___', ['erneuerbar', 'fossil', 'giftig'], 'erneuerbar', 'متجددة.'],
  ['"fossiler Brennstoff" means:', ['وقود أحفوري', 'طاقة شمسية', 'رياح'], 'وقود أحفوري', 'الوقود الأحفوري.'],
  ['"Emission" means:', ['انبعاثات', 'مصادر', 'كربون'], 'انبعاثات', 'الانبعاثات.']
]),

L(52, 'Technologie und Innovation', [
  ['Innovation', 'ابتكار'], ['Erfindung', 'اختراع'], ['Durchbruch', 'اختراق'], ['Gerät', 'أداة'],
  ['Vorrichtung', 'جهاز'], ['Hochtechnologie', 'عالي التقنية'], ['Aktualisierung', 'ترقية'], ['veraltet', 'متقادم'],
  ['bahnbrechend', 'رائد'], ['Prototyp', 'نموذج أولي']
], [
  ['Das ist bahnbrechende Technologie.', 'هذه تقنية رائدة.'],
  ['Das Gerät braucht eine Aktualisierung.', 'يحتاج الجهاز لتحديث.'],
  ['Die Erfindung ist erstaunlich.', 'الاختراع مذهل.'],
  ['Traditionelle Methoden sind veraltet.', 'الطرق التقليدية أصبحت متقادمة.']
], [
  ['Das ist ___ Technologie.', ['bahnbrechende', 'veraltete', 'fossile'], 'bahnbrechende', 'رائد.'],
  ['Das Gerät braucht eine ___', ['Aktualisierung', 'Erfindung', 'Vorrichtung'], 'Aktualisierung', 'ترقية.'],
  ['"Innovation" means:', ['ابتكار', 'اختراع', 'تقنية'], 'ابتكار', 'الابتكار.'],
  ['"veraltet" means:', ['متقادم', 'رائد', 'جديد'], 'متقادم', 'متقادم.']
]),

L(53, 'Internet und soziale Medien', [
  ['Plattform', 'منصة'], ['viral', 'فيروسي'], ['Influencer', 'مؤثر'], ['Inhalt', 'محتوى'],
  ['Privatsphäre', 'خصوصية'], ['Cybersicherheit', 'أمن سيبراني'], ['digitaler Fußabdruck', 'بصمة رقمية'], ['online', 'عبر الإنترنت'],
  ['hochladen', 'يرفع'], ['herunterladen', 'يحمّل']
], [
  ['Das Video wurde viral.', 'الفيديو أصبح فيروسياً.'],
  ['Der Influencer ist berühmt.', 'المؤثر مشهور.'],
  ['Privatsphäre ist wichtig.', 'الخصوصية مهمة.'],
  ['Ich habe einen digitalen Fußabdruck.', 'لدي بصمة رقمية.']
], [
  ['Das Video wurde ___', ['viral', 'online', 'Inhalt'], 'viral', 'فيروسي.'],
  ['___ ist wichtig.', ['Privatsphäre', 'Inhalt', 'Plattform'], 'Privatsphäre', 'الخصوصية.'],
  ['"Influencer" means:', ['مؤثر', 'منصة', 'محتوى'], 'مؤثر', 'المؤثر.'],
  ['"Cybersicherheit" means:', ['أمن سيبراني', 'خصوصية', 'إنترنت'], 'أمن سيبراني', 'الأمن السيبراني.']
]),

L(54, 'Künstliche Intelligenz', [
  ['künstliche Intelligenz', 'ذكاء اصطناعي'], ['maschinelles Lernen', 'تعلم آلي'], ['Algorithmus', 'خوارزمية'], ['Roboter', 'روبوت'],
  ['Automatisierung', 'أتمتة'], ['Daten', 'بيانات'], ['Programmierung', 'برمجة'], ['Chatbot', 'روبوت محادثة'],
  ['autonom', 'ذاتي'], ['virtuell', 'افتراضي']
], [
  ['KI entwickelt sich schnell.', 'الذكاء الاصطناعي يتطور بسرعة.'],
  ['Der Algorithmus analysiert Daten.', 'الخوارزمية تحلل البيانات.'],
  ['Roboter arbeiten in Fabriken.', 'الروبوتات تعمل في المصانع.'],
  ['Automatisierung spart Zeit.', 'الأتمتة توفر الوقت.']
], [
  ['KI means:', ['künstliche Intelligenz', 'automatisches Internet', 'erweiterter Eingang'], 'künstliche Intelligenz', 'الذكاء الاصطناعي.'],
  ['___ analysiert Daten.', ['Der Algorithmus', 'Der Roboter', 'Der Chatbot'], 'Der Algorithmus', 'الخوارزمية.'],
  ['"Automatisierung" means:', ['أتمتة', 'برمجة', 'بيانات'], 'أتمتة', 'الأتمتة.'],
  ['"autonom" means:', ['ذاتي', 'افتراضي', 'آلي'], 'ذاتي', 'ذاتي.']
]),

L(55, 'Reisen und Tourismus', [
  ['Reiseziel', 'وجهة'], ['Reiseroute', 'خطة رحلة'], ['Unterkunft', 'إقامة'], ['Sightseeing', 'مشاهدة المعالم'],
  ['Souvenir', 'تذكار'], ['Touristenattraktion', 'معلم سياحي'], ['Pauschalreise', 'رحلة منظمة'],
  ['Rucksacktourismus', 'سفر بالحقيبة'], ['lokale Küche', 'مأكولات محلية'], ['Reiseversicherung', 'تأمين سفر']
], [
  ['Was ist dein Reiseziel?', 'ما هي وجهتك؟'],
  ['Ich brauche eine Reiseroute.', 'أحتاج خطة رحلة.'],
  ['Die Unterkunft ist gut.', 'الإقامة جيدة.'],
  ['Ich liebe die lokale Küche.', 'أحب المأكولات المحلية.']
], [
  ['Was ist dein ___?', ['Reiseziel', 'Souvenir', 'Reiseroute'], 'Reiseziel', 'الوجهة.'],
  ['Ich brauche eine ___', ['Reiseroute', 'Unterkunft', 'Souvenir'], 'Reiseroute', 'خطة الرحلة.'],
  ['"Unterkunft" means:', ['إقامة', 'وجهة', 'تذكار'], 'إقامة', 'الإقامة.'],
  ['"Souvenir" means:', ['تذكار', 'رحلة', 'وجهة'], 'تذكار', 'التذكار.']
]),

L(56, 'Verkehr', [
  ['Stau', 'زحام مروري'], ['Hauptverkehrszeit', 'ساعة الذروة'], ['öffentlicher Verkehr', 'نقل عام'], ['Fahrpreis', 'أجرة'],
  ['Fußgänger', 'مشاة'], ['Radfahrer', 'راكب دراجة'], ['Fahrspur', 'مسار'], ['Autobahn', 'طريق سريع'],
  ['Ampel', 'إشارة مرور'], ['Fußgängerüberweg', 'معبر مشاة']
], [
  ['Der Stau ist schrecklich.', 'الزحام المروري فظيع.'],
  ['Ich nutze öffentlichen Verkehr.', 'أستخدم النقل العام.'],
  ['Hauptverkehrszeit ist überfüllt.', 'ساعة الذروة مزدحمة.'],
  ['Es gibt eine Ampel.', 'هناك إشارة مرور.']
], [
  ['Der ___ ist schrecklich.', ['Stau', 'Fahrpreis', 'Fahrspur'], 'Stau', 'الزحام المروري.'],
  ['Ich nutze öffentlichen ___.', ['Verkehr', 'Fußgänger', 'Fahrpreis'], 'Verkehr', 'النقل العام.'],
  ['"Fahrpreis" means:', ['أجرة', 'مسار', 'زحام'], 'أجرة', 'الأجرة.'],
  ['"Fußgänger" means:', ['مشاة', 'سائق', 'راكب دراجة'], 'مشاة', 'المشاة.']
]),

L(57, 'Wohnen', [
  ['Miete', 'إيجار'], ['Hypothek', 'رهن عقاري'], ['Vermieter', 'مالك'], ['Mieter', 'مستأجر'],
  ['Mietvertrag', 'عقد إيجار'], ['Nebenkosten', 'خدمات'], ['möbliert', 'مفروش'], ['Kaution', 'وديعة'],
  ['Nachbarschaft', 'حي'], ['umziehen', 'ينتقل للسكن']
], [
  ['Ich zahle die Miete monatlich.', 'أدفع الإيجار شهرياً.'],
  ['Der Vermieter ist freundlich.', 'المالك لطيف.'],
  ['Die Wohnung ist möbliert.', 'الشقة مفروشة.'],
  ['Ich brauche eine Kaution.', 'أحتاج وديعة.']
], [
  ['Ich zahle die ___', ['Miete', 'Kaution', 'Mietvertrag'], 'Miete', 'الإيجار.'],
  ['Der ___ ist freundlich.', ['Vermieter', 'Mieter', 'Kaution'], 'Vermieter', 'المالك.'],
  ['"Hypothek" means:', ['رهن عقاري', 'إيجار', 'وديعة'], 'رهن عقاري', 'الرهن العقاري.'],
  ['"möbliert" means:', ['مفروش', 'فارغ', 'جديد'], 'مفروش', 'مفروش.']
]),

L(58, 'Geld und Banken', [
  ['Konto', 'حساب'], ['Zinssatz', 'سعر فائدة'], ['Kredit', 'قرض'], ['Hypothek', 'رهن عقاري'],
  ['Währung', 'عملة'], ['Wechselkurs', 'سعر صرف'], ['Überweisung', 'تحويل'], ['abheben', 'يسحب'],
  ['einzahlen', 'يودع'], ['Ersparnisse', 'مدخرات']
], [
  ['Ich möchte ein Konto eröffnen.', 'أريد فتح حساب.'],
  ['Wie hoch ist der Zinssatz?', 'ما سعر الفائدة؟'],
  ['Ich brauche einen Kredit.', 'أحتاج قرضاً.'],
  ['Ich möchte Geld überweisen.', 'أريد تحويل الأموال.']
], [
  ['Ich möchte ein ___ eröffnen.', ['Konto', 'Kredit', 'Überweisung'], 'Konto', 'الحساب.'],
  ['Wie hoch ist der ___?', ['Zinssatz', 'Überweisung', 'Wechselkurs'], 'Zinssatz', 'سعر الفائدة.'],
  ['"Kredit" means:', ['قرض', 'حساب', 'عملة'], 'قرض', 'القرض.'],
  ['"abheben" means:', ['يسحب', 'يودع', 'يحول'], 'يسحب', 'يسحب.']
]),

L(59, 'Einkaufen und Konsum', [
  ['Konsument', 'مستهلك'], ['Marke', 'ماركة'], ['Rabatt', 'خصم'], ['Schnäppchen', 'صفقة'],
  ['Erstattung', 'استرداد'], ['Garantie', 'ضمان'], ['Kauf', 'شراء'], ['Quittung', 'إيصال'],
  ['Kundenkarte', 'بطاقة ولاء'], ['Einkaufsbummel', 'جولة تسوق']
], [
  ['Der Konsument kauft viel.', 'المستهلك يشتري كثيراً.'],
  ['Das ist eine bekannte Marke.', 'هذه ماركة مشهورة.'],
  ['Es war ein Schnäppchen.', 'كانت صفقة رابحة.'],
  ['Ich möchte eine Erstattung.', 'أريد استرداد أموالي.']
], [
  ['Das ist eine bekannte ___', ['Marke', 'Schnäppchen', 'Kauf'], 'Marke', 'الماركة.'],
  ['Es war ein ___', ['Schnäppchen', 'Marke', 'Quittung'], 'Schnäppchen', 'الصفقة.'],
  ['"Konsument" means:', ['مستهلك', 'بائع', 'ماركة'], 'مستهلك', 'المستهلك.'],
  ['"Kauf" means:', ['شراء', 'بيع', 'استرداد'], 'شراء', 'الشراء.']
]),

L(60, 'Werbung', [
  ['Anzeige', 'إعلان'], ['Werbespot', 'إعلان تجاري'], ['Kampagne', 'حملة'], ['Slogan', 'شعار'],
  ['Zielgruppe', 'جمهور مستهدف'], ['Plakatwand', 'لوحة إعلانية'], ['Sponsor', 'راعٍ'], ['bewerben', 'يروّج'],
  ['Markenbewusstsein', 'وعي بالعلامة'], ['unterstützen', 'يؤيد']
], [
  ['Die Anzeige ist berühmt.', 'الإعلان مشهور.'],
  ['Die Werbekampagne ist erfolgreich.', 'الحملة الإعلانية ناجحة.'],
  ['Der Slogan ist einprägsam.', 'الشعار جذاب.'],
  ['Die Zielgruppe sind junge Leute.', 'الجمهور المستهدف شباب.']
], [
  ['Die ___ ist berühmt.', ['Anzeige', 'Slogan', 'Kampagne'], 'Anzeige', 'الإعلان.'],
  ['Der ___ ist einprägsam.', ['Slogan', 'Kampagne', 'Marke'], 'Slogan', 'الشعار.'],
  ['"Kampagne" means:', ['حملة', 'إعلان', 'شعار'], 'حملة', 'الحملة.'],
  ['"Zielgruppe" means:', ['الجمهور المستهدف', 'الراعي', 'الشعار'], 'الجمهور المستهدف', 'الجمهور المستهدف.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_B1.push(

L(61, 'Medien und Nachrichten', [
  ['Schlagzeile', 'عنوان رئيسي'], ['Journalist', 'صحفي'], ['Sendung', 'بث'], ['Medien', 'إعلام'],
  ['Berichterstattung', 'تغطية'], ['Eilmeldung', 'خبر عاجل'], ['Quelle', 'مصدر'], ['Interview', 'مقابلة'],
  ['Artikel', 'مقال'], ['Leitartikel', 'مقال افتتاحي']
], [
  ['Die Schlagzeile ist schockierend.', 'العنوان الرئيسي مثير.'],
  ['Der Journalist schreibt einen Artikel.', 'الصحفي يكتب مقالاً.'],
  ['Die Sendung ist live.', 'البث مباشر.'],
  ['Die Quelle ist zuverlässig.', 'المصدر موثوق.']
], [
  ['Die ___ ist schockierend.', ['Schlagzeile', 'Quelle', 'Berichterstattung'], 'Schlagzeile', 'العنوان.'],
  ['Die ___ ist zuverlässig.', ['Quelle', 'Schlagzeile', 'Artikel'], 'Quelle', 'المصدر.'],
  ['"Eilmeldung" means:', ['خبر عاجل', 'مقال', 'مقابلة'], 'خبر عاجل', 'خبر عاجل.'],
  ['"Leitartikel" means:', ['مقال افتتاحي', 'خبر', 'تغطية'], 'مقال افتتاحي', 'مقال افتتاحي.']
]),

L(62, 'Fernsehen und Streaming', [
  ['Sender', 'قناة'], ['Streamingdienst', 'خدمة بث'], ['Serie', 'مسلسل'], ['Folge', 'حلقة'],
  ['Staffel', 'موسم'], ['Dokumentation', 'وثائقي'], ['Reality-Show', 'برنامج واقعي'], ['Sitcom', 'مسلسل كوميدي'],
  ['Untertitel', 'ترجمة'], ['binge-watching', 'مشاهدة متواصلة']
], [
  ['Die Serie ist großartig.', 'المسلسل رائع.'],
  ['Ich habe die letzte Folge gesehen.', 'شاهدت الحلقة الأخيرة.'],
  ['Die Dokumentation ist nützlich.', 'الوثائقي مفيد.'],
  ['Ich schaue mit Untertiteln.', 'أشاهد مع الترجمة.']
], [
  ['Ich habe die letzte ___ gesehen.', ['Folge', 'Staffel', 'Serie'], 'Folge', 'الحلقة.'],
  ['Die ___ ist nützlich.', ['Dokumentation', 'Sitcom', 'Sender'], 'Dokumentation', 'الوثائقي.'],
  ['"binge-watching" means:', ['مشاهدة متواصلة', 'بث', 'ترجمة'], 'مشاهدة متواصلة', 'المشاهدة المتواصلة.'],
  ['"Streamingdienst" means:', ['خدمة بث', 'قناة', 'مسلسل'], 'خدمة بث', 'خدمة البث.']
]),

L(63, 'Kino und Filme', [
  ['Handlung', 'حبكة'], ['Figur', 'شخصية'], ['Regisseur', 'مخرج'], ['Soundtrack', 'موسيقى تصويرية'],
  ['Fortsetzung', 'جزء ثانٍ'], ['Prequel', 'جزء سابق'], ['Spezialeffekte', 'مؤثرات خاصة'], ['Besetzung', 'طاقم الممثلين'],
  ['Einspielergebnis', 'شباك التذاكر'], ['Drehbuch', 'سيناريو']
], [
  ['Die Handlung ist spannend.', 'الحبكة مثيرة.'],
  ['Die Hauptfigur ist großartig.', 'الشخصية الرئيسية رائعة.'],
  ['Der Soundtrack ist schön.', 'الموسيقى التصويرية جميلة.'],
  ['Der Regisseur ist berühmt.', 'المخرج مشهور.']
], [
  ['Die ___ ist spannend.', ['Handlung', 'Besetzung', 'Fortsetzung'], 'Handlung', 'الحبكة.'],
  ['Der ___ ist schön.', ['Soundtrack', 'Handlung', 'Besetzung'], 'Soundtrack', 'الموسيقى.'],
  ['"Fortsetzung" means:', ['جزء ثانٍ', 'جزء سابق', 'حبكة'], 'جزء ثانٍ', 'الجزء الثاني.'],
  ['"Besetzung" means:', ['طاقم الممثلين', 'مخرج', 'مؤثرات'], 'طاقم الممثلين', 'طاقم الممثلين.']
]),

L(64, 'Musik und Kunst', [
  ['Genre', 'نوع فني'], ['Melodie', 'لحن'], ['Liedtext', 'كلمات الأغنية'], ['Rhythmus', 'إيقاع'],
  ['Orchester', 'أوركسترا'], ['Dirigent', 'قائد أوركسترا'], ['Ausstellung', 'معرض'], ['Galerie', 'صالة عرض'],
  ['Meisterwerk', 'تحفة فنية'], ['Skulptur', 'نحت']
], [
  ['Dieses Lied ist schön.', 'هذه الأغنية جميلة.'],
  ['Der Liedtext ist schön.', 'كلمات الأغنية رائعة.'],
  ['Die Ausstellung ist interessant.', 'المعرض مثير.'],
  ['Die Skulptur ist ein Meisterwerk.', 'النحت تحفة فنية.']
], [
  ['Which term completes this statement about a beautiful work of art?', ['Liedtext', 'Melodie', 'Rhythmus'], 'Liedtext', 'الكلمات.'],
  ['Die ___ ist ein Meisterwerk.', ['Skulptur', 'Liedtext', 'Genre'], 'Skulptur', 'النحت.'],
  ['"Genre" means:', ['نوع فني', 'لحن', 'إيقاع'], 'نوع فني', 'النوع الفني.'],
  ['"Galerie" means:', ['صالة عرض', 'أوركسترا', 'نحت'], 'صالة عرض', 'صالة العرض.']
]),

L(65, 'Literatur und Lesen', [
  ['Roman', 'رواية'], ['Lyrik', 'شعر'], ['Autor', 'مؤلف'], ['Handlung', 'حبكة'],
  ['Figur', 'شخصية'], ['Fiktion', 'خيال'], ['Sachbuch', 'غير خيالي'], ['Biografie', 'سيرة'],
  ['Autobiografie', 'سيرة ذاتية'], ['Bestseller', 'الأكثر مبيعاً']
], [
  ['Ich lese einen Roman.', 'أقرأ رواية.'],
  ['Der Autor ist berühmt.', 'المؤلف مشهور.'],
  ['Ich liebe Lyrik.', 'أحب الشعر.'],
  ['Diese Autobiografie ist bewegend.', 'هذه السيرة الذاتية مؤثرة.']
], [
  ['Ich lese einen ___', ['Roman', 'Autor', 'Lyrik'], 'Roman', 'الرواية.'],
  ['Der ___ ist berühmt.', ['Autor', 'Roman', 'Handlung'], 'Autor', 'المؤلف.'],
  ['"Fiktion" means:', ['خيال', 'واقع', 'شعر'], 'خيال', 'الخيال.'],
  ['"Biografie" means:', ['سيرة', 'رواية', 'شعر'], 'سيرة', 'السيرة.']
]),

L(66, 'Sport', [
  ['Athlet', 'رياضي'], ['Meisterschaft', 'بطولة'], ['Turnier', 'دورة'], ['Schiedsrichter', 'حكم'],
  ['Zuschauer', 'متفرج'], ['Spielstand', 'نتيجة'], ['Trainer', 'مدرب'], ['Teamkollege', 'زميل فريق'],
  ['Gegner', 'خصم'], ['Medaille', 'ميدالية']
], [
  ['Das Team hat das Spiel gewonnen.', 'الفريق فاز بالمباراة.'],
  ['Die Meisterschaft beginnt morgen.', 'البطولة تبدأ غداً.'],
  ['Der Schiedsrichter gab eine rote Karte.', 'الحكم أعطى بطاقة حمراء.'],
  ['Er gewann die Goldmedaille.', 'فاز بالميدالية الذهبية.']
], [
  ['Die ___ beginnt morgen.', ['Meisterschaft', 'Medaille', 'Spielstand'], 'Meisterschaft', 'البطولة.'],
  ['Der ___ gab eine rote Karte.', ['Schiedsrichter', 'Trainer', 'Zuschauer'], 'Schiedsrichter', 'الحكم.'],
  ['"Zuschauer" means:', ['متفرج', 'لاعب', 'مدرب'], 'متفرج', 'المتفرج.'],
  ['"Gegner" means:', ['خصم', 'زميل', 'حكم'], 'خصم', 'الخصم.']
]),

L(67, 'Hobbys und Freizeit', [
  ['Hobby', 'هواية'], ['Freizeitbeschäftigung', 'تسلية'], ['sammeln', 'يجمع'], ['Fotografie', 'تصوير'],
  ['Gartenarbeit', 'بستنة'], ['Stricken', 'حياكة'], ['Schach', 'شطرنج'], ['Angeln', 'صيد'],
  ['Wandern', 'مشي طويل'], ['Malen', 'رسم']
], [
  ['Mein Hobby ist Fotografie.', 'هوايتي التصوير.'],
  ['Ich sammle gern Briefmarken.', 'أحب جمع الطوابع.'],
  ['Gartenarbeit ist entspannend.', 'البستنة مريحة.'],
  ['Ich spiele Schach.', 'ألعب الشطرنج.']
], [
  ['Mein ___ ist Fotografie.', ['Hobby', 'Freizeitbeschäftigung', 'sammeln'], 'Hobby', 'الهواية.'],
  ['Ich ___ gern Briefmarken.', ['sammle', 'sammeln', 'Sammlung'], 'sammle', 'جمع.'],
  ['"Freizeitbeschäftigung" means:', ['تسلية', 'هواية', 'عمل'], 'تسلية', 'التسلية.'],
  ['"Stricken" means:', ['حياكة', 'رسم', 'صيد'], 'حياكة', 'الحياكة.']
]),

L(68, 'Essen und Kochen', [
  ['Rezept', 'وصفة'], ['Zutat', 'مكوّن'], ['Küche', 'مطبخ / طعام'], ['grillen', 'يشوي'],
  ['braten', 'يحمّر'], ['kochen', 'يغلي'], ['frittieren', 'يقلي'], ['backen', 'يخبز'],
  ['Gewürz', 'توابل'], ['lecker', 'لذيذ']
], [
  ['Das Rezept ist einfach.', 'الوصفة سهلة.'],
  ['Was sind die Zutaten?', 'ما هي المكونات؟'],
  ['Das Essen ist lecker.', 'الطعام لذيذ.'],
  ['Ich liebe die italienische Küche.', 'أحب المأكولات الإيطالية.']
], [
  ['Das ___ ist einfach.', ['Rezept', 'Küche', 'Gewürz'], 'Rezept', 'الوصفة.'],
  ['Das Essen ist ___.', ['lecker', 'Küche', 'Zutat'], 'lecker', 'لذيذ.'],
  ['"Küche" means:', ['مطبخ / طعام', 'وصفة', 'مكون'], 'مطبخ / طعام', 'المطبخ.'],
  ['"Gewürz" means:', ['توابل', 'مكون', 'وصفة'], 'توابل', 'التوابل.']
]),

L(69, 'Restaurants', [
  ['Reservierung', 'حجز'], ['Speisekarte', 'قائمة'], ['Kellner', 'نادل'], ['Rechnung', 'فاتورة'],
  ['Trinkgeld', 'بقشيش'], ['Vorspeise', 'مقبلات'], ['Hauptgang', 'طبق رئيسي'], ['Dessert', 'حلوى'],
  ['zum Mitnehmen', 'طلب خارجي'], ['vegetarisch', 'نباتي']
], [
  ['Ich habe eine Reservierung.', 'لدي حجز.'],
  ['Die Speisekarte ist abwechslungsreich.', 'القائمة متنوعة.'],
  ['Ich möchte die Rechnung.', 'أريد الفاتورة.'],
  ['Ich bestelle einen Hauptgang.', 'سأطلب طبقاً رئيسياً.']
], [
  ['Ich habe eine ___', ['Reservierung', 'Rechnung', 'Trinkgeld'], 'Reservierung', 'الحجز.'],
  ['Ich möchte die ___', ['Rechnung', 'Speisekarte', 'Trinkgeld'], 'Rechnung', 'الفاتورة.'],
  ['"Trinkgeld" means:', ['بقشيش', 'فاتورة', 'حجز'], 'بقشيش', 'البقشيش.'],
  ['"zum Mitnehmen" means:', ['طلب خارجي', 'مقبلات', 'حلوى'], 'طلب خارجي', 'الطلب الخارجي.']
]),

L(70, 'Kultur und Traditionen', [
  ['Kultur', 'ثقافة'], ['Brauch', 'عرف'], ['Tradition', 'تقليد'], ['Erbe', 'تراث'],
  ['Glaube', 'معتقد'], ['Festival', 'مهرجان'], ['Folklore', 'فلكلور'], ['Generation', 'جيل'],
  ['Ritual', 'طقس'], ['feiern', 'يحتفل']
], [
  ['Die arabische Kultur ist reich.', 'الثقافة العربية غنية.'],
  ['Das ist eine alte Tradition.', 'هذا تقليد قديم.'],
  ['Das Erbe ist wichtig.', 'التراث مهم.'],
  ['Wir feiern das Festival.', 'نحتفل بالمهرجان.']
], [
  ['Die ___ ist reich.', ['Kultur', 'Brauch', 'Ritual'], 'Kultur', 'الثقافة.'],
  ['Das ist eine alte ___', ['Tradition', 'Erbe', 'Festival'], 'Tradition', 'التقليد.'],
  ['"Erbe" means:', ['تراث', 'ثقافة', 'تقليد'], 'تراث', 'التراث.'],
  ['"Ritual" means:', ['طقس', 'مهرجان', 'عرف'], 'طقس', 'الطقس.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_B1.push(

L(71, 'Feste und Feiern', [
  ['feiern', 'يحتفل'], ['Festival', 'مهرجان'], ['Jahrestag', 'ذكرى سنوية'], ['Zeremonie', 'حفل'],
  ['Parade', 'استعراض'], ['Feuerwerk', 'ألعاب نارية'], ['Dekoration', 'زينة'], ['Geschenk', 'هدية'],
  ['Gast', 'ضيف'], ['traditionell', 'تقليدي']
], [
  ['Wir feiern das Fest.', 'نحتفل بالعيد.'],
  ['Die Zeremonie ist wunderbar.', 'الحفل رائع.'],
  ['Es gibt ein Feuerwerk.', 'هناك ألعاب نارية.'],
  ['Die Geschenke sind schön.', 'الهدايا جميلة.']
], [
  ['Wir ___ das Fest.', ['feiern', 'feiert', 'feiernd'], 'feiern', 'نحتفل.'],
  ['Es gibt ein ___.', ['Feuerwerk', 'Geschenk', 'Gast'], 'Feuerwerk', 'الألعاب النارية.'],
  ['"Jahrestag" means:', ['ذكرى سنوية', 'حفل', 'استعراض'], 'ذكرى سنوية', 'الذكرى السنوية.'],
  ['"Zeremonie" means:', ['حفل', 'عيد', 'هدية'], 'حفل', 'الحفل.']
]),

L(72, 'Familienbeziehungen', [
  ['Verwandter', 'قريب'], ['Geschwister', 'شقيق'], ['Schwiegereltern', 'أهل الزوج/الزوجة'], ['Generation', 'جيل'],
  ['Erziehung', 'تربية'], ['Kernfamilie', 'أسرة نووية'], ['Großfamilie', 'أسرة ممتدة'], ['Vorfahre', 'سلف'],
  ['Nachkomme', 'سليل'], ['Vormund', 'ولي أمر']
], [
  ['Meine Familie ist groß.', 'عائلتي كبيرة.'],
  ['Ich habe drei Geschwister.', 'لدي ثلاثة أشقاء.'],
  ['Mein Großvater ist die ältere Generation.', 'جدي هو الجيل الأكبر.'],
  ['Meine Erziehung war streng.', 'تربيتي كانت صارمة.']
], [
  ['Ich habe drei ___', ['Geschwister', 'Vorfahren', 'Verwandte'], 'Geschwister', 'الأشقاء.'],
  ['Meine ___ war streng.', ['Erziehung', 'Generation', 'Vormund'], 'Erziehung', 'التربية.'],
  ['"Vorfahre" means:', ['سلف', 'سليل', 'قريب'], 'سلف', 'السلف.'],
  ['"Nachkomme" means:', ['سليل', 'سلف', 'جد'], 'سليل', 'السليل.']
]),

L(73, 'Freundschaft', [
  ['Freundschaft', 'صداقة'], ['loyal', 'مخلص'], ['zuverlässig', 'موثوق'], ['unterstützend', 'داعم'],
  ['Gefährte', 'رفيق'], ['Bekannter', 'معرفة'], ['Bindung', 'رابطة'], ['in Kontakt bleiben', 'يتواصل'],
  ['sich streiten', 'يتشاجر'], ['sich versöhnen', 'يتصالح']
], [
  ['Freundschaft ist ein Schatz.', 'الصداقة كنز.'],
  ['Mein Freund ist loyal.', 'صديقي مخلص.'],
  ['Wir bleiben in Kontakt.', 'نحن على تواصل دائم.'],
  ['Wir stritten uns und versöhnten uns dann.', 'تشاجرنا ثم تصالحنا.']
], [
  ['Freundschaft ist ein ___.', ['Schatz', 'Bindung', 'Gefährte'], 'Schatz', 'كنز.'],
  ['Mein Freund ist ___.', ['loyal', 'Bekannter', 'Bindung'], 'loyal', 'مخلص.'],
  ['"Bekannter" means:', ['معرفة', 'صديق', 'رفيق'], 'معرفة', 'المعرفة.'],
  ['"in Kontakt bleiben" means:', ['يتواصل', 'يتشاجر', 'يتصالح'], 'يتواصل', 'يتواصل.']
]),

L(74, 'Liebe und Ehe', [
  ['Romanze', 'رومانسية'], ['Beziehung', 'علاقة'], ['Verabredung', 'موعد'], ['Verlobung', 'خطوبة'],
  ['Hochzeit', 'زفاف'], ['Ehe', 'زواج'], ['Scheidung', 'طلاق'], ['Paar', 'زوجان'],
  ['Ehepartner', 'زوج/زوجة'], ['Partner', 'شريك']
], [
  ['Unsere Beziehung ist stark.', 'علاقتنا قوية.'],
  ['Unsere Verlobung ist im Sommer.', 'خطوبتنا في الصيف.'],
  ['Die Hochzeit ist im Juni.', 'الزفاف في يونيو.'],
  ['Sie sind ein glückliches Paar.', 'هم زوجان سعيدان.']
], [
  ['Unsere ___ ist stark.', ['Beziehung', 'Verlobung', 'Hochzeit'], 'Beziehung', 'العلاقة.'],
  ['Die ___ ist im Juni.', ['Hochzeit', 'Verlobung', 'Verabredung'], 'Hochzeit', 'الزفاف.'],
  ['"Verlobung" means:', ['خطوبة', 'زواج', 'طلاق'], 'خطوبة', 'الخطوبة.'],
  ['"Ehepartner" means:', ['زوج/زوجة', 'شريك', 'زوجان'], 'زوج/زوجة', 'الزوج/الزوجة.']
]),

L(75, 'Gefühle', [
  ['aufgeregt', 'متحمس'], ['nervös', 'متوتر'], ['ängstlich', 'قلق'], ['enttäuscht', 'محبط'],
  ['dankbar', 'ممتن'], ['eifersüchtig', 'غيور'], ['verlegen', 'محرج'], ['frustriert', 'محبط'],
  ['erleichtert', 'مرتاح'], ['überwältigt', 'مثقل']
], [
  ['Ich bin aufgeregt wegen der Reise.', 'أنا متحمس للرحلة.'],
  ['Ich fühle mich ängstlich.', 'أشعر بالقلق.'],
  ['Ich bin dankbar für deine Hilfe.', 'أنا ممتن لمساعدتك.'],
  ['Ich fühlte mich verlegen.', 'شعرت بالإحراج.']
], [
  ['Ich bin ___ wegen der Reise.', ['aufgeregt', 'dankbar', 'erleichtert'], 'aufgeregt', 'متحمس.'],
  ['Ich bin ___ für deine Hilfe.', ['dankbar', 'eifersüchtig', 'nervös'], 'dankbar', 'ممتن.'],
  ['"eifersüchtig" means:', ['غيور', 'متحمس', 'قلق'], 'غيور', 'غيور.'],
  ['"erleichtert" means:', ['مرتاح', 'قلق', 'محبط'], 'مرتاح', 'مرتاح.']
]),

L(76, 'Persönlichkeit', [
  ['gesellig', 'اجتماعي'], ['introvertiert', 'انطوائي'], ['ehrgeizig', 'طموح'], ['zuverlässig', 'موثوق'],
  ['ehrlich', 'صادق'], ['großzügig', 'كريم'], ['geduldig', 'صبور'], ['stur', 'عنيد'],
  ['optimistisch', 'متفائل'], ['pessimistisch', 'متشائم']
], [
  ['Er ist gesellig.', 'هو شخص اجتماعي.'],
  ['Sie ist ehrgeizig.', 'هي طموحة.'],
  ['Mein Freund ist zuverlässig.', 'صديقي موثوق.'],
  ['Er ist optimistisch.', 'هو متفائل.']
], [
  ['Er ist ___.', ['gesellig', 'introvertiert', 'stur'], 'gesellig', 'اجتماعي.'],
  ['Sie ist ___.', ['ehrgeizig', 'pessimistisch', 'introvertiert'], 'ehrgeizig', 'طموحة.'],
  ['"stur" means:', ['عنيد', 'صبور', 'كريم'], 'عنيد', 'عنيد.'],
  ['"pessimistisch" means:', ['متشائم', 'متفائل', 'طموح'], 'متشائم', 'متشائم.']
]),

L(77, 'Aussehen und Mode', [
  ['modisch', 'عصري'], ['elegant', 'أنيق'], ['formell', 'رسمي'], ['lässig', 'غير رسمي'],
  ['stilvoll', 'أنيق'], ['Outfit', 'ملابس كاملة'], ['Accessoire', 'إكسسوار'], ['gepflegt', 'مهندم'],
  ['gut angezogen', 'أنيق'], ['Trend', 'اتجاه']
], [
  ['Seine Kleidung ist elegant.', 'ملابسه أنيقة.'],
  ['Das Outfit ist lässig.', 'الزي غير رسمي.'],
  ['Er ist gut angezogen.', 'هو أنيق.'],
  ['Mode ändert sich.', 'الموضة تتغير.']
], [
  ['Seine Kleidung ist ___.', ['elegant', 'lässig', 'modisch'], 'elegant', 'أنيقة.'],
  ['Which expression describes how a person is dressed?', ['gut angezogen', 'lässig', 'stilvoll'], 'gut angezogen', 'أنيق.'],
  ['"Accessoire" means:', ['إكسسوار', 'زي', 'موضة'], 'إكسسوار', 'الإكسسوار.'],
  ['"modisch" means:', ['عصري', 'رسمي', 'أنيق'], 'عصري', 'عصري.']
]),

L(78, 'Stadt vs. Land', [
  ['städtisch', 'حضري'], ['ländlich', 'ريفي'], ['Land', 'ريف'], ['Vorort', 'ضاحية'],
  ['Stadtzentrum', 'وسط المدينة'], ['Pendeln', 'تنقل'], ['Verschmutzung', 'تلوث'], ['friedlich', 'هادئ'],
  ['überfüllt', 'مزدحم'], ['Einrichtungen', 'مرافق']
], [
  ['Das Stadtleben ist überfüllt.', 'الحياة في المدينة مزدحمة.'],
  ['Das Land ist friedlich.', 'الريف هادئ.'],
  ['Ich pendle täglich.', 'أتنقل يومياً.'],
  ['Die Stadt hat mehr Einrichtungen.', 'المدينة بها مرافق أكثر.']
], [
  ['Das ___ Leben ist überfüllt.', ['städtische', 'ländliche', 'Land'], 'städtische', 'الحضرية.'],
  ['Das ___ ist friedlich.', ['Land', 'Stadtzentrum', 'Vorort'], 'Land', 'الريف.'],
  ['"ländlich" means:', ['ريفي', 'حضري', 'ضاحية'], 'ريفي', 'ريفي.'],
  ['"Pendeln" means:', ['تنقل', 'سكن', 'عمل'], 'تنقل', 'التنقل.']
]),

L(79, 'Nachbarschaft und Gemeinschaft', [
  ['Nachbarschaft', 'حي'], ['Gemeinschaft', 'مجتمع'], ['Bewohner', 'مقيم'], ['lokal', 'محلي'],
  ['Freiwilliger', 'متطوع'], ['Wohltätigkeit', 'عمل خيري'], ['Veranstaltung', 'حدث'], ['teilnehmen', 'يشارك'],
  ['Unterstützung', 'دعم'], ['sich verstehen', 'يتفاهم']
], [
  ['Die Nachbarschaft ist ruhig.', 'الجيرة هادئة.'],
  ['Ich bin Freiwilliger.', 'أنا متطوع.'],
  ['Wir nehmen an Veranstaltungen teil.', 'نشارك في الأنشطة.'],
  ['Ich verstehe mich mit meinen Nachbarn.', 'أتفق مع جيراني.']
], [
  ['Die ___ ist ruhig.', ['Nachbarschaft', 'Gemeinschaft', 'Bewohner'], 'Nachbarschaft', 'الحي.'],
  ['Ich bin ___.', ['Freiwilliger', 'Bewohner', 'lokaler'], 'Freiwilliger', 'متطوع.'],
  ['"Bewohner" means:', ['مقيم', 'متطوع', 'محلي'], 'مقيم', 'المقيم.'],
  ['"sich verstehen" means:', ['يتفاهم', 'يتشاجر', 'يشارك'], 'يتفاهم', 'يتفاهم.']
]),

L(80, 'Kriminalität und Recht', [
  ['Verbrechen', 'جريمة'], ['Krimineller', 'مجرم'], ['Diebstahl', 'سرقة'], ['Raub', 'سطو'],
  ['Mord', 'قتل'], ['Strafe', 'عقاب'], ['Gericht', 'محكمة'], ['Richter', 'قاضٍ'],
  ['Anwalt', 'محامٍ'], ['Urteil', 'حكم']
], [
  ['Das Verbrechen nimmt zu.', 'الجريمة تزداد.'],
  ['Die Polizei ermittelt.', 'الشرطة تحقق.'],
  ['Das Gericht fällte das Urteil.', 'المحكمة أصدرت الحكم.'],
  ['Der Anwalt verteidigt seinen Klienten.', 'المحامي يدافع عن موكله.']
], [
  ['___ nimmt zu.', ['Das Verbrechen', 'Das Gericht', 'Die Strafe'], 'Das Verbrechen', 'الجريمة.'],
  ['Die ___ ermittelt.', ['Polizei', 'Richter', 'Anwalt'], 'Polizei', 'الشرطة.'],
  ['"Strafe" means:', ['عقاب', 'حكم', 'محكمة'], 'عقاب', 'العقاب.'],
  ['"Anwalt" means:', ['محامٍ', 'قاضٍ', 'مجرم'], 'محامٍ', 'المحامي.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_B1.push(

L(81, 'Politik und Regierung', [
  ['Regierung', 'حكومة'], ['Wahl', 'انتخابات'], ['Stimme', 'تصويت'], ['Parlament', 'برلمان'],
  ['Präsident', 'رئيس'], ['Minister', 'وزير'], ['Politik', 'سياسة'], ['Demokratie', 'ديمقراطية'],
  ['Bürger', 'مواطن'], ['Kampagne', 'حملة']
], [
  ['Die Regierung kündigte eine neue Politik an.', 'الحكومة أعلنت سياسة جديدة.'],
  ['Die Wahl ist nächsten Monat.', 'الانتخابات الشهر القادم.'],
  ['Der Präsident besuchte das Land.', 'الرئيس زار البلاد.'],
  ['Die Bürger wählen.', 'المواطنون يصوتون.']
], [
  ['Die ___ kündigte eine neue Politik an.', ['Regierung', 'Wahl', 'Stimme'], 'Regierung', 'الحكومة.'],
  ['Die ___ ist nächsten Monat.', ['Wahl', 'Kampagne', 'Politik'], 'Wahl', 'الانتخابات.'],
  ['"Parlament" means:', ['برلمان', 'حكومة', 'وزير'], 'برلمان', 'البرلمان.'],
  ['"Demokratie" means:', ['ديمقراطية', 'حكومة', 'سياسة'], 'ديمقراطية', 'الديمقراطية.']
]),

L(82, 'Gesellschaft und soziale Fragen', [
  ['Gesellschaft', 'مجتمع'], ['Ungleichheit', 'عدم مساواة'], ['Armut', 'فقر'], ['Diskriminierung', 'تمييز'],
  ['Vielfalt', 'تنوع'], ['Inklusion', 'شمول'], ['Gerechtigkeit', 'عدالة'], ['Wohltätigkeit', 'عمل خيري'],
  ['Wohlfahrt', 'رفاهية'], ['Menschenrechte', 'حقوق الإنسان']
], [
  ['Gleichheit ist wichtig.', 'المساواة مهمة.'],
  ['Armut ist ein Problem.', 'الفقر مشكلة.'],
  ['Diskriminierung ist inakzeptabel.', 'التمييز غير مقبول.'],
  ['Vielfalt ist eine Stärke.', 'التنوع قوة.']
], [
  ['Which social value completes the statement «___ ist wichtig»?', ['Gleichheit', 'Armut', 'Diskriminierung'], 'Gleichheit', 'المساواة.'],
  ['___ ist ein Problem.', ['Armut', 'Vielfalt', 'Gerechtigkeit'], 'Armut', 'الفقر.'],
  ['"Ungleichheit" means:', ['عدم مساواة', 'مساواة', 'تنوع'], 'عدم مساواة', 'عدم المساواة.'],
  ['"Menschenrechte" means:', ['حقوق الإنسان', 'عدالة', 'رفاهية'], 'حقوق الإنسان', 'حقوق الإنسان.']
]),

L(83, 'Freiwilligenarbeit', [
  ['Freiwilliger', 'متطوع'], ['Wohltätigkeit', 'عمل خيري'], ['Spende', 'تبرع'], ['Spendensammlung', 'جمع تبرعات'],
  ['gemeinnützig', 'غير ربحي'], ['Gemeindedienst', 'خدمة مجتمعية'], ['helfen', 'يساعد'], ['beitragen', 'يساهم'],
  ['Anliegen', 'قضية'], ['Bewusstsein', 'وعي']
], [
  ['Ich bin Freiwilliger.', 'أنا أتطوع.'],
  ['Wir spendeten an die Wohltätigkeit.', 'تبرعنا للمؤسسة الخيرية.'],
  ['Wir organisieren eine Spendensammlung.', 'ننظم حملة لجمع التبرعات.'],
  ['Ich helfe in der Gemeinde.', 'أساعد في المجتمع.']
], [
  ['Which noun describes a person who gives time to community service?', ['Freiwilliger', 'Spende', 'Wohltätigkeit'], 'Freiwilliger', 'متطوع.'],
  ['___ an die Wohltätigkeit.', ['Wir spendeten', 'Freiwilliger', 'Bewusstsein'], 'Wir spendeten', 'تبرعنا.'],
  ['"Wohltätigkeit" means:', ['عمل خيري', 'تبرع', 'قضية'], 'عمل خيري', 'العمل الخيري.'],
  ['"Bewusstsein" means:', ['وعي', 'تبرع', 'حملة'], 'وعي', 'الوعي.']
]),

L(84, 'Wissenschaft und Forschung', [
  ['Forschung', 'بحث'], ['Experiment', 'تجربة'], ['Hypothese', 'فرضية'], ['Beweis', 'دليل'],
  ['Theorie', 'نظرية'], ['Entdeckung', 'اكتشاف'], ['Daten', 'بيانات'], ['Labor', 'مختبر'],
  ['Analyse', 'تحليل'], ['Ergebnisse', 'نتائج']
], [
  ['Wir führen Forschung durch.', 'نجري بحثاً.'],
  ['Das Experiment war erfolgreich.', 'التجربة نجحت.'],
  ['Die Theorie ist bewiesen.', 'النظرية مثبتة.'],
  ['Die Entdeckung ist erstaunlich.', 'الاكتشاف مذهل.']
], [
  ['Wir führen ___ durch.', ['Forschung', 'Theorie', 'Entdeckung'], 'Forschung', 'بحث.'],
  ['Das ___ war erfolgreich.', ['Experiment', 'Hypothese', 'Daten'], 'Experiment', 'تجربة.'],
  ['"Hypothese" means:', ['فرضية', 'نظرية', 'دليل'], 'فرضية', 'الفرضية.'],
  ['"Beweis" means:', ['دليل', 'بيانات', 'تحليل'], 'دليل', 'الدليل.']
]),

L(85, 'Weltraum', [
  ['Weltraum', 'فضاء'], ['Universum', 'كون'], ['Planet', 'كوكب'], ['Galaxie', 'مجرة'],
  ['Astronaut', 'رائد فضاء'], ['Satellit', 'قمر صناعي'], ['Raumschiff', 'مركبة فضائية'], ['Umlaufbahn', 'مدار'],
  ['Mission', 'مهمة'], ['Start', 'إطلاق']
], [
  ['Der Weltraum ist riesig.', 'الفضاء واسع.'],
  ['Astronauten arbeiten.', 'رواد الفضاء يعملون.'],
  ['Der Mond ist der Satellit der Erde.', 'القمر تابع للأرض.'],
  ['Der Start war erfolgreich.', 'الإطلاق نجح.']
], [
  ['Der ___ ist riesig.', ['Weltraum', 'Galaxie', 'Umlaufbahn'], 'Weltraum', 'الفضاء.'],
  ['Der ___ war erfolgreich.', ['Start', 'Umlaufbahn', 'Raumschiff'], 'Start', 'الإطلاق.'],
  ['"Astronaut" means:', ['رائد فضاء', 'مجرة', 'كوكب'], 'رائد فضاء', 'رائد الفضاء.'],
  ['"Galaxie" means:', ['مجرة', 'كون', 'كوكب'], 'مجرة', 'المجرة.']
]),

L(86, 'Geschichte', [
  ['alt', 'قديم'], ['mittelalterlich', 'قروسطي'], ['modern', 'حديث'], ['Revolution', 'ثورة'],
  ['Reich', 'إمبراطورية'], ['Zivilisation', 'حضارة'], ['Jahrhundert', 'قرن'], ['Archäologie', 'علم الآثار'],
  ['Artefakt', 'قطعة أثرية'], ['historisch', 'تاريخي']
], [
  ['Das alte Ägypten war groß.', 'مصر القديمة عظيمة.'],
  ['Die Revolution veränderte die Geschichte.', 'الثورة غيرت التاريخ.'],
  ['Das römische Reich war groß.', 'الإمبراطورية الرومانية كبيرة.'],
  ['Archäologie entdeckt die Vergangenheit.', 'علم الآثار يكتشف الماضي.']
], [
  ['Das ___ Ägypten war groß.', ['alte', 'moderne', 'mittelalterliche'], 'alte', 'القديمة.'],
  ['Das römische ___ war groß.', ['Reich', 'Revolution', 'Jahrhundert'], 'Reich', 'الإمبراطورية.'],
  ['"mittelalterlich" means:', ['قروسطي', 'حديث', 'قديم'], 'قروسطي', 'قروسطي.'],
  ['"Artefakt" means:', ['قطعة أثرية', 'حضارة', 'قرن'], 'قطعة أثرية', 'القطعة الأثرية.']
]),

L(87, 'Sprachen und Kommunikation', [
  ['fließend', 'طليق'], ['zweisprachig', 'ثنائي اللغة'], ['Muttersprachler', 'ناطق أصلي'], ['Akzent', 'لكنة'],
  ['Dialekt', 'لهجة'], ['übersetzen', 'يترجم'], ['dolmetschen', 'يترجم شفهياً'], ['Muttersprache', 'لغة أم'],
  ['Fremdsprache', 'لغة أجنبية'], ['kommunizieren', 'يتواصل']
], [
  ['Ich spreche fließend Englisch.', 'أنا طليق في الإنجليزية.'],
  ['Er ist zweisprachig.', 'هو ثنائي اللغة.'],
  ['Das Übersetzen ist schwierig.', 'الترجمة صعبة.'],
  ['Ich brauche einen Dolmetscher.', 'أحتاج مترجماً.']
], [
  ['Ich spreche ___ Englisch.', ['fließend', 'zweisprachig', 'Muttersprachler'], 'fließend', 'طليق.'],
  ['Which phrase can describe a learner’s language ability?', ['zweisprachig', 'fließend', 'Muttersprachler'], 'zweisprachig', 'ثنائي اللغة.'],
  ['"Akzent" means:', ['لكنة', 'لهجة', 'لغة'], 'لكنة', 'اللكنة.'],
  ['"Muttersprache" means:', ['لغة أم', 'لغة أجنبية', 'لهجة'], 'لغة أم', 'اللغة الأم.']
]),

L(88, 'Zeitmanagement', [
  ['Frist', 'موعد نهائي'], ['Priorität', 'أولوية'], ['Multitasking', 'تعدد المهام'], ['aufchieben', 'يؤجل'],
  ['Zeitplan', 'جدول'], ['Agenda', 'أجندة'], ['effizient', 'فعال'], ['zeitaufwendig', 'مستهلك للوقت'],
  ['organisieren', 'ينظم'], ['sich konzentrieren', 'يركز']
], [
  ['Du solltest Prioritäten setzen.', 'يجب ترتيب أولوياتك.'],
  ['Schieb es nicht auf.', 'لا تؤجل.'],
  ['Mein Zeitplan ist voll.', 'جدولي مزدحم.'],
  ['Ich muss mich konzentrieren.', 'أحتاج للتركيز.']
], [
  ['Du solltest ___ setzen.', ['Prioritäten', 'aufchieben', 'Multitasking'], 'Prioritäten', 'ترتب أولوياتك.'],
  ['Mein ___ ist voll.', ['Zeitplan', 'Priorität', 'Konzentration'], 'Zeitplan', 'جدولي.'],
  ['"aufchieben" means:', ['يؤجل', 'ينظم', 'يركز'], 'يؤجل', 'التأجيل.'],
  ['"zeitaufwendig" means:', ['مستهلك للوقت', 'سريع', 'فعال'], 'مستهلك للوقت', 'مستهلك للوقت.']
]),

L(89, 'Entscheidungen', [
  ['entscheiden', 'يقرر'], ['Wahl', 'خيار'], ['Option', 'خيار متاح'], ['Alternative', 'بديل'],
  ['in Betracht ziehen', 'يفكر في'], ['abwägen', 'يوازن'], ['Konsequenz', 'نتيجة'], ['sich entscheiden', 'يتخذ قراره'],
  ['bedauern', 'ندم'], ['Dilemma', 'معضلة']
], [
  ['Ich habe meine Entscheidung getroffen.', 'اتخذت قراري.'],
  ['Ich habe zwei Optionen.', 'لدي خياران.'],
  ['Ich erwäge Alternativen.', 'أفكر في البدائل.'],
  ['Entscheide dich.', 'اتخذ قرارك.']
], [
  ['Ich habe meine ___ getroffen.', ['Entscheidung', 'Wahl', 'Dilemma'], 'Entscheidung', 'قراري.'],
  ['Ich habe zwei ___', ['Optionen', 'Entscheidungen', 'Bedauern'], 'Optionen', 'خياران.'],
  ['"Dilemma" means:', ['معضلة', 'خيار', 'قرار'], 'معضلة', 'المعضلة.'],
  ['"Konsequenz" means:', ['نتيجة', 'بديل', 'خيار'], 'نتيجة', 'النتيجة.']
]),

L(90, 'Erfolg und Misserfolg', [
  ['Erfolg haben', 'ينجح'], ['erreichen', 'يحقق'], ['erfüllen', 'ينجز'], ['Ziel', 'هدف'],
  ['Ambition', 'طموح'], ['Misserfolg', 'فشل'], ['überwinden', 'يتغلب على'], ['kämpfen', 'يكافح'],
  ['Ausdauer', 'مثابرة'], ['Potenzial', 'إمكانية']
], [
  ['Ich hatte Erfolg in der Prüfung.', 'نجحت في الامتحان.'],
  ['Ich habe mein Ziel erreicht.', 'حققت هدفي.'],
  ['Wir haben Schwierigkeiten überwunden.', 'تغلبنا على الصعوبات.'],
  ['Ausdauer ist wichtig.', 'المثابرة مهمة.']
], [
  ['___ in der Prüfung.', ['Ich hatte Erfolg', 'Ich erreichte', 'Ich überwand'], 'Ich hatte Erfolg', 'نجحت.'],
  ['Ich habe mein ___ erreicht.', ['Ziel', 'Erfolg', 'Ausdauer'], 'Ziel', 'هدفي.'],
  ['"überwinden" means:', ['يتغلب على', 'ينجح', 'يكافح'], 'يتغلب على', 'يتغلب على.'],
  ['Which quality helps someone continue despite difficulties on the way to a goal?', ['مثابرة', 'فشل', 'هدف'], 'مثابرة', 'المثابرة.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_B1.push(

L(91, 'Meinung äußern', [
  ['meiner Meinung nach', 'في رأيي'], ['ich glaube', 'أعتقد'], ['persönlich', 'شخصياً'], ['aus meiner Sicht', 'من وجهة نظري'],
  ['ich stimme zu', 'أوافق'], ['ich stimme nicht zu', 'لا أوافق'], ['ich verstehe deinen Punkt', 'أرى وجهة نظرك'], ['das ist wahr', 'هذا صحيح'],
  ['genau', 'بالضبط'], ['ich fürchte', 'أخشى']
], [
  ['Meiner Meinung nach ist das besser.', 'في رأيي، هذا أفضل.'],
  ['Ich glaube, du hast Recht.', 'أعتقد أنك على حق.'],
  ['Persönlich stimme ich nicht zu.', 'شخصياً، لا أوافق.'],
  ['Ich verstehe deinen Punkt.', 'أرى وجهة نظرك.']
], [
  ['___ ist das besser.', ['Meiner Meinung nach', 'Meinung nach', 'Meine Meinung'], 'Meiner Meinung nach', 'Meiner Meinung nach.'],
  ['Ich ___ dir zu.', ['stimme', 'bin', 'habe'], 'stimme', 'أوافق.'],
  ['"persönlich" means:', ['شخصياً', 'رسمياً', 'علنياً'], 'شخصياً', 'شخصياً.'],
  ['"ich verstehe deinen Punkt" means:', ['أرى وجهة نظرك', 'أوافق', 'أرفض'], 'أرى وجهة نظرك', 'أرى وجهة نظرك.']
]),

L(92, 'Vorschläge machen', [
  ['vorschlagen', 'يقترح'], ['empfehlen', 'يوصي'], ['wie wäre es mit', 'ما رأيك في'], ['warum nicht', 'لمَ لا'],
  ['lass uns', 'دعنا'], ['sollen wir', 'هل'], ['es könnte eine gute Idee sein', 'قد تكون فكرة جيدة'], ['du könntest', 'يمكنك'],
  ['in Betracht ziehen', 'يفكر في'], ['versuchen', 'يحاول']
], [
  ['Ich schlage vor, den Termin auf Freitag zu verschieben.', 'أقترح تأجيل الموعد إلى يوم الجمعة.'],
  ['Ich empfehle dieses Restaurant.', 'أوصي بهذا المطعم.'],
  ['Wie wäre es mit einem Film?', 'ما رأيك في فيلم؟'],
  ['Warum probieren wir es nicht?', 'لمَ لا نجرب؟']
], [
  ['Ich ___ vor zu gehen.', ['schlage', 'empfehle', 'ziehe'], 'schlage', 'أقترح.'],
  ['Wie wäre es mit ___ Film?', ['einem', 'ein', 'einen'], 'einem', 'Mit + Dativ.'],
  ['"empfehlen" means:', ['يوصي', 'يقترح', 'يحاول'], 'يوصي', 'يوصي.'],
  ['"warum nicht" is used for:', ['الاقتراح', 'الأمر', 'الرفض'], 'الاقتراح', 'الاقتراح.']
]),

L(93, 'Ratschläge geben', [
  ['solltest', 'ينبغي'], ['musst', 'يجب عليك'], ['wäre besser', 'من الأفضل'], ['warum nicht', 'لمَ لا'],
  ['an deiner Stelle', 'لو كنت مكانك'], ['Rat', 'نصيحة'], ['empfehlen', 'يوصي'], ['vorschlagen', 'يقترح'],
  ['in Betracht ziehen', 'يفكر في'], ['gute Idee', 'فكرة جيدة']
], [
  ['Du solltest dich ausruhen.', 'يجب أن ترتاح.'],
  ['Es wäre besser, einen Arzt zu sehen.', 'من الأفضل أن ترى الطبيب.'],
  ['An deiner Stelle würde ich mich entschuldigen.', 'لو كنت مكانك، سأعتذر.'],
  ['Ich rate dir zu studieren.', 'أنصحك بالدراسة.']
], [
  ['Du ___ dich ausruhen.', ['solltest', 'sollst a', 'solltest a'], 'solltest', 'Solltest + Infinitiv.'],
  ['An deiner ___ würde ich gehen.', ['Stelle', 'Platz', 'Ort'], 'Stelle', 'An deiner Stelle.'],
  ['"Rat" means:', ['نصيحة', 'أمر', 'طلب'], 'نصيحة', 'النصيحة.'],
  ['"wäre besser" +', ['zu + Infinitiv', 'dass', 'Indikativ'], 'zu + Infinitiv', 'Wäre besser + zu + Infinitiv.']
]),

L(94, 'Beschwerden und Entschuldigungen', [
  ['sich beschweren', 'يشتكي'], ['sich entschuldigen', 'يعتذر'], ['Beschwerde einlegen', 'يقدم شكوى'], ['es tut mir leid', 'أنا آسف'],
  ['ich entschuldige mich', 'أعتذر'], ['Entschuldigung', 'عذراً'], ['es wird nicht wieder vorkommen', 'لن يتكرر'], ['Erstattung', 'استرداد'],
  ['Schuld', 'خطأ'], ['lösen', 'يحل']
], [
  ['Ich möchte mich beschweren.', 'أريد أن أشتكي.'],
  ['Ich entschuldige mich für die Verspätung.', 'أعتذر عن التأخير.'],
  ['Es ist meine Schuld.', 'هذا خطئي.'],
  ['Ich werde das Problem lösen.', 'سأحل المشكلة.']
], [
  ['Ich möchte mich ___', ['beschweren', 'entschuldigen', 'lösen'], 'beschweren', 'أشتكي.'],
  ['Ich ___ für die Verspätung.', ['entschuldige mich', 'beschwere mich', 'Erstattung'], 'entschuldige mich', 'أعتذر.'],
  ['"Schuld" means:', ['خطأ', 'شكوى', 'اعتذار'], 'خطأ', 'الخطأ.'],
  ['"Erstattung" means:', ['استرداد', 'شكوى', 'اعتذار'], 'استرداد', 'الاسترداد.']
]),

L(95, 'Personen und Dinge beschreiben', [
  ['groß', 'طويل'], ['schlank', 'نحيف'], ['lockig', 'مجعد'], ['Bart', 'لحية'],
  ['freundlich', 'ودود'], ['großzügig', 'كريم'], ['zuverlässig', 'موثوق'], ['modern', 'حديث'],
  ['geräumig', 'واسع'], ['bequem', 'مريح']
], [
  ['Er ist groß und schlank.', 'هو طويل ونحيف.'],
  ['Seine Haare sind lockig.', 'شعره مجعد.'],
  ['Sie ist freundlich.', 'هي ودودة.'],
  ['Das Haus ist geräumig.', 'المنزل واسع.']
], [
  ['Er ist groß und ___', ['schlank', 'lockig', 'modern'], 'schlank', 'نحيف.'],
  ['Which adjective describes the friendly character of a person?', ['freundlich', 'geräumig', 'modern'], 'freundlich', 'ودودة.'],
  ['"geräumig" means:', ['واسع', 'مريح', 'حديث'], 'واسع', 'واسع.'],
  ['"zuverlässig" means:', ['موثوق', 'ودود', 'كريم'], 'موثوق', 'موثوق.']
]),

L(96, 'Geschichten erzählen', [
  ['es war einmal', 'كان يا ما كان'], ['eines Tages', 'في يوم من الأيام'], ['plötzlich', 'فجأة'], ['am Ende', 'في النهاية'],
  ['dann', 'ثم'], ['danach', 'بعد ذلك'], ['schließlich', 'أخيراً'], ['glücklicherweise', 'لحسن الحظ'],
  ['leider', 'لسوء الحظ'], ['kurz gesagt', 'باختصار']
], [
  ['Es war einmal.', 'كان يا ما كان.'],
  ['Eines Tages.', 'في يوم من الأيام.'],
  ['Plötzlich.', 'فجأة.'],
  ['Am Ende.', 'في النهاية.']
], [
  ['___ war einmal.', ['Es', 'Ein', 'Das'], 'Es', 'Es war einmal.'],
  ['___ Tages.', ['Eines', 'Ein', 'Einen'], 'Eines', 'Eines Tages.'],
  ['"plötzlich" means:', ['فجأة', 'أخيراً', 'ثم'], 'فجأة', 'فجأة.'],
  ['"am Ende" means:', ['في النهاية', 'في البداية', 'فجأة'], 'في النهاية', 'في النهاية.']
]),

L(97, 'Wünsche und Bedauern', [
  ['wenn nur', 'يا ليت'], ['ich wünschte', 'يا ليت'], ['bedauern', 'ندم'], ['hätte machen sollen', 'كان ينبغي'],
  ['hätte machen können', 'كان بإمكانه'], ['ich wünschte, ich hätte', 'أتمنى لو كنت قد'], ['ich wünschte, ich könnte', 'أتمنى لو كنت أستطيع'],
  ['wenn ich nur hätte', 'لو فقط كنت قد'], ['ich bedauere', 'أندم على'], ['ich wünschte, ich wäre', 'أتمنى لو كنت']
], [
  ['Ich wünschte, ich könnte.', 'أتمنى لو كنت أستطيع.'],
  ['Ich wünschte, ich hätte studiert.', 'أتمنى لو درست.'],
  ['Ich bedauere das.', 'أندم على ذلك.'],
  ['Ich hätte gehen sollen.', 'كان ينبغي أن أذهب.']
], [
  ['Ich wünschte, ich ___ studiert.', ['hätte', 'habe', 'habe gehabt'], 'hätte', 'Ich wünschte + Plusquamperfekt.'],
  ['Ich ___ das.', ['bedauere', 'wünsche', 'wenn'], 'bedauere', 'أندم.'],
  ['What does «wenn nur» express when introducing a wish?', ['لو فقط', 'إذا', 'لأن'], 'لو فقط', 'لو فقط.'],
  ['"hätte machen sollen" +', ['Partizip II', 'Infinitiv', 'Gerundium'], 'Partizip II', 'Hätte + Partizip II + sollen.']
]),

L(98, 'Vorhersagen', [
  ['vorhersagen', 'يتنبأ'], ['Prognose', 'توقعات'], ['wird', 'سوف'], ['dürfte', 'من المرجح'],
  ['könnte', 'قد'], ['wahrscheinlich', 'على الأرجح'], ['definitiv', 'بالتأكيد'], ['vermutlich', 'على الأرجح'],
  ['unwahrscheinlich', 'غير محتمل'], ['erwarten', 'يتوقع']
], [
  ['Ich erwarte, dass es regnet.', 'أتوقع أن تمطر.'],
  ['Er wird wahrscheinlich gewinnen.', 'من المحتمل أن يفوز.'],
  ['Es könnte passieren.', 'ربما يحدث.'],
  ['Ich werde definitiv gehen.', 'بالتأكيد سأذهب.']
], [
  ['Es ist ___ Regen.', ['wahrscheinlich', 'definitiv', 'unwahrscheinlich'], 'wahrscheinlich', 'محتمل.'],
  ['Es ___ passieren.', ['könnte', 'muss', 'sollte'], 'könnte', 'قد.'],
  ['"Prognose" means:', ['توقعات', 'تنبؤ', 'احتمال'], 'توقعات', 'التوقعات.'],
  ['"vorhersagen" means:', ['يتنبأ', 'يتوقع', 'يعرف'], 'يتنبأ', 'يتنبأ.']
]),

L(99, 'Vergleichen und Kontrastieren', [
  ['im Vergleich zu', 'مقارنة بـ'], ['im Gegensatz dazu', 'على النقيض'], ['während', 'بينما'], ['hingegen', 'في المقابل'],
  ['andererseits', 'من ناحية أخرى'], ['ähnlich', 'بالمثل'], ['ebenso', 'كذلك'], ['beide', 'كلا'],
  ['keiner', 'لا هذا ولا ذاك'], ['dasselbe wie', 'نفس']
], [
  ['Im Vergleich zu gestern ist das Wetter besser.', 'مقارنة بالأمس، الجو أفضل.'],
  ['Im Gegensatz dazu.', 'على النقيض.'],
  ['Während er Tee mag, bevorzugt sie Kaffee.', 'بينما هو يحب الشاي، هي تفضل القهوة.'],
  ['Andererseits.', 'من ناحية أخرى.']
], [
  ['___ gestern ist das Wetter besser.', ['Im Vergleich zu', 'Im Gegensatz', 'Ähnlich'], 'Im Vergleich zu', 'Im Vergleich zu.'],
  ['___ er Tee mag, bevorzugt sie Kaffee.', ['Während', 'Im Vergleich', 'Ähnlich'], 'Während', 'Während = بينما.'],
  ['"andererseits" means:', ['من ناحية أخرى', 'بالمثل', 'على النقيض'], 'من ناحية أخرى', 'من ناحية أخرى.'],
  ['"ähnlich" means:', ['بالمثل', 'على النقيض', 'بينما'], 'بالمثل', 'بالمثل.']
]),

L(100, 'Abschlussprüfung B1', [
  ['Erfahrung', 'خبرة'], ['verbessern', 'يحسن'], ['erreichen', 'يحقق'], ['Gelegenheit', 'فرصة'],
  ['Herausforderung', 'تحدٍ'], ['selbstbewusst', 'واثق'], ['Erfolg', 'نجاح'], ['Reise', 'رحلة'],
  ['Ziel', 'هدف'], ['Ausdauer', 'مثابرة']
], [
  ['Ich habe aus meiner Erfahrung gelernt.', 'تعلمت من تجربتي.'],
  ['Ich möchte meine Sprache verbessern.', 'أريد تحسين لغتي.'],
  ['Das ist eine großartige Gelegenheit.', 'هذه فرصة رائعة.'],
  ['Herausforderungen machen uns stärker.', 'التحديات تجعلنا أقوى.']
], [
  ['Ich möchte mein Deutsch ___', ['verbessern', 'erreichen', 'herausfordern'], 'verbessern', 'أحسّن.'],
  ['Das ist eine große ___', ['Gelegenheit', 'Ausdauer', 'Ziel'], 'Gelegenheit', 'فرصة.'],
  ['In long-term achievement, what does «Ausdauer» describe?', ['مثابرة', 'نجاح', 'تحدٍ'], 'مثابرة', 'المثابرة.'],
  ['"Selbstvertrauen" means:', ['ثقة', 'نجاح', 'خبرة'], 'ثقة', 'الثقة.']
])

);

/* ===== فحص السلامة ===== */
(function validateDeB1() {
  const lessons = window.LESSONS_B1;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'de-b1-' + String(index + 1).padStart(3, '0');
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
    throw new Error('Repeated German assessment stems detected in de-b1.js.');
  }

  if (errors.length) {
    console.error('DE B1 validation errors:', errors);
  } else {
    console.log('DE B1 loaded successfully: 100 lessons.');
  }
})();

})();