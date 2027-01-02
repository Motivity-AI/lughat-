(function () {
'use strict';

window.LESSONS_B2 = [];

const L = (n, t, w, s, c) => ({
  id: 'de-b2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_B2.push(

L(1, 'Gemischt Konditionalsätze', [
  ['hätte gemacht', 'كان قد فعل'], ['wäre gegangen', 'كان قد ذهب'], ['wäre', 'سيكون'], ['hätte gelernt', 'كان قد درس'],
  ['Vergangenheit', 'الماضي'], ['Gegenwart', 'الحاضر'], ['Hypothese', 'فرضية'], ['Bedauern', 'ندم']
], [
  ['Wenn ich studiert hätte, wäre ich jetzt an der Universität.', 'لو درست، لكنت الآن في الجامعة.'],
  ['Wenn ich reich wäre, hätte ich letztes Jahr reisen können.', 'لو كنت غنياً، لسافرت العام الماضي.'],
  ['Wenn sie es gewusst hätte, wäre sie nicht gegangen.', 'لو عرفت، لما رحلت.'],
  ['Wenn wir Zeit gehabt hätten, wären wir gegangen.', 'لو كان عندنا وقت، لكنا ذهبنا.']
], [
  ['Wenn ich studiert hätte, ___ ich jetzt an der Universität.', ['wäre', 'hätte', 'werde'], 'wäre', 'نتيجة حاضرة = wäre.'],
  ['Wenn ich reich wäre, ___ ich letztes Jahr reisen können.', ['hätte', 'wäre', 'werde'], 'hätte', 'نتيجة ماضية = hätte + Partizip II.'],
  ['Gemischte Konditionalsätze verbinden:', ['Vergangenheit und Gegenwart', 'Gegenwart und Zukunft', 'Vergangenheit und Zukunft'], 'Vergangenheit und Gegenwart', 'يمزجون الأزمنة.'],
  ['« Wenn + Plusquamperfekt » drückt aus:', ['irreale Vergangenheit', 'Sicherheit', 'Zukunft'], 'irreale Vergangenheit', 'ماضٍ افتراضي.']
]),

L(2, 'Hypothesen mit « falls »', [
  ['falls', 'في حال'], ['Konjunktiv II', 'الشرط (صيغة)'], ['Eventualität', 'احتمال'], ['vorsehen', 'يتوقع'],
  ['Regenschirm', 'مظلة'], ['Versicherung', 'تأمين'], ['Verspätung', 'تأخير'], ['Vorsicht', 'احتياط']
], [
  ['Nimm einen Regenschirm, falls es regnet.', 'خذ مظلة في حال أمطرت.'],
  ['Ich rufe dich an, falls ich spät bin.', 'سأتصل بك في حال تأخرت.'],
  ['Behalte die Kopie, falls du das Original verlierst.', 'احتفظ بالنسخة في حال فقدت الأصل.'],
  ['Ich nehme eine Versicherung, falls etwas passiert.', 'سآخذ تأميناً في حال حدث شيء.']
], [
  ['Nimm einen Regenschirm, falls es ___', ['regnet', 'regnen wird', 'regnete'], 'regnet', 'Falls + Präsens.'],
  ['« falls » wird gefolgt von:', ['Präsens oder Konjunktiv II', 'nur Konjunktiv II', 'nur Infinitiv'], 'Präsens oder Konjunktiv II', 'Falls + مضارع/كونيونكتيف.'],
  ['« falls » bedeutet:', ['في حال', 'لكي', 'لأن'], 'في حال', 'Falls = في حال.'],
  ['Ich rufe dich an, ___ ich spät bin.', ['falls', 'damit', 'weil'], 'falls', 'Falls + Präsens.']
]),

L(3, '« Vorausgesetzt, dass » + Konjunktiv', [
  ['vorausgesetzt, dass', 'بشرط أن'], ['Konjunktiv II', 'الشرط (صيغة)'], ['Hoffnung', 'أمل'], ['Wunsch', 'رغبة'],
  ['bestehen', 'ينجح'], ['Gesundheit', 'صحة'], ['Bedingung', 'شرط'], ['Zukunft', 'مستقبل']
], [
  ['Vorausgesetzt, dass du bestehst!', 'بشرط أن تنجح!'],
  ['Vorausgesetzt, dass er gesund ist.', 'بشرط أن يكون بصحة جيدة.'],
  ['Ich komme, vorausgesetzt, dass du nicht zu spät kommst.', 'سآتي بشرط ألا تتأخر.'],
  ['Vorausgesetzt, dass alle uns helfen.', 'بشرط أن يساعدنا الجميع.']
], [
  ['Vorausgesetzt, dass du ___', ['bestehst', 'bestehen wirst', 'bestand'], 'bestehst', 'Präsens مع vorausgesetzt dass.'],
  ['« vorausgesetzt, dass » wird gefolgt von:', ['Präsens', 'nur Plusquamperfekt', 'Infinitiv'], 'Präsens', 'Präsens.'],
  ['« vorausgesetzt, dass » bedeutet:', ['بشرط أن', 'لكي', 'لأن'], 'بشرط أن', 'بشرط أن.'],
  ['Vorausgesetzt, dass er gesund ___', ['ist', 'sein wird', 'war'], 'ist', 'Präsens.']
]),

L(4, '« Unter der Bedingung, dass »', [
  ['unter der Bedingung, dass', 'بشرط أن'], ['Konjunktiv II', 'الشرط (صيغة)'], ['Annahme', 'قبول'], ['Abkommen', 'اتفاق'],
  ['Verhandlung', 'تفاوض'], ['Garantie', 'ضمان'], ['Ausnahme', 'استثناء'], ['Notwendigkeit', 'ضرورة']
], [
  ['Ich akzeptiere unter der Bedingung, dass du es erklärst.', 'أوافق بشرط أن تشرح.'],
  ['Ich gehe unter der Bedingung, dass wir nicht zu spät kommen.', 'سأذهب بشرط ألا نتأخر.'],
  ['Wir unterschreiben unter der Bedingung, dass wir den Vertrag lesen.', 'سنوقع بشرط أن نقرأ العقد.'],
  ['Ich zahle unter der Bedingung, dass ich eine Quittung bekomme.', 'سأدفع بشرط أن أحصل على إيصال.']
], [
  ['Ich akzeptiere unter der Bedingung, dass du es ___', ['erklärst', 'erklären wirst', 'erklärtest'], 'erklärst', 'Präsens.'],
  ['« unter der Bedingung, dass » wird gefolgt von:', ['Präsens', 'nur Konjunktiv II', 'Infinitiv'], 'Präsens', 'Präsens.'],
  ['« unter der Bedingung, dass » bedeutet:', ['بشرط أن', 'لكي', 'لأن'], 'بشرط أن', 'بشرط أن.'],
  ['Wir unterschreiben unter der Bedingung, dass wir den Vertrag ___', ['lesen', 'lesen werden', 'lasen'], 'lesen', 'Präsens.']
]),

L(5, 'Der dritte Konditional (Irrealis der Vergangenheit)', [
  ['hätte gemacht', 'كنت سأفعل'], ['wäre gegangen', 'كنت سأذهب'], ['Bedauern', 'الندم'], ['Vergangenheit', 'الماضي'],
  ['nicht haben', 'لم يكن'], ['bestehen', 'ينجح'], ['sich entschuldigen', 'يعتذر'], ['reagieren', 'يتفاعل']
], [
  ['Wenn ich mehr gelernt hätte, hätte ich bestanden.', 'لو درست أكثر، لنجحت.'],
  ['Wenn ich es gewusst hätte, hätte ich mich entschuldigt.', 'لو عرفت، لكنت اعتذرت.'],
  ['Wenn wir uns nicht verspätet hätten, hätten wir den Zug nicht verpasst.', 'لو لم نتأخر، لما فاتنا القطار.'],
  ['Wenn ich Zeit gehabt hätte, wäre ich gegangen.', 'لو كان عندي وقت، لكنت ذهبت.']
], [
  ['Wenn ich mehr gelernt hätte, ___ ich bestanden.', ['hätte', 'wäre', 'werde'], 'hätte', 'Ergebnis: hätte + Partizip II.'],
  ['Wenn ich es gewusst hätte, ___ ich mich entschuldigt.', ['hätte', 'wäre', 'werde'], 'hätte', 'Ergebnis: hätte + Partizip II.'],
  ['Der dritte Konditional beschreibt:', ['irreale Vergangenheit', 'Gegenwart', 'Zukunft'], 'irreale Vergangenheit', 'ماضٍ افتراضي.'],
  ['Wenn + Plusquamperfekt →', ['hätte/wäre + Partizip II', 'würde + Infinitiv', 'Präsens'], 'hätte/wäre + Partizip II', 'النتيجة الصحيحة.']
]),

L(6, 'Inversion in formellen Fragen', [
  ['Haben Sie?', 'هل لديكم؟'], ['Kann ich?', 'هل يمكنني؟'], ['Sind Sie?', 'هل أنتم؟'], ['Hat er?', 'هل لديه؟'],
  ['formell', 'رسمي'], ['Hochsprache', 'لغة فصحى'], ['Subjekt', 'فاعل'], ['Verb', 'فعل']
], [
  ['هل تتحدث الإنجليزية؟', 'Sprechen Sie Englisch?'],
  ['هل يمكنني الدخول؟', 'Darf ich eintreten?'],
  ['هل لديك وقت؟', 'Haben Sie Zeit?'],
  ['هل هي معلمة؟', 'Ist sie Lehrerin?']
], [
  ['___ Sie Englisch? (هل تتحدث الإنجليزية؟)', ['Sprechen', 'Sprichst', 'Spricht'], 'Sprechen', 'Inversion: Verb + Subjekt.'],
  ['___ ich eintreten? (هل يمكنني الدخول؟)', ['Darf', 'Dürfte', 'Darfst'], 'Darf', 'Inversion: darf + ich.'],
  ['Inversion bedeutet:', ['Verb vor Subjekt', 'Subjekt vor Verb', 'kein Subjekt'], 'Verb vor Subjekt', 'الفعل قبل الفاعل.'],
  ['Inversion wird verwendet in:', ['der Hochsprache', 'der Umgangssprache', 'im Slang'], 'der Hochsprache', 'في اللغة الفصحى.']
]),

L(7, 'Inversion nach negativen Adverbien', [
  ['kaum', 'بالكاد'], ['selten', 'نادراً'], ['nie', 'أبداً'], ['nirgendwo', 'في أي مكان'],
  ['in keinem Fall', 'لا بأي حال'], ['höchstens', 'على الأكثر'], ['mindestens', 'على الأقل'], ['Inversion', 'قلب']
], [
  ['نادراً ما أذهب إلى هناك.', 'Selten gehe ich dorthin.'],
  ['بالكاد وصل حتى رنّ الهاتف.', 'Kaum war er angekommen, klingelte das Telefon.'],
  ['لم أرَ شيئاً كهذا من قبل.', 'Nie habe ich so etwas gesehen.'],
  ['لا بأي حال يمكنني قبول ذلك.', 'In keinem Fall kann ich das akzeptieren.']
], [
  ['Selten ___ dorthin.', ['gehe ich', 'ich gehe', 'ich gehe nicht'], 'gehe ich', 'Inversion بعد Selten.'],
  ['Kaum ___ angekommen, klingelte das Telefon.', ['war er', 'er war', 'war'], 'war er', 'Inversion بعد Kaum.'],
  ['Inversion wird verwendet nach:', ['negativen Adverbien am Satzanfang', 'positiven Adverbien', 'Nomen'], 'negativen Adverbien am Satzanfang', 'بعد الظروف المنفية.'],
  ['« in keinem Fall » bedeutet:', ['لا بأي حال', 'immer', 'manchmal'], 'لا بأي حال', 'لا بأي حال.']
]),

L(8, 'Konjunktiv II: Bildung', [
  ['würde machen', 'سأفعل'], ['wäre', 'كان'], ['hätte', 'ملك'], ['könnte', 'استطاع'],
  ['müsste', 'يجب'], ['sollte', 'ينبغي'], ['dürfte', 'يُسمح'], ['wollte', 'أراد']
], [
  ['أريد أن أذهب.', 'Ich würde gern gehen.'],
  ['لو كان عندي وقت.', 'Wenn ich Zeit hätte.'],
  ['كان بإمكاني المساعدة.', 'Ich könnte helfen.'],
  ['يجب أن أذهب.', 'Ich müsste gehen.']
], [
  ['Ich ___ gern gehen.', ['würde', 'werde', 'wurde'], 'würde', 'Konjunktiv II: würde + Infinitiv.'],
  ['Wenn ich Zeit ___', ['hätte', 'habe', 'hatte'], 'hätte', 'Konjunktiv II: hätte.'],
  ['Konjunktiv II von « sein » (ich):', ['wäre', 'bin', 'war'], 'wäre', 'Konjunktiv II من sein.'],
  ['Konjunktiv II wird gebildet mit:', ['würde + Infinitiv oder eigene Formen', 'nur würde + Infinitiv', 'nur eigene Formen'], 'würde + Infinitiv oder eigene Formen', 'التركيب الصحيح.']
]),

L(9, 'Konjunktiv II in Wünschen und Höflichkeit', [
  ['ich wünschte', 'أتمنى لو'], ['wenn nur', 'لو فقط'], ['hätte', 'ملك'], ['wäre', 'كان'],
  ['könnte', 'استطاع'], ['Bedauern', 'ندم'], ['Höflichkeit', 'تهذيب'], ['Wunsch', 'رغبة']
], [
  ['أتمنى لو كنت أطول.', 'Ich wünschte, ich wäre größer.'],
  ['لو فقط أعرف الجواب.', 'Wenn ich nur die Antwort wüsste.'],
  ['هل يمكنك مساعدتي؟', 'Könnten Sie mir helfen?'],
  ['كان ينبغي أن أدرس أكثر.', 'Ich hätte mehr lernen sollen.']
], [
  ['Ich wünschte, ich ___ größer.', ['wäre', 'bin', 'werde sein'], 'wäre', 'Konjunktiv II: wäre.'],
  ['Wenn ich nur die Antwort ___', ['wüsste', 'weiß', 'werde wissen'], 'wüsste', 'Konjunktiv II من wissen.'],
  ['« Könnten Sie? » ist:', ['höflich', 'unhöflich', 'ein Befehl'], 'höflich', 'مهذب.'],
  ['« Wenn nur » bedeutet:', ['لو فقط', 'wenn', 'weil'], 'لو فقط', 'لو فقط.']
]),

L(10, 'Konjunktiv II der Vergangenheit', [
  ['hätte gemacht', 'كان قد فعل'], ['wäre gegangen', 'كان قد ذهب'], ['hätte gesagt', 'كان قد قال'], ['wäre gekommen', 'كان قد جاء'],
  ['Bedauern', 'ندم'], ['Vergangenheit', 'ماضٍ'], ['ich wünschte', 'أتمنى لو'], ['hätte nicht', 'لم يكن قد']
], [
  ['أتمنى لو درست أكثر.', 'Ich wünschte, ich hätte mehr gelernt.'],
  ['لو فقط لم أقل ذلك.', 'Wenn ich nur das nicht gesagt hätte.'],
  ['لو فقط ذهبت معك.', 'Wenn ich nur mitgekommen wäre.'],
  ['أتمنى لو اشتريت تلك السيارة.', 'Ich wünschte, ich hätte dieses Auto gekauft.']
], [
  ['Ich wünschte, ich ___ mehr gelernt.', ['hätte', 'habe', 'werde haben'], 'hätte', 'Konjunktiv II Vergangenheit.'],
  ['Wunsch + Plusquamperfekt beschreibt:', ['irreale Vergangenheit', 'Gegenwart', 'Zukunft'], 'irreale Vergangenheit', 'ندم على الماضي.'],
  ['« Bedauern » bedeutet:', ['ندم', 'Freude', 'Hoffnung'], 'ندم', 'الندم.'],
  ['Wenn ich nur mitgekommen ___', ['wäre', 'bin', 'werde sein'], 'wäre', 'Konjunktiv II: wäre gekommen.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_B2.push(

L(11, 'Konjunktiv I: indirekte Rede', [
  ['er sei', 'أنه يكون'], ['er habe', 'أنه يملك'], ['er komme', 'أنه يأتي'], ['er gehe', 'أنه يذهب'],
  ['indirekte Rede', 'الكلام المنقول'], ['Konjunktiv I', 'Konjunktiv I'], ['Aussage', 'قول'], ['Behauptung', 'ادعاء']
], [
  ['قال إنه متعب.', 'Er sagte, er sei müde.'],
  ['قال إنه يعيش في القاهرة.', 'Er sagte, er wohne in Kairo.'],
  ['قالوا إنهم سعداء.', 'Sie sagten, sie seien glücklich.'],
  ['قالت إنها ستأتي.', 'Sie sagte, sie komme.']
], [
  ['Er sagte, er ___ müde.', ['sei', 'ist', 'war'], 'sei', 'Konjunktiv I: sei.'],
  ['Er sagte, er ___ in Kairo.', ['wohne', 'wohnt', 'wohnte'], 'wohne', 'Konjunktiv I: wohne.'],
  ['Sie sagten, sie ___ glücklich.', ['seien', 'sind', 'waren'], 'seien', 'Konjunktiv I جمع: seien.'],
  ['Konjunktiv I wird verwendet für:', ['indirekte Rede', 'direkte Rede', 'Befehle'], 'indirekte Rede', 'الكلام المنقول.']
]),

L(12, 'Konjunktiv I: Bildung', [
  ['er mache', 'أنه يفعل'], ['er habe', 'أنه يملك'], ['er sei', 'أنه يكون'], ['er werde', 'أنه سيكون'],
  ['er komme', 'أنه يأتي'], ['er gehe', 'أنه يذهب'], ['er könne', 'أنه يستطيع'], ['er müsse', 'أنه يجب']
], [
  ['قال إنه يفعل ذلك.', 'Er sagte, er mache das.'],
  ['قال إنه يملك سيارة.', 'Er sagte, er habe ein Auto.'],
  ['قال إنه سيأتي.', 'Er sagte, er werde kommen.'],
  ['قال إنه يستطيع المساعدة.', 'Er sagte, er könne helfen.']
], [
  ['Er sagte, er ___ das.', ['mache', 'macht', 'machte'], 'mache', 'Konjunktiv I: mache.'],
  ['Er sagte, er ___ ein Auto.', ['habe', 'hat', 'hatte'], 'habe', 'Konjunktiv I: habe.'],
  ['Konjunktiv I wird gebildet mit:', ['Infinitivstamm + -e/-est/-e/-en/-et/-en', 'Präteritum + -e', 'Partizip II'], 'Infinitivstamm + -e/-est/-e/-en/-et/-en', 'القاعدة.'],
  ['« er werde » ist:', ['Konjunktiv I von « werden »', 'Präsens', 'Präteritum'], 'Konjunktiv I von « werden »', 'Konjunktiv I.']
]),

L(13, 'Passiv: fortgeschrittene Formen', [
  ['ist gemacht worden', 'تم فعله'], ['war gemacht worden', 'كان قد تم'], ['wird gemacht werden', 'سيتم'], ['wurde gemacht', 'تم'],
  ['von', 'بواسطة'], ['Akteur', 'الفاعل'], ['Zustandspassiv', 'مبني للحالة'], ['Vorgangspassiv', 'مبني للحدث']
], [
  ['القهوة تُزرع في البرازيل.', 'Kaffee wird in Brasilien angebaut.'],
  ['بُني هذا المنزل عام 1900.', 'Dieses Haus wurde 1900 gebaut.'],
  ['يجب تقديم المستندات قبل يوم الجمعة.', 'Die Unterlagen müssen bis Freitag eingereicht werden.'],
  ['كان يُستخدم في الماضي.', 'Es wurde früher benutzt.']
], [
  ['Kaffee ___ in Brasilien angebaut.', ['wird', 'wurde', 'ist'], 'wird', 'Passiv Präsens.'],
  ['Das Haus ___ 1900 gebaut.', ['wurde', 'wird', 'ist'], 'wurde', 'Passiv Präteritum.'],
  ['Passiv wird gebildet mit:', ['werden + Partizip II', 'haben + Partizip II', 'sein + Partizip II'], 'werden + Partizip II', 'werden + التصريف الثالث.'],
  ['Der Akteur wird eingeleitet mit:', ['von', 'mit', 'für'], 'von', 'Von + الفاعل.']
]),

L(14, 'Passiv mit Modalverben', [
  ['kann gemacht werden', 'يمكن فعله'], ['muss gemacht werden', 'يجب فعله'], ['sollte gemacht werden', 'ينبغي فعله'], ['könnte gemacht werden', 'يمكن فعله'],
  ['hätte gemacht werden können', 'كان يمكن فعله'], ['würde gemacht werden', 'سيكون'], ['wird gemacht werden', 'سيُفعل'], ['wird gerade gemacht', 'يُفعل الآن']
], [
  ['يمكن رؤية النجوم بالليل.', 'Die Sterne können nachts gesehen werden.'],
  ['يجب إنهاء العمل اليوم.', 'Die Arbeit muss heute beendet werden.'],
  ['ينبغي إرسال التقرير غداً.', 'Der Bericht sollte morgen geschickt werden.'],
  ['يجب تسجيل جميع الزوار عند المدخل.', 'Alle Besucher müssen am Eingang registriert werden.']
], [
  ['Die Arbeit ___ heute beendet werden.', ['muss', 'ist', 'hat'], 'muss', 'Modal + Partizip II + werden.'],
  ['Die Sterne ___ nachts gesehen werden.', ['können', 'sind', 'haben'], 'können', 'Modal + Partizip II + werden.'],
  ['Passiv mit Modalverben:', ['Modal + Partizip II + werden', 'Modal + Partizip II', 'Modal + Infinitiv'], 'Modal + Partizip II + werden', 'التركيب الصحيح.'],
  ['« kann gemacht werden » bedeutet:', ['يمكن فعله', 'يُفعل', 'فُعل'], 'يمكن فعله', 'مبني للمجهول.']
]),

L(15, 'Passiv Perfekt und Plusquamperfekt', [
  ['ist gemacht worden', 'تم فعله'], ['war gemacht worden', 'كان قد تم'], ['ist gebaut worden', 'تم بناؤه'],
  ['war geschrieben worden', 'كان قد كُتب'], ['sind verkauft worden', 'تم بيعها'], ['war gefunden worden', 'كان قد وُجد'],
  ['schon', 'بالفعل'], ['gerade', 'للتو'], ['bis', 'بحلول'], ['seit', 'منذ']
], [
  ['تم بيع كل التذاكر.', 'Alle Tickets sind verkauft worden.'],
  ['كان قد تم بناء الجسر قبل عام 2000.', 'Die Brücke war vor 2000 gebaut worden.'],
  ['تم إرسال التقرير للتو.', 'Der Bericht ist gerade gesendet worden.'],
  ['تم العثور على المفتاح أخيراً.', 'Der Schlüssel ist endlich gefunden worden.']
], [
  ['Alle Tickets ___ verkauft worden.', ['sind', 'ist', 'war'], 'sind', 'Perfekt Passiv جمع + sind + Partizip II + worden.'],
  ['Die Brücke ___ gebaut worden.', ['war', 'ist', 'wurde'], 'war', 'Plusquamperfekt Passiv.'],
  ['Perfekt Passiv Struktur:', ['ist/sind + Partizip II + worden', 'war + Partizip II + worden', 'wird + Partizip II'], 'ist/sind + Partizip II + worden', 'التركيب الصحيح.'],
  ['Plusquamperfekt Passiv Struktur:', ['war + Partizip II + worden', 'ist + Partizip II + worden', 'wird + Partizip II'], 'war + Partizip II + worden', 'التركيب الصحيح.']
]),

L(16, 'Indirekte Rede: Aussagen', [
  ['sagte', 'قال'], ['erzählte', 'أخبر'], ['dass', 'أن'], ['Konjunktiv I', 'Konjunktiv I'],
  ['behauptete', 'ادّعى'], ['erklärte', 'أوضح'], ['gab zu', 'اعترف'], ['versprach', 'وعد']
], [
  ['قال إنه سيسافر في اليوم التالي.', 'Er sagte, er würde am nächsten Tag reisen.'],
  ['اعترف بأنه أخطأ.', 'Er gab zu, einen Fehler gemacht zu haben.'],
  ['وعد بأنه سيساعدني.', 'Er versprach, mir zu helfen.'],
  ['أوضح أنه كان مشغولاً.', 'Er erklärte, dass er beschäftigt sei.']
], [
  ['Er sagte, er ___ am nächsten Tag reisen.', ['würde', 'wird', 'ist'], 'würde', 'Futur → würde + Infinitiv.'],
  ['Er gab zu, einen Fehler gemacht ___', ['zu haben', 'haben', 'sein'], 'zu haben', 'Perfekt Infinitiv.'],
  ['« sagen » wird gefolgt von:', ['dass + Satz', 'Objekt', 'zu + Infinitiv'], 'dass + Satz', 'Sagen + dass + جملة.'],
  ['« erzählen » erfordert:', ['Objekt', 'dass', 'zu'], 'Objekt', 'Erzählen + شخص.']
]),

L(17, 'Indirekte Rede: Fragen', [
  ['fragte', 'سأل'], ['wollte wissen', 'أراد أن يعرف'], ['ob', 'إذا'], ['Fragewort', 'أداة استفهام'],
  ['warum', 'لماذا'], ['wo', 'أين'], ['wann', 'متى'], ['wie', 'كيف']
], [
  ['سألني إذا كنت أعرفه.', 'Er fragte mich, ob ich ihn kenne.'],
  ['أراد أن يعرف أين أسكن.', 'Er wollte wissen, wo ich wohne.'],
  ['تساءلت لماذا تأخر.', 'Ich fragte mich, warum er spät kam.'],
  ['سألتني إن كنت أستطيع المساعدة.', 'Sie fragte, ob ich helfen könnte.']
], [
  ['Er fragte mich, ___ ich ihn kenne.', ['ob', 'dass', 'was'], 'ob', 'Ob للسؤال المغلق.'],
  ['Er wollte wissen, ___ ich wohne.', ['wo', 'ob', 'dass'], 'wo', 'Wo للسؤال المفتوح.'],
  ['Indirekte Fragen verwenden:', ['normale Wortstellung', 'Fragewortstellung', 'Hilfsverb'], 'normale Wortstellung', 'ترتيب الجملة الطبيعية.'],
  ['« ob » ist ähnlich wie:', ['if', 'that', 'what'], 'if', 'Ob ≈ if.']
]),

L(18, 'Indirekte Rede: Befehle und Bitten', [
  ['sagte', 'أخبر'], ['bat', 'طلب'], ['befahl', 'أمر'], ['verlangte', 'طلب رسمياً'],
  ['riet', 'نصح'], ['warnte', 'حذر'], ['erinnerte', 'ذكّر'], ['sollte', 'ينبغي'],
  ['nicht', 'لا'], ['dass', 'أن']
], [
  ['أخبرني أن أجلس.', 'Er sagte mir, ich solle mich setzen.'],
  ['طلب مني ألا أتأخر.', 'Er bat mich, nicht zu spät zu kommen.'],
  ['نصحني أن أدرس أكثر.', 'Er riet mir, mehr zu lernen.'],
  ['حذرني من الاقتراب.', 'Er warnte mich, nicht näher zu kommen.']
], [
  ['Er sagte mir, ich ___ mich setzen.', ['solle', 'soll', 'sollte'], 'solle', 'Konjunktiv I: solle.'],
  ['Er bat mich, nicht zu spät ___', ['zu kommen', 'kommen', 'komme'], 'zu kommen', 'Bitten + zu + Infinitiv.'],
  ['Indirekte Befehle verwenden:', ['sollen (Konjunktiv I)', 'dass + Indikativ', 'zu + Infinitiv'], 'sollen (Konjunktiv I)', 'sollen + Konjunktiv I.'],
  ['Negative Befehle verwenden:', ['nicht + zu + Infinitiv', 'nicht + Infinitiv', 'kein'], 'nicht + zu + Infinitiv', 'النفي الصحيح.']
]),

L(19, 'Indirekte Rede: Zeit- und Ortsangaben', [
  ['heute → an diesem Tag', 'اليوم → ذلك اليوم'], ['morgen → am nächsten Tag', 'غداً → اليوم التالي'],
  ['gestern → am Vortag', 'أمس → اليوم السابق'], ['hier → dort', 'هنا → هناك'],
  ['jetzt → damals', 'الآن → حينها'], ['vor → zuvor', 'مضى → قبل'], ['nächste → folgende', 'القادم → التالي'],
  ['letzte → vorherige', 'الماضي → السابق'], ['diese → jene', 'هذه → تلك'], ['mein → sein', 'لي → له']
], [
  ['"أنا هنا الآن" → قال إنه كان هناك حينها.', '"Ich bin hier jetzt" → Er sagte, er sei dort damals.'],
  ['"سأراك غداً" → قال إنه سيراني في اليوم التالي.', '"Ich sehe dich morgen" → Er sagte, er würde mich am nächsten Tag sehen.'],
  ['"التقيت به أمس" → قال إنه التقى به في اليوم السابق.', '"Ich traf ihn gestern" → Er sagte, er habe ihn am Vortag getroffen.']
], [
  ['"heute" in indirekter Rede wird zu:', ['an diesem Tag', 'heute', 'morgen'], 'an diesem Tag', 'Heute → an diesem Tag.'],
  ['"morgen" wird zu:', ['am nächsten Tag', 'gestern', 'heute'], 'am nächsten Tag', 'Morgen → am nächsten Tag.'],
  ['"hier" wird zu:', ['dort', 'da', 'jetzt'], 'dort', 'Hier → dort.'],
  ['"gestern" wird zu:', ['am Vortag', 'am nächsten Tag', 'jetzt'], 'am Vortag', 'Gestern → am Vortag.']
]),

L(20, 'Relativsätze: bestimmt und nicht bestimmt', [
  ['der/die/das', 'الذي'], ['welcher', 'الذي'], ['dessen/deren', 'الذي (ملكية)'], ['wo', 'حيث'],
  ['als', 'حين'], ['bestimmend', 'تحديدي'], ['nicht bestimmend', 'غير تحديدي'], ['Komma', 'فاصلة'],
  ['Zusatzinfo', 'معلومة إضافية'], ['Subjekt', 'فاعل']
], [
  ['الرجل الذي يعمل هنا هو مديري.', 'Der Mann, der hier arbeitet, ist mein Chef.'],
  ['أحمد، الذي هو طبيب، صديقي.', 'Ahmed, der Arzt ist, ist mein Freund.'],
  ['الكتاب الذي قرأته كان جيداً.', 'Das Buch, das ich gelesen habe, war gut.'],
  ['القاهرة، التي هي عاصمة مصر، كبيرة.', 'Kairo, das die Hauptstadt Ägyptens ist, ist groß.']
], [
  ['Der Mann, ___ hier arbeitet, ist mein Chef.', ['der', 'die', 'das'], 'der', 'Der للمذكر.'],
  ['Ahmed, ___ Arzt ist, ist mein Freund.', ['der', 'die', 'das'], 'der', 'Nicht bestimmend تستخدم الفواصل.'],
  ['Nicht bestimmende Relativsätze verwenden:', ['Kommas', 'that', 'keine Kommas'], 'Kommas', 'تستخدم الفواصل.'],
  ['« dessen » zeigt:', ['Besitz', 'Ort', 'Zeit'], 'Besitz', 'الملكية.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_B2.push(

L(21, 'Relativsätze: dessen / deren', [
  ['dessen', 'الذي (ملكية، مذكر/محايد)'], ['deren', 'التي (ملكية، مؤنث/جمع)'], ['dessen Auto', 'سيارته'],
  ['deren Buch', 'كتابه (لها)'], ['dessen Name', 'اسمه'], ['deren Kinder', 'أطفالها'], ['Besitz', 'ملكية']
], [
  ['الرجل الذي سيارته حمراء هو جاري.', 'Der Mann, dessen Auto rot ist, ist mein Nachbar.'],
  ['الكتاب الذي عنوانه مفقود قديم.', 'Das Buch, dessen Titel fehlt, ist alt.'],
  ['المرأة التي اسمها سارة صديقتي.', 'Die Frau, deren Name Sara ist, ist meine Freundin.'],
  ['المنزل الذي بابه مفتوح فارغ.', 'Das Haus, dessen Tür offen ist, ist leer.']
], [
  ['Der Mann, ___ Auto rot ist, ist mein Nachbar.', ['dessen', 'der', 'dessen a'], 'dessen', 'Dessen للملكية (مذكر).'],
  ['Welches Verhältnis kennzeichnet «dessen»?', ['Besitz', 'Ort', 'Zeit'], 'Besitz', 'الملكية.'],
  ['Die Frau, ___ Name Sara ist, ist meine Freundin.', ['deren', 'dessen', 'der'], 'deren', 'Deren للملكية (مؤنث).'],
  ['« deren » wird verwendet für:', ['Femininum/Plural', 'Maskulinum', 'Neutrum'], 'Femininum/Plural', 'للمؤنث والجمع.']
]),

L(22, 'Vermutungen (Präsens)', [
  ['muss sein', 'لا بد أن يكون'], ['kann nicht sein', 'لا يمكن أن يكون'], ['könnte sein', 'قد يكون'], ['vielleicht', 'ربما'],
  ['wahrscheinlich', 'على الأرجح'], ['sicher', 'بالتأكيد'], ['scheint', 'يبدو'], ['offensichtlich', 'من الواضح']
], [
  ['لا بد أنه في المنزل، النور مضاء.', 'Er muss zu Hause sein, das Licht ist an.'],
  ['لا يمكن أن تكون طبيبة، إنها صغيرة جداً.', 'Sie kann keine Ärztin sein, sie ist zu jung.'],
  ['ربما يكون في العمل.', 'Er könnte bei der Arbeit sein.'],
  ['يبدو متعباً.', 'Er scheint müde zu sein.']
], [
  ['Er ___ zu Hause sein, das Licht ist an.', ['muss', 'kann nicht', 'könnte'], 'muss', 'Muss = استنتاج قوي.'],
  ['Sie ___ Ärztin sein, sie ist zu jung.', ['kann nicht', 'muss', 'könnte'], 'kann nicht', 'Kann nicht = استنتاج نفي.'],
  ['« muss sein » bedeutet:', ['لا بد أن يكون', 'لا يمكن', 'ربما'], 'لا بد أن يكون', 'استنتاج قوي.'],
  ['« kann nicht sein » bedeutet:', ['لا يمكن أن يكون', 'لا بد أن', 'ربما'], 'لا يمكن أن يكون', 'استنتاج نفي.']
]),

L(23, 'Vermutungen (Vergangenheit)', [
  ['muss gemacht haben', 'لا بد أنه فعل'], ['kann nicht gemacht haben', 'لا يمكن أنه فعل'], ['könnte gemacht haben', 'ربما فعل'],
  ['vielleicht', 'ربما'], ['wahrscheinlich', 'على الأرجح'], ['sicher', 'بالتأكيد'], ['scheint gemacht zu haben', 'يبدو أنه فعل'],
  ['muss gewesen sein', 'لا بد أنه كان']
], [
  ['لا بد أنه نسي.', 'Er muss es vergessen haben.'],
  ['لا يمكن أن يكون قد قال ذلك.', 'Er kann das nicht gesagt haben.'],
  ['ربما نسي.', 'Er könnte es vergessen haben.'],
  ['لا بد أنه كان مريضاً.', 'Er muss krank gewesen sein.']
], [
  ['Er ___ es vergessen haben.', ['muss', 'kann nicht', 'würde'], 'muss', 'Muss + Partizip II + haben.'],
  ['Er ___ das gesagt haben.', ['kann nicht', 'muss', 'sollte'], 'kann nicht', 'Kann nicht + Partizip II + haben.'],
  ['« muss gemacht haben » bedeutet:', ['لا بد أنه فعل', 'لا يمكن أنه فعل', 'ربما'], 'لا بد أنه فعل', 'استنتاج ماضي.'],
  ['« könnte gemacht haben » bedeutet:', ['ربما فعل', 'لا بد أنه فعل', 'لا يمكن'], 'ربما فعل', 'احتمال ماضي.']
]),

L(24, 'Modalverben in der Vergangenheit', [
  ['hätte machen sollen', 'كان ينبغي'], ['hätte nicht machen sollen', 'ما كان ينبغي'], ['hätte machen können', 'كان بإمكانه'],
  ['hätte nicht machen können', 'ما كان بإمكانه'], ['hätte gemacht', 'كان سيفعل'], ['hätte nicht gemacht', 'ما كان سيفعل'],
  ['Bedauern', 'ندم'], ['Kritik', 'انتقاد'], ['Vergangenheit', 'ماضٍ'], ['Gelegenheit', 'فرصة']
], [
  ['كان ينبغي أن تدرس أكثر.', 'Du hättest mehr lernen sollen.'],
  ['ما كان ينبغي أن تقول ذلك.', 'Du hättest das nicht sagen sollen.'],
  ['كان بإمكانك الفوز.', 'Du hättest gewinnen können.'],
  ['كنت سأساعدك لكنني كنت مشغولاً.', 'Ich hätte dir geholfen, aber ich war beschäftigt.']
], [
  ['Du ___ mehr lernen sollen.', ['hättest', 'musst', 'solltest'], 'hättest', 'Hätte + Partizip II + sollen = نصيحة ماضية.'],
  ['Du ___ das nicht sagen sollen.', ['hättest', 'solltest', 'musst'], 'hättest', 'Hätte nicht + Partizip II + sollen = انتقاد.'],
  ['« hätte machen sollen » drückt aus:', ['Bedauern / Kritik', 'Fähigkeit', 'Erlaubnis'], 'Bedauern / Kritik', 'ندم/انتقاد.'],
  ['« hätte machen können » drückt aus:', ['Möglichkeit in der Vergangenheit', 'Pflicht', 'Gewohnheit'], 'Möglichkeit in der Vergangenheit', 'إمكانية ماضية.']
]),

L(25, 'früher / gewohnt sein / sich gewöhnen', [
  ['früher', 'في الماضي'], ['gewohnt sein', 'معتاد على'], ['sich gewöhnen an', 'يتعوّد على'], ['Gewohnheit', 'عادة'],
  ['Vergangenheit', 'ماضٍ'], ['jetzt', 'الآن'], ['allmählich', 'تدريجياً'], ['vertraut', 'مألوف']
], [
  ['كنت ألعب التنس في الماضي.', 'Früher habe ich Tennis gespielt.'],
  ['أنا معتاد على الاستيقاظ مبكراً.', 'Ich bin gewohnt, früh aufzustehen.'],
  ['تعوّدت على الحياة هنا.', 'Ich habe mich daran gewöhnt, hier zu leben.'],
  ['هي معتادة على العمل تحت الضغط.', 'Sie ist gewohnt, unter Druck zu arbeiten.']
], [
  ['___ habe ich Tennis gespielt.', ['Früher', 'Jetzt', 'Morgen'], 'Früher', 'Früher = في الماضي.'],
  ['Ich bin gewohnt, früh ___.', ['aufzustehen', 'aufstehen', 'aufstand'], 'aufzustehen', 'Gewohnt sein + zu + Infinitiv.'],
  ['« gewohnt sein » wird gefolgt von:', ['zu + Infinitiv', 'Infinitiv', 'dass'], 'zu + Infinitiv', 'Gewohnt sein + zu + Infinitiv.'],
  ['« früher » drückt aus:', ['Gewohnheit in der Vergangenheit', 'Gegenwart', 'Zukunft'], 'Gewohnheit in der Vergangenheit', 'عادة في الماضي.']
]),

L(26, 'Infinitiv mit zu: Verben 1', [
  ['genießen', 'يستمتع'], ['vermeiden', 'يتجنب'], ['vorschlagen', 'يقترح'], ['empfehlen', 'يوصي'],
  ['sich vorstellen', 'يتخيل'], ['aufhören', 'يتوقف'], ['anfangen', 'يبدأ'], ['beginnen', 'يبدأ'],
  ['versuchen', 'يحاول'], ['vergessen', 'ينسى']
], [
  ['أستمتع بالقراءة.', 'Ich genieße es zu lesen.'],
  ['أتجنب الكذب.', 'Ich vermeide zu lügen.'],
  ['أقترح الذهاب.', 'Ich schlage vor zu gehen.'],
  ['توقف عن التدخين.', 'Er hat aufgehört zu rauchen.']
], [
  ['Ich vermeide ___', ['zu lügen', 'lügen', 'lüge'], 'zu lügen', 'Vermeiden + zu + Infinitiv.'],
  ['Sie hat aufgehört, sich über jede Kleinigkeit ___ beschweren.', ['zu', 'mit', 'von'], 'zu', 'Aufhören + zu + Infinitiv: aufhören, etwas zu tun.'],
  ['« vorschlagen » wird gefolgt von:', ['zu + Infinitiv', 'dass + Satz', 'Infinitiv'], 'zu + Infinitiv', 'Vorschlagen + zu + Infinitiv.'],
  ['« versuchen » wird gefolgt von:', ['zu + Infinitiv', 'Infinitiv', 'dass'], 'zu + Infinitiv', 'Versuchen + zu + Infinitiv.']
]),

L(27, 'Infinitiv mit zu: Verben 2', [
  ['entscheiden', 'يقرر'], ['hoffen', 'يأمل'], ['planen', 'يخطط'], ['versprechen', 'يوعد'],
  ['akzeptieren', 'يوافق'], ['sich weigern', 'يرفض'], ['anbieten', 'يعرض'], ['wollen', 'يريد'],
  ['brauchen', 'يحتاج'], ['schaffen', 'يتمكن من']
], [
  ['قررت أن أذهب.', 'Ich habe entschieden zu gehen.'],
  ['أتمنى أن أراك.', 'Ich hoffe, dich zu sehen.'],
  ['وعد بأن يساعدني.', 'Er hat versprochen, mir zu helfen.'],
  ['رفض أن يذهب.', 'Er weigerte sich zu gehen.']
], [
  ['Ich habe entschieden ___ gehen.', ['zu', 'für', 'an'], 'zu', 'Entscheiden + zu + Infinitiv.'],
  ['Er hat versprochen, mir ___ helfen.', ['zu', 'für', 'an'], 'zu', 'Versprechen + zu + Infinitiv.'],
  ['« hoffen » wird gefolgt von:', ['zu + Infinitiv', 'Infinitiv', 'dass'], 'zu + Infinitiv', 'Hoffen + zu + Infinitiv.'],
  ['« sich weigern » wird gefolgt von:', ['zu + Infinitiv', 'Infinitiv', 'dass'], 'zu + Infinitiv', 'Sich weigern + zu + Infinitiv.']
]),

L(28, 'Infinitiv mit zu: Bedeutungswechsel', [
  ['sich erinnern', 'يتذكر'], ['vergessen', 'ينسى'], ['aufhören', 'يتوقف عن'], ['versuchen', 'يحاول / يجرب'],
  ['bedauern', 'يندم على'], ['bedeuten', 'يعني'], ['brauchen', 'يحتاج'], ['weiter', 'يستمر']
], [
  ['تذكرت أن أغلق الباب.', 'Ich habe daran gedacht, die Tür zu schließen.'],
  ['أتذكر إغلاق الباب.', 'Ich erinnere mich daran, die Tür geschlossen zu haben.'],
  ['أنهت الموظفة مراجعة التقرير ثم توقفت عن تدوين الملاحظات.', 'Die Mitarbeiterin beendete die Prüfung des Berichts und hörte dann auf, Notizen zu machen.'],
  ['توقف السائق عند المحطة لكي يسأل عن الطريق.', 'Der Fahrer hielt an, um nach dem Weg zu fragen.']
], [
  ['Ich erinnere mich daran, die Tür ___ zu haben.', ['geschlossen', 'schließen', 'schloss'], 'geschlossen', 'Erinnern an eine abgeschlossene Handlung: daran, etwas getan zu haben.'],
  ['Die Mitarbeiterin hörte auf, ___ zu machen.', ['Notizen', 'Notiz', 'notiert'], 'Notizen', 'في هذا المثال يأتي الفعل aufhören مع مصدر zu؛ والمفعول به هو Notizen.'],
  ['Der Fahrer hielt an, ___ nach dem Weg zu fragen.', ['um', 'ohne', 'statt'], 'um', 'um ... zu يوضح الغرض من التوقف.'],
  ['Welche Bedeutung hat « bedauern, etwas getan zu haben »?', ['الندم على فعل شيء في الماضي', 'التخطيط لفعل شيء لاحقاً', 'الاستمرار في فعل شيء'], 'الندم على فعل شيء في الماضي', 'bedauern مع zu haben يشير إلى الندم على فعل سابق.']
]),
L(29, 'Kausativ: etwas machen lassen', [
  ['machen lassen', 'يُرتب لفعل شيء'], ['schneiden lassen', 'يقص'], ['reparieren lassen', 'يصلح'], ['streichen lassen', 'يدهن'],
  ['Wartung', 'صيانة'], ['organisieren', 'يرتب'], ['engagieren', 'يستأجر'], ['reparieren', 'يصلح'],
  ['erledigt', 'منتهٍ'], ['lassen', 'يدع']
], [
  ['قصصت شعري.', 'Ich habe mir die Haare schneiden lassen.'],
  ['أصلحت سيارتي.', 'Ich habe mein Auto reparieren lassen.'],
  ['دهنت منزلي.', 'Ich habe das Haus streichen lassen.'],
  ['أنظف الحديقة (عبر شخص آخر).', 'Ich lasse den Garten reinigen.']
], [
  ['Ich habe mir die Haare ___ lassen.', ['schneiden', 'geschnitten', 'schneide'], 'schneiden', 'Kausativ: haben + Partizip II + lassen.'],
  ['Ich habe mein Auto reparieren ___', ['lassen', 'gelassen', 'lasse'], 'lassen', 'Kausativ: lassen في النهاية.'],
  ['Kausativ Struktur:', ['etwas + Partizip II + lassen', 'etwas + lassen + Partizip II', 'lassen + Partizip II'], 'etwas + Partizip II + lassen', 'التركيب الصحيح.'],
  ['Es bedeutet:', ['arrange for something to be done', 'do something yourself', 'refuse to do'], 'arrange for something to be done', 'ترتيب فعل شيء.']
]),

L(30, 'Fragen: Subjekt vs. Objekt', [
  ['wer', 'من'], ['was', 'ماذا'], ['Subjektfrage', 'سؤال الفاعل'], ['Objektfrage', 'سؤال المفعول'],
  ['wen', 'من (مفعول)'], ['wem', 'لمن'], ['Hilfsverb', 'فعل مساعد'], ['Fragewort', 'أداة استفهام']
], [
  ['من اتصل؟', 'Wer hat angerufen?'],
  ['من اتصلت به؟', 'Wen hast du angerufen?'],
  ['ماذا حدث؟', 'Was ist passiert?'],
  ['ماذا فعلت؟', 'Was hast du gemacht?']
], [
  ['___ hat angerufen?', ['Wer', 'Wen', 'Wem'], 'Wer', 'سؤال فاعل بدون مساعد.'],
  ['___ hast du angerufen?', ['Wen', 'Wer', 'Wem'], 'Wen', 'سؤال مفعول (Akkusativ).'],
  ['Subjektfragen verwenden:', ['kein Hilfsverb', 'Hilfsverb', 'dass'], 'kein Hilfsverb', 'لا تستخدم المساعد.'],
  ['Objektfragen verwenden:', ['Hilfsverb', 'kein Hilfsverb', 'dass'], 'Hilfsverb', 'تستخدم المساعد.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_B2.push(

L(31, 'Partizipialkonstruktionen', [
  ['das gemachte Buch', 'الكتاب المُنجز'], ['der geschriebene Brief', 'الخطاب المكتوب'], ['das gebaute Haus', 'المنزل المبني'], ['die gelesenen Bücher', 'الكتب المقروءة'],
  ['Partizip I', 'Partizip I'], ['Partizip II', 'Partizip II'], ['Attribut', 'صفة'], ['Nomen', 'اسم']
], [
  ['الكتاب المكتوب جميل.', 'Das geschriebene Buch ist schön.'],
  ['الخطاب المرسل مهم.', 'Der geschickte Brief ist wichtig.'],
  ['المنزل المبني قديم.', 'Das gebaute Haus ist alt.'],
  ['الكتب المقروءة ممتعة.', 'Die gelesenen Bücher sind interessant.']
], [
  ['Das ___ Buch ist schön.', ['geschriebene', 'schreiben', 'geschrieben'], 'geschriebene', 'Partizip II كصفة.'],
  ['Der ___ Brief ist wichtig.', ['geschickte', 'schicken', 'geschickt'], 'geschickte', 'Partizip II كصفة.'],
  ['Partizip II als Adjektiv:', ['vor dem Nomen mit Endung', 'nach dem Nomen', 'ohne Endung'], 'vor dem Nomen mit Endung', 'قبل الاسم مع نهاية.'],
  ['« das gebaute Haus » bedeutet:', ['المنزل المبني', 'المنزل يبني', 'بناء المنزل'], 'المنزل المبني', 'المنزل المبني.']
]),

L(32, 'Partizip I als Adjektiv', [
  ['das laufende Kind', 'الطفل الراكض'], ['der schreiende Mann', 'الرجل الصارخ'], ['die lachende Frau', 'المرأة الضاحكة'], ['die weinenden Kinder', 'الأطفال الباكون'],
  ['Partizip I', 'Partizip I'], ['gleichzeitig', 'متزامن'], ['Aktiv', 'مبني للمعلوم'], ['Attribut', 'صفة']
], [
  ['الطفل الراكض هو ابني.', 'Das laufende Kind ist mein Sohn.'],
  ['الرجل الصارخ غاضب.', 'Der schreiende Mann ist wütend.'],
  ['المرأة الضاحكة سعيدة.', 'Die lachende Frau ist glücklich.'],
  ['الأطفال الباكون متعبون.', 'Die weinenden Kinder sind müde.']
], [
  ['Das ___ Kind ist mein Sohn.', ['laufende', 'laufen', 'gelaufen'], 'laufende', 'Partizip I كصفة.'],
  ['Der ___ Mann ist wütend.', ['schreiende', 'schreien', 'geschrien'], 'schreiende', 'Partizip I كصفة.'],
  ['Partizip I als Adjektiv drückt aus:', ['gleichzeitige Handlung', 'vergangene Handlung', 'zukünftige Handlung'], 'gleichzeitige Handlung', 'حدث متزامن.'],
  ['Partizip I wird gebildet mit:', ['Infinitiv + -d', 'Infinitiv + -t', 'Infinitiv + -en'], 'Infinitiv + -d', 'Infinitiv + -d.']
]),

L(33, 'Nominalisierung von Verben', [
  ['das Lesen', 'القراءة'], ['das Schreiben', 'الكتابة'], ['das Essen', 'الأكل'], ['das Schlafen', 'النوم'],
  ['das Schwimmen', 'السباحة'], ['das Kochen', 'الطبخ'], ['das Lernen', 'التعلم'], ['das Arbeiten', 'العمل']
], [
  ['القراءة ممتعة.', 'Das Lesen macht Spaß.'],
  ['الكتابة صعبة.', 'Das Schreiben ist schwierig.'],
  ['الأكل مهم.', 'Das Essen ist wichtig.'],
  ['السباحة رياضة رائعة.', 'Das Schwimmen ist ein toller Sport.']
], [
  ['___ macht Spaß.', ['Das Lesen', 'Lesen', 'Lesend'], 'Das Lesen', 'Nominalisierung: das + Infinitiv.'],
  ['___ ist schwierig.', ['Das Schreiben', 'Schreiben', 'Schreibend'], 'Das Schreiben', 'Nominalisierung.'],
  ['Nominalisierung von Verben:', ['das + Infinitiv', 'der + Infinitiv', 'die + Infinitiv'], 'das + Infinitiv', 'das + المصدر.'],
  ['« das Schwimmen » bedeutet:', ['السباحة', 'السباح', 'يسبح'], 'السباحة', 'السباحة.']
]),

L(34, 'Nominalisierung von Adjektiven', [
  ['das Gute', 'الجيد'], ['das Schlechte', 'السيئ'], ['das Schöne', 'الجميل'], ['das Wichtige', 'المهم'],
  ['das Mögliche', 'الممكن'], ['das Unmögliche', 'المستحيل'], ['das Beste', 'الأفضل'], ['das Neueste', 'الأحدث']
], [
  ['الجيد في الأمر هو...', 'Das Gute daran ist...'],
  ['السيئ هو...', 'Das Schlechte ist...'],
  ['الجميل هو...', 'Das Schöne ist...'],
  ['المهم هو...', 'Das Wichtige ist...']
], [
  ['___ daran ist...', ['Das Gute', 'Gut', 'Gutes'], 'Das Gute', 'Nominalisierung: das + صفة.'],
  ['___ ist...', ['Das Schlechte', 'Schlecht', 'Schlechtes'], 'Das Schlechte', 'Nominalisierung.'],
  ['Nominalisierung von Adjektiven:', ['das + Adjektiv', 'der + Adjektiv', 'die + Adjektiv'], 'das + Adjektiv', 'das + صفة.'],
  ['« das Beste » bedeutet:', ['الأفضل', 'الأحسن', 'الأجمل'], 'الأفضل', 'الأفضل.']
]),

L(35, 'Konnektoren: Gegensatz', [
  ['obwohl', 'رغم أن'], ['trotzdem', 'رغم ذلك'], ['jedoch', 'لكن'], ['dennoch', 'ومع ذلك'],
  ['während', 'بينما'], ['aber', 'لكن'], ['trotz', 'على الرغم من'], ['im Gegensatz dazu', 'على النقيض']
], [
  ['رغم أنه متعب، فهو يعمل.', 'Obwohl er müde ist, arbeitet er.'],
  ['رغم التعب، فهو يعمل.', 'Trotz der Müdigkeit arbeitet er.'],
  ['الجو بارد، لكنه خرج.', 'Es ist kalt; jedoch ist er rausgegangen.'],
  ['أحب الشاي بينما تفضل هي القهوة.', 'Ich mag Tee, während sie Kaffee bevorzugt.']
], [
  ['___ er müde ist, arbeitet er.', ['Obwohl', 'Trotz', 'Trotzdem'], 'Obwohl', 'Obwohl + جملة.'],
  ['___ der Müdigkeit arbeitet er.', ['Trotz', 'Obwohl', 'Trotzdem'], 'Trotz', 'Trotz + Genitiv.'],
  ['« trotz » wird gefolgt von:', ['Genitiv', 'Dativ', 'Akkusativ'], 'Genitiv', 'Trotz + Genitiv.'],
  ['« jedoch » ist ein:', ['Konjunktionaladverb', 'Präposition', 'Konjunktion'], 'Konjunktionaladverb', 'ظرف ربط.']
]),

L(36, 'Konnektoren: Ursache und Folge', [
  ['weil', 'لأن'], ['da', 'بما أن'], ['deshalb', 'لذلك'], ['deswegen', 'لهذا السبب'],
  ['wegen', 'بسبب'], ['aufgrund', 'بسبب'], ['infolgedessen', 'نتيجة لذلك'], ['aus diesem Grund', 'لهذا السبب']
], [
  ['تأخرت لأن الباص كان متأخراً.', 'Ich war spät, weil der Bus spät war.'],
  ['كان المطر غزيراً، لذلك لم نخرج.', 'Es regnete stark; deshalb gingen wir nicht raus.'],
  ['بسبب الطقس، ألغي الرحلة.', 'Wegen des Wetters wurde die Reise abgesagt.'],
  ['كنت متعباً، لهذا السبب نمت.', 'Ich war müde, aus diesem Grund schlief ich.']
], [
  ['Ich war spät, ___ der Bus spät war.', ['weil', 'wegen', 'deshalb'], 'weil', 'Weil + جملة.'],
  ['___ des Wetters wurde die Reise abgesagt.', ['Wegen', 'Weil', 'Deshalb'], 'Wegen', 'Wegen + Genitiv.'],
  ['« deshalb » bedeutet:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'لذلك.'],
  ['« wegen » wird gefolgt von:', ['Genitiv', 'Dativ', 'Akkusativ'], 'Genitiv', 'Genitiv.']
]),

L(37, 'Konnektoren: Zweck und Ergebnis', [
  ['um...zu', 'لكي'], ['damit', 'لكي'], ['zu', 'لـ'], ['für', 'لـ'],
  ['sodass', 'بحيث'], ['so dass', 'بحيث'], ['deshalb', 'لذلك'], ['mit dem Ziel', 'بهدف']
], [
  ['أدرس لأنجح.', 'Ich lerne, um zu bestehen.'],
  ['أدرس لكي أنجح.', 'Ich lerne, damit ich bestehe.'],
  ['أنا هنا للتعلم.', 'Ich bin hier, um zu lernen.']
], [
  ['Ich lerne, ___ zu bestehen.', ['um', 'damit', 'für'], 'um', 'Um + zu + Infinitiv.'],
  ['Ich lerne, ___ ich bestehe.', ['damit', 'um', 'zu'], 'damit', 'Damit + جملة.'],
  ['« um zu » wird gefolgt von:', ['Infinitiv', 'dass + Satz', 'Nomen'], 'Infinitiv', 'Um + zu + Infinitiv.'],
  ['« damit » wird gefolgt von:', ['Satz', 'Infinitiv', 'Nomen'], 'Satz', 'Damit + جملة.']
]),

L(38, 'Inversion nach einschränkenden und negativen Ausdrücken', [
  ['nie', 'أبداً'], ['selten', 'نادراً'], ['kaum', 'بالكاد'], ['sobald', 'ما إن'],
  ['nicht nur', 'ليس فقط'], ['unter keinen Umständen', 'تحت أي ظرف'], ['auf keinen Fall', 'بأي حال'], ['niemals', 'أبداً']
], [
  ['ما إن انتهى الاجتماع حتى أرسل المدير محضر الجلسة.', 'Kaum war die Sitzung beendet, schickte die Leiterin das Protokoll.'],
  ['تحت أي ظرف لا يجوز نشر البيانات السرية دون موافقة.', 'Unter keinen Umständen dürfen vertrauliche Daten ohne Zustimmung veröffentlicht werden.'],
  ['لم يكتفِ الفريق بتحليل النتائج، بل اقترح أيضاً خطوات عملية.', 'Nicht nur analysierte das Team die Ergebnisse, sondern es schlug auch konkrete Maßnahmen vor.'],
  ['نادراً ما تُتخذ قرارات بهذا الحجم دون استشارة الخبراء.', 'Selten werden Entscheidungen dieser Tragweite ohne Rücksprache mit Fachleuten getroffen.']
], [
  ['Kaum war die Sitzung beendet, ___ die Leiterin das Protokoll.', ['schickte', 'schicken', 'geschickt'], 'schickte', 'بعد الجملة المتقدمة بـ Kaum يأتي الفعل المصرف مباشرة في الجملة الرئيسية.'],
  ['Unter keinen Umständen ___ vertrauliche Daten ohne Zustimmung veröffentlicht werden.', ['dürfen', 'darf', 'durfte'], 'dürfen', 'Daten جمع؛ لذلك نستخدم dürfen مع المبني للمجهول.'],
  ['Welche Fortsetzung bildet einen korrekten Gegensatz mit « nicht nur ... sondern auch »?', ['Nicht nur prüfte sie den Vertrag, sondern sie dokumentierte auch jede Änderung.', 'Nicht nur sie prüfte den Vertrag, sondern dokumentierte auch jede Änderung.', 'Nicht nur prüfte sie den Vertrag, sondern auch jede Änderung dokumentierte.'], 'Nicht nur prüfte sie den Vertrag, sondern sie dokumentierte auch jede Änderung.', 'يحافظ التركيب على الفعل المصرف في المرتبة الثانية في كل جملة رئيسية.'],
  ['Welche Aussage beschreibt die Stellung des finiten Verbs nach einer vorangestellten Einschränkung?', ['Das finite Verb steht unmittelbar nach dem vorangestellten Ausdruck.', 'Das finite Verb steht immer hinter allen Ergänzungen.', 'Das finite Verb entfällt im Hauptsatz.'], 'Das finite Verb steht unmittelbar nach dem vorangestellten Ausdruck.', 'عند تقديم التعبير المقيد أو المنفي يأتي الفعل المصرف بعده مباشرة.']
]),
L(39, 'Spaltsätze (Cleft sentences)', [
  ['Es ist...der', 'إنه...الذي'], ['Es war...der', 'كان...الذي'], ['Was...ist', 'ما...هو'], ['Was ich brauche, ist', 'ما أحتاجه هو'],
  ['Es ist weil', 'إنه بسبب'], ['Der Grund ist', 'السبب هو'], ['Alles was ich will', 'كل ما أريده'], ['Die Sache, die', 'الشيء الذي']
], [
  ['ما أحتاجه هو المال.', 'Was ich brauche, ist Geld.'],
  ['كان أحمد هو من اتصل.', 'Es war Ahmed, der angerufen hat.'],
  ['كان ذلك في عام 1990.', 'Es war 1990, als es passierte.'],
  ['كل ما أريده هو السلام.', 'Alles was ich will, ist Frieden.']
], [
  ['___ ich brauche, ist Geld.', ['Was', 'Dass', 'Es'], 'Was', 'Was ich brauche, ist…'],
  ['Es war Ahmed, ___ angerufen hat.', ['der', 'die', 'das'], 'der', 'Es war… der للأشخاص.'],
  ['Spaltsätze betonen:', ['einen Teil des Satzes', 'den ganzen Satz', 'nichts'], 'einen Teil des Satzes', 'جزءاً من الجملة.'],
  ['« Was ich brauche, ist »:', ['Spaltsatzstruktur', 'Frage', 'Negation'], 'Spaltsatzstruktur', 'تركيب مشقوق.']
]),

L(40, 'Ellipse und Ersatz (Ich auch / Ich nicht)', [
  ['Ich auch', 'وأنا أيضاً'], ['Ich nicht', 'وأنا لا'], ['Ich auch nicht', 'وأنا أيضاً (نفي)'], ['Ich schon', 'أنا نعم'],
  ['ich ebenfalls nicht', 'وأنا كذلك لا'], ['So ist es', 'هكذا هو'], ['Das stimmt', 'هذا صحيح'], ['Das stimmt nicht', 'هذا غير صحيح']
], [
  ['أحب القهوة. - وأنا أيضاً.', 'Ich mag Kaffee. - Ich auch.'],
  ['لا أحب الشاي. - وأنا أيضاً.', 'Ich mag keinen Tee. - Ich auch nicht.'],
  ['أنا متعب. - وأنا أيضاً.', 'Ich bin müde. - Ich auch.'],
  ['لا أستطيع السباحة. - وأنا أيضاً.', 'Ich kann nicht schwimmen. - Ich auch nicht.']
], [
  ['Ich mag Kaffee. - ___ auch.', ['Ich', 'Mich', 'Mir'], 'Ich', 'Ich auch للإثبات.'],
  ['Ich mag keinen Tee. - Ich auch ___', ['nicht', 'nein', 'kein'], 'nicht', 'Ich auch nicht للنفي.'],
  ['« Ich auch » bedeutet:', ['وأنا أيضاً', 'أنا لا', 'ربما'], 'وأنا أيضاً', 'اتفاق إيجابي.'],
  ['« Ich auch nicht » bedeutet:', ['وأنا أيضاً (نفي)', 'وأنا أيضاً (إيجاب)', 'لا أعرف'], 'وأنا أيضاً (نفي)', 'اتفاق نفي.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_B2.push(

L(41, 'Beruf und Arbeitsleben', [
  ['Karriere', 'مسار مهني'], ['Beruf', 'مهنة'], ['Beförderung', 'ترقية'], ['Kündigung', 'استقالة'],
  ['Gehalt', 'راتب'], ['Leistungen', 'مزايا'], ['Frist', 'موعد نهائي'], ['Kollege', 'زميل'],
  ['Angestellter', 'موظف'], ['Arbeitgeber', 'صاحب العمل']
], [
  ['أريد تحسين مسيرتي المهنية.', 'Ich möchte meine Karriere verbessern.'],
  ['حصلت على ترقية.', 'Ich habe eine Beförderung bekommen.'],
  ['قدمت استقالتي.', 'Ich habe gekündigt.'],
  ['الراتب جيد والمزايا أفضل.', 'Das Gehalt ist gut und die Leistungen sind besser.']
], [
  ['Er hat eine ___ bekommen.', ['Beförderung', 'Kündigung', 'Frist'], 'Beförderung', 'ترقية.'],
  ['Er hat ___', ['gekündigt', 'befördert', 'gearbeitet'], 'gekündigt', 'استقال.'],
  ['« Karriere » bedeutet:', ['مسار مهني', 'وظيفة', 'راتب'], 'مسار مهني', 'المسار المهني.'],
  ['« Leistungen » bedeutet:', ['مزايا', 'رواتب', 'خصومات'], 'مزايا', 'المزايا.']
]),

L(42, 'Vorstellungsgespräche', [
  ['Lebenslauf', 'سيرة ذاتية'], ['Anschreiben', 'خطاب تقديم'], ['Referenz', 'توصية'], ['Kandidat', 'مرشح'],
  ['Qualifikation', 'مؤهل'], ['Erfahrung', 'خبرة'], ['Stärken', 'نقاط قوة'], ['Schwächen', 'نقاط ضعف'],
  ['Gehaltsvorstellungen', 'توقعات الراتب'], ['einstellen', 'يوظف']
], [
  ['أرسلت سيرتي الذاتية.', 'Ich habe meinen Lebenslauf geschickt.'],
  ['أحتاج خطاب تقديم.', 'Ich brauche ein Anschreiben.'],
  ['ما هي توقعاتك للراتب؟', 'Was sind Ihre Gehaltsvorstellungen?'],
  ['ما هي نقاط قوتك وضعفك؟', 'Was sind Ihre Stärken und Schwächen?']
], [
  ['Ich habe meinen ___ geschickt.', ['Lebenslauf', 'Referenz', 'Kandidat'], 'Lebenslauf', 'السيرة الذاتية.'],
  ['A person applying for a job:', ['Kandidat', 'Arbeitgeber', 'Referenz'], 'Kandidat', 'المرشح.'],
  ['« Referenz » bedeutet:', ['توصية', 'سيرة', 'مقابلة'], 'توصية', 'التوصية.'],
  ['« Gehaltsvorstellungen »:', ['توقعات الراتب', 'الراتب الحالي', 'مزايا'], 'توقعات الراتب', 'توقعات الراتب.']
]),

L(43, 'Bildung und Lernen', [
  ['Lehrplan', 'منهج'], ['Stundenplan', 'جدول'], ['Vorlesung', 'محاضرة'], ['Seminar', 'ندوة'],
  ['Tutorium', 'درس تعليمي'], ['Hausarbeit', 'تكليف'], ['Frist', 'موعد نهائي'], ['Note', 'درجة'],
  ['Zertifikat', 'شهادة'], ['Abschluss', 'مؤهل']
], [
  ['المنهج صعب هذا العام.', 'Der Lehrplan ist dieses Jahr schwierig.'],
  ['لدي محاضرة غداً.', 'Ich habe morgen eine Vorlesung.'],
  ['سلمت التكليف قبل الموعد النهائي.', 'Ich habe die Hausarbeit vor der Frist abgegeben.'],
  ['حصلت على شهادة.', 'Ich habe ein Zertifikat bekommen.']
], [
  ['Der ___ ist schwierig.', ['Lehrplan', 'Vorlesung', 'Note'], 'Lehrplan', 'المنهج.'],
  ['Ich habe morgen eine ___', ['Vorlesung', 'Zertifikat', 'Frist'], 'Vorlesung', 'المحاضرة.'],
  ['« Frist » bedeutet:', ['موعد نهائي', 'محاضرة', 'درجة'], 'موعد نهائي', 'الموعد النهائي.'],
  ['« Abschluss » bedeutet:', ['مؤهل', 'شهادة', 'منهج'], 'مؤهل', 'المؤهل.']
]),

L(44, 'Universitätsleben', [
  ['Campus', 'حرم جامعي'], ['Wohnheim', 'سكن جامعي'], ['Fakultät', 'كلية'], ['Semester', 'فصل دراسي'],
  ['Stipendium', 'منحة'], ['Studiengebühren', 'رسوم دراسية'], ['Abschluss', 'تخرج'], ['Alumnus', 'خريج'],
  ['Studentenvertretung', 'اتحاد الطلاب'], ['Professor', 'أستاذ جامعي']
], [
  ['الحرم الجامعي كبير.', 'Der Campus ist groß.'],
  ['أعيش في السكن الجامعي.', 'Ich wohne im Wohnheim.'],
  ['حصلت على منحة دراسية.', 'Ich habe ein Stipendium bekommen.'],
  ['التخرج في يونيو.', 'Der Abschluss ist im Juni.']
], [
  ['Ich wohne im ___', ['Wohnheim', 'Campus', 'Fakultät'], 'Wohnheim', 'السكن الجامعي.'],
  ['Ich habe ein ___ bekommen.', ['Stipendium', 'Studiengebühren', 'Abschluss'], 'Stipendium', 'المنحة.'],
  ['« Studiengebühren » bedeutet:', ['رسوم دراسية', 'منحة', 'فصل'], 'رسوم دراسية', 'الرسوم.'],
  ['« Campus » bedeutet:', ['حرم جامعي', 'سكن', 'كلية'], 'حرم جامعي', 'الحرم الجامعي.']
]),

L(45, 'Gesundheit und Fitness', [
  ['Fitness', 'لياقة'], ['Training', 'تمرين'], ['Fitnessstudio', 'نادٍ رياضي'], ['Übung', 'تمرين'],
  ['Muskel', 'عضلة'], ['Ausdauer', 'تحمل'], ['Verletzung', 'إصابة'], ['Aufwärmen', 'إحماء'],
  ['dehnen', 'يتمدد'], ['Trainer', 'مدرب']
], [
  ['أذهب إلى النادي كل يوم.', 'Ich gehe jeden Tag ins Fitnessstudio.'],
  ['أحتاج لتمرين.', 'Ich brauche ein Training.'],
  ['أصبت في المباراة.', 'Ich habe mich beim Spiel verletzt.'],
  ['الإحماء مهم.', 'Aufwärmen ist wichtig.']
], [
  ['Ich gehe ins ___', ['Fitnessstudio', 'Fitness', 'Muskel'], 'Fitnessstudio', 'النادي.'],
  ['Ich habe mich ___', ['verletzt', 'trainiert', 'gedehnt'], 'verletzt', 'أصبت.'],
  ['« Ausdauer » bedeutet:', ['تحمل', 'عضلة', 'إحماء'], 'تحمل', 'التحمل.'],
  ['« Training » bedeutet:', ['تمرين', 'عضلة', 'نادٍ'], 'تمرين', 'التمرين.']
]),

L(46, 'Ernährung', [
  ['Ernährung', 'تغذية'], ['Diät', 'نظام غذائي'], ['Kalorien', 'سعرات حرارية'], ['Protein', 'بروتين'],
  ['Kohlenhydrate', 'كربوهيدرات'], ['Vitamine', 'فيتامينات'], ['ausgewogene Ernährung', 'نظام متوازن'],
  ['Junkfood', 'طعام غير صحي'], ['Bio', 'عضوي'], ['vegetarisch', 'نباتي']
], [
  ['تحتاج نظاماً غذائياً متوازناً.', 'Du brauchst eine ausgewogene Ernährung.'],
  ['كم عدد السعرات؟', 'Wie viele Kalorien?'],
  ['البروتين مهم للعضلات.', 'Protein ist wichtig für Muskeln.'],
  ['الأكل الصحي أفضل.', 'Gesundes Essen ist besser.']
], [
  ['Du brauchst eine ___ Ernährung.', ['ausgewogene', 'Kalorien', 'Protein'], 'ausgewogene', 'النظام المتوازن.'],
  ['Protein ist wichtig für ___.', ['Muskeln', 'Kalorien', 'Vitamine'], 'Muskeln', 'العضلات.'],
  ['« Kalorien » bedeutet:', ['سعرات حرارية', 'بروتين', 'فيتامينات'], 'سعرات حرارية', 'السعرات.'],
  ['« vegetarisch » bedeutet:', ['نباتي', 'لحوم', 'عضوي'], 'نباتي', 'نباتي.']
]),

L(47, 'Schlaf und Erholung', [
  ['Schlaflosigkeit', 'أرق'], ['Nickerchen', 'قيلولة'], ['Schlafentzug', 'حرمان من النوم'], ['Schlafenszeit', 'وقت النوم'],
  ['Wecker', 'منبه'], ['erschöpft', 'منهك'], ['erfrischen', 'ينعش'], ['Ruhe', 'راحة'],
  ['Traum', 'حلم'], ['schnarchen', 'يشخر']
], [
  ['أعاني من الأرق.', 'Ich leide an Schlaflosigkeit.'],
  ['آخذ قيلولة قصيرة.', 'Ich mache ein kurzes Nickerchen.'],
  ['أنا منهك.', 'Ich bin erschöpft.'],
  ['أحتاج للراحة.', 'Ich brauche Ruhe.']
], [
  ['Ich leide an ___', ['Schlaflosigkeit', 'Nickerchen', 'Wecker'], 'Schlaflosigkeit', 'الأرق.'],
  ['Ich mache ein kurzes ___', ['Nickerchen', 'Traum', 'Ruhe'], 'Nickerchen', 'قيلولة.'],
  ['« erschöpft » bedeutet:', ['منهك', 'منعش', 'نائم'], 'منهك', 'منهك.'],
  ['« erfrischen » bedeutet:', ['ينعش', 'ينام', 'يحلم'], 'ينعش', 'ينعش.']
]),

L(48, 'Stress und psychische Gesundheit', [
  ['Stress', 'توتر'], ['Angst', 'قلق'], ['Depression', 'اكتئاب'], ['Therapie', 'علاج'],
  ['sich entspannen', 'يسترخي'], ['Meditation', 'تأمل'], ['Wohlbefinden', 'رفاهية'], ['bewältigen', 'يتعامل'],
  ['Druck', 'ضغط'], ['Unterstützung', 'دعم']
], [
  ['أعاني من التوتر.', 'Ich leide an Stress.'],
  ['أحتاج للاسترخاء.', 'Ich muss mich entspannen.'],
  ['التأمل يساعد.', 'Meditation hilft.'],
  ['الصحة النفسية مهمة.', 'Psychische Gesundheit ist wichtig.']
], [
  ['Welches Wort ergänzt den Satz «Ich leide an ___»?', ['Stress', 'Unterstützung', 'Therapie'], 'Stress', 'التوتر.'],
  ['___ hilft.', ['Meditation', 'Druck', 'Angst'], 'Meditation', 'التأمل.'],
  ['« Angst » bedeutet:', ['قلق', 'توتر', 'اكتئاب'], 'قلق', 'القلق.'],
  ['« bewältigen » bedeutet:', ['يتعامل', 'يسترخي', 'ينام'], 'يتعامل', 'يتعامل.']
]),

L(49, 'Umwelt und Klima', [
  ['Klimawandel', 'تغير المناخ'], ['globale Erwärmung', 'الاحتباس الحراري'], ['Treibhauseffekt', 'تأثير الدفيئة'],
  ['CO2-Fußabdruck', 'بصمة كربونية'], ['Emission', 'انبعاث'], ['nachhaltig', 'مستدام'],
  ['erneuerbar', 'متجدد'], ['Abholzung', 'إزالة الغابات'], ['Ökosystem', 'نظام بيئي'], ['Biodiversität', 'تنوع حيوي']
], [
  ['تغير المناخ مشكلة كبيرة.', 'Der Klimawandel ist ein großes Problem.'],
  ['يجب تقليل الانبعاثات.', 'Wir müssen die Emissionen reduzieren.'],
  ['الطاقة المتجددة مهمة.', 'Erneuerbare Energie ist wichtig.'],
  ['إزالة الغابات خطيرة.', 'Abholzung ist gefährlich.']
], [
  ['___ Wandel ist ein Problem.', ['Der Klima', 'Die Fußabdruck', 'Der Treibhaus'], 'Der Klima', 'تغير المناخ.'],
  ['Wir müssen die ___ reduzieren.', ['Emissionen', 'Ökosysteme', 'Fußabdrücke'], 'Emissionen', 'الانبعاثات.'],
  ['« nachhaltig » bedeutet:', ['مستدام', 'متجدد', 'خطير'], 'مستدام', 'مستدام.'],
  ['« Biodiversität » bedeutet:', ['تنوع حيوي', 'انبعاث', 'غابات'], 'تنوع حيوي', 'التنوع الحيوي.']
]),

L(50, 'Verschmutzung und Recycling', [
  ['Verschmutzung', 'تلوث'], ['Abfall', 'نفايات'], ['recyceln', 'يعيد التدوير'], ['wiederverwenden', 'يعيد الاستخدام'],
  ['reduzieren', 'يقلل'], ['Deponie', 'مكب نفايات'], ['Plastik', 'بلاستيك'], ['giftig', 'سام'],
  ['verschmutzen', 'يلوث'], ['entsorgen', 'يتخلص']
], [
  ['التلوث يزداد.', 'Die Verschmutzung nimmt zu.'],
  ['يجب إعادة التدوير.', 'Wir sollten recyceln.'],
  ['البلاستيك خطر.', 'Plastik ist gefährlich.'],
  ['تخلص من النفايات بشكل صحيح.', 'Entsorge Abfall richtig.']
], [
  ['Wir sollten ___', ['recyceln', 'verschmutzen', 'entsorgen'], 'recyceln', 'إعادة التدوير.'],
  ['___ ist gefährlich.', ['Plastik', 'Abfall', 'Recyceln'], 'Plastik', 'البلاستيك.'],
  ['« giftig » bedeutet:', ['سام', 'آمن', 'نظيف'], 'سام', 'سام.'],
  ['« Deponie » bedeutet:', ['مكب نفايات', 'مصنع', 'حديقة'], 'مكب نفايات', 'مكب النفايات.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_B2.push(

L(51, 'Erneuerbare Energie', [
  ['Solar', 'شمسي'], ['Wind', 'رياح'], ['Wasser', 'مائي'], ['geothermisch', 'حراري أرضي'],
  ['erneuerbar', 'متجدد'], ['nachhaltig', 'مستدام'], ['fossiler Brennstoff', 'وقود أحفوري'], ['Kohlenstoff', 'كربون'],
  ['Emission', 'انبعاث'], ['Quelle', 'مصدر']
], [
  ['الطاقة الشمسية نظيفة.', 'Solarenergie ist sauber.'],
  ['طاقة الرياح متجددة.', 'Windkraft ist erneuerbar.'],
  ['يجب التوقف عن الوقود الأحفوري.', 'Wir sollten fossile Brennstoffe aufgeben.'],
  ['يمكن استخدام مصادر متجددة.', 'Wir können erneuerbare Quellen nutzen.']
], [
  ['___ Energie ist sauber.', ['Solarenergie', 'Fossil', 'Kohlenstoff'], 'Solarenergie', 'الشمسية.'],
  ['Windkraft ist ___', ['erneuerbar', 'fossil', 'giftig'], 'erneuerbar', 'متجددة.'],
  ['« fossiler Brennstoff » bedeutet:', ['وقود أحفوري', 'طاقة شمسية', 'رياح'], 'وقود أحفوري', 'الوقود الأحفوري.'],
  ['« Emission » bedeutet:', ['انبعاثات', 'مصادر', 'كربون'], 'انبعاثات', 'الانبعاثات.']
]),

L(52, 'Technologie und Innovation', [
  ['Innovation', 'ابتكار'], ['Erfindung', 'اختراع'], ['Durchbruch', 'اختراق'], ['Gerät', 'أداة'],
  ['Vorrichtung', 'جهاز'], ['Hochtechnologie', 'عالي التقنية'], ['Aktualisierung', 'ترقية'], ['veraltet', 'متقادم'],
  ['bahnbrechend', 'رائد'], ['Prototyp', 'نموذج أولي']
], [
  ['هذه تقنية رائدة.', 'Das ist bahnbrechende Technologie.'],
  ['يحتاج الجهاز لتحديث.', 'Das Gerät braucht eine Aktualisierung.'],
  ['غيّر الاختراع طريقة عمل الناس.', 'Die Erfindung hat die Arbeitsweise der Menschen verändert.'],
  ['الطرق التقليدية أصبحت متقادمة.', 'Traditionelle Methoden sind veraltet.']
], [
  ['Das ist ___ Technologie.', ['bahnbrechende', 'veraltete', 'fossile'], 'bahnbrechende', 'رائد.'],
  ['Das Gerät braucht eine ___', ['Aktualisierung', 'Erfindung', 'Vorrichtung'], 'Aktualisierung', 'ترقية.'],
  ['« Innovation » bedeutet:', ['ابتكار', 'اختراع', 'تقنية'], 'ابتكار', 'الابتكار.'],
  ['« veraltet » bedeutet:', ['متقادم', 'رائد', 'جديد'], 'متقادم', 'متقادم.']
]),

L(53, 'Internet und soziale Medien', [
  ['Plattform', 'منصة'], ['viral', 'فيروسي'], ['Influencer', 'مؤثر'], ['Inhalt', 'محتوى'],
  ['Privatsphäre', 'خصوصية'], ['Cybersicherheit', 'أمن سيبراني'], ['digitaler Fußabdruck', 'بصمة رقمية'], ['online', 'عبر الإنترنت'],
  ['hochladen', 'يرفع'], ['herunterladen', 'يحمّل']
], [
  ['الفيديو أصبح فيروسياً.', 'Das Video wurde viral.'],
  ['المؤثر مشهور.', 'Der Influencer ist berühmt.'],
  ['الخصوصية مهمة.', 'Privatsphäre ist wichtig.'],
  ['لدي بصمة رقمية.', 'Ich habe einen digitalen Fußabdruck.']
], [
  ['Das Video wurde ___', ['viral', 'online', 'Inhalt'], 'viral', 'فيروسي.'],
  ['___ ist wichtig.', ['Privatsphäre', 'Inhalt', 'Plattform'], 'Privatsphäre', 'الخصوصية.'],
  ['« Influencer » bedeutet:', ['مؤثر', 'منصة', 'محتوى'], 'مؤثر', 'المؤثر.'],
  ['« Cybersicherheit » bedeutet:', ['أمن سيبراني', 'خصوصية', 'إنترنت'], 'أمن سيبراني', 'الأمن السيبراني.']
]),

L(54, 'Künstliche Intelligenz', [
  ['künstliche Intelligenz', 'ذكاء اصطناعي'], ['maschinelles Lernen', 'تعلم آلي'], ['Algorithmus', 'خوارزمية'], ['Roboter', 'روبوت'],
  ['Automatisierung', 'أتمتة'], ['Daten', 'بيانات'], ['Programmierung', 'برمجة'], ['Chatbot', 'روبوت محادثة'],
  ['autonom', 'ذاتي'], ['virtuell', 'افتراضي']
], [
  ['الذكاء الاصطناعي يتطور بسرعة.', 'KI entwickelt sich schnell.'],
  ['الخوارزمية تحلل البيانات.', 'Der Algorithmus analysiert Daten.'],
  ['الروبوتات تعمل في المصانع.', 'Roboter arbeiten in Fabriken.'],
  ['الأتمتة توفر الوقت.', 'Automatisierung spart Zeit.']
], [
  ['KI means:', ['künstliche Intelligenz', 'automatisches Internet', 'erweiterter Eingang'], 'künstliche Intelligenz', 'الذكاء الاصطناعي.'],
  ['___ analysiert Daten.', ['Der Algorithmus', 'Der Roboter', 'Der Chatbot'], 'Der Algorithmus', 'الخوارزمية.'],
  ['« Automatisierung » bedeutet:', ['أتمتة', 'برمجة', 'بيانات'], 'أتمتة', 'الأتمتة.'],
  ['« autonom » bedeutet:', ['ذاتي', 'افتراضي', 'آلي'], 'ذاتي', 'ذاتي.']
]),

L(55, 'Reisen und Tourismus', [
  ['Reiseziel', 'وجهة'], ['Reiseroute', 'خطة رحلة'], ['Unterkunft', 'إقامة'], ['Sightseeing', 'مشاهدة المعالم'],
  ['Souvenir', 'تذكار'], ['Touristenattraktion', 'معلم سياحي'], ['Pauschalreise', 'رحلة منظمة'],
  ['Rucksacktourismus', 'سفر بالحقيبة'], ['lokale Küche', 'مأكولات محلية'], ['Reiseversicherung', 'تأمين سفر']
], [
  ['ما هي وجهتك؟', 'Was ist dein Reiseziel?'],
  ['أحتاج خطة رحلة.', 'Ich brauche eine Reiseroute.'],
  ['الإقامة جيدة.', 'Die Unterkunft ist gut.'],
  ['أحب المأكولات المحلية.', 'Ich liebe die lokale Küche.']
], [
  ['Was ist dein ___?', ['Reiseziel', 'Souvenir', 'Reiseroute'], 'Reiseziel', 'الوجهة.'],
  ['Ich brauche eine ___', ['Reiseroute', 'Unterkunft', 'Souvenir'], 'Reiseroute', 'خطة الرحلة.'],
  ['« Unterkunft » bedeutet:', ['إقامة', 'وجهة', 'تذكار'], 'إقامة', 'الإقامة.'],
  ['« Souvenir » bedeutet:', ['تذكار', 'رحلة', 'وجهة'], 'تذكار', 'التذكار.']
]),

L(56, 'Verkehr', [
  ['Stau', 'زحام مروري'], ['Hauptverkehrszeit', 'ساعة الذروة'], ['öffentlicher Verkehr', 'نقل عام'], ['Fahrpreis', 'أجرة'],
  ['Fußgänger', 'مشاة'], ['Radfahrer', 'راكب دراجة'], ['Fahrspur', 'مسار'], ['Autobahn', 'طريق سريع'],
  ['Ampel', 'إشارة مرور'], ['Fußgängerüberweg', 'معبر مشاة']
], [
  ['الزحام المروري فظيع.', 'Der Stau ist schrecklich.'],
  ['أستخدم النقل العام.', 'Ich nutze öffentlichen Verkehr.'],
  ['ساعة الذروة مزدحمة.', 'Hauptverkehrszeit ist überfüllt.'],
  ['هناك إشارة مرور.', 'Es gibt eine Ampel.']
], [
  ['Der ___ ist schrecklich.', ['Stau', 'Fahrpreis', 'Fahrspur'], 'Stau', 'الزحام المروري.'],
  ['Ich nutze öffentlichen ___.', ['Verkehr', 'Fußgänger', 'Fahrpreis'], 'Verkehr', 'النقل العام.'],
  ['« Fahrpreis » bedeutet:', ['أجرة', 'مسار', 'زحام'], 'أجرة', 'الأجرة.'],
  ['« Fußgänger » bedeutet:', ['مشاة', 'سائق', 'راكب دراجة'], 'مشاة', 'المشاة.']
]),

L(57, 'Wohnen', [
  ['Miete', 'إيجار'], ['Hypothek', 'رهن عقاري'], ['Vermieter', 'مالك'], ['Mieter', 'مستأجر'],
  ['Mietvertrag', 'عقد إيجار'], ['Nebenkosten', 'خدمات'], ['möbliert', 'مفروش'], ['Kaution', 'وديعة'],
  ['Nachbarschaft', 'حي'], ['umziehen', 'ينتقل للسكن']
], [
  ['أدفع الإيجار شهرياً.', 'Ich zahle die Miete monatlich.'],
  ['المالك لطيف.', 'Der Vermieter ist freundlich.'],
  ['الشقة مفروشة.', 'Die Wohnung ist möbliert.'],
  ['أحتاج وديعة.', 'Ich brauche eine Kaution.']
], [
  ['Ich zahle die ___', ['Miete', 'Kaution', 'Mietvertrag'], 'Miete', 'الإيجار.'],
  ['Der ___ ist freundlich.', ['Vermieter', 'Mieter', 'Kaution'], 'Vermieter', 'المالك.'],
  ['« Hypothek » bedeutet:', ['رهن عقاري', 'إيجار', 'وديعة'], 'رهن عقاري', 'الرهن العقاري.'],
  ['« möbliert » bedeutet:', ['مفروش', 'فارغ', 'جديد'], 'مفروش', 'مفروش.']
]),

L(58, 'Geld und Banken', [
  ['Konto', 'حساب'], ['Zinssatz', 'سعر فائدة'], ['Kredit', 'قرض'], ['Hypothek', 'رهن عقاري'],
  ['Währung', 'عملة'], ['Wechselkurs', 'سعر صرف'], ['Überweisung', 'تحويل'], ['abheben', 'يسحب'],
  ['einzahlen', 'يودع'], ['Ersparnisse', 'مدخرات']
], [
  ['أريد فتح حساب.', 'Ich möchte ein Konto eröffnen.'],
  ['ما سعر الفائدة؟', 'Wie hoch ist der Zinssatz?'],
  ['أحتاج قرضاً.', 'Ich brauche einen Kredit.'],
  ['أريد تحويل الأموال.', 'Ich möchte Geld überweisen.']
], [
  ['Ich möchte ein ___ eröffnen.', ['Konto', 'Kredit', 'Überweisung'], 'Konto', 'الحساب.'],
  ['Wie hoch ist der ___?', ['Zinssatz', 'Überweisung', 'Wechselkurs'], 'Zinssatz', 'سعر الفائدة.'],
  ['« Kredit » bedeutet:', ['قرض', 'حساب', 'عملة'], 'قرض', 'القرض.'],
  ['« abheben » bedeutet:', ['يسحب', 'يودع', 'يحول'], 'يسحب', 'يسحب.']
]),

L(59, 'Einkaufen und Konsum', [
  ['Konsument', 'مستهلك'], ['Marke', 'ماركة'], ['Rabatt', 'خصم'], ['Schnäppchen', 'صفقة'],
  ['Erstattung', 'استرداد'], ['Garantie', 'ضمان'], ['Kauf', 'شراء'], ['Quittung', 'إيصال'],
  ['Kundenkarte', 'بطاقة ولاء'], ['Einkaufsbummel', 'جولة تسوق']
], [
  ['المستهلك يشتري كثيراً.', 'Der Konsument kauft viel.'],
  ['هذه ماركة مشهورة.', 'Das ist eine bekannte Marke.'],
  ['كانت صفقة رابحة.', 'Es war ein Schnäppchen.'],
  ['أريد استرداد أموالي.', 'Ich möchte eine Erstattung.']
], [
  ['Das ist eine bekannte ___', ['Marke', 'Schnäppchen', 'Kauf'], 'Marke', 'الماركة.'],
  ['Es war ein ___', ['Schnäppchen', 'Marke', 'Quittung'], 'Schnäppchen', 'الصفقة.'],
  ['« Konsument » bedeutet:', ['مستهلك', 'بائع', 'ماركة'], 'مستهلك', 'المستهلك.'],
  ['« Kauf » bedeutet:', ['شراء', 'بيع', 'استرداد'], 'شراء', 'الشراء.']
]),

L(60, 'Werbung', [
  ['Anzeige', 'إعلان'], ['Werbespot', 'إعلان تجاري'], ['Kampagne', 'حملة'], ['Slogan', 'شعار'],
  ['Zielgruppe', 'جمهور مستهدف'], ['Plakatwand', 'لوحة إعلانية'], ['Sponsor', 'راعٍ'], ['bewerben', 'يروّج'],
  ['Markenbewusstsein', 'وعي بالعلامة'], ['unterstützen', 'يؤيد']
], [
  ['الإعلان مشهور.', 'Die Anzeige ist berühmt.'],
  ['الحملة الإعلانية ناجحة.', 'Die Werbekampagne ist erfolgreich.'],
  ['الشعار جذاب.', 'Der Slogan ist einprägsam.'],
  ['الجمهور المستهدف شباب.', 'Die Zielgruppe sind junge Leute.']
], [
  ['Die ___ ist berühmt.', ['Anzeige', 'Slogan', 'Kampagne'], 'Anzeige', 'الإعلان.'],
  ['Der ___ ist einprägsam.', ['Slogan', 'Kampagne', 'Marke'], 'Slogan', 'الشعار.'],
  ['« Kampagne » bedeutet:', ['حملة', 'إعلان', 'شعار'], 'حملة', 'الحملة.'],
  ['« Zielgruppe » bedeutet:', ['الجمهور المستهدف', 'الراعي', 'الشعار'], 'الجمهور المستهدف', 'الجمهور المستهدف.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_B2.push(

L(61, 'Medien und Nachrichten', [
  ['Schlagzeile', 'عنوان رئيسي'], ['Journalist', 'صحفي'], ['Sendung', 'بث'], ['Medien', 'إعلام'],
  ['Berichterstattung', 'تغطية'], ['Eilmeldung', 'خبر عاجل'], ['Quelle', 'مصدر'], ['Interview', 'مقابلة'],
  ['Artikel', 'مقال'], ['Leitartikel', 'مقال افتتاحي']
], [
  ['العنوان الرئيسي مثير.', 'Die Schlagzeile ist schockierend.'],
  ['الصحفي يكتب مقالاً.', 'Der Journalist schreibt einen Artikel.'],
  ['البث مباشر.', 'Die Sendung ist live.'],
  ['المصدر موثوق.', 'Die Quelle ist zuverlässig.']
], [
  ['Die ___ ist schockierend.', ['Schlagzeile', 'Quelle', 'Berichterstattung'], 'Schlagzeile', 'العنوان.'],
  ['Die ___ ist zuverlässig.', ['Quelle', 'Schlagzeile', 'Artikel'], 'Quelle', 'المصدر.'],
  ['« Eilmeldung » bedeutet:', ['خبر عاجل', 'مقال', 'مقابلة'], 'خبر عاجل', 'خبر عاجل.'],
  ['« Leitartikel » bedeutet:', ['مقال افتتاحي', 'خبر', 'تغطية'], 'مقال افتتاحي', 'مقال افتتاحي.']
]),

L(62, 'Fernsehen und Streaming', [
  ['Sender', 'قناة'], ['Streamingdienst', 'خدمة بث'], ['Serie', 'مسلسل'], ['Folge', 'حلقة'],
  ['Staffel', 'موسم'], ['Dokumentation', 'وثائقي'], ['Reality-Show', 'برنامج واقعي'], ['Sitcom', 'مسلسل كوميدي'],
  ['Untertitel', 'ترجمة'], ['binge-watching', 'مشاهدة متواصلة']
], [
  ['المسلسل رائع.', 'Die Serie ist großartig.'],
  ['شاهدت الحلقة الأخيرة.', 'Ich habe die letzte Folge gesehen.'],
  ['الوثائقي مفيد.', 'Die Dokumentation ist nützlich.'],
  ['أشاهد مع الترجمة.', 'Ich schaue mit Untertiteln.']
], [
  ['Ich habe die letzte ___ gesehen.', ['Folge', 'Staffel', 'Serie'], 'Folge', 'الحلقة.'],
  ['Die ___ ist nützlich.', ['Dokumentation', 'Sitcom', 'Sender'], 'Dokumentation', 'الوثائقي.'],
  ['« binge-watching » bedeutet:', ['مشاهدة متواصلة', 'بث', 'ترجمة'], 'مشاهدة متواصلة', 'المشاهدة المتواصلة.'],
  ['« Streamingdienst » bedeutet:', ['خدمة بث', 'قناة', 'مسلسل'], 'خدمة بث', 'خدمة البث.']
]),

L(63, 'Kino und Filme', [
  ['Handlung', 'حبكة'], ['Figur', 'شخصية'], ['Regisseur', 'مخرج'], ['Soundtrack', 'موسيقى تصويرية'],
  ['Fortsetzung', 'جزء ثانٍ'], ['Prequel', 'جزء سابق'], ['Spezialeffekte', 'مؤثرات خاصة'], ['Besetzung', 'طاقم الممثلين'],
  ['Einspielergebnis', 'شباك التذاكر'], ['Drehbuch', 'سيناريو']
], [
  ['الحبكة مثيرة.', 'Die Handlung ist spannend.'],
  ['الشخصية الرئيسية رائعة.', 'Die Hauptfigur ist großartig.'],
  ['الموسيقى التصويرية جميلة.', 'Der Soundtrack ist schön.'],
  ['المخرج مشهور.', 'Der Regisseur ist berühmt.']
], [
  ['Die ___ ist spannend.', ['Handlung', 'Besetzung', 'Fortsetzung'], 'Handlung', 'الحبكة.'],
  ['Der ___ ist schön.', ['Soundtrack', 'Handlung', 'Besetzung'], 'Soundtrack', 'الموسيقى.'],
  ['« Fortsetzung » bedeutet:', ['جزء ثانٍ', 'جزء سابق', 'حبكة'], 'جزء ثانٍ', 'الجزء الثاني.'],
  ['« Besetzung » bedeutet:', ['طاقم الممثلين', 'مخرج', 'مؤثرات'], 'طاقم الممثلين', 'طاقم الممثلين.']
]),

L(64, 'Musik und Kunst', [
  ['Genre', 'نوع فني'], ['Melodie', 'لحن'], ['Liedtext', 'كلمات الأغنية'], ['Rhythmus', 'إيقاع'],
  ['Orchester', 'أوركسترا'], ['Dirigent', 'قائد أوركسترا'], ['Ausstellung', 'معرض'], ['Galerie', 'صالة عرض'],
  ['Meisterwerk', 'تحفة فنية'], ['Skulptur', 'نحت']
], [
  ['هذه الأغنية جميلة.', 'Dieses Lied ist schön.'],
  ['كلمات الأغنية رائعة.', 'Der Liedtext ist schön.'],
  ['المعرض مثير.', 'Die Ausstellung ist interessant.'],
  ['النحت تحفة فنية.', 'Die Skulptur ist ein Meisterwerk.']
], [
  ['Welcher Begriff passt in den Satz «Der ___ ist schön»?', ['Liedtext', 'Melodie', 'Rhythmus'], 'Liedtext', 'الكلمات.'],
  ['Die ___ ist ein Meisterwerk.', ['Skulptur', 'Liedtext', 'Genre'], 'Skulptur', 'النحت.'],
  ['« Genre » bedeutet:', ['نوع فني', 'لحن', 'إيقاع'], 'نوع فني', 'النوع الفني.'],
  ['« Galerie » bedeutet:', ['صالة عرض', 'أوركسترا', 'نحت'], 'صالة عرض', 'صالة العرض.']
]),

L(65, 'Literatur und Lesen', [
  ['Roman', 'رواية'], ['Lyrik', 'شعر'], ['Autor', 'مؤلف'], ['Handlung', 'حبكة'],
  ['Figur', 'شخصية'], ['Fiktion', 'خيال'], ['Sachbuch', 'غير خيالي'], ['Biografie', 'سيرة'],
  ['Autobiografie', 'سيرة ذاتية'], ['Bestseller', 'الأكثر مبيعاً']
], [
  ['تدور أحداث الرواية في مدينة ساحلية.', 'Die Handlung des Romans spielt in einer Küstenstadt.'],
  ['نال المؤلف جائزة أدبية.', 'Der Autor erhielt einen Literaturpreis.'],
  ['تُنشر القصائد في المجلة الأدبية.', 'Die Gedichte erscheinen in der Literaturzeitschrift.'],
  ['كتب الكاتب سيرته الذاتية بعد سنوات من البحث.', 'Der Schriftsteller verfasste seine Autobiografie nach jahrelanger Recherche.'],
], [
  ['Ich lese einen ___', ['Roman', 'Autor', 'Lyrik'], 'Roman', 'الرواية.'],
  ['Welche Person verfasst einen Roman?', ['Autor', 'Roman', 'Handlung'], 'Autor', 'المؤلف هو الشخص الذي يكتب الرواية.'],
  ['« Fiktion » bedeutet:', ['خيال', 'واقع', 'شعر'], 'خيال', 'الخيال.'],
  ['« Biografie » bedeutet:', ['سيرة', 'رواية', 'شعر'], 'سيرة', 'السيرة.']
]),

L(66, 'Sport', [
  ['Athlet', 'رياضي'], ['Meisterschaft', 'بطولة'], ['Turnier', 'دورة'], ['Schiedsrichter', 'حكم'],
  ['Zuschauer', 'متفرج'], ['Spielstand', 'نتيجة'], ['Trainer', 'مدرب'], ['Teamkollege', 'زميل فريق'],
  ['Gegner', 'خصم'], ['Medaille', 'ميدالية']
], [
  ['الفريق فاز بالمباراة.', 'Das Team hat das Spiel gewonnen.'],
  ['البطولة تبدأ غداً.', 'Die Meisterschaft beginnt morgen.'],
  ['الحكم أعطى بطاقة حمراء.', 'Der Schiedsrichter gab eine rote Karte.'],
  ['فاز بالميدالية الذهبية.', 'Er gewann die Goldmedaille.']
], [
  ['Die ___ beginnt morgen.', ['Meisterschaft', 'Medaille', 'Spielstand'], 'Meisterschaft', 'البطولة.'],
  ['Der ___ gab eine rote Karte.', ['Schiedsrichter', 'Trainer', 'Zuschauer'], 'Schiedsrichter', 'الحكم.'],
  ['« Zuschauer » bedeutet:', ['متفرج', 'لاعب', 'مدرب'], 'متفرج', 'المتفرج.'],
  ['« Gegner » bedeutet:', ['خصم', 'زميل', 'حكم'], 'خصم', 'الخصم.']
]),

L(67, 'Hobbys und Freizeit', [
  ['Hobby', 'هواية'], ['Freizeitbeschäftigung', 'تسلية'], ['sammeln', 'يجمع'], ['Fotografie', 'تصوير'],
  ['Gartenarbeit', 'بستنة'], ['Stricken', 'حياكة'], ['Schach', 'شطرنج'], ['Angeln', 'صيد'],
  ['Wandern', 'مشي طويل'], ['Malen', 'رسم']
], [
  ['هوايتي التصوير.', 'Mein Hobby ist Fotografie.'],
  ['أحب جمع الطوابع.', 'Ich sammle gern Briefmarken.'],
  ['البستنة مريحة.', 'Gartenarbeit ist entspannend.'],
  ['ألعب الشطرنج.', 'Ich spiele Schach.']
], [
  ['Mein ___ ist Fotografie.', ['Hobby', 'Freizeitbeschäftigung', 'sammeln'], 'Hobby', 'الهواية.'],
  ['Ich ___ gern Briefmarken.', ['sammle', 'sammeln', 'Sammlung'], 'sammle', 'جمع.'],
  ['« Freizeitbeschäftigung » bedeutet:', ['تسلية', 'هواية', 'عمل'], 'تسلية', 'التسلية.'],
  ['« Stricken » bedeutet:', ['حياكة', 'رسم', 'صيد'], 'حياكة', 'الحياكة.']
]),

L(68, 'Essen und Kochen', [
  ['Rezept', 'وصفة'], ['Zutat', 'مكوّن'], ['Küche', 'مطبخ / طعام'], ['grillen', 'يشوي'],
  ['braten', 'يحمّر'], ['kochen', 'يغلي'], ['frittieren', 'يقلي'], ['backen', 'يخبز'],
  ['Gewürz', 'توابل'], ['lecker', 'لذيذ']
], [
  ['الوصفة سهلة.', 'Das Rezept ist einfach.'],
  ['ما هي المكونات؟', 'Was sind die Zutaten?'],
  ['الطعام لذيذ.', 'Das Essen ist lecker.'],
  ['أحب المأكولات الإيطالية.', 'Ich liebe die italienische Küche.']
], [
  ['Das ___ ist einfach.', ['Rezept', 'Küche', 'Gewürz'], 'Rezept', 'الوصفة.'],
  ['Das Essen ist ___.', ['lecker', 'Küche', 'Zutat'], 'lecker', 'لذيذ.'],
  ['« Küche » bedeutet:', ['مطبخ / طعام', 'وصفة', 'مكون'], 'مطبخ / طعام', 'المطبخ.'],
  ['« Gewürz » bedeutet:', ['توابل', 'مكون', 'وصفة'], 'توابل', 'التوابل.']
]),

L(69, 'Restaurants', [
  ['Reservierung', 'حجز'], ['Speisekarte', 'قائمة'], ['Kellner', 'نادل'], ['Rechnung', 'فاتورة'],
  ['Trinkgeld', 'بقشيش'], ['Vorspeise', 'مقبلات'], ['Hauptgang', 'طبق رئيسي'], ['Dessert', 'حلوى'],
  ['zum Mitnehmen', 'طلب خارجي'], ['vegetarisch', 'نباتي']
], [
  ['لدي حجز.', 'Ich habe eine Reservierung.'],
  ['القائمة متنوعة.', 'Die Speisekarte ist abwechslungsreich.'],
  ['أريد الفاتورة.', 'Ich möchte die Rechnung.'],
  ['سأطلب طبقاً رئيسياً.', 'Ich bestelle einen Hauptgang.']
], [
  ['Ich habe eine ___', ['Reservierung', 'Rechnung', 'Trinkgeld'], 'Reservierung', 'الحجز.'],
  ['Ich möchte die ___', ['Rechnung', 'Speisekarte', 'Trinkgeld'], 'Rechnung', 'الفاتورة.'],
  ['« Trinkgeld » bedeutet:', ['بقشيش', 'فاتورة', 'حجز'], 'بقشيش', 'البقشيش.'],
  ['« zum Mitnehmen » bedeutet:', ['طلب خارجي', 'مقبلات', 'حلوى'], 'طلب خارجي', 'الطلب الخارجي.']
]),

L(70, 'Kultur und Traditionen', [
  ['Kultur', 'ثقافة'], ['Brauch', 'عرف'], ['Tradition', 'تقليد'], ['Erbe', 'تراث'],
  ['Glaube', 'معتقد'], ['Festival', 'مهرجان'], ['Folklore', 'فلكلور'], ['Generation', 'جيل'],
  ['Ritual', 'طقس'], ['feiern', 'يحتفل']
], [
  ['الثقافة العربية غنية.', 'Die arabische Kultur ist reich.'],
  ['هذا تقليد قديم.', 'Das ist eine alte Tradition.'],
  ['التراث مهم.', 'Das Erbe ist wichtig.'],
  ['نحتفل بالمهرجان.', 'Wir feiern das Festival.']
], [
  ['Die ___ ist reich.', ['Kultur', 'Brauch', 'Ritual'], 'Kultur', 'الثقافة.'],
  ['Das ist eine alte ___', ['Tradition', 'Erbe', 'Festival'], 'Tradition', 'التقليد.'],
  ['« Erbe » bedeutet:', ['تراث', 'ثقافة', 'تقليد'], 'تراث', 'التراث.'],
  ['« Ritual » bedeutet:', ['طقس', 'مهرجان', 'عرف'], 'طقس', 'الطقس.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_B2.push(

L(71, 'Wissenschaft und Forschung', [
  ['Forschung', 'بحث'], ['Experiment', 'تجربة'], ['Hypothese', 'فرضية'], ['Beweis', 'دليل'],
  ['Theorie', 'نظرية'], ['Entdeckung', 'اكتشاف'], ['Daten', 'بيانات'], ['Labor', 'مختبر'],
  ['Analyse', 'تحليل'], ['Ergebnisse', 'نتائج']
], [
  ['نجري بحثاً.', 'Wir führen Forschung durch.'],
  ['التجربة نجحت.', 'Das Experiment war erfolgreich.'],
  ['النظرية مثبتة.', 'Die Theorie ist bewiesen.'],
  ['الاكتشاف مذهل.', 'Die Entdeckung ist erstaunlich.']
], [
  ['Wir führen ___ durch.', ['Forschung', 'Theorie', 'Entdeckung'], 'Forschung', 'بحث.'],
  ['Das ___ war erfolgreich.', ['Experiment', 'Hypothese', 'Daten'], 'Experiment', 'تجربة.'],
  ['« Hypothese » bedeutet:', ['فرضية', 'نظرية', 'دليل'], 'فرضية', 'الفرضية.'],
  ['« Beweis » bedeutet:', ['دليل', 'بيانات', 'تحليل'], 'دليل', 'الدليل.']
]),

L(72, 'Entdeckungen und Erfindungen', [
  ['Erfindung', 'اختراع'], ['Erfinder', 'مخترع'], ['Entdeckung', 'اكتشاف'], ['Patent', 'براءة اختراع'],
  ['Innovation', 'ابتكار'], ['Fortschritt', 'تقدم'], ['Durchbruch', 'اختراق'], ['Prototyp', 'نموذج أولي']
], [
  ['الاختراع مذهل.', 'Die Erfindung ist erstaunlich.'],
  ['المخترع مشهور.', 'Der Erfinder ist berühmt.'],
  ['هذا ابتكار مهم.', 'Das ist eine wichtige Innovation.'],
  ['سجلنا براءة اختراع.', 'Wir haben ein Patent angemeldet.']
], [
  ['Die ___ ist erstaunlich.', ['Erfindung', 'Patent', 'Prototyp'], 'Erfindung', 'الاختراع.'],
  ['Wer entwickelt eine neue technische Idee bis zum Prototyp?', ['Erfinder', 'Erfindung', 'Fortschritt'], 'Erfinder', 'المخترع هو الشخص الذي يطوّر الفكرة إلى اختراع أو نموذج أولي.'],
  ['« Patent » bedeutet:', ['براءة اختراع', 'اكتشاف', 'ابتكار'], 'براءة اختراع', 'براءة الاختراع.'],
  ['« Durchbruch » bedeutet:', ['اختراق', 'ابتكار', 'تقدم'], 'اختراق', 'الاختراق.']
]),

L(73, 'Weltraum', [
  ['Weltraum', 'فضاء'], ['Universum', 'كون'], ['Planet', 'كوكب'], ['Galaxie', 'مجرة'],
  ['Astronaut', 'رائد فضاء'], ['Satellit', 'قمر صناعي'], ['Raumschiff', 'مركبة فضائية'], ['Umlaufbahn', 'مدار'],
  ['Mission', 'مهمة'], ['Start', 'إطلاق']
], [
  ['الفضاء واسع.', 'Der Weltraum ist riesig.'],
  ['رواد الفضاء يعملون.', 'Astronauten arbeiten.'],
  ['القمر تابع للأرض.', 'Der Mond ist der Satellit der Erde.'],
  ['الإطلاق نجح.', 'Der Start war erfolgreich.']
], [
  ['Der ___ ist riesig.', ['Weltraum', 'Galaxie', 'Umlaufbahn'], 'Weltraum', 'الفضاء.'],
  ['Der ___ war erfolgreich.', ['Start', 'Umlaufbahn', 'Raumschiff'], 'Start', 'الإطلاق.'],
  ['« Astronaut » bedeutet:', ['رائد فضاء', 'مجرة', 'كوكب'], 'رائد فضاء', 'رائد الفضاء.'],
  ['« Galaxie » bedeutet:', ['مجرة', 'كون', 'كوكب'], 'مجرة', 'المجرة.']
]),

L(74, 'Medizin und öffentliche Gesundheit', [
  ['Medizin', 'طب'], ['öffentliche Gesundheit', 'صحة عامة'], ['Impfung', 'لقاح'], ['Epidemie', 'وباء'],
  ['Krankenhaus', 'مستشفى'], ['Notfall', 'طوارئ'], ['Diagnose', 'تشخيص'], ['Behandlung', 'علاج']
], [
  ['الطب يتقدم.', 'Die Medizin macht Fortschritte.'],
  ['اللقاح مهم.', 'Die Impfung ist wichtig.'],
  ['الوباء انتشر.', 'Die Epidemie hat sich ausgebreitet.'],
  ['الطوارئ مفتوحة.', 'Die Notaufnahme ist offen.']
], [
  ['Die ___ macht Fortschritte.', ['Medizin', 'Epidemie', 'Notfall'], 'Medizin', 'الطب.'],
  ['Die ___ ist wichtig.', ['Impfung', 'Diagnose', 'Behandlung'], 'Impfung', 'اللقاح.'],
  ['« Epidemie » bedeutet:', ['وباء', 'لقاح', 'تشخيص'], 'وباء', 'الوباء.'],
  ['« Behandlung » bedeutet:', ['علاج', 'تشخيص', 'لقاح'], 'علاج', 'العلاج.']
]),

L(75, 'Konfliktlösung und emotionale Selbstregulation', [
  ['die Auseinandersetzung', 'خلاف / مواجهة'], ['einen Kompromiss schließen', 'يتوصل إلى حل وسط'], ['die Grenze setzen', 'يضع حدوداً'], ['sich zurückhalten', 'يضبط نفسه'], ['die Eskalation', 'تصعيد'], ['sachlich bleiben', 'يبقى موضوعياً'], ['die Perspektive wechseln', 'يغيّر وجهة النظر'], ['das Missverständnis', 'سوء فهم'], ['die Gesprächsbereitschaft', 'استعداد للحوار'], ['deeskalieren', 'يخفف التصعيد']
], [
  ['بدلاً من تبادل الاتهامات، حاولنا أن نتوصل إلى حل وسط.', 'Statt uns gegenseitig Vorwürfe zu machen, haben wir versucht, einen Kompromiss zu schließen.'],
  ['رغم الاستفزاز، حافظت على هدوئي وبقيت موضوعياً.', 'Trotz der Provokation habe ich mich zurückgehalten und bin sachlich geblieben.'],
  ['أدى سوء الفهم إلى تصعيد كان يمكن تجنبه.', 'Das Missverständnis führte zu einer Eskalation, die sich hätte vermeiden lassen.'],
  ['غيّرنا وجهة النظر حتى نفهم موقف الطرف الآخر.', 'Wir haben die Perspektive gewechselt, um die Position der anderen Seite besser zu verstehen.']
], [
  ['Welche Formulierung beschreibt eine Einigung, bei der beide Seiten teilweise nachgeben?', ['einen Kompromiss schließen', 'eine Grenze setzen', 'einen Vorwurf erheben'], 'einen Kompromiss schließen', 'Einen Kompromiss schließen bedeutet, eine für beide Seiten tragbare Lösung zu vereinbaren.'],
  ['Was hilft dabei, eine angespannte Diskussion zu beruhigen?', ['sachlich bleiben', 'die Eskalation fördern', 'persönliche Vorwürfe sammeln'], 'sachlich bleiben', 'Sachlich zu bleiben heißt, sich auf überprüfbare Argumente statt persönliche Angriffe zu konzentrieren.'],
  ['«Das Missverständnis führte zu einer Eskalation» bedeutet:', ['سوء الفهم أدى إلى تصعيد', 'تم حل الخلاف فوراً', 'لم يحدث أي نقاش'], 'سوء الفهم أدى إلى تصعيد', 'Missverständnis هو سوء فهم، وEskalation تعني تصعيداً.'],
  ['Welche Handlung zeigt Perspektivwechsel?', ['Die Lage aus Sicht der anderen Person betrachten.', 'Nur die eigene Meinung wiederholen.', 'Das Gespräch sofort abbrechen.'], 'Die Lage aus Sicht der anderen Person betrachten.', 'Die Perspektive wechseln يعني محاولة فهم الموقف من وجهة نظر أخرى.']
]),L(76, 'Literatur', [
  ['Roman', 'رواية'], ['Lyrik', 'شعر'], ['Autor', 'مؤلف'], ['Handlung', 'حبكة'],
  ['Figur', 'شخصية'], ['Fiktion', 'خيال'], ['Sachbuch', 'غير خيالي'], ['Biografie', 'سيرة'],
  ['Autobiografie', 'سيرة ذاتية'], ['Bestseller', 'الأكثر مبيعاً']
], [
  ['أقرأ رواية.', 'Ich lese einen Roman.'],
  ['المؤلف مشهور.', 'Der Autor ist berühmt.'],
  ['أحب الشعر.', 'Ich liebe Lyrik.'],
  ['هذه السيرة الذاتية مؤثرة.', 'Diese Autobiografie ist bewegend.']
], [
  ['Welches Werk kann man mit «Ich lese einen ___» ergänzen?', ['Roman', 'Autor', 'Lyrik'], 'Roman', 'الرواية.'],
  ['Der ___ ist berühmt.', ['Autor', 'Roman', 'Handlung'], 'Autor', 'المؤلف.'],
  ['Welche Art von Inhalt bezeichnet «Fiktion»?', ['خيال', 'واقع', 'شعر'], 'خيال', 'الخيال.'],
  ['Welche Lebensdarstellung bezeichnet «Biografie»?', ['سيرة', 'رواية', 'شعر'], 'سيرة', 'السيرة.']
]),

L(77, 'Filmanalyse und Erzählperspektive', [
  ['Erzählperspektive', 'منظور السرد'], ['Dramaturgie', 'البناء الدرامي'], ['Nebenfigur', 'شخصية ثانوية'],
  ['Charakterentwicklung', 'تطور الشخصية'], ['Wendepunkt', 'نقطة تحول'], ['Rückblende', 'استرجاع زمني'],
  ['Spannungsbogen', 'تصاعد التشويق'], ['Inszenierung', 'الإخراج / التجسيد الفني'], ['Dialogführung', 'إدارة الحوار'], ['offenes Ende', 'نهاية مفتوحة']
], [
  ['يؤثر منظور السرد في كيفية إدراك الجمهور للأحداث.', 'Die Erzählperspektive beeinflusst, wie das Publikum die Handlung wahrnimmt.'],
  ['تغيّر نقطة تحول غير متوقعة مسار تطور الشخصية الرئيسية.', 'Ein unerwarteter Wendepunkt verändert die Entwicklung der Hauptfigur.'],
  ['توضح تقنية الاسترجاع الزمني أحداثاً وقعت في الماضي.', 'Durch eine Rückblende werden frühere Ereignisse erklärt.'],
  ['تترك النهاية المفتوحة مجالاً لعدة تفسيرات.', 'Das offene Ende lässt mehrere Deutungen zu.']
], [
  ['Was beeinflusst, aus wessen Sicht das Publikum die Handlung erlebt?', ['Die Erzählperspektive', 'Die Ausstattung', 'Der Abspann'], 'Die Erzählperspektive', 'Erzählperspektive bezeichnet den Blickwinkel, aus dem eine Geschichte erzählt wird.'],
  ['Ein entscheidendes Ereignis, das den Verlauf der Handlung verändert, ist ein ___.', ['Wendepunkt', 'Nebenfigur', 'Dialog'], 'Wendepunkt', 'Ein Wendepunkt verändert die Richtung oder Entwicklung der Handlung.'],
  ['« Rückblende » bedeutet:', ['استرجاع زمني', 'نهاية مفتوحة', 'شخصية ثانوية'], 'استرجاع زمني', 'Eine Rückblende zeigt ein Ereignis aus der Vergangenheit.'],
  ['Welche Aussage beschreibt ein offenes Ende?', ['Mehrere Deutungen bleiben möglich.', 'Alle Konflikte werden eindeutig gelöst.', 'Die Vorgeschichte wird vollständig erzählt.'], 'Mehrere Deutungen bleiben möglich.', 'Ein offenes Ende überlässt einen Teil der Interpretation dem Publikum.']
]),
L(78, 'Kunst und Kultur', [
  ['Kunst', 'فن'], ['Malerei', 'رسم'], ['Skulptur', 'نحت'], ['Ausstellung', 'معرض'],
  ['Galerie', 'صالة عرض'], ['Meisterwerk', 'تحفة فنية'], ['Museum', 'متحف'], ['Künstler', 'فنان']
], [
  ['يجمع المعرض أعمالاً لفنانين من أجيال مختلفة.', 'Die Ausstellung vereint Werke von Künstlern verschiedener Generationen.'],
  ['تُعرض المنحوتة في المتحف ضمن سياقها التاريخي.', 'Die Skulptur wird im Museum in ihrem historischen Kontext präsentiert.'],
  ['المتحف كبير.', 'Das Museum ist groß.'],
  ['الفنان مشهور.', 'Der Künstler ist berühmt.']
], [
  ['Die ___ ist interessant.', ['Ausstellung', 'Galerie', 'Museum'], 'Ausstellung', 'المعرض.'],
  ['Welcher Kunstgegenstand passt in den Satz «Die ___ ist ein Meisterwerk»?', ['Skulptur', 'Malerei', 'Galerie'], 'Skulptur', 'النحت.'],
  ['« Meisterwerk » bedeutet:', ['تحفة فنية', 'معرض', 'متحف'], 'تحفة فنية', 'تحفة فنية.'],
  ['Welche Funktion hat eine «Galerie» im Kunstbetrieb?', ['صالة عرض', 'متحف', 'رسم'], 'صالة عرض', 'صالة العرض.']
]),

L(79, 'Musik', [
  ['Lied', 'أغنية'], ['Sänger', 'مغنٍ'], ['Band', 'فرقة'], ['Konzert', 'حفل'],
  ['Liedtext', 'كلمات الأغنية'], ['Instrument', 'آلة موسيقية'], ['Album', 'ألبوم'], ['Melodie', 'لحن']
], [
  ['هذه أغنيتي المفضلة.', 'Das ist mein Lieblingslied.'],
  ['المغني مشهور.', 'Der Sänger ist berühmt.'],
  ['لدينا حفل الليلة.', 'Wir haben heute Abend ein Konzert.'],
  ['أعزف على الجيتار.', 'Ich spiele Gitarre.']
], [
  ['Ich liebe dieses ___', ['Lied', 'Band', 'Album'], 'Lied', 'الأغنية.'],
  ['Eine Gruppe von Musikern:', ['Band', 'Album', 'Sänger'], 'Band', 'الفرقة.'],
  ['« Liedtext » bedeutet:', ['كلمات الأغنية', 'لحن', 'آلة'], 'كلمات الأغنية', 'كلمات الأغنية.'],
  ['« Instrument » bedeutet:', ['آلة موسيقية', 'أغنية', 'ألبوم'], 'آلة موسيقية', 'الآلة.']
]),

L(80, 'Kulturelles Erbe und gesellschaftlicher Wandel', [
  ['immaterielles Kulturerbe', 'تراث ثقافي غير مادي'], ['Brauchtum', 'عادات وتقاليد شعبية'], ['überliefern', 'ينقل عبر الأجيال'],
  ['bewahren', 'يصون / يحافظ على'], ['Denkmalpflege', 'صيانة المعالم التراثية'], ['kulturelle Vielfalt', 'تنوع ثقافي'],
  ['Zugehörigkeit', 'انتماء'], ['Generationenkonflikt', 'صراع الأجيال'], ['Identität', 'هوية'], ['gesellschaftlicher Wandel', 'تحول اجتماعي']
], [
  ['لا يقتصر التراث الثقافي غير المادي على الأشياء، بل يشمل المعارف والممارسات.', 'Das immaterielle Kulturerbe umfasst nicht nur Gegenstände, sondern auch Wissen und Praktiken.'],
  ['تُنقل بعض العادات الشعبية من جيل إلى آخر.', 'Bestimmte Bräuche werden von einer Generation an die nächste überliefert.'],
  ['تسعى صيانة المعالم التراثية إلى الحفاظ على المباني التاريخية.', 'Die Denkmalpflege bemüht sich darum, historische Bauwerke zu bewahren.'],
  ['قد يؤثر التحول الاجتماعي في شعور الأفراد بالانتماء.', 'Der gesellschaftliche Wandel kann das Zugehörigkeitsgefühl der Menschen beeinflussen.']
], [
  ['Was gehört zum immateriellen Kulturerbe?', ['Wissen, Bräuche und überlieferte Praktiken', 'Nur moderne Gebäude', 'Ausschließlich technische Geräte'], 'Wissen, Bräuche und überlieferte Praktiken', 'Zum immateriellen Kulturerbe zählen unter anderem mündliche Überlieferungen, Bräuche und gemeinschaftliche Praktiken.'],
  ['« überliefern » bedeutet:', ['ينقل عبر الأجيال', 'يهدم بالكامل', 'يستورد تجارياً'], 'ينقل عبر الأجيال', 'Überliefern heißt, Wissen oder Traditionen an spätere Generationen weiterzugeben.'],
  ['Wie kann Denkmalpflege zum Erhalt der Identität beitragen?', ['Sie schützt historisch bedeutsame Orte und Zeugnisse.', 'Sie beseitigt alle historischen Spuren.', 'Sie verhindert jede kulturelle Veränderung.'], 'Sie schützt historisch bedeutsame Orte und Zeugnisse.', 'Denkmalpflege bewahrt materielle Zeugnisse der Geschichte und unterstützt damit kulturelle Erinnerung.'],
  ['« Generationenkonflikt » bedeutet:', ['صراع الأجيال', 'تنوع لغوي', 'تبادل تجاري'], 'صراع الأجيال', 'Ein Generationenkonflikt entsteht, wenn unterschiedliche Generationen gegensätzliche Werte oder Erwartungen haben.']
]),
L(81, 'Forschungsprojekte und wissenschaftliche Zusammenarbeit', [
  ['der Forschungsantrag', 'طلب تمويل بحثي'], ['die Datenerhebung', 'جمع البيانات'], ['die Stichprobe', 'عينة الدراسة'], ['die Auswertung', 'تحليل النتائج'], ['die Hypothese', 'فرضية'], ['die Fachzeitschrift', 'مجلة متخصصة'], ['die Begutachtung', 'مراجعة علمية'], ['die Kooperation', 'تعاون']
], [
  ['قدّم الفريق طلباً للحصول على تمويل للمشروع.', 'Das Team reichte einen Forschungsantrag für das Projekt ein.'],
  ['جُمعت البيانات وفق منهجية موحدة.', 'Die Daten wurden nach einer einheitlichen Methodik erhoben.'],
  ['كانت عينة الدراسة أصغر مما خُطط له.', 'Die Stichprobe fiel kleiner aus als ursprünglich geplant.'],
  ['نُشرت النتائج بعد مراجعتها في مجلة متخصصة.', 'Die Ergebnisse wurden nach der Begutachtung in einer Fachzeitschrift veröffentlicht.']
], [
  ['Was wird in einem Forschungsantrag normalerweise begründet?', ['Fragestellung, Methode und benötigte Mittel', 'Die private Meinung aller Leser', 'Die endgültigen Ergebnisse vor Beginn der Studie'], 'Fragestellung, Methode und benötigte Mittel', 'Ein Forschungsantrag erläutert, was untersucht werden soll, wie die Untersuchung erfolgt und welche Ressourcen nötig sind.'],
  ['Was bezeichnet «Stichprobe»?', ['Eine ausgewählte Teilgruppe für eine Untersuchung', 'Die abschließende Veröffentlichung', 'Die finanzielle Förderung'], 'Eine ausgewählte Teilgruppe für eine Untersuchung', 'Eine Stichprobe ist eine ausgewählte Gruppe, anhand derer Daten erhoben werden.'],
  ['«Die Daten wurden erhoben» bedeutet:', ['تم جمع البيانات', 'تم حذف النتائج', 'تم رفض الفرضية'], 'تم جمع البيانات', 'Daten erheben bedeutet, Informationen systematisch zu sammeln.'],
  ['Welche Reihenfolge ist in einem Forschungsprojekt plausibel?', ['Hypothese formulieren, Daten erheben, Ergebnisse auswerten', 'Ergebnisse veröffentlichen, dann die Fragestellung suchen', 'Stichprobe auswerten, bevor Daten vorliegen'], 'Hypothese formulieren, Daten erheben, Ergebnisse auswerten', 'Die Hypothese leitet die Untersuchung; anschließend werden Daten gesammelt und ausgewertet.']
]),L(82, 'Weiterbildung', [
  ['Weiterbildung', 'تدريب'], ['Praktikum', 'تدريب'], ['Workshop', 'ورشة'], ['Seminar', 'ندوة'],
  ['Diplom', 'شهادة'], ['Zertifizierung', 'اعتماد'], ['Kompetenz', 'كفاءة'], ['Lernen', 'تعلّم']
], [
  ['أتابع تدريباً.', 'Ich mache eine Weiterbildung.'],
  ['أحتاج إلى ورشة.', 'Ich brauche einen Workshop.'],
  ['حصلت على شهادة.', 'Ich habe ein Diplom bekommen.'],
  ['التعلم المستمر مهم.', 'Kontinuierliches Lernen ist wichtig.']
], [
  ['Ich mache eine ___', ['Weiterbildung', 'Zertifizierung', 'Kompetenz'], 'Weiterbildung', 'تدريب.'],
  ['Ich brauche einen ___', ['Workshop', 'Diplom', 'Lernen'], 'Workshop', 'ورشة.'],
  ['« Zertifizierung » bedeutet:', ['اعتماد', 'ورشة', 'تدريب'], 'اعتماد', 'الاعتماد.'],
  ['« Kompetenz » bedeutet:', ['كفاءة', 'شهادة', 'تدريب'], 'كفاءة', 'الكفاءة.']
]),

L(83, 'Geschäftsreisen und Reiseorganisation', [
  ['Geschäftsreise', 'رحلة عمل'], ['Dienstreisegenehmigung', 'موافقة على مهمة عمل'], ['Reisekostenabrechnung', 'تسوية نفقات السفر'],
  ['Anschlussverbindung', 'رحلة ربط'], ['Umbuchung', 'تغيير الحجز'], ['Erstattung', 'استرداد المبلغ'],
  ['Verspätungsbescheinigung', 'إفادة تأخير'], ['Übernachtungspauschale', 'بدل المبيت'], ['Reisebudget', 'ميزانية السفر'], ['Reiseunterlagen', 'وثائق السفر']
], [
  ['يجب اعتماد رحلة العمل قبل حجز التذاكر.', 'Die Geschäftsreise muss genehmigt werden, bevor die Tickets gebucht werden.'],
  ['احتفظت بإيصالات الفندق لتسوية نفقات السفر.', 'Ich habe die Hotelbelege für die Reisekostenabrechnung aufbewahrt.'],
  ['بسبب التأخير، فاتتني رحلة الربط.', 'Wegen der Verspätung habe ich meine Anschlussverbindung verpasst.'],
  ['طلبنا استرداد المبلغ بعد إلغاء الحجز.', 'Nach der Stornierung haben wir eine Erstattung beantragt.']
], [
  ['Was wird nach einer Dienstreise verwendet, um Ausgaben abzurechnen?', ['Die Reisekostenabrechnung', 'Das Reisebudget', 'Die Anschlussverbindung'], 'Die Reisekostenabrechnung', 'Mit der Reisekostenabrechnung werden beruflich bedingte Reisekosten dokumentiert und abgerechnet.'],
  ['Eine weitere Verbindung nach dem ersten Verkehrsmittel heißt ___.', ['Anschlussverbindung', 'Umbuchung', 'Erstattung'], 'Anschlussverbindung', 'Eine Anschlussverbindung ermöglicht die Weiterreise nach einem Umstieg.'],
  ['« Umbuchung » bedeutet:', ['تغيير الحجز', 'إفادة تأخير', 'بدل المبيت'], 'تغيير الحجز', 'Bei einer Umbuchung wird eine bestehende Buchung geändert.'],
  ['Welche Unterlage bestätigt offiziell eine Verspätung?', ['Eine Verspätungsbescheinigung', 'Eine Speisekarte', 'Ein Reisebudget'], 'Eine Verspätungsbescheinigung', 'Die Verspätungsbescheinigung dient als Nachweis einer Verspätung.']
]),
L(84, 'Mobilität und Verkehrsplanung', [
  ['Stau', 'زحام مروري'], ['Hauptverkehrszeit', 'ساعة الذروة'], ['öffentlicher Verkehr', 'نقل عام'],
  ['Fahrpreis', 'أجرة'], ['Fußgänger', 'مشاة'], ['Radfahrer', 'راكب دراجة'], ['Fahrspur', 'مسار'],
  ['Autobahn', 'طريق سريع'], ['Ampel', 'إشارة مرور'], ['Fußgängerüberweg', 'معبر مشاة']
], [
  ['تزداد حركة المرور قرب المطار في المساء.', 'Der Verkehr nimmt abends in der Nähe des Flughafens zu.'],
  ['أستقل القطار للوصول إلى عملي كل صباح.', 'Jeden Morgen fahre ich mit der Bahn zur Arbeit.'],
  ['تستغرق الرحلة وقتاً أطول خلال ساعات الذروة.', 'Während der Stoßzeiten dauert die Fahrt länger.'],
  ['يجب على السائقين التوقف عند الإشارة الحمراء.', 'Autofahrer müssen bei Rot an der Ampel halten.']
], [
  ['Welche Verkehrssituation passt in den Satz «Der ___ ist schrecklich»?', ['Stau', 'Fahrpreis', 'Fahrspur'], 'Stau', 'الزحام المروري.'],
  ['Welches Verkehrsmittelangebot ergänzt «Ich nutze öffentlichen ___»?', ['Verkehr', 'Fußgänger', 'Fahrpreis'], 'Verkehr', 'النقل العام.'],
  ['Wie nennt man den Betrag, den man für eine Fahrt bezahlt?', ['أجرة', 'مسار', 'زحام'], 'أجرة', 'الأجرة.'],
  ['Wie bezeichnet man eine Person, die zu Fuß unterwegs ist?', ['مشاة', 'سائق', 'راكب دراجة'], 'مشاة', 'المشاة.']
]),

L(85, 'Stadt und Land', [
  ['städtisch', 'حضري'], ['ländlich', 'ريفي'], ['Land', 'ريف'], ['Vorort', 'ضاحية'],
  ['Stadtzentrum', 'وسط المدينة'], ['Pendeln', 'تنقل'], ['Verschmutzung', 'تلوث'], ['friedlich', 'هادئ'],
  ['überfüllt', 'مزدحم'], ['Einrichtungen', 'مرافق']
], [
  ['الحياة في المدينة مزدحمة.', 'Das Stadtleben ist überfüllt.'],
  ['الريف هادئ.', 'Das Land ist friedlich.'],
  ['أتنقل يومياً.', 'Ich pendle täglich.'],
  ['المدينة بها مرافق أكثر.', 'Die Stadt hat mehr Einrichtungen.']
], [
  ['Das ___ Leben ist überfüllt.', ['städtische', 'ländliche', 'Land'], 'städtische', 'الحضرية.'],
  ['Das ___ ist friedlich.', ['Land', 'Stadtzentrum', 'Vorort'], 'Land', 'الريف.'],
  ['« ländlich » bedeutet:', ['ريفي', 'حضري', 'ضاحية'], 'ريفي', 'ريفي.'],
  ['« Pendeln » bedeutet:', ['تنقل', 'سكن', 'عمل'], 'تنقل', 'التنقل.']
]),

L(86, 'Wohnen und Immobilien', [
  ['Miete', 'إيجار'], ['Hypothek', 'رهن عقاري'], ['Vermieter', 'مالك'], ['Mieter', 'مستأجر'],
  ['Mietvertrag', 'عقد إيجار'], ['Nebenkosten', 'خدمات'], ['möbliert', 'مفروش'], ['Kaution', 'وديعة'],
  ['Nachbarschaft', 'حي'], ['umziehen', 'ينتقل للسكن']
], [
  ['ينص العقد على تحويل الإيجار في أول كل شهر.', 'Der Vertrag sieht vor, die Miete jeweils am Monatsersten zu überweisen.'],
  ['تواصلت مع مالك العقار بشأن إصلاح التدفئة.', 'Ich habe den Vermieter wegen der Reparatur der Heizung kontaktiert.'],
  ['تحتوي الشقة على مطبخ مجهز وغرفة معيشة واسعة.', 'Die Wohnung verfügt über eine Einbauküche und ein geräumiges Wohnzimmer.'],
  ['يجب إيداع ضمان الإيجار قبل استلام المفاتيح.', 'Die Mietkaution muss vor der Schlüsselübergabe hinterlegt werden.']
], [
  ['Welche Wohnkosten begleiche ich mit «Ich zahle die ___»?', ['Miete', 'Kaution', 'Mietvertrag'], 'Miete', 'الإيجار.'],
  ['Welche Person im Mietverhältnis passt in «Der ___ ist freundlich»?', ['Vermieter', 'Mieter', 'Kaution'], 'Vermieter', 'المالك.'],
  ['Welche Form der Immobilienfinanzierung bezeichnet «Hypothek»?', ['رهن عقاري', 'إيجار', 'وديعة'], 'رهن عقاري', 'الرهن العقاري.'],
  ['Wie beschreibt man eine Wohnung, die bereits mit Möbeln ausgestattet ist?', ['مفروش', 'فارغ', 'جديد'], 'مفروش', 'مفروش.']
]),

L(87, 'Verbraucherverhalten und Kaufentscheidungen', [
  ['Konsument', 'مستهلك'], ['Marke', 'ماركة'], ['Rabatt', 'خصم'], ['Schnäppchen', 'صفقة'],
  ['Erstattung', 'استرداد'], ['Garantie', 'ضمان'], ['Kauf', 'شراء'], ['Quittung', 'إيصال'],
  ['Kundenkarte', 'بطاقة ولاء'], ['Einkaufsbummel', 'جولة تسوق']
], [
  ['يقارن المستهلك الأسعار قبل اتخاذ قرار الشراء.', 'Der Verbraucher vergleicht die Preise, bevor er eine Kaufentscheidung trifft.'],
  ['تشتهر هذه العلامة التجارية بجودة منتجاتها.', 'Diese Marke ist für die Qualität ihrer Produkte bekannt.'],
  ['حصلت على خصم كبير خلال التخفيضات الموسمية.', 'Während des Schlussverkaufs habe ich einen erheblichen Rabatt erhalten.'],
  ['قدمت طلباً لاسترجاع المبلغ بعد وصول المنتج تالفاً.', 'Ich habe eine Rückerstattung beantragt, nachdem das Produkt beschädigt angekommen war.']
], [
  ['Welches Wort vervollständigt die Aussage über eine bekannte Handelsmarke?', ['Marke', 'Schnäppchen', 'Kauf'], 'Marke', 'الماركة.'],
  ['Welcher Ausdruck bezeichnet einen besonders günstigen Einkauf?', ['Schnäppchen', 'Marke', 'Quittung'], 'Schnäppchen', 'الصفقة.'],
  ['Wie nennt man eine Person, die Waren oder Dienstleistungen erwirbt?', ['مستهلك', 'بائع', 'ماركة'], 'مستهلك', 'المستهلك.'],
  ['Wie bezeichnet man den Vorgang, bei dem man eine Ware gegen Geld erwirbt?', ['شراء', 'بيع', 'استرداد'], 'شراء', 'الشراء.']
]),

L(88, 'Küchentechniken und Lebensmittelqualität', [
  ['Garmethode', 'طريقة طهي'], ['blanchieren', 'يسلق سريعاً'], ['abschmecken', 'يضبط النكهة بالتذوق'],
  ['Konsistenz', 'قوام'], ['Haltbarkeit', 'مدة الصلاحية'], ['Frische', 'نضارة / طزاجة'],
  ['saisonal', 'موسمي'], ['Lebensmittelverschwendung', 'هدر الطعام'], ['Nährstoff', 'عنصر غذائي'], ['Unverträglichkeit', 'عدم تحمّل غذائي']
], [
  ['يُسلق الخضار سريعاً للحفاظ على لونه وقوامه.', 'Das Gemüse wird kurz blanchiert, damit Farbe und Konsistenz erhalten bleiben.'],
  ['ينبغي ضبط نكهة الصلصة بالتذوق قبل تقديمها.', 'Die Soße sollte vor dem Servieren sorgfältig abgeschmeckt werden.'],
  ['تساعد المكونات الموسمية الطازجة على تقليل هدر الطعام.', 'Frische saisonale Zutaten helfen, Lebensmittelverschwendung zu vermeiden.'],
  ['قد تؤثر بعض حالات عدم التحمل الغذائي في اختيار المكونات.', 'Bestimmte Unverträglichkeiten können die Auswahl der Zutaten beeinflussen.']
], [
  ['Welche Garmethode bedeutet, Gemüse kurz in kochendes Wasser zu geben und danach abzukühlen?', ['Blanchieren', 'Frittieren', 'Grillen'], 'Blanchieren', 'Beim Blanchieren wird ein Lebensmittel nur kurz erhitzt und anschließend meist rasch abgekühlt.'],
  ['Was macht man, wenn man eine Soße abschmeckt?', ['Man prüft und korrigiert den Geschmack.', 'Man misst nur das Gewicht.', 'Man friert die Soße ein.'], 'Man prüft und korrigiert den Geschmack.', 'Abschmecken bedeutet, durch Probieren Salz, Gewürze oder Säure anzupassen.'],
  ['« Haltbarkeit » bedeutet:', ['مدة الصلاحية', 'طريقة التقطيع', 'درجة الحرارة'], 'مدة الصلاحية', 'Die Haltbarkeit gibt an, wie lange ein Lebensmittel bei geeigneter Lagerung verwendbar bleibt.'],
  ['Welche Maßnahme kann Lebensmittelverschwendung verringern?', ['Mengen planen und Reste sinnvoll verwerten.', 'Essbare Lebensmittel vorsorglich wegwerfen.', 'Mehr einkaufen, als benötigt wird.'], 'Mengen planen und Reste sinnvoll verwerten.', 'Eine gute Planung und Resteverwertung helfen, unnötigen Abfall zu vermeiden.']
]),
L(89, 'Ehrenamt und gemeinschaftliche Aktivitäten', [
  ['ehrenamtlich', 'تطوعي'], ['sich engagieren', 'ينخرط / يشارك بفاعلية'], ['Verein', 'جمعية / نادٍ'],
  ['Mitgliedschaft', 'عضوية'], ['Veranstaltung', 'فعالية'], ['organisieren', 'ينظم'],
  ['unterstützen', 'يدعم'], ['Gemeinschaft', 'مجتمع / جماعة'], ['Ausgleich', 'توازن / متنفس'], ['teilnehmen', 'يشارك']
], [
  ['تشارك في الجمعية المحلية بصفة تطوعية.', 'Sie engagiert sich ehrenamtlich in einem örtlichen Verein.'],
  ['نظّم الأعضاء فعالية لجمع التبرعات.', 'Die Mitglieder haben eine Veranstaltung zur Spendensammlung organisiert.'],
  ['تساعد المشاركة المنتظمة على تعزيز روح المجتمع.', 'Die regelmäßige Teilnahme stärkt das Gemeinschaftsgefühl.'],
  ['أجد في العمل التطوعي متنفساً إلى جانب عملي.', 'Das Ehrenamt ist für mich ein Ausgleich zum Beruf.']
], [
  ['Wer ohne Bezahlung zum Wohl anderer arbeitet, handelt ___.', ['ehrenamtlich', 'geschäftlich', 'zufällig'], 'ehrenamtlich', 'Ehrenamtliche Tätigkeiten werden freiwillig und in der Regel unbezahlt ausgeübt.'],
  ['Eine organisierte Gruppe mit gemeinsamen Zielen kann ein ___ sein.', ['Verein', 'Einzelzimmer', 'Vertrag'], 'Verein', 'Ein Verein ist ein Zusammenschluss von Menschen mit gemeinsamen Interessen oder Zielen.'],
  ['« sich engagieren » bedeutet:', ['ينخرط / يشارك بفاعلية', 'ينسحب نهائياً', 'يتجاهل الآخرين'], 'ينخرط / يشارك بفاعلية', 'Sich engagieren bedeutet, sich aktiv für eine Sache oder Gruppe einzusetzen.'],
  ['Welche Formulierung beschreibt einen Ausgleich zum Beruf?', ['Eine sinnvolle Tätigkeit neben der Arbeit', 'Eine zusätzliche Überstunde', 'Eine verspätete Rechnung'], 'Eine sinnvolle Tätigkeit neben der Arbeit', 'Ein Ausgleich bietet Abwechslung und hilft, verschiedene Lebensbereiche in Balance zu halten.']
]),
L(90, 'Wettbewerbsphasen und Turnierorganisation', [
  ['Qualifikation', 'تصفيات / تأهل'], ['Vorrunde', 'الدور التمهيدي'], ['Halbfinale', 'نصف النهائي'], ['Endrunde', 'الأدوار النهائية'],
  ['Austragungsort', 'مكان إقامة المنافسة'], ['Gastgeber', 'الجهة المستضيفة'], ['ausscheiden', 'يخرج من المنافسة'], ['sich qualifizieren', 'يتأهل'],
  ['antreten', 'يشارك / ينافس'], ['die Begegnung', 'مواجهة رياضية']
], [
  ['تأهل المنتخب إلى نصف النهائي بعد فوزه في الدور التمهيدي.', 'Die Nationalmannschaft qualifizierte sich nach ihrem Sieg in der Vorrunde für das Halbfinale.'],
  ['ستستضيف المدينة الأدوار النهائية هذا الصيف.', 'Die Stadt wird in diesem Sommer die Endrunde ausrichten.'],
  ['خرج الفريق من البطولة رغم أدائه القوي.', 'Das Team schied trotz seiner starken Leistung aus dem Turnier aus.'],
  ['تقام المواجهة في مكان محايد.', 'Die Begegnung findet an einem neutralen Austragungsort statt.']
], [
  ['In welcher Phase wird entschieden, welche Teams an der Endrunde teilnehmen dürfen?', ['Qualifikation', 'Halbzeitpause', 'Siegerehrung'], 'Qualifikation', 'تحدد التصفيات الفرق التي يسمح لها بالوصول إلى المرحلة التالية.'],
  ['Welche Runde folgt normalerweise auf das Halbfinale?', ['Finale', 'Vorrunde', 'Qualifikation'], 'Finale', 'تأتي المباراة النهائية بعد نصف النهائي.'],
  ['Was bedeutet «ausscheiden» im Turnier?', ['Nicht weiterkommen', 'Den Wettbewerb organisieren', 'Einen Wettbewerb beginnen'], 'Nicht weiterkommen', 'Ausscheiden يعني الخروج من المنافسة وعدم الانتقال إلى الدور التالي.'],
  ['Was ist ein «Austragungsort»?', ['Der Ort, an dem ein Wettbewerb stattfindet', 'Die Person, die das Team trainiert', 'Der Preis für den Sieger'], 'Der Ort, an dem ein Wettbewerb stattfindet', 'Austragungsort هو المكان الذي تُقام فيه المنافسة.']
]),

L(91, 'Kommunikation und professionelle Rückmeldung', [
  ['Kommunikationsziel', 'هدف التواصل'], ['Kernaussage', 'الفكرة الأساسية'], ['Missverständnis', 'سوء فهم'], ['Rückfrage', 'سؤال استيضاحي'],
  ['Rückmeldung', 'ملاحظات / رد'], ['Ansprechpartner', 'جهة الاتصال / الشخص المعني'], ['nachvollziehbar', 'واضح ويمكن تتبعه'], ['präzisieren', 'يدقّق / يوضّح'],
  ['weiterleiten', 'يحوّل / يمرّر'], ['verbindlich', 'ملزم / مؤكد']
], [
  ['أوضحتُ الهدف من الرسالة في الجملة الأولى.', 'Ich habe das Kommunikationsziel gleich im ersten Satz erläutert.'],
  ['طلبتُ توضيحاً لأن التعليمات تحتمل أكثر من تفسير.', 'Ich bat um eine Präzisierung, weil die Anweisung mehrere Deutungen zuließ.'],
  ['أرسل المسؤول الملاحظات إلى الشخص المعني.', 'Der Verantwortliche leitete die Rückmeldung an den zuständigen Ansprechpartner weiter.'],
  ['ينبغي أن تكون الخطوات المتفق عليها واضحة وملزمة.', 'Die vereinbarten Schritte sollten nachvollziehbar und verbindlich sein.']
], [
  ['Warum stellt eine Person eine Rückfrage?', ['Um eine unklare Information genauer zu verstehen', 'Um das Gespräch ohne Grund zu beenden', 'Um eine bereits klare Aussage zu wiederholen'], 'Um eine unklare Information genauer zu verstehen', 'تُطرح الأسئلة الاستيضاحية لإزالة الغموض والتأكد من فهم المقصود.'],
  ['Was sollte eine Kernaussage leisten?', ['Die wichtigste Information knapp vermitteln', 'Alle Nebendetails ungeordnet sammeln', 'Das Thema wechseln'], 'Die wichtigste Information knapp vermitteln', 'الفكرة الأساسية تنقل أهم معلومة بصورة مركزة.'],
  ['Was bedeutet «weiterleiten» in der Kommunikation?', ['Eine Nachricht an eine zuständige Person senden', 'Eine Nachricht absichtlich löschen', 'Eine Aussage ins Gegenteil verkehren'], 'Eine Nachricht an eine zuständige Person senden', 'Weiterleiten يعني تمرير الرسالة إلى جهة أو شخص آخر.'],
  ['Welche Formulierung beschreibt eine verbindliche Vereinbarung?', ['Alle Beteiligten halten sich an die festgelegten Schritte.', 'Jede Person kann die Abmachung jederzeit ignorieren.', 'Niemand weiß, wer die Aufgabe übernimmt.'], 'Alle Beteiligten halten sich an die festgelegten Schritte.', 'Verbindlich تعني أن الاتفاق مؤكد ويُنتظر الالتزام به.']
]),
L(92, 'Sprachen und Übersetzung', [
  ['Sprache', 'لغة'], ['Übersetzung', 'ترجمة'], ['Übersetzer', 'مترجم'], ['Dolmetscher', 'مترجم شفهي'],
  ['Dialekt', 'لهجة'], ['Akzent', 'لكنة'], ['zweisprachig', 'ثنائي اللغة'], ['fließend', 'طليق']
], [
  ['أنا طليق في الإنجليزية.', 'Ich spreche fließend Englisch.'],
  ['الترجمة صعبة.', 'Die Übersetzung ist schwierig.'],
  ['أحتاج مترجماً.', 'Ich brauche einen Dolmetscher.'],
  ['هو ثنائي اللغة.', 'Er ist zweisprachig.']
], [
  ['Ich spreche ___ Englisch.', ['fließend', 'zweisprachig', 'Übersetzer'], 'fließend', 'بطلاقة.'],
  ['Er ist ___', ['zweisprachig', 'fließend', 'Übersetzer'], 'zweisprachig', 'ثنائي اللغة.'],
  ['« Akzent » bedeutet:', ['لكنة', 'لهجة', 'لغة'], 'لكنة', 'اللكنة.'],
  ['« Muttersprache » bedeutet:', ['لغة أم', 'لغة أجنبية', 'لهجة'], 'لغة أم', 'اللغة الأم.']
]),

L(93, 'Menschliche Beziehungen', [
  ['Beziehung', 'علاقة'], ['Freundschaft', 'صداقة'], ['Vertrauen', 'ثقة'], ['Respekt', 'احترام'],
  ['Liebe', 'حب'], ['Partner', 'شريك'], ['Paar', 'زوجان'], ['Konflikt', 'صراع']
], [
  ['علاقتنا قوية.', 'Unsere Beziehung ist stark.'],
  ['الصداقة كنز.', 'Freundschaft ist ein Schatz.'],
  ['الثقة أساس أي علاقة.', 'Vertrauen ist die Basis jeder Beziehung.'],
  ['هم زوجان سعيدان.', 'Sie sind ein glückliches Paar.']
], [
  ['Unsere ___ ist stark.', ['Beziehung', 'Freundschaft', 'Vertrauen'], 'Beziehung', 'العلاقة.'],
  ['___ ist die Basis jeder Beziehung.', ['Vertrauen', 'Freundschaft', 'Liebe'], 'Vertrauen', 'الثقة.'],
  ['« Konflikt » bedeutet:', ['صراع', 'حب', 'صداقة'], 'صراع', 'الصراع.'],
  ['« Paar » bedeutet:', ['زوجان', 'فرد', 'عائلة'], 'زوجان', 'الزوجان.']
]),

L(94, 'Familie und Generationen', [
  ['Familie', 'عائلة'], ['Verwandter', 'قريب'], ['Generation', 'جيل'], ['Großeltern', 'الأجداد'],
  ['Enkel', 'الأحفاد'], ['Schwiegereltern', 'أهل الزوج'], ['Geschwister', 'الأشقاء'], ['Zwilling', 'توأم']
], [
  ['عائلتي كبيرة.', 'Meine Familie ist groß.'],
  ['أشقائي ثلاثة.', 'Ich habe drei Geschwister.'],
  ['جدي هو الجيل الأكبر.', 'Mein Großvater ist die ältere Generation.'],
  ['هم توأم.', 'Sie sind Zwillinge.']
], [
  ['Meine ___ ist groß.', ['Familie', 'Generation', 'Zwilling'], 'Familie', 'العائلة.'],
  ['Ich habe drei ___', ['Geschwister', 'Großeltern', 'Zwillinge'], 'Geschwister', 'الأشقاء.'],
  ['« Generation » bedeutet:', ['جيل', 'عائلة', 'أجداد'], 'جيل', 'الجيل.'],
  ['« Zwilling » bedeutet:', ['توأم', 'ابن عم', 'جار'], 'توأم', 'التوأم.']
]),

L(95, 'Gefühle', [
  ['bewegt', 'متأثر'], ['stolz', 'فخور'], ['eifersüchtig', 'غيور'], ['enttäuscht', 'محبط'],
  ['dankbar', 'ممتن'], ['verwirrt', 'مرتبك'], ['besorgt', 'قلق'], ['erleichtert', 'مرتاح']
], [
  ['أنا متحمس للرحلة.', 'Ich bin bewegt wegen der Reise.'],
  ['أنا فخور بك.', 'Ich bin stolz auf dich.'],
  ['أنا ممتن لمساعدتك.', 'Ich bin dankbar für deine Hilfe.'],
  ['أشعر بالقلق.', 'Ich fühle mich besorgt.']
], [
  ['Ich bin ___ auf dich.', ['stolz', 'eifersüchtig', 'erleichtert'], 'stolz', 'فخور.'],
  ['Ich bin ___ für deine Hilfe.', ['dankbar', 'eifersüchtig', 'besorgt'], 'dankbar', 'ممتن.'],
  ['« eifersüchtig » bedeutet:', ['غيور', 'فخور', 'قلق'], 'غيور', 'غيور.'],
  ['« erleichtert » bedeutet:', ['مرتاح', 'قلق', 'محبط'], 'مرتاح', 'مرتاح.']
]),

L(96, 'Persönlichkeit und Charakter', [
  ['gesellig', 'اجتماعي'], ['introvertiert', 'انطوائي'], ['ehrgeizig', 'طموح'], ['zuverlässig', 'موثوق'],
  ['ehrlich', 'صادق'], ['großzügig', 'كريم'], ['geduldig', 'صبور'], ['stur', 'عنيد'],
  ['optimistisch', 'متفائل'], ['pessimistisch', 'متشائم']
], [
  ['هو شخص اجتماعي.', 'Er ist gesellig.'],
  ['هي طموحة.', 'Sie ist ehrgeizig.'],
  ['صديقي موثوق.', 'Mein Freund ist zuverlässig.'],
  ['هو متفائل.', 'Er ist optimistisch.']
], [
  ['Welche Eigenschaft beschreibt den Charakter einer Person in «Er ist ___»?', ['gesellig', 'introvertiert', 'stur'], 'gesellig', 'اجتماعي.'],
  ['Sie ist ___.', ['ehrgeizig', 'pessimistisch', 'introvertiert'], 'ehrgeizig', 'طموحة.'],
  ['« stur » bedeutet:', ['عنيد', 'صبور', 'كريم'], 'عنيد', 'عنيد.'],
  ['« pessimistisch » bedeutet:', ['متشائم', 'متفائل', 'طموح'], 'متشائم', 'متشائم.']
]),

L(97, 'Argumentation und Meinungsäußerung', [
  ['Argument', 'حجة'], ['Beispiel', 'مثال'], ['Beweis', 'دليل'], ['Schlussfolgerung', 'خلاصة'],
  ['Meinung', 'رأي'], ['Debatte', 'نقاش'], ['widerlegen', 'يدحض'], ['überzeugen', 'يقنع']
], [
  ['حجتي قوية.', 'Mein Argument ist stark.'],
  ['أعطني مثالاً.', 'Gib mir ein Beispiel.'],
  ['الخلاصة واضحة.', 'Die Schlussfolgerung ist klar.'],
  ['أريد أن أقنعك.', 'Ich möchte dich überzeugen.']
], [
  ['Mein ___ ist stark.', ['Argument', 'Beispiel', 'Debatte'], 'Argument', 'حجة.'],
  ['Gib mir ein ___', ['Beispiel', 'Argument', 'Beweis'], 'Beispiel', 'مثال.'],
  ['« widerlegen » bedeutet:', ['يدحض', 'يقنع', 'يناقش'], 'يدحض', 'يدحض.'],
  ['« überzeugen » bedeutet:', ['يقنع', 'يدحض', 'يناقش'], 'يقنع', 'يقنع.']
]),

L(98, 'Zeitmanagement', [
  ['Frist', 'موعد نهائي'], ['Priorität', 'أولوية'], ['Multitasking', 'تعدد المهام'], ['aufchieben', 'يؤجل'],
  ['Zeitplan', 'جدول'], ['Agenda', 'أجندة'], ['effizient', 'فعال'], ['zeitaufwendig', 'مستهلك للوقت'],
  ['organisieren', 'ينظم'], ['sich konzentrieren', 'يركز']
], [
  ['يجب ترتيب أولوياتك.', 'Du solltest Prioritäten setzen.'],
  ['لا تؤجل.', 'Schieb es nicht auf.'],
  ['جدولي مزدحم.', 'Mein Zeitplan ist voll.'],
  ['أحتاج للتركيز.', 'Ich muss mich konzentrieren.']
], [
  ['Du solltest ___ setzen.', ['Prioritäten', 'aufchieben', 'Multitasking'], 'Prioritäten', 'ترتب أولوياتك.'],
  ['Mein ___ ist voll.', ['Zeitplan', 'Priorität', 'Konzentration'], 'Zeitplan', 'جدولي.'],
  ['« aufchieben » bedeutet:', ['يؤجل', 'ينظم', 'يركز'], 'يؤجل', 'التأجيل.'],
  ['« zeitaufwendig » bedeutet:', ['مستهلك للوقت', 'سريع', 'فعال'], 'مستهلك للوقت', 'مستهلك للوقت.']
]),

L(99, 'Erfolg und Misserfolg', [
  ['Erfolg haben', 'ينجح'], ['erreichen', 'يحقق'], ['erfüllen', 'ينجز'], ['Ziel', 'هدف'],
  ['Ambition', 'طموح'], ['Misserfolg', 'فشل'], ['überwinden', 'يتغلب على'], ['kämpfen', 'يكافح'],
  ['Ausdauer', 'مثابرة'], ['Potenzial', 'إمكانية']
], [
  ['نجحت في الامتحان.', 'Ich hatte Erfolg in der Prüfung.'],
  ['حققت هدفي.', 'Ich habe mein Ziel erreicht.'],
  ['تغلبنا على الصعوبات.', 'Wir haben Schwierigkeiten überwunden.'],
  ['المثابرة مهمة.', 'Ausdauer ist wichtig.']
], [
  ['___ in der Prüfung.', ['Ich hatte Erfolg', 'Ich erreichte', 'Ich überwand'], 'Ich hatte Erfolg', 'نجحت.'],
  ['Ich habe mein ___ erreicht.', ['Ziel', 'Erfolg', 'Ausdauer'], 'Ziel', 'هدفي.'],
  ['« überwinden » bedeutet:', ['يتغلب على', 'ينجح', 'يكافح'], 'يتغلب على', 'يتغلب على.'],
  ['Welche Eigenschaft ist entscheidend, um ein langfristiges Ziel trotz Rückschlägen zu verfolgen?', ['مثابرة', 'فشل', 'هدف'], 'مثابرة', 'المثابرة.']
]),

L(100, 'Abschlussprüfung B2', [
  ['Erfahrung', 'خبرة'], ['verbessern', 'يحسن'], ['erreichen', 'يحقق'], ['Gelegenheit', 'فرصة'],
  ['Herausforderung', 'تحدٍ'], ['selbstbewusst', 'واثق'], ['Erfolg', 'نجاح'], ['Reise', 'رحلة'],
  ['Ziel', 'هدف'], ['Ausdauer', 'مثابرة']
], [
  ['تعلمت من تجربتي.', 'Ich habe aus meiner Erfahrung gelernt.'],
  ['أريد تحسين لغتي.', 'Ich möchte meine Sprache verbessern.'],
  ['هذه فرصة رائعة.', 'Das ist eine großartige Gelegenheit.'],
  ['التحديات تجعلنا أقوى.', 'Herausforderungen machen uns stärker.']
], [
  ['Ich möchte mein Deutsch ___', ['verbessern', 'erreichen', 'herausfordern'], 'verbessern', 'أحسّن.'],
  ['Das ist eine große ___', ['Gelegenheit', 'Ausdauer', 'Ziel'], 'Gelegenheit', 'فرصة.'],
  ['Welche Fähigkeit hilft dabei, trotz Schwierigkeiten langfristig weiterzumachen?', ['مثابرة', 'نجاح', 'تحدٍ'], 'مثابرة', 'المثابرة.'],
  ['« Selbstvertrauen » bedeutet:', ['ثقة', 'نجاح', 'خبرة'], 'ثقة', 'الثقة.']
])

);

/* ===== فحص السلامة ===== */
(function validateDeB2() {
  const lessons = window.LESSONS_B2;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'de-b2-' + String(index + 1).padStart(3, '0');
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

  const normalizedPrompts = lessons.flatMap(lesson => lesson.c.map(item =>
    String(item[0] || '').normalize('NFKC').toLocaleLowerCase('de-DE').replace(/[\s\p{P}]+/gu, ' ').trim()
  ));
  if (new Set(normalizedPrompts).size !== normalizedPrompts.length) {
    throw new Error('Repeated German B2 assessment question stems detected.');
  }

  if (errors.length) {
    console.error('DE B2 validation errors:', errors);
  } else {
    console.log('DE B2 loaded successfully: 100 lessons.');
  }
})();

})();
