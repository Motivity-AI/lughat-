(function () {
'use strict';

/*
 * LUGHAT GLOBAL — Italiano A1
 * Editorial foundation batch: lessons 001–010.
 * This file is intentionally not published in languages.json yet.
 * Each lesson contains vocabulary, contextual examples and four explained checks.
 */
window.LESSONS_A1 = [];

const L = (n, t, w, s, c) => ({
  id: 'it-a1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

window.LESSONS_A1.push(
L(1, 'Saluti e formule di cortesia — التحيات واللباقة', [
  ['ciao', 'مرحباً / وداعاً (غير رسمي)'], ['buongiorno', 'صباح الخير / نهارك سعيد'], ['buonasera', 'مساء الخير'], ['arrivederci', 'إلى اللقاء'], ['per favore', 'من فضلك'], ['grazie', 'شكراً'], ['prego', 'العفو / تفضل'], ['scusa', 'عذراً (لشخص واحد وبشكل غير رسمي)']
], [
  ['Buongiorno, signora Rossi.', 'صباح الخير، سيدتي روسّي.'],
  ['Ciao, Luca! Come stai?', 'مرحباً يا لوكا! كيف حالك؟'],
  ['Grazie per il tuo aiuto.', 'شكراً على مساعدتك.'],
  ['Arrivederci e buona giornata.', 'إلى اللقاء ويوم سعيد.']
], [
  ['Quale formula è più adatta a un incontro formale al mattino?', ['Buongiorno', 'Ciao', 'A dopo'], 'Buongiorno', 'Buongiorno مناسبة للتحية المهذبة في الصباح.'],
  ['Come si dice «شكراً» in italiano?', ['Prego', 'Grazie', 'Scusa'], 'Grazie', 'Grazie تعني شكراً، أما Prego فتأتي غالباً رداً عليها.'],
  ['«Arrivederci» significa…', ['إلى اللقاء', 'صباح الخير', 'من فضلك'], 'إلى اللقاء', 'Arrivederci صيغة وداع مهذبة.'],
  ['Quale parola è informale?', ['Ciao', 'Buonasera', 'Arrivederci'], 'Ciao', 'Ciao تُستخدم عادةً مع الأصدقاء والمعارف.']
]),

L(2, 'Presentarsi — تقديم النفس', [
  ['mi chiamo', 'اسمي'], ['nome', 'اسم'], ['cognome', 'اسم العائلة'], ['piacere', 'تشرفت / سررت بلقائك'], ['sono', 'أنا أكون / أنا'], ['di', 'من (للأصل)'], ['vengo', 'آتي'], ['abito', 'أسكن']
], [
  ['Mi chiamo Sara Hassan.', 'اسمي سارة حسن.'],
  ['Il mio cognome è Ali.', 'اسم عائلتي علي.'],
  ['Sono di Khartoum, ma abito a Dubai.', 'أنا من الخرطوم، لكنني أسكن في دبي.'],
  ['Piacere di conoscerti.', 'سعيد بالتعرّف إليك.']
], [
  ['Come si dice «اسمي ماركو»?', ['Mi chiamo Marco', 'Sono Marco di nome', 'Io chiamare Marco'], 'Mi chiamo Marco', 'Mi chiamo هي الصيغة الطبيعية للتعريف بالاسم.'],
  ['«Cognome» indica…', ['اسم العائلة', 'الاسم الأول', 'العمر'], 'اسم العائلة', 'Cognome هو اسم العائلة، وNome هو الاسم الشخصي.'],
  ['Completa: «Sono ___ Roma».', ['di', 'a', 'con'], 'di', 'نستخدم di للتعبير عن الأصل: essere di Roma.'],
  ['«Abito a Dubai» significa…', ['أسكن في دبي', 'أعمل في دبي', 'أسافر إلى دبي'], 'أسكن في دبي', 'Abitare تعني يسكن، وa تُستخدم مع اسم المدينة.']
]),

L(3, 'Pronomi e verbo essere — الضمائر وفعل essere', [
  ['io', 'أنا'], ['tu', 'أنت'], ['lui', 'هو'], ['lei', 'هي / حضرتك'], ['noi', 'نحن'], ['voi', 'أنتم'], ['loro', 'هم'], ['essere', 'يكون']
], [
  ['Io sono studente.', 'أنا طالب.'],
  ['Lei è italiana.', 'هي إيطالية.'],
  ['Noi siamo amici.', 'نحن أصدقاء.'],
  ['Loro sono a casa.', 'هم في المنزل.']
], [
  ['Completa: «Io ___ felice».', ['sono', 'sei', 'è'], 'sono', 'تصريف essere مع io هو sono.'],
  ['Qual è la forma corretta con «tu»?', ['tu sei', 'tu sono', 'tu è'], 'tu sei', 'التصريف مع tu هو sei.'],
  ['Completa: «Maria ___ italiana».', ['è', 'sei', 'siamo'], 'è', 'نستخدم è مع lui وlei ومع الاسم المفرد.'],
  ['«Noi siamo» significa…', ['نحن نكون / نحن', 'أنتم تكونون', 'هم يكونون'], 'نحن نكون / نحن', 'Siamo هو تصريف essere مع noi.']
]),

L(4, 'Avere, età e numeri — avere والعمر والأرقام', [
  ['avere', 'يملك / لديه'], ['ho', 'لديّ'], ['hai', 'لديك'], ['ha', 'لديه / لديها'], ['anni', 'سنوات (للعمر)'], ['venti', 'عشرون'], ['trenta', 'ثلاثون'], ['quaranta', 'أربعون']
], [
  ['Ho venticinque anni.', 'عمري خمس وعشرون سنة.'],
  ['Hai una penna?', 'هل لديك قلم؟'],
  ['Mio fratello ha trenta anni.', 'عمر أخي ثلاثون عاماً.'],
  ['Abbiamo due biglietti.', 'لدينا تذكرتان.']
], [
  ['Come si dice «عمري عشرون سنة»?', ['Ho venti anni', 'Sono venti anni', 'È venti anni'], 'Ho venti anni', 'في الإيطالية يُعبّر عن العمر بالفعل avere: ho venti anni.'],
  ['Completa: «Tu ___ una macchina».', ['hai', 'ho', 'ha'], 'hai', 'Hai هو تصريف avere مع tu.'],
  ['«Ha» si usa con…', ['lui / lei', 'io', 'noi'], 'lui / lei', 'Ha هو تصريف avere مع الغائب المفرد.'],
  ['Quanto fa «venti + dieci»?', ['trenta', 'quaranta', 'dodici'], 'trenta', 'Venti تعني 20 وdieci تعني 10؛ الناتج trenta أي 30.']
]),

L(5, 'La famiglia — العائلة', [
  ['la famiglia', 'العائلة'], ['la madre', 'الأم'], ['il padre', 'الأب'], ['il fratello', 'الأخ'], ['la sorella', 'الأخت'], ['i genitori', 'الوالدان'], ['il figlio', 'الابن'], ['la figlia', 'الابنة']
], [
  ['La mia famiglia è numerosa.', 'عائلتي كبيرة العدد.'],
  ['Mia madre si chiama Amal.', 'اسم أمي أمل.'],
  ['Ho un fratello e due sorelle.', 'لدي أخ واحد وأختان.'],
  ['I miei genitori abitano in Sudan.', 'والداي يسكنان في السودان.']
], [
  ['«La madre» significa…', ['الأم', 'الأخت', 'الابنة'], 'الأم', 'Madre تعني الأم، وأداة الاسم هنا la.'],
  ['Qual è il plurale di «il fratello»?', ['i fratelli', 'le fratello', 'gli fratella'], 'i fratelli', 'جمع fratello هو fratelli، ويأخذ أداة الجمع i.'],
  ['Completa: «Mio padre ___ Ahmed».', ['si chiama', 'mi chiamo', 'ti chiami'], 'si chiama', 'مع الغائب المفرد نقول si chiama أي اسمه.'],
  ['«I genitori» indica…', ['الأب والأم', 'الأبناء', 'الأصدقاء'], 'الأب والأم', 'Genitori تعني الوالدين.']
]),

L(6, 'Articoli e genere — أدوات التعريف والتذكير والتأنيث', [
  ['il', 'أداة تعريف للمذكر المفرد'], ['lo', 'أداة تعريف للمذكر قبل أصوات محددة'], ['la', 'أداة تعريف للمؤنث المفرد'], ['l’', 'أداة قبل حرف متحرك'], ['i', 'أداة جمع المذكر'], ['gli', 'أداة جمع المذكر مع lo وبعض الحالات'], ['le', 'أداة جمع المؤنث'], ['un / una', 'أداة نكرة للمذكر / المؤنث']
], [
  ['Il libro è nuovo.', 'الكتاب جديد.'],
  ['La casa è grande.', 'المنزل كبير.'],
  ['L’amico di Paolo è simpatico.', 'صديق باولو لطيف.'],
  ['Le ragazze sono italiane.', 'الفتيات إيطاليات.']
], [
  ['Quale articolo è corretto: ___ casa?', ['la', 'il', 'lo'], 'la', 'Casa اسم مؤنث مفرد، لذلك نقول la casa.'],
  ['Completa: «___ libro è interessante».', ['Il', 'La', 'Le'], 'Il', 'Libro اسم مذكر مفرد يبدأ بحرف عادي، فنستخدم il.'],
  ['Qual è il plurale di «la ragazza»?', ['le ragazze', 'i ragazze', 'gli ragazza'], 'le ragazze', 'الأسماء المؤنثة المنتهية بـ-a تتحول غالباً إلى -e وتأخذ le.'],
  ['Quando si usa «l’»?', ['قبل اسم يبدأ بحرف متحرك', 'مع كل جمع', 'فقط مع أسماء المدن'], 'قبل اسم يبدأ بحرف متحرك', 'تُختصر أداة التعريف أمام حرف متحرك: l’amico أو l’amica.']
]),

L(7, 'Cibo e pasti — الطعام والوجبات', [
  ['il pane', 'الخبز'], ['la pasta', 'المعكرونة'], ['il riso', 'الأرز'], ['la carne', 'اللحم'], ['il pesce', 'السمك'], ['la verdura', 'الخضروات'], ['la frutta', 'الفاكهة'], ['la colazione', 'الإفطار']
], [
  ['A colazione mangio pane e frutta.', 'أتناول الخبز والفاكهة في الإفطار.'],
  ['Preferisco il pesce alla carne.', 'أفضل السمك على اللحم.'],
  ['La pasta è molto buona.', 'المعكرونة لذيذة جداً.'],
  ['Bevo acqua durante il pranzo.', 'أشرب الماء أثناء الغداء.']
], [
  ['«Il riso» significa…', ['الأرز', 'الخبز', 'السمك'], 'الأرز', 'Riso تعني الأرز.'],
  ['Quale verbo significa «يأكل»?', ['mangiare', 'dormire', 'partire'], 'mangiare', 'Mangiare هو المصدر الذي يعني يأكل.'],
  ['«La colazione» è…', ['وجبة الإفطار', 'وجبة العشاء', 'الحلوى'], 'وجبة الإفطار', 'Colazione هي وجبة الصباح.'],
  ['Completa: «Io ___ acqua».', ['bevo', 'bevi', 'beve'], 'bevo', 'Bevo هو تصريف bere مع io.']
]),

L(8, 'Al bar: ordinare — في المقهى وطلب المشروبات', [
  ['un caffè', 'قهوة إسبريسو'], ['un cappuccino', 'كابتشينو'], ['un tè', 'شاي'], ['un’acqua', 'ماء'], ['il conto', 'الحساب'], ['vorrei', 'أودّ'], ['quanto costa?', 'كم السعر؟'], ['da portare via', 'للسفري']
], [
  ['Buongiorno, vorrei un cappuccino.', 'صباح الخير، أود كابتشينو.'],
  ['Un caffè e un bicchiere d’acqua, per favore.', 'قهوة وكوب ماء، من فضلك.'],
  ['Quanto costa il cappuccino?', 'كم سعر الكابتشينو؟'],
  ['Il conto, per favore. Grazie.', 'الحساب من فضلك. شكراً.']
], [
  ['Quale frase è più cortese per ordinare?', ['Vorrei un tè, per favore', 'Dammi tè adesso', 'Io tè'], 'Vorrei un tè, per favore', 'Vorrei صيغة مهذبة بمعنى أودّ.'],
  ['«Il conto» significa…', ['الحساب', 'القائمة', 'المطبخ'], 'الحساب', 'في المقهى والمطعم، il conto هو الفاتورة أو الحساب.'],
  ['Come chiedi il prezzo?', ['Quanto costa?', 'Dove abiti?', 'Come ti chiami?'], 'Quanto costa?', 'Quanto costa? تعني كم يكلف أو كم السعر؟'],
  ['«Da portare via» significa…', ['للسفري', 'على الطاولة', 'مجاناً'], 'للسفري', 'تُستخدم عند طلب الطعام أو الشراب لأخذه خارج المكان.']
]),

L(9, 'La città e le indicazioni — المدينة والاتجاهات', [
  ['la strada', 'الشارع / الطريق'], ['la piazza', 'الساحة'], ['la stazione', 'المحطة'], ['la farmacia', 'الصيدلية'], ['a destra', 'إلى اليمين'], ['a sinistra', 'إلى اليسار'], ['dritto', 'مباشرة / إلى الأمام'], ['vicino', 'قريب']
], [
  ['La farmacia è vicino alla stazione.', 'الصيدلية قريبة من المحطة.'],
  ['Vai sempre dritto.', 'واصل السير إلى الأمام.'],
  ['La banca è a destra della piazza.', 'البنك على يمين الساحة.'],
  ['Scusi, dov’è la stazione?', 'عذراً، أين المحطة؟']
], [
  ['«A sinistra» indica…', ['إلى اليسار', 'إلى اليمين', 'إلى الأمام'], 'إلى اليسار', 'Sinistra تعني اليسار.'],
  ['Come chiedi «أين المحطة؟»?', ['Dov’è la stazione?', 'Quanto costa la stazione?', 'Chi è la stazione?'], 'Dov’è la stazione?', 'Dov’è تعني أين يوجد؟'],
  ['«Vai dritto» significa…', ['واصل إلى الأمام', 'انعطف يساراً', 'ارجع إلى الخلف'], 'واصل إلى الأمام', 'Dritto هنا تعني بشكل مستقيم.'],
  ['La farmacia è «vicino» alla banca: è…', ['قريبة من البنك', 'بعيدة عن البنك', 'داخل البنك'], 'قريبة من البنك', 'Vicino تعني قريب، وvicina تُستخدم مع الاسم المؤنث.']
]),

L(10, 'La routine quotidiana — الروتين اليومي والمضارع', [
  ['svegliarsi', 'يستيقظ'], ['alzarsi', 'ينهض من السرير'], ['fare colazione', 'يتناول الإفطار'], ['lavorare', 'يعمل'], ['studiare', 'يدرس'], ['pranzare', 'يتناول الغداء'], ['tornare', 'يعود'], ['dormire', 'ينام']
], [
  ['Mi sveglio alle sette.', 'أستيقظ في الساعة السابعة.'],
  ['Faccio colazione prima di lavorare.', 'أتناول الإفطار قبل العمل.'],
  ['Studio italiano ogni sera.', 'أدرس الإيطالية كل مساء.'],
  ['Torno a casa e dormo alle undici.', 'أعود إلى المنزل وأنام في الساعة الحادية عشرة.']
], [
  ['Completa: «Io ___ italiano ogni giorno».', ['studio', 'studi', 'studia'], 'studio', 'مع io نستخدم studio من الفعل studiare.'],
  ['«Mi sveglio» significa…', ['أستيقظ', 'أعمل', 'أعود'], 'أستيقظ', 'Svegliarsi فعل انعكاسي، وmi sveglio تعني أستيقظ.'],
  ['Quale espressione indica la colazione?', ['fare colazione', 'fare dormire', 'fare stazione'], 'fare colazione', 'Fare colazione تعني يتناول الإفطار.'],
  ['Completa: «Luca ___ alle undici».', ['dorme', 'dormi', 'dormo'], 'dorme', 'مع Luca (هو) نستخدم dorme من dormire.']
])
,
L(11, 'La casa e le stanze — المنزل والغرف', [
  ['la casa','المنزل'], ['la cucina','المطبخ'], ['il bagno','الحمّام'], ['la camera da letto','غرفة النوم'], ['il soggiorno','غرفة المعيشة'], ['la porta','الباب'], ['la finestra','النافذة'], ['il tavolo','الطاولة']
], [
  ['La cucina è piccola ma luminosa.','المطبخ صغير لكنه مضيء.'],
  ['La mia camera ha una grande finestra.','غرفة نومي بها نافذة كبيرة.'],
  ['Il bagno è vicino alla camera.','الحمّام قريب من الغرفة.'],
  ['Nel soggiorno c’è un divano.','توجد أريكة في غرفة المعيشة.']
], [
  ['Dove si cucina?',['In cucina','In bagno','In camera'],'In cucina','Cucina هي المطبخ، وفيه نُعد الطعام.'],
  ['«La finestra» significa…',['النافذة','الباب','الطاولة'],'النافذة','Finestra تعني نافذة.'],
  ['Completa: «Apro ___ porta».',['la','il','lo'],'la','Porta اسم مؤنث، لذلك نقول la porta.'],
  ['«La camera da letto» è…',['غرفة النوم','غرفة المعيشة','المطبخ'],'غرفة النوم','Camera da letto تعني غرفة النوم.']
]),
L(12, 'La città e i negozi — المدينة والمتاجر', [
  ['il supermercato','السوبرماركت'], ['il negozio','المتجر'], ['il mercato','السوق'], ['la banca','البنك'], ['l’ospedale','المستشفى'], ['l’ufficio postale','مكتب البريد'], ['il parco','الحديقة'], ['il centro','وسط المدينة']
], [
  ['Compro il pane al supermercato.','أشتري الخبز من السوبرماركت.'],
  ['La banca è in centro.','البنك في وسط المدينة.'],
  ['Il parco è aperto oggi.','الحديقة مفتوحة اليوم.'],
  ['Dov’è l’ufficio postale?','أين مكتب البريد؟']
], [
  ['Dove compri il pane?',['Al supermercato','All’ospedale','In banca'],'Al supermercato','Il supermercato هو السوبرماركت.'],
  ['«L’ospedale» significa…',['المستشفى','المتجر','الحديقة'],'المستشفى','Ospedale تعني المستشفى.'],
  ['Quale parola indica «وسط المدينة»?',['il centro','il mercato','il parco'],'il centro','Centro تعني المركز أو وسط المدينة.'],
  ['«Il negozio» è…',['المتجر','مكتب البريد','البنك'],'المتجر','Negozio تعني متجر.']
]),
L(13, 'Giorni, mesi e date — الأيام والشهور والتواريخ', [
  ['lunedì','الاثنين'], ['martedì','الثلاثاء'], ['mercoledì','الأربعاء'], ['giovedì','الخميس'], ['venerdì','الجمعة'], ['sabato','السبت'], ['domenica','الأحد'], ['il mese','الشهر']
], [
  ['Oggi è lunedì.','اليوم الاثنين.'],
  ['Il corso inizia a settembre.','تبدأ الدورة في سبتمبر.'],
  ['La riunione è venerdì mattina.','الاجتماع صباح الجمعة.'],
  ['Il mio compleanno è il cinque maggio.','عيد ميلادي في الخامس من مايو.']
], [
  ['Qual è il giorno dopo martedì?',['mercoledì','lunedì','venerdì'],'mercoledì','Mercoledì هو الأربعاء، ويأتي بعد martedì.'],
  ['«Domenica» significa…',['الأحد','السبت','الخميس'],'الأحد','Domenica هو يوم الأحد.'],
  ['Completa: «Oggi ___ venerdì».',['è','sono','ho'],'è','نستخدم è للمفرد: Oggi è venerdì.'],
  ['«Il mese» significa…',['الشهر','الأسبوع','السنة'],'الشهر','Mese تعني الشهر.']
]),
L(14, 'L’ora e gli orari — الساعة والمواعيد', [
  ['che ore sono?','كم الساعة؟'], ['è l’una','الساعة الواحدة'], ['sono le due','الساعة الثانية'], ['mezzogiorno','الظهر'], ['mezzanotte','منتصف الليل'], ['e mezzo','والنصف'], ['un quarto','ربع ساعة'], ['in punto','تماماً']
], [
  ['Che ore sono? Sono le otto.','كم الساعة؟ إنها الثامنة.'],
  ['La lezione comincia alle nove e mezza.','يبدأ الدرس في التاسعة والنصف.'],
  ['Pranzo a mezzogiorno.','أتناول الغداء عند الظهر.'],
  ['Il treno parte alle sei in punto.','ينطلق القطار في السادسة تماماً.']
], [
  ['Come chiedi l’ora?',['Che ore sono?','Quanto anni hai?','Dove vai?'],'Che ore sono?','Che ore sono? هي الصيغة الشائعة للسؤال عن الوقت.'],
  ['«Mezzanotte» indica…',['منتصف الليل','الظهر','الصباح'],'منتصف الليل','Mezzanotte تعني منتصف الليل.'],
  ['«Sono le tre» significa…',['الساعة الثالثة','الساعة الواحدة','الساعة الخامسة'],'الساعة الثالثة','Sono le tre تعني إنها الثالثة.'],
  ['«In punto» significa…',['تماماً','تقريباً','متأخراً'],'تماماً','In punto تُستخدم للدلالة على الوقت المحدد تماماً.']
]),
L(15, 'La famiglia e le persone — وصف الأشخاص والعائلة', [
  ['alto','طويل القامة'], ['basso','قصير القامة'], ['giovane','شاب'], ['anziano','مسن'], ['simpatico','ودود / لطيف'], ['gentile','مهذب'], ['capelli','شعر'], ['occhi','عيون']
], [
  ['Mio fratello è alto e sportivo.','أخي طويل القامة ورياضي.'],
  ['Mia nonna ha i capelli bianchi.','جدتي شعرها أبيض.'],
  ['La nuova collega è molto gentile.','الزميلة الجديدة مهذبة جداً.'],
  ['Ha gli occhi verdi.','لديه/لديها عينان خضراوان.']
], [
  ['«Alto» descrive una persona…',['طويلة القامة','قصيرة القامة','متعبة'],'طويلة القامة','Alto تعني طويل القامة.'],
  ['«Capelli» significa…',['الشعر','العينان','اليدان'],'الشعر','Capelli تعني شعر الرأس.'],
  ['Qual è il contrario di «giovane»?',['anziano','alto','gentile'],'anziano','Anziano تعني مسن، وهي تقابل giovane في هذا السياق.'],
  ['«Gentile» descrive una persona…',['مهذبة','غاضبة','جائعة'],'مهذبة','Gentile تعني لطيفاً أو مهذباً.']
]),
L(16, 'Vestiti e colori — الملابس والألوان', [
  ['la camicia','القميص'], ['i pantaloni','السروال'], ['la giacca','السترة'], ['le scarpe','الأحذية'], ['il vestito','الفستان / اللباس'], ['rosso','أحمر'], ['blu','أزرق'], ['nero','أسود']
], [
  ['Oggi indosso una camicia bianca.','أرتدي اليوم قميصاً أبيض.'],
  ['Le scarpe sono nere.','الأحذية سوداء.'],
  ['Preferisco la giacca blu.','أفضل السترة الزرقاء.'],
  ['Questo vestito è rosso.','هذا الفستان أحمر.']
], [
  ['«Le scarpe» significa…',['الأحذية','القمصان','القبعات'],'الأحذية','Scarpe هي جمع scarpa وتعني الأحذية.'],
  ['Quale colore significa «أزرق»?',['blu','rosso','nero'],'blu','Blu هو اللون الأزرق.'],
  ['Completa: «Una ___ bianca».',['camicia','pantaloni','scarpe'],'camicia','Camicia مؤنث مفرد، وتناسبها una.'],
  ['«Nero» significa…',['أسود','أبيض','أحمر'],'أسود','Nero هو اللون الأسود للمذكر المفرد.']
]),
L(17, 'Fare acquisti — التسوق والشراء', [
  ['quanto costa?','كم سعره؟'], ['il prezzo','السعر'], ['costare','يكلّف'], ['comprare','يشتري'], ['pagare','يدفع'], ['contanti','نقداً'], ['la carta','البطاقة'], ['lo sconto','الخصم']
], [
  ['Quanto costa questa borsa?','كم سعر هذه الحقيبة؟'],
  ['Pago con la carta, grazie.','سأدفع بالبطاقة، شكراً.'],
  ['C’è uno sconto su questo prodotto?','هل يوجد خصم على هذا المنتج؟'],
  ['Compro due bottiglie d’acqua.','أشتري زجاجتي ماء.']
], [
  ['«Il prezzo» significa…',['السعر','الحجم','اللون'],'السعر','Prezzo تعني السعر.'],
  ['Come dici «أدفع نقداً»?',['Pago in contanti','Pago la strada','Compro contanti'],'Pago in contanti','In contanti تعني نقداً.'],
  ['«Lo sconto» è…',['الخصم','الإيصال','المتجر'],'الخصم','Sconto تعني خصماً أو تخفيضاً.'],
  ['Quale verbo significa «يشتري»?',['comprare','pagare','costare'],'comprare','Comprare هو فعل يشتري.']
]),
L(18, 'Trasporti e viaggi — المواصلات والسفر', [
  ['il treno','القطار'], ['l’autobus','الحافلة'], ['la metropolitana','المترو'], ['il biglietto','التذكرة'], ['la fermata','الموقف'], ['partire','يغادر'], ['arrivare','يصل'], ['il viaggio','الرحلة']
], [
  ['Prendo l’autobus per andare al lavoro.','أستقل الحافلة للذهاب إلى العمل.'],
  ['Il treno arriva alle dieci.','يصل القطار في العاشرة.'],
  ['Dov’è la fermata della metropolitana?','أين محطة المترو؟'],
  ['Devo comprare un biglietto.','يجب أن أشتري تذكرة.']
], [
  ['«Il treno» significa…',['القطار','الحافلة','السيارة'],'القطار','Treno تعني القطار.'],
  ['«La fermata» è…',['الموقف','التذكرة','المطار'],'الموقف','Fermata تعني موقف الحافلة أو محطة التوقف.'],
  ['Quale verbo significa «يصل»?',['arrivare','partire','comprare'],'arrivare','Arrivare تعني يصل، وpartire تعني يغادر.'],
  ['«Il biglietto» significa…',['التذكرة','الرحلة','الشارع'],'التذكرة','Biglietto تعني تذكرة.']
]),
L(19, 'Tempo atmosferico e stagioni — الطقس والفصول', [
  ['il tempo','الطقس'], ['il sole','الشمس'], ['la pioggia','المطر'], ['il vento','الرياح'], ['fa caldo','الجو حار'], ['fa freddo','الجو بارد'], ['la primavera','الربيع'], ['l’inverno','الشتاء']
], [
  ['Oggi fa molto caldo.','الجو حار جداً اليوم.'],
  ['In inverno fa freddo.','يكون الجو بارداً في الشتاء.'],
  ['Domani c’è il sole.','ستكون الشمس مشرقة غداً.'],
  ['Prendo l’ombrello perché piove.','آخذ المظلة لأن المطر يهطل.']
], [
  ['«Fa freddo» significa…',['الجو بارد','الجو حار','الجو مشمس'],'الجو بارد','Fa freddo تعني أن الطقس بارد.'],
  ['«La pioggia» significa…',['المطر','الرياح','الشمس'],'المطر','Pioggia تعني المطر.'],
  ['Quale stagione viene dopo l’inverno?',['la primavera','l’estate','l’autunno'],'la primavera','Primavera هو فصل الربيع ويأتي بعد الشتاء.'],
  ['«C’è il sole» indica…',['الشمس مشرقة','هناك مطر','الجو عاصف'],'الشمس مشرقة','Sole تعني الشمس، والتعبير c’è il sole يصف الجو المشمس.']
]),
L(20, 'Hobby e tempo libero — الهوايات ووقت الفراغ', [
  ['leggere','يقرأ'], ['ascoltare musica','يستمع إلى الموسيقى'], ['guardare un film','يشاهد فيلماً'], ['giocare','يلعب'], ['nuotare','يسبح'], ['cucinare','يطبخ'], ['camminare','يمشي'], ['nel tempo libero','في وقت الفراغ']
], [
  ['Nel tempo libero leggo un libro.','أقرأ كتاباً في وقت فراغي.'],
  ['Mi piace ascoltare musica italiana.','أحب الاستماع إلى الموسيقى الإيطالية.'],
  ['Il sabato gioco a calcio con gli amici.','ألعب كرة القدم مع الأصدقاء يوم السبت.'],
  ['A mia sorella piace nuotare.','أختي تحب السباحة.']
], [
  ['«Leggere» significa…',['يقرأ','يكتب','يسبح'],'يقرأ','Leggere هو فعل يقرأ.'],
  ['Come dici «أحب الموسيقى»?',['Mi piace la musica','Sono la musica','Ho musica'],'Mi piace la musica','Mi piace تعني يعجبني أو أحب.'],
  ['«Nuotare» significa…',['يسبح','يمشي','يطبخ'],'يسبح','Nuotare تعني السباحة.'],
  ['«Nel tempo libero» significa…',['في وقت الفراغ','في الصباح','في العمل'],'في وقت الفراغ','Tempo libero هو وقت الفراغ.']
])
,
L(21, 'Al ristorante — في المطعم', [
 ['il menù','قائمة الطعام'],['il cameriere','النادل'],['il tavolo','الطاولة'],['il piatto','الطبق'],['l’antipasto','المقبلات'],['il primo','الطبق الأول'],['il dolce','الحلوى'],['prenotare','يحجز']
], [
 ['Abbiamo prenotato un tavolo per due.','حجزنا طاولة لشخصين.'],
 ['Il menù, per favore.','قائمة الطعام من فضلك.'],
 ['Come primo prendo la pasta.','سأطلب المعكرونة طبقاً أولاً.'],
 ['Il dolce della casa è molto buono.','حلوى المطعم الخاصة لذيذة جداً.']
], [
 ['«Il menù» è…',['قائمة الطعام','الحساب','المطبخ'],'قائمة الطعام','Menù هي قائمة الأطعمة والمشروبات.'],
 ['Come chiedi un tavolo per due?',['Un tavolo per due, per favore','Due tavoli per uno','Il tavolo è due'],'Un tavolo per due, per favore','Un tavolo per due تعني طاولة لشخصين.'],
 ['«Il dolce» significa…',['الحلوى','المشروب','الخبز'],'الحلوى','Dolce تعني الحلوى أو الطبق الحلو.'],
 ['Quale verbo significa «يحجز»?',['prenotare','mangiare','pagare'],'prenotare','Prenotare هو فعل يحجز.']
]),
L(22, 'Albergo e alloggio — الفندق والإقامة', [
 ['l’albergo','الفندق'],['la camera','الغرفة'],['la prenotazione','الحجز'],['la reception','الاستقبال'],['la chiave','المفتاح'],['la colazione inclusa','الإفطار مشمول'],['il passaporto','جواز السفر'],['libero','متاح']
], [
 ['Ho una prenotazione a nome Ali.','لدي حجز باسم علي.'],
 ['La camera è al terzo piano.','الغرفة في الطابق الثالث.'],
 ['La colazione è inclusa nel prezzo?','هل الإفطار مشمول في السعر؟'],
 ['Avete una camera libera per stasera?','هل لديكم غرفة متاحة لهذه الليلة؟']
], [
 ['«La reception» è…',['الاستقبال','المطعم','المحطة'],'الاستقبال','Reception هي مكتب الاستقبال في الفندق.'],
 ['Come dici «لدي حجز»?',['Ho una prenotazione','Sono una prenotazione','Faccio prenotazione'],'Ho una prenotazione','Ho una prenotazione تعني لدي حجز.'],
 ['«Libero» in questo contesto significa…',['متاح','مغلق','غالي'],'متاح','Camera libera تعني غرفة شاغرة أو متاحة.'],
 ['«Il passaporto» è…',['جواز السفر','المفتاح','الحقيبة'],'جواز السفر','Passaporto هو جواز السفر.']
]),
L(23, 'Salute e farmacia — الصحة والصيدلية', [
 ['la farmacia','الصيدلية'],['il medico','الطبيب'],['la medicina','الدواء'],['la testa','الرأس'],['il mal di testa','الصداع'],['la febbre','الحمّى'],['stanco','متعب'],['aiutare','يساعد']
], [
 ['Dov’è la farmacia più vicina?','أين أقرب صيدلية؟'],
 ['Ho mal di testa.','أعاني من صداع.'],
 ['Mi sento stanco oggi.','أشعر بالتعب اليوم.'],
 ['Devo parlare con un medico.','يجب أن أتحدث مع طبيب.']
], [
 ['«Ho mal di testa» significa…',['أعاني من صداع','لدي حجز','أشعر بالجوع'],'أعاني من صداع','Mal di testa تعبير إيطالي عن الصداع.'],
 ['«La febbre» è…',['الحمّى','السعال','الحساسية'],'الحمّى','Febbre تعني الحمّى أو ارتفاع الحرارة.'],
 ['Come chiedi «أين أقرب صيدلية؟»?',['Dov’è la farmacia più vicina?','Quanto costa la farmacia?','Chi lavora in farmacia?'],'Dov’è la farmacia più vicina?','Più vicina تعني الأقرب في صيغة المؤنث.'],
 ['«Il medico» significa…',['الطبيب','المريض','الصيدلي'],'الطبيب','Medico تعني الطبيب.']
]),
L(24, 'Lavoro e professioni — العمل والمهن', [
 ['il lavoro','العمل'],['l’ufficio','المكتب'],['il collega','الزميل'],['l’insegnante','المعلم'],['l’ingegnere','المهندس'],['il cliente','العميل'],['lavorare','يعمل'],['cercare lavoro','يبحث عن عمل']
], [
 ['Lavoro in un ufficio a Dubai.','أعمل في مكتب في دبي.'],
 ['La mia collega parla italiano.','زميلتي تتحدث الإيطالية.'],
 ['Mio fratello è ingegnere.','أخي مهندس.'],
 ['Cerco un lavoro part-time.','أبحث عن عمل بدوام جزئي.']
], [
 ['«L’ufficio» significa…',['المكتب','المصنع','المتجر'],'المكتب','Ufficio هو المكتب أو مقر العمل الإداري.'],
 ['«L’ingegnere» è…',['المهندس','المعلم','العميل'],'المهندس','Ingegnere تعني مهندساً.'],
 ['Quale frase significa «أبحث عن عمل»?',['Cerco lavoro','Lavoro domani','Ho un collega'],'Cerco lavoro','Cercare lavoro تعني البحث عن عمل.'],
 ['«Il collega» è…',['الزميل','المدير','الزبون'],'الزميل','Collega تعني زميل العمل.']
]),
L(25, 'La scuola e lo studio — المدرسة والدراسة', [
 ['la scuola','المدرسة'],['l’università','الجامعة'],['la lezione','الدرس'],['il quaderno','الدفتر'],['la penna','القلم'],['il compito','الواجب'],['imparare','يتعلم'],['spiegare','يشرح']
], [
 ['Studio italiano all’università.','أدرس الإيطالية في الجامعة.'],
 ['La lezione comincia alle nove.','يبدأ الدرس في التاسعة.'],
 ['Scrivo la risposta sul quaderno.','أكتب الإجابة في الدفتر.'],
 ['L’insegnante spiega la grammatica.','يشرح المعلم القواعد.']
], [
 ['«Il quaderno» significa…',['الدفتر','الكتاب','القلم'],'الدفتر','Quaderno هو دفتر الكتابة.'],
 ['Quale verbo significa «يتعلم»?',['imparare','spiegare','dimenticare'],'imparare','Imparare يعني يتعلم.'],
 ['«La lezione» è…',['الدرس','الاستراحة','الامتحان'],'الدرس','Lezione تعني الدرس أو الحصة.'],
 ['Completa: «Io ___ italiano».',['studio','studia','studiamo'],'studio','مع io يكون تصريف studiare هو studio.']
]),
L(26, 'La casa: oggetti e faccende — أدوات المنزل والأعمال المنزلية', [
 ['il frigorifero','الثلاجة'],['la lavatrice','الغسالة'],['il letto','السرير'],['la sedia','الكرسي'],['pulire','ينظف'],['lavare','يغسل'],['cucinare','يطبخ'],['riordinare','يرتب']
], [
 ['Il frigorifero è in cucina.','الثلاجة في المطبخ.'],
 ['Devo pulire la casa oggi.','يجب أن أنظف المنزل اليوم.'],
 ['La lavatrice è nuova.','الغسالة جديدة.'],
 ['Riordino la camera ogni sabato.','أرتب الغرفة كل يوم سبت.']
], [
 ['«Il frigorifero» è…',['الثلاجة','الغسالة','الفرن'],'الثلاجة','Frigorifero تعني الثلاجة.'],
 ['Quale verbo significa «ينظف»?',['pulire','dormire','partire'],'pulire','Pulire يعني ينظف.'],
 ['«La sedia» significa…',['الكرسي','السرير','النافذة'],'الكرسي','Sedia تعني كرسي.'],
 ['«Riordinare» significa…',['يرتب','يشتري','يطبخ'],'يرتب','Riordinare يعني يعيد ترتيب الأشياء أو ينظمها.']
]),
L(27, 'Telefonare e comunicare — الاتصال والتواصل', [
 ['il telefono','الهاتف'],['il cellulare','الهاتف المحمول'],['il numero','الرقم'],['chiamare','يتصل / ينادي'],['rispondere','يرد'],['il messaggio','الرسالة'],['mandare','يرسل'],['ascoltare','يستمع']
], [
 ['Qual è il tuo numero di telefono?','ما رقم هاتفك؟'],
 ['Ti chiamo più tardi.','سأتصل بك لاحقاً.'],
 ['Mando un messaggio a mia madre.','أرسل رسالة إلى أمي.'],
 ['Puoi rispondere al telefono?','هل يمكنك الرد على الهاتف؟']
], [
 ['«Il cellulare» significa…',['الهاتف المحمول','الحاسوب','التلفاز'],'الهاتف المحمول','Cellulare تعني الهاتف المحمول.'],
 ['Come dici «أرسل رسالة»?',['Mando un messaggio','Ascolto un messaggio','Rispondo un numero'],'Mando un messaggio','Mandare un messaggio تعني إرسال رسالة.'],
 ['«Rispondere» significa…',['يرد','يتصل','ينتظر'],'يرد','Rispondere تعني يجيب أو يرد.'],
 ['«Più tardi» significa…',['لاحقاً','الآن','أمس'],'لاحقاً','Più tardi تعني في وقت لاحق.']
]),
L(28, 'Inviti e programmi — الدعوات والخطط', [
 ['l’invito','الدعوة'],['la festa','الحفلة'],['il compleanno','عيد الميلاد'],['insieme','معاً'],['venire','يأتي'],['accettare','يقبل'],['rifiutare','يرفض'],['magari','ربما / يا ليت']
], [
 ['Vuoi venire alla festa sabato?','هل تريد أن تأتي إلى الحفلة يوم السبت؟'],
 ['Grazie per l’invito!','شكراً على الدعوة!'],
 ['Sì, volentieri.','نعم، بكل سرور.'],
 ['Mi dispiace, non posso venire.','آسف، لا أستطيع الحضور.']
], [
 ['«L’invito» significa…',['الدعوة','الهدية','الموعد'],'الدعوة','Invito تعني دعوة.'],
 ['Quale risposta accetta un invito?',['Sì, volentieri','Non posso','Non lo so'],'Sì, volentieri','Sì, volentieri تعني نعم، بكل سرور.'],
 ['«Insieme» significa…',['معاً','وحدي','غداً'],'معاً','Insieme تعني معاً.'],
 ['«Non posso venire» significa…',['لا أستطيع الحضور','سآتي بالتأكيد','أريد الدعوة'],'لا أستطيع الحضور','Non posso تعني لا أستطيع، وvenire تعني يأتي.']
]),
L(29, 'Emozioni e stati d’animo — المشاعر والحالات', [
 ['felice','سعيد'],['triste','حزين'],['contento','مسرور'],['arrabbiato','غاضب'],['preoccupato','قلق'],['annoiato','يشعر بالملل'],['avere paura','يخاف'],['essere stanco','يكون متعباً']
], [
 ['Oggi sono molto felice.','أنا سعيد جداً اليوم.'],
 ['Sei preoccupato per l’esame?','هل أنت قلق بشأن الامتحان؟'],
 ['Mia sorella è un po’ triste.','أختي حزينة قليلاً.'],
 ['I bambini sono contenti.','الأطفال مسرورون.']
], [
 ['«Felice» significa…',['سعيد','غاضب','متعب'],'سعيد','Felice تعني سعيد.'],
 ['Qual è il contrario di «triste»?',['felice','annoiato','preoccupato'],'felice','Felice تعني سعيد، وهي عكس triste.'],
 ['«Avere paura» significa…',['يخاف','يضحك','ينام'],'يخاف','Avere paura تعني يشعر بالخوف.'],
 ['Completa: «Io sono ___».',['stanco','stanchi','stanche'],'stanco','المتحدث المفرد المذكر يقول sono stanco؛ والمؤنث stanca.']
]),
L(30, 'In città: chiedere informazioni — طلب المعلومات في المدينة', [
 ['scusi','عذراً (بصيغة رسمية)'],['come arrivo a…?','كيف أصل إلى…؟'],['lontano','بعيد'],['attraversare','يعبر'],['il semaforo','إشارة المرور'],['l’incrocio','التقاطع'],['girare','ينعطف'],['seguire','يتبع']
], [
 ['Scusi, come arrivo alla stazione?','عذراً، كيف أصل إلى المحطة؟'],
 ['Attraversi la strada al semaforo.','اعبر الشارع عند إشارة المرور.'],
 ['Giri a destra al prossimo incrocio.','انعطف يميناً عند التقاطع القادم.'],
 ['Segua questa strada per cinque minuti.','اتبع هذا الطريق لمدة خمس دقائق.']
], [
 ['«Lontano» significa…',['بعيد','قريب','مفتوح'],'بعيد','Lontano تعني بعيد، وعكسها vicino.'],
 ['Come dici «انعطف يميناً»?',['Giri a destra','Vada a sinistra','Attraversi la strada'],'Giri a destra','Girare a destra تعني الانعطاف يميناً.'],
 ['«Il semaforo» è…',['إشارة المرور','المحطة','الجسر'],'إشارة المرور','Semaforo تعني إشارة المرور.'],
 ['«Come arrivo alla stazione?» chiede…',['كيف أصل إلى المحطة؟','كم سعر التذكرة؟','أين تسكن؟'],'كيف أصل إلى المحطة؟','Come arrivo a…? تُستخدم للسؤال عن طريق الوصول إلى مكان.']
])

,
L(31, 'Al mercato: frutta e verdura — في السوق: الفاكهة والخضروات', [
 ['la mela','التفاحة'],['la banana','الموزة'],['l’arancia','البرتقالة'],['il pomodoro','الطماطم'],['la patata','البطاطس'],['la carota','الجزر'],['un chilo','كيلوغرام واحد'],['fresco','طازج']
], [
 ['Vorrei un chilo di mele, per favore.','أود كيلوغراماً من التفاح، من فضلك.'],
 ['Queste arance sono molto fresche.','هذه البرتقالات طازجة جداً.'],
 ['Quanto costano i pomodori?','كم سعر الطماطم؟'],
 ['Compro patate e carote per la cena.','أشتري البطاطس والجزر للعشاء.']
], [
 ['«La mela» significa…',['التفاحة','البرتقالة','الجزرة'],'التفاحة','Mela تعني تفاحة.'],
 ['Come chiedi «كيلوغرام من التفاح»?',['Un chilo di mele','Una mela di chilo','Un chilo mele'],'Un chilo di mele','نستخدم di بعد chilo قبل اسم المنتج.'],
 ['«Fresco» significa…',['طازج','مغلق','مالح'],'طازج','Fresco تعني طازج، وتتغير حسب جنس وعدد الاسم.'],
 ['Quale parola indica «البطاطس»?',['le patate','le carote','le arance'],'le patate','Patate هي جمع patata وتعني البطاطس.']
]),
L(32, 'Vestiti e accessori — الملابس والإكسسوارات', [
 ['la camicia','القميص'],['i pantaloni','السروال'],['la gonna','التنورة'],['le scarpe','الأحذية'],['la giacca','السترة'],['il cappello','القبعة'],['la taglia','المقاس'],['provare','يجرّب']
], [
 ['Cerco una camicia bianca.','أبحث عن قميص أبيض.'],
 ['Posso provare queste scarpe?','هل يمكنني تجربة هذه الأحذية؟'],
 ['Che taglia porta?','ما المقاس الذي ترتديه؟'],
 ['La giacca è troppo grande.','السترة كبيرة جداً.']
], [
 ['«Le scarpe» significa…',['الأحذية','القبعات','القمصان'],'الأحذية','Scarpe هي جمع scarpa وتعني الأحذية.'],
 ['Come chiedi «هل يمكنني تجربة هذه؟»?',['Posso provare queste?','Posso comprare ieri?','Dove sono queste?'],'Posso provare queste?','Posso provare تعني هل يمكنني أن أجرّب؟'],
 ['«La taglia» è…',['المقاس','السعر','اللون'],'المقاس','Taglia تعني مقاس الملابس أو الأحذية.'],
 ['«Troppo grande» significa…',['كبير جداً','صغير جداً','جديد تماماً'],'كبير جداً','Troppo تعني أكثر من اللازم، وgrande تعني كبير.']
]),
L(33, 'La giornata e gli impegni — اليوم والالتزامات', [
 ['l’appuntamento','الموعد'],['la mattina','الصباح'],['il pomeriggio','بعد الظهر'],['la sera','المساء'],['presto','مبكراً'],['tardi','متأخراً'],['occupato','مشغول'],['avere tempo','لديه وقت']
], [
 ['Ho un appuntamento alle dieci.','لدي موعد في العاشرة.'],
 ['La mattina lavoro e il pomeriggio studio.','أعمل صباحاً وأدرس بعد الظهر.'],
 ['Oggi sono molto occupata.','أنا مشغولة جداً اليوم.'],
 ['Hai tempo per un caffè stasera?','هل لديك وقت لشرب قهوة هذا المساء؟']
], [
 ['«L’appuntamento» significa…',['الموعد','العطلة','المفتاح'],'الموعد','Appuntamento تعني موعداً محدداً.'],
 ['«Presto» significa…',['مبكراً','متأخراً','دائماً'],'مبكراً','Presto تعني مبكراً أو قريباً بحسب السياق.'],
 ['Come dici «لدي وقت»?',['Ho tempo','Sono tempo','Faccio tempo'],'Ho tempo','الفعل avere يُستخدم في التعبير ho tempo.'],
 ['«Il pomeriggio» è…',['بعد الظهر','الصباح','منتصف الليل'],'بعد الظهر','Pomeriggio هو فترة ما بعد الظهر.']
]),
L(34, 'In cucina: utensili e ricette — في المطبخ: الأدوات والوصفات', [
 ['la pentola','القدر'],['la padella','المقلاة'],['il coltello','السكين'],['il cucchiaio','الملعقة'],['il forno','الفرن'],['tagliare','يقطع'],['mescolare','يخلط'],['bollire','يغلي']
], [
 ['Taglio le verdure con un coltello.','أقطع الخضروات بسكين.'],
 ['La pasta cuoce nella pentola.','تُطهى المعكرونة في القدر.'],
 ['Mescola gli ingredienti in una ciotola.','اخلط المكونات في وعاء.'],
 ['Il forno è già caldo.','الفرن ساخن بالفعل.']
], [
 ['«La padella» è…',['المقلاة','القدر','الملعقة'],'المقلاة','Padella تعني مقلاة.'],
 ['Quale verbo significa «يقطع»?',['tagliare','bollire','mescolare'],'tagliare','Tagliare تعني يقطع.'],
 ['«Il forno» significa…',['الفرن','الثلاجة','الحوض'],'الفرن','Forno هو الفرن.'],
 ['«Bollire» significa…',['يغلي','يخبز','يخلط'],'يغلي','Bollire تعني يغلي أو يسلق.']
]),
L(35, 'In viaggio: aeroporto e bagagli — في السفر: المطار والأمتعة', [
 ['l’aeroporto','المطار'],['il volo','الرحلة الجوية'],['il bagaglio','الأمتعة'],['la valigia','الحقيبة'],['il passaporto','جواز السفر'],['il gate','بوابة الصعود'],['il ritardo','التأخير'],['decollare','يقلع']
], [
 ['Il volo per Roma parte alle otto.','تغادر الرحلة إلى روما في الثامنة.'],
 ['Dove si trova il gate numero cinque?','أين توجد بوابة الصعود رقم خمسة؟'],
 ['La mia valigia è molto pesante.','حقيبتي ثقيلة جداً.'],
 ['Il volo ha un ritardo di trenta minuti.','الرحلة متأخرة ثلاثين دقيقة.']
], [
 ['«L’aeroporto» significa…',['المطار','الميناء','المحطة'],'المطار','Aeroporto تعني المطار.'],
 ['«La valigia» è…',['الحقيبة','التذكرة','البوابة'],'الحقيبة','Valigia تعني حقيبة السفر.'],
 ['«Il ritardo» significa…',['التأخير','الوصول','الإقلاع'],'التأخير','Ritardo يعني التأخير.'],
 ['Quale verbo significa «يقلع»?',['decollare','atterrare','aspettare'],'decollare','Decollare هو فعل إقلاع الطائرة.']
]),
L(36, 'In albergo: servizi e problemi — في الفندق: الخدمات والمشكلات', [
 ['l’ascensore','المصعد'],['il piano','الطابق'],['la connessione Wi-Fi','اتصال واي فاي'],['l’asciugamano','المنشفة'],['la doccia','الدش'],['funzionare','يعمل'],['cambiare','يغيّر'],['il problema','المشكلة']
], [
 ['La nostra camera è al secondo piano.','غرفتنا في الطابق الثاني.'],
 ['Il Wi-Fi non funziona.','الواي فاي لا يعمل.'],
 ['Potete cambiare gli asciugamani, per favore?','هل يمكنكم تغيير المناشف من فضلكم؟'],
 ['C’è un problema con la doccia.','هناك مشكلة في الدش.']
], [
 ['«L’ascensore» è…',['المصعد','السلم','المفتاح'],'المصعد','Ascensore تعني المصعد.'],
 ['«Non funziona» significa…',['لا يعمل','يعمل جيداً','مفتوح'],'لا يعمل','Funzionare تعني يعمل؛ ومع non تصبح لا يعمل.'],
 ['Come chiedi di cambiare gli asciugamani?',['Potete cambiare gli asciugamani?','Dove comprate gli asciugamani?','Gli asciugamani sono miei?'],'Potete cambiare gli asciugamani?','Potete تعني هل يمكنكم، وتُستخدم للطلب المهذب.'],
 ['«Il problema» significa…',['المشكلة','الخدمة','الغرفة'],'المشكلة','Problema تعني مشكلة، وهي اسم مذكر في الإيطالية.']
]),
L(37, 'La salute: dal medico — الصحة: عند الطبيب', [
 ['la visita','الفحص / الزيارة الطبية'],['il dolore','الألم'],['la schiena','الظهر'],['lo stomaco','المعدة'],['la tosse','السعال'],['respirare','يتنفس'],['riposare','يرتاح'],['migliorare','يتحسن']
], [
 ['Ho dolore alla schiena.','أشعر بألم في الظهر.'],
 ['Da ieri ho la tosse.','أعاني من السعال منذ أمس.'],
 ['Il medico mi consiglia di riposare.','ينصحني الطبيب بالراحة.'],
 ['Oggi mi sento meglio e sto migliorando.','أشعر بتحسن اليوم وأتعافى.']
], [
 ['«La schiena» significa…',['الظهر','المعدة','الرأس'],'الظهر','Schiena تعني الظهر.'],
 ['«La tosse» è…',['السعال','الحمّى','الألم'],'السعال','Tosse تعني السعال.'],
 ['Quale verbo significa «يتنفس»?',['respirare','riposare','ricordare'],'respirare','Respirare تعني يتنفس.'],
 ['«Riposare» significa…',['يرتاح','يركض','يستيقظ'],'يرتاح','Riposare تعني يرتاح أو يستريح.']
]),
L(38, 'Gli animali e la natura — الحيوانات والطبيعة', [
 ['il cane','الكلب'],['il gatto','القط'],['l’uccello','الطائر'],['il cavallo','الحصان'],['l’albero','الشجرة'],['il fiore','الزهرة'],['il mare','البحر'],['la montagna','الجبل']
], [
 ['Il cane corre nel giardino.','يركض الكلب في الحديقة.'],
 ['Ci sono molti alberi nel parco.','توجد أشجار كثيرة في الحديقة.'],
 ['Il mare è calmo oggi.','البحر هادئ اليوم.'],
 ['In montagna vediamo un cavallo.','نرى حصاناً في الجبل.']
], [
 ['«L’uccello» significa…',['الطائر','الحصان','القط'],'الطائر','Uccello تعني طائراً.'],
 ['«Il fiore» è…',['الزهرة','الشجرة','البحر'],'الزهرة','Fiore تعني زهرة.'],
 ['«La montagna» significa…',['الجبل','النهر','الغابة'],'الجبل','Montagna تعني الجبل.'],
 ['Quale animale è «il gatto»?',['القط','الكلب','الحصان'],'القط','Gatto تعني القط.']
]),
L(39, 'La casa e il quartiere — المنزل والحي', [
 ['il vicino','الجار'],['il quartiere','الحي'],['il balcone','الشرفة'],['il giardino','الحديقة المنزلية'],['il rumore','الضجيج'],['tranquillo','هادئ'],['abitare','يسكن'],['condividere','يشارك']
], [
 ['Abito in un quartiere tranquillo.','أسكن في حي هادئ.'],
 ['La vicina ha un bel giardino.','لدى الجارة حديقة جميلة.'],
 ['Il balcone dà sulla strada.','تطل الشرفة على الشارع.'],
 ['Condivido l’appartamento con un amico.','أتشارك الشقة مع صديق.']
], [
 ['«Il quartiere» significa…',['الحي','الطابق','المطبخ'],'الحي','Quartiere تعني الحي أو المنطقة السكنية.'],
 ['«Tranquillo» significa…',['هادئ','مزدحم','صاخب'],'هادئ','Tranquillo تعني هادئ.'],
 ['«Il balcone» è…',['الشرفة','الحديقة','النافذة'],'الشرفة','Balcone تعني الشرفة.'],
 ['Quale verbo significa «يشارك»?',['condividere','abitare','rumore'],'condividere','Condividere تعني يشارك أو يتقاسم.']
]),
L(40, 'Ripasso A1: presentarsi e raccontare — مراجعة A1: التعريف بالنفس وسرد المعلومات', [
 ['la nazionalità','الجنسية'],['la lingua','اللغة'],['il paese','البلد'],['la città','المدينة'],['il motivo','السبب'],['perché','لأن / لماذا'],['anche','أيضاً'],['insieme','معاً']
], [
 ['Mi chiamo Lina e sono sudanese.','اسمي لينا وأنا سودانية.'],
 ['Parlo arabo e studio italiano.','أتحدث العربية وأدرس الإيطالية.'],
 ['Abito a Dubai perché lavoro qui.','أسكن في دبي لأنني أعمل هنا.'],
 ['Studio ogni giorno per parlare meglio.','أدرس كل يوم لكي أتحدث بصورة أفضل.']
], [
 ['«La lingua» significa…',['اللغة','الجنسية','المدينة'],'اللغة','Lingua تعني اللغة.'],
 ['«Sono sudanese» indica…',['الجنسية','العمر','المهنة'],'الجنسية','Sudanese تصف الجنسية أو الانتماء إلى السودان.'],
 ['«Perché» può significare…',['لأن / لماذا','غداً','دائماً'],'لأن / لماذا','Perché تُستخدم للسؤال عن السبب أو لتقديمه.'],
 ['Quale frase significa «أتحدث العربية»?',['Parlo arabo','Studio arabo domani','Abito arabo'],'Parlo arabo','Parlo هو تصريف parlare مع io، ويعني أتحدث.']
])


,
L(41, 'I verbi regolari in -are — الأفعال المنتظمة المنتهية بـ -are', [
 ['parlare','يتحدث'],['abitare','يسكن'],['lavorare','يعمل'],['ascoltare','يستمع'],['comprare','يشتري'],['guardare','يشاهد'],['aspettare','ينتظر'],['preparare','يحضّر']
], [
 ['Parlo italiano con la mia insegnante.','أتحدث الإيطالية مع معلمتي.'],
 ['Abitiamo vicino al centro.','نسكن بالقرب من وسط المدينة.'],
 ['Loro preparano la cena insieme.','هم يحضّرون العشاء معاً.'],
 ['Aspetti l’autobus qui?','هل تنتظر الحافلة هنا؟']
], [
 ['Completa: «Io ___ italiano».',['parlo','parli','parla'],'parlo','مع io تنتهي صيغة الفعل المنتظم في -are غالباً بـ -o.'],
 ['«Noi abitiamo» significa…',['نحن نسكن','هم يسكنون','أنت تسكن'],'نحن نسكن','Abitiamo هو تصريف abitare مع noi.'],
 ['Completa: «Maria ___ la musica».',['ascolta','ascolto','ascolti'],'ascolta','مع Maria (هي) نستخدم ascolta.'],
 ['Qual è l’infinito di «preparo»?',['preparare','preparire','preparere'],'preparare','Preparo هو تصريف المتكلم من المصدر preparare.']
]),
L(42, 'I verbi in -ere e -ire — أفعال -ere و-ire', [
 ['prendere','يأخذ'],['scrivere','يكتب'],['leggere','يقرأ'],['vedere','يرى'],['vivere','يعيش'],['aprire','يفتح'],['partire','يغادر'],['sentire','يسمع / يشعر']
], [
 ['Prendo un caffè al bar.','أشرب قهوة في المقهى.'],
 ['Scriviamo una cartolina agli amici.','نكتب بطاقة بريدية للأصدقاء.'],
 ['Mio padre apre la finestra.','يفتح أبي النافذة.'],
 ['Partite domani mattina?','هل تغادرون صباح الغد؟']
], [
 ['Completa: «Io ___ un libro».',['leggo','legge','leggi'],'leggo','Leggere مع io يصبح leggo.'],
 ['«Aprire» significa…',['يفتح','يغلق','يكتب'],'يفتح','Aprire هو المصدر الذي يعني يفتح.'],
 ['Completa: «Loro ___ alle otto».',['partono','partite','parto'],'partono','Partono هو تصريف partire مع loro.'],
 ['«Prendiamo» corrisponde a…',['نحن نأخذ','أنا آخذ','هم يأخذون'],'نحن نأخذ','Prendiamo هو تصريف prendere مع noi.']
]),
L(43, 'Potere, volere e dovere — أفعال الاستطاعة والرغبة والوجوب', [
 ['potere','يستطيع'],['volere','يريد'],['dovere','يجب عليه'],['posso','أستطيع'],['voglio','أريد'],['devo','يجب عليّ'],['bisogno','حاجة'],['permesso','إذن']
], [
 ['Posso entrare?','هل يمكنني الدخول؟'],
 ['Voglio imparare l’italiano.','أريد تعلم الإيطالية.'],
 ['Devo andare al lavoro adesso.','يجب أن أذهب إلى العمل الآن.'],
 ['Possiamo pagare con la carta?','هل يمكننا الدفع بالبطاقة؟']
], [
 ['«Posso» significa…',['أستطيع','أريد','يجب عليّ'],'أستطيع','Posso هو تصريف potere مع io.'],
 ['Completa: «Io ___ un tè».',['voglio','vuoi','vuole'],'voglio','Voglio هو تصريف volere مع io.'],
 ['«Devo studiare» significa…',['يجب أن أدرس','أحب الدراسة','أستطيع التدريس'],'يجب أن أدرس','Devo يتبعه مصدر الفعل ويعبّر عن الوجوب.'],
 ['Quale frase chiede il permesso?',['Posso entrare?','Voglio entrare.','Devo entrare.'],'Posso entrare?','Posso entrare? سؤال مهذب لطلب الإذن.']
]),
L(44, 'Mi piace e non mi piace — التعبير عن الإعجاب وعدم الإعجاب', [
 ['mi piace','يعجبني'],['mi piacciono','تعجبني (جمع)'],['non mi piace','لا يعجبني'],['preferire','يفضّل'],['la musica','الموسيقى'],['lo sport','الرياضة'],['il cinema','السينما'],['molto','كثيراً']
], [
 ['Mi piace la musica italiana.','تعجبني الموسيقى الإيطالية.'],
 ['Mi piacciono i film comici.','تعجبني الأفلام الكوميدية.'],
 ['Non mi piace svegliarmi presto.','لا أحب الاستيقاظ مبكراً.'],
 ['Preferisco il tè al caffè.','أفضل الشاي على القهوة.']
], [
 ['Quale forma si usa con «i libri»?',['mi piacciono','mi piace','mi piaci'],'mi piacciono','نستخدم mi piacciono مع الاسم الجمع.'],
 ['«Non mi piace» significa…',['لا يعجبني','أحبه كثيراً','أحتاج إليه'],'لا يعجبني','Non تنفي التعبير mi piace.'],
 ['Completa: «Mi ___ il cinema».',['piace','piacciono','piaci'],'piace','Cinema اسم مفرد، لذلك نستخدم piace.'],
 ['«Preferisco» significa…',['أفضل','أكره','أشتري'],'أفضل','Preferire تعني يفضّل، وpreferisco مع io.']
]),
L(45, 'Preposizioni semplici — حروف الجر الأساسية', [
 ['a','إلى / في (مع المدن)'],['in','في / إلى (مع البلدان ووسائل النقل)'],['di','من / لـ'],['da','من عند / لدى'],['con','مع'],['su','على'],['per','من أجل / عبر'],['tra / fra','بين / بعد (زمنياً)']
], [
 ['Vado a Roma domani.','أذهب إلى روما غداً.'],
 ['Abito in Italia da due mesi.','أسكن في إيطاليا منذ شهرين.'],
 ['Vado al lavoro con Marco.','أذهب إلى العمل مع ماركو.'],
 ['Il libro è sul tavolo.','الكتاب على الطاولة.']
], [
 ['Quale preposizione si usa normalmente con una città?',['a','in','su'],'a','نستخدم غالباً a قبل اسم المدينة: a Roma.'],
 ['«Con Marco» significa…',['مع ماركو','من ماركو','إلى ماركو'],'مع ماركو','Con تعني مع.'],
 ['Completa: «Il libro è ___ tavolo».',['sul','da','tra'],'sul','Su مع أداة il تندمج لتصبح sul.'],
 ['«In Italia» significa…',['في إيطاليا','إلى روما','من إيطاليا فقط'],'في إيطاليا','In تُستخدم مع أسماء البلدان مثل in Italia.']
]),
L(46, 'C’è e ci sono — التعبير عن وجود الأشياء', [
 ['c’è','يوجد (مفرد)'],['ci sono','توجد (جمع)'],['nessuno','لا أحد / لا شيء'],['qualcuno','شخص ما'],['molti','كثيرون / كثيرة'],['poco','قليل'],['davanti a','أمام'],['dietro a','خلف']
], [
 ['C’è una farmacia vicino a casa.','توجد صيدلية بالقرب من المنزل.'],
 ['Ci sono tre sedie in cucina.','توجد ثلاثة كراسٍ في المطبخ.'],
 ['Non c’è nessuno in ufficio.','لا يوجد أحد في المكتب.'],
 ['Davanti alla scuola ci sono molti alberi.','أمام المدرسة توجد أشجار كثيرة.']
], [
 ['Quale forma si usa con «una banca»?',['c’è','ci sono','sono c’è'],'c’è','Una banca مفرد، لذلك نستخدم c’è.'],
 ['Completa: «___ due studenti».',['Ci sono','C’è','È ci'],'Ci sono','مع الاسم الجمع نستخدم ci sono.'],
 ['«Dietro a» significa…',['خلف','أمام','فوق'],'خلف','Dietro a تعني خلف.'],
 ['«Non c’è nessuno» significa…',['لا يوجد أحد','يوجد كثيرون','هناك شخص ما'],'لا يوجد أحد','Nessuno تعني لا أحد، وnon c’è تنفي الوجود.']
]),
L(47, 'Aggettivi e accordo — الصفات والتطابق', [
 ['bello','جميل'],['brutto','قبيح'],['facile','سهل'],['difficile','صعب'],['nuovo','جديد'],['vecchio','قديم'],['caro','غالٍ'],['economico','اقتصادي / رخيص']
], [
 ['È una casa bella e luminosa.','إنه منزل جميل ومضيء.'],
 ['Questi esercizi sono facili.','هذه التمارين سهلة.'],
 ['Ho una macchina nuova.','لدي سيارة جديدة.'],
 ['Il ristorante non è caro.','المطعم ليس غالياً.']
], [
 ['Qual è il femminile di «nuovo»?',['nuova','nuovi','nuove'],'nuova','الصفة تتفق مع الاسم المؤنث المفرد: nuova.'],
 ['«Esercizi facili» è…',['جمع مذكر','مفرد مؤنث','مفرد مذكر'],'جمع مذكر','Facili صيغة جمع تُستخدم مع الأسماء المذكرة والمؤنثة المنتهية بـ-e.'],
 ['«Economico» significa…',['رخيص / اقتصادي','صعب','قديم'],'رخيص / اقتصادي','Economico تعني اقتصادي أو غير مرتفع السعر.'],
 ['Completa: «Le case sono ___».',['belle','bello','bel'],'belle','مع الاسم المؤنث الجمع case نستخدم belle.']
]),
L(48, 'La città: servizi e luoghi pubblici — المدينة: الخدمات والأماكن العامة', [
 ['il municipio','البلدية'],['la biblioteca','المكتبة'],['il museo','المتحف'],['la piscina','المسبح'],['la palestra','الصالة الرياضية'],['la chiesa','الكنيسة'],['la moschea','المسجد'],['il ponte','الجسر']
], [
 ['La biblioteca apre alle nove.','تفتح المكتبة في التاسعة.'],
 ['Il museo è chiuso il lunedì.','المتحف مغلق يوم الاثنين.'],
 ['La moschea è vicino al mercato.','المسجد قريب من السوق.'],
 ['Ci incontriamo davanti al municipio.','نلتقي أمام مبنى البلدية.']
], [
 ['«La biblioteca» significa…',['المكتبة','البلدية','الصالة الرياضية'],'المكتبة','Biblioteca تعني المكتبة.'],
 ['Dove puoi vedere opere d’arte?',['Al museo','Al municipio','Al ponte'],'Al museo','المتحف هو المكان الذي تُعرض فيه الأعمال الفنية.'],
 ['«La piscina» è…',['المسبح','الجسر','المكتبة'],'المسبح','Piscina تعني مسبحاً.'],
 ['«Il ponte» significa…',['الجسر','المتحف','المسجد'],'الجسر','Ponte تعني الجسر.']
]),
L(49, 'Invitare e fissare un incontro — الدعوة وتحديد موعد للقاء', [
 ['quando','متى'],['dove','أين'],['a che ora','في أي ساعة'],['sabato prossimo','السبت القادم'],['va bene','مناسب / حسناً'],['d’accordo','متفق'],['incontrarsi','يلتقي'],['confermare','يؤكد']
], [
 ['Quando ci incontriamo?','متى نلتقي؟'],
 ['Va bene sabato alle sei.','السبت الساعة السادسة مناسب.'],
 ['Ci vediamo davanti al cinema.','نلتقي أمام السينما.'],
 ['Puoi confermare l’orario, per favore?','هل يمكنك تأكيد الوقت من فضلك؟']
], [
 ['«Quando» chiede…',['متى','أين','لماذا'],'متى','Quando أداة استفهام للسؤال عن الوقت.'],
 ['«Va bene» significa…',['مناسب / حسناً','غير ممكن','متأخر'],'مناسب / حسناً','Va bene تعبير للموافقة.'],
 ['Come chiedi «أين نلتقي؟»?',['Dove ci incontriamo?','Quando partiamo?','Chi conferma?'],'Dove ci incontriamo?','Dove تعني أين.'],
 ['«Sabato prossimo» è…',['السبت القادم','السبت الماضي','كل يوم سبت'],'السبت القادم','Prossimo تعني القادم أو التالي.']
]),
L(50, 'Ripasso A1: comunicare nella vita quotidiana — مراجعة A1: التواصل اليومي', [
 ['capire','يفهم'],['ripetere','يعيد'],['lentamente','ببطء'],['più piano','بصوت أخفض / أبطأ'],['la domanda','السؤال'],['la risposta','الإجابة'],['l’esempio','المثال'],['la conversazione','المحادثة']
], [
 ['Non capisco questa parola.','لا أفهم هذه الكلمة.'],
 ['Può ripetere, per favore?','هل يمكنك الإعادة من فضلك؟ (رسمي)'],
 ['Parla più lentamente, per favore.','تحدث ببطء أكثر، من فضلك.'],
 ['Facciamo una breve conversazione in italiano.','لنجري محادثة قصيرة بالإيطالية.']
], [
 ['«Non capisco» significa…',['لا أفهم','لا أسمع','لا أتكلم'],'لا أفهم','Capire تعني يفهم، وnon capisco تعني لا أفهم.'],
 ['Come chiedi di ripetere in modo cortese?',['Può ripetere, per favore?','Ripeti subito!','Non parlare!'],'Può ripetere, per favore?','Può ripetere صيغة مهذبة لطلب الإعادة.'],
 ['«Lentamente» significa…',['ببطء','بسرعة','بوضوح فقط'],'ببطء','Lentamente تعني ببطء.'],
 ['«La conversazione» è…',['المحادثة','الإجابة','السؤال'],'المحادثة','Conversazione تعني محادثة.']
])
,
L(51,'Il passato prossimo — الماضي القريب', [['ieri','أمس'],['stamattina','هذا الصباح'],['ho mangiato','أكلت'],['hai visto','رأيت'],['abbiamo visitato','زرنا'],['il viaggio','الرحلة'],['raccontare','يروي'],['la settimana scorsa','الأسبوع الماضي']], [['Ieri ho studiato italiano.','درست الإيطالية أمس.'],['Stamattina ho bevuto un caffè.','شربت قهوة هذا الصباح.'],['Abbiamo visitato il museo.','زرنا المتحف.'],['Hai visto il film?','هل شاهدت الفيلم؟']], [['Quale frase parla del passato?',['Ieri ho lavorato.','Oggi lavoro.','Domani lavorerò.'],'Ieri ho lavorato.','Ho lavorato هو الماضي القريب.'],['Ho mangiato significa…',['أكلت','سآكل','آكل'],'أكلت','Ho mangiato هو الماضي القريب من mangiare.'],['أمس بالإيطالية؟',['ieri','domani','sempre'],'ieri','Ieri تعني أمس.'],['Noi ___ visitato Roma.',['abbiamo','avete','hanno'],'abbiamo','مع noi نستخدم abbiamo.']]),
L(52,'Il participio passato — اسم المفعول الماضي', [['parlato','تحدث'],['creduto','صدّق'],['dormito','نام'],['finito','أنهى'],['letto','قرأ'],['scritto','كتب'],['fatto','فعل'],['preso','أخذ']], [['Ho parlato con Maria.','تحدثت مع ماريا.'],['Abbiamo creduto alla notizia.','صدقنا الخبر.'],['Hai letto il messaggio?','هل قرأت الرسالة؟'],['Luca ha fatto una torta.','صنع لوكا كعكة.']], [['Participio di parlare?',['parlato','parlendo','parlatoe'],'parlato','أفعال -are تأخذ غالباً -ato.'],['Participio di dormire?',['dormito','dormato','dormuto'],'dormito','أفعال -ire تأخذ غالباً -ito.'],['Scritto يأتي من…',['scrivere','scrivare','scrivire'],'scrivere','Scritto اسم المفعول من scrivere.'],['Ho fatto تعني…',['فعلت','سأفعل','أفعل'],'فعلت','Fatto اسم المفعول من fare.']]),
L(53,'Essere o avere nel passato — الفعل المساعد في الماضي', [['sono andato','ذهبت (مذكر)'],['sono andata','ذهبت (مؤنث)'],['è arrivato','وصل'],['siamo partiti','غادرنا'],['ho comprato','اشتريت'],['ha dormito','نام'],['essere','يكون'],['avere','يملك']], [['Sono andato al mercato.','ذهبت إلى السوق.'],['Marta è arrivata alle nove.','وصلت مارتا في التاسعة.'],['Abbiamo comprato il pane.','اشترينا الخبز.'],['I ragazzi sono partiti ieri.','غادر الأولاد أمس.']], [['Andare يستخدم غالباً…',['essere','avere','fare'],'essere','Andare يأخذ essere في الماضي القريب.'],['مع essere يتطابق اسم المفعول مع…',['الفاعل','المفعول دائماً','الزمن'],'الفاعل','يتفق اسم المفعول مع جنس الفاعل وعدده.'],['Ho comprato يستخدم…',['avere','essere','stare'],'avere','Comprato يأتي هنا مع avere.'],['Siamo partiti تعني…',['غادرنا','وصلنا','نمنا'],'غادرنا','Partiti اسم المفعول من partire.']]),
L(54,'Avverbi di frequenza — ظروف التكرار', [['sempre','دائماً'],['spesso','غالباً'],['di solito','عادةً'],['qualche volta','أحياناً'],['raramente','نادراً'],['mai','أبداً'],['ogni giorno','كل يوم'],['una volta alla settimana','مرة أسبوعياً']], [['Studio italiano ogni giorno.','أدرس الإيطالية كل يوم.'],['Di solito prendo l’autobus.','عادة أستقل الحافلة.'],['Non bevo mai caffè la sera.','لا أشرب القهوة مساءً أبداً.'],['Vado spesso in biblioteca.','أذهب كثيراً إلى المكتبة.']], [['Sempre تعني…',['دائماً','نادراً','أحياناً'],'دائماً','Sempre تدل على التكرار الدائم.'],['عادةً بالإيطالية؟',['di solito','mai','raramente'],'di solito','Di solito تعني عادةً.'],['Non…mai تعبر عن…',['النفي أبداً','المستقبل','المقارنة'],'النفي أبداً','تستخدم mai مع non للنفي المطلق.'],['Spesso تعني…',['غالباً','أبداً','مرة واحدة'],'غالباً','Spesso تعني كثيراً أو غالباً.']]),
L(55,'Comparativi — المقارنة', [['più…di','أكثر من'],['meno…di','أقل من'],['come','مثل'],['migliore','أفضل'],['peggiore','أسوأ'],['grande','كبير'],['veloce','سريع'],['costoso','مكلف']], [['Roma è più grande di Siena.','روما أكبر من سيينا.'],['Questo libro è meno costoso.','هذا الكتاب أقل تكلفة.'],['Marta è alta come sua sorella.','مارتا بطول أختها.'],['Oggi il tempo è migliore.','الطقس اليوم أفضل.']], [['Più alto di تعني…',['أطول من','أقصر من','مثل طول'],'أطول من','Più مع الصفة للمقارنة بالزيادة.'],['أقل تكلفة من؟',['meno costoso di','più costoso di','come costoso'],'meno costoso di','Meno تعني أقل.'],['Come في المقارنة تعني…',['مثل','أكثر من','أقل من'],'مثل','Come للمقارنة بالمساواة.'],['Migliore تعني…',['أفضل','أسوأ','أكبر'],'أفضل','Migliore تعني أفضل.']]),
L(56,'Pronomi diretti — ضمائر المفعول المباشر', [['mi','إياي'],['ti','إياك'],['lo','إياه'],['la','إياها'],['ci','إيانا'],['vi','إياكم'],['li','إياهم (مذكر)'],['le','إياهن (مؤنث)']], [['Mi conosci?','هل تعرفني؟'],['Lo vedo ogni mattina.','أراه كل صباح.'],['La compro oggi.','سأشتريها اليوم.'],['Li invitiamo alla festa.','ندعوهم إلى الحفلة.']], [['Lo يعود على…',['مفعول مذكر مفرد','مؤنث مفرد','فاعل جمع'],'مفعول مذكر مفرد','Lo ضمير مفعول مباشر مذكر مفرد.'],['La vedo تعني…',['أراها','أراه','تراني'],'أراها','La ضمير مؤنث مفرد.'],['ضمير i libri؟',['li','le','lo'],'li','Li يحل محل جمع المذكر.'],['Mi في Mi conosci تعني…',['إياي','إياك','إياه'],'إياي','Mi ضمير المتكلم مفعولاً مباشراً.']]),
L(57,'Verbi riflessivi — الأفعال الانعكاسية', [['svegliarsi','يستيقظ'],['vestirsi','يرتدي'],['lavarsi','يغتسل'],['pettinarsi','يمشط شعره'],['mi sveglio','أستيقظ'],['ti lavi','تغتسل'],['si veste','يرتدي'],['presto','مبكراً']], [['Mi sveglio alle sette.','أستيقظ في السابعة.'],['Ti lavi prima di colazione?','هل تغتسل قبل الإفطار؟'],['Mia figlia si veste da sola.','ابنتي ترتدي وحدها.'],['Ci prepariamo per uscire.','نستعد للخروج.']], [['Mi في mi sveglio يعود على…',['io','tu','loro'],'io','Mi ضمير انعكاسي مع io.'],['Si veste تعني…',['يرتدي ملابسه','يغسل السيارة','ينام'],'يرتدي ملابسه','Vestirsi تعني ارتداء الملابس.'],['صيغة noi من prepararsi؟',['ci prepariamo','mi preparo','si prepara'],'ci prepariamo','مع noi نستخدم ci.'],['Presto تعني…',['مبكراً','متأخراً','نادراً'],'مبكراً','Presto تعني مبكراً.']]),
L(58,'Al ristorante — في المطعم', [['il menù','قائمة الطعام'],['il cameriere','النادل'],['il piatto','الطبق'],['l’antipasto','المقبلات'],['il primo','الطبق الأول'],['il secondo','الطبق الرئيسي'],['il dolce','الحلوى'],['senza','من دون']], [['Possiamo vedere il menù?','هل يمكننا رؤية القائمة؟'],['Vorrei il piatto del giorno.','أود طبق اليوم.'],['Un’insalata senza cipolla.','سلطة من دون بصل.'],['Il dolce è incluso?','هل الحلوى مشمولة؟']], [['Menù هو…',['قائمة الطعام','الحساب','المطبخ'],'قائمة الطعام','Menù هي قائمة الطعام.'],['Senza تعني…',['من دون','مع','فوق'],'من دون','Senza لطلب شيء دون مكون.'],['النادل هو…',['il cameriere','il cliente','il cuoco'],'il cameriere','Cameriere هو النادل.'],['Il dolce يعني…',['الحلوى','المقبلات','الماء'],'الحلوى','Dolce في الوجبة تعني الحلوى.']]),
L(59,'Viaggiare in treno — السفر بالقطار', [['il binario','مسار القطار'],['il biglietto','التذكرة'],['la partenza','المغادرة'],['l’arrivo','الوصول'],['il ritardo','التأخير'],['la coincidenza','رحلة الربط'],['convalidare','يفعّل التذكرة'],['andata e ritorno','ذهاب وعودة']], [['Il treno parte dal binario tre.','ينطلق القطار من المسار الثالث.'],['Il treno ha venti minuti di ritardo.','القطار متأخر عشرين دقيقة.'],['Ho un biglietto di andata e ritorno.','لدي تذكرة ذهاب وعودة.'],['Dove posso convalidare il biglietto?','أين أفعل التذكرة؟']], [['Ritardo تعني…',['التأخير','الوصول','المغادرة'],'التأخير','Ritardo تعني تأخيراً.'],['Andata e ritorno هي…',['ذهاب وعودة','ذهاب فقط','إلغاء'],'ذهاب وعودة','تعني رحلة ذهاب وإياب.'],['Binario هو…',['مسار القطار','المقهى','السيارة'],'مسار القطار','Binario هو مسار القطار.'],['Partenza تعني…',['المغادرة','الوصول','التذكرة'],'المغادرة','Partenza تعني الانطلاق.']]),
L(60,'Ripasso A1: esperienze e situazioni — مراجعة A1: الخبرات والمواقف', [['l’esperienza','التجربة'],['il fine settimana','عطلة نهاية الأسبوع'],['prenotare','يحجز'],['scegliere','يختار'],['chiedere','يسأل'],['rispondere','يجيب'],['raccontare','يروي'],['insieme','معاً']], [['Nel fine settimana ho visitato una città nuova.','زرت مدينة جديدة في عطلة نهاية الأسبوع.'],['Abbiamo prenotato un tavolo per due.','حجزنا طاولة لشخصين.'],['Ho scelto il treno perché è comodo.','اخترت القطار لأنه مريح.'],['Puoi raccontare la tua esperienza?','هل يمكنك رواية تجربتك؟']], [['Ho visitato è…',['ماض قريب','مضارع','أمر'],'ماض قريب','يتكون من ho واسم المفعول visitato.'],['Prenotare تعني…',['يحجز','يجيب','يختار'],'يحجز','Prenotare تعني إجراء حجز.'],['Ho scelto تعني…',['اخترت','سأختار','أختار'],'اخترت','Scelto اسم المفعول من scegliere.'],['Raccontare تعني…',['يروي','يحجز','يغادر'],'يروي','Raccontare تعني يروي.']])

,
L(61,'Il futuro semplice — المستقبل البسيط', [['domani','غداً'],['la prossima settimana','الأسبوع القادم'],['sarò','سأكون'],['avrai','سيكون لديك'],['andremo','سنذهب'],['farò','سأفعل'],['il programma','الخطة'],['decidere','يقرر']], [['Domani visiterò il centro.','سأزور وسط المدينة غداً.'],['La prossima settimana saremo a Roma.','سنكون في روما الأسبوع القادم.'],['Andremo al mare domenica.','سنذهب إلى البحر يوم الأحد.'],['Farò i compiti dopo cena.','سأؤدي الواجب بعد العشاء.']], [['«Domani» indica…',['المستقبل القريب','الماضي','الحاضر فقط'],'المستقبل القريب','Domani تعني غداً وتشير إلى المستقبل.'],['Io ___ a casa domani.',['sarò','sono stato','ero'],'sarò','Sarò هو المستقبل من essere مع io.'],['«Andremo» significa…',['سنذهب','ذهبنا','نذهب الآن'],'سنذهب','Andremo هو المستقبل من andare مع noi.'],['Qual è il futuro di fare con io?',['farò','faccio','facevo'],'farò','Farò هو صيغة المستقبل من fare.']]),
L(62,'Il futuro: progetti e intenzioni — المستقبل والخطط والنوايا', [['il progetto','المشروع'],['il piano','الخطة'],['organizzare','ينظم'],['partire','يغادر'],['prenoterò','سأحجز'],['vorrei','أود'],['probabilmente','على الأرجح'],['deciso','مقرر']], [['Quest’estate visiteremo la Sicilia.','سنزور صقلية هذا الصيف.'],['Prenoterò l’albergo stasera.','سأحجز الفندق الليلة.'],['Probabilmente partiranno venerdì.','على الأرجح سيغادرون الجمعة.'],['Hai già deciso cosa farai?','هل قررت ما ستفعله؟']], [['«Prenoterò» è…',['مستقبلاً','ماضياً','أمراً'],'مستقبلاً','La desinenza -ò تدل هنا على المستقبل مع io.'],['«Probabilmente» significa…',['على الأرجح','بالتأكيد','نادراً'],'على الأرجح','Probabilmente تعبر عن الاحتمال.'],['كيف تقول «سنزور»؟',['visiteremo','visitavamo','abbiamo visitato'],'visiteremo','Visiteremo هو المستقبل مع noi.'],['«Hai già deciso?» تسأل عن…',['قرار اتُّخذ','مكان الولادة','الوقت الحالي فقط'],'قرار اتُّخذ','Decidere تعني يقرر، وgià تعني بالفعل.']]),
L(63,'Imperativo informale — صيغة الأمر غير الرسمية', [['ascolta','استمع'],['prendi','خذ'],['apri','افتح'],['scrivi','اكتب'],['guarda','انظر'],['aspetta','انتظر'],['dimmi','قل لي'],['vieni','تعال']], [['Ascolta questa canzone.','استمع إلى هذه الأغنية.'],['Apri la finestra, per favore.','افتح النافذة من فضلك.'],['Prendi il libro e leggi.','خذ الكتاب واقرأ.'],['Vieni qui un momento.','تعال إلى هنا لحظة.']], [['أمر tu من ascoltare؟',['ascolta','ascolti','ascoltate'],'ascolta','أمر tu من الأفعال -are ينتهي غالباً بـ -a.'],['«Apri» يعني…',['افتح','أغلق','انتظر'],'افتح','Apri هو أمر tu من aprire.'],['«Vieni qui» تعني…',['تعال هنا','اذهب هناك','اكتب هنا'],'تعال هنا','Vieni هو أمر غير منتظم من venire.'],['«Dimmi» تعني…',['قل لي','اسمعني','انتظرني'],'قل لي','Dimmi تتكون من di’ مع الضمير mi.']]),
L(64,'Imperativo negativo e cortesia — النهي والأمر المهذب', [['non parlare','لا تتحدث'],['non correre','لا تركض'],['non dimenticare','لا تنسَ'],['per favore','من فضلك'],['mi scusi','عذراً (رسمي)'],['prego','تفضل'],['faccia attenzione','انتبه (رسمي)'],['non si preoccupi','لا تقلق (رسمي)']], [['Non parlare durante il film.','لا تتحدث أثناء الفيلم.'],['Per favore, aspetta un momento.','من فضلك انتظر لحظة.'],['Mi scusi, può aiutarmi?','عذراً، هل يمكنك مساعدتي؟'],['Non si preoccupi, va tutto bene.','لا تقلق، كل شيء بخير.']], [['النهي مع tu من parlare؟',['non parlare','non parli','non parlato'],'non parlare','النهي مع tu يُصاغ غالباً بـ non + المصدر.'],['«Mi scusi» صيغة…',['رسمية مهذبة','أمر غير رسمي','ماضٍ'],'رسمية مهذبة','Mi scusi تُستخدم للاعتذار أو لفت الانتباه رسمياً.'],['«Non si preoccupi» تعني…',['لا تقلق (رسمي)','لا تتحدث','لا تذهب'],'لا تقلق (رسمي)','صيغة مهذبة مع Lei من preoccuparsi.'],['«Per favore» تعني…',['من فضلك','على الفور','أبداً'],'من فضلك','Per favore تجعل الطلب أكثر تهذيباً.']]),
L(65,'Pronomi indiretti — ضمائر المفعول غير المباشر', [['mi','لي'],['ti','لك'],['gli','له'],['le','لها'],['ci','لنا'],['vi','لكم'],['gli','لهم (شائع)'],['telefonare','يتصل هاتفياً']], [['Gli telefono stasera.','سأتصل به مساءً.'],['Le scrivo un messaggio.','أكتب لها رسالة.'],['Mi dai una mano?','هل تساعدني؟'],['Ci raccontano una storia.','يروون لنا قصة.']], [['«Gli» في Gli telefono تعني…',['له','لها','لنا'],'له','Gli ضمير غير مباشر للمذكر المفرد في هذا السياق.'],['«Le scrivo» تعني…',['أكتب لها','أكتب له','تكتب لي'],'أكتب لها','Le ضمير غير مباشر للمؤنث المفرد.'],['«Mi dai una mano?» تعني…',['هل تساعدني؟','هل تراني؟','هل تنتظرني؟'],'هل تساعدني؟','Dare una mano تعبير يعني المساعدة، وmi تعني لي.'],['أي ضمير يعني «لنا»؟',['ci','vi','gli'],'ci','Ci ضمير غير مباشر للمتكلم الجمع.']]),
L(66,'Pronomi combinati: introduzione — الضمائر المركبة: مقدمة', [['me lo','إياه لي'],['te la','إياها لك'],['glielo','إياه له / لها'],['ce li','إياهم لنا'],['ve ne','منه / منها لكم'],['dare','يعطي'],['spiegare','يشرح'],['regalare','يهدي']], [['Me lo spieghi?','هل تشرحه لي؟'],['Te la porto domani.','أحضرها لك غداً.'],['Glielo regalo per il compleanno.','أهديه إياه في عيد الميلاد.'],['Ce li mandano oggi.','يرسلونها لنا اليوم.']], [['«Me lo» يجمع…',['ضميرين','فعلين','اسمين'],'ضميرين','Me للمفعول غير المباشر وlo للمباشر.'],['«Te la porto» تعني…',['أحضرها لك','تأخذها مني','أراها هناك'],'أحضرها لك','Te تعني لك وla تعود على شيء مؤنث.'],['«Glielo» يمكن أن تعني…',['إياه له أو لها','إياي فقط','إياهم فقط'],'إياه له أو لها','Glie- يندمج مع ضمير المفعول المباشر.'],['ما معنى «spiegare»؟',['يشرح','يهدي','يرسل'],'يشرح','Spiegare تعني يشرح.']]),
L(67,'Ci e ne — استخدام ci وne', [['ci','هناك / إلى ذلك'],['ne','منه / منها'],['andarci','يذهب إلى هناك'],['parlarne','يتحدث عنه'],['pensarci','يفكر في ذلك'],['averne bisogno','يحتاج إليه'],['quanti','كم (جمع مذكر)'],['abbastanza','بما يكفي']], [['Ci vado domani.','سأذهب إلى هناك غداً.'],['Ne parliamo dopo.','نتحدث عنه لاحقاً.'],['Non ne ho bisogno.','لا أحتاج إليه.'],['Quanti libri hai? Ne ho tre.','كم كتاباً لديك؟ لدي ثلاثة منها.']], [['«Ci vado» تعني…',['أذهب إلى هناك','آتي من هناك','أذهب معك دائماً'],'أذهب إلى هناك','Ci قد يحل محل مكان سبق ذكره.'],['«Ne parliamo» تعني…',['نتحدث عنه','نراه','نشتريه'],'نتحدث عنه','Ne يحل محل عبارة تبدأ غالباً بـ di.'],['«Ne ho tre» تشير إلى…',['ثلاثة منها','ثلاثة أشخاص هنا','الساعة الثالثة'],'ثلاثة منها','Ne يُستخدم للإشارة إلى كمية من شيء معروف.'],['«Abbastanza» تعني…',['بما يكفي','قليلاً جداً','أبداً'],'بما يكفي','Abbastanza تعني كافٍ أو إلى حد معقول.']]),
L(68,'Stare + gerundio — المضارع المستمر', [['sto parlando','أتحدث الآن'],['stai leggendo','تقرأ الآن'],['sta lavorando','يعمل الآن'],['stiamo aspettando','ننتظر الآن'],['il gerundio','اسم الفعل المستمر'],['parlando','متحدثاً'],['leggendo','قارئاً'],['dormendo','نائماً']], [['Sto preparando la cena.','أحضّر العشاء الآن.'],['Stai ascoltando la radio?','هل تستمع إلى الراديو الآن؟'],['I bambini stanno giocando.','الأطفال يلعبون الآن.'],['Stiamo imparando l’italiano.','نتعلم الإيطالية الآن.']], [['«Sto leggendo» يعني…',['أقرأ الآن','قرأت أمس','سأقرأ غداً'],'أقرأ الآن','Stare + gerundio يصف فعلاً جارياً الآن.'],['Gerundio من parlare؟',['parlando','parlato','parlare'],'parlando','أفعال -are تأخذ -ando في gerundio.'],['Gerundio من leggere؟',['leggendo','leggiuto','leggiare'],'leggendo','أفعال -ere تأخذ -endo.'],['في «stanno giocando»، الفاعل…',['جمع','مفرد','مخاطب مفرد'],'جمع','Stanno هو تصريف stare مع loro.']]),
L(69,'Descrivere la casa e gli oggetti — وصف المنزل والأشياء', [['spazioso','واسع'],['luminoso','مضيء'],['arredato','مؤثث'],['il ripostiglio','المخزن'],['lo scaffale','الرف'],['il tappeto','السجادة'],['comodo','مريح'],['ordinato','مرتب']], [['L’appartamento è spazioso e luminoso.','الشقة واسعة ومضيئة.'],['Il tappeto è sotto il tavolo.','السجادة تحت الطاولة.'],['Lo scaffale è pieno di libri.','الرف مليء بالكتب.'],['La cucina è moderna e ben arredata.','المطبخ حديث ومؤثث جيداً.']], [['«Spazioso» significa…',['واسع','ضيق','مظلم'],'واسع','Spazioso تعني واسعاً.'],['«Sotto il tavolo» يعني…',['تحت الطاولة','فوق الطاولة','بجانب الباب'],'تحت الطاولة','Sotto تعني تحت.'],['«Lo scaffale» هو…',['الرف','السجادة','المخزن'],'الرف','Scaffale تعني رفاً.'],['«Luminoso» يصف مكاناً…',['مضيئاً','صاخباً','بعيداً'],'مضيئاً','Luminoso تعني مضيء.']]),
L(70,'Ripasso A1: parlare di sé e dei progetti — مراجعة A1: الحديث عن النفس والخطط', [['il futuro','المستقبل'],['l’abitudine','العادة'],['il consiglio','النصيحة'],['la scelta','الاختيار'],['l’obiettivo','الهدف'],['migliorare','يتحسن'],['continuare','يواصل'],['riuscire','ينجح / يتمكن']], [['Studio italiano perché voglio migliorare.','أدرس الإيطالية لأنني أريد التحسن.'],['Domani parlerò con il mio insegnante.','سأتحدث مع معلمي غداً.'],['Sto leggendo un libro facile.','أقرأ كتاباً سهلاً الآن.'],['Voglio continuare a praticare ogni giorno.','أريد مواصلة التدريب كل يوم.']], [['«Parlerò» è al…',['futuro','passato','presente'],'futuro','Parlerò هو المستقبل من parlare.'],['«Sto leggendo» esprime…',['فعلاً جارياً','عادة قديمة','حدثاً منتهياً'],'فعلاً جارياً','Stare + gerundio يصف فعلاً مستمراً.'],['«L’obiettivo» significa…',['الهدف','العادة','النصيحة'],'الهدف','Obiettivo تعني هدفاً.'],['«Continuare» significa…',['يواصل','يتوقف','ينسى'],'يواصل','Continuare تعني يواصل.']]),

L(71,'L’imperfetto: descrivere il passato — الماضي الوصفي', [['da bambino','عندما كنت طفلاً'],['una volta','ذات مرة'],['sempre','دائماً'],['spesso','غالباً'],['abitualmente','عادةً'],['ero','كنت'],['avevo','كان لدي'],['andavo','كنت أذهب']], [['Da bambino vivevo in campagna.','عندما كنت طفلاً كنت أعيش في الريف.'],['La casa era piccola ma accogliente.','كان المنزل صغيراً لكنه مريح.'],['Ogni estate andavamo al mare.','كنا نذهب إلى البحر كل صيف.'],['Avevo molti amici a scuola.','كان لدي أصدقاء كثيرون في المدرسة.']], [['«Ero» è l’imperfetto di…',['essere','avere','andare'],'essere','Ero هو صيغة imperfetto من essere مع io.'],['«Andavamo» significa…',['كنا نذهب','ذهبنا مرة','سنذهب'],'كنا نذهب','Andavamo يصف عادة أو فعلاً مستمراً في الماضي.'],['«Da bambino» significa…',['عندما كنت طفلاً','غداً','في المساء'],'عندما كنت طفلاً','تعبير يستخدم لوصف مرحلة سابقة من الحياة.'],['«Avevo» è…',['كان لدي','سأملك','لدي الآن'],'كان لدي','Avevo هو imperfetto من avere مع io.']]),
L(72,'Passato prossimo e imperfetto — الفرق بين الماضيين', [['mentre','بينما'],['quando','عندما'],['all’improvviso','فجأة'],['succedere','يحدث'],['pioveva','كانت تمطر'],['è arrivato','وصل'],['stavo','كنت'],['ricordare','يتذكر']], [['Mentre studiavo, è arrivato Marco.','بينما كنت أدرس، وصل ماركو.'],['Pioveva quando siamo usciti.','كانت تمطر عندما خرجنا.'],['Da piccolo giocavo spesso qui.','عندما كنت صغيراً كنت ألعب هنا كثيراً.'],['Ieri ho incontrato una vecchia amica.','قابلت أمس صديقة قديمة.']], [['الفعل الذي يصف الخلفية في «Mentre studiavo…» هو…',['studiavo','è arrivato','arriverò'],'studiavo','Imperfetto يصف الفعل الجاري أو الخلفية.'],['«Ieri ho incontrato» هو…',['passato prossimo','imperfetto','futuro'],'passato prossimo','يستخدم passato prossimo لحدث منتهٍ ومحدد.'],['«Pioveva» تعني…',['كانت تمطر','ستمطر','أمطرت مرة واحدة'],'كانت تمطر','Pioveva يصف حالة جوية مستمرة في الماضي.'],['«All’improvviso» تعني…',['فجأة','عادةً','غداً'],'فجأة','All’improvviso تقدم حدثاً مفاجئاً.']]),
L(73,'Ci vuole e ci metto — الوقت والمدة', [['ci vuole','يلزم (مفرد)'],['ci vogliono','تلزم (جمع)'],['ci metto','أستغرق'],['un’ora','ساعة'],['mezz’ora','نصف ساعة'],['il tragitto','المسافة/الرحلة'],['in tutto','في المجمل'],['quanto tempo','كم من الوقت']], [['Ci vuole un’ora per arrivare.','يلزم ساعة للوصول.'],['Ci vogliono venti minuti.','تلزم عشرون دقيقة.'],['Ci metto mezz’ora in autobus.','أستغرق نصف ساعة بالحافلة.'],['Quanto tempo ci vuole?','كم من الوقت يلزم؟']], [['مع «venti minuti» نستخدم…',['ci vogliono','ci vuole','ci metto'],'ci vogliono','Ci vogliono تستخدم مع اسم جمع.'],['«Ci metto mezz’ora» تعني…',['أستغرق نصف ساعة','أنتظر نصف ساعة','أصل بعد ساعة'],'أستغرق نصف ساعة','Ci metto تصف المدة التي يستغرقها المتكلم.'],['«Quanto tempo» تعني…',['كم من الوقت','أي طريق','كم شخصاً'],'كم من الوقت','تستخدم للسؤال عن المدة.'],['«Ci vuole un’ora» تعني…',['يلزم ساعة','أملك ساعة','الساعة الواحدة الآن'],'يلزم ساعة','Ci vuole تأتي مع مدة مفردة.']]),
L(74,'Il condizionale: richieste gentili — الشرط المهذب', [['vorrei','أود'],['potrei','هل يمكنني'],['potrebbe','هل يمكنك (رسمي)'],['dovrei','ينبغي لي'],['sarebbe','سيكون'],['gentilmente','بلطف'],['consigliare','ينصح'],['possibile','ممكن']], [['Vorrei un caffè, per favore.','أود قهوة من فضلك.'],['Potrebbe aiutarmi?','هل يمكن أن تساعدني؟'],['Vorrei sapere l’orario.','أود معرفة الموعد.'],['Sarebbe possibile cambiare la prenotazione?','هل سيكون من الممكن تغيير الحجز؟']], [['«Vorrei» تستخدم للتعبير عن…',['طلب مهذب','أمر مباشر','حدث ماضٍ'],'طلب مهذب','Vorrei صيغة مهذبة من volere.'],['«Potrebbe aiutarmi?» تخاطب…',['بصيغة رسمية','طفلاً فقط','جمع المتكلمين'],'بصيغة رسمية','Potrebbe هي صيغة الشرط مع Lei.'],['«Dovrei» تعني…',['ينبغي لي','كنت أفعل','سوف أذهب'],'ينبغي لي','Dovrei من dovere وتعبر عن النصيحة أو الالتزام المحتمل.'],['اختر طلباً أكثر تهذيباً:',['Vorrei un’informazione.','Dammi subito!','Tu dai!'],'Vorrei un’informazione.','Vorrei تجعل الطلب ألطف وأكثر احتراماً.']]),
L(75,'Comparativi e superlativi — المقارنة والتفضيل', [['più… di','أكثر من'],['meno… di','أقل من'],['così… come','بقدر'],['il migliore','الأفضل'],['il peggiore','الأسوأ'],['economico','اقتصادي'],['veloce','سريع'],['comodo','مريح']], [['Il treno è più veloce dell’autobus.','القطار أسرع من الحافلة.'],['Questo hotel è meno caro di quello.','هذا الفندق أقل كلفة من ذاك.'],['Luca è alto come Marco.','لوكا طويل مثل ماركو.'],['È il ristorante migliore della città.','إنه أفضل مطعم في المدينة.']], [['«Più veloce di» تعني…',['أسرع من','أبطأ من','مثل'],'أسرع من','Più + صفة + di تصنع مقارنة الزيادة.'],['«Meno caro» تعني…',['أقل كلفة','أغلى','مجاني'],'أقل كلفة','Meno تعبر عن درجة أقل.'],['«Come» في المقارنة تعني…',['مثل/بقدر','قبل','بعد'],'مثل/بقدر','Così…come أو صفة + come للمساواة.'],['«Il migliore» تعني…',['الأفضل','الأكبر','الأسرع'],'الأفضل','Migliore صيغة تفضيل غير منتظمة من buono.']]),
L(76,'Le frasi relative con che — جمل الوصل باستخدام che', [['che','الذي/التي'],['la persona','الشخص'],['il posto','المكان'],['conoscere','يعرف'],['cercare','يبحث عن'],['raccontare','يروي'],['interessante','مثير للاهتمام'],['vicino','قريب']], [['La ragazza che parla è mia sorella.','الفتاة التي تتحدث هي أختي.'],['Il libro che leggo è interessante.','الكتاب الذي أقرؤه ممتع.'],['Cerco un posto che sia tranquillo.','أبحث عن مكان هادئ.'],['È un amico che conosco da anni.','إنه صديق أعرفه منذ سنوات.']], [['«Che» هنا يربط…',['اسماً بجملة تصفه','فعلين في المستقبل','رقمين'],'اسماً بجملة تصفه','Che ضمير وصل يربط الاسم بالمعلومة عنه.'],['في «Il libro che leggo» المقصود…',['الكتاب الذي أقرؤه','كتاب جديد فقط','الكتاب الذي اشتريته غداً'],'الكتاب الذي أقرؤه','الجملة بعد che تصف الكتاب.'],['«La ragazza» مؤنث مفرد، لكن «che»…',['لا يتغير','تصير chea','تصير chi'],'لا يتغير','Che ثابت لا يتغير بحسب الجنس أو العدد.'],['«Conosco» تعني…',['أعرف','أبحث','أروي'],'أعرف','Conoscere تعني يعرف شخصاً أو مكاناً.']]),
L(77,'Connettivi: perché, quindi, però — أدوات الربط', [['perché','لأن / لماذا'],['quindi','لذلك'],['però','لكن'],['anche se','رغم أن'],['inoltre','بالإضافة'],['infatti','في الواقع'],['prima','أولاً / قبل'],['poi','ثم']], [['Studio perché voglio migliorare.','أدرس لأنني أريد التحسن.'],['Sono stanco, quindi resto a casa.','أنا متعب، لذلك أبقى في المنزل.'],['Mi piace, però costa molto.','يعجبني، لكنه غالي الثمن.'],['Prima faccio colazione, poi esco.','أفطر أولاً، ثم أخرج.']], [['«Quindi» introduce…',['نتيجة','سبب','مقارنة'],'نتيجة','Quindi تربط السبب بالنتيجة.'],['«Però» تعني…',['لكن','لذلك','لأن'],'لكن','Però تقدم فكرة مخالفة أو استدراكاً.'],['«Perché» في «Studio perché…» تعني…',['لأن','لذلك','رغم أن'],'لأن','Perché تقدم سبباً.'],['«Prima… poi…» ترتب…',['الأحداث','الألوان','الأشخاص'],'الأحداث','Prima ثم poi تساعدان على ترتيب الخطوات.']]),
L(78,'Organizzare un viaggio — تنظيم رحلة', [['la destinazione','الوجهة'],['il documento','الوثيقة'],['la valigia','الحقيبة'],['il bagaglio a mano','حقيبة اليد'],['la conferma','التأكيد'],['la cancellazione','الإلغاء'],['il soggiorno','الإقامة'],['la coincidenza','رحلة الربط']], [['Ho controllato i documenti prima di partire.','تحققت من الوثائق قبل المغادرة.'],['Il bagaglio a mano è incluso?','هل حقيبة اليد مشمولة؟'],['Abbiamo confermato la prenotazione.','أكدنا الحجز.'],['Il volo ha una coincidenza a Milano.','للرحلة توقف ربط في ميلانو.']], [['«La destinazione» تعني…',['الوجهة','الحقيبة','الإقامة'],'الوجهة','Destinazione هي المكان الذي نسافر إليه.'],['«Confermato» من الفعل…',['confermare','cancellare','partire'],'confermare','Confermare تعني يؤكد.'],['«Bagaglio a mano» هو…',['حقيبة اليد','الأمتعة المفقودة','جواز السفر'],'حقيبة اليد','هو الحقيبة التي يحملها المسافر معه داخل الطائرة.'],['«Il soggiorno» يعني…',['الإقامة','المغادرة','التذكرة'],'الإقامة','Soggiorno هو وقت الإقامة في مكان.']]),
L(79,'Raccontare una giornata — سرد يوم', [['la mattina','الصباح'],['il pomeriggio','بعد الظهر'],['la sera','المساء'],['in seguito','لاحقاً'],['durante','أثناء'],['alla fine','في النهاية'],['incontrare','يقابل'],['tornare','يعود']], [['La mattina ho visitato il museo.','زرت المتحف صباحاً.'],['Durante il pomeriggio ho incontrato Paolo.','قابلت باولو أثناء فترة بعد الظهر.'],['In seguito siamo andati al ristorante.','بعد ذلك ذهبنا إلى المطعم.'],['Alla fine sono tornato a casa.','في النهاية عدت إلى المنزل.']], [['«In seguito» تعني…',['بعد ذلك','قبل ذلك','أبداً'],'بعد ذلك','In seguito ترتب الحدث اللاحق.'],['«Alla fine» تستخدم لـ…',['النهاية','البداية','السبب'],'النهاية','Alla fine تقدم خاتمة التسلسل.'],['«Ho incontrato» هو…',['ماضٍ قريب','مستقبل','أمر'],'ماضٍ قريب','Ho + incontrato يصنع passato prossimo.'],['«Durante» تعني…',['أثناء','بعد','قبل'],'أثناء','Durante تحدد الفترة التي يقع فيها الحدث.']]),
L(80, 'Verifica A1: comunicazione integrata — مراجعة A1: التواصل المتكامل',
  [['la conversazione','المحادثة'],['il ricordo','الذكرى'],['il progetto','المشروع'],['la possibilità','الإمكانية'],['il confronto','المقارنة'],['raccontare','يروي'],['organizzare','ينظم'],['riassumere','يلخص']],
  [['Da piccolo abitavo vicino al mare.','كنت أعيش صغيراً قرب البحر.'],['Ieri ho prenotato un viaggio per Roma.','حجزت أمس رحلة إلى روما.'],['Vorrei sapere quanto tempo ci vuole.','أود معرفة كم من الوقت يلزم.'],['Il treno è più comodo, quindi lo preferisco.','القطار أكثر راحة، لذلك أفضله.']],
  [
    ['«Abitavo» esprime…',['عادة في الماضي','حدثاً مستقبلياً','أمراً'],'عادة في الماضي','Abitavo هو imperfetto لوصف حالة أو عادة سابقة.'],
    ['«Ho prenotato» è…',['passato prossimo','imperfetto','condizionale'],'passato prossimo','Ho prenotato حدث منتهٍ في الماضي.'],
    ['«Vorrei sapere» è…',['طلب مهذب','أمر','وصف للماضي'],'طلب مهذب','Vorrei صيغة شرطية مهذبة.'],
    ['«Quindi» indica…',['نتيجة','مقارنة','زمن ماضٍ'],'نتيجة','Quindi تقدم نتيجة ما سبق.']
  ]),


L(81,'In banca e in posta — في البنك ومكتب البريد', [['il conto','الحساب'],['il bancomat','بطاقة الصراف'],['prelevare','يسحب نقوداً'],['versare','يودع'],['il modulo','الاستمارة'],['il francobollo','الطابع البريدي'],['la ricevuta','الإيصال'],['lo sportello','الشباك']], [['Vorrei aprire un conto corrente.','أود فتح حساب مصرفي.'],['Dove posso prelevare dei contanti?','أين يمكنني سحب نقود؟'],['Devo compilare questo modulo.','يجب أن أملأ هذه الاستمارة.'],['Mi dà una ricevuta, per favore?','هل تعطيني إيصالاً من فضلك؟']], [['«Prelevare» significa…',['سحب نقود','إرسال رسالة','فتح متجر'],'سحب نقود','Prelevare تعني سحب المال من الحساب أو الصراف.'],['«Il conto corrente» è…',['حساب مصرفي','فاتورة مطعم','تذكرة سفر'],'حساب مصرفي','Conto corrente هو الحساب البنكي الجاري.'],['«Compilare un modulo» يعني…',['ملء استمارة','إلغاء موعد','دفع نقداً'],'ملء استمارة','Compilare تعني تعبئة الحقول والبيانات.'],['«La ricevuta» هي…',['الإيصال','الاستمارة','البطاقة'],'الإيصال','Ricevuta وثيقة تثبت إجراء الدفع أو المعاملة.']]),
L(82,'Al lavoro: comunicare con i colleghi — التواصل في العمل', [['il collega','الزميل'],['la riunione','الاجتماع'],['l’appuntamento','الموعد'],['il compito','المهمة'],['urgente','عاجل'],['disponibile','متاح'],['consegnare','يسلّم'],['rimandare','يؤجل']], [['La riunione comincia alle nove.','يبدأ الاجتماع في التاسعة.'],['Oggi non sono disponibile.','لست متاحاً اليوم.'],['Devo consegnare il progetto entro venerdì.','يجب أن أسلّم المشروع بحلول الجمعة.'],['Possiamo rimandare l’appuntamento?','هل يمكننا تأجيل الموعد؟']], [['«Il collega» indica…',['زميلاً','مديراً فقط','عميلاً دائماً'],'زميلاً','Collega تعني زميلاً أو زميلة في العمل.'],['«Urgente» significa…',['عاجل','اختياري','متأخر'],'عاجل','Urgente تعني أن الأمر يحتاج إلى اهتمام سريع.'],['«Rimandare» significa…',['يؤجل','يسلّم','يبدأ'],'يؤجل','Rimandare un appuntamento تعني تأجيل الموعد.'],['«Entro venerdì» يعني…',['بحلول الجمعة','بعد الجمعة','كل جمعة'],'بحلول الجمعة','Entro يحدد آخر موعد يجب إنجاز الشيء قبله.']]),
L(83,'Telefonare e lasciare un messaggio — الاتصال وترك رسالة', [['telefonare','يتصل هاتفياً'],['rispondere','يرد'],['la segreteria','الرد الآلي / السكرتارية'],['il messaggio','الرسالة'],['richiamare','يعاود الاتصال'],['la linea','الخط'],['occupato','مشغول'],['appena possibile','في أقرب وقت ممكن']], [['Pronto, posso parlare con Anna?','ألو، هل يمكنني التحدث مع آنا؟'],['La linea è occupata.','الخط مشغول.'],['Può richiamarmi appena possibile?','هل يمكنك معاودة الاتصال بي في أقرب وقت ممكن؟'],['Le lascio un messaggio.','سأترك لك رسالة.']], [['«Pronto» si usa…',['عند الرد على الهاتف','عند تناول الطعام','عند الوداع فقط'],'عند الرد على الهاتف','Pronto هي التحية الشائعة عند بدء مكالمة هاتفية.'],['«La linea è occupata» تعني…',['الخط مشغول','الهاتف جديد','لا توجد شبكة أبداً'],'الخط مشغول','Occupato تعني مشغولاً.'],['«Richiamare» significa…',['يعاود الاتصال','يرسل بريداً','يترك المنزل'],'يعاود الاتصال','Richiamare تعني الاتصال مرة أخرى.'],['«Le lascio un messaggio» تعني…',['أترك لك رسالة','أنتظر رسالتك','أقرأ رسالتك'],'أترك لك رسالة','Lascio من lasciare تعني أترك.']]),
L(84,'In città: servizi e indicazioni — الخدمات والاتجاهات في المدينة', [['il municipio','البلدية'],['la farmacia','الصيدلية'],['la stazione','المحطة'],['l’ufficio postale','مكتب البريد'],['il quartiere','الحي'],['attraversare','يعبر'],['girare','ينعطف'],['di fronte a','مقابل']], [['La farmacia è di fronte alla banca.','الصيدلية مقابل البنك.'],['Attraversi la piazza e giri a sinistra.','اعبر الساحة وانعطف يساراً.'],['L’ufficio postale è nel mio quartiere.','مكتب البريد في حيي.'],['La stazione è vicino al municipio.','المحطة قريبة من البلدية.']], [['«Di fronte a» significa…',['مقابل','خلف','داخل'],'مقابل','Di fronte a تحدد موقعاً مقابلاً لشيء.'],['«Attraversare la piazza» يعني…',['عبور الساحة','تنظيف الساحة','إغلاق الساحة'],'عبور الساحة','Attraversare تعني الانتقال من جانب إلى آخر.'],['«Il quartiere» هو…',['الحي','المطار','المكتب'],'الحي','Quartiere تعني الحي أو المنطقة السكنية.'],['«Giri a sinistra» تعني…',['انعطف يساراً','امشِ مستقيماً','ارجع إلى الخلف'],'انعطف يساراً','Girare تعني الانعطاف، وsinistra تعني اليسار.']]),
L(85,'Invitare e organizzare una festa — الدعوة وتنظيم حفلة', [['la festa','الحفلة'],['l’invito','الدعوة'],['festeggiare','يحتفل'],['portare','يحضر / يجلب'],['il regalo','الهدية'],['gli ospiti','الضيوف'],['accettare','يقبل'],['rifiutare','يرفض']], [['Ti va di venire alla mia festa?','هل ترغب في الحضور إلى حفلتي؟'],['Grazie, accetto volentieri.','شكراً، أقبل بكل سرور.'],['Mi dispiace, non posso venire.','آسف، لا أستطيع الحضور.'],['Che cosa posso portare?','ماذا يمكنني أن أحضر؟']], [['«Ti va di…?» تستخدم من أجل…',['اقتراح أو دعوة','رفض رسمي','وصف الماضي'],'اقتراح أو دعوة','Ti va di + infinito طريقة طبيعية لاقتراح نشاط.'],['«Accetto volentieri» تعني…',['أقبل بكل سرور','أرفض فوراً','سأفكر لاحقاً'],'أقبل بكل سرور','Accettare تعني قبول الدعوة.'],['«Gli ospiti» هم…',['الضيوف','المضيفون فقط','الجيران'],'الضيوف','Ospiti جمع ospite وتعني الضيوف.'],['«Non posso venire» تعني…',['لا أستطيع الحضور','لا أريد الهدية','سأصل مبكراً'],'لا أستطيع الحضور','Posso هو فعل potere مع io، وvenire تعني الحضور.']]),
L(86,'Descrivere esperienze e preferenze — وصف التجارب والتفضيلات', [['preferire','يفضل'],['interessarsi a','يهتم بـ'],['appassionato','شغوف'],['l’esperienza','التجربة'],['indimenticabile','لا يُنسى'],['divertente','ممتع'],['noioso','ممل'],['soprattutto','خصوصاً']], [['Preferisco viaggiare in treno.','أفضل السفر بالقطار.'],['Sono appassionata di fotografia.','أنا شغوفة بالتصوير.'],['È stata un’esperienza indimenticabile.','كانت تجربة لا تُنسى.'],['Mi interessa soprattutto la storia.','يهُمني التاريخ خصوصاً.']], [['«Preferisco» significa…',['أفضل','أنسى','أنتظر'],'أفضل','Preferire تعني تفضيل شيء على آخر.'],['«Indimenticabile» descrive qualcosa…',['لا يُنسى','مكلفاً','قصيراً'],'لا يُنسى','Indimenticabile تعني تجربة يصعب نسيانها.'],['«Mi interessa» تعني…',['يهمني','أخاف منه','أملكه'],'يهمني','Interessare يستخدم للتعبير عما يثير اهتمام الشخص.'],['«Soprattutto» significa…',['خصوصاً','أبداً','تقريباً'],'خصوصاً','Soprattutto تستخدم لإبراز شيء على وجه الخصوص.']]),
L(87,'Salute e consigli quotidiani — الصحة والنصائح اليومية', [['riposarsi','يستريح'],['bere acqua','يشرب الماء'],['fare una passeggiata','يتمشى'],['il mal di testa','الصداع'],['la febbre','الحمى'],['il riposo','الراحة'],['dovresti','ينبغي لك'],['è meglio','من الأفضل']], [['Dovresti riposarti un po’.','ينبغي أن تستريح قليلاً.'],['È meglio bere molta acqua.','من الأفضل شرب الكثير من الماء.'],['Ho mal di testa da stamattina.','أعاني من الصداع منذ الصباح.'],['Dopo il lavoro faccio una passeggiata.','أتمشى بعد العمل.']], [['«Dovresti» esprime…',['نصيحة','أمراً ماضياً','مكاناً'],'نصيحة','Dovresti صيغة شرطية تستخدم كثيراً لتقديم النصيحة.'],['«Ho mal di testa» تعني…',['أعاني من الصداع','أشعر بالجوع','أشعر بالبرد'],'أعاني من الصداع','Mal di testa هو تعبير إيطالي عن الصداع.'],['«Riposarsi» significa…',['يستريح','يستيقظ','يتدرب'],'يستريح','Riposarsi فعل انعكاسي يعني أخذ قسط من الراحة.'],['«Da stamattina» تشير إلى…',['منذ هذا الصباح','غداً صباحاً','كل صباح'],'منذ هذا الصباح','Da مع زمن بداية يوضح استمرار الحالة منذ ذلك الوقت.']]),
L(88,'Fare acquisti e confrontare prodotti — التسوق ومقارنة المنتجات', [['la taglia','المقاس'],['la misura','القياس'],['il prezzo','السعر'],['lo sconto','الخصم'],['la qualità','الجودة'],['provare','يجرب'],['costare','يكلف'],['cambiare','يستبدل']], [['Posso provare questa giacca?','هل يمكنني تجربة هذه السترة؟'],['Avete una taglia più grande?','هل لديكم مقاس أكبر؟'],['C’è uno sconto su questo prodotto?','هل يوجد خصم على هذا المنتج؟'],['Vorrei cambiare questa camicia.','أود استبدال هذا القميص.']], [['«La taglia» indica…',['مقاس الملابس','لون المنتج','سعر التذكرة'],'مقاس الملابس','Taglia تستخدم غالباً لمقاس الملابس والأحذية.'],['«Provare una giacca» يعني…',['تجربة سترة','شراء سترة فوراً','غسل سترة'],'تجربة سترة','Provare تعني التجربة أو الاختبار.'],['«Lo sconto» هو…',['الخصم','الإيصال','المقاس'],'الخصم','Sconto يعني تخفيض السعر.'],['«Vorrei cambiare» تعني…',['أود الاستبدال','أريد الدفع نقداً','سأغادر الآن'],'أود الاستبدال','Vorrei طلب مهذب، وcambiare تعني يغيّر أو يستبدل.']]),
L(89,'Raccontare un problema e trovare soluzioni — شرح مشكلة وإيجاد حل', [['il problema','المشكلة'],['la soluzione','الحل'],['funzionare','يعمل'],['rompersi','يتعطل / ينكسر'],['mancare','ينقص / يغيب'],['sbagliato','خاطئ'],['controllare','يتحقق'],['risolvere','يحل']], [['Il telefono non funziona.','الهاتف لا يعمل.'],['Credo che ci sia un errore.','أعتقد أن هناك خطأ.'],['Possiamo trovare una soluzione.','يمكننا إيجاد حل.'],['Ho controllato, ma manca un documento.','تحققت، لكن هناك وثيقة ناقصة.']], [['«Non funziona» significa…',['لا يعمل','يعمل جيداً','هو جديد'],'لا يعمل','Funzionare تعني العمل أو التشغيل.'],['«La soluzione» è…',['الحل','المشكلة','الخطأ'],'الحل','Soluzione هي الطريقة التي تعالج المشكلة.'],['«Manca un documento» تعني…',['هناك وثيقة ناقصة','الوثيقة وصلت','لا توجد مشكلة'],'هناك وثيقة ناقصة','Mancare تعني أن شيئاً غير موجود أو غير متوفر.'],['«Risolvere» significa…',['يحل','يؤجل','يكرر'],'يحل','Risolvere تعني إيجاد حل لمشكلة.']]),
L(90,'Verifica A1: parlare con sicurezza — تقييم A1: التواصل بثقة', [['la capacità','القدرة'],['la conversazione','المحادثة'],['la scelta','الاختيار'],['il motivo','السبب'],['il risultato','النتيجة'],['spiegare','يشرح'],['raccontare','يروي'],['migliorare','يحسّن']], [['Vorrei spiegare il motivo della mia scelta.','أود شرح سبب اختياري.'],['Quando ero piccolo, giocavo spesso fuori.','عندما كنت صغيراً، كنت ألعب في الخارج كثيراً.'],['Se ho tempo, visiterò il museo.','إذا كان لدي وقت، فسأزور المتحف.'],['Ho imparato molto e voglio continuare.','تعلمت كثيراً وأريد الاستمرار.']], [['«Vorrei spiegare» esprime…',['رغبة مهذبة','أمراً مباشراً','عادة ماضية'],'رغبة مهذبة','Vorrei + infinito طريقة مهذبة للتعبير عن الرغبة.'],['«Quando ero piccolo» introduce…',['وصفاً للماضي','خطة مستقبلية','طلباً'],'وصفاً للماضي','Ero هو imperfetto ويقدم خلفية أو وصفاً في الماضي.'],['«Visiterò» è al…',['futuro','passato prossimo','imperfetto'],'futuro','Visiterò هو المستقبل البسيط من visitare.'],['«Il motivo» significa…',['السبب','النتيجة','القدرة'],'السبب','Motivo تعني سبباً أو دافعاً.']]),

L(91,'La mia famiglia e le persone — عائلتي والأشخاص', [['la famiglia','العائلة'],['i genitori','الوالدان'],['il fratello','الأخ'],['la sorella','الأخت'],['il marito','الزوج'],['la moglie','الزوجة'],['il figlio','الابن'],['la figlia','الابنة']], [['La mia famiglia vive a Roma.','تعيش عائلتي في روما.'],['Ho due fratelli e una sorella.','لدي أخوان وأخت.'],['Mio padre lavora in banca.','يعمل أبي في البنك.'],['Mia figlia studia italiano.','تدرس ابنتي الإيطالية.']], [['«I genitori» sono…',['الأب والأم','الأبناء','الأصدقاء'],'الأب والأم','Genitori هي جمع genitore وتعني الوالدين.'],['«Mio padre» significa…',['أبي','أخي','ابني'],'أبي','Mio تعني لي أو خاصتي مع الاسم المذكر المفرد.'],['«Due fratelli» indica…',['أخوين','أختين','والدين'],'أخوين','Fratelli جمع مذكر من fratello.'],['«Mia figlia» تعني…',['ابنتي','زوجتي','أمي'],'ابنتي','Mia صيغة الملكية المؤنثة المفردة.']]),
L(92,'La casa e gli oggetti quotidiani — المنزل والأشياء اليومية', [['l’appartamento','الشقة'],['la camera','الغرفة'],['il soggiorno','غرفة المعيشة'],['il bagno','الحمام'],['il tavolo','الطاولة'],['la sedia','الكرسي'],['la finestra','النافذة'],['la chiave','المفتاح']], [['Abito in un appartamento piccolo.','أسكن في شقة صغيرة.'],['La cucina è vicino al soggiorno.','المطبخ قريب من غرفة المعيشة.'],['Le chiavi sono sul tavolo.','المفاتيح على الطاولة.'],['Apro la finestra ogni mattina.','أفتح النافذة كل صباح.']], [['«Abito» viene dal verbo…',['abitare','aprire','avere'],'abitare','Abitare يعني يسكن أو يقيم.'],['«Sul tavolo» significa…',['على الطاولة','تحت الطاولة','داخل الطاولة'],'على الطاولة','Su + il تصبح sul وتعني على الـ.'],['«La finestra» è…',['النافذة','الباب','الكرسي'],'النافذة','Finestra اسم مؤنث يعني نافذة.'],['«Ogni mattina» indica…',['كل صباح','غداً','الليلة الماضية'],'كل صباح','Ogni تعني كل وتستخدم مع الزمن المتكرر.']]),
L(93,'Al supermercato: quantità e prezzi — في المتجر: الكميات والأسعار', [['un chilo','كيلوغرام واحد'],['mezzo chilo','نصف كيلوغرام'],['un litro','لتر واحد'],['una bottiglia','زجاجة'],['un pacco','عبوة'],['il prezzo','السعر'],['quanto costa','كم السعر'],['abbastanza','بما يكفي']], [['Vorrei un chilo di pomodori.','أريد كيلوغراماً من الطماطم.'],['Quanto costa questa bottiglia?','كم سعر هذه الزجاجة؟'],['Prendo mezzo chilo di mele.','سآخذ نصف كيلو من التفاح.'],['Mi serve un pacco di pasta.','أحتاج إلى عبوة معكرونة.']], [['«Mezzo chilo» significa…',['نصف كيلوغرام','كيلوغرامان','لتر واحد'],'نصف كيلوغرام','Mezzo يعني نصفاً.'],['«Quanto costa?» si usa per…',['chiedere il prezzo','chiedere l’ora','salutare'],'chiedere il prezzo','Quanto costa? سؤال شائع عن السعر.'],['«Una bottiglia» è…',['زجاجة','علبة','كيس'],'زجاجة','Bottiglia اسم مؤنث لوعاء السوائل.'],['«Mi serve» significa…',['أحتاج','أبيع','أطبخ'],'أحتاج','Servire مع mi تعني أحتاج إلى شيء.']]),
L(94,'Muoversi in città — التنقل في المدينة', [['l’autobus','الحافلة'],['la metropolitana','المترو'],['il biglietto','التذكرة'],['la fermata','الموقف'],['il centro','وسط المدينة'],['a piedi','مشياً على الأقدام'],['in bicicletta','بالدراجة'],['prendere','يأخذ / يستقل']], [['Prendo l’autobus per andare al lavoro.','أستقل الحافلة للذهاب إلى العمل.'],['La fermata è davanti alla scuola.','الموقف أمام المدرسة.'],['Vado in centro a piedi.','أذهب إلى وسط المدينة مشياً.'],['Dove posso comprare un biglietto?','أين يمكنني شراء تذكرة؟']], [['«Prendo l’autobus» significa…',['أستقل الحافلة','أبيع الحافلة','أنتظر القطار'],'أستقل الحافلة','Prendere يستخدم مع وسائل النقل العامة بمعنى يستقل.'],['«A piedi» vuol dire…',['مشياً','بالسيارة','بالقطار'],'مشياً','A piedi تعبير ثابت يعني سيراً على الأقدام.'],['«La fermata» è…',['الموقف','المحطة الجوية','المتجر'],'الموقف','Fermata هي مكان توقف الحافلة أو الترام.'],['«In bicicletta» indica…',['بالدراجة','بالحافلة','على الأقدام'],'بالدراجة','In bicicletta تعني استخدام الدراجة.']]),
L(95,'Il tempo libero e gli inviti — وقت الفراغ والدعوات', [['il cinema','السينما'],['il concerto','الحفل الموسيقي'],['la partita','المباراة'],['il parco','الحديقة'],['uscire','يخرج'],['incontrarsi','يلتقي'],['stasera','هذا المساء'],['volentieri','بكل سرور']], [['Stasera vado al cinema con Sara.','سأذهب إلى السينما مع سارة هذا المساء.'],['Vuoi venire al concerto?','هل تريد المجيء إلى الحفل؟'],['Ci incontriamo al parco alle sei.','نلتقي في الحديقة الساعة السادسة.'],['Sì, volentieri!','نعم، بكل سرور!']], [['«Stasera» significa…',['هذا المساء','صباح الغد','كل أسبوع'],'هذا المساء','Stasera تشير إلى مساء اليوم.'],['«Vuoi venire?» è…',['دعوة أو سؤال','اعتذار','تعليمات طريق'],'دعوة أو سؤال','Vuoi هو المضارع من volere مع tu.'],['«Ci incontriamo» significa…',['نلتقي','نغادر','نتسوق'],'نلتقي','Incontrarsi فعل انعكاسي متبادل يعني يلتقي بعضنا ببعض.'],['«Volentieri» esprime…',['قبولاً بسرور','رفضاً','شكوى'],'قبولاً بسرور','Volentieri تعني بكل سرور أو عن طيب خاطر.']]),
L(96,'Il corpo e le necessità — الجسم والاحتياجات', [['la testa','الرأس'],['la mano','اليد'],['il piede','القدم'],['la schiena','الظهر'],['avere fame','يشعر بالجوع'],['avere sete','يشعر بالعطش'],['avere sonno','يشعر بالنعاس'],['stare bene','يشعر بأنه بخير']], [['Mi fa male la testa.','رأسي يؤلمني.'],['Ho sete, vorrei dell’acqua.','أنا عطشان وأود بعض الماء.'],['Dopo il pranzo ho sonno.','أشعر بالنعاس بعد الغداء.'],['Oggi sto bene, grazie.','أنا بخير اليوم، شكراً.']], [['«Ho sete» significa…',['أنا عطشان','أنا جائع','أنا متعب'],'أنا عطشان','Avere sete تعبير إيطالي عن العطش.'],['«Mi fa male la testa» indica…',['ألماً في الرأس','ألماً في القدم','ألماً في الظهر'],'ألماً في الرأس','Fa male مع الجزء المصاب يعبّر عن الألم.'],['«Ho sonno» significa…',['أشعر بالنعاس','أشعر بالبرد','أشعر بالسعادة'],'أشعر بالنعاس','Avere sonno تعبير يعني الشعور بالنعاس.'],['«Sto bene» viene dal verbo…',['stare','essere','fare'],'stare','Stare bene تعبير شائع للسؤال أو الإجابة عن الحال.']]),
L(97,'Al ristorante: ordinare e pagare — في المطعم: الطلب والدفع', [['il menù','قائمة الطعام'],['il cameriere','النادل'],['il piatto','الطبق'],['il conto','الحساب'],['ordinare','يطلب'],['pagare','يدفع'],['senza','بدون'],['per favore','من فضلك']], [['Possiamo vedere il menù?','هل يمكننا رؤية قائمة الطعام؟'],['Vorrei una pizza senza formaggio.','أريد بيتزا بدون جبن.'],['Il piatto del giorno, per favore.','طبق اليوم، من فضلك.'],['Possiamo pagare il conto?','هل يمكننا دفع الحساب؟']], [['«Il conto» al ristorante è…',['الحساب','قائمة الطعام','المطبخ'],'الحساب','Conto هو المبلغ المطلوب دفعه في المطعم.'],['«Senza formaggio» significa…',['بدون جبن','مع جبن إضافي','جبن قليل'],'بدون جبن','Senza تعني من دون.'],['«Ordinare» significa…',['يطلب','ينظف','يغادر'],'يطلب','Ordinare تستخدم عند طلب الطعام.'],['«Per favore» è una formula di…',['طلب مهذب','وداع','اعتذار عن التأخير'],'طلب مهذب','Per favore تجعل الطلب أكثر تهذيباً.']]),
L(98,'I giorni, gli orari e gli appuntamenti — الأيام والمواعيد', [['lunedì','الاثنين'],['martedì','الثلاثاء'],['mercoledì','الأربعاء'],['giovedì','الخميس'],['venerdì','الجمعة'],['sabato','السبت'],['domenica','الأحد'],['l’orario','الوقت / الجدول']], [['La lezione è lunedì alle dieci.','الدرس يوم الاثنين الساعة العاشرة.'],['Ci vediamo venerdì pomeriggio.','نلتقي بعد ظهر الجمعة.'],['A che ora apre il negozio?','في أي ساعة يفتح المتجر؟'],['L’appuntamento è alle tre e mezza.','الموعد الساعة الثالثة والنصف.']], [['«A che ora?» chiede…',['الوقت','المكان','السعر'],'الوقت','A che ora? تعني في أي ساعة؟'],['«Venerdì» è…',['الجمعة','الأحد','الثلاثاء'],'الجمعة','Venerdì هو يوم الجمعة.'],['«Alle tre e mezza» significa…',['الثالثة والنصف','الثالثة تماماً','الرابعة والنصف'],'الثالثة والنصف','E mezza تعني والنصف.'],['«Apre» viene dal verbo…',['aprire','andare','avere'],'aprire','Apre هو المضارع للغائب من aprire.']]),
L(99,'Ripasso A1: situazioni quotidiane — مراجعة A1: مواقف يومية', [['la domanda','السؤال'],['la risposta','الإجابة'],['il negozio','المتجر'],['il viaggio','الرحلة'],['la prenotazione','الحجز'],['il documento','الوثيقة'],['chiedere','يسأل / يطلب'],['capire','يفهم']], [['Mi può aiutare, per favore?','هل يمكنك مساعدتي من فضلك؟'],['Non capisco questa parola.','لا أفهم هذه الكلمة.'],['Ho una prenotazione a nome Rossi.','لدي حجز باسم روسي.'],['Dov’è il negozio più vicino?','أين أقرب متجر؟']], [['«Non capisco» significa…',['لا أفهم','لا أسمع','لا أتكلم'],'لا أفهم','Capire تعني يفهم، وcapisco هي صيغة io.'],['«Mi può aiutare?» è…',['طلب مهذب','أمر غير مهذب','تحية'],'طلب مهذب','Può مع infinitivo تستخدم في الطلب المهذب.'],['«A nome Rossi» indica…',['باسم روسي','في مدينة روسي','من دون اسم'],'باسم روسي','A nome di تعني باسم شخص.'],['«Più vicino» significa…',['الأقرب','الأبعد','الأكبر'],'الأقرب','Più vicino صيغة مقارنة تعني أقرب.']]),
L(100,'Verifica finale A1: comunicare ogni giorno — التقييم النهائي A1: التواصل اليومي', [['la presentazione','التعريف بالنفس'],['la routine','الروتين'],['la famiglia','العائلة'],['il lavoro','العمل'],['il tempo libero','وقت الفراغ'],['la città','المدينة'],['la richiesta','الطلب'],['la conversazione','المحادثة']], [['Mi chiamo Elena e abito a Firenze.','اسمي إيلينا وأسكن في فلورنسا.'],['Lavoro dal lunedì al venerdì.','أعمل من الاثنين إلى الجمعة.'],['Nel tempo libero incontro gli amici.','في وقت الفراغ ألتقي الأصدقاء.'],['Vorrei un biglietto per Bologna, per favore.','أريد تذكرة إلى بولونيا، من فضلك.']], [['«Mi chiamo» si usa per…',['presentarsi','parlare del tempo','ordinare al ristorante'],'presentarsi','Mi chiamo تعني اسمي وتستخدم للتعريف بالنفس.'],['«Dal lunedì al venerdì» indica…',['فترة من الاثنين إلى الجمعة','موعداً يوم الأحد','كل مساء'],'فترة من الاثنين إلى الجمعة','Da… a… تحدد بداية الفترة ونهايتها.'],['«Nel tempo libero» significa…',['في وقت الفراغ','في وقت العمل','في الصباح'],'في وقت الفراغ','Tempo libero هو الوقت غير المخصص للعمل أو الدراسة.'],['«Vorrei un biglietto» è…',['طلب مهذب','وصف للماضي','أمر مباشر'],'طلب مهذب','Vorrei صيغة مهذبة من volere للتعبير عن الرغبة.']])

);
window.LESSONS_A1.push(
L(91,"Famiglia e persone — العائلة والأشخاص",[["la famiglia","العائلة"],["i genitori","الوالدان"],["il fratello","الأخ"],["la sorella","الأخت"],["il marito","الزوج"],["la moglie","الزوجة"],["il figlio","الابن"],["la figlia","الابنة"]],[["La mia famiglia vive a Roma.","تعيش عائلتي في روما."],["Ho due fratelli e una sorella.","لدي أخوان وأخت."],["Mio padre lavora in banca.","يعمل أبي في البنك."],["Mia figlia studia italiano.","تدرس ابنتي الإيطالية."]],[["I genitori sono…",["الوالدان","الأبناء","الأصدقاء"],"الوالدان","Genitori تعني الوالدين."],["Mio padre significa…",["أبي","أخي","ابني"],"أبي","Mio صيغة ملكية للمذكر."],["Due fratelli indica…",["أخوين","أختين","والدين"],"أخوين","Fratelli جمع fratello."],["Mia figlia تعني…",["ابنتي","زوجتي","أمي"],"ابنتي","Mia ملكية مؤنثة."]]),
L(92,"Casa e oggetti quotidiani — المنزل والأشياء اليومية",[["l’appartamento","الشقة"],["la camera","الغرفة"],["il soggiorno","غرفة المعيشة"],["il bagno","الحمام"],["il tavolo","الطاولة"],["la sedia","الكرسي"],["la finestra","النافذة"],["la chiave","المفتاح"]],[["Abito in un appartamento piccolo.","أسكن في شقة صغيرة."],["La cucina è vicino al soggiorno.","المطبخ قريب من غرفة المعيشة."],["Le chiavi sono sul tavolo.","المفاتيح على الطاولة."],["Apro la finestra ogni mattina.","أفتح النافذة كل صباح."]],[["Abito viene da…",["abitare","aprire","avere"],"abitare","Abitare يعني يسكن."],["Sul tavolo significa…",["على الطاولة","تحت الطاولة","داخل الطاولة"],"على الطاولة","Su + il تصبح sul."],["La finestra è…",["النافذة","الباب","الكرسي"],"النافذة","Finestra اسم مؤنث."],["Ogni mattina indica…",["كل صباح","غداً","أمس"],"كل صباح","Ogni تعني كل."]]),
L(93,"Al supermercato — في المتجر",[["un chilo","كيلوغرام"],["mezzo chilo","نصف كيلو"],["un litro","لتر"],["una bottiglia","زجاجة"],["un pacco","عبوة"],["il prezzo","السعر"],["quanto costa","كم السعر"],["abbastanza","بما يكفي"]],[["Vorrei un chilo di pomodori.","أريد كيلو طماطم."],["Quanto costa questa bottiglia?","كم سعر هذه الزجاجة؟"],["Prendo mezzo chilo di mele.","سآخذ نصف كيلو تفاح."],["Mi serve un pacco di pasta.","أحتاج عبوة معكرونة."]],[["Mezzo chilo significa…",["نصف كيلو","كيلوغرامان","لتر"],"نصف كيلو","Mezzo يعني نصفاً."],["Quanto costa chiede…",["السعر","الوقت","التحية"],"السعر","سؤال عن السعر."],["Una bottiglia è…",["زجاجة","علبة","كيس"],"زجاجة","وعاء للسوائل."],["Mi serve significa…",["أحتاج","أبيع","أطبخ"],"أحتاج","Servire مع mi تعني أحتاج."]]),
L(94,"Muoversi in città — التنقل في المدينة",[["l’autobus","الحافلة"],["la metropolitana","المترو"],["il biglietto","التذكرة"],["la fermata","الموقف"],["il centro","وسط المدينة"],["a piedi","مشياً"],["in bicicletta","بالدراجة"],["prendere","يستقل"]],[["Prendo l’autobus per andare al lavoro.","أستقل الحافلة للعمل."],["La fermata è davanti alla scuola.","الموقف أمام المدرسة."],["Vado in centro a piedi.","أذهب للوسط مشياً."],["Dove posso comprare un biglietto?","أين أشتري تذكرة؟"]],[["Prendo l’autobus significa…",["أستقل الحافلة","أبيع الحافلة","أنتظر القطار"],"أستقل الحافلة","Prendere مع النقل تعني يستقل."],["A piedi vuol dire…",["مشياً","بالسيارة","بالقطار"],"مشياً","تعبير للمشي."],["La fermata è…",["الموقف","المطار","المتجر"],"الموقف","مكان توقف الحافلة."],["In bicicletta indica…",["بالدراجة","بالحافلة","مشياً"],"بالدراجة","تعبير لاستخدام الدراجة."]]),
L(95,"Tempo libero e inviti — وقت الفراغ والدعوات",[["il cinema","السينما"],["il concerto","الحفل"],["la partita","المباراة"],["il parco","الحديقة"],["uscire","يخرج"],["incontrarsi","يلتقي"],["stasera","هذا المساء"],["volentieri","بكل سرور"]],[["Stasera vado al cinema con Sara.","أذهب للسينما مع سارة مساء."],["Vuoi venire al concerto?","هل تريد الحضور للحفل؟"],["Ci incontriamo al parco alle sei.","نلتقي بالحديقة السادسة."],["Sì, volentieri!","نعم بكل سرور!"]],[["Stasera significa…",["هذا المساء","غداً صباحاً","كل أسبوع"],"هذا المساء","تشير إلى مساء اليوم."],["Vuoi venire è…",["دعوة أو سؤال","اعتذار","اتجاه"],"دعوة أو سؤال","Vuoi من volere."],["Ci incontriamo significa…",["نلتقي","نغادر","نتسوق"],"نلتقي","Incontrarsi فعل متبادل."],["Volentieri esprime…",["قبولاً بسرور","رفضاً","شكوى"],"قبولاً بسرور","تعني بكل سرور."]]),
L(96,"Il corpo e le necessità — الجسم والاحتياجات",[["la testa","الرأس"],["la mano","اليد"],["il piede","القدم"],["la schiena","الظهر"],["avere fame","يجوع"],["avere sete","يعطش"],["avere sonno","ينعس"],["stare bene","يكون بخير"]],[["Mi fa male la testa.","رأسي يؤلمني."],["Ho sete, vorrei dell’acqua.","أنا عطشان وأريد ماء."],["Dopo il pranzo ho sonno.","أنعس بعد الغداء."],["Oggi sto bene, grazie.","أنا بخير اليوم، شكراً."]],[["Ho sete significa…",["أنا عطشان","جائع","متعب"],"أنا عطشان","Avere sete تعبير عن العطش."],["Mi fa male la testa indica…",["ألماً في الرأس","القدم","الظهر"],"ألماً في الرأس","Fa male يعبّر عن الألم."],["Ho sonno significa…",["أشعر بالنعاس","البرد","السعادة"],"أشعر بالنعاس","تعبير عن النعاس."],["Sto bene viene da…",["stare","essere","fare"],"stare","تعبير عن الحال."]]),
L(97,"Al ristorante — في المطعم",[["il menù","قائمة الطعام"],["il cameriere","النادل"],["il piatto","الطبق"],["il conto","الحساب"],["ordinare","يطلب"],["pagare","يدفع"],["senza","بدون"],["per favore","من فضلك"]],[["Possiamo vedere il menù?","هل نرى قائمة الطعام؟"],["Vorrei una pizza senza formaggio.","أريد بيتزا بلا جبن."],["Il piatto del giorno, per favore.","طبق اليوم من فضلك."],["Possiamo pagare il conto?","هل ندفع الحساب؟"]],[["Il conto al ristorante è…",["الحساب","القائمة","المطبخ"],"الحساب","Conto هو المبلغ المطلوب."],["Senza formaggio significa…",["بدون جبن","جبن إضافي","قليل الجبن"],"بدون جبن","Senza تعني من دون."],["Ordinare significa…",["يطلب","ينظف","يغادر"],"يطلب","تستخدم لطلب الطعام."],["Per favore è…",["طلب مهذب","وداع","اعتذار"],"طلب مهذب","تجعل الطلب مهذباً."]]),
L(98,"Giorni e appuntamenti — الأيام والمواعيد",[["lunedì","الاثنين"],["martedì","الثلاثاء"],["mercoledì","الأربعاء"],["giovedì","الخميس"],["venerdì","الجمعة"],["sabato","السبت"],["domenica","الأحد"],["l’orario","الوقت"]],[["La lezione è lunedì alle dieci.","الدرس الاثنين العاشرة."],["Ci vediamo venerdì pomeriggio.","نلتقي الجمعة بعد الظهر."],["A che ora apre il negozio?","متى يفتح المتجر؟"],["L’appuntamento è alle tre e mezza.","الموعد الثالثة والنصف."]],[["A che ora chiede…",["الوقت","المكان","السعر"],"الوقت","تعني في أي ساعة؟."],["Venerdì è…",["الجمعة","الأحد","الثلاثاء"],"الجمعة","Venerdì هو الجمعة."],["Alle tre e mezza significa…",["الثالثة والنصف","الثالثة","الرابعة والنصف"],"الثالثة والنصف","E mezza تعني والنصف."],["Apre viene da…",["aprire","andare","avere"],"aprire","Apre مضارع aprire."]]),
L(99,"Ripasso A1: situazioni quotidiane — مراجعة A1",[["la domanda","السؤال"],["la risposta","الإجابة"],["il negozio","المتجر"],["il viaggio","الرحلة"],["la prenotazione","الحجز"],["il documento","الوثيقة"],["chiedere","يسأل"],["capire","يفهم"]],[["Mi può aiutare, per favore?","هل تساعدني من فضلك؟"],["Non capisco questa parola.","لا أفهم هذه الكلمة."],["Ho una prenotazione a nome Rossi.","لدي حجز باسم روسي."],["Dov’è il negozio più vicino?","أين أقرب متجر؟"]],[["Non capisco significa…",["لا أفهم","لا أسمع","لا أتكلم"],"لا أفهم","Capire يعني يفهم."],["Mi può aiutare è…",["طلب مهذب","أمر","تحية"],"طلب مهذب","Può مع المصدر للطلب المهذب."],["A nome Rossi indica…",["باسم روسي","مدينة روسي","بلا اسم"],"باسم روسي","A nome تعني باسم."],["Più vicino significa…",["الأقرب","الأبعد","الأكبر"],"الأقرب","Più vicino تعني أقرب."]]),
L(100,"Verifica finale A1 — التقييم النهائي A1",[["la presentazione","التعريف بالنفس"],["la routine","الروتين"],["la famiglia","العائلة"],["il lavoro","العمل"],["il tempo libero","وقت الفراغ"],["la città","المدينة"],["la richiesta","الطلب"],["la conversazione","المحادثة"]],[["Mi chiamo Elena e abito a Firenze.","اسمي إيلينا وأسكن في فلورنسا."],["Lavoro dal lunedì al venerdì.","أعمل من الاثنين إلى الجمعة."],["Nel tempo libero incontro gli amici.","في وقت الفراغ ألتقي الأصدقاء."],["Vorrei un biglietto per Bologna.","أريد تذكرة إلى بولونيا."]],[["Mi chiamo si usa per…",["التعريف بالنفس","الطقس","طلب الطعام"],"التعريف بالنفس","تستخدم لذكر الاسم."],["Dal lunedì al venerdì indica…",["من الاثنين إلى الجمعة","الأحد","كل مساء"],"من الاثنين إلى الجمعة","Da…a تحدد فترة زمنية."],["Nel tempo libero significa…",["في وقت الفراغ","العمل","الصباح"],"في وقت الفراغ","Tempo libero وقت غير مخصص للعمل."],["Vorrei un biglietto è…",["طلب مهذب","ماضٍ","أمر"],"طلب مهذب","Vorrei صيغة مهذبة من volere."]])
);
})();
