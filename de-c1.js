(function () {
'use strict';

window.LESSONS_C1 = [];

const L = (n, t, w, s, c) => ({
  id: 'de-c1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10: C1 advanced communicative competence ===== */
window.LESSONS_C1.push(

L(1, 'Epistemische Modalität und vorsichtige Schlussfolgerungen', [
  ['mutmaßlich', 'على الأرجح / حسب الافتراض'], ['offenbar', 'على ما يبدو'], ['zweifellos', 'مما لا شك فيه'], ['nicht auszuschließen', 'لا يمكن استبعاده'],
  ['naheliegend', 'مرجّح / منطقي'], ['Indiz', 'قرينة'], ['Schlussfolgerung', 'استنتاج'], ['Wahrscheinlichkeit', 'احتمال']
], [
  ['تشير المعطيات إلى أن القرار اتُّخذ قبل الإعلان الرسمي.', 'Die vorliegenden Indizien legen nahe, dass die Entscheidung bereits vor der offiziellen Bekanntgabe getroffen wurde.'],
  ['لا يمكن استبعاد أن تكون النتائج قد تأثرت بعوامل خارجية.', 'Es ist nicht auszuschließen, dass die Ergebnisse durch externe Faktoren beeinflusst wurden.'],
  ['يبدو أن التقدير الأولي لم يأخذ جميع المتغيرات في الحسبان.', 'Offenbar hat die erste Einschätzung nicht alle Variablen berücksichtigt.'],
  ['من السابق لأوانه استخلاص نتيجة نهائية من هذه البيانات.', 'Es wäre verfrüht, aus diesen Daten eine endgültige Schlussfolgerung zu ziehen.']
], [
  ['Welche Formulierung kennzeichnet eine vorsichtige, evidenzbasierte Annahme?', ['Die Indizien legen nahe, dass …', 'Es steht außer Frage, dass …', 'Damit ist endgültig bewiesen, dass …'], 'Die Indizien legen nahe, dass …', 'Die Formulierung signalisiert eine begründete, aber nicht endgültige Schlussfolgerung.'],
  ['«Es ist nicht auszuschließen, dass …» drückt aus, dass etwas …', ['weiterhin möglich ist', 'mit Sicherheit feststeht', 'grundsätzlich unmöglich ist'], 'weiterhin möglich ist', 'Die Möglichkeit wird offengehalten, ohne sie als Tatsache darzustellen.'],
  ['Welche Aussage ist am stärksten und am wenigsten vorsichtig?', ['Die Daten beweisen zweifellos den Zusammenhang.', 'Die Daten könnten auf einen Zusammenhang hindeuten.', 'Ein Zusammenhang lässt sich derzeit nicht ausschließen.'], 'Die Daten beweisen zweifellos den Zusammenhang.', '«zweifellos» markiert hohe Gewissheit.'],
  ['Warum ist «Es wäre verfrüht, …» in einer Analyse nützlich?', ['Es begrenzt die Aussagekraft der bisherigen Evidenz.', 'Es ersetzt jede Begründung.', 'Es behauptet, dass keine Daten existieren.'], 'Es begrenzt die Aussagekraft der bisherigen Evidenz.', 'Die Formulierung macht die methodische Zurückhaltung explizit.']
]),

L(2, 'Konzession und differenzierte Gegenargumentation', [
  ['einräumen', 'يقرّ / يعترف'], ['gleichwohl', 'مع ذلك'], ['ungeachtet dessen', 'بصرف النظر عن ذلك'], ['dem steht entgegen', 'يقابل ذلك / يعارضه'],
  ['berechtigter Einwand', 'اعتراض وجيه'], ['Abwägung', 'موازنة'], ['Vorbehalt', 'تحفّظ'], ['Tragweite', 'مدى الأثر']
], [
  ['على الرغم من وجاهة الاعتراض، فإنه لا ينقض الفرضية الأساسية.', 'So berechtigt der Einwand auch sein mag, widerlegt er die grundlegende These nicht.'],
  ['ينبغي الإقرار بمزايا المقترح، مع مراعاة حدوده العملية.', 'Die Vorteile des Vorschlags sind durchaus einzuräumen, seine praktischen Grenzen jedoch ebenso zu berücksichtigen.'],
  ['ومع ذلك، لا ينبغي التقليل من الآثار طويلة الأمد.', 'Gleichwohl sollten die langfristigen Auswirkungen nicht unterschätzt werden.'],
  ['بصرف النظر عن التكلفة الأولية، تظل الجدوى محل نقاش.', 'Ungeachtet der anfänglichen Kosten bleibt die Tragfähigkeit diskussionswürdig.']
], [
  ['Welche Wendung räumt einen Einwand ein, ohne die eigene Position aufzugeben?', ['So berechtigt der Einwand auch sein mag, …', 'Der Einwand ist völlig bedeutungslos.', 'Damit ist die Diskussion beendet.'], 'So berechtigt der Einwand auch sein mag, …', 'Die concessive Konstruktion erkennt den Einwand an und führt anschließend eine Einschränkung ein.'],
  ['Welche Funktion hat «gleichwohl»?', ['Es leitet einen Gegensatz trotz des zuvor Gesagten ein.', 'Es nennt ausschließlich eine Ursache.', 'Es fasst eine Aufzählung ein.'], 'Es leitet einen Gegensatz trotz des zuvor Gesagten ein.', '«Gleichwohl» markiert einen fortbestehenden Gegenpunkt.'],
  ['Welche Formulierung ist für eine ausgewogene Analyse am geeignetsten?', ['Die Vorteile sind anzuerkennen; zugleich müssen die Grenzen geprüft werden.', 'Der Vorschlag ist in jeder Hinsicht perfekt.', 'Alle Gegenargumente sind irrelevant.'], 'Die Vorteile sind anzuerkennen; zugleich müssen die Grenzen geprüft werden.', 'Die Aussage verbindet Anerkennung und kritische Prüfung.'],
  ['«Die Tragweite einer Entscheidung» bezeichnet …', ['das Ausmaß ihrer möglichen Folgen', 'den Zeitpunkt ihrer Bekanntgabe', 'die Länge des Entscheidungstextes'], 'das Ausmaß ihrer möglichen Folgen', 'Tragweite meint die Reichweite beziehungsweise Bedeutung der Konsequenzen.']
]),

L(3, 'Informationsstruktur: Fokus, Kontrast und Vorfeld', [
  ['hervorheben', 'يبرز / يؤكد'], ['gegenüberstellen', 'يقارن / يضع في مقابل'], ['ausschlaggebend', 'حاسم'], ['im Vordergrund stehen', 'يكون في صدارة الاهتمام'],
  ['Kontrastakzent', 'نبرة إبراز التضاد'], ['Bezugsgröße', 'مرجع المقارنة'], ['Umgewichtung', 'إعادة توزيع الأهمية'], ['Leserführung', 'توجيه القارئ']
], [
  ['ليس حجم الاستثمار هو الحاسم، بل طريقة توزيعه.', 'Ausschlaggebend ist nicht die Höhe der Investition, sondern die Art ihrer Verteilung.'],
  ['في المقابل، تظل جودة التنفيذ في صدارة الاهتمام.', 'Demgegenüber steht die Qualität der Umsetzung weiterhin im Vordergrund.'],
  ['ما ينبغي التأكيد عليه هنا هو اختلاف النتائج بين المجموعتين.', 'Hervorzuheben ist hier der Unterschied zwischen den Ergebnissen der beiden Gruppen.'],
  ['أما من حيث الأثر الاجتماعي، فتبدو الصورة أكثر تعقيداً.', 'Was die gesellschaftlichen Auswirkungen betrifft, stellt sich die Lage komplexer dar.']
], [
  ['Welche Satzstellung setzt den entscheidenden Kontrast besonders deutlich in den Fokus?', ['Ausschlaggebend ist nicht X, sondern Y.', 'X ist vielleicht auch irgendwie wichtig.', 'Es gibt X und Y.'], 'Ausschlaggebend ist nicht X, sondern Y.', 'Die Vorfeldbesetzung mit «Ausschlaggebend» lenkt die Aufmerksamkeit auf das Kriterium.'],
  ['Welche Funktion hat «Demgegenüber»?', ['Es stellt einen Sachverhalt kontrastierend gegenüber.', 'Es kündigt eine zeitliche Reihenfolge an.', 'Es kennzeichnet ein wörtliches Zitat.'], 'Es stellt einen Sachverhalt kontrastierend gegenüber.', 'Die Wendung markiert einen Vergleichs- oder Gegensatzbezug.'],
  ['Was bedeutet «Leserführung» im Zusammenhang mit Textgestaltung?', ['Die gezielte Lenkung der Aufmerksamkeit und Argumentationsverfolgung.', 'Die alphabetische Sortierung aller Wörter.', 'Die Übersetzung eines Textes in eine andere Sprache.'], 'Die gezielte Lenkung der Aufmerksamkeit und Argumentationsverfolgung.', 'Leserführung beschreibt, wie ein Text seine Rezipienten durch Inhalte leitet.'],
  ['Welche Formulierung eignet sich, um einen Aspekt ausdrücklich zum Thema zu machen?', ['Was die gesellschaftlichen Auswirkungen betrifft, …', 'Irgendwie gibt es auch Auswirkungen.', 'Die Sache ist halt kompliziert.'], 'Was die gesellschaftlichen Auswirkungen betrifft, …', 'Die Themenrahmen-Konstruktion grenzt den folgenden Aussagebereich präzise ein.']
]),

L(4, 'Nominalstil und sprachliche Verdichtung in Fachtexten', [
  ['Inkrafttreten', 'دخول حيّز التنفيذ'], ['Durchführung', 'تنفيذ / إجراء'], ['Gewährleistung', 'ضمان'], ['Voraussetzung', 'شرط مسبق'],
  ['Anpassungsbedarf', 'حاجة إلى التكيّف'], ['Zuständigkeit', 'اختصاص / مسؤولية'], ['Verhältnismäßigkeit', 'التناسب'], ['Folgenabschätzung', 'تقييم الآثار']
], [
  ['يتطلب تنفيذ الإجراء تنسيقاً مسبقاً بين الجهات المختصة.', 'Die Durchführung der Maßnahme setzt eine vorherige Abstimmung zwischen den zuständigen Stellen voraus.'],
  ['يخضع دخول اللائحة حيّز التنفيذ لتقييم آثارها.', 'Das Inkrafttreten der Verordnung ist an eine Folgenabschätzung gebunden.'],
  ['يجب ضمان التناسب عند تطبيق القيود الجديدة.', 'Bei der Anwendung der neuen Beschränkungen ist die Verhältnismäßigkeit zu gewährleisten.'],
  ['أظهر التقييم حاجة واضحة إلى تعديل آليات التنفيذ.', 'Die Auswertung hat einen deutlichen Anpassungsbedarf bei den Umsetzungsverfahren erkennen lassen.']
], [
  ['Welche Nominalisierung bezeichnet die Einschätzung möglicher Konsequenzen?', ['Folgenabschätzung', 'Zuständigkeit', 'Inkrafttreten'], 'Folgenabschätzung', 'Eine Folgenabschätzung untersucht erwartbare Auswirkungen einer Maßnahme.'],
  ['Was bedeutet «etwas setzt eine Abstimmung voraus»?', ['Etwas erfordert eine vorherige Koordination.', 'Etwas verbietet jede Zusammenarbeit.', 'Etwas geschieht ohne Bedingungen.'], 'Etwas erfordert eine vorherige Koordination.', '«Voraussetzen» bezeichnet eine notwendige Bedingung.'],
  ['Welche Formulierung ist in einem sachlichen Fachtext präziser?', ['Die Verhältnismäßigkeit ist zu gewährleisten.', 'Man muss halt schauen, dass es nicht zu viel wird.', 'Das Ganze soll irgendwie passen.'], 'Die Verhältnismäßigkeit ist zu gewährleisten.', 'Die Formulierung ist fachsprachlich präzise und registergerecht.'],
  ['«Anpassungsbedarf» bezeichnet …', ['die Notwendigkeit, etwas zu verändern', 'die bereits erfolgte Abschaffung', 'die Zuständigkeit einer Behörde'], 'die Notwendigkeit, etwas zu verändern', 'Das Kompositum benennt einen erkannten Änderungsbedarf.']
]),

L(5, 'Indirekte Wiedergabe und journalistische Distanz', [
  ['laut vorliegenden Angaben', 'وفقاً للمعلومات المتاحة'], ['zufolge', 'بحسب / وفقاً لـ'], ['dem Vernehmen nach', 'حسب ما يُتداول'], ['dementieren', 'ينفي'],
  ['bestätigen', 'يؤكد'], ['Stellungnahme', 'بيان / إفادة'], ['Quellenlage', 'وضع المصادر'], ['unabhängig verifizieren', 'يتحقق بصورة مستقلة']
], [
  ['بحسب الوثائق المتاحة، بدأت المفاوضات في الربيع.', 'Den vorliegenden Unterlagen zufolge sollen die Verhandlungen im Frühjahr begonnen haben.'],
  ['لم يتسنَّ التحقق من هذه المعلومات بصورة مستقلة حتى الآن.', 'Diese Angaben konnten bislang nicht unabhängig verifiziert werden.'],
  ['نفى المتحدث صحة التقرير، لكنه لم يقدم تفاصيل إضافية.', 'Der Sprecher dementierte den Bericht, machte jedoch keine weiteren Angaben.'],
  ['ووفقاً لمصادر مطلعة، لا يزال البيان الرسمي قيد الإعداد.', 'Informierten Kreisen zufolge befindet sich die offizielle Stellungnahme noch in Vorbereitung.']
], [
  ['Welche Formulierung signalisiert ausdrücklich, dass eine Information noch nicht unabhängig bestätigt ist?', ['Die Angaben konnten nicht unabhängig verifiziert werden.', 'Die Angaben sind zweifelsfrei bewiesen.', 'Die Angaben gelten als unumstößliche Tatsache.'], 'Die Angaben konnten nicht unabhängig verifiziert werden.', 'Die Formulierung kennzeichnet eine offene Quellenlage.'],
  ['Welche Funktion hat «zufolge» in «den Unterlagen zufolge»?', ['Es kennzeichnet die Quelle einer Information.', 'Es drückt einen Zweck aus.', 'Es leitet eine direkte Aufforderung ein.'], 'Es kennzeichnet die Quelle einer Information.', '«Zufolge» ordnet eine Aussage einer Quelle zu.'],
  ['Was bedeutet «dementieren»?', ['Eine Behauptung ausdrücklich zurückweisen.', 'Eine Behauptung erstmals veröffentlichen.', 'Eine Behauptung indirekt bestätigen.'], 'Eine Behauptung ausdrücklich zurückweisen.', 'Dementieren heißt, eine Meldung oder Behauptung zu bestreiten.'],
  ['Warum ist «sollen … begonnen haben» in journalistischen Texten relevant?', ['Es kann eine zugeschriebene, noch nicht abschließend gesicherte Information markieren.', 'Es beweist automatisch die Wahrheit der Aussage.', 'Es bezeichnet ausschließlich eine zukünftige Absicht.'], 'Es kann eine zugeschriebene, noch nicht abschließend gesicherte Information markieren.', 'Der Konjunktiv kann Distanz zur Quelle und zur Aussage herstellen.']
]),

L(6, 'Argumentative Kohärenz und gedankliche Übergänge', [
  ['daraus folgt', 'ينتج عن ذلك'], ['insofern', 'من هذه الناحية'], ['folglich', 'وبالتالي'], ['demnach', 'وعليه'],
  ['im Umkehrschluss', 'وبالاستدلال العكسي'], ['Schlusskette', 'سلسلة استدلالية'], ['Prämisse', 'مقدمة منطقية'], ['Widerspruchsfreiheit', 'عدم التناقض']
], [
  ['إذا كانت المقارنة لا تراعي اختلاف الظروف، فإن نتائجها تكون محدودة الدلالة.', 'Wenn der Vergleich die unterschiedlichen Rahmenbedingungen außer Acht lässt, ist seine Aussagekraft entsprechend begrenzt.'],
  ['ومن هذه الناحية، لا يمكن تعميم النتيجة على جميع الحالات.', 'Insofern lässt sich das Ergebnis nicht auf sämtliche Fälle übertragen.'],
  ['وبما أن المقدمة الأولى غير مثبتة، فإن الاستنتاج يحتاج إلى مراجعة.', 'Da die erste Prämisse nicht belegt ist, bedarf die Schlussfolgerung einer Überprüfung.'],
  ['وعليه، ينبغي التمييز بين الارتباط والسببية.', 'Demnach ist zwischen Korrelation und Kausalität zu unterscheiden.']
], [
  ['Welche Aussage beschreibt den Unterschied zwischen Korrelation und Kausalität?', ['Ein Zusammenhang belegt nicht automatisch eine Ursache-Wirkungs-Beziehung.', 'Zwei gemeinsam auftretende Merkmale verursachen sich immer gegenseitig.', 'Eine zeitliche Reihenfolge beweist grundsätzlich Kausalität.'], 'Ein Zusammenhang belegt nicht automatisch eine Ursache-Wirkungs-Beziehung.', 'Korrelation zeigt gemeinsames Auftreten; Kausalität verlangt einen begründeten Ursache-Wirkungs-Nachweis.'],
  ['Welche Funktion hat «Insofern»?', ['Es schränkt eine Aussage auf einen bestimmten Gesichtspunkt ein.', 'Es ersetzt einen Beleg.', 'Es kennzeichnet eine wörtliche Rede.'], 'Es schränkt eine Aussage auf einen bestimmten Gesichtspunkt ein.', '«Insofern» stellt einen präzisierenden Bezug zum zuvor Gesagten her.'],
  ['Was ist eine «Prämisse»?', ['Eine Voraussetzung, von der eine Argumentation ausgeht.', 'Das abschließende Literaturverzeichnis.', 'Eine stilistische Ausschmückung ohne Beweisfunktion.'], 'Eine Voraussetzung, von der eine Argumentation ausgeht.', 'Prämissen bilden die Ausgangspunkte eines Schlusses.'],
  ['Welche Formulierung zieht eine nachvollziehbare Konsequenz?', ['Da die erste Prämisse nicht belegt ist, bedarf die Schlussfolgerung einer Überprüfung.', 'Das Ergebnis gefällt mir deshalb muss es stimmen.', 'Die Schlussfolgerung ist unabhängig von allen Voraussetzungen.'], 'Da die erste Prämisse nicht belegt ist, bedarf die Schlussfolgerung einer Überprüfung.', 'Die Aussage verknüpft Beleglage und Gültigkeit des Schlusses.']
]),

L(7, 'Hedging, Positionierung und wissenschaftliche Zurückhaltung', [
  ['tendenziell', 'بوجه عام / من حيث الاتجاه'], ['unter Umständen', 'في بعض الظروف'], ['in begrenztem Maße', 'بدرجة محدودة'], ['es spricht einiges dafür', 'توجد مؤشرات ترجّح'],
  ['plausibel', 'معقول / قابل للتصديق'], ['belastbar', 'موثوق / متين'], ['Einschränkung', 'قيد / تحفظ'], ['Geltungsbereich', 'نطاق الصلاحية']
], [
  ['توجد مؤشرات ترجّح أن هذا النمط يتكرر في سياقات مشابهة.', 'Es spricht einiges dafür, dass sich dieses Muster in vergleichbaren Kontexten wiederholt.'],
  ['قد تكون النتيجة قابلة للتعميم ضمن نطاق محدود فقط.', 'Das Ergebnis ist unter Umständen nur in einem begrenzten Geltungsbereich verallgemeinerbar.'],
  ['تبدو الفرضية معقولة، لكن الأدلة الحالية لا تكفي لحسمها.', 'Die Hypothese erscheint plausibel, doch die derzeitige Evidenz reicht zu ihrer abschließenden Beurteilung nicht aus.'],
  ['ينبغي التعامل مع هذه التقديرات بحذر إلى حين توافر بيانات أكثر موثوقية.', 'Diese Einschätzungen sollten zurückhaltend bewertet werden, bis belastbarere Daten vorliegen.']
], [
  ['Welche Formulierung signalisiert eine begrenzte, nicht absolute Behauptung?', ['unter Umständen', 'ausnahmslos', 'zweifelsfrei in jedem Fall'], 'unter Umständen', '«Unter Umständen» markiert Bedingungen und begrenzt die Reichweite einer Aussage.'],
  ['Was bedeutet «belastbare Daten»?', ['Daten, die einer kritischen Prüfung standhalten.', 'Daten, die ausschließlich vermutet werden.', 'Daten ohne erkennbare Herkunft.'], 'Daten, die einer kritischen Prüfung standhalten.', 'Belastbar bedeutet methodisch hinreichend zuverlässig.'],
  ['Welche Aussage wahrt wissenschaftliche Zurückhaltung?', ['Die Hypothese erscheint plausibel, ist aber noch nicht abschließend belegt.', 'Die Hypothese muss wahr sein, weil sie plausibel klingt.', 'Weitere Prüfung ist grundsätzlich unnötig.'], 'Die Hypothese erscheint plausibel, ist aber noch nicht abschließend belegt.', 'Plausibilität und empirische Bestätigung werden klar unterschieden.'],
  ['Der «Geltungsbereich» einer Aussage beschreibt …', ['die Grenzen, innerhalb derer sie zutrifft', 'die Anzahl ihrer Wörter', 'die Person, die sie formuliert hat'], 'die Grenzen, innerhalb derer sie zutrifft', 'Der Geltungsbereich bestimmt, auf welche Fälle eine Aussage anwendbar ist.']
]),

L(8, 'Implizite Kritik und pragmatische Bedeutungsnuancen', [
  ['durchaus fragwürdig', 'مثار للشك بالفعل'], ['nicht unproblematisch', 'ليس خالياً من الإشكالات'], ['zu kurz greifen', 'يكون تبسيطاً مخلاً'], ['beschönigen', 'يجمّل الواقع / يهوّن'],
  ['zwischen den Zeilen', 'بين السطور'], ['Unterton', 'نبرة ضمنية'], ['Relativierung', 'تقليل / تقييد'], ['Anspielung', 'تلميح']
], [
  ['هذا التفسير يبسّط المسألة أكثر مما ينبغي.', 'Diese Erklärung greift deutlich zu kurz.'],
  ['ليس من الدقيق وصف النتائج بأنها إيجابية بالكامل.', 'Es wäre nicht ganz zutreffend, die Ergebnisse uneingeschränkt als positiv zu bezeichnen.'],
  ['قد يُفهم من التصريح، بين السطور، وجود تحفظات إضافية.', 'Zwischen den Zeilen lässt die Äußerung weitere Vorbehalte erkennen.'],
  ['لا ينبغي تجميل أوجه القصور التي كشفها التقييم.', 'Die im Rahmen der Auswertung festgestellten Defizite sollten nicht beschönigt werden.']
], [
  ['Welche Formulierung übt Kritik, ohne sie unnötig scharf auszudrücken?', ['Es wäre nicht ganz zutreffend, …', 'Das ist kompletter Unsinn.', 'Nur ein völlig Ahnungsloser würde das sagen.'], 'Es wäre nicht ganz zutreffend, …', 'Die Formulierung relativiert höflich und lässt dennoch einen klaren Einwand erkennen.'],
  ['Was bedeutet «eine Erklärung greift zu kurz»?', ['Sie berücksichtigt wichtige Aspekte nicht ausreichend.', 'Sie ist besonders ausführlich und vollständig.', 'Sie ist grammatisch zu lang.'], 'Sie berücksichtigt wichtige Aspekte nicht ausreichend.', 'Die Wendung kritisiert eine unzureichende Erklärung oder Analyse.'],
  ['Welche Bedeutung hat «zwischen den Zeilen»?', ['Eine indirekt vermittelte Bedeutung erkennen.', 'Nur den Wortlaut ohne Kontext lesen.', 'Einen Text laut vorlesen.'], 'Eine indirekt vermittelte Bedeutung erkennen.', 'Die Wendung bezieht sich auf implizite Hinweise und Untertöne.'],
  ['Warum ist «beschönigen» in einer kritischen Analyse relevant?', ['Es bezeichnet das verharmlosende oder günstiger darstellende Präsentieren von Tatsachen.', 'Es bedeutet, eine Aussage neutral zu zitieren.', 'Es bezeichnet das systematische Widerlegen einer These.'], 'Es bezeichnet das verharmlosende oder günstiger darstellende Präsentieren von Tatsachen.', 'Beschönigen heißt, negative Aspekte sprachlich abzuschwächen oder zu verdecken.']
]),

L(9, 'Paraphrase, Synthese und präzise Quellenintegration', [
  ['sinngemäß wiedergeben', 'ينقل المعنى بصياغة أخرى'], ['zusammenführen', 'يدمج / يجمع'], ['herausarbeiten', 'يستخلص / يبرز'], ['in Beziehung setzen', 'يربط / يقارن'],
  ['Kernaussage', 'الفكرة المحورية'], ['Quellenbeleg', 'دليل من المصدر'], ['eigenständige Formulierung', 'صياغة مستقلة'], ['Synthese', 'تركيب / توليف']
], [
  ['تتفق الدراستان في تأكيد أهمية السياق، لكنهما تختلفان في تفسير أسبابه.', 'Beide Studien unterstreichen die Bedeutung des Kontexts, setzen jedoch unterschiedliche Erklärungsschwerpunkte.'],
  ['يمكن الجمع بين النتائج للوصول إلى تفسير أكثر شمولاً.', 'Die Ergebnisse lassen sich zu einer umfassenderen Deutung zusammenführen.'],
  ['ينبغي نقل الفكرة المحورية للمصدر بصياغة مستقلة مع توثيقها.', 'Die Kernaussage der Quelle sollte eigenständig formuliert und zugleich belegt werden.'],
  ['تتيح المقارنة إبراز أوجه الاتفاق والاختلاف بين المواقف.', 'Durch den Vergleich lassen sich Übereinstimmungen und Unterschiede zwischen den Positionen herausarbeiten.']
], [
  ['Was kennzeichnet eine gelungene Paraphrase?', ['Sie gibt den Sinn eigenständig und korrekt wieder und weist die Quelle aus.', 'Sie ersetzt einzelne Wörter durch Synonyme, ohne den Satz zu verstehen.', 'Sie übernimmt den Wortlaut ohne Quellenangabe.'], 'Sie gibt den Sinn eigenständig und korrekt wieder und weist die Quelle aus.', 'Eine Paraphrase bewahrt den Sinn, verwendet eine eigenständige Formulierung und belegt die Quelle.'],
  ['Was bedeutet «Ergebnisse zusammenführen»?', ['Befunde zu einer übergreifenden Deutung verbinden.', 'Alle Unterschiede absichtlich ausblenden.', 'Eine Quelle wortwörtlich kopieren.'], 'Befunde zu einer übergreifenden Deutung verbinden.', 'Zusammenführen bezeichnet die integrierende Synthese mehrerer Befunde.'],
  ['Welche Formulierung beschreibt eine vergleichende Synthese?', ['Beide Studien unterstreichen X, setzen jedoch unterschiedliche Schwerpunkte.', 'Studie A existiert und Studie B auch.', 'Eine Studie ist gut und die andere schlecht.'], 'Beide Studien unterstreichen X, setzen jedoch unterschiedliche Schwerpunkte.', 'Die Formulierung verbindet Gemeinsamkeit und Unterschied in einer präzisen Aussage.'],
  ['Warum ist ein «Quellenbeleg» wichtig?', ['Er macht die Herkunft übernommener Gedanken nachvollziehbar.', 'Er ersetzt die eigene Argumentation vollständig.', 'Er beweist automatisch, dass jede Quelle fehlerfrei ist.'], 'Er macht die Herkunft übernommener Gedanken nachvollziehbar.', 'Belege sichern Transparenz und ermöglichen die Überprüfung der Aussagen.']
]),

L(10, 'Registerwechsel und adressatengerechte Kommunikation', [
  ['adressatengerecht', 'ملائم للمخاطَب'], ['sachlich', 'موضوعي'], ['verbindlich', 'ملزم / حاسم'], ['umgangssprachlich', 'دارج'],
  ['Fachöffentlichkeit', 'الجمهور المتخصص'], ['Laienpublikum', 'جمهور غير متخصص'], ['Tonlage', 'نبرة الخطاب'], ['Formulierungsstrategie', 'استراتيجية الصياغة']
], [
  ['ينبغي تبسيط المصطلحات دون الإخلال بالدقة العلمية.', 'Fachbegriffe sollten erläutert werden, ohne die wissenschaftliche Präzision preiszugeben.'],
  ['تتطلب الرسالة الموجهة إلى الجمهور العام نبرة واضحة وغير متعالية.', 'Eine Mitteilung an ein breites Publikum erfordert einen klaren und nicht herablassenden Ton.'],
  ['في المراسلات الرسمية، ينبغي تجنب التعبيرات الدارجة والملتبسة.', 'In der formellen Korrespondenz sollten umgangssprachliche und mehrdeutige Wendungen vermieden werden.'],
  ['تتغير استراتيجية الصياغة تبعاً للغرض والجمهور المستهدف.', 'Die Formulierungsstrategie richtet sich nach Kommunikationsziel und Zielgruppe.']
], [
  ['Welche Strategie ist für ein Laienpublikum am besten geeignet?', ['Fachbegriffe erklären und präzise, zugänglich formulieren.', 'Möglichst viele unerklärte Abkürzungen verwenden.', 'Komplexität durch absichtlich unklare Sätze steigern.'], 'Fachbegriffe erklären und präzise, zugänglich formulieren.', 'Adressatengerechte Kommunikation verbindet Verständlichkeit und sachliche Genauigkeit.'],
  ['Was bedeutet «verbindlich» in einer offiziellen Mitteilung?', ['klar festgelegt und verpflichtend', 'unverbindlich und rein hypothetisch', 'ausschließlich humorvoll'], 'klar festgelegt und verpflichtend', 'Im formellen Kontext kann «verbindlich» eine verpflichtende Geltung ausdrücken.'],
  ['Welche Formulierung passt am ehesten zu formeller Korrespondenz?', ['Wir bitten Sie um eine Rückmeldung bis zum genannten Termin.', 'Schicken Sie mal schnell Bescheid.', 'Na, melden Sie sich halt irgendwann.'], 'Wir bitten Sie um eine Rückmeldung bis zum genannten Termin.', 'Die Formulierung ist höflich, eindeutig und registergerecht.'],
  ['Wovon hängt ein angemessener Registerwechsel ab?', ['Von Ziel, Adressaten und Kommunikationssituation.', 'Ausschließlich von der Satzlänge.', 'Nur von der persönlichen Lieblingsformulierung.'], 'Von Ziel, Adressaten und Kommunikationssituation.', 'Registerwahl orientiert sich an Zweck, Publikum und Kontext.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_C1.push(

L(11, 'Partizipialattribute (erweitert)', [
  ['der geschriebene Brief', 'الخطاب المكتوب'], ['das gebaute Haus', 'المنزل المبني'], ['die gelesenen Bücher', 'الكتب المقروءة'],
  ['der in der Zeitung veröffentlichte Artikel', 'المقال المنشور في الصحيفة'], ['die von ihm unterschriebene Erklärung', 'الإعلان الموقّع منه'],
  ['das im letzten Jahr eröffnete Museum', 'المتحف المفتتح العام الماضي'], ['der auf dem Tisch liegende Schlüssel', 'المفتاح الموجود على الطاولة'],
  ['die immer größer werdende Stadt', 'المدينة المتنامية']
], [
  ['الكتاب المكتوب جميل.', 'Das geschriebene Buch ist schön.'],
  ['المقال المنشور في الصحيفة مهم.', 'Der in der Zeitung veröffentlichte Artikel ist wichtig.'],
  ['المتحف المفتتح العام الماضي كبير.', 'Das im letzten Jahr eröffnete Museum ist groß.'],
  ['المفتاح الموجود على الطاولة هو مفتاحي.', 'Der auf dem Tisch liegende Schlüssel ist meiner.']
], [
  ['Das ___ Buch ist schön.', ['geschriebene', 'schreiben', 'geschrieben'], 'geschriebene', 'Partizip II كصفة.'],
  ['Der in der Zeitung ___ Artikel ist wichtig.', ['veröffentlichte', 'veröffentlichen', 'veröffentlicht'], 'veröffentlichte', 'Partizip II كصفة.'],
  ['Partizipialattribute stehen:', ['vor dem Nomen mit Endung', 'nach dem Nomen', 'ohne Endung'], 'vor dem Nomen mit Endung', 'قبل الاسم مع نهاية.'],
  ['« die immer größer werdende Stadt » bedeutet:', ['المدينة المتنامية', 'المدينة الكبيرة', 'المدينة التي نمت'], 'المدينة المتنامية', 'Partizip I مع تطور.']
]),

L(12, 'Das Partizip I als Adjektiv', [
  ['das laufende Kind', 'الطفل الراكض'], ['der schreiende Mann', 'الرجل الصارخ'], ['die lachende Frau', 'المرأة الضاحكة'],
  ['die weinenden Kinder', 'الأطفال الباكون'], ['der schnell fahrende Zug', 'القطار المسرع'], ['die auf dem Tisch liegende Zeitung', 'الصحيفة الموجودة على الطاولة'],
  ['die steigenden Preise', 'الأسعار المرتفعة'], ['der wachsende Bedarf', 'الحاجة المتزايدة']
], [
  ['الطفل الراكض هو ابني.', 'Das laufende Kind ist mein Sohn.'],
  ['الرجل الصارخ غاضب.', 'Der schreiende Mann ist wütend.'],
  ['الأسعار المرتفعة مشكلة.', 'Die steigenden Preise sind ein Problem.'],
  ['الحاجة المتزايدة مهمة.', 'Der wachsende Bedarf ist wichtig.']
], [
  ['Das ___ Kind ist mein Sohn.', ['laufende', 'laufen', 'gelaufen'], 'laufende', 'Partizip I كصفة.'],
  ['Der ___ Mann ist wütend.', ['schreiende', 'schreien', 'geschrien'], 'schreiende', 'Partizip I كصفة.'],
  ['Partizip I als Adjektiv drückt aus:', ['gleichzeitige Handlung', 'vergangene Handlung', 'zukünftige Handlung'], 'gleichzeitige Handlung', 'حدث متزامن.'],
  ['« die steigenden Preise » bedeutet:', ['الأسعار المرتفعة', 'الأسعار المرتفعة سابقاً', 'الأسعار التي سترتفع'], 'الأسعار المرتفعة', 'Partizip I مستمر.']
]),

L(13, 'Erweiterte Partizipialkonstruktionen', [
  ['das von einem berühmten Architekten entworfene Gebäude', 'المبنى المصمم من مهندس شهير'],
  ['die von der Regierung angekündigten Maßnahmen', 'الإجراءات المعلنة من الحكومة'],
  ['der in vielen Sprachen übersetzte Roman', 'الرواية المترجمة إلى لغات عديدة'],
  ['die auf dem Markt angebotenen Produkte', 'المنتجات المعروضة في السوق'],
  ['der von den Studenten geschriebene Aufsatz', 'المقال المكتوب من الطلاب'],
  ['die im Ausland gemachten Erfahrungen', 'الخبرات المكتسبة في الخارج'],
  ['das in der Nähe gelegene Restaurant', 'المطعم الموجود قريباً'],
  ['die aus allen Ländern kommenden Teilnehmer', 'المشاركون القادمون من كل البلدان']
], [
  ['المبنى المصمم من مهندس شهير جميل.', 'Das von einem berühmten Architekten entworfene Gebäude ist schön.'],
  ['الإجراءات المعلنة من الحكومة مهمة.', 'Die von der Regierung angekündigten Maßnahmen sind wichtig.'],
  ['الرواية المترجمة إلى لغات عديدة شهيرة.', 'Der in vielen Sprachen übersetzte Roman ist berühmt.'],
  ['الخبرات المكتسبة في الخارج قيّمة.', 'Die im Ausland gemachten Erfahrungen sind wertvoll.']
], [
  ['Das von einem Architekten ___ Gebäude ist schön.', ['entworfene', 'entwerfen', 'entworfen'], 'entworfene', 'Partizip II كصفة.'],
  ['Die von der Regierung ___ Maßnahmen sind wichtig.', ['angekündigten', 'ankündigen', 'angekündigt'], 'angekündigten', 'Partizip II كصفة.'],
  ['Erweiterte Partizipialattribute:', ['stehen vor dem Nomen mit Endung', 'stehen nach dem Nomen', 'ohne Endung'], 'stehen vor dem Nomen mit Endung', 'قبل الاسم مع نهاية.'],
  ['« die im Ausland gemachten Erfahrungen » bedeutet:', ['الخبرات المكتسبة في الخارج', 'الخبرات في الخارج', 'الخبرات التي ستُكتسب'], 'الخبرات المكتسبة في الخارج', 'Partizip II.']
]),

L(14, 'Komplexe Satzgefüge mit mehreren Nebensätzen', [
  ['obwohl', 'رغم أن'], ['weil', 'لأن'], ['damit', 'لكي'], ['während', 'بينما'],
  ['sobald', 'ما إن'], ['bevor', 'قبل أن'], ['nachdem', 'بعد أن'], ['falls', 'في حال']
], [
  ['رغم أنه متعب، يعمل لأنه يحب عمله.', 'Obwohl er müde ist, arbeitet er, weil er seine Arbeit liebt.'],
  ['عندما وصل، كانوا قد أكلوا لأنهم كانوا جائعين.', 'Als er ankam, hatten sie schon gegessen, weil sie hungrig waren.'],
  ['أدرس لكي أنجح، حتى لو كان الأمر صعباً.', 'Ich lerne, damit ich bestehe, auch wenn es schwierig ist.'],
  ['بعد أن انتهى، خرج لأنه كان متعباً.', 'Nachdem er fertig war, ging er hinaus, weil er müde war.']
], [
  ['___ er müde ist, arbeitet er.', ['Obwohl', 'Weil', 'Damit'], 'Obwohl', 'Obwohl + جملة.'],
  ['Er arbeitet, ___ er seine Arbeit liebt.', ['weil', 'obwohl', 'damit'], 'weil', 'Weil + جملة.'],
  ['___ er ankam, hatten sie gegessen.', ['Als', 'Wenn', 'Ob'], 'Als', 'Als للماضي مرة واحدة.'],
  ['Ich lerne, ___ ich bestehe.', ['damit', 'obwohl', 'weil'], 'damit', 'Damit + جملة.']
]),

L(15, 'Konnektoren mit unterschiedlicher Wortstellung', [
  ['deshalb', 'لذلك (Verb 2)'], ['trotzdem', 'رغم ذلك (Verb 2)'], ['außerdem', 'بالإضافة (Verb 2)'], ['sonst', 'وإلا (Verb 2)'],
  ['weil', 'لأن (Verb am Ende)'], ['obwohl', 'رغم أن (Verb am Ende)'], ['damit', 'لكي (Verb am Ende)'], ['während', 'بينما (Verb am Ende)']
], [
  ['تأخرت؛ لذلك لم أستطع الحضور.', 'Ich war spät; deshalb konnte ich nicht kommen.'],
  ['كان متعباً؛ رغم ذلك عمل.', 'Er war müde; trotzdem arbeitete er.'],
  ['أنا متعب لأنني عملت.', 'Ich bin müde, weil ich gearbeitet habe.'],
  ['رغم أنه متعب، يعمل.', 'Obwohl er müde ist, arbeitet er.']
], [
  ['Ich war spät; ___ konnte ich nicht kommen.', ['deshalb', 'weil', 'obwohl'], 'deshalb', 'Deshalb = لذلك (Verb 2).'],
  ['Ich bin müde, ___ ich gearbeitet habe.', ['weil', 'deshalb', 'trotzdem'], 'weil', 'Weil = لأن (Verb am Ende).'],
  ['« trotzdem » erfordert:', ['Verb an Position 2', 'Verb am Ende', 'Infinitiv'], 'Verb an Position 2', 'Trotzdem + فعل ثانٍ.'],
  ['« obwohl » erfordert:', ['Verb am Ende', 'Verb an Position 2', 'Infinitiv'], 'Verb am Ende', 'Obwohl + فعل في النهاية.']
]),

L(16, 'Infinitivsätze mit « zu »', [
  ['zu machen', 'أن يفعل'], ['zu gehen', 'أن يذهب'], ['zu sehen', 'أن يرى'], ['zu sagen', 'أن يقول'],
  ['zu wissen', 'أن يعرف'], ['zu können', 'أن يستطيع'], ['zu müssen', 'أن يجب'], ['zu haben', 'أن يملك']
], [
  ['أريد أن أتعلم الألمانية.', 'Ich will Deutsch lernen.'],
  ['قررت أن أذهب.', 'Ich habe entschieden zu gehen.'],
  ['أتمنى أن أراك.', 'Ich hoffe, dich zu sehen.'],
  ['أحتاج أن أقول شيئاً.', 'Ich muss etwas sagen.']
], [
  ['Ich hoffe, dich ___ sehen.', ['zu', 'für', 'an'], 'zu', 'Hoffen + zu + Infinitiv.'],
  ['Ich habe entschieden ___ gehen.', ['zu', 'für', 'an'], 'zu', 'Entscheiden + zu + Infinitiv.'],
  ['Infinitivsätze mit « zu » werden verwendet nach:', ['Verben wie hoffen, versuchen, entscheiden', 'nur nach Modalverben', 'nur nach Nomen'], 'Verben wie hoffen, versuchen, entscheiden', 'بعد هذه الأفعال.'],
  ['« Ich will Deutsch lernen » verwendet:', ['kein « zu »', '« zu »', '« dass »'], 'kein « zu »', 'مع will بدون zu.']
]),

L(17, 'Infinitivsätze mit « um ... zu »', [
  ['um zu machen', 'لكي يفعل'], ['um zu gehen', 'لكي يذهب'], ['um zu sehen', 'لكي يرى'], ['um zu sagen', 'لكي يقول'],
  ['um zu wissen', 'لكي يعرف'], ['um zu können', 'لكي يستطيع'], ['um zu müssen', 'لكي يجب'], ['um zu haben', 'لكي يملك']
], [
  ['أدرس لكي أنجح.', 'Ich lerne, um zu bestehen.'],
  ['أنا هنا لأتعلم.', 'Ich bin hier, um zu lernen.'],
  ['جئت لأراك.', 'Ich bin gekommen, um dich zu sehen.'],
  ['أعمل لكي أكسب المال.', 'Ich arbeite, um Geld zu verdienen.']
], [
  ['Ich lerne, ___ zu bestehen.', ['um', 'damit', 'für'], 'um', 'Um + zu + Infinitiv.'],
  ['Ich bin hier, ___ zu lernen.', ['um', 'damit', 'für'], 'um', 'Um + zu + Infinitiv.'],
  ['« um zu » drückt aus:', ['Zweck', 'Grund', 'Gegensatz'], 'Zweck', 'الهدف.'],
  ['« um zu » wird gefolgt von:', ['Infinitiv', 'dass + Satz', 'Nomen'], 'Infinitiv', 'Um + zu + Infinitiv.']
]),

L(18, '« ohne ... zu » und « statt ... zu »', [
  ['ohne zu machen', 'بدون أن يفعل'], ['ohne zu gehen', 'بدون أن يذهب'], ['ohne zu sehen', 'بدون أن يرى'],
  ['ohne zu sagen', 'بدون أن يقول'], ['statt zu machen', 'بدلاً من أن يفعل'], ['statt zu gehen', 'بدلاً من أن يذهب'],
  ['statt zu sehen', 'بدلاً من أن يرى'], ['statt zu sagen', 'بدلاً من أن يقول']
], [
  ['ذهب دون أن يقول شيئاً.', 'Er ging, ohne etwas zu sagen.'],
  ['أكل دون أن يشرب.', 'Er aß, ohne zu trinken.'],
  ['بدلاً من أن يذهب، بقي.', 'Statt zu gehen, blieb er.'],
  ['بدلاً من أن يعمل، نام.', 'Statt zu arbeiten, schlief er.']
], [
  ['Er ging, ___ etwas zu sagen.', ['ohne', 'statt', 'um'], 'ohne', 'Ohne + zu + Infinitiv.'],
  ['___ zu gehen, blieb er.', ['Statt', 'Ohne', 'Um'], 'Statt', 'Statt + zu + Infinitiv.'],
  ['« ohne zu » bedeutet:', ['بدون أن', 'بدلاً من', 'لكي'], 'بدون أن', 'بدون أن.'],
  ['« statt zu » bedeutet:', ['بدلاً من أن', 'بدون أن', 'لكي'], 'بدلاً من أن', 'بدلاً من أن.']
]),

L(19, 'Das Gerundivum (zu + Partizip I)', [
  ['die zu lösende Aufgabe', 'المهمة الواجب حلها'], ['das zu machende Haus', 'المنزل الواجب بناؤه'], ['der zu lesende Text', 'النص الواجب قراءته'],
  ['die zu beantwortende Frage', 'السؤال الواجب الإجابة عنه'], ['der zu unterschreibende Vertrag', 'العقد الواجب توقيعه'],
  ['die zu erfüllenden Bedingungen', 'الشروط الواجب استيفاؤها'], ['das zu erreichende Ziel', 'الهدف الواجب تحقيقه'],
  ['die zu beachtenden Regeln', 'القواعد الواجب مراعاتها']
], [
  ['المهمة الواجب حلها صعبة.', 'Die zu lösende Aufgabe ist schwierig.'],
  ['النص الواجب قراءته طويل.', 'Der zu lesende Text ist lang.'],
  ['العقد الواجب توقيعه مهم.', 'Der zu unterschreibende Vertrag ist wichtig.'],
  ['القواعد الواجب مراعاتها واضحة.', 'Die zu beachtenden Regeln sind klar.']
], [
  ['Die ___ Aufgabe ist schwierig.', ['zu lösende', 'lösende', 'gelöste'], 'zu lösende', 'Gerundivum: zu + Partizip I.'],
  ['Der ___ Text ist lang.', ['zu lesende', 'lesende', 'gelesene'], 'zu lesende', 'Gerundivum.'],
  ['Das Gerundivum wird gebildet mit:', ['zu + Partizip I', 'zu + Partizip II', 'Partizip I'], 'zu + Partizip I', 'التركيب الصحيح.'],
  ['Das Gerundivum drückt aus:', ['Notwendigkeit oder Möglichkeit', 'Vergangenheit', 'Zukunft'], 'Notwendigkeit oder Möglichkeit', 'ضرورة أو إمكانية.']
]),

L(20, 'Modalpartikeln (Abtönungspartikeln)', [
  ['doch', 'لكن / حقاً'], ['ja', 'فعلاً'], ['mal', 'مرة / قليلاً'], ['denn', 'إذن / حقاً'],
  ['eigentlich', 'في الواقع'], ['wohl', 'على ما يبدو'], ['halt', 'ببساطة'], ['eben', 'بالضبط'],
  ['schon', 'بالفعل'], ['vielleicht', 'ربما']
], [
  ['تعال من فضلك!', 'Komm doch mal her!'],
  ['هذا فعلاً جميل.', 'Das ist ja schön.'],
  ['ما رأيك؟', 'Was meinst du denn?'],
  ['أنا في الواقع متعب.', 'Ich bin eigentlich müde.']
], [
  ['Komm ___ mal her!', ['doch', 'ja', 'schon'], 'doch', 'Modalpartikel للتخفيف.'],
  ['Was meinst du ___ ?', ['denn', 'ja', 'mal'], 'denn', 'Denn في السؤال.'],
  ['Modalpartikeln verändern:', ['den Ton der Aussage', 'die Grammatik', 'die Zeitform'], 'den Ton der Aussage', 'تغير نبرة الجملة.'],
  ['« eben » bedeutet in Modalpartikeln:', ['بالضبط / ببساطة', 'الآن', 'فقط'], 'بالضبط / ببساطة', 'Eben = بالضبط.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_C1.push(

L(21, 'Komplexe Konnektoren: Kausalität und Finalität', [
  ['aufgrund', 'بسبب'], ['infolgedessen', 'نتيجة لذلك'], ['demzufolge', 'وبالتالي'], ['aus diesem Grund', 'لهذا السبب'],
  ['zu diesem Zweck', 'لهذا الغرض'], ['mit dem Ziel', 'بهدف'], ['in der Absicht', 'بقصد'], ['um ... willen', 'من أجل']
], [
  ['بسبب الطقس، ألغي الرحلة.', 'Aufgrund des Wetters wurde die Reise abgesagt.'],
  ['نتيجة لذلك، تأخرنا.', 'Infolgedessen kamen wir zu spät.'],
  ['لهذا السبب، أريد المساعدة.', 'Aus diesem Grund möchte ich helfen.'],
  ['لهذا الغرض، جئت.', 'Zu diesem Zweck bin ich gekommen.']
], [
  ['___ des Wetters wurde die Reise abgesagt.', ['Aufgrund', 'Weil', 'Damit'], 'Aufgrund', 'Aufgrund + Genitiv.'],
  ['___, kamen wir zu spät.', ['Infolgedessen', 'Weil', 'Obwohl'], 'Infolgedessen', 'Infolgedessen = نتيجة لذلك.'],
  ['« aufgrund » wird gefolgt von:', ['Genitiv', 'Dativ', 'Akkusativ'], 'Genitiv', 'Genitiv.'],
  ['« mit dem Ziel » drückt aus:', ['Zweck', 'Grund', 'Gegensatz'], 'Zweck', 'الهدف.']
]),

L(22, 'Komplexe Konnektoren: Konzession und Gegensatz', [
  ['dennoch', 'ومع ذلك'], ['nichtsdestotrotz', 'رغم ذلك'], ['im Gegensatz dazu', 'على النقيض'], ['im Vergleich zu', 'مقارنة بـ'],
  ['andererseits', 'من ناحية أخرى'], ['hingegen', 'بالمقابل'], ['wohingegen', 'بينما'], ['trotz allem', 'رغم كل شيء']
], [
  ['رغم ذلك، عمل.', 'Dennoch arbeitete er.'],
  ['على النقيض، هو أفضل.', 'Im Gegensatz dazu ist er besser.'],
  ['مقارنة بالأمس، الجو أفضل.', 'Im Vergleich zu gestern ist das Wetter besser.'],
  ['رغم كل شيء، نجح.', 'Trotz allem hat er bestanden.']
], [
  ['___, arbeitete er.', ['Dennoch', 'Weil', 'Damit'], 'Dennoch', 'Dennoch = ومع ذلك.'],
  ['___ gestern ist das Wetter besser.', ['Im Vergleich zu', 'Im Gegensatz', 'Andererseits'], 'Im Vergleich zu', 'Im Vergleich zu + Dativ.'],
  ['« nichtsdestotrotz » bedeutet:', ['رغم ذلك', 'من ناحية أخرى', 'بالمقابل'], 'رغم ذلك', 'رغم ذلك.'],
  ['« andererseits » bedeutet:', ['من ناحية أخرى', 'رغم ذلك', 'بالمقابل'], 'من ناحية أخرى', 'من ناحية أخرى.']
]),

L(23, 'Komplexe Konnektoren: Bedingung und Hypothese', [
  ['unter der Bedingung', 'بشرط'], ['vorausgesetzt', 'بشرط'], ['angenommen', 'بافتراض'], ['gesetzt den Fall', 'في حال'],
  ['im Falle', 'في حال'], ['für den Fall', 'في حال'], ['unter Umständen', 'في ظروف'], ['eventuell', 'ربما']
], [
  ['سآتي بشرط أن تتأخر.', 'Ich komme unter der Bedingung, dass du nicht zu spät kommst.'],
  ['بشرط أن تنجح.', 'Vorausgesetzt, du bestehst.'],
  ['في حال حدوث ذلك، سأخبرك.', 'Für den Fall, dass das passiert, sage ich es dir.'],
  ['ربما يأتي.', 'Eventuell kommt er.']
], [
  ['Ich komme ___ der Bedingung, dass du nicht zu spät kommst.', ['unter', 'mit', 'in'], 'unter', 'Unter der Bedingung, dass.'],
  ['___, du bestehst.', ['Vorausgesetzt', 'Angenommen', 'Im Falle'], 'Vorausgesetzt', 'Vorausgesetzt + Satz.'],
  ['« für den Fall, dass » bedeutet:', ['في حال', 'بشرط', 'بافتراض'], 'في حال', 'في حال.'],
  ['« eventuell » bedeutet:', ['ربما', 'بالتأكيد', 'دائماً'], 'ربما', 'ربما.']
]),

L(24, 'Komplexe Konnektoren: Zeitrelationen', [
  ['bevor', 'قبل أن'], ['nachdem', 'بعد أن'], ['während', 'بينما'], ['sobald', 'ما إن'],
  ['seitdem', 'منذ'], ['bis', 'حتى'], ['inzwischen', 'في هذه الأثناء'], ['mittlerweile', 'في هذه الأثناء']
], [
  ['بعد أن انتهى، خرج.', 'Nachdem er fertig war, ging er hinaus.'],
  ['قبل أن ترحل، اتصل بي.', 'Bevor du gehst, ruf mich an.'],
  ['ما إن وصل، جلس.', 'Sobald er ankam, setzte er sich.'],
  ['في هذه الأثناء، كنت أدرس.', 'Inzwischen lernte ich.']
], [
  ['___ er fertig war, ging er hinaus.', ['Nachdem', 'Bevor', 'Sobald'], 'Nachdem', 'Nachdem + Perfekt/Plusquamperfekt.'],
  ['___ du gehst, ruf mich an.', ['Bevor', 'Nachdem', 'Sobald'], 'Bevor', 'Bevor + Präsens.'],
  ['« sobald » bedeutet:', ['ما إن', 'بعد أن', 'قبل أن'], 'ما إن', 'Sobald = ما إن.'],
  ['« inzwischen » bedeutet:', ['في هذه الأثناء', 'بعد ذلك', 'قبل ذلك'], 'في هذه الأثناء', 'Inzwischen = في هذه الأثناء.']
]),

L(25, 'Registerunterschiede (formell / informell)', [
  ['Sie', 'أنت (رسمي)'], ['du', 'أنت (غير رسمي)'], ['Ihnen', 'لكم (رسمي)'], ['dir', 'لك (غير رسمي)'],
  ['bitte', 'من فضلك'], ['gefälligst', 'من فضلك (بحدة)'], ['würden Sie', 'هل تود (رسمي)'], ['willst du', 'هل تريد (غير رسمي)']
], [
  ['هل يمكنكم مساعدتي؟', 'Könnten Sie mir helfen?'],
  ['هل يمكنك مساعدتي؟', 'Kannst du mir helfen?'],
  ['أود أن أقول شيئاً.', 'Ich würde gern etwas sagen.'],
  ['أريد أن أقول شيئاً.', 'Ich will etwas sagen.']
], [
  ['___ Sie mir helfen?', ['Könnten', 'Kannst', 'Kann'], 'Könnten', 'رسمي مع Sie.'],
  ['___ du mir helfen?', ['Kannst', 'Könnten', 'Kann'], 'Kannst', 'غير رسمي مع du.'],
  ['« würden Sie » ist:', ['formell', 'informell', 'umgangssprachlich'], 'formell', 'رسمي.'],
  ['« gefälligst » ist:', ['ungeduldig / grob', 'höflich', 'neutral'], 'ungeduldig / grob', 'بحدة.']
]),

L(26, 'Wissenschaftlicher Stil', [
  ['die Untersuchung', 'الدراسة'], ['die These', 'الأطروحة'], ['die Hypothese', 'الفرضية'], ['die Methodik', 'المنهجية'],
  ['das Ergebnis', 'النتيجة'], ['die Analyse', 'التحليل'], ['die Quelle', 'المصدر'], ['die Schlussfolgerung', 'الخلاصة']
], [
  ['تفحص الدراسة هذه الظاهرة.', 'Die Untersuchung untersucht dieses Phänomen.'],
  ['تدعم النتائج فرضيتنا.', 'Die Ergebnisse stützen unsere Hypothese.'],
  ['المنهجية واضحة.', 'Die Methodik ist klar.'],
  ['الخلاصة مهمة.', 'Die Schlussfolgerung ist wichtig.']
], [
  ['Die ___ untersucht dieses Phänomen.', ['Untersuchung', 'These', 'Quelle'], 'Untersuchung', 'الدراسة.'],
  ['Die Ergebnisse ___ unsere Hypothese.', ['stützen', 'stützen ab', 'stützen auf'], 'stützen', 'تدعم.'],
  ['« die These » bedeutet:', ['الأطروحة', 'الفرضية', 'المنهجية'], 'الأطروحة', 'الأطروحة.'],
  ['« die Quelle » bedeutet:', ['المصدر', 'النتيجة', 'التحليل'], 'المصدر', 'المصدر.']
]),

L(27, 'Wissenschaftliche Verben', [
  ['untersuchen', 'يدرس'], ['analysieren', 'يحلل'], ['feststellen', 'يقرر'], ['nachweisen', 'يثبت'],
  ['begründen', 'يبرر'], ['erläutern', 'يشرح'], ['darstellen', 'يعرض'], ['ableiten', 'يستنتج']
], [
  ['تدرس الدراسة هذه الظاهرة.', 'Die Studie untersucht dieses Phänomen.'],
  ['تحلل البيانات الموقف.', 'Die Daten analysieren die Lage.'],
  ['أثبت الباحث فرضيته.', 'Der Forscher wies seine Hypothese nach.'],
  ['يشرح المؤلف النتائج.', 'Der Autor erläutert die Ergebnisse.']
], [
  ['Die Studie ___ dieses Phänomen.', ['untersucht', 'untersucht ab', 'untersucht auf'], 'untersucht', 'يدرس.'],
  ['Die Daten ___ die Lage.', ['analysieren', 'analysieren ab', 'analysieren auf'], 'analysieren', 'يحلل.'],
  ['« nachweisen » bedeutet:', ['يثبت', 'يقرر', 'يبرر'], 'يثبت', 'يثبت.'],
  ['« erläutern » bedeutet:', ['يشرح', 'يعرض', 'يستنتج'], 'يشرح', 'يشرح.']
]),

L(28, 'Wissenschaftliche Textsorten', [
  ['die Abhandlung', 'الرسالة'], ['der Aufsatz', 'المقال'], ['die Rezension', 'المراجعة'], ['das Gutachten', 'التقرير'],
  ['der Bericht', 'التقرير'], ['die Zusammenfassung', 'الملخص'], ['die Einleitung', 'المقدمة'], ['der Schluss', 'الخاتمة']
], [
  ['كتبت رسالة علمية.', 'Ich habe eine Abhandlung geschrieben.'],
  ['قرأت مراجعة الكتاب.', 'Ich las die Rezension des Buches.'],
  ['المقدمة مهمة.', 'Die Einleitung ist wichtig.'],
  ['الخاتمة تلخص النتائج.', 'Der Schluss fasst die Ergebnisse zusammen.']
], [
  ['Ich habe eine ___ geschrieben.', ['Abhandlung', 'Rezension', 'Einleitung'], 'Abhandlung', 'الرسالة.'],
  ['Die ___ ist wichtig.', ['Einleitung', 'Rezension', 'Zusammenfassung'], 'Einleitung', 'المقدمة.'],
  ['« die Zusammenfassung » bedeutet:', ['الملخص', 'المراجعة', 'التقرير'], 'الملخص', 'الملخص.'],
  ['« das Gutachten » bedeutet:', ['التقرير', 'المقال', 'المراجعة'], 'التقرير', 'التقرير.']
]),

L(29, 'Wissenschaftliche Argumentation', [
  ['das Argument', 'الحجة'], ['das Gegenargument', 'الحجة المضادة'], ['der Beweis', 'الدليل'], ['das Beispiel', 'المثال'],
  ['die These', 'الأطروحة'], ['die Antithese', 'الأطروحة المضادة'], ['die Synthese', 'التركيب'], ['die Widerlegung', 'الدحض']
], [
  ['حجتي قوية.', 'Mein Argument ist stark.'],
  ['أعطني مثالاً.', 'Gib mir ein Beispiel.'],
  ['هذا دليل قاطع.', 'Das ist ein starker Beweis.'],
  ['الدحض ضروري.', 'Die Widerlegung ist notwendig.']
], [
  ['Mein ___ ist stark.', ['Argument', 'Beispiel', 'Debatte'], 'Argument', 'حجة.'],
  ['Gib mir ein ___', ['Beispiel', 'Argument', 'Beweis'], 'Beispiel', 'مثال.'],
  ['« die Widerlegung » bedeutet:', ['الدحض', 'الحجة', 'الدليل'], 'الدحض', 'الدحض.'],
  ['« die Synthese » bedeutet:', ['التركيب', 'التحليل', 'الدحض'], 'التركيب', 'التركيب.']
]),

L(30, 'Wissenschaftlicher Wortschatz: Forschung', [
  ['die Forschung', 'البحث'], ['der Forscher', 'الباحث'], ['das Forschungsprojekt', 'مشروع البحث'], ['die Studie', 'الدراسة'],
  ['das Experiment', 'التجربة'], ['die Stichprobe', 'العينة'], ['die Daten', 'البيانات'], ['das Ergebnis', 'النتيجة']
], [
  ['البحث مهم.', 'Die Forschung ist wichtig.'],
  ['الباحث يعمل في المشروع.', 'Der Forscher arbeitet am Projekt.'],
  ['التجربة نجحت.', 'Das Experiment war erfolgreich.'],
  ['البيانات موثوقة.', 'Die Daten sind zuverlässig.']
], [
  ['Bezogen auf «Wissenschaftlicher Wortschatz: Forschung»: Welche Form passt in «Die ___ ist wichtig.»?', ['Forschung', 'Stichprobe', 'Ergebnis'], 'Forschung', 'البحث.'],
  ['Der ___ arbeitet am Projekt.', ['Forscher', 'Studie', 'Forschung'], 'Forscher', 'الباحث.'],
  ['« die Stichprobe » bedeutet:', ['العينة', 'البيانات', 'التجربة'], 'العينة', 'العينة.'],
  ['« die Daten » bedeutet:', ['البيانات', 'النتائج', 'العينة'], 'البيانات', 'البيانات.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_C1.push(

L(31, 'Formelle Korrespondenz', [
  ['Sehr geehrte Damen und Herren', 'السيدات والسادة'], ['Mit freundlichen Grüßen', 'مع أطيب التحيات'], ['bezüglich', 'بخصوص'], ['hiermit', 'بموجب هذا'],
  ['Ihre Anfrage', 'طلبكم'], ['mein Anliegen', 'مسألتي'], ['in Kenntnis setzen', 'إعلام'], ['zur Verfügung stellen', 'توفير']
], [
  ['السيدات والسادة، أكتب إليكم بخصوص طلبكم.', 'Sehr geehrte Damen und Herren, ich schreibe Ihnen bezüglich Ihrer Anfrage.'],
  ['بموجب هذا أود تقديم طلبي.', 'Hiermit möchte ich mein Anliegen vortragen.'],
  ['أود إعلامكم بالأمر.', 'Ich möchte Sie davon in Kenntnis setzen.'],
  ['مع أطيب التحيات.', 'Mit freundlichen Grüßen.']
], [
  ['___ Damen und Herren,', ['Sehr geehrte', 'Liebe', 'Hallo'], 'Sehr geehrte', 'صيغة رسمية.'],
  ['___ möchte ich mein Anliegen vortragen.', ['Hiermit', 'Damit', 'Weil'], 'Hiermit', 'Hiermit = بموجب هذا.'],
  ['« mit freundlichen Grüßen » ist:', ['formell', 'informell', 'umgangssprachlich'], 'formell', 'رسمي.'],
  ['« in Kenntnis setzen » bedeutet:', ['إعلام', 'توفير', 'طلب'], 'إعلام', 'إعلام.']
]),

L(32, 'Formelle Anfragen und Bewerbungen', [
  ['die Anfrage', 'الطلب'], ['die Bewerbung', 'الطلب'], ['der Lebenslauf', 'السيرة الذاتية'], ['das Anschreiben', 'خطاب التقديم'],
  ['die Qualifikation', 'المؤهل'], ['die Referenz', 'التوصية'], ['das Zeugnis', 'الشهادة'], ['die Stelle', 'الوظيفة']
], [
  ['أقدم طلباً لوظيفة.', 'Ich bewerbe mich um eine Stelle.'],
  ['أرفق سيرتي الذاتية.', 'Ich füge meinen Lebenslauf bei.'],
  ['مؤهلاتي ممتازة.', 'Meine Qualifikationen sind ausgezeichnet.'],
  ['أحتاج توصية.', 'Ich brauche eine Referenz.']
], [
  ['Ich bewerbe mich ___ eine Stelle.', ['um', 'für', 'auf'], 'um', 'Sich bewerben um + Akkusativ.'],
  ['Ich füge meinen ___ bei.', ['Lebenslauf', 'Bewerbung', 'Anschreiben'], 'Lebenslauf', 'السيرة الذاتية.'],
  ['« das Anschreiben » bedeutet:', ['خطاب التقديم', 'السيرة الذاتية', 'الشهادة'], 'خطاب التقديم', 'خطاب التقديم.'],
  ['« die Qualifikation » bedeutet:', ['المؤهل', 'الوظيفة', 'الشهادة'], 'المؤهل', 'المؤهل.']
]),

L(33, 'Formelle Beschwerden', [
  ['die Beschwerde', 'الشكوى'], ['sich beschweren', 'يشتكي'], ['der Mangel', 'العيب'], ['der Schaden', 'الضرر'],
  ['die Erstattung', 'الاسترداد'], ['die Frist', 'الموعد النهائي'], ['der Anspruch', 'الحق'], ['die Haftung', 'المسؤولية']
], [
  ['أريد تقديم شكوى.', 'Ich möchte eine Beschwerde einlegen.'],
  ['هذا عيب في المنتج.', 'Das ist ein Mangel am Produkt.'],
  ['أطلب استرداد المبلغ.', 'Ich fordere eine Erstattung.'],
  ['لديك حق في التعويض.', 'Sie haben Anspruch auf Entschädigung.']
], [
  ['Ich möchte eine ___ einlegen.', ['Beschwerde', 'Anfrage', 'Erstattung'], 'Beschwerde', 'الشكوى.'],
  ['Das ist ein ___ am Produkt.', ['Mangel', 'Schaden', 'Anspruch'], 'Mangel', 'العيب.'],
  ['« die Erstattung » bedeutet:', ['الاسترداد', 'الشكوى', 'الحق'], 'الاسترداد', 'الاسترداد.'],
  ['« der Anspruch » bedeutet:', ['الحق', 'المسؤولية', 'العيب'], 'الحق', 'الحق.']
]),

L(34, 'Formelle Anträge und Genehmigungen', [
  ['der Antrag', 'الطلب'], ['beantragen', 'يطلب'], ['die Genehmigung', 'الموافقة'], ['die Ablehnung', 'الرفض'],
  ['die Bewilligung', 'المنح'], ['die Auflage', 'الشرط'], ['die Frist', 'الموعد'], ['der Bescheid', 'الإشعار']
], [
  ['أقدم طلباً.', 'Ich stelle einen Antrag.'],
  ['أطلب الموافقة.', 'Ich beantrage die Genehmigung.'],
  ['تم رفض الطلب.', 'Der Antrag wurde abgelehnt.'],
  ['تلقيت الإشعار.', 'Ich habe den Bescheid erhalten.']
], [
  ['Ich ___ einen Antrag.', ['stelle', 'mache', 'gebe'], 'stelle', 'Einen Antrag stellen.'],
  ['Ich ___ die Genehmigung.', ['beantrage', 'bewillige', 'erteile'], 'beantrage', 'Beantragen.'],
  ['« die Ablehnung » bedeutet:', ['الرفض', 'الموافقة', 'الطلب'], 'الرفض', 'الرفض.'],
  ['« der Bescheid » bedeutet:', ['الإشعار', 'الطلب', 'الموافقة'], 'الإشعار', 'الإشعار.']
]),

L(35, 'Rechtliche Sprache', [
  ['das Gesetz', 'القانون'], ['die Vorschrift', 'اللائحة'], ['die Verordnung', 'المرسوم'], ['der Paragraph', 'المادة'],
  ['der Vertrag', 'العقد'], ['die Klausel', 'البند'], ['die Haftung', 'المسؤولية'], ['die Frist', 'الموعد']
], [
  ['القانون واضح.', 'Das Gesetz ist klar.'],
  ['هذه المادة مهمة.', 'Dieser Paragraph ist wichtig.'],
  ['العقد يحتوي على بند خاص.', 'Der Vertrag enthält eine besondere Klausel.'],
  ['يجب الالتزام بالموعد.', 'Die Frist muss eingehalten werden.']
], [
  ['Das ___ ist klar.', ['Gesetz', 'Paragraph', 'Vertrag'], 'Gesetz', 'القانون.'],
  ['Dieser ___ ist wichtig.', ['Paragraph', 'Vertrag', 'Klausel'], 'Paragraph', 'المادة.'],
  ['« die Haftung » bedeutet:', ['المسؤولية', 'الموعد', 'العقد'], 'المسؤولية', 'المسؤولية.'],
  ['« die Klausel » bedeutet:', ['البند', 'المادة', 'القانون'], 'البند', 'البند.']
]),

L(36, 'Wirtschaft und Finanzen (C1)', [
  ['die Wirtschaft', 'الاقتصاد'], ['der Markt', 'السوق'], ['das Angebot', 'العرض'], ['die Nachfrage', 'الطلب'],
  ['die Inflation', 'التضخم'], ['das Wachstum', 'النمو'], ['die Investition', 'الاستثمار'], ['der Gewinn', 'الربح']
], [
  ['الاقتصاد ينمو.', 'Die Wirtschaft wächst.'],
  ['العرض والطلب مهمان.', 'Angebot und Nachfrage sind wichtig.'],
  ['التضخم ارتفع.', 'Die Inflation ist gestiegen.'],
  ['الاستثمار مهم.', 'Die Investition ist wichtig.']
], [
  ['Die ___ wächst.', ['Wirtschaft', 'Angebot', 'Inflation'], 'Wirtschaft', 'الاقتصاد.'],
  ['Angebot und ___ sind wichtig.', ['Nachfrage', 'Inflation', 'Wachstum'], 'Nachfrage', 'الطلب.'],
  ['« die Investition » bedeutet:', ['الاستثمار', 'الربح', 'النمو'], 'الاستثمار', 'الاستثمار.'],
  ['« der Gewinn » bedeutet:', ['الربح', 'الخسارة', 'الاستثمار'], 'الربح', 'الربح.']
]),

L(37, 'Unternehmen und Management (C1)', [
  ['das Unternehmen', 'الشركة'], ['die Abteilung', 'القسم'], ['der Vorstand', 'مجلس الإدارة'], ['die Strategie', 'الاستراتيجية'],
  ['die Entscheidung', 'القرار'], ['das Ziel', 'الهدف'], ['die Verantwortung', 'المسؤولية'], ['die Zusammenarbeit', 'التعاون']
], [
  ['الشركة كبيرة.', 'Das Unternehmen ist groß.'],
  ['مجلس الإدارة قرر.', 'Der Vorstand hat entschieden.'],
  ['الاستراتيجية واضحة.', 'Die Strategie ist klar.'],
  ['التعاون مهم.', 'Die Zusammenarbeit ist wichtig.']
], [
  ['Das ___ ist groß.', ['Unternehmen', 'Abteilung', 'Vorstand'], 'Unternehmen', 'الشركة.'],
  ['Der ___ hat entschieden.', ['Vorstand', 'Abteilung', 'Strategie'], 'Vorstand', 'مجلس الإدارة.'],
  ['« die Zusammenarbeit » bedeutet:', ['التعاون', 'المسؤولية', 'الاستراتيجية'], 'التعاون', 'التعاون.'],
  ['« die Verantwortung » bedeutet:', ['المسؤولية', 'القرار', 'الهدف'], 'المسؤولية', 'المسؤولية.']
]),

L(38, 'Marketing und Werbung (C1)', [
  ['die Werbung', 'الإعلان'], ['die Kampagne', 'الحملة'], ['der Slogan', 'الشعار'], ['die Zielgruppe', 'الجمهور المستهدف'],
  ['die Marke', 'الماركة'], ['das Image', 'الصورة'], ['der Wettbewerb', 'المنافسة'], ['der Umsatz', 'المبيعات']
], [
  ['الحملة الإعلانية ناجحة.', 'Die Werbekampagne ist erfolgreich.'],
  ['الجمهور المستهدف شباب.', 'Die Zielgruppe sind junge Leute.'],
  ['الماركة مشهورة.', 'Die Marke ist bekannt.'],
  ['المبيعات ارتفعت.', 'Der Umsatz ist gestiegen.']
], [
  ['Die ___ ist erfolgreich.', ['Werbekampagne', 'Zielgruppe', 'Marke'], 'Werbekampagne', 'الحملة الإعلانية.'],
  ['Die ___ sind junge Leute.', ['Zielgruppe', 'Marke', 'Umsatz'], 'Zielgruppe', 'الجمهور المستهدف.'],
  ['« der Wettbewerb » bedeutet:', ['المنافسة', 'المبيعات', 'الصورة'], 'المنافسة', 'المنافسة.'],
  ['« das Image » bedeutet:', ['الصورة', 'الماركة', 'الشعار'], 'الصورة', 'الصورة.']
]),

L(39, 'Politik und Gesellschaft (C1)', [
  ['die Regierung', 'الحكومة'], ['die Wahl', 'الانتخابات'], ['das Parlament', 'البرلمان'], ['die Demokratie', 'الديمقراطية'],
  ['die Gesellschaft', 'المجتمع'], ['die Politik', 'السياسة'], ['der Bürger', 'المواطن'], ['die Partei', 'الحزب']
], [
  ['الحكومة أعلنت سياسة جديدة.', 'Die Regierung hat eine neue Politik angekündigt.'],
  ['الانتخابات الشهر القادم.', 'Die Wahl ist nächsten Monat.'],
  ['البرلمان مناقش.', 'Das Parlament diskutiert.'],
  ['المواطنون يصوتون.', 'Die Bürger wählen.']
], [
  ['Die ___ hat eine neue Politik angekündigt.', ['Regierung', 'Wahl', 'Partei'], 'Regierung', 'الحكومة.'],
  ['Die ___ ist nächsten Monat.', ['Wahl', 'Partei', 'Politik'], 'Wahl', 'الانتخابات.'],
  ['« das Parlament » bedeutet:', ['البرلمان', 'الحكومة', 'الحزب'], 'البرلمان', 'البرلمان.'],
  ['« die Demokratie » bedeutet:', ['الديمقراطية', 'السياسة', 'المواطن'], 'الديمقراطية', 'الديمقراطية.']
]),

L(40, 'Internationale Beziehungen (C1)', [
  ['die Beziehung', 'العلاقة'], ['die Diplomatie', 'الدبلوماسية'], ['der Vertrag', 'المعاهدة'], ['die Verhandlung', 'التفاوض'],
  ['das Abkommen', 'الاتفاق'], ['die Allianz', 'التحالف'], ['der Konflikt', 'الصراع'], ['die Vermittlung', 'الوساطة']
], [
  ['العلاقات الدولية مهمة.', 'Die internationalen Beziehungen sind wichtig.'],
  ['الدبلوماسية ضرورية.', 'Die Diplomatie ist notwendig.'],
  ['وقعنا اتفاقاً.', 'Wir haben ein Abkommen unterzeichnet.'],
  ['نحتاج إلى وساطة.', 'Wir brauchen eine Vermittlung.']
], [
  ['Die internationalen ___ sind wichtig.', ['Beziehungen', 'Verhandlungen', 'Konflikte'], 'Beziehungen', 'العلاقات.'],
  ['Die ___ ist notwendig.', ['Diplomatie', 'Allianz', 'Vermittlung'], 'Diplomatie', 'الدبلوماسية.'],
  ['« das Abkommen » bedeutet:', ['الاتفاق', 'المعاهدة', 'التحالف'], 'الاتفاق', 'الاتفاق.'],
  ['« die Vermittlung » bedeutet:', ['الوساطة', 'التفاوض', 'التحالف'], 'الوساطة', 'الوساطة.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_C1.push(

L(41, 'Umwelt und Nachhaltigkeit (C1)', [
  ['die Nachhaltigkeit', 'الاستدامة'], ['der Klimawandel', 'تغير المناخ'], ['die Emission', 'الانبعاث'], ['die Ressource', 'المورد'],
  ['der Umweltschutz', 'حماية البيئة'], ['die erneuerbare Energie', 'الطاقة المتجددة'], ['der Fußabdruck', 'البصمة'], ['die Artenvielfalt', 'التنوع الحيوي']
], [
  ['الاستدامة مهمة.', 'Die Nachhaltigkeit ist wichtig.'],
  ['تغير المناخ مشكلة.', 'Der Klimawandel ist ein Problem.'],
  ['يجب تقليل الانبعاثات.', 'Die Emissionen müssen reduziert werden.'],
  ['حماية البيئة ضرورية.', 'Der Umweltschutz ist notwendig.']
], [
  ['Welcher Ausdruck passt im fachlichen Kontext «Umwelt und Nachhaltigkeit (C1)» zu «Die ___ ist wichtig.»?', ['Nachhaltigkeit', 'Emission', 'Ressource'], 'Nachhaltigkeit', 'الاستدامة.'],
  ['Der ___ ist ein Problem.', ['Klimawandel', 'Fußabdruck', 'Ressource'], 'Klimawandel', 'تغير المناخ.'],
  ['« der Umweltschutz » bedeutet:', ['حماية البيئة', 'الاستدامة', 'التنوع الحيوي'], 'حماية البيئة', 'حماية البيئة.'],
  ['« die Artenvielfalt » bedeutet:', ['التنوع الحيوي', 'الموارد', 'الطاقة المتجددة'], 'التنوع الحيوي', 'التنوع الحيوي.']
]),

L(42, 'Energie und Technik (C1)', [
  ['die Energie', 'الطاقة'], ['die Solarenergie', 'الطاقة الشمسية'], ['die Windkraft', 'طاقة الرياح'], ['der Strom', 'الكهرباء'],
  ['die Technik', 'التقنية'], ['die Innovation', 'الابتكار'], ['das Verfahren', 'الإجراء'], ['die Anlage', 'المحطة']
], [
  ['الطاقة الشمسية نظيفة.', 'Solarenergie ist sauber.'],
  ['طاقة الرياح متجددة.', 'Windkraft ist erneuerbar.'],
  ['الابتكار مهم.', 'Die Innovation ist wichtig.'],
  ['الإجراء فعّال.', 'Das Verfahren ist effektiv.']
], [
  ['___ ist sauber.', ['Solarenergie', 'Strom', 'Anlage'], 'Solarenergie', 'الطاقة الشمسية.'],
  ['___ ist erneuerbar.', ['Windkraft', 'Strom', 'Technik'], 'Windkraft', 'طاقة الرياح.'],
  ['« das Verfahren » bedeutet:', ['الإجراء', 'المحطة', 'الابتكار'], 'الإجراء', 'الإجراء.'],
  ['« die Anlage » bedeutet:', ['المحطة', 'الإجراء', 'الطاقة'], 'المحطة', 'المحطة.']
]),

L(43, 'Technologie und KI (C1)', [
  ['die künstliche Intelligenz', 'الذكاء الاصطناعي'], ['der Algorithmus', 'الخوارزمية'], ['die Automatisierung', 'الأتمتة'], ['die Daten', 'البيانات'],
  ['der Datenschutz', 'حماية البيانات'], ['die Software', 'البرمجيات'], ['die Schnittstelle', 'الواجهة'], ['das System', 'النظام']
], [
  ['الذكاء الاصطناعي يتطور بسرعة.', 'Die künstliche Intelligenz entwickelt sich schnell.'],
  ['الخوارزمية تحلل البيانات.', 'Der Algorithmus analysiert die Daten.'],
  ['الأتمتة توفر الوقت.', 'Die Automatisierung spart Zeit.'],
  ['حماية البيانات مهمة.', 'Der Datenschutz ist wichtig.']
], [
  ['Die ___ entwickelt sich schnell.', ['künstliche Intelligenz', 'Daten', 'Software'], 'künstliche Intelligenz', 'الذكاء الاصطناعي.'],
  ['Der ___ analysiert die Daten.', ['Algorithmus', 'Datenschutz', 'Schnittstelle'], 'Algorithmus', 'الخوارزمية.'],
  ['« der Datenschutz » bedeutet:', ['حماية البيانات', 'البيانات', 'البرمجيات'], 'حماية البيانات', 'حماية البيانات.'],
  ['« die Schnittstelle » bedeutet:', ['الواجهة', 'النظام', 'البرمجيات'], 'الواجهة', 'الواجهة.']
]),

L(44, 'Medien und Kommunikation (C1)', [
  ['die Medien', 'الإعلام'], ['die Öffentlichkeit', 'الرأي العام'], ['die Nachricht', 'الخبر'], ['die Berichterstattung', 'التغطية'],
  ['die Quelle', 'المصدر'], ['die Meinung', 'الرأي'], ['die Information', 'المعلومة'], ['die Presse', 'الصحافة']
], [
  ['الإعلام مهم.', 'Die Medien sind wichtig.'],
  ['التغطية شاملة.', 'Die Berichterstattung ist umfassend.'],
  ['المصدر موثوق.', 'Die Quelle ist zuverlässig.'],
  ['الصحافة حرة.', 'Die Presse ist frei.']
], [
  ['Die ___ sind wichtig.', ['Medien', 'Nachricht', 'Quelle'], 'Medien', 'الإعلام.'],
  ['Die ___ ist umfassend.', ['Berichterstattung', 'Meinung', 'Presse'], 'Berichterstattung', 'التغطية.'],
  ['« die Öffentlichkeit » bedeutet:', ['الرأي العام', 'الإعلام', 'المعلومة'], 'الرأي العام', 'الرأي العام.'],
  ['« die Presse » bedeutet:', ['الصحافة', 'الإعلام', 'المصدر'], 'الصحافة', 'الصحافة.']
]),

L(45, 'Kultur und Gesellschaft (C1)', [
  ['die Kultur', 'الثقافة'], ['die Gesellschaft', 'المجتمع'], ['die Tradition', 'التقليد'], ['die Identität', 'الهوية'],
  ['die Vielfalt', 'التنوع'], ['die Integration', 'الاندماج'], ['die Toleranz', 'التسامح'], ['das Erbe', 'التراث']
], [
  ['الثقافة غنية.', 'Die Kultur ist reich.'],
  ['التقاليد مهمة.', 'Die Traditionen sind wichtig.'],
  ['الهوية مهمة.', 'Die Identität ist wichtig.'],
  ['التسامح ضروري.', 'Die Toleranz ist notwendig.']
], [
  ['Die ___ ist reich.', ['Kultur', 'Tradition', 'Identität'], 'Kultur', 'الثقافة.'],
  ['Bezogen auf «Kultur und Gesellschaft (C1)»: Welche Form passt in «Die ___ sind wichtig.»?', ['Traditionen', 'Kultur', 'Toleranz'], 'Traditionen', 'التقاليد.'],
  ['« die Vielfalt » bedeutet:', ['التنوع', 'التسامح', 'الاندماج'], 'التنوع', 'التنوع.'],
  ['« das Erbe » bedeutet:', ['التراث', 'الهوية', 'التقاليد'], 'التراث', 'التراث.']
]),

L(46, 'Literatur und Sprache (C1)', [
  ['die Literatur', 'الأدب'], ['der Roman', 'الرواية'], ['der Autor', 'المؤلف'], ['die Erzählung', 'القصة'],
  ['die Sprache', 'اللغة'], ['der Stil', 'الأسلوب'], ['die Metapher', 'الاستعارة'], ['die Bedeutung', 'المعنى']
], [
  ['الأدب مهم.', 'Die Literatur ist wichtig.'],
  ['المؤلف مشهور.', 'Der Autor ist berühmt.'],
  ['الأسلوب جميل.', 'Der Stil ist schön.'],
  ['المعنى واضح.', 'Die Bedeutung ist klar.']
], [
  ['Für «Literatur und Sprache (C1)»: Welche Ergänzung macht «Die ___ ist wichtig.» grammatisch und inhaltlich korrekt?', ['Literatur', 'Sprache', 'Bedeutung'], 'Literatur', 'الأدب.'],
  ['Der ___ ist berühmt.', ['Autor', 'Roman', 'Stil'], 'Autor', 'المؤلف.'],
  ['« die Metapher » bedeutet:', ['الاستعارة', 'الأسلوب', 'المعنى'], 'الاستعارة', 'الاستعارة.'],
  ['« die Erzählung » bedeutet:', ['القصة', 'الرواية', 'الأدب'], 'القصة', 'القصة.']
]),

L(47, 'Kunst und Musik (C1)', [
  ['die Kunst', 'الفن'], ['das Werk', 'العمل'], ['die Ausstellung', 'المعرض'], ['die Galerie', 'صالة العرض'],
  ['die Musik', 'الموسيقى'], ['das Konzert', 'الحفل'], ['der Künstler', 'الفنان'], ['das Meisterwerk', 'التحفة']
], [
  ['الفن مهم.', 'Die Kunst ist wichtig.'],
  ['المعرض مثير.', 'Die Ausstellung ist interessant.'],
  ['الفنان مشهور.', 'Der Künstler ist berühmt.'],
  ['هذا العمل تحفة.', 'Dieses Werk ist ein Meisterwerk.']
], [
  ['Im Themenfeld «Kunst und Musik (C1)»: Welche Ergänzung vervollständigt «Die ___ ist wichtig.» sinnvoll?', ['Kunst', 'Musik', 'Ausstellung'], 'Kunst', 'الفن.'],
  ['Die ___ ist interessant.', ['Ausstellung', 'Galerie', 'Musik'], 'Ausstellung', 'المعرض.'],
  ['« das Meisterwerk » bedeutet:', ['التحفة', 'العمل', 'الفنان'], 'التحفة', 'التحفة.'],
  ['« der Künstler » bedeutet:', ['الفنان', 'المعرض', 'العمل'], 'الفنان', 'الفنان.']
]),

L(48, 'Philosophie und Ethik (C1)', [
  ['die Philosophie', 'الفلسفة'], ['die Ethik', 'الأخلاق'], ['der Wert', 'القيمة'], ['das Prinzip', 'المبدأ'],
  ['die Freiheit', 'الحرية'], ['die Wahrheit', 'الحقيقة'], ['die Vernunft', 'العقل'], ['die Verantwortung', 'المسؤولية']
], [
  ['الفلسفة مهمة.', 'Die Philosophie ist wichtig.'],
  ['الأخلاق ضرورية.', 'Die Ethik ist notwendig.'],
  ['الحرية أساسية.', 'Die Freiheit ist essenziell.'],
  ['الحقيقة مهمة.', 'Die Wahrheit ist wichtig.']
], [
  ['Bezogen auf «Philosophie und Ethik (C1)»: Welche Form passt in «Die ___ ist wichtig.»?', ['Philosophie', 'Freiheit', 'Wahrheit'], 'Philosophie', 'الفلسفة.'],
  ['Bezogen auf «Philosophie und Ethik (C1)»: Welche Form passt in «Die ___ ist notwendig.»?', ['Ethik', 'Freiheit', 'Vernunft'], 'Ethik', 'الأخلاق.'],
  ['« der Wert » bedeutet:', ['القيمة', 'المبدأ', 'الحرية'], 'القيمة', 'القيمة.'],
  ['« die Vernunft » bedeutet:', ['العقل', 'الحقيقة', 'الفلسفة'], 'العقل', 'العقل.']
]),

L(49, 'Geschichte und Vergangenheit (C1)', [
  ['die Geschichte', 'التاريخ'], ['das Ereignis', 'الحدث'], ['die Epoche', 'العصر'], ['die Revolution', 'الثورة'],
  ['das Reich', 'الإمبراطورية'], ['die Zivilisation', 'الحضارة'], ['das Jahrhundert', 'القرن'], ['die Archäologie', 'علم الآثار']
], [
  ['التاريخ مهم.', 'Die Geschichte ist wichtig.'],
  ['الثورة غيرت العالم.', 'Die Revolution veränderte die Welt.'],
  ['الإمبراطورية كبيرة.', 'Das Reich war groß.'],
  ['علم الآثار يكتشف الماضي.', 'Die Archäologie entdeckt die Vergangenheit.']
], [
  ['Welcher Ausdruck passt im fachlichen Kontext «Geschichte und Vergangenheit (C1)» zu «Die ___ ist wichtig.»?', ['Geschichte', 'Epoche', 'Revolution'], 'Geschichte', 'التاريخ.'],
  ['Die ___ veränderte die Welt.', ['Revolution', 'Geschichte', 'Zivilisation'], 'Revolution', 'الثورة.'],
  ['« das Reich » bedeutet:', ['الإمبراطورية', 'الثورة', 'القرن'], 'الإمبراطورية', 'الإمبراطورية.'],
  ['« die Archäologie » bedeutet:', ['علم الآثار', 'الحضارة', 'التاريخ'], 'علم الآثار', 'علم الآثار.']
]),

L(50, 'Pädagogik und Bildung (C1)', [
  ['die Bildung', 'التعليم'], ['die Erziehung', 'التربية'], ['der Lehrplan', 'المنهج'], ['die Didaktik', 'علم التدريس'],
  ['die Prüfung', 'الاختبار'], ['der Abschluss', 'الشهادة'], ['die Universität', 'الجامعة'], ['die Forschung', 'البحث']
], [
  ['التعليم مهم.', 'Die Bildung ist wichtig.'],
  ['التربية ضرورية.', 'Die Erziehung ist notwendig.'],
  ['المنهج صعب.', 'Der Lehrplan ist schwierig.'],
  ['الجامعة كبيرة.', 'Die Universität ist groß.']
], [
  ['Für «Pädagogik und Bildung (C1)»: Welche Ergänzung macht «Die ___ ist wichtig.» grammatisch und inhaltlich korrekt?', ['Bildung', 'Erziehung', 'Prüfung'], 'Bildung', 'التعليم.'],
  ['Welcher Ausdruck passt im fachlichen Kontext «Pädagogik und Bildung (C1)» zu «Die ___ ist notwendig.»?', ['Erziehung', 'Bildung', 'Universität'], 'Erziehung', 'التربية.'],
  ['« die Didaktik » bedeutet:', ['علم التدريس', 'التعليم', 'المنهج'], 'علم التدريس', 'علم التدريس.'],
  ['« der Abschluss » bedeutet:', ['الشهادة', 'الاختبار', 'المنهج'], 'الشهادة', 'الشهادة.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_C1.push(

L(51, 'Medizin und Gesundheit (C1)', [
  ['die Medizin', 'الطب'], ['die Diagnose', 'التشخيص'], ['die Therapie', 'العلاج'], ['die Krankheit', 'المرض'],
  ['die Prävention', 'الوقاية'], ['die Impfung', 'التلقيح'], ['die Epidemie', 'الوباء'], ['die Prognose', 'الإنذار']
], [
  ['التشخيص مبكر.', 'Die Ärztin stellte früh die Diagnose.'],
  ['العلاج فعال.', 'Die Therapie ist wirksam.'],
  ['الوقاية مهمة.', 'Die Prävention ist wichtig.'],
  ['الوباء انتشر.', 'Die Epidemie hat sich ausgebreitet.']
], [
  ['Die ___ ist früh.', ['Diagnose', 'Therapie', 'Prognose'], 'Diagnose', 'التشخيص.'],
  ['Die ___ ist wirksam.', ['Therapie', 'Diagnose', 'Prävention'], 'Therapie', 'العلاج.'],
  ['« die Prävention » bedeutet:', ['الوقاية', 'العلاج', 'التشخيص'], 'الوقاية', 'الوقاية.'],
  ['« die Impfung » bedeutet:', ['التلقيح', 'العلاج', 'الوقاية'], 'التلقيح', 'التلقيح.']
]),

L(52, 'Psychologie und Psyche (C1)', [
  ['die Psyche', 'النفس'], ['das Verhalten', 'السلوك'], ['das Gefühl', 'الشعور'], ['die Wahrnehmung', 'الإدراك'],
  ['die Kognition', 'الإدراك'], ['die Emotion', 'العاطفة'], ['die Angst', 'الخوف'], ['die Störung', 'الاضطراب']
], [
  ['النفس مهمة.', 'Die Psyche ist wichtig.'],
  ['السلوك معقد.', 'Das Verhalten ist komplex.'],
  ['الشعور مهم.', 'Das Gefühl ist wichtig.'],
  ['الإدراك مهم.', 'Die Wahrnehmung ist wichtig.']
], [
  ['Im Themenfeld «Psychologie und Psyche (C1)»: Welche Ergänzung vervollständigt «Die ___ ist wichtig.» sinnvoll?', ['Psyche', 'Emotion', 'Angst'], 'Psyche', 'النفس.'],
  ['Das ___ ist komplex.', ['Verhalten', 'Gefühl', 'Kognition'], 'Verhalten', 'السلوك.'],
  ['« die Wahrnehmung » bedeutet:', ['الإدراك', 'الشعور', 'السلوك'], 'الإدراك', 'الإدراك.'],
  ['« die Störung » bedeutet:', ['الاضطراب', 'الشعور', 'الإدراك'], 'الاضطراب', 'الاضطراب.']
]),

L(53, 'Soziologie und Gesellschaft (C1)', [
  ['die Gesellschaft', 'المجتمع'], ['die Schicht', 'الطبقة'], ['die Gruppe', 'المجموعة'], ['die Norm', 'المعيار'],
  ['die Rolle', 'الدور'], ['die Institution', 'المؤسسة'], ['der Wandel', 'التحول'], ['die Ungleichheit', 'عدم المساواة']
], [
  ['المجتمع يتغير.', 'Die Gesellschaft verändert sich.'],
  ['الطبقة الاجتماعية مهمة.', 'Die Schicht ist wichtig.'],
  ['المعايير مهمة.', 'Die Normen sind wichtig.'],
  ['المؤسسة قوية.', 'Die Institution ist stark.']
], [
  ['Die ___ verändert sich.', ['Gesellschaft', 'Schicht', 'Rolle'], 'Gesellschaft', 'المجتمع.'],
  ['Welcher Ausdruck passt im fachlichen Kontext «Soziologie und Gesellschaft (C1)» zu «Die ___ sind wichtig.»?', ['Normen', 'Rolle', 'Institution'], 'Normen', 'المعايير.'],
  ['« die Schicht » bedeutet:', ['الطبقة', 'المجموعة', 'المؤسسة'], 'الطبقة', 'الطبقة.'],
  ['« die Ungleichheit » bedeutet:', ['عدم المساواة', 'التحول', 'الدور'], 'عدم المساواة', 'عدم المساواة.']
]),

L(54, 'Wirtschaftspolitik (C1)', [
  ['die Wirtschaftspolitik', 'السياسة الاقتصادية'], ['die Steuer', 'الضريبة'], ['der Haushalt', 'الميزانية'], ['die Schulden', 'الديون'],
  ['der Etat', 'الموازنة'], ['die Subvention', 'الدعم'], ['die Reform', 'الإصلاح'], ['die Krise', 'الأزمة']
], [
  ['السياسة الاقتصادية مهمة.', 'Die Wirtschaftspolitik ist wichtig.'],
  ['الضرائب مرتفعة.', 'Die Steuern sind hoch.'],
  ['الميزانية متوازنة.', 'Der Haushalt ist ausgeglichen.'],
  ['الأزمة خطيرة.', 'Die Krise ist ernst.']
], [
  ['Bezogen auf «Wirtschaftspolitik (C1)»: Welche Form passt in «Die ___ ist wichtig.»?', ['Wirtschaftspolitik', 'Steuer', 'Krise'], 'Wirtschaftspolitik', 'السياسة الاقتصادية.'],
  ['Die ___ sind hoch.', ['Steuern', 'Haushalt', 'Reform'], 'Steuern', 'الضرائب.'],
  ['« die Subvention » bedeutet:', ['الدعم', 'الضريبة', 'الإصلاح'], 'الدعم', 'الدعم.'],
  ['« die Krise » bedeutet:', ['الأزمة', 'الإصلاح', 'الديون'], 'الأزمة', 'الأزمة.']
]),

L(55, 'Arbeitsmarkt und Beruf (C1)', [
  ['der Arbeitsmarkt', 'سوق العمل'], ['die Qualifikation', 'المؤهل'], ['die Kompetenz', 'الكفاءة'], ['die Stelle', 'الوظيفة'],
  ['die Bewerbung', 'الطلب'], ['das Vorstellungsgespräch', 'المقابلة'], ['der Vertrag', 'العقد'], ['die Kündigung', 'الاستقالة']
], [
  ['سوق العمل يتغير.', 'Der Arbeitsmarkt verändert sich.'],
  ['المؤهلات مهمة.', 'Die Qualifikationen sind wichtig.'],
  ['الوظيفة مناسبة.', 'Die Stelle ist geeignet.'],
  ['المقابلة غداً.', 'Das Vorstellungsgespräch ist morgen.']
], [
  ['Der ___ verändert sich.', ['Arbeitsmarkt', 'Vertrag', 'Kündigung'], 'Arbeitsmarkt', 'سوق العمل.'],
  ['Für «Arbeitsmarkt und Beruf (C1)»: Welche Ergänzung macht «Die ___ sind wichtig.» grammatisch und inhaltlich korrekt?', ['Qualifikationen', 'Stelle', 'Bewerbung'], 'Qualifikationen', 'المؤهلات.'],
  ['« die Kompetenz » bedeutet:', ['الكفاءة', 'الوظيفة', 'المؤهل'], 'الكفاءة', 'الكفاءة.'],
  ['« die Kündigung » bedeutet:', ['الاستقالة', 'الوظيفة', 'العقد'], 'الاستقالة', 'الاستقالة.']
]),

L(56, 'Innovation und Forschung (C1)', [
  ['die Innovation', 'الابتكار'], ['die Erfindung', 'الاختراع'], ['der Fortschritt', 'التقدم'], ['der Durchbruch', 'الاختراق'],
  ['das Patent', 'براءة الاختراع'], ['der Prototyp', 'النموذج الأولي'], ['die Entwicklung', 'التطوير'], ['die Forschung', 'البحث']
], [
  ['طوّر فريق البحث إجراءً جديداً لتحليل البيانات.', 'Die Forschungsgruppe entwickelte ein neuartiges Verfahren zur Datenauswertung.'],
  ['الاختراع مذهل.', 'Die Erfindung ist erstaunlich.'],
  ['التقدم سريع.', 'Der Fortschritt ist schnell.'],
  ['الاختراق مهم.', 'Der Durchbruch ist wichtig.']
], [
  ['Welcher Ausdruck passt im fachlichen Kontext «Innovation und Forschung (C1)» zu «Die ___ ist wichtig.»?', ['Innovation', 'Erfindung', 'Patent'], 'Innovation', 'الابتكار.'],
  ['Die ___ ist erstaunlich.', ['Erfindung', 'Innovation', 'Entwicklung'], 'Erfindung', 'الاختراع.'],
  ['« der Durchbruch » bedeutet:', ['الاختراق', 'التقدم', 'الابتكار'], 'الاختراق', 'الاختراق.'],
  ['« das Patent » bedeutet:', ['براءة الاختراع', 'الاختراع', 'النموذج الأولي'], 'براءة الاختراع', 'براءة الاختراع.']
]),

L(57, 'Klima und Wetter (C1)', [
  ['das Klima', 'المناخ'], ['das Wetter', 'الطقس'], ['die Temperatur', 'درجة الحرارة'], ['der Niederschlag', 'التساقط'],
  ['die Dürre', 'الجفاف'], ['die Überschwemmung', 'الفيضان'], ['der Sturm', 'العاصفة'], ['die Erwärmung', 'الاحتباس']
], [
  ['المناخ يتغير.', 'Das Klima verändert sich.'],
  ['الطقس جميل.', 'Das Wetter ist schön.'],
  ['درجة الحرارة مرتفعة.', 'Die Temperatur ist hoch.'],
  ['الجفاف مشكلة.', 'Die Dürre ist ein Problem.']
], [
  ['Das ___ verändert sich.', ['Klima', 'Wetter', 'Temperatur'], 'Klima', 'المناخ.'],
  ['Das ___ ist schön.', ['Wetter', 'Klima', 'Sturm'], 'Wetter', 'الطقس.'],
  ['« die Dürre » bedeutet:', ['الجفاف', 'الفيضان', 'العاصفة'], 'الجفاف', 'الجفاف.'],
  ['« die Überschwemmung » bedeutet:', ['الفيضان', 'الجفاف', 'التساقط'], 'الفيضان', 'الفيضان.']
]),

L(58, 'Globalisierung (C1)', [
  ['die Globalisierung', 'العولمة'], ['der Handel', 'التجارة'], ['die Vernetzung', 'الترابط'], ['der Austausch', 'التبادل'],
  ['die Mobilität', 'التنقل'], ['die Kultur', 'الثقافة'], ['die Wirtschaft', 'الاقتصاد'], ['die Abhängigkeit', 'الاعتماد']
], [
  ['العولمة مهمة.', 'Die Globalisierung ist wichtig.'],
  ['التجارة عالمية.', 'Der Handel ist global.'],
  ['الترابط مهم.', 'Die Vernetzung ist wichtig.'],
  ['التبادل الثقافي مهم.', 'Der kulturelle Austausch ist wichtig.']
], [
  ['Für «Globalisierung (C1)»: Welche Ergänzung macht «Die ___ ist wichtig.» grammatisch und inhaltlich korrekt?', ['Globalisierung', 'Handel', 'Kultur'], 'Globalisierung', 'العولمة.'],
  ['Der ___ ist global.', ['Handel', 'Austausch', 'Wirtschaft'], 'Handel', 'التجارة.'],
  ['« die Vernetzung » bedeutet:', ['الترابط', 'التبادل', 'التنقل'], 'الترابط', 'الترابط.'],
  ['« die Abhängigkeit » bedeutet:', ['الاعتماد', 'التبادل', 'التنقل'], 'الاعتماد', 'الاعتماد.']
]),

L(59, 'Demokratie und Recht (C1)', [
  ['die Demokratie', 'الديمقراطية'], ['das Recht', 'الحق'], ['die Freiheit', 'الحرية'], ['die Gleichheit', 'المساواة'],
  ['die Gerechtigkeit', 'العدالة'], ['das Gesetz', 'القانون'], ['die Verfassung', 'الدستور'], ['das Gericht', 'المحكمة']
], [
  ['الديمقراطية مهمة.', 'Die Demokratie ist wichtig.'],
  ['الحقوق أساسية.', 'Die Rechte sind grundlegend.'],
  ['الحرية مهمة.', 'Die Freiheit ist wichtig.'],
  ['العدالة ضرورية.', 'Die Gerechtigkeit ist notwendig.']
], [
  ['Im Themenfeld «Demokratie und Recht (C1)»: Welche Ergänzung vervollständigt «Die ___ ist wichtig.» sinnvoll?', ['Demokratie', 'Freiheit', 'Gerechtigkeit'], 'Demokratie', 'الديمقراطية.'],
  ['Die ___ sind grundlegend.', ['Rechte', 'Gesetze', 'Gerichte'], 'Rechte', 'الحقوق.'],
  ['« die Verfassung » bedeutet:', ['الدستور', 'القانون', 'المحكمة'], 'الدستور', 'الدستور.'],
  ['« die Gerechtigkeit » bedeutet:', ['العدالة', 'المساواة', 'الحرية'], 'العدالة', 'العدالة.']
]),

L(60, 'Interkulturalität (C1)', [
  ['die Kultur', 'الثقافة'], ['die Identität', 'الهوية'], ['die Differenz', 'الاختلاف'], ['die Toleranz', 'التسامح'],
  ['die Integration', 'الاندماج'], ['die Vielfalt', 'التنوع'], ['der Dialog', 'الحوار'], ['die Begegnung', 'اللقاء']
], [
  ['الثقافات تختلف.', 'Die Kulturen unterscheiden sich.'],
  ['قد تسهم التعددية اللغوية في تشكيل الهوية الثقافية على المدى البعيد.', 'Mehrsprachigkeit kann die kulturelle Identitätsbildung nachhaltig prägen.'],
  ['الحوار ضروري.', 'Der Dialog ist notwendig.'],
  ['اللقاء مهم.', 'Die Begegnung ist wichtig.']
], [
  ['Die ___ unterscheiden sich.', ['Kulturen', 'Identitäten', 'Dialoge'], 'Kulturen', 'الثقافات.'],
  ['Bezogen auf «Interkulturalität (C1)»: Welche Form passt in «Die ___ ist wichtig.»?', ['Identität', 'Toleranz', 'Vielfalt'], 'Identität', 'الهوية.'],
  ['« die Differenz » bedeutet:', ['الاختلاف', 'الحوار', 'التنوع'], 'الاختلاف', 'الاختلاف.'],
  ['« die Begegnung » bedeutet:', ['اللقاء', 'الحوار', 'الاندماج'], 'اللقاء', 'اللقاء.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_C1.push(

L(61, 'Rhetorik und Stilistik', [
  ['die Rhetorik', 'البلاغة'], ['die Stilistik', 'الأسلوبية'], ['die Metapher', 'الاستعارة'], ['die Ironie', 'السخرية'],
  ['die Übertreibung', 'المبالغة'], ['der Vergleich', 'التشبيه'], ['die Anapher', 'التكرار'], ['der Kontrast', 'التناقض']
], [
  ['البلاغة فن.', 'Die Rhetorik ist eine Kunst.'],
  ['الاستعارة جميلة.', 'Die Metapher ist schön.'],
  ['السخرية واضحة.', 'Die Ironie ist klar.'],
  ['المبالغة مهمة.', 'Die Übertreibung ist wichtig.']
], [
  ['Die ___ ist eine Kunst.', ['Rhetorik', 'Metapher', 'Ironie'], 'Rhetorik', 'البلاغة.'],
  ['Die ___ ist schön.', ['Metapher', 'Ironie', 'Übertreibung'], 'Metapher', 'الاستعارة.'],
  ['« die Ironie » bedeutet:', ['السخرية', 'المبالغة', 'التشبيه'], 'السخرية', 'السخرية.'],
  ['« der Kontrast » bedeutet:', ['التناقض', 'التشبيه', 'التكرار'], 'التناقض', 'التناقض.']
]),

L(62, 'Argumentationstechniken (C1)', [
  ['die These', 'الأطروحة'], ['das Argument', 'الحجة'], ['der Beweis', 'الدليل'], ['das Beispiel', 'المثال'],
  ['das Gegenargument', 'الحجة المضادة'], ['die Widerlegung', 'الدحض'], ['die Schlussfolgerung', 'الخلاصة'], ['die Prämisse', 'المقدمة']
], [
  ['الأطروحة واضحة.', 'Die These ist klar.'],
  ['الحجة قوية.', 'Das Argument ist stark.'],
  ['الدليل قاطع.', 'Der Beweis ist überzeugend.'],
  ['تنبثق عن النتائج خلاصة دقيقة متعددة الجوانب.', 'Aus den Befunden ergibt sich eine differenzierte Schlussfolgerung.']
], [
  ['Die ___ ist klar.', ['These', 'Argument', 'Beweis'], 'These', 'الأطروحة.'],
  ['Das ___ ist stark.', ['Argument', 'These', 'Beispiel'], 'Argument', 'الحجة.'],
  ['Wie nennt man die sachliche Entkräftung einer These oder eines Arguments?', ['الدحض', 'الأطروحة', 'الحجة'], 'الدحض', 'الدحض.'],
  ['« die Prämisse » bedeutet:', ['المقدمة', 'الخلاصة', 'الدليل'], 'المقدمة', 'المقدمة.']
]),

L(63, 'Textanalyse und Interpretation (C1)', [
  ['die Analyse', 'التحليل'], ['die Interpretation', 'التفسير'], ['der Inhalt', 'المحتوى'], ['die Form', 'الشكل'],
  ['die Struktur', 'الهيكل'], ['die Aussage', 'المضمون'], ['die Absicht', 'القصد'], ['die Wirkung', 'الأثر']
], [
  ['التحليل مهم.', 'Die Analyse ist wichtig.'],
  ['التفسير ضروري.', 'Die Interpretation ist notwendig.'],
  ['المحتوى واضح.', 'Der Inhalt ist klar.'],
  ['الشكل مهم.', 'Die Form ist wichtig.']
], [
  ['Welcher Ausdruck passt im fachlichen Kontext «Textanalyse und Interpretation (C1)» zu «Die ___ ist wichtig.»?', ['Analyse', 'Interpretation', 'Form'], 'Analyse', 'التحليل.'],
  ['Für «Textanalyse und Interpretation (C1)»: Welche Ergänzung macht «Die ___ ist notwendig.» grammatisch und inhaltlich korrekt?', ['Interpretation', 'Analyse', 'Struktur'], 'Interpretation', 'التفسير.'],
  ['« die Aussage » bedeutet:', ['المضمون', 'الشكل', 'القصد'], 'المضمون', 'المضمون.'],
  ['« die Absicht » bedeutet:', ['القصد', 'الأثر', 'المحتوى'], 'القصد', 'القصد.']
]),

L(64, 'Fachsprache Wirtschaft', [
  ['der Umsatz', 'المبيعات'], ['der Gewinn', 'الربح'], ['der Verlust', 'الخسارة'], ['die Bilanz', 'الميزانية'],
  ['die Aktie', 'السهم'], ['der Kredit', 'القرض'], ['die Investition', 'الاستثمار'], ['der Zins', 'الفائدة']
], [
  ['المبيعات ارتفعت.', 'Die Umsätze haben sich im letzten Quartal deutlich erhöht.'],
  ['الربح كبير.', 'Der Gewinn übertraf die ursprüngliche Prognose.'],
  ['الخسارة صغيرة.', 'Der Verlust wurde durch Rücklagen ausgeglichen.'],
  ['القرض مهم.', 'Die Bank genehmigte den Kredit nach einer gründlichen Prüfung.']
], [
  ['Der ___ ist gestiegen.', ['Umsatz', 'Gewinn', 'Verlust'], 'Umsatz', 'المبيعات.'],
  ['Der ___ ist groß.', ['Gewinn', 'Verlust', 'Zins'], 'Gewinn', 'الربح.'],
  ['« die Bilanz » bedeutet:', ['الميزانية', 'المبيعات', 'الربح'], 'الميزانية', 'الميزانية.'],
  ['« die Aktie » bedeutet:', ['السهم', 'القرض', 'الفائدة'], 'السهم', 'السهم.']
]),

L(65, 'Fachsprache Recht', [
  ['das Gesetz', 'القانون'], ['die Vorschrift', 'اللائحة'], ['der Paragraph', 'المادة'], ['der Vertrag', 'العقد'],
  ['die Klausel', 'البند'], ['die Haftung', 'المسؤولية'], ['der Anspruch', 'الحق'], ['die Frist', 'الموعد']
], [
  ['القانون واضح.', 'Das Gesetz trat nach der Veröffentlichung im Amtsblatt in Kraft.'],
  ['اللائحة مهمة.', 'Die Vorschrift gilt für sämtliche zugelassenen Betriebe.'],
  ['العقد ملزم.', 'Der Vertrag ist bindend.'],
  ['الحق مهم.', 'Der Anspruch ist wichtig.']
], [
  ['Bezogen auf «Fachsprache Recht»: Welche Form passt in «Das ___ ist klar.»?', ['Gesetz', 'Paragraph', 'Vertrag'], 'Gesetz', 'القانون.'],
  ['Für «Fachsprache Recht»: Welche Ergänzung macht «Die ___ ist wichtig.» grammatisch und inhaltlich korrekt?', ['Vorschrift', 'Klausel', 'Haftung'], 'Vorschrift', 'اللائحة.'],
  ['Welcher Vertragsbestandteil legt eine besondere Regel oder Bedingung fest?', ['البند', 'المادة', 'العقد'], 'البند', 'البند.'],
  ['Wer trägt rechtlich die Verantwortung für einen entstandenen Schaden?', ['المسؤولية', 'الموعد', 'الحق'], 'المسؤولية', 'المسؤولية.']
]),

L(66, 'Fachsprache Medizin', [
  ['die Diagnose', 'التشخيص'], ['die Therapie', 'العلاج'], ['das Symptom', 'العَرَض'], ['die Krankheit', 'المرض'],
  ['die Behandlung', 'العلاج'], ['die Prognose', 'الإنذار'], ['die Prävention', 'الوقاية'], ['die Untersuchung', 'الفحص']
], [
  ['التشخيص مبكر.', 'Nach mehreren Untersuchungen bestätigte das Labor die Diagnose.'],
  ['العلاج فعال.', 'Die Therapie wird regelmäßig an den Verlauf angepasst.'],
  ['الأعراض خطيرة.', 'Die Symptome sind ernst.'],
  ['الفحص ضروري.', 'Die Untersuchung ist notwendig.']
], [
  ['Bezogen auf «Fachsprache Medizin»: Welche Form passt in «Die ___ ist früh.»?', ['Diagnose', 'Therapie', 'Prognose'], 'Diagnose', 'التشخيص.'],
  ['Bezogen auf «Fachsprache Medizin»: Welche Form passt in «Die ___ ist wirksam.»?', ['Therapie', 'Diagnose', 'Prävention'], 'Therapie', 'العلاج.'],
  ['« das Symptom » bedeutet:', ['العَرَض', 'المرض', 'الفحص'], 'العَرَض', 'العَرَض.'],
  ['« die Prognose » bedeutet:', ['الإنذار', 'التشخيص', 'العلاج'], 'الإنذار', 'الإنذار.']
]),

L(67, 'Fachsprache Technik', [
  ['das Verfahren', 'الإجراء'], ['die Anlage', 'المحطة'], ['das System', 'النظام'], ['die Schnittstelle', 'الواجهة'],
  ['die Komponente', 'المكون'], ['die Funktion', 'الوظيفة'], ['die Leistung', 'الأداء'], ['die Wartung', 'الصيانة']
], [
  ['الإجراء فعال.', 'Das Verfahren reduziert den Zeitaufwand bei der Bearbeitung.'],
  ['المحطة كبيرة.', 'Die Anlage wird jährlich technisch überprüft.'],
  ['النظام معقد.', 'Das System ist komplex.'],
  ['الصيانة ضرورية.', 'Die Wartung ist notwendig.']
], [
  ['Das ___ ist effektiv.', ['Verfahren', 'System', 'Anlage'], 'Verfahren', 'الإجراء.'],
  ['Die ___ ist groß.', ['Anlage', 'Funktion', 'Leistung'], 'Anlage', 'المحطة.'],
  ['Wie ist «die Schnittstelle» im Themenfeld «Fachsprache Technik» präzise zu verstehen?', ['الواجهة', 'النظام', 'المكون'], 'الواجهة', 'الواجهة.'],
  ['« die Leistung » bedeutet:', ['الأداء', 'الوظيفة', 'الصيانة'], 'الأداء', 'الأداء.']
]),

L(68, 'Fachsprache Umwelt', [
  ['die Nachhaltigkeit', 'الاستدامة'], ['der Klimawandel', 'تغير المناخ'], ['die Emission', 'الانبعاث'], ['die Ressource', 'المورد'],
  ['der Umweltschutz', 'حماية البيئة'], ['die Artenvielfalt', 'التنوع الحيوي'], ['der Fußabdruck', 'البصمة'], ['die Energie', 'الطاقة']
], [
  ['الاستدامة مهمة.', 'Kommunen berücksichtigen Nachhaltigkeit bei langfristigen Bauvorhaben.'],
  ['تغير المناخ مشكلة.', 'Der Klimawandel beeinflusst bereits regionale Wasserreserven.'],
  ['حماية البيئة ضرورية.', 'Wirksamer Umweltschutz setzt verbindliche Standards voraus.'],
  ['الطاقة مهمة.', 'Die Energie ist wichtig.']
], [
  ['Im Themenfeld «Fachsprache Umwelt»: Welche Ergänzung vervollständigt «Die ___ ist wichtig.» sinnvoll?', ['Nachhaltigkeit', 'Emission', 'Energie'], 'Nachhaltigkeit', 'الاستدامة.'],
  ['Bezogen auf «Fachsprache Umwelt»: Welche Form passt in «Der ___ ist ein Problem.»?', ['Klimawandel', 'Umweltschutz', 'Fußabdruck'], 'Klimawandel', 'تغير المناخ.'],
  ['« die Ressource » bedeutet:', ['المورد', 'الطاقة', 'البصمة'], 'المورد', 'المورد.'],
  ['Welche Vielfalt von Tier- und Pflanzenarten trägt zur Stabilität eines Ökosystems bei?', ['التنوع الحيوي', 'البيئة', 'الطاقة'], 'التنوع الحيوي', 'التنوع الحيوي.']
]),

L(69, 'Fachsprache Informatik', [
  ['die Software', 'البرمجيات'], ['die Hardware', 'العتاد'], ['die Datenbank', 'قاعدة البيانات'], ['der Algorithmus', 'الخوارزمية'],
  ['die Schnittstelle', 'الواجهة'], ['das Netzwerk', 'الشبكة'], ['die Sicherheit', 'الأمن'], ['die Verschlüsselung', 'التشفير']
], [
  ['البرمجيات مهمة.', 'Die Software verarbeitet vertrauliche Informationen nach festgelegten Regeln.'],
  ['الخوارزمية تحلل البيانات.', 'Der Algorithmus erkennt ungewöhnliche Muster in großen Datenmengen.'],
  ['الشبكة آمنة.', 'Das Netzwerk ist sicher.'],
  ['التشفير ضروري.', 'Die Verschlüsselung ist notwendig.']
], [
  ['Bezogen auf «Fachsprache Informatik»: Welche Form passt in «Die ___ ist wichtig.»?', ['Software', 'Hardware', 'Datenbank'], 'Software', 'البرمجيات.'],
  ['Bezogen auf «Fachsprache Informatik»: Welche Form passt in «Der ___ analysiert die Daten.»?', ['Algorithmus', 'Netzwerk', 'Sicherheit'], 'Algorithmus', 'الخوارزمية.'],
  ['« die Datenbank » bedeutet:', ['قاعدة البيانات', 'الشبكة', 'البرمجيات'], 'قاعدة البيانات', 'قاعدة البيانات.'],
  ['« die Verschlüsselung » bedeutet:', ['التشفير', 'الأمن', 'الواجهة'], 'التشفير', 'التشفير.']
]),

L(70, 'Fachsprache Pädagogik', [
  ['die Didaktik', 'علم التدريس'], ['die Methodik', 'المنهجية'], ['der Lehrplan', 'المنهج'], ['die Kompetenz', 'الكفاءة'],
  ['die Evaluation', 'التقييم'], ['die Motivation', 'التحفيز'], ['das Curriculum', 'المقرر'], ['die Prüfung', 'الاختبار']
], [
  ['علم التدريس مهمة.', 'Die Didaktik untersucht, wie Lerninhalte verständlich vermittelt werden.'],
  ['المنهج صعب.', 'Der Lehrplan verbindet theoretische Grundlagen mit praktischen Projekten.'],
  ['التقييم ضروري.', 'Die Evaluation ist notwendig.'],
  ['التحفيز مهم.', 'Die Motivation ist wichtig.']
], [
  ['Welcher Ausdruck passt im fachlichen Kontext «Fachsprache Pädagogik» zu «Die ___ ist wichtig.»?', ['Didaktik', 'Methodik', 'Evaluation'], 'Didaktik', 'علم التدريس.'],
  ['Der ___ ist schwierig.', ['Lehrplan', 'Curriculum', 'Prüfung'], 'Lehrplan', 'المنهج.'],
  ['Wie ist «die Kompetenz» im Themenfeld «Fachsprache Pädagogik» präzise zu verstehen?', ['الكفاءة', 'التحفيز', 'الاختبار'], 'الكفاءة', 'الكفاءة.'],
  ['« die Evaluation » bedeutet:', ['التقييم', 'التحفيز', 'المقرر'], 'التقييم', 'التقييم.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_C1.push(

L(71, 'Fachsprache Psychologie', [
  ['die Kognition', 'الإدراك'], ['die Emotion', 'العاطفة'], ['das Verhalten', 'السلوك'], ['die Wahrnehmung', 'الإدراك'],
  ['die Persönlichkeit', 'الشخصية'], ['die Motivation', 'التحفيز'], ['die Störung', 'الاضطراب'], ['die Therapie', 'العلاج']
], [
  ['الإدراك مهم.', 'Die Kognition ist wichtig.'],
  ['العاطفة مهمة.', 'Die Emotion ist wichtig.'],
  ['يفسر تحليل السلوك الدوافع الفردية في ضوء الظروف الاجتماعية.', 'Die Verhaltensanalyse deutet individuelle Motive im Zusammenhang mit sozialen Rahmenbedingungen.'],
  ['الشخصية معقدة.', 'Die Persönlichkeit ist komplex.']
], [
  ['Für «Fachsprache Psychologie»: Welche Ergänzung macht «Die ___ ist wichtig.» grammatisch und inhaltlich korrekt?', ['Kognition', 'Emotion', 'Therapie'], 'Kognition', 'الإدراك.'],
  ['Bezogen auf «Fachsprache Psychologie»: Welche Form passt in «Die ___ ist wichtig.»?', ['Emotion', 'Kognition', 'Störung'], 'Emotion', 'العاطفة.'],
  ['« die Persönlichkeit » bedeutet:', ['الشخصية', 'السلوك', 'التحفيز'], 'الشخصية', 'الشخصية.'],
  ['Wie ist «die Störung» im Themenfeld «Fachsprache Psychologie» präzise zu verstehen?', ['الاضطراب', 'العلاج', 'الإدراك'], 'الاضطراب', 'الاضطراب.']
]),

L(72, 'Fachsprache Soziologie', [
  ['die Gesellschaft', 'المجتمع'], ['die Schicht', 'الطبقة'], ['die Gruppe', 'المجموعة'], ['die Norm', 'المعيار'],
  ['die Rolle', 'الدور'], ['die Institution', 'المؤسسة'], ['der Wandel', 'التحول'], ['die Ungleichheit', 'عدم المساواة']
], [
  ['تتبدل البنى الاجتماعية بفعل التحولات الديموغرافية والاقتصادية.', 'Gesellschaftliche Strukturen wandeln sich infolge demografischer und wirtschaftlicher Entwicklungen.'],
  ['تؤثر الخلفية الطبقية في فرص الوصول إلى التعليم والعمل.', 'Die soziale Herkunft beeinflusst den Zugang zu Bildungs- und Berufschancen.'],
  ['تحدد المعايير الاجتماعية ما يُعد سلوكاً مقبولاً في جماعة معينة.', 'Soziale Normen prägen, welches Verhalten innerhalb einer Gemeinschaft als akzeptabel gilt.'],
  ['تعتمد شرعية المؤسسة على الشفافية والمساءلة وثقة الجمهور.', 'Die Legitimität einer Institution beruht auf Transparenz, Rechenschaft und öffentlichem Vertrauen.']
], [
  ['Bezogen auf «Fachsprache Soziologie»: Welche Form passt in «Die ___ verändert sich.»?', ['Gesellschaft', 'Schicht', 'Rolle'], 'Gesellschaft', 'المجتمع.'],
  ['Im Themenfeld «Fachsprache Soziologie»: Welche Ergänzung vervollständigt «Die ___ sind wichtig.» sinnvoll?', ['Normen', 'Rolle', 'Institution'], 'Normen', 'المعايير.'],
  ['Wie ist «die Schicht» im Themenfeld «Fachsprache Soziologie» präzise zu verstehen?', ['الطبقة', 'المجموعة', 'المؤسسة'], 'الطبقة', 'الطبقة.'],
  ['Wie ist «die Ungleichheit» im Themenfeld «Fachsprache Soziologie» präzise zu verstehen?', ['عدم المساواة', 'التحول', 'الدور'], 'عدم المساواة', 'عدم المساواة.']
]),

L(73, 'Fachsprache Politikwissenschaft', [
  ['die Regierung', 'الحكومة'], ['das Parlament', 'البرلمان'], ['die Wahl', 'الانتخابات'], ['die Partei', 'الحزب'],
  ['die Demokratie', 'الديمقراطية'], ['die Verfassung', 'الدستور'], ['die Politik', 'السياسة'], ['der Bürger', 'المواطن']
], [
  ['الحكومة أعلنت.', 'Die Regierung hat angekündigt.'],
  ['تخضع مشاريع القوانين لمداولات اللجان البرلمانية قبل التصويت عليها.', 'Gesetzentwürfe werden vor der Abstimmung in parlamentarischen Ausschüssen beraten.'],
  ['الانتخابات قريبة.', 'Die Wahl ist nah.'],
  ['الدستور مهم.', 'Die Verfassung ist wichtig.']
], [
  ['Die ___ hat angekündigt.', ['Regierung', 'Wahl', 'Partei'], 'Regierung', 'الحكومة.'],
  ['Das ___ diskutiert.', ['Parlament', 'Partei', 'Bürger'], 'Parlament', 'البرلمان.'],
  ['Wie ist «die Verfassung» im Themenfeld «Fachsprache Politikwissenschaft» präzise zu verstehen?', ['الدستور', 'الانتخابات', 'السياسة'], 'الدستور', 'الدستور.'],
  ['« der Bürger » bedeutet:', ['المواطن', 'الحزب', 'البرلمان'], 'المواطن', 'المواطن.']
]),

L(74, 'Fachsprache Geschichtswissenschaft', [
  ['die Geschichte', 'التاريخ'], ['die Epoche', 'العصر'], ['das Ereignis', 'الحدث'], ['die Revolution', 'الثورة'],
  ['das Reich', 'الإمبراطورية'], ['die Zivilisation', 'الحضارة'], ['das Jahrhundert', 'القرن'], ['die Quelle', 'المصدر']
], [
  ['تتطلب كتابة التاريخ مقارنة الروايات ومساءلة مصادرها.', 'Geschichtsschreibung verlangt, Überlieferungen zu vergleichen und ihre Quellen kritisch zu hinterfragen.'],
  ['أعادت الثورة تشكيل مؤسسات الدولة والعلاقات الاجتماعية.', 'Die Revolution gestaltete staatliche Institutionen und gesellschaftliche Beziehungen neu.'],
  ['امتدت الإمبراطورية عبر مناطق ذات نظم إدارية وثقافات متباينة.', 'Das Reich erstreckte sich über Regionen mit unterschiedlichen Verwaltungssystemen und Kulturen.'],
  ['ينبغي فحص المصادر التاريخية نقدياً قبل تأويلها.', 'Die historische Quellenlage muss vor jeder Deutung kritisch geprüft werden.']
], [
  ['Bezogen auf «Fachsprache Geschichtswissenschaft»: Welche Form passt in «Die ___ ist wichtig.»?', ['Geschichte', 'Epoche', 'Revolution'], 'Geschichte', 'التاريخ.'],
  ['Bezogen auf «Fachsprache Geschichtswissenschaft»: Welche Form passt in «Die ___ veränderte die Welt.»?', ['Revolution', 'Geschichte', 'Zivilisation'], 'Revolution', 'الثورة.'],
  ['« die Epoche » bedeutet:', ['العصر', 'الحدث', 'القرن'], 'العصر', 'العصر.'],
  ['Welche Information hilft Forschenden, ein historisches Ereignis anhand von Dokumenten zu belegen?', ['المصدر', 'الإمبراطورية', 'الحضارة'], 'المصدر', 'المصدر.']
]),

L(75, 'Fachsprache Linguistik', [
  ['die Linguistik', 'اللسانيات'], ['die Sprache', 'اللغة'], ['die Grammatik', 'النحو'], ['die Syntax', 'التركيب'],
  ['die Morphologie', 'الصرف'], ['die Semantik', 'الدلالة'], ['die Pragmatik', 'التداولية'], ['der Dialekt', 'اللهجة']
], [
  ['اللسانيات علم مهم.', 'Die Linguistik ist eine wichtige Wissenschaft.'],
  ['النحو ضروري.', 'Die Grammatik ist notwendig.'],
  ['الدلالة تدرس المعنى.', 'Die Semantik untersucht die Bedeutung.'],
  ['اللهجة تختلف.', 'Der Dialekt variiert.']
], [
  ['Die ___ ist eine wichtige Wissenschaft.', ['Linguistik', 'Grammatik', 'Semantik'], 'Linguistik', 'اللسانيات.'],
  ['Im Themenfeld «Fachsprache Linguistik»: Welche Ergänzung vervollständigt «Die ___ ist notwendig.» sinnvoll?', ['Grammatik', 'Linguistik', 'Syntax'], 'Grammatik', 'النحو.'],
  ['« die Semantik » bedeutet:', ['الدلالة', 'التركيب', 'الصرف'], 'الدلالة', 'الدلالة.'],
  ['« der Dialekt » bedeutet:', ['اللهجة', 'اللغة', 'النطق'], 'اللهجة', 'اللهجة.']
]),

L(76, 'Fachsprache Philosophie', [
  ['die Philosophie', 'الفلسفة'], ['die Ethik', 'الأخلاق'], ['die Metaphysik', 'الميتافيزيقا'], ['die Erkenntnis', 'المعرفة'],
  ['die Wahrheit', 'الحقيقة'], ['die Freiheit', 'الحرية'], ['die Vernunft', 'العقل'], ['die Existenz', 'الوجود']
], [
  ['الفلسفة تطرح أسئلة.', 'Die Philosophie stellt Fragen.'],
  ['الأخلاق مهمة.', 'Die Ethik ist wichtig.'],
  ['المعرفة مهمة.', 'Die Erkenntnis ist wichtig.'],
  ['الحقيقة نسبية.', 'Die Wahrheit ist relativ.']
], [
  ['Die ___ stellt Fragen.', ['Philosophie', 'Ethik', 'Metaphysik'], 'Philosophie', 'الفلسفة.'],
  ['Welcher Ausdruck passt im fachlichen Kontext «Fachsprache Philosophie» zu «Die ___ ist wichtig.»?', ['Ethik', 'Philosophie', 'Wahrheit'], 'Ethik', 'الأخلاق.'],
  ['« die Erkenntnis » bedeutet:', ['المعرفة', 'الوجود', 'العقل'], 'المعرفة', 'المعرفة.'],
  ['« die Existenz » bedeutet:', ['الوجود', 'المعرفة', 'الحرية'], 'الوجود', 'الوجود.']
]),

L(77, 'Fachsprache Kunstwissenschaft', [
  ['die Kunst', 'الفن'], ['das Werk', 'العمل'], ['die Epoche', 'العصر'], ['der Stil', 'الأسلوب'],
  ['die Ausstellung', 'المعرض'], ['die Galerie', 'صالة العرض'], ['der Künstler', 'الفنان'], ['die Interpretation', 'التفسير']
], [
  ['يراعي التأريخ الفني سياق نشأة العمل وتاريخ تلقيه.', 'Die kunsthistorische Einordnung berücksichtigt Entstehungskontext und Rezeptionsgeschichte.'],
  ['العمل رائع.', 'Das Werk ist großartig.'],
  ['الأسلوب مميز.', 'Der Stil ist einzigartig.'],
  ['يتيح المعرض منظوراً جديداً إلى حقبة لم تحظَ بالاهتمام الكافي.', 'Die Ausstellung eröffnet einen neuen Blick auf eine bislang wenig beachtete Epoche.']
], [
  ['Für «Fachsprache Kunstwissenschaft»: Welche Ergänzung macht «Die ___ ist wichtig.» grammatisch und inhaltlich korrekt?', ['Kunst', 'Epoche', 'Galerie'], 'Kunst', 'الفن.'],
  ['Das ___ ist großartig.', ['Werk', 'Stil', 'Künstler'], 'Werk', 'العمل.'],
  ['« der Stil » bedeutet:', ['الأسلوب', 'العمل', 'الفنان'], 'الأسلوب', 'الأسلوب.'],
  ['« die Interpretation » bedeutet:', ['التفسير', 'العمل', 'المعرض'], 'التفسير', 'التفسير.']
]),

L(78, 'Fachsprache Musikwissenschaft', [
  ['die Musik', 'الموسيقى'], ['die Komposition', 'التأليف'], ['der Komponist', 'المؤلف الموسيقي'], ['das Konzert', 'الحفل'],
  ['die Harmonie', 'التناغم'], ['die Melodie', 'اللحن'], ['der Rhythmus', 'الإيقاع'], ['das Instrument', 'الآلة']
], [
  ['الموسيقى جميلة.', 'Die Musik ist schön.'],
  ['التأليف رائع.', 'Die Komposition ist großartig.'],
  ['الحفل مميز.', 'Das Konzert ist besonders.'],
  ['التناغم مهم.', 'Die Harmonie ist wichtig.']
], [
  ['Bezogen auf «Fachsprache Musikwissenschaft»: Welche Form passt in «Die ___ ist schön.»?', ['Musik', 'Komposition', 'Harmonie'], 'Musik', 'الموسيقى.'],
  ['Die ___ ist großartig.', ['Komposition', 'Musik', 'Melodie'], 'Komposition', 'التأليف.'],
  ['« der Komponist » bedeutet:', ['المؤلف الموسيقي', 'الفنان', 'الآلة'], 'المؤلف الموسيقي', 'المؤلف الموسيقي.'],
  ['« der Rhythmus » bedeutet:', ['الإيقاع', 'اللحن', 'التناغم'], 'الإيقاع', 'الإيقاع.']
]),

L(79, 'Fachsprache Theaterwissenschaft', [
  ['das Theater', 'المسرح'], ['das Stück', 'المسرحية'], ['die Bühne', 'الخشبة'], ['der Schauspieler', 'الممثل'],
  ['die Regie', 'الإخراج'], ['der Dialog', 'الحوار'], ['der Vorhang', 'الستارة'], ['das Publikum', 'الجمهور']
], [
  ['المسرح قديم.', 'Das Theater ist alt.'],
  ['المسرحية رائعة.', 'Das Stück ist großartig.'],
  ['الممثل مشهور.', 'Der Schauspieler ist berühmt.'],
  ['الجمهور يصفق.', 'Das Publikum applaudiert.']
], [
  ['Das ___ ist alt.', ['Theater', 'Stück', 'Bühne'], 'Theater', 'المسرح.'],
  ['Bezogen auf «Fachsprache Theaterwissenschaft»: Welche Form passt in «Das ___ ist großartig.»?', ['Stück', 'Theater', 'Publikum'], 'Stück', 'المسرحية.'],
  ['« die Regie » bedeutet:', ['الإخراج', 'الخشبة', 'الحوار'], 'الإخراج', 'الإخراج.'],
  ['« der Vorhang » bedeutet:', ['الستارة', 'الخشبة', 'الحوار'], 'الستارة', 'الستارة.']
]),

L(80, 'Fachsprache Filmwissenschaft', [
  ['der Film', 'الفيلم'], ['die Szene', 'المشهد'], ['die Kamera', 'الكاميرا'], ['der Schnitt', 'المونتاج'],
  ['die Handlung', 'الحبكة'], ['die Figur', 'الشخصية'], ['der Regisseur', 'المخرج'], ['das Drehbuch', 'السيناريو']
], [
  ['الفيلم رائع.', 'Der Film ist großartig.'],
  ['المشهد مؤثر.', 'Die Szene ist bewegend.'],
  ['الحبكة مثيرة.', 'Die Handlung ist spannend.'],
  ['المخرج مشهور.', 'Der Regisseur ist berühmt.']
], [
  ['Der ___ ist großartig.', ['Film', 'Schnitt', 'Regisseur'], 'Film', 'الفيلم.'],
  ['Die ___ ist bewegend.', ['Szene', 'Handlung', 'Figur'], 'Szene', 'المشهد.'],
  ['« der Schnitt » bedeutet:', ['المونتاج', 'الكاميرا', 'المشهد'], 'المونتاج', 'المونتاج.'],
  ['« das Drehbuch » bedeutet:', ['السيناريو', 'المخرج', 'الشخصية'], 'السيناريو', 'السيناريو.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_C1.push(

L(81, 'Verhandlungssprache (C1)', [
  ['die Verhandlung', 'التفاوض'], ['das Angebot', 'العرض'], ['das Gegenangebot', 'العرض المضاد'], ['der Kompromiss', 'الحل الوسط'],
  ['das Zugeständnis', 'التنازل'], ['die Einigung', 'الاتفاق'], ['ablehnen', 'يرفض'], ['annehmen', 'يقبل']
], [
  ['نحن نتفاوض على السعر.', 'Wir verhandeln über den Preis.'],
  ['هذا عرضي النهائي.', 'Das ist mein letztes Angebot.'],
  ['نحتاج إلى حل وسط.', 'Wir brauchen einen Kompromiss.'],
  ['أقبل الاتفاق.', 'Ich nehme die Einigung an.']
], [
  ['Wir ___ über den Preis.', ['verhandeln', 'verhandeln ab', 'verhandeln auf'], 'verhandeln', 'يتفاوض.'],
  ['Wir brauchen einen ___', ['Kompromiss', 'Angebot', 'Einigung'], 'Kompromiss', 'حل وسط.'],
  ['« das Gegenangebot » bedeutet:', ['العرض المضاد', 'الاتفاق', 'التنازل'], 'العرض المضاد', 'العرض المضاد.'],
  ['« das Zugeständnis » bedeutet:', ['التنازل', 'الاتفاق', 'الرفض'], 'التنازل', 'التنازل.']
]),

L(82, 'Führung und Leadership (C1)', [
  ['die Führung', 'القيادة'], ['der Leiter', 'القائد'], ['das Team', 'الفريق'], ['die Motivation', 'التحفيز'],
  ['die Entscheidung', 'القرار'], ['die Verantwortung', 'المسؤولية'], ['die Vision', 'الرؤية'], ['die Strategie', 'الاستراتيجية']
], [
  ['القيادة مهمة.', 'Die Führung ist wichtig.'],
  ['القائد ملهم.', 'Der Leiter ist inspirierend.'],
  ['الفريق متحمس.', 'Das Team ist motiviert.'],
  ['الرؤية واضحة.', 'Die Vision ist klar.']
], [
  ['Im Themenfeld «Führung und Leadership (C1)»: Welche Ergänzung vervollständigt «Die ___ ist wichtig.» sinnvoll?', ['Führung', 'Leiter', 'Team'], 'Führung', 'القيادة.'],
  ['Der ___ ist inspirierend.', ['Leiter', 'Führung', 'Team'], 'Leiter', 'القائد.'],
  ['« die Vision » bedeutet:', ['الرؤية', 'القرار', 'الاستراتيجية'], 'الرؤية', 'الرؤية.'],
  ['« die Motivation » bedeutet:', ['التحفيز', 'القيادة', 'الفريق'], 'التحفيز', 'التحفيز.']
]),

L(83, 'Existenzgründung (C1)', [
  ['die Gründung', 'التأسيس'], ['der Gründer', 'المؤسس'], ['das Start-up', 'الشركة الناشئة'], ['die Innovation', 'الابتكار'],
  ['die Investition', 'الاستثمار'], ['das Risiko', 'المخاطرة'], ['die Chance', 'الفرصة'], ['der Businessplan', 'خطة العمل']
], [
  ['التأسيس مهم.', 'Die Gründung ist wichtig.'],
  ['المؤسس يخاطر.', 'Der Gründer geht Risiken ein.'],
  ['الشركة الناشئة تبتكر.', 'Das Start-up innoviert.'],
  ['نحتاج إلى تمويل.', 'Wir brauchen Finanzierung.']
], [
  ['Bezogen auf «Existenzgründung (C1)»: Welche Form passt in «Die ___ ist wichtig.»?', ['Gründung', 'Gründer', 'Start-up'], 'Gründung', 'التأسيس.'],
  ['Der ___ geht Risiken ein.', ['Gründer', 'Gründung', 'Innovation'], 'Gründer', 'المؤسس.'],
  ['« das Risiko » bedeutet:', ['المخاطرة', 'الفرصة', 'الاستثمار'], 'المخاطرة', 'المخاطرة.'],
  ['« der Businessplan » bedeutet:', ['خطة العمل', 'الاستثمار', 'الفرصة'], 'خطة العمل', 'خطة العمل.']
]),

L(84, 'Marketing und Marktforschung (C1)', [
  ['die Marktforschung', 'بحوث السوق'], ['die Umfrage', 'الاستبيان'], ['die Zielgruppe', 'الجمهور المستهدف'], ['die Positionierung', 'التموضع'],
  ['die Marke', 'الماركة'], ['das Image', 'الصورة'], ['der Wettbewerb', 'المنافسة'], ['der Absatz', 'التسويق']
], [
  ['بحوث السوق مهمة.', 'Die Marktforschung ist wichtig.'],
  ['الاستبيان مفيد.', 'Die Umfrage ist nützlich.'],
  ['قيس مدى انتشار العلامة التجارية بالاستناد إلى عينة تمثيلية.', 'Die Markenbekanntheit wurde anhand einer repräsentativen Stichprobe ermittelt.'],
  ['المنافسة قوية.', 'Der Wettbewerb ist stark.']
], [
  ['Welcher Ausdruck passt im fachlichen Kontext «Marketing und Marktforschung (C1)» zu «Die ___ ist wichtig.»?', ['Marktforschung', 'Umfrage', 'Marke'], 'Marktforschung', 'بحوث السوق.'],
  ['Die ___ ist nützlich.', ['Umfrage', 'Marktforschung', 'Positionierung'], 'Umfrage', 'الاستبيان.'],
  ['« die Positionierung » bedeutet:', ['التموضع', 'الماركة', 'المنافسة'], 'التموضع', 'التموضع.'],
  ['« der Absatz » bedeutet:', ['التسويق', 'المنافسة', 'الصورة'], 'التسويق', 'التسويق.']
]),

L(85, 'Kommunikation und Präsentation (C1)', [
  ['die Kommunikation', 'التواصل'], ['die Nachricht', 'الرسالة'], ['der Empfänger', 'المستلم'], ['der Sender', 'المرسل'],
  ['die Rückmeldung', 'الرد'], ['der Austausch', 'التبادل'], ['klar', 'واضح'], ['präzise', 'دقيق']
], [
  ['سأرسل لك رسالة.', 'Ich schicke dir eine Nachricht.'],
  ['التواصل مهم.', 'Die Kommunikation ist wichtig.'],
  ['الرد واضح.', 'Die Antwort ist klar.'],
  ['التبادل مفيد.', 'Der Austausch ist nützlich.']
], [
  ['Ich schicke dir eine ___', ['Nachricht', 'Empfänger', 'Austausch'], 'Nachricht', 'رسالة.'],
  ['Für «Kommunikation und Präsentation (C1)»: Welche Ergänzung macht «Die ___ ist wichtig.» grammatisch und inhaltlich korrekt?', ['Kommunikation', 'Empfänger', 'Sender'], 'Kommunikation', 'التواصل.'],
  ['« der Sender » bedeutet:', ['المرسل', 'المستلم', 'الرسالة'], 'المرسل', 'المرسل.'],
  ['« der Empfänger » bedeutet:', ['المستلم', 'المرسل', 'الرد'], 'المستلم', 'المستلم.']
]),

L(86, 'Networking und Beziehungen (C1)', [
  ['das Netzwerk', 'الشبكة'], ['der Kontakt', 'جهة الاتصال'], ['die Beziehung', 'العلاقة'], ['der Partner', 'الشريك'],
  ['die Zusammenarbeit', 'التعاون'], ['das Treffen', 'اللقاء'], ['der Austausch', 'التبادل'], ['die Chance', 'الفرصة']
], [
  ['الشبكة مهمة.', 'Das Netzwerk ist wichtig.'],
  ['لدي شبكة واسعة.', 'Ich habe ein großes Netzwerk.'],
  ['أحتاج إلى جهة اتصال.', 'Ich brauche einen Kontakt.'],
  ['هذا لقاء مهني.', 'Das ist ein berufliches Treffen.']
], [
  ['Das ___ ist wichtig.', ['Netzwerk', 'Kontakt', 'Treffen'], 'Netzwerk', 'الشبكة.'],
  ['Ich habe ein großes ___', ['Netzwerk', 'Beziehung', 'Kontakt'], 'Netzwerk', 'شبكة.'],
  ['Wie ist «die Zusammenarbeit» im Themenfeld «Networking und Beziehungen (C1)» präzise zu verstehen?', ['التعاون', 'اللقاء', 'الفرصة'], 'التعاون', 'التعاون.'],
  ['« das Treffen » bedeutet:', ['اللقاء', 'التبادل', 'الشبكة'], 'اللقاء', 'اللقاء.']
]),

L(87, 'Persönliche Entwicklung (C1)', [
  ['die Entwicklung', 'التطوير'], ['das Selbstvertrauen', 'الثقة بالنفس'], ['das Selbstwertgefühl', 'تقدير الذات'],
  ['das Ziel', 'الهدف'], ['die Motivation', 'التحفيز'], ['die Gewohnheit', 'العادة'], ['die Disziplin', 'الانضباط'],
  ['der Erfolg', 'النجاح'], ['der Misserfolg', 'الفشل'], ['der Fortschritt', 'التقدم']
], [
  ['أعمل على تطوير نفسي.', 'Ich arbeite an meiner persönlichen Entwicklung.'],
  ['الثقة بالنفس مهمة.', 'Das Selbstvertrauen ist wichtig.'],
  ['أحتاج إلى تحفيز.', 'Ich brauche Motivation.'],
  ['الانضباط أساس النجاح.', 'Die Disziplin ist die Basis des Erfolgs.']
], [
  ['Ich arbeite an meiner persönlichen ___', ['Entwicklung', 'Ziel', 'Fortschritt'], 'Entwicklung', 'التطوير.'],
  ['Bezogen auf «Persönliche Entwicklung (C1)»: Welche Form passt in «Das ___ ist wichtig.»?', ['Selbstvertrauen', 'Selbstwertgefühl', 'Motivation'], 'Selbstvertrauen', 'الثقة.'],
  ['« die Gewohnheit » bedeutet:', ['العادة', 'الهدف', 'التحفيز'], 'العادة', 'العادة.'],
  ['« der Misserfolg » bedeutet:', ['الفشل', 'النجاح', 'التقدم'], 'الفشل', 'الفشل.']
]),

L(88, 'Zeitmanagement (C1)', [
  ['das Zeitmanagement', 'إدارة الوقت'], ['die Frist', 'الموعد النهائي'], ['die Priorität', 'الأولوية'], ['das Multitasking', 'تعدد المهام'],
  ['aufschieben', 'يؤجل'], ['der Zeitplan', 'الجدول'], ['die Agenda', 'الأجندة'], ['effizient', 'فعال'],
  ['zeitaufwendig', 'مستهلك للوقت'], ['organisieren', 'ينظم'], ['sich konzentrieren', 'يركز']
], [
  ['يجب ترتيب أولوياتك.', 'Du solltest Prioritäten setzen.'],
  ['لا تؤجل.', 'Schieb es nicht auf.'],
  ['جدولي مزدحم.', 'Mein Zeitplan ist voll.'],
  ['أحتاج للتركيز.', 'Ich muss mich konzentrieren.']
], [
  ['Du solltest ___ setzen.', ['Prioritäten', 'aufschieben', 'Multitasking'], 'Prioritäten', 'ترتب أولوياتك.'],
  ['Mein ___ ist voll.', ['Zeitplan', 'Priorität', 'Konzentration'], 'Zeitplan', 'جدولي.'],
  ['« aufschieben » bedeutet:', ['يؤجل', 'ينظم', 'يركز'], 'يؤجل', 'التأجيل.'],
  ['« zeitaufwendig » bedeutet:', ['مستهلك للوقت', 'سريع', 'فعال'], 'مستهلك للوقت', 'مستهلك للوقت.']
]),

L(89, 'Entscheidungsfindung (C1)', [
  ['die Entscheidung', 'القرار'], ['die Wahl', 'الخيار'], ['die Option', 'الخيار المتاح'], ['die Alternative', 'البديل'],
  ['erwägen', 'يفكر في'], ['abwägen', 'يوازن'], ['die Konsequenz', 'النتيجة'], ['sich entscheiden', 'يتخذ قراره'],
  ['bedauern', 'يندم'], ['das Dilemma', 'المعضلة']
], [
  ['اتخذت قراري.', 'Ich habe meine Entscheidung getroffen.'],
  ['لدي خياران.', 'Ich habe zwei Optionen.'],
  ['أفكر في البدائل.', 'Ich erwäge Alternativen.'],
  ['اتخذ قرارك.', 'Entscheide dich.']
], [
  ['Ich habe meine ___ getroffen.', ['Entscheidung', 'Wahl', 'Dilemma'], 'Entscheidung', 'قراري.'],
  ['Ich habe zwei ___', ['Optionen', 'Entscheidungen', 'Bedauern'], 'Optionen', 'خياران.'],
  ['« das Dilemma » bedeutet:', ['المعضلة', 'الخيار', 'القرار'], 'المعضلة', 'المعضلة.'],
  ['« die Konsequenz » bedeutet:', ['النتيجة', 'البديل', 'الخيار'], 'النتيجة', 'النتيجة.']
]),

L(90, 'Problemlösung (C1)', [
  ['die Lösung', 'الحل'], ['das Problem', 'المشكلة'], ['die Analyse', 'التحليل'], ['die Ursache', 'السبب'],
  ['die Folge', 'النتيجة'], ['der Ansatz', 'المقاربة'], ['die Methode', 'الطريقة'], ['die Kreativität', 'الإبداع'],
  ['das Hindernis', 'العقبة'], ['überwinden', 'يتغلب على']
], [
  ['نحتاج إلى حل.', 'Wir brauchen eine Lösung.'],
  ['المشكلة معقدة.', 'Das Problem ist komplex.'],
  ['السبب واضح.', 'Die Ursache ist klar.'],
  ['هذه عقبة كبيرة.', 'Das ist ein großes Hindernis.']
], [
  ['Wir brauchen eine ___', ['Lösung', 'Ursache', 'Ansatz'], 'Lösung', 'حل.'],
  ['Bezogen auf «Problemlösung (C1)»: Welche Form passt in «Das ___ ist komplex.»?', ['Problem', 'Lösung', 'Hindernis'], 'Problem', 'المشكلة.'],
  ['« der Ansatz » bedeutet:', ['المقاربة', 'الطريقة', 'الحل'], 'المقاربة', 'المقاربة.'],
  ['« das Hindernis » bedeutet:', ['العقبة', 'الحل', 'السبب'], 'العقبة', 'العقبة.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_C1.push(

L(91, 'Kreativität und Innovation (C1)', [
  ['die Kreativität', 'الإبداع'], ['die Idee', 'الفكرة'], ['die Inspiration', 'الإلهام'], ['die Vorstellungskraft', 'الخيال'],
  ['die Innovation', 'الابتكار'], ['die Originalität', 'الأصالة'], ['der Prozess', 'العملية'], ['das Brainstorming', 'العصف الذهني'],
  ['der Künstler', 'الفنان'], ['erschaffen', 'يبدع']
], [
  ['الإبداع مهم.', 'Die Kreativität ist wichtig.'],
  ['لدي فكرة.', 'Ich habe eine Idee.'],
  ['الإلهام يأتي فجأة.', 'Die Inspiration kommt plötzlich.'],
  ['هذا عمل أصيل.', 'Das ist ein originelles Werk.']
], [
  ['Im Themenfeld «Kreativität und Innovation (C1)»: Welche Ergänzung vervollständigt «Die ___ ist wichtig.» sinnvoll?', ['Kreativität', 'Idee', 'Inspiration'], 'Kreativität', 'الإبداع.'],
  ['Ich habe eine ___', ['Idee', 'Kreativität', 'Originalität'], 'Idee', 'فكرة.'],
  ['« die Inspiration » bedeutet:', ['الإلهام', 'الفكرة', 'الخيال'], 'الإلهام', 'الإلهام.'],
  ['« die Originalität » bedeutet:', ['الأصالة', 'الإبداع', 'الخيال'], 'الأصالة', 'الأصالة.']
]),

L(92, 'Kritisches Denken (C1)', [
  ['das kritische Denken', 'التفكير النقدي'], ['die Analyse', 'التحليل'], ['die Bewertung', 'التقييم'], ['das Argument', 'الحجة'],
  ['der Beweis', 'الدليل'], ['die Quelle', 'المصدر'], ['die Verzerrung', 'التحيز'], ['die Logik', 'المنطق'],
  ['objektiv', 'موضوعي'], ['subjektiv', 'ذاتي']
], [
  ['التفكير النقدي مهم.', 'Das kritische Denken ist wichtig.'],
  ['حللت المشكلة.', 'Ich habe das Problem analysiert.'],
  ['هذه حجة قوية.', 'Das ist ein starkes Argument.'],
  ['هذا تحيز واضح.', 'Das ist eine klare Verzerrung.']
], [
  ['Das kritische ___ ist wichtig.', ['Denken', 'Logik', 'Analyse'], 'Denken', 'التفكير.'],
  ['Ich habe das Problem ___', ['analysiert', 'bewertet', 'argumentiert'], 'analysiert', 'حللت.'],
  ['« die Verzerrung » bedeutet:', ['التحيز', 'المنطق', 'الدليل'], 'التحيز', 'التحيز.'],
  ['« subjektiv » bedeutet:', ['ذاتي', 'موضوعي', 'منطقي'], 'ذاتي', 'الذاتي.']
]),

L(93, 'Methodologie der Forschung (C1)', [
  ['die Methodologie', 'المنهجية'], ['die Forschung', 'البحث'], ['die Hypothese', 'الفرضية'], ['die Stichprobe', 'العينة'],
  ['die Daten', 'البيانات'], ['die Analyse', 'التحليل'], ['die Ergebnisse', 'النتائج'], ['die Schlussfolgerung', 'الخلاصة'],
  ['die Quelle', 'المصدر'], ['die Referenz', 'المرجع']
], [
  ['المنهجية واضحة.', 'Die Methodologie ist klar.'],
  ['الفرضية تحتاج إلى تحقق.', 'Die Hypothese muss verifiziert werden.'],
  ['العينة صغيرة.', 'Die Stichprobe ist klein.'],
  ['النتائج مهمة.', 'Die Ergebnisse sind wichtig.']
], [
  ['Bezogen auf «Methodologie der Forschung (C1)»: Welche Form passt in «Die ___ ist klar.»?', ['Methodologie', 'Hypothese', 'Schlussfolgerung'], 'Methodologie', 'المنهجية.'],
  ['Die ___ ist klein.', ['Stichprobe', 'Hypothese', 'Ergebnisse'], 'Stichprobe', 'العينة.'],
  ['« die Schlussfolgerung » bedeutet:', ['الخلاصة', 'النتيجة', 'الفرضية'], 'الخلاصة', 'الخلاصة.'],
  ['« die Referenz » bedeutet:', ['المرجع', 'المصدر', 'البيانات'], 'المرجع', 'المرجع.']
]),

L(94, 'Akademisches Schreiben (C1)', [
  ['die Redaktion', 'التحرير'], ['der Aufsatz', 'المقال'], ['die Dissertation', 'الأطروحة'], ['die Einleitung', 'المقدمة'],
  ['die Entwicklung', 'التطوير'], ['der Schluss', 'الخاتمة'], ['die These', 'الأطروحة'], ['das Argument', 'الحجة'],
  ['das Zitat', 'الاقتباس'], ['die Bibliografie', 'الببليوغرافيا']
], [
  ['أكتب مقالاً.', 'Ich schreibe einen Aufsatz.'],
  ['تحدد المقدمة الإطار النظري وسؤال البحث.', 'Die Einleitung skizziert den theoretischen Rahmen und die Forschungsfrage.'],
  ['الخلاصة واضحة.', 'Der Schluss ist klar.'],
  ['أضفت اقتباساً.', 'Ich habe ein Zitat hinzugefügt.']
], [
  ['Ich schreibe einen ___', ['Aufsatz', 'Zitat', 'Entwicklung'], 'Aufsatz', 'مقال.'],
  ['Bezogen auf «Akademisches Schreiben (C1)»: Welche Form passt in «Die ___ ist wichtig.»?', ['Einleitung', 'Aufsatz', 'Zitat'], 'Einleitung', 'المقدمة.'],
  ['« die Dissertation » bedeutet:', ['الأطروحة', 'المقال', 'الخلاصة'], 'الأطروحة', 'الأطروحة.'],
  ['« die Bibliografie » bedeutet:', ['الببليوغرافيا', 'الاقتباس', 'المقدمة'], 'الببليوغرافيا', 'الببليوغرافيا.']
]),

L(95, 'Präsentationen und Vorträge (C1)', [
  ['die Präsentation', 'العرض'], ['die Folie', 'الشريحة'], ['der Plan', 'الخطة'], ['die Einleitung', 'المقدمة'],
  ['der Inhalt', 'المحتوى'], ['der Schluss', 'الخلاصة'], ['das Handout', 'النشرة'], ['visuell', 'بصري'],
  ['das Publikum', 'الجمهور'], ['die Frage', 'السؤال']
], [
  ['العرض جاهز.', 'Die Präsentation ist fertig.'],
  ['أوضح في مستهل العرض سؤال البحث وبنية المحاضرة.', 'Zu Beginn des Vortrags erläutere ich die Fragestellung und den Aufbau.'],
  ['الجمهور يطرح أسئلة.', 'Das Publikum stellt Fragen.'],
  ['العرض واضح.', 'Die Präsentation ist klar.']
], [
  ['Die ___ ist fertig.', ['Präsentation', 'Einleitung', 'Schluss'], 'Präsentation', 'العرض.'],
  ['Das ___ stellt Fragen.', ['Publikum', 'Einleitung', 'Handout'], 'Publikum', 'الجمهور.'],
  ['« die Folie » bedeutet:', ['الشريحة', 'العرض', 'الخطة'], 'الشريحة', 'الشريحة.'],
  ['« visuell » bedeutet:', ['بصري', 'دعم', 'محتوى'], 'بصري', 'البصري.']
]),

L(96, 'Öffentliches Sprechen (C1)', [
  ['das Sprechen', 'الكلام'], ['die Rede', 'الخطاب'], ['das Publikum', 'الجمهور'], ['die Stimme', 'الصوت'],
  ['die Geste', 'الإيماءة'], ['der Blick', 'النظرة'], ['das Vertrauen', 'الثقة'], ['die Eloquenz', 'الفصاحة'],
  ['die Artikulation', 'النطق'], ['die Pause', 'التوقف']
], [
  ['ألقي خطاباً.', 'Ich halte eine Rede.'],
  ['الجمهور كبير.', 'Das Publikum ist zahlreich.'],
  ['الثقة مهمة.', 'Das Vertrauen ist wichtig.'],
  ['الفصاحة مهمة.', 'Die Eloquenz ist wichtig.']
], [
  ['Ich halte eine ___', ['Rede', 'Publikum', 'Geste'], 'Rede', 'خطاب.'],
  ['Das ___ ist zahlreich.', ['Publikum', 'Rede', 'Blick'], 'Publikum', 'الجمهور.'],
  ['« die Eloquenz » bedeutet:', ['الفصاحة', 'الثقة', 'الصوت'], 'الفصاحة', 'الفصاحة.'],
  ['« die Artikulation » bedeutet:', ['النطق', 'التوقف', 'الإيماءة'], 'النطق', 'النطق.']
]),

L(97, 'Debatte und Diskussion (C1)', [
  ['die Debatte', 'النقاش'], ['das Argument', 'الحجة'], ['das Gegenargument', 'الحجة المضادة'], ['die Meinung', 'الرأي'],
  ['der Standpunkt', 'الموقف'], ['die Einigung', 'الاتفاق'], ['die Meinungsverschiedenheit', 'الخلاف'], ['überzeugen', 'يقنع'],
  ['verteidigen', 'يدافع'], ['widerlegen', 'يدحض']
], [
  ['النقاش مثير.', 'Die Debatte ist interessant.'],
  ['تستند حجتي إلى نتائج تجريبية قابلة للتحقق.', 'Mein Argument stützt sich auf überprüfbare empirische Befunde.'],
  ['لدينا خلاف.', 'Wir haben eine Meinungsverschiedenheit.'],
  ['أريد أن أدافع عن رأيي.', 'Ich möchte meine Meinung verteidigen.']
], [
  ['Bezogen auf «Debatte und Diskussion (C1)»: Welche Form passt in «Die ___ ist interessant.»?', ['Debatte', 'Argument', 'Meinungsverschiedenheit'], 'Debatte', 'النقاش.'],
  ['Bezogen auf «Debatte und Diskussion (C1)»: Welche Form passt in «Mein ___ ist stark.»?', ['Argument', 'Debatte', 'Standpunkt'], 'Argument', 'حجة.'],
  ['« verteidigen » bedeutet:', ['يدافع', 'يدحض', 'يقنع'], 'يدافع', 'يدافع.'],
  ['« widerlegen » bedeutet:', ['يدحض', 'يدافع', 'يقنع'], 'يدحض', 'يدحض.']
]),

L(98, 'Essay und Abhandlung (C1)', [
  ['der Essay', 'المقال'], ['die These', 'الأطروحة'], ['das Argument', 'الحجة'], ['das Beispiel', 'المثال'],
  ['das Gegenargument', 'الحجة المضادة'], ['die Widerlegung', 'الدحض'], ['der Schluss', 'الخلاصة'], ['die Einleitung', 'المقدمة'],
  ['die Struktur', 'الهيكل'], ['der Stil', 'الأسلوب']
], [
  ['المقال منظم.', 'Der Essay ist strukturiert.'],
  ['تُدعَم الأطروحة لاحقاً بمصادر متخصصة وأدلة مترابطة.', 'Die These wird im weiteren Verlauf durch einschlägige Quellen und schlüssige Belege gestützt.'],
  ['أضفت مثالاً.', 'Ich habe ein Beispiel hinzugefügt.'],
  ['الخلاصة قوية.', 'Der Schluss ist stark.']
], [
  ['Der ___ ist strukturiert.', ['Essay', 'Beispiel', 'Stil'], 'Essay', 'مقال.'],
  ['Welcher Ausdruck passt im fachlichen Kontext «Essay und Abhandlung (C1)» zu «Die ___ ist klar.»?', ['These', 'Schluss', 'Einleitung'], 'These', 'أطروحة.'],
  ['« die Struktur » bedeutet:', ['الهيكل', 'الأسلوب', 'الخلاصة'], 'الهيكل', 'الهيكل.'],
  ['Wie nennt man die charakteristische sprachliche Gestaltung eines Essays?', ['الأسلوب', 'الهيكل', 'الأطروحة'], 'الأسلوب', 'الأسلوب.']
]),

L(99, 'Leseverstehen (C1)', [
  ['das Leseverstehen', 'فهم المقروء'], ['der Text', 'النص'], ['die Hauptidee', 'الفكرة الرئيسية'], ['das Detail', 'التفصيل'],
  ['der Kontext', 'السياق'], ['die Bedeutung', 'المعنى'], ['die Inferenz', 'الاستنتاج'], ['der Wortschatz', 'المفردات'],
  ['die Struktur', 'الهيكل'], ['das Thema', 'الموضوع']
], [
  ['الفكرة الرئيسية واضحة.', 'Die Hauptidee ist klar.'],
  ['السياق يساعد على الفهم.', 'Der Kontext hilft beim Verstehen.'],
  ['هذا استنتاج صحيح.', 'Das ist eine korrekte Inferenz.'],
  ['المفردات صعبة.', 'Der Wortschatz ist schwierig.']
], [
  ['Für «Leseverstehen (C1)»: Welche Ergänzung macht «Die ___ ist klar.» grammatisch und inhaltlich korrekt?', ['Hauptidee', 'Detail', 'Inferenz'], 'Hauptidee', 'الفكرة الرئيسية.'],
  ['Der ___ hilft beim Verstehen.', ['Kontext', 'Bedeutung', 'Text'], 'Kontext', 'السياق.'],
  ['« die Inferenz » bedeutet:', ['الاستنتاج', 'السياق', 'التفصيل'], 'الاستنتاج', 'الاستنتاج.'],
  ['« das Thema » bedeutet:', ['الموضوع', 'التفصيل', 'الهيكل'], 'الموضوع', 'الموضوع.']
]),

L(100, 'Abschlussprüfung C1', [
  ['die Erfahrung', 'الخبرة'], ['verbessern', 'يحسن'], ['erreichen', 'يحقق'], ['die Gelegenheit', 'الفرصة'],
  ['die Herausforderung', 'التحدي'], ['das Selbstvertrauen', 'الثقة'], ['der Erfolg', 'النجاح'], ['die Reise', 'الرحلة'],
  ['das Ziel', 'الهدف'], ['die Ausdauer', 'المثابرة']
], [
  ['تعلمت من تجربتي.', 'Ich habe aus meiner Erfahrung gelernt.'],
  ['أريد تحسين لغتي.', 'Ich möchte meine Sprache verbessern.'],
  ['هذه فرصة رائعة.', 'Das ist eine großartige Gelegenheit.'],
  ['التحديات تجعلنا أقوى.', 'Herausforderungen machen uns stärker.']
], [
  ['Ich möchte mein Deutsch ___', ['verbessern', 'erreichen', 'herausfordern'], 'verbessern', 'أحسّن.'],
  ['Das ist eine große ___', ['Gelegenheit', 'Ausdauer', 'Ziel'], 'Gelegenheit', 'فرصة.'],
  ['« die Ausdauer » bedeutet:', ['المثابرة', 'النجاح', 'التحدي'], 'المثابرة', 'المثابرة.'],
  ['« das Selbstvertrauen » bedeutet:', ['الثقة', 'النجاح', 'الخبرة'], 'الثقة', 'الثقة.']
])

);

/* ===== فحص السلامة ===== */
(function validateDeC1() {
  const lessons = window.LESSONS_C1;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'de-c1-' + String(index + 1).padStart(3, '0');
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

  const nonReviewPrompts = lessons
    .filter(lesson => !/review|wiederholung|مراجعة/i.test(lesson.t || ''))
    .flatMap(lesson => lesson.c.map(item =>
      String(item[0] || '').normalize('NFKC').toLocaleLowerCase('de-DE').replace(/[\s\p{P}]+/gu, ' ').trim()
    ))
    .filter(Boolean);
  if (new Set(nonReviewPrompts).size !== nonReviewPrompts.length) {
    throw new Error('Repeated German C1 non-review assessment stems detected.');
  }

  if (errors.length) {
    console.error('DE C1 validation errors:', errors);
  } else {
    console.log('DE C1 loaded successfully: 100 lessons.');
  }
})();

})();