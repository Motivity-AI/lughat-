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
);
})();