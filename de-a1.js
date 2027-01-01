(function () {
'use strict';

window.LESSONS_A1 = [];

const L = (n, t, w, s, c) => ({
  id: 'de-a1-' + String(n).padStart(2, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_A1.push(

L(1, 'التحيات والتعارف', [
  ['Hallo', 'مرحباً'], ['Guten Morgen', 'صباح الخير'], ['Guten Tag', 'نهارك سعيد'],
  ['Guten Abend', 'مساء الخير'], ['Gute Nacht', 'ليلة طيبة'], ['Tschüss', 'مع السلامة'],
  ['Auf Wiedersehen', 'إلى اللقاء'], ['Danke', 'شكراً']
], [
  ['مرحباً، اسمي أحمد.', 'Hallo, ich heiße Ahmed.'],
  ['صباح الخير، كيف حالك؟', 'Guten Morgen, wie geht es dir?'],
  ['أنا بخير، شكراً.', 'Mir geht es gut, danke.'],
  ['سعيد بلقائك.', 'Freut mich.']
], [
  ['What does Hallo mean?', ['مرحباً', 'وداعاً', 'شكراً'], 'مرحباً', 'Hallo تعني مرحباً.'],
  ['How do you say صباح الخير?', ['Guten Abend', 'Guten Morgen', 'Gute Nacht'], 'Guten Morgen', 'Guten Morgen تعني صباح الخير.'],
  ['Ich ___ Sara.', ['heiße', 'heißt', 'heißen'], 'heiße', 'مع Ich نستخدم heiße.'],
  ['How do you respond to Danke?', ['Tschüss', 'Bitte', 'Hallo'], 'Bitte', 'Bitte تعني العفو.']
]),

L(2, 'تقديم نفسك', [
  ['Name', 'اسم'], ['Alter', 'عمر'], ['Land', 'بلد'], ['Stadt', 'مدينة'],
  ['Student', 'طالب'], ['Lehrer', 'معلم'], ['wohnen', 'يسكن'], ['aus', 'من']
], [
  ['اسمي سارة.', 'Ich heiße Sara.'],
  ['أنا من السودان.', 'Ich komme aus dem Sudan.'],
  ['أعيش في الخرطوم.', 'Ich wohne in Khartum.'],
  ['عمري عشرون سنة.', 'Ich bin zwanzig Jahre alt.']
], [
  ['Mein ___ ist Ali.', ['Name', 'Alter', 'Stadt'], 'Name', 'Name تعني الاسم.'],
  ['Ich komme ___ dem Sudan.', ['aus', 'von', 'in'], 'aus', 'نستخدم aus للتعبير عن البلد الأصلي.'],
  ['Ich ___ in Khartum.', ['wohne', 'wohnst', 'wohnen'], 'wohne', 'مع Ich نستخدم wohne.'],
  ['Wie alt bist du? asks about:', ['العمر', 'الاسم', 'المدينة'], 'العمر', 'Wie alt bist du? تعني كم عمرك؟']
]),

L(3, 'الضمائر وأفعال الكينونة', [
  ['ich', 'أنا'], ['du', 'أنت'], ['er', 'هو'], ['sie', 'هي'],
  ['es', 'هو/هي للمحايد'], ['wir', 'نحن'], ['ihr', 'أنتم'], ['sein', 'يكون']
], [
  ['أنا طالب.', 'Ich bin Student.'],
  ['هي معلمة.', 'Sie ist Lehrerin.'],
  ['نحن أصدقاء.', 'Wir sind Freunde.'],
  ['هم في المنزل.', 'Sie sind zu Hause.']
], [
  ['Ich ___ glücklich.', ['bin', 'bist', 'ist'], 'bin', 'مع ich نستخدم bin.'],
  ['Sie ___ Ärztin.', ['ist', 'sind', 'bin'], 'ist', 'مع sie (هي) نستخدم ist.'],
  ['Wir ___ Freunde.', ['sind', 'seid', 'ist'], 'sind', 'مع wir نستخدم sind.'],
  ['Which pronoun means نحن?', ['Wir', 'Ihr', 'Sie'], 'Wir', 'Wir تعني نحن.']
]),

L(4, 'العائلة والأقارب', [
  ['Familie', 'عائلة'], ['Mutter', 'أم'], ['Vater', 'أب'], ['Bruder', 'أخ'],
  ['Schwester', 'أخت'], ['Sohn', 'ابن'], ['Tochter', 'ابنة'], ['Eltern', 'الوالدان']
], [
  ['هذه عائلتي.', 'Das ist meine Familie.'],
  ['أمي طبيبة.', 'Meine Mutter ist Ärztin.'],
  ['لدي أخ وأخت.', 'Ich habe einen Bruder und eine Schwester.'],
  ['أبي يعمل في شركة.', 'Mein Vater arbeitet in einer Firma.']
], [
  ['Mutter means:', ['أم', 'أخت', 'ابنة'], 'أم', 'Mutter تعني أم.'],
  ['Mein Vater ___ freundlich.', ['ist', 'sind', 'bist'], 'ist', 'Vater مفرد فنستخدم ist.'],
  ['Ich habe zwei ___.', ['Brüder', 'Bruder', 'ein Bruder'], 'Brüder', 'بعد zwei نستخدم الجمع.'],
  ['Eltern means:', ['الوالدان', 'الأصدقاء', 'الأطفال'], 'الوالدان', 'Eltern تعني الوالدان.']
]),

L(5, 'الأرقام والعمر', [
  ['eins', 'واحد'], ['zwei', 'اثنان'], ['drei', 'ثلاثة'], ['vier', 'أربعة'],
  ['fünf', 'خمسة'], ['zehn', 'عشرة'], ['zwanzig', 'عشرون'], ['hundert', 'مئة']
], [
  ['لدي ثلاثة كتب.', 'Ich habe drei Bücher.'],
  ['أخي عمره عشر سنوات.', 'Mein Bruder ist zehn Jahre alt.'],
  ['أريد خمسة أقلام.', 'Ich möchte fünf Stifte.'],
  ['عمري خمسة وعشرون عاماً.', 'Ich bin fünfundzwanzig Jahre alt.']
], [
  ['What is the meaning of Fünf?', ['خمسة', 'أربعة', 'عشرة'], 'خمسة', 'Fünf تعني خمسة.'],
  ['Ich habe drei ___.', ['Bücher', 'Buch', 'ein Buch'], 'Bücher', 'بعد drei نستخدم الجمع.'],
  ['Zwanzig means:', ['عشرون', 'اثنا عشر', 'مئة'], 'عشرون', 'Zwanzig تعني عشرين.'],
  ['How do you say عمري عشر سنوات?', ['Ich bin zehn Jahre alt', 'Ich habe zehn Jahre', 'Ich zehn alt'], 'Ich bin zehn Jahre alt', 'نستخدم sein + Jahre alt للتعبير عن العمر.']
]),

L(6, 'الألوان والوصف', [
  ['rot', 'أحمر'], ['blau', 'أزرق'], ['grün', 'أخضر'], ['schwarz', 'أسود'],
  ['weiß', 'أبيض'], ['gelb', 'أصفر'], ['schön', 'جميل'], ['Farbe', 'لون']
], [
  ['السيارة حمراء.', 'Das Auto ist rot.'],
  ['السماء زرقاء.', 'Der Himmel ist blau.'],
  ['هذا منزل جميل.', 'Das ist ein schönes Haus.'],
  ['ما لون حقيبتك؟', 'Welche Farbe hat deine Tasche?']
], [
  ['Der Himmel ist usually ___.', ['blau', 'rot', 'schwarz'], 'blau', 'Blau تعني أزرق.'],
  ['Weiß means:', ['أبيض', 'أسود', 'أصفر'], 'أبيض', 'Weiß تعني أبيض.'],
  ['Das ist ___ schönes Haus.', ['ein', 'eine', 'einen'], 'ein', 'Haus محايد فنستخدم ein.'],
  ['Welche Farbe asks about:', ['اللون', 'العمر', 'الاسم'], 'اللون', 'Welche Farbe للسؤال عن اللون.']
]),

L(7, 'الطعام والوجبات', [
  ['Essen', 'طعام'], ['Brot', 'خبز'], ['Reis', 'أرز'], ['Fleisch', 'لحم'],
  ['Hähnchen', 'دجاج'], ['Fisch', 'سمك'], ['Frühstück', 'إفطار'], ['Mittagessen', 'غداء']
], [
  ['أنا أحب الأرز.', 'Ich mag Reis.'],
  ['أتناول الإفطار في الصباح.', 'Ich frühstücke am Morgen.'],
  ['نحن نأكل الدجاج.', 'Wir essen Hähnchen.'],
  ['أريد بعض الخبز.', 'Ich möchte etwas Brot.']
], [
  ['Reis means:', ['أرز', 'خبز', 'لحم'], 'أرز', 'Reis تعني أرز.'],
  ['Ich ___ Hähnchen jede Woche.', ['esse', 'isst', 'essen'], 'esse', 'مع Ich نستخدم esse.'],
  ['Frühstück means:', ['إفطار', 'عشاء', 'غداء'], 'إفطار', 'Frühstück وجبة الصباح.'],
  ['Ich möchte ___ Brot.', ['etwas', 'viele', 'zwei'], 'etwas', 'نستخدم etwas مع غير المعدود.']
]),

L(8, 'المشروبات والطلبات', [
  ['Wasser', 'ماء'], ['Milch', 'حليب'], ['Tee', 'شاي'], ['Kaffee', 'قهوة'],
  ['Saft', 'عصير'], ['trinken', 'يشرب'], ['Glas', 'كوب زجاجي'], ['Flasche', 'زجاجة']
], [
  ['أشرب الماء كل يوم.', 'Ich trinke jeden Tag Wasser.'],
  ['أريد كوباً من الشاي.', 'Ich möchte ein Glas Tee.'],
  ['هل تريد عصيراً؟', 'Möchtest du einen Saft?'],
  ['زجاجة الماء على الطاولة.', 'Die Flasche Wasser steht auf dem Tisch.']
], [
  ['Wasser means:', ['ماء', 'حليب', 'عصير'], 'ماء', 'Wasser تعني ماء.'],
  ['Sie ___ Kaffee jeden Morgen.', ['trinkt', 'trinke', 'trinken'], 'trinkt', 'مع sie (هي) نستخدم trinkt.'],
  ['Ich möchte ein Glas ___.', ['Tee', 'Tees', 'einem Tee'], 'Tee', 'نقول ein Glas Tee.'],
  ['Möchtest du einen Saft? is:', ['عرض مهذب', 'وداع', 'سؤال عن العمر'], 'عرض مهذب', 'Möchtest du…؟ صيغة مهذبة لتقديم شيء.']
]),

L(9, 'أيام الأسبوع والوقت', [
  ['Montag', 'الاثنين'], ['Dienstag', 'الثلاثاء'], ['Mittwoch', 'الأربعاء'], ['Donnerstag', 'الخميس'],
  ['Freitag', 'الجمعة'], ['Samstag', 'السبت'], ['Sonntag', 'الأحد'], ['heute', 'اليوم']
], [
  ['اليوم هو الاثنين.', 'Heute ist Montag.'],
  ['أعمل يوم الجمعة.', 'Ich arbeite am Freitag.'],
  ['غداً يوم السبت.', 'Morgen ist Samstag.'],
  ['أذهب إلى المدرسة كل يوم.', 'Ich gehe jeden Tag zur Schule.']
], [
  ['Freitag means:', ['الجمعة', 'الأحد', 'الثلاثاء'], 'الجمعة', 'Freitag تعني الجمعة.'],
  ['Heute ___ Sonntag.', ['ist', 'sind', 'bist'], 'ist', 'Heute مفرد فنستخدم ist.'],
  ['Ich arbeite ___ Freitag.', ['am', 'im', 'um'], 'am', 'نستخدم am مع أيام الأسبوع.'],
  ['Morgen means:', ['غداً', 'أمس', 'اليوم'], 'غداً', 'Morgen تعني غداً.']
]),

L(10, 'الوقت والساعة والروتين', [
  ['Uhr', 'ساعة'], ['Minute', 'دقيقة'], ['Morgen', 'صباح'], ['Nachmittag', 'بعد الظهر'],
  ['Abend', 'مساء'], ['Nacht', 'ليل'], ['früh', 'مبكراً'], ['spät', 'متأخراً']
], [
  ['الساعة الآن الثالثة.', 'Es ist drei Uhr.'],
  ['أستيقظ في السادسة صباحاً.', 'Ich wache um sechs Uhr morgens auf.'],
  ['أذهب إلى العمل مبكراً.', 'Ich gehe früh zur Arbeit.'],
  ['أنام في العاشرة مساءً.', 'Ich schlafe um zehn Uhr abends.']
], [
  ['Der Unterricht beginnt ___ neun Uhr.', ['um', 'am', 'im'], 'um', 'نستخدم um مع الساعة المحددة.'],
  ['When talking about daily routines, what does «Morgen» refer to?', ['صباح', 'مساء', 'ليل'], 'صباح', 'Morgen تعني صباح.'],
  ['Ich ___ um sechs Uhr auf.', ['wache', 'wachst', 'wachen'], 'wache', 'مع ich نستخدم wache + auf.'],
  ['Es ist zehn Uhr means:', ['الساعة العاشرة', 'عشرة أيام', 'عشرة كتب'], 'الساعة العاشرة', 'Es ist … Uhr لقراءة الساعة.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_A1.push(

L(11, 'الملابس والمظهر', [
  ['Hemd', 'قميص'], ['T-Shirt', 'قميص قصير'], ['Hose', 'بنطال'], ['Schuhe', 'حذاء'],
  ['Kleid', 'فستان'], ['Jacke', 'سترة'], ['Hut', 'قبعة'], ['tragen', 'يرتدي']
], [
  ['أرتدي قميصاً أبيض.', 'Ich trage ein weißes Hemd.'],
  ['هي ترتدي فستاناً جميلاً.', 'Sie trägt ein schönes Kleid.'],
  ['حذائي جديد.', 'Meine Schuhe sind neu.'],
  ['أحتاج إلى سترة في الشتاء.', 'Ich brauche eine Jacke im Winter.']
], [
  ['What does Schuhe mean?', ['حذاء', 'قميص', 'قبعة'], 'حذاء', 'Schuhe تعني أحذية.'],
  ['Sie ___ ein rotes Kleid.', ['trägt', 'trage', 'tragen'], 'trägt', 'مع sie نستخدم trägt.'],
  ['Meine ___ sind schwarz.', ['Schuhe', 'Hemd', 'Hut'], 'Schuhe', 'نستخدم sind مع الجمع.'],
  ['What do you wear in winter?', ['Eine Jacke', 'Ein Badeanzug', 'Sandalen'], 'Eine Jacke', 'السترة مناسبة للشتاء.']
]),

L(12, 'أجزاء الجسم والصحة', [
  ['Kopf', 'رأس'], ['Auge', 'عين'], ['Ohr', 'أذن'], ['Nase', 'أنف'],
  ['Mund', 'فم'], ['Hand', 'يد'], ['Fuß', 'قدم'], ['Bauch', 'بطن']
], [
  ['لدي عينان وأذنان.', 'Ich habe zwei Augen und zwei Ohren.'],
  ['رأسي يؤلمني.', 'Mein Kopf tut weh.'],
  ['أغسل يدي قبل الطعام.', 'Ich wasche meine Hände vor dem Essen.'],
  ['فمي صغير.', 'Mein Mund ist klein.']
], [
  ['We see with our ___.', ['Augen', 'Ohren', 'Hände'], 'Augen', 'نرى بأعيننا.'],
  ['I hear with my ___.', ['Ohren', 'Nase', 'Füße'], 'Ohren', 'نسمع بالأذنين.'],
  ['Mein Bauch ___.', ['tut weh', 'tue weh', 'tun weh'], 'tut weh', 'Bauch مفرد فنستخدم tut weh.'],
  ['What does Hand mean?', ['يد', 'قدم', 'وجه'], 'يد', 'Hand تعني يد.']
]),

L(13, 'الحيوانات والطبيعة', [
  ['Katze', 'قطة'], ['Hund', 'كلب'], ['Vogel', 'طائر'], ['Fisch', 'سمكة'],
  ['Pferd', 'حصان'], ['Elefant', 'فيل'], ['Löwe', 'أسد'], ['Wald', 'غابة']
], [
  ['لدي قطة صغيرة.', 'Ich habe eine kleine Katze.'],
  ['الأسد حيوان قوي.', 'Der Löwe ist ein starkes Tier.'],
  ['الطيور تطير في السماء.', 'Vögel fliegen im Himmel.'],
  ['الفيل كبير جداً.', 'Der Elefant ist sehr groß.']
], [
  ['Which animal can fly?', ['Vogel', 'Fisch', 'Katze'], 'Vogel', 'الطائر يطير.'],
  ['Der Elefant ist ___.', ['groß', 'klein', 'winzig'], 'groß', 'الفيل حيوان كبير.'],
  ['Ein Fisch lebt in ___.', ['Wasser', 'Bäumen', 'Häusern'], 'Wasser', 'السمكة تعيش في الماء.'],
  ['What does Wald mean?', ['غابة', 'بحر', 'مدينة'], 'غابة', 'Wald تعني غابة.']
]),

L(14, 'المنزل والغرف', [
  ['Haus', 'منزل'], ['Küche', 'مطبخ'], ['Schlafzimmer', 'غرفة نوم'],
  ['Badezimmer', 'حمام'], ['Wohnzimmer', 'غرفة معيشة'], ['Garten', 'حديقة'],
  ['Tür', 'باب'], ['Fenster', 'نافذة']
], [
  ['منزلي كبير.', 'Mein Haus ist groß.'],
  ['أمي في المطبخ.', 'Meine Mutter ist in der Küche.'],
  ['أنام في غرفة النوم.', 'Ich schlafe im Schlafzimmer.'],
  ['لدينا حديقة جميلة.', 'Wir haben einen schönen Garten.']
], [
  ['Where do you sleep?', ['Im Schlafzimmer', 'In der Küche', 'Im Garten'], 'Im Schlafzimmer', 'ننام في غرفة النوم.'],
  ['Meine Mutter ist ___ der Küche.', ['in', 'auf', 'unter'], 'in', 'نستخدم in للتعبير عن داخل مكان.'],
  ['What does Fenster mean?', ['نافذة', 'باب', 'سقف'], 'نافذة', 'Fenster تعني نافذة.'],
  ['We cook food in the ___.', ['Küche', 'Schlafzimmer', 'Badezimmer'], 'Küche', 'نطبخ في المطبخ.']
]),

L(15, 'الأثاث والأشياء المنزلية', [
  ['Tisch', 'طاولة'], ['Stuhl', 'كرسي'], ['Bett', 'سرير'], ['Sofa', 'أريكة'],
  ['Lampe', 'مصباح'], ['Spiegel', 'مرآة'], ['Schrank', 'خزانة'], ['Kühlschrank', 'ثلاجة']
], [
  ['الكتاب على الطاولة.', 'Das Buch ist auf dem Tisch.'],
  ['أجلس على الكرسي.', 'Ich sitze auf dem Stuhl.'],
  ['الثلاجة في المطبخ.', 'Der Kühlschrank ist in der Küche.'],
  ['هناك مصباح بجانب السرير.', 'Es gibt eine Lampe neben dem Bett.']
], [
  ['We sit on a ___.', ['Stuhl', 'Lampe', 'Spiegel'], 'Stuhl', 'نجلس على الكرسي.'],
  ['The food is in the ___.', ['Kühlschrank', 'Bett', 'Teppich'], 'Kühlschrank', 'نحفظ الطعام في الثلاجة.'],
  ['The book is ___ the table.', ['auf', 'in', 'unter'], 'auf', 'Auf تعني على.'],
  ['What does Spiegel mean?', ['مرآة', 'مصباح', 'خزانة'], 'مرآة', 'Spiegel تعني مرآة.']
]),

L(16, 'الأماكن في المدينة', [
  ['Stadt', 'مدينة'], ['Straße', 'شارع'], ['Krankenhaus', 'مستشفى'], ['Schule', 'مدرسة'],
  ['Bank', 'بنك'], ['Markt', 'سوق'], ['Restaurant', 'مطعم'], ['Apotheke', 'صيدلية']
], [
  ['المستشفى قريب من منزلي.', 'Das Krankenhaus ist in der Nähe meines Hauses.'],
  ['أذهب إلى السوق كل أسبوع.', 'Ich gehe jede Woche zum Markt.'],
  ['المسجد بجانب المدرسة.', 'Die Moschee ist neben der Schule.'],
  ['نحن نأكل في المطعم.', 'Wir essen im Restaurant.']
], [
  ['Where can you buy medicine?', ['Apotheke', 'Schule', 'Park'], 'Apotheke', 'Apotheke تعني صيدلية.'],
  ['We study at a ___.', ['Schule', 'Bank', 'Restaurant'], 'Schule', 'ندرس في المدرسة.'],
  ['Der Park ist ___ meinem Haus.', ['in der Nähe von', 'isst', 'trinkt'], 'in der Nähe von', 'In der Nähe von تعني قريب من.'],
  ['What does Krankenhaus mean?', ['مستشفى', 'سوق', 'مطعم'], 'مستشفى', 'Krankenhaus تعني مستشفى.']
]),

L(17, 'وسائل النقل والسفر', [
  ['Auto', 'سيارة'], ['Bus', 'حافلة'], ['Zug', 'قطار'], ['Flugzeug', 'طائرة'],
  ['Fahrrad', 'دراجة'], ['Flughafen', 'مطار'], ['Bahnhof', 'محطة'], ['Fahrkarte', 'تذكرة']
], [
  ['أسافر بالطائرة.', 'Ich reise mit dem Flugzeug.'],
  ['أذهب إلى العمل بالحافلة.', 'Ich fahre mit dem Bus zur Arbeit.'],
  ['أحتاج إلى تذكرة قطار.', 'Ich brauche eine Zugfahrkarte.'],
  ['المطار بعيد عن المدينة.', 'Der Flughafen ist weit von der Stadt entfernt.']
], [
  ['I travel ___ airplane.', ['mit dem Flugzeug', 'im Flugzeug', 'am Flugzeug'], 'mit dem Flugzeug', 'نستخدم mit + Dativ مع وسيلة النقل.'],
  ['Where do airplanes arrive?', ['Flughafen', 'Schule', 'Krankenhaus'], 'Flughafen', 'Flughafen تعني مطار.'],
  ['I need a ___ to travel by train.', ['Fahrkarte', 'Fenster', 'Stuhl'], 'Fahrkarte', 'Fahrkarte تعني تذكرة.'],
  ['What does Fahrrad mean?', ['دراجة', 'قطار', 'سيارة'], 'دراجة', 'Fahrrad تعني دراجة.']
]),

L(18, 'المهن والعمل', [
  ['Arzt', 'طبيب'], ['Lehrer', 'معلم'], ['Ingenieur', 'مهندس'], ['Fahrer', 'سائق'],
  ['Krankenpfleger', 'ممرض'], ['Bauer', 'مزارع'], ['Polizist', 'شرطي'], ['Koch', 'طاهٍ']
], [
  ['أبي مهندس.', 'Mein Vater ist Ingenieur.'],
  ['أمي معلمة.', 'Meine Mutter ist Lehrerin.'],
  ['الطبيب يعمل في المستشفى.', 'Der Arzt arbeitet im Krankenhaus.'],
  ['أخي سائق.', 'Mein Bruder ist Fahrer.']
], [
  ['A person who teaches is a ___.', ['Lehrer', 'Arzt', 'Fahrer'], 'Lehrer', 'Lehrer تعني معلم.'],
  ['A doctor works in a ___.', ['Krankenhaus', 'Schule', 'Bank'], 'Krankenhaus', 'الطبيب يعمل في المستشفى.'],
  ['Mein Vater ___ Ingenieur.', ['ist', 'sind', 'bist'], 'ist', 'نستخدم ist مع المفرد الغائب.'],
  ['What does Bauer mean?', ['مزارع', 'شرطي', 'طاهٍ'], 'مزارع', 'Bauer تعني مزارع.']
]),

L(19, 'الأفعال اليومية والروتين', [
  ['aufwachen', 'يستيقظ'], ['aufstehen', 'ينهض'], ['waschen', 'يغسل'], ['essen', 'يأكل'],
  ['trinken', 'يشرب'], ['gehen', 'يذهب'], ['arbeiten', 'يعمل'], ['schlafen', 'ينام']
], [
  ['في عطلة نهاية الأسبوع أنهض في الثامنة.', 'Am Wochenende stehe ich um acht Uhr auf.'],
  ['أغسل وجهي كل صباح.', 'Ich wasche mein Gesicht jeden Morgen.'],
  ['أذهب إلى العمل في الثامنة.', 'Ich gehe um acht Uhr zur Arbeit.'],
  ['أعود إلى المنزل مساءً.', 'Ich komme abends nach Hause.']
], [
  ['I ___ up at seven.', ['wache ... auf', 'stehe ... auf', 'wache ... zu'], 'wache ... auf', 'aufwachen = يستيقظ.'],
  ['Er ___ zur Schule jeden Tag.', ['geht', 'gehe', 'gehst'], 'geht', 'مع er نستخدم geht.'],
  ['What does schlafen mean?', ['ينام', 'يأكل', 'يستيقظ'], 'ينام', 'Schlafen تعني ينام.'],
  ['Ich ___ Wasser jeden Morgen.', ['trinke', 'trinkt', 'trinken'], 'trinke', 'مع Ich نستخدم trinke.']
]),

L(20, 'المضارع البسيط والعادات', [
  ['immer', 'دائماً'], ['oft', 'غالباً'], ['manchmal', 'أحياناً'], ['nie', 'أبداً'],
  ['jeden Tag', 'كل يوم'], ['Gewohnheit', 'عادة'], ['spielen', 'يلعب'], ['lesen', 'يقرأ']
], [
  ['أقرأ كل يوم.', 'Ich lese jeden Tag.'],
  ['هي تشرب القهوة صباحاً.', 'Sie trinkt morgens Kaffee.'],
  ['نحن نلعب كرة القدم يوم الجمعة.', 'Wir spielen am Freitag Fußball.'],
  ['هو لا يعمل يوم الأحد.', 'Er arbeitet nicht am Sonntag.']
], [
  ['Sie ___ Englisch jeden Tag.', ['studiert', 'studierst', 'studieren'], 'studiert', 'مع sie نستخدم studiert.'],
  ['Ich ___ Fußball am Freitag.', ['spiele', 'spielst', 'spielen'], 'spiele', 'مع Ich نستخدم spiele.'],
  ['Nie means:', ['أبداً', 'دائماً', 'غالباً'], 'أبداً', 'Nie تعني أبداً.'],
  ['Er ___ keinen Kaffee.', ['trinkt', 'trinke', 'trinken'], 'trinkt', 'مع er نستخدم trinkt.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_A1.push(

L(21, 'تكوين الأسئلة الأساسية', [
  ['was', 'ماذا / ما'], ['wo', 'أين'], ['wer', 'من'], ['wann', 'متى'],
  ['warum', 'لماذا'], ['wie', 'كيف'], ['Frage', 'سؤال'], ['fragen', 'يسأل']
], [
  ['ما اسمك؟', 'Wie heißt du?'],
  ['أين تعيش؟', 'Wo wohnst du?'],
  ['من هذا الرجل؟', 'Wer ist dieser Mann?'],
  ['كيف حالك اليوم؟', 'Wie geht es dir heute?']
], [
  ['___ heißt du?', ['Wie', 'Wo', 'Wer'], 'Wie', 'Wie للسؤال عن الاسم.'],
  ['___ wohnst du?', ['Wo', 'Wann', 'Warum'], 'Wo', 'Wo للسؤال عن المكان.'],
  ['___ ist dein Bruder?', ['Wer', 'Wie', 'Was'], 'Wer', 'Wer للسؤال عن الأشخاص.'],
  ['___ kommst du zu spät?', ['Warum', 'Wo', 'Wer'], 'Warum', 'Warum للسؤال عن السبب.']
]),

L(22, 'النفي في اللغة الألمانية', [
  ['nicht', 'ليس / لا'], ['nein', 'لا'], ['nie', 'أبداً'], ['nichts', 'لا شيء'],
  ['niemand', 'لا أحد'], ['kein', 'لا (قبل اسم)'], ['noch nicht', 'ليس بعد'], ['unmöglich', 'مستحيل']
], [
  ['أنا لا أحب القهوة.', 'Ich mag keinen Kaffee.'],
  ['هي لا تعمل يوم الجمعة.', 'Sie arbeitet nicht am Freitag.'],
  ['نحن لا نعيش في لندن.', 'Wir wohnen nicht in London.'],
  ['هو لا يستطيع السباحة.', 'Er kann nicht schwimmen.']
], [
  ['Ich mag Tee ___.', ['nicht', 'kein', 'nein'], 'nicht', 'نفي الفعل بـ nicht.'],
  ['Sie spricht ___ Französisch.', ['kein', 'nicht', 'nein'], 'kein', 'Kein قبل الاسم.'],
  ['Er spielt ___ Fußball.', ['keinen', 'nicht', 'nein'], 'keinen', 'Keinen مع المذكر في Akkusativ.'],
  ['Unmöglich means:', ['مستحيل', 'ممكن', 'ساهل'], 'مستحيل', 'Unmöglich تعني مستحيل.']
]),

L(23, 'الملكية والعلاقات', [
  ['mein', 'لي'], ['dein', 'لك'], ['sein', 'له'], ['ihr', 'لها'],
  ['unser', 'لنا'], ['euer', 'لكم'], ['meins', 'ملكي'], ['Familie', 'عائلة']
], [
  ['هذا كتابي.', 'Das ist mein Buch.'],
  ['هذه سيارتها.', 'Das ist ihr Auto.'],
  ['منزله كبير.', 'Sein Haus ist groß.'],
  ['هذه مدرستنا.', 'Das ist unsere Schule.']
], [
  ['Das ist ___ Haus.', ['mein', 'mich', 'ich'], 'mein', 'Mein قبل الاسم للتعبير عن الملكية.'],
  ['Ahmed liebt ___ Mutter.', ['seine', 'sein', 'ihr'], 'seine', 'Seine مع مؤنث (Mutter).'],
  ['Das ist ___ Klassenzimmer.', ['unser', 'wir', 'uns'], 'unser', 'Unser تعني خاصتنا.'],
  ['"meins" means:', ['ملكي', 'ملكك', 'ملكهم'], 'ملكي', 'Meins ضمير ملكية للمحايد.']
]),

L(24, 'أسماء الإشارة والمكان', [
  ['dieser', 'هذا (مذكر)'], ['diese', 'هذه (مؤنث)'], ['dieses', 'هذا (محايد)'],
  ['hier', 'هنا'], ['dort', 'هناك'], ['nah', 'قريب'], ['weit', 'بعيد'], ['zwischen', 'بين']
], [
  ['هذا كتابي.', 'Das hier ist mein Buch.'],
  ['تلك سيارة جميلة.', 'Das dort ist ein schönes Auto.'],
  ['هؤلاء أصدقائي.', 'Das sind meine Freunde.'],
  ['المدرسة بجانب المسجد.', 'Die Schule ist neben der Moschee.']
], [
  ['___ ist mein Stift hier.', ['Dieser', 'Diese', 'Dieses'], 'Dieser', 'Dieser مع مفرد مذكر.'],
  ['___ sind meine Freunde.', ['Das', 'Die', 'Der'], 'Das', 'Das sind = هؤلاء.'],
  ['Die Bank ist ___ dem Krankenhaus und der Schule.', ['zwischen', 'unter', 'hinter'], 'zwischen', 'Zwischen تعني بين شيئين.'],
  ['Weit means:', ['بعيد', 'قريب', 'هنا'], 'بعيد', 'Weit تعني بعيد.']
]),

L(25, 'حروف الجر الأساسية', [
  ['in', 'في / داخل'], ['auf', 'على'], ['unter', 'تحت'], ['hinter', 'خلف'],
  ['vor', 'أمام'], ['zwischen', 'بين'], ['neben', 'بجانب'], ['über', 'فوق']
], [
  ['الكتاب في الحقيبة.', 'Das Buch ist in der Tasche.'],
  ['الهاتف على الطاولة.', 'Das Telefon ist auf dem Tisch.'],
  ['القطة تحت الكرسي.', 'Die Katze ist unter dem Stuhl.'],
  ['السيارة أمام المنزل.', 'Das Auto ist vor dem Haus.']
], [
  ['Die Schlüssel sind ___ dem Tisch.', ['auf', 'unter', 'hinter'], 'auf', 'Auf تعني على.'],
  ['Die Katze ist ___ dem Stuhl.', ['unter', 'zwischen', 'über'], 'unter', 'Unter تعني تحت.'],
  ['Ich bin ___ der Schule.', ['in', 'auf', 'unter'], 'in', 'In تستخدم للتعبير عن المكان.'],
  ['Das Auto ist ___ dem Haus.', ['vor', 'in', 'unter'], 'vor', 'Vor تعني أمام.']
]),

L(26, 'الصفات ووصف الأشخاص', [
  ['groß', 'طويل'], ['klein', 'قصير'], ['jung', 'شاب'], ['alt', 'كبير السن'],
  ['freundlich', 'ودود'], ['nett', 'لطيف'], ['lustig', 'مضحك'], ['intelligent', 'ذكي']
], [
  ['أخي طويل.', 'Mein Bruder ist groß.'],
  ['صديقتي لطيفة.', 'Meine Freundin ist nett.'],
  ['المعلم ذكي.', 'Der Lehrer ist intelligent.'],
  ['هذا الرجل ودود.', 'Dieser Mann ist freundlich.']
], [
  ['A person who helps others is ___.', ['nett', 'wütend', 'faul'], 'nett', 'Nett تعني لطيف.'],
  ['Mein Bruder ist sehr ___.', ['groß', 'klein', 'alt'], 'groß', 'Groß تعني طويل.'],
  ['Intelligent means:', ['ذكي', 'حزين', 'غاضب'], 'ذكي', 'Intelligent تعني ذكي.'],
  ['The opposite of alt is:', ['jung', 'stark', 'freundlich'], 'jung', 'Jung عكس alt.']
]),

L(27, 'الطقس والفصول', [
  ['Wetter', 'طقس'], ['sonnig', 'مشمس'], ['regnerisch', 'ممطر'], ['wolkig', 'غائم'],
  ['heiß', 'حار'], ['kalt', 'بارد'], ['Sommer', 'الصيف'], ['Winter', 'الشتاء']
], [
  ['الطقس مشمس اليوم.', 'Das Wetter ist heute sonnig.'],
  ['الجو بارد في الشتاء.', 'Im Winter ist es kalt.'],
  ['أحب فصل الصيف.', 'Ich mag den Sommer.'],
  ['إنها تمطر الآن.', 'Es regnet jetzt.']
], [
  ['Es ist ___ heute. Nimm einen Regenschirm.', ['regnerisch', 'sonnig', 'heiß'], 'regnerisch', 'Regnerisch تعني ممطر.'],
  ['Winter means:', ['الشتاء', 'الصيف', 'الربيع'], 'الشتاء', 'Winter تعني الشتاء.'],
  ['The opposite of heiß is:', ['kalt', 'warm', 'sonnig'], 'kalt', 'Kalt عكس heiß.'],
  ['Der Himmel ist voller Wolken. Es ist ___.', ['wolkig', 'windig', 'heiß'], 'wolkig', 'Wolkig تعني غائم.']
]),

L(28, 'في المطعم وطلب الطعام', [
  ['Speisekarte', 'قائمة الطعام'], ['Kellner', 'نادل'], ['bestellen', 'يطلب'],
  ['Rechnung', 'فاتورة'], ['Tisch', 'طاولة'], ['lecker', 'لذيذ'],
  ['hungrig', 'جائع'], ['durstig', 'عطشان']
], [
  ['أريد قائمة الطعام من فضلك.', 'Ich möchte die Speisekarte, bitte.'],
  ['هل يمكنني طلب الطعام؟', 'Kann ich bestellen?'],
  ['هذا الطعام لذيذ جداً.', 'Dieses Essen ist sehr lecker.'],
  ['أريد الفاتورة من فضلك.', 'Ich möchte die Rechnung, bitte.']
], [
  ['Ich bin sehr ___. Ich brauche Essen.', ['hungrig', 'durstig', 'müde'], 'hungrig', 'Hungrig تعني جائع.'],
  ['Kann ich ___?', ['bestellen', 'bestelle', 'bestellt'], 'bestellen', 'بعد kann نستخدم المصدر.'],
  ['Der ___ bringt das Essen.', ['Kellner', 'Arzt', 'Fahrer'], 'Kellner', 'Kellner هو النادل.'],
  ['Ich möchte die ___, bitte.', ['Rechnung', 'Fenster', 'Stuhl'], 'Rechnung', 'Rechnung تعني الفاتورة.']
]),

L(29, 'التسوق والمال والأسعار', [
  ['Geschäft', 'متجر'], ['kaufen', 'يشتري'], ['Preis', 'سعر'], ['billig', 'رخيص'],
  ['teuer', 'غالي'], ['Geld', 'مال'], ['Bargeld', 'نقد'], ['wie viel', 'بكم']
], [
  ['كم سعر هذا القميص؟', 'Wie viel kostet dieses Hemd?'],
  ['أريد شراء حذاء جديد.', 'Ich möchte neue Schuhe kaufen.'],
  ['هذا الهاتف غالي جداً.', 'Dieses Telefon ist sehr teuer.'],
  ['هل تقبل الدفع نقداً؟', 'Nehmen Sie Bargeld?']
], [
  ['Wie viel means:', ['بكم', 'أين', 'متى'], 'بكم', 'Wie viel للسؤال عن السعر.'],
  ['Ich möchte ein neues Telefon ___.', ['kaufen', 'kaufe', 'kaufst'], 'kaufen', 'بعد möchte نستخدم المصدر.'],
  ['The opposite of teuer is:', ['billig', 'groß', 'stark'], 'billig', 'Billig تعني رخيص.'],
  ['Nehmen Sie ___?', ['Bargeld', 'Wetter', 'Haus'], 'Bargeld', 'Bargeld تعني الدفع النقدي.']
]),

L(30, 'الساعة والمواعيد والحياة اليومية', [
  ['Uhr', 'ساعة'], ['Zeit', 'وقت'], ['früh', 'مبكراً'], ['spät', 'متأخراً'],
  ['Verabredung', 'موعد'], ['heute', 'اليوم'], ['morgen', 'غداً'], ['Wochenende', 'عطلة نهاية الأسبوع']
], [
  ['لدي موعد في الساعة العاشرة.', 'Ich habe eine Verabredung um zehn Uhr.'],
  ['أنا متأخر خمس دقائق.', 'Ich bin fünf Minuten zu spät.'],
  ['سأراك غداً.', 'Ich sehe dich morgen.'],
  ['القطار يغادر مبكراً.', 'Der Zug fährt früh ab.']
], [
  ['Die Besprechung beginnt ___ acht Uhr.', ['um', 'am', 'im'], 'um', 'نستخدم um مع الساعة المحددة.'],
  ['When arranging an appointment for the next day, what does «morgen» mean?', ['غداً', 'أمس', 'اليوم'], 'غداً', 'Morgen تعني غداً.'],
  ['Ich bin fünf Minuten ___.', ['spät', 'früh', 'hungrig'], 'spät', 'Spät تعني متأخر.'],
  ['Wochenende means:', ['عطلة نهاية الأسبوع', 'بداية الأسبوع', 'منتصف اليوم'], 'عطلة نهاية الأسبوع', 'Wochenende تعني عطلة نهاية الأسبوع.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_A1.push(

L(31, 'المضارع المستمر', [
  ['jetzt', 'الآن'], ['gerade', 'الآن / جارٍ'], ['lesen', 'يقرأ'], ['schreiben', 'يكتب'],
  ['hören', 'يستمع'], ['sprechen', 'يتحدث'], ['schauen', 'يشاهد'], ['spielen', 'يلعب']
], [
  ['أنا أقرأ الآن.', 'Ich lese gerade.'],
  ['هي تشاهد التلفاز.', 'Sie schaut gerade Fernsehen.'],
  ['هم يلعبون كرة القدم.', 'Sie spielen gerade Fußball.'],
  ['نحن ندرس الإنجليزية حالياً.', 'Wir lernen gerade Englisch.']
], [
  ['Sie ___ gerade fern.', ['schaut', 'schaue', 'schaust'], 'schaut', 'مع sie نستخدم schaut.'],
  ['Sie ___ gerade Fußball.', ['spielen', 'spielt', 'spiele'], 'spielen', 'مع sie (هم) نستخدم spielen.'],
  ['Ich bin ___ am Lesen.', ['gerade', 'jetzt', 'nie'], 'gerade', 'Gerade = الآن / جارٍ.'],
  ['Present continuous in German often uses:', ['gerade + present', 'past', 'future'], 'gerade + present', 'المضارع المستمر يُعبَّر عنه بـ gerade + المضارع.']
]),

L(32, 'القدرة können', [
  ['können', 'يستطيع'], ['schwimmen', 'يسبح'], ['fahren', 'يقود'], ['kochen', 'يطبخ'],
  ['sprechen', 'يتحدث'], ['verstehen', 'يفهم'], ['spielen', 'يلعب'], ['helfen', 'يساعد']
], [
  ['أستطيع السباحة.', 'Ich kann schwimmen.'],
  ['لا أستطيع الطهي.', 'Ich kann nicht kochen.'],
  ['هل تستطيع التحدث بالألمانية؟', 'Kannst du Deutsch sprechen?'],
  ['هل يمكنك مساعدتي؟', 'Kannst du mir helfen?']
], [
  ['Ich ___ schwimmen.', ['kann', 'kannst', 'können'], 'kann', 'مع ich نستخدم kann.'],
  ['Sie ___ Französisch sprechen.', ['kann', 'kannst', 'können'], 'kann', 'مع sie (هي) نستخدم kann.'],
  ['Kannst du...? asks about:', ['القدرة', 'الوقت', 'المكان'], 'القدرة', 'Kannst du…؟ للسؤال عن القدرة.'],
  ['After "können" we use:', ['المصدر', 'المضارع', 'الماضي'], 'المصدر', 'können + مصدر.']
]),

L(33, 'الماضي البسيط: war / waren', [
  ['war', 'كنت'], ['warst', 'كنت'], ['waren', 'كنا / كانوا'], ['gestern', 'أمس'],
  ['letzte Nacht', 'الليلة الماضية'], ['müde', 'متعب'], ['glücklich', 'سعيد'], ['traurig', 'حزين']
], [
  ['كنت في المنزل أمس.', 'Ich war gestern zu Hause.'],
  ['كان الجو بارداً.', 'Es war kalt.'],
  ['كنا في المدرسة.', 'Wir waren in der Schule.'],
  ['كانوا متعبين.', 'Sie waren müde.']
], [
  ['Ich ___ gestern zu Hause.', ['war', 'warst', 'waren'], 'war', 'مع ich نستخدم war.'],
  ['Sie ___ glücklich.', ['waren', 'war', 'warst'], 'waren', 'مع sie (هم) نستخدم waren.'],
  ['Past of "ich bin":', ['ich war', 'ich bin gewesen', 'ich werde sein'], 'ich war', 'الماضي من sein = war.'],
  ['Past of "sie sind":', ['sie waren', 'sie sind gewesen', 'sie werden sein'], 'sie waren', 'الماضي من sein مع sie = waren.']
]),

L(34, 'الماضي البسيط: الأفعال المنتظمة (Perfekt)', [
  ['gespielt', 'لعب'], ['gearbeitet', 'عمل'], ['gelernt', 'درس'], ['besucht', 'زار'],
  ['geschaut', 'شاهد'], ['gesprochen', 'تحدث'], ['gemocht', 'أحب'], ['letzte Woche', 'الأسبوع الماضي']
], [
  ['لعبت كرة القدم أمس.', 'Ich habe gestern Fußball gespielt.'],
  ['زرت جدي الأسبوع الماضي.', 'Ich habe letzte Woche meinen Großvater besucht.'],
  ['درست الإنجليزية أمس.', 'Ich habe gestern Englisch gelernt.'],
  ['شاهدت فيلماً جيداً.', 'Ich habe einen guten Film geschaut.']
], [
  ['Ich ___ gestern Fußball gespielt.', ['habe', 'bin', 'werde'], 'habe', 'Perfekt: haben + Partizip II.'],
  ['Sie ___ gestern ferngesehen.', ['hat', 'hast', 'habe'], 'hat', 'مع sie نستخدم hat.'],
  ['Partizip II of "spielen":', ['gespielt', 'spielte', 'spielen'], 'gespielt', 'Partizip II: ge- + spiel + t.'],
  ['Partizip II of "lernen":', ['gelernt', 'lernte', 'lernen'], 'gelernt', 'Partizip II: gelernt.']
]),

L(35, 'الماضي البسيط: الأفعال الشاذة', [
  ['gegangen', 'ذهب'], ['gekommen', 'جاء'], ['gesehen', 'رأى'], ['gegessen', 'أكل'],
  ['getrunken', 'شرب'], ['genommen', 'أخذ'], ['gemacht', 'فعل'], ['gesagt', 'قال']
], [
  ['ذهبت إلى السوق.', 'Ich bin zum Markt gegangen.'],
  ['أكلت الطعام.', 'Ich habe das Essen gegessen.'],
  ['رأيت صديقي.', 'Ich habe meinen Freund gesehen.'],
  ['شربت الماء.', 'Ich habe Wasser getrunken.']
], [
  ['Ich ___ zum Markt gegangen.', ['bin', 'habe', 'werde'], 'bin', 'Gehen يأخذ sein في Perfekt.'],
  ['Sie ___ einen Film gesehen.', ['hat', 'hast', 'habe'], 'hat', 'مع sie نستخدم hat.'],
  ['Partizip II of "gehen":', ['gegangen', 'ging', 'gehen'], 'gegangen', 'Gehen → gegangen.'],
  ['Partizip II of "essen":', ['gegessen', 'aß', 'essen'], 'gegessen', 'Essen → gegessen.']
]),

L(36, 'المستقبل مع werden', [
  ['werden', 'سوف'], ['morgen', 'غداً'], ['nächste Woche', 'الأسبوع القادم'],
  ['bald', 'قريباً'], ['reisen', 'يسافر'], ['besuchen', 'يزور'],
  ['Zukunft', 'مستقبل'], ['Plan', 'خطة']
], [
  ['سأسافر غداً.', 'Ich werde morgen reisen.'],
  ['هي ستدرس الليلة.', 'Sie wird heute Abend lernen.'],
  ['نحن سنزور جدتي.', 'Wir werden meine Großmutter besuchen.'],
  ['هل ستأتي معنا؟', 'Wirst du mitkommen?']
], [
  ['Ich ___ morgen reisen.', ['werde', 'wirst', 'wird'], 'werde', 'مع ich نستخدم werde.'],
  ['Sie ___ heute Abend lernen.', ['wird', 'werde', 'wirst'], 'wird', 'مع sie (هي) نستخدم wird.'],
  ['"werden + Infinitiv" expresses:', ['خطة مستقبلية', 'حدث ماضٍ', 'عادة'], 'خطة مستقبلية', 'Werden + مصدر للمستقبل.'],
  ['After "werden" we use:', ['المصدر', 'المضارع', 'الماضي'], 'المصدر', 'Werden + مصدر في النهاية.']
]),

L(37, 'There is / There are (es gibt)', [
  ['es gibt', 'يوجد'], ['einige', 'بعض'], ['viel', 'كثير'], ['ein Zimmer', 'غرفة'],
  ['Leute', 'أشخاص'], ['ein Buch', 'كتاب'], ['Kinder', 'أطفال'], ['kein', 'لا يوجد']
], [
  ['هناك كتاب على الطاولة.', 'Es gibt ein Buch auf dem Tisch.'],
  ['هناك أطفال في الحديقة.', 'Es gibt Kinder im Garten.'],
  ['هل هناك مطعم قريب؟', 'Gibt es ein Restaurant in der Nähe?'],
  ['لا يوجد ماء.', 'Es gibt kein Wasser.']
], [
  ['___ ein Buch auf dem Tisch.', ['Es gibt', 'Es ist', 'Es hat'], 'Es gibt', 'Es gibt = يوجد.'],
  ['___ viele Studenten.', ['Es gibt', 'Es ist', 'Es hat'], 'Es gibt', 'Es gibt مع الجمع أيضاً.'],
  ['"es gibt" is used with:', ['المفرد والجمع', 'المفرد فقط', 'الجمع فقط'], 'المفرد والجمع', 'Es gibt مع الاثنين.'],
  ['Negative of "es gibt":', ['es gibt kein', 'es gibt nicht', 'es ist kein'], 'es gibt kein', 'النفي: es gibt kein.']
]),

L(38, 'Have got (haben)', [
  ['haben', 'لدي'], ['ich habe', 'لدي'], ['du hast', 'لديك'], ['er hat', 'لديه'],
  ['wir haben', 'لدينا'], ['sie haben', 'لديهم'], ['Haustier', 'حيوان أليف'], ['Haare', 'شعر']
], [
  ['لدي أخ.', 'Ich habe einen Bruder.'],
  ['لديها قطة.', 'Sie hat eine Katze.'],
  ['لدينا سيارة.', 'Wir haben ein Auto.'],
  ['ليس لدي سيارة.', 'Ich habe kein Auto.']
], [
  ['Ich ___ eine Katze.', ['habe', 'hast', 'hat'], 'habe', 'مع ich نستخدم habe.'],
  ['Sie ___ lange Haare.', ['hat', 'habe', 'hast'], 'hat', 'مع sie (هي) نستخدم hat.'],
  ['"haben" means:', ['لدي', 'أنا', 'ليست'], 'لدي', 'Haben تعني الملكية.'],
  ['Negative of "ich habe":', ['ich habe kein', 'ich habe nicht', 'ich bin kein'], 'ich habe kein', 'النفي: kein قبل الاسم.']
]),

L(39, 'أدوات التعريف ein / eine / der / die / das', [
  ['ein', 'أداة تنكير مذكر/محايد'], ['eine', 'أداة تنكير مؤنث'], ['der', 'أداة تعريف مذكر'],
  ['die', 'أداة تعريف مؤنث'], ['das', 'أداة تعريف محايد'], ['Apfel', 'تفاحة'],
  ['Buch', 'كتاب'], ['Universität', 'جامعة']
], [
  ['أنا طالب.', 'Ich bin ein Student.'],
  ['أريد تفاحة.', 'Ich möchte einen Apfel.'],
  ['القمر مضيء.', 'Der Mond ist hell.'],
  ['الجامعة قريبة.', 'Die Universität ist in der Nähe.']
], [
  ['Ich möchte ___ Apfel.', ['einen', 'ein', 'eine'], 'einen', 'Apfel مذكر في Akkusativ → einen.'],
  ['Sie ist ___ Lehrerin.', ['eine', 'ein', 'einen'], 'eine', 'Lehrerin مؤنثة → eine.'],
  ['"der" is used with:', ['المذكر', 'المؤنث', 'المحايد'], 'المذكر', 'Der للمذكر.'],
  ['"die" is used with:', ['المؤنث', 'المذكر', 'المحايد'], 'المؤنث', 'Die للمؤنث.']
]),

L(40, 'صيغ الجمع', [
  ['Bücher', 'كتب'], ['Kinder', 'أطفال'], ['Frauen', 'نساء'], ['Männer', 'رجال'],
  ['Füße', 'أقدام'], ['Zähne', 'أسنان'], ['Leute', 'أشخاص'], ['Fische', 'أسماك']
], [
  ['الأطفال يقرؤون الكتب في المكتبة.', 'Die Kinder lesen Bücher in der Bibliothek.'],
  ['الأطفال يلعبون.', 'Die Kinder spielen.'],
  ['النساء يعملن.', 'Die Frauen arbeiten.'],
  ['أسنانك نظيفة.', 'Deine Zähne sind sauber.']
], [
  ['Plural of "Kind":', ['Kinder', 'Kinds', 'Kindes'], 'Kinder', 'Kind → Kinder.'],
  ['Plural of "Buch":', ['Bücher', 'Buchs', 'Buches'], 'Bücher', 'Buch → Bücher.'],
  ['Plural of "Frau":', ['Frauen', 'Fraus', 'Fraues'], 'Frauen', 'Frau → Frauen.'],
  ['Plural of "Mann":', ['Männer', 'Manns', 'Mannes'], 'Männer', 'Mann → Männer.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_A1.push(

L(41, 'المعدود وغير المعدود', [
  ['etwas', 'بعض'], ['einige', 'بعض'], ['viel', 'كثير'], ['wenig', 'قليل'],
  ['wie viel', 'كم'], ['genug', 'كفاية'], ['zu viel', 'أكثر من اللازم'], ['ein bisschen', 'قليلاً']
], [
  ['عندي بعض الماء.', 'Ich habe etwas Wasser.'],
  ['ليس لدينا وقت كثير.', 'Wir haben nicht viel Zeit.'],
  ['هناك أموال كثيرة.', 'Es gibt viel Geld.'],
  ['كم عدد الطلاب؟', 'Wie viele Studenten gibt es?']
], [
  ['Ich habe ___ Wasser.', ['etwas', 'viele', 'einige'], 'etwas', 'Etwas مع غير المعدود.'],
  ['___ Zeit haben wir?', ['Wie viel', 'Wie viele', 'Was'], 'Wie viel', 'Wie viel مع غير المعدود.'],
  ['"viel" is used with:', ['غير المعدود', 'المعدود', 'الجمع'], 'غير المعدود', 'Viel مع غير المعدود.'],
  ['"viele" is used with:', ['المعدود', 'غير المعدود', 'المفرد'], 'المعدود', 'Viele مع المعدود.']
]),

L(42, 'ظروف التكرار', [
  ['immer', 'دائماً'], ['oft', 'غالباً'], ['manchmal', 'أحياناً'], ['nie', 'أبداً'],
  ['selten', 'نادراً'], ['jeden Tag', 'كل يوم'], ['einmal', 'مرة'], ['zweimal', 'مرتين']
], [
  ['دائماً أستيقظ مبكراً.', 'Ich wache immer früh auf.'],
  ['أحياناً أذهب إلى السوق.', 'Manchmal gehe ich zum Markt.'],
  ['أذهب مرتين في الأسبوع.', 'Ich gehe zweimal pro Woche.'],
  ['لا أذهب أبداً.', 'Ich gehe nie.']
], [
  ['Ich wache ___ früh auf.', ['immer', 'immer zu', 'immer in'], 'immer', 'Immer ظرف تكرار.'],
  ['Which frequency adverb indicates that an action never happens?', ['أبداً', 'دائماً', 'غالباً'], 'أبداً', 'Nie تعني أبداً.'],
  ['Immer means:', ['دائماً', 'أبداً', 'أحياناً'], 'دائماً', 'Immer تعني دائماً.'],
  ['Position of frequency adverb in main clause:', ['بعد الفعل', 'قبل الفعل', 'آخر الجملة'], 'بعد الفعل', 'يوضع عادةً بعد الفعل المصرّف.']
]),

L(43, 'المقارنة (Comparatives)', [
  ['größer', 'أطول'], ['kleiner', 'أقصر'], ['älter', 'أكبر'], ['jünger', 'أصغر'],
  ['besser', 'أفضل'], ['schlechter', 'أسوأ'], ['als', 'من'], ['mehr', 'أكثر']
], [
  ['أخي أطول مني.', 'Mein Bruder ist größer als ich.'],
  ['القاهرة أكبر من أسوان.', 'Kairo ist größer als Assuan.'],
  ['هذه السيارة أفضل من تلك.', 'Dieses Auto ist besser als das andere.'],
  ['هو أصغر من أخته.', 'Er ist jünger als seine Schwester.']
], [
  ['Sie ist ___ als ich.', ['größer', 'groß', 'am größten'], 'größer', 'المقارنة: -er + als.'],
  ['Das ist ___ als das.', ['besser', 'gut', 'am besten'], 'besser', 'مقارنة gut هي besser.'],
  ['Comparative of "groß":', ['größer', 'groß', 'am größten'], 'größer', 'Groß → größer.'],
  ['Comparative of "teuer":', ['teurer', 'teuer', 'am teuersten'], 'teurer', 'Teuer → teurer.']
]),

L(44, 'التفضيل (Superlatives)', [
  ['der größte', 'الأطول'], ['der beste', 'الأفضل'], ['der schönste', 'الأجمل'],
  ['der älteste', 'الأقدم'], ['der schlechteste', 'الأسوأ'], ['in der Welt', 'في العالم'],
  ['am meisten', 'الأكثر'], ['am wenigsten', 'الأقل']
], [
  ['هو الأطول في الصف.', 'Er ist der Größte in der Klasse.'],
  ['هذه أفضل سيارة.', 'Das ist das beste Auto.'],
  ['إنها أجمل مدينة.', 'Es ist die schönste Stadt.'],
  ['هذا أسوأ فيلم.', 'Das ist der schlechteste Film.']
], [
  ['Sie ist ___ in der Klasse.', ['die Größte', 'größer', 'groß'], 'die Größte', 'التفضيل: die + adj + ste.'],
  ['Superlative of "gut":', ['der beste', 'gut', 'besser'], 'der beste', 'Gut → der beste.'],
  ['Superlative with long adjectives:', ['der/die/das + adj + ste', 'adj + er', 'adj + est'], 'der/die/das + adj + ste', 'التفضيل: der/die/das + adj + ste.'],
  ['Superlative adverb of "gut":', ['am besten', 'der beste', 'besser'], 'am besten', 'Gut → am besten.']
]),

L(45, 'صيغة الأمر (Imperatives)', [
  ['setz dich', 'اجلس'], ['steh auf', 'قف'], ['öffne', 'افتح'], ['schließ', 'أغلق'],
  ['hör zu', 'استمع'], ['halt', 'توقف'], ['schau', 'انظر'], ['bitte', 'من فضلك']
], [
  ['اجلس من فضلك.', 'Setz dich, bitte.'],
  ['افتح الكتاب.', 'Öffne das Buch.'],
  ['لا تتأخر.', 'Komm nicht zu spät.'],
  ['استمع إليّ.', 'Hör mir zu.']
], [
  ['___ die Tür.', ['Öffne', 'Öffnest', 'Öffnen'], 'Öffne', 'الأمر بالفعل المجرد.'],
  ['___ Sie hier nicht!', ['Rauchen', 'Rauchst', 'Rauche'], 'Rauchen', 'مع Sie نستخدم صيغة المصدر.'],
  ['Imperative of "kommen" (informal):', ['Komm', 'Kommt', 'Kommen'], 'Komm', 'Kommen → komm.'],
  ['Imperatives are used for:', ['الأوامر والطلبات', 'الماضي', 'المستقبل'], 'الأوامر والطلبات', 'صيغة الأمر للأوامر.']
]),

L(46, 'ضمائر المفعول (Akkusativ/Dativ)', [
  ['mich', 'إياي'], ['dich', 'إياك'], ['ihn', 'إياه'], ['sie', 'إياها / إياهم'],
  ['uns', 'إيانا'], ['euch', 'إياكم'], ['ihnen', 'لهم'], ['lieben', 'يحب']
], [
  ['أحبك.', 'Ich liebe dich.'],
  ['أعرفه.', 'Ich kenne ihn.'],
  ['شاهدتها.', 'Ich habe sie gesehen.'],
  ['ساعدهم.', 'Hilf ihnen!']
], [
  ['Ich liebe ___ (du).', ['dich', 'du', 'dir'], 'dich', 'ضمير مفعول du = dich.'],
  ['Sie kennt ___ (er).', ['ihn', 'er', 'ihm'], 'ihn', 'ضمير مفعول er = ihn.'],
  ['Akkusativ of "ich":', ['mich', 'mir', 'ich'], 'mich', 'Akkusativ من ich = mich.'],
  ['Akkusativ of "wir":', ['uns', 'wir', 'unser'], 'uns', 'Akkusativ من wir = uns.']
]),

L(47, 'الملكية بـ Genitiv / von', [
  ['von', 'من (ملكية)'], ['Ahmeds', 'خاص بأحمد'], ['Mutters', 'خاص بأمي'], ['Vaters', 'خاص بأبي'],
  ['Haus', 'منزل'], ['Auto', 'سيارة'], ['Buch', 'كتاب'], ['Besitz', 'ملكية']
], [
  ['هذا كتاب أحمد.', 'Das ist Ahmeds Buch.'],
  ['سيارة أمي جديدة.', 'Mutters Auto ist neu.'],
  ['صديق أخي طبيب.', 'Der Freund meines Bruders ist Arzt.'],
  ['بيت سارة كبير.', 'Saras Haus ist groß.']
], [
  ['Das ist ___ Buch.', ['Ahmeds', 'Ahmed', 'Ahmeds Buch'], 'Ahmeds', 'الملكية: اسم + s.'],
  ['___ Auto ist neu.', ['Mutters', 'Mutter', 'Mutter von'], 'Mutters', 'Mutter + s = خاص بأمي.'],
  ['Possession with Genitiv-s:', ['s', 'es', 'is'], 's', 'Genitiv: s بعد الاسم.'],
  ['"Ahmeds Buch" means:', ['كتاب أحمد', 'أحمد وكتاب', 'كتاب وأحمد'], 'كتاب أحمد', 'Genitiv-s تعني كتاب أحمد.']
]),

L(48, 'أشهر السنة والتواريخ', [
  ['Januar', 'يناير'], ['Februar', 'فبراير'], ['März', 'مارس'], ['April', 'أبريل'],
  ['Mai', 'مايو'], ['Juni', 'يونيو'], ['Juli', 'يوليو'], ['Dezember', 'ديسمبر']
], [
  ['عيد ميلادي في مارس.', 'Mein Geburtstag ist im März.'],
  ['الشهر الأول هو يناير.', 'Der erste Monat ist Januar.'],
  ['نذهب في يوليو.', 'Wir fahren im Juli.'],
  ['ما تاريخ اليوم؟', 'Welches Datum ist heute?']
], [
  ['First month of the year:', ['Januar', 'Februar', 'Dezember'], 'Januar', 'Januar هو الشهر الأول.'],
  ['"März" is month number:', ['3', '5', '1'], '3', 'März هو الشهر الثالث.'],
  ['We use ___ with months.', ['im', 'am', 'um'], 'im', 'Im مع الأشهر.'],
  ['Dezember is month number:', ['12', '10', '2'], '12', 'Dezember هو الشهر الثاني عشر.']
]),

L(49, 'الأرقام الترتيبية', [
  ['erste', 'الأول'], ['zweite', 'الثاني'], ['dritte', 'الثالث'], ['vierte', 'الرابع'],
  ['fünfte', 'الخامس'], ['sechste', 'السادس'], ['siebte', 'السابع'], ['zehnte', 'العاشر']
], [
  ['هو الأول في الفصل.', 'Er ist der Erste in der Klasse.'],
  ['اليوم الثالث من الأسبوع.', 'Es ist der dritte Tag der Woche.'],
  ['الشهر الخامس هو مايو.', 'Der fünfte Monat ist Mai.'],
  ['هذا هو العاشر.', 'Das ist der Zehnte.']
], [
  ['Ordinal of "eins":', ['erste', 'einste', 'eine'], 'erste', 'Eins → erste.'],
  ['"3." is:', ['dritte', 'dreite', 'drei'], 'dritte', '3. = dritte.'],
  ['"zweite" means:', ['الثاني', 'الأول', 'الثالث'], 'الثاني', 'Zweite تعني الثاني.'],
  ['Ordinal of "fünf":', ['fünfte', 'fünfste', 'fünf'], 'fünfte', 'Fünf → fünfte.']
]),

L(50, 'الساعة بالتفصيل', [
  ['Uhr', 'تمام الساعة'], ['halb', 'والنصف'], ['Viertel nach', 'والربع'],
  ['Viertel vor', 'إلا ربعاً'], ['morgens', 'صباحاً'], ['abends', 'مساءً'],
  ['Mittag', 'الظهر'], ['Mitternacht', 'منتصف الليل']
], [
  ['الساعة الثالثة تماماً.', 'Es ist genau drei Uhr.'],
  ['الساعة الثالثة والنصف.', 'Es ist halb vier.'],
  ['الساعة الثالثة والربع.', 'Es ist Viertel nach drei.'],
  ['الساعة الرابعة إلا ربعاً.', 'Es ist Viertel vor vier.']
], [
  ['"halb vier" =', ['3:30', '4:30', '3:15'], '3:30', 'Halb vier تعني الثالثة والنصف.'],
  ['"Viertel vor vier" =', ['3:45', '4:15', '4:45'], '3:45', 'Viertel vor vier = الرابعة إلا ربعاً.'],
  ['12:00 PM is:', ['Mittag', 'Mitternacht', 'Morgen'], 'Mittag', '12:00 PM = الظهر.'],
  ['"Viertel nach drei" =', ['3:15', '3:45', '2:45'], '3:15', 'Viertel nach drei = الثالثة والربع.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_A1.push(

L(51, 'الأرقام الكبيرة والكميات', [
  ['hundert', 'مئة'], ['tausend', 'ألف'], ['Million', 'مليون'], ['Milliarde', 'مليار'],
  ['Hälfte', 'نصف'], ['Viertel', 'ربع'], ['Paar', 'زوج'], ['Dutzend', 'دستة']
], [
  ['مئة قلم.', 'Hundert Stifte.'],
  ['ألف شخص.', 'Tausend Menschen.'],
  ['نصف الكعكة.', 'Die Hälfte des Kuchens.'],
  ['اشتريت دستة بيض.', 'Ich habe ein Dutzend Eier gekauft.']
], [
  ['100 =', ['hundert', 'tausend', 'zehn'], 'hundert', '100 = hundert.'],
  ['1,000 =', ['tausend', 'hundert', 'eine Million'], 'tausend', '1,000 = tausend.'],
  ['Half of 10 =', ['5', '2', '20'], '5', 'نصف العشرة خمسة.'],
  ['Ein Dutzend =', ['12', '10', '20'], '12', 'الدستة 12.']
]),

L(52, 'الاتجاهات', [
  ['links', 'يسار'], ['rechts', 'يمين'], ['geradeaus', 'مستقيم'], ['abbiegen', 'ينعطف'],
  ['Ecke', 'زاوية'], ['gegenüber', 'مقابل'], ['nah', 'قريب'], ['weit', 'بعيد']
], [
  ['اذهب إلى اليمين.', 'Geh nach rechts.'],
  ['استمر مستقيماً.', 'Geh geradeaus.'],
  ['المستشفى على اليسار.', 'Das Krankenhaus ist links.'],
  ['البنك مقابل المسجد.', 'Die Bank ist gegenüber der Moschee.']
], [
  ['Biegen Sie ___ an der Ecke ab.', ['links', 'in', 'an'], 'links', 'Links تعني يسار.'],
  ['Gehen Sie ___ geradeaus.', ['geradeaus', 'rechts', 'links'], 'geradeaus', 'Geradeaus تعني مستقيم.'],
  ['"gegenüber" means:', ['مقابل', 'بجانب', 'خلف'], 'مقابل', 'Gegenüber تعني مقابل.'],
  ['"nah" means:', ['قريب', 'بعيد', 'فوق'], 'قريب', 'Nah تعني قريب.']
]),

L(53, 'في الفندق', [
  ['Hotel', 'فندق'], ['Zimmer', 'غرفة'], ['Schlüssel', 'مفتاح'], ['Rezeption', 'استقبال'],
  ['Einzelzimmer', 'غرفة مفردة'], ['Doppelzimmer', 'غرفة مزدوجة'],
  ['Reservierung', 'حجز'], ['Frühstück', 'إفطار']
], [
  ['أريد غرفة مفردة.', 'Ich möchte ein Einzelzimmer.'],
  ['لدي حجز.', 'Ich habe eine Reservierung.'],
  ['المفتاح في الاستقبال.', 'Der Schlüssel ist an der Rezeption.'],
  ['متى الإفطار؟', 'Wann gibt es Frühstück?']
], [
  ['"Ankunft" means:', ['تسجيل الوصول', 'المغادرة', 'الحجز'], 'تسجيل الوصول', 'Ankunft = وصول.'],
  ['"Rezeption" means:', ['استقبال', 'غرفة', 'مفتاح'], 'استقبال', 'Rezeption = استقبال.'],
  ['A room for one person:', ['Einzelzimmer', 'Doppelzimmer', 'großes Zimmer'], 'Einzelzimmer', 'Einzelzimmer = غرفة مفردة.'],
  ['"Reservierung" means:', ['حجز', 'فاتورة', 'مفتاح'], 'حجز', 'Reservierung = حجز.']
]),

L(54, 'عند الطبيب', [
  ['Arzt', 'طبيب'], ['Kopfschmerzen', 'صداع'], ['Fieber', 'حمى'], ['Husten', 'سعال'],
  ['Medizin', 'دواء'], ['Rezept', 'وصفة طبية'], ['krank', 'مريض'], ['gesund', 'صحي']
], [
  ['أشعر بالصداع.', 'Ich habe Kopfschmerzen.'],
  ['لدي حمى.', 'Ich habe Fieber.'],
  ['أحتاج دواء.', 'Ich brauche Medizin.'],
  ['أين يؤلمك؟', 'Wo tut es weh?']
], [
  ['Ich habe ___.', ['Kopfschmerzen', 'Arzt', 'Medizin'], 'Kopfschmerzen', 'Kopfschmerzen = صداع.'],
  ['"Rezept" means:', ['وصفة طبية', 'دواء', 'طبيب'], 'وصفة طبية', 'Rezept = وصفة طبية.'],
  ['Ein ___ untersucht Patienten.', ['Arzt', 'Fahrer', 'Lehrer'], 'Arzt', 'الطبيب يفحص المرضى.'],
  ['"gesund" means:', ['صحي', 'مريض', 'متعب'], 'صحي', 'Gesund = صحي.']
]),

L(55, 'في المطار', [
  ['Flughafen', 'مطار'], ['Pass', 'جواز سفر'], ['Gepäck', 'أمتعة'], ['Bordkarte', 'بطاقة صعود'],
  ['Gate', 'بوابة'], ['Flug', 'رحلة جوية'], ['Verspätung', 'تأخير'], ['Sitz', 'مقعد']
], [
  ['أين بوابة الطيران؟', 'Wo ist das Gate?'],
  ['هذه تذكرتي وجواز سفري.', 'Hier sind mein Ticket und mein Pass.'],
  ['الرحلة متأخرة.', 'Der Flug hat Verspätung.'],
  ['أين حقيبتي؟', 'Wo ist mein Gepäck?']
], [
  ['You need a ___ to travel abroad.', ['Pass', 'Speisekarte', 'Rechnung'], 'Pass', 'جواز السفر للسفر.'],
  ['"Gepäck" means:', ['أمتعة', 'طعام', 'تذكرة'], 'أمتعة', 'Gepäck = أمتعة.'],
  ['"Verspätung" means:', ['تأخير', 'وصول', 'مغادرة'], 'تأخير', 'Verspätung = تأخير.'],
  ['You board a plane at the ___.', ['Gate', 'Küche', 'Garten'], 'Gate', 'البوابة = Gate.']
]),

L(56, 'الإعجاب والتفضيل: mögen / möchten', [
  ['mögen', 'يحب'], ['lieben', 'يعشق'], ['hassen', 'يكره'], ['bevorzugen', 'يفضل'],
  ['interessiert an', 'مهتم بـ'], ['Lieblings-', 'المفضل'], ['Lesen', 'القراءة'], ['Schwimmen', 'السباحة']
], [
  ['أحب القراءة.', 'Ich lese gern.'],
  ['أكره الرياضيات.', 'Ich hasse Mathematik.'],
  ['أفضل الشاي.', 'Ich bevorzuge Tee.'],
  ['ما هو طعامك المفضل؟', 'Was ist dein Lieblingsessen?']
], [
  ['Ich ___ Mathematik.', ['hasse', 'liebe', 'mag'], 'hasse', 'Hassen = يكره.'],
  ['"bevorzugen" means:', ['يفضل', 'يكره', 'يحب'], 'يفضل', 'Bevorzugen = يفضل.'],
  ['"Lieblings-" means:', ['المفضل', 'المكروه', 'الممل'], 'المفضل', 'Lieblings- = المفضل.'],
  ['Ich lese ___.', ['gern', 'gerne nicht', 'mag'], 'gern', 'Gern مع الفعل = أحب أن.']
]),

L(57, 'الهوايات ووقت الفراغ', [
  ['Hobby', 'هواية'], ['Lesen', 'القراءة'], ['Schreiben', 'الكتابة'], ['Zeichnen', 'الرسم'],
  ['Singen', 'الغناء'], ['Tanzen', 'الرقص'], ['Kochen', 'الطبخ'], ['Schwimmen', 'السباحة']
], [
  ['هوايتي القراءة.', 'Mein Hobby ist Lesen.'],
  ['أحب الرسم.', 'Ich male gern.'],
  ['أطبخ في وقتي الحر.', 'Ich koche in meiner Freizeit.'],
  ['ما هوايتك؟', 'Was ist dein Hobby?']
], [
  ['"Hobby" means:', ['هواية', 'عمل', 'طعام'], 'هواية', 'Hobby = هواية.'],
  ['A person who paints is interested in:', ['Malen', 'Kochen', 'Singen'], 'Malen', 'Malen = الرسم.'],
  ['"Tanzen" means:', ['الرقص', 'الغناء', 'السباحة'], 'الرقص', 'Tanzen = الرقص.'],
  ['Free time activity:', ['Hobby', 'Arbeit', 'Schule'], 'Hobby', 'الهواية نشاط وقت الفراغ.']
]),

L(58, 'الرياضة', [
  ['Fußball', 'كرة القدم'], ['Basketball', 'كرة السلة'], ['Tennis', 'التنس'], ['Schwimmen', 'السباحة'],
  ['Team', 'فريق'], ['Spieler', 'لاعب'], ['Spiel', 'مباراة'], ['Trainer', 'مدرب']
], [
  ['أحب كرة القدم.', 'Ich liebe Fußball.'],
  ['هو لاعب ممتاز.', 'Er ist ein ausgezeichneter Spieler.'],
  ['نلعب التنس.', 'Wir spielen Tennis.'],
  ['المباراة اليوم.', 'Das Spiel ist heute.']
], [
  ['A person who plays sport:', ['Spieler', 'Trainer', 'Schiedsrichter'], 'Spieler', 'Spieler = لاعب.'],
  ['A group of players:', ['Team', 'Spiel', 'Ball'], 'Team', 'Team = فريق.'],
  ['"Spiel" means:', ['مباراة', 'مدرب', 'لاعب'], 'مباراة', 'Spiel = مباراة.'],
  ['A person who trains players:', ['Trainer', 'Spieler', 'Fan'], 'Trainer', 'Trainer = مدرب.']
]),

L(59, 'التكنولوجيا والهواتف', [
  ['Telefon', 'هاتف'], ['Computer', 'حاسوب'], ['Internet', 'إنترنت'], ['E-Mail', 'بريد إلكتروني'],
  ['Nachricht', 'رسالة'], ['Anruf', 'مكالمة'], ['Bildschirm', 'شاشة'], ['Batterie', 'بطارية']
], [
  ['هاتفي نفدت بطاريته.', 'Mein Telefon ist leer.'],
  ['أحتاج للاتصال.', 'Ich muss anrufen.'],
  ['الإنترنت بطيء.', 'Das Internet ist langsam.'],
  ['أحتاج لشحن هاتفي.', 'Ich muss mein Telefon laden.']
], [
  ['"Batterie" means:', ['بطارية', 'شاشة', 'كاميرا'], 'بطارية', 'Batterie = بطارية.'],
  ['To give power to a phone:', ['laden', 'anrufen', 'senden'], 'laden', 'Laden = يشحن.'],
  ['"Bildschirm" means:', ['شاشة', 'بطارية', 'رسالة'], 'شاشة', 'Bildschirm = شاشة.'],
  ['A written message sent online:', ['E-Mail', 'Batterie', 'Bildschirm'], 'E-Mail', 'E-Mail = بريد إلكتروني.']
]),

L(60, 'الأفلام والترفيه', [
  ['Film', 'فيلم'], ['Kino', 'سينما'], ['Theater', 'مسرح'], ['Schauspieler', 'ممثل'],
  ['Serie', 'مسلسل'], ['lustig', 'مضحك'], ['langweilig', 'ممل'], ['interessant', 'ممتع']
], [
  ['أحب الأفلام.', 'Ich liebe Filme.'],
  ['الفيلم ممتع.', 'Der Film ist interessant.'],
  ['دعنا نذهب إلى السينما.', 'Gehen wir ins Kino.'],
  ['هذا المسلسل ممل.', 'Diese Serie ist langweilig.']
], [
  ['We watch a movie at the ___.', ['Kino', 'Küche', 'Markt'], 'Kino', 'السينما = Kino.'],
  ['"langweilig" means:', ['ممل', 'ممتع', 'مضحك'], 'ممل', 'Langweilig = ممل.'],
  ['A female actor:', ['Schauspielerin', 'Schauspieler', 'Spielerin'], 'Schauspielerin', 'Schauspielerin = ممثلة.'],
  ['"interessant" means:', ['ممتع', 'ممل', 'غريب'], 'ممتع', 'Interessant = ممتع.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_A1.push(

L(61, 'المشاعر والأحاسيس', [
  ['glücklich', 'سعيد'], ['traurig', 'حزين'], ['wütend', 'غاضب'], ['müde', 'متعب'],
  ['hungrig', 'جائع'], ['aufgeregt', 'متحمس'], ['ängstlich', 'خائف'], ['überrascht', 'متفاجئ']
], [
  ['أنا سعيد.', 'Ich bin glücklich.'],
  ['هي حزينة.', 'Sie ist traurig.'],
  ['هم متعبون.', 'Sie sind müde.'],
  ['لماذا أنت غاضب؟', 'Warum bist du wütend?']
], [
  ['Ich fühle mich ___.', ['traurig', 'Traurigkeit', 'traurigerweise'], 'traurig', 'نستخدم الصفة بعد fühlen.'],
  ['"ängstlich" means:', ['خائف', 'سعيد', 'غاضب'], 'خائف', 'Ängstlich = خائف.'],
  ['"aufgeregt" means:', ['متحمس', 'متعب', 'حزين'], 'متحمس', 'Aufgeregt = متحمس.'],
  ['Opposite of glücklich:', ['traurig', 'froh', 'wütend'], 'traurig', 'Traurig عكس glücklich.']
]),

L(62, 'صفات الشخصية', [
  ['freundlich', 'ودود'], ['nett', 'لطيف'], ['lustig', 'مضحك'], ['schüchtern', 'خجول'],
  ['selbstbewusst', 'واثق'], ['geduldig', 'صبور'], ['großzügig', 'كريم'], ['ehrlich', 'صادق']
], [
  ['صديقي ودود.', 'Mein Freund ist freundlich.'],
  ['هي ذكية.', 'Sie ist intelligent.'],
  ['هو خجول.', 'Er ist schüchtern.'],
  ['أخي كسول.', 'Mein Bruder ist faul.']
], [
  ['A person who tells the truth is ___.', ['ehrlich', 'faul', 'schüchtern'], 'ehrlich', 'Ehrlich = صادق.'],
  ['A person who shares with others is ___.', ['großzügig', 'faul', 'schüchtern'], 'großzügig', 'Großzügig = كريم.'],
  ['"geduldig" means:', ['صبور', 'غاضب', 'ممل'], 'صبور', 'Geduldig = صبور.'],
  ['Opposite of fleißig:', ['faul', 'intelligent', 'nett'], 'faul', 'Faul = كسول.']
]),

L(63, 'وصف المظهر', [
  ['groß', 'طويل'], ['klein', 'قصير'], ['dünn', 'نحيف'], ['dick', 'سمين'],
  ['jung', 'شاب'], ['alt', 'كبير'], ['gutaussehend', 'وسيم'], ['lockige Haare', 'شعر مجعد']
], [
  ['أخي لديه شعر قصير.', 'Mein Bruder hat kurze Haare.'],
  ['صديقتي جميلة.', 'Meine Freundin ist schön.'],
  ['جدي كبير السن.', 'Mein Großvater ist alt.'],
  ['شعري مجعد.', 'Meine Haare sind lockig.']
], [
  ['Meine Haare sind ___.', ['lockig', 'lockige', 'Locke'], 'lockig', 'Lockig = مجعد.'],
  ['A man who looks good is ___.', ['gutaussehend', 'schön', 'hässlich'], 'gutaussehend', 'Gutaussehend = وسيم.'],
  ['Opposite of dünn:', ['dick', 'groß', 'klein'], 'dick', 'Dick = سمين.'],
  ['"klein" means:', ['قصير', 'طويل', 'نحيف'], 'قصير', 'Klein = قصير.']
]),

L(64, 'وصف الأشياء', [
  ['groß', 'كبير'], ['klein', 'صغير'], ['neu', 'جديد'], ['alt', 'قديم'],
  ['schwer', 'ثقيل'], ['leicht', 'خفيف'], ['teuer', 'غالي'], ['billig', 'رخيص']
], [
  ['هذا كتاب جديد.', 'Das ist ein neues Buch.'],
  ['الحقيبة ثقيلة.', 'Die Tasche ist schwer.'],
  ['السيارة غالية.', 'Das Auto ist teuer.'],
  ['الهاتف خفيف.', 'Das Telefon ist leicht.']
], [
  ['Die Tasche ist sehr ___. Ich kann sie nicht tragen.', ['schwer', 'leicht', 'billig'], 'schwer', 'Schwer = ثقيل.'],
  ['Opposite of neu:', ['alt', 'groß', 'klein'], 'alt', 'Alt = قديم.'],
  ['"billig" means:', ['رخيص', 'غالي', 'ثقيل'], 'رخيص', 'Billig = رخيص.'],
  ['Opposite of schön:', ['hässlich', 'nett', 'gut'], 'hässlich', 'Hässlich = قبيح.']
]),

L(65, 'وصف الأماكن', [
  ['belebt', 'مزدحم'], ['ruhig', 'هادئ'], ['laut', 'صاخب'], ['sauber', 'نظيف'],
  ['schmutzig', 'متسخ'], ['modern', 'حديث'], ['schön', 'جميل'], ['alt', 'قديم']
], [
  ['المدينة مزدحمة.', 'Die Stadt ist belebt.'],
  ['الحديقة هادئة.', 'Der Park ist ruhig.'],
  ['الشارع نظيف.', 'Die Straße ist sauber.'],
  ['المنزل حديث.', 'Das Haus ist modern.']
], [
  ['A place with many people:', ['überfüllt', 'ruhig', 'sauber'], 'überfüllt', 'Überfüllt = مزدحم.'],
  ['Opposite of laut:', ['ruhig', 'belebt', 'sauber'], 'ruhig', 'Ruhig = هادئ.'],
  ['"schmutzig" means:', ['متسخ', 'نظيف', 'حديث'], 'متسخ', 'Schmutzig = متسخ.'],
  ['Opposite of modern:', ['alt', 'neu', 'sauber'], 'alt', 'Alt = قديم.']
]),

L(66, 'أدوات الربط', [
  ['und', 'و'], ['aber', 'لكن'], ['oder', 'أو'], ['weil', 'لأن'],
  ['also', 'لذلك'], ['auch', 'أيضاً'], ['obwohl', 'رغم أن'], ['wenn', 'إذا']
], [
  ['أحب الشاي والقهوة.', 'Ich mag Tee und Kaffee.'],
  ['هو ذكي لكنه خجول.', 'Er ist intelligent, aber schüchtern.'],
  ['أنا متعب لأنني عملت.', 'Ich bin müde, weil ich gearbeitet habe.'],
  ['إذا أمطرت، سنبقى.', 'Wenn es regnet, bleiben wir.']
], [
  ['Ich bin müde, ___ ich gearbeitet habe.', ['weil', 'aber', 'oder'], 'weil', 'Weil = لأن.'],
  ['Er ist intelligent, ___ schüchtern.', ['aber', 'und', 'oder'], 'aber', 'Aber = لكن.'],
  ['"also" means:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'Also = لذلك.'],
  ['"obwohl" means:', ['رغم أن', 'بسبب', 'أيضاً'], 'رغم أن', 'Obwohl = رغم أن.']
]),

L(67, 'الطلبات المهذبة', [
  ['Könnten Sie', 'هل يمكنك'], ['Würden Sie', 'هل تود'], ['bitte', 'من فضلك'],
  ['Entschuldigung', 'عذراً'], ['Es tut mir leid', 'آسف'], ['Verzeihung', 'عذراً'],
  ['freundlich', 'بلطف'], ['Danke', 'شكراً']
], [
  ['هل يمكنك مساعدتي؟', 'Könnten Sie mir helfen?'],
  ['من فضلك، أعطني الماء.', 'Bitte geben Sie mir Wasser.'],
  ['هل يمكنني الدخول؟', 'Darf ich hereinkommen?'],
  ['عذراً، أين الحمام؟', 'Entschuldigung, wo ist die Toilette?']
], [
  ['___ ich hereinkommen?', ['Darf', 'Bin', 'Habe'], 'Darf', 'Darf ich…؟ = هل يمكنني.'],
  ['___ Sie mir helfen, bitte?', ['Könnten', 'Sind', 'Haben'], 'Könnten', 'Könnten Sie = طلب مهذب.'],
  ['A polite way to say "I’m sorry":', ['Entschuldigung', 'Hey', 'Nein'], 'Entschuldigung', 'Entschuldigung أسلوب مهذب.'],
  ['"bitte" means:', ['من فضلك', 'شكراً', 'عذراً'], 'من فضلك', 'Bitte = من فضلك.']
]),

L(68, 'الدعوات والعروض', [
  ['Möchtest du', 'هل تود'], ['Lass uns', 'دعنا'], ['Wie wäre es mit', 'ما رأيك في'],
  ['einladen', 'يدعو'], ['Party', 'حفلة'], ['frei', 'متفرغ'], ['mitmachen', 'ينضم'], ['zusammen', 'معاً']
], [
  ['هل تود الحضور؟', 'Möchtest du kommen?'],
  ['دعنا نذهب.', 'Lass uns gehen.'],
  ['انضم إلينا.', 'Mach mit!'],
  ['أنا متفرغ غداً.', 'Ich bin morgen frei.']
], [
  ['___ gehen!', ['Lass uns', 'Lassen', 'Lässt'], 'Lass uns', 'Lass uns = دعنا.'],
  ['Möchtest du ___?', ['kommen', 'kommst', 'kam'], 'kommen', 'Möchtest du + مصدر.'],
  ['"mitmachen" means:', ['ينضم', 'يدعو', 'يقبل'], 'ينضم', 'Mitmachen = ينضم.'],
  ['"frei" means:', ['متفرغ', 'مشغول', 'سعيد'], 'متفرغ', 'Frei = متفرغ.']
]),

L(69, 'الاعتذار', [
  ['Es tut mir leid', 'آسف'], ['sich entschuldigen', 'يعتذر'], ['Verzeih mir', 'سامحني'],
  ['mein Fehler', 'خطئي'], ['kein Problem', 'لا مشكلة'], ['Es ist okay', 'لا بأس'],
  ['Entschuldigung', 'عذراً'], ['zu spät', 'متأخر']
], [
  ['أنا آسف.', 'Es tut mir leid.'],
  ['أعتذر عن التأخير.', 'Ich entschuldige mich für die Verspätung.'],
  ['لا مشكلة.', 'Kein Problem.'],
  ['هذا خطئي.', 'Das ist mein Fehler.']
], [
  ['Ich ___ mich für die Verspätung.', ['entschuldige', 'entschuldigt', 'entschuldigen'], 'entschuldige', 'Sich entschuldigen = يعتذر.'],
  ['"Kein Problem" means:', ['لا مشكلة', 'شكراً', 'آسف'], 'لا مشكلة', 'Kein Problem = لا مشكلة.'],
  ['A response to an apology:', ['Es ist okay', 'Danke', 'Hallo'], 'Es ist okay', 'Es ist okay = لا بأس.'],
  ['"Verzeih mir" means:', ['سامحني', 'شكراً', 'من فضلك'], 'سامحني', 'Verzeih mir = سامحني.']
]),

L(70, 'شراء الملابس', [
  ['Größe', 'مقاس'], ['klein', 'صغير'], ['mittel', 'متوسط'], ['groß', 'كبير'],
  ['anprobieren', 'يقيس'], ['Umkleidekabine', 'غرفة القياس'], ['passen', 'يناسب'], ['Stil', 'نمط']
], [
  ['ما مقاسك؟', 'Welche Größe haben Sie?'],
  ['هل يمكنني تجربته؟', 'Kann ich es anprobieren?'],
  ['هذا كبير جداً.', 'Das ist zu groß.'],
  ['أين غرفة القياس؟', 'Wo ist die Umkleidekabine?']
], [
  ['Kann ich es ___?', ['anprobieren', 'probiere an', 'anprobiert'], 'anprobieren', 'بعد kann نستخدم المصدر.'],
  ['Welche ___ haben Sie?', ['Größe', 'Mode', 'Stil'], 'Größe', 'Größe = مقاس.'],
  ['"Das passt mir" means:', ['يناسبني', 'كبير', 'صغير'], 'يناسبني', 'Passt mir = يناسبني.'],
  ['A room to try clothes:', ['Umkleidekabine', 'Schlafzimmer', 'Küche'], 'Umkleidekabine', 'Umkleidekabine = غرفة القياس.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_A1.push(

L(71, 'المال والدفع', [
  ['zahlen', 'يدفع'], ['Bargeld', 'نقد'], ['Kreditkarte', 'بطاقة ائتمان'], ['Quittung', 'إيصال'],
  ['Preis', 'سعر'], ['Rabatt', 'خصم'], ['kostenlos', 'مجاني'], ['Gesamt', 'الإجمالي']
], [
  ['كم السعر؟', 'Wie viel kostet das?'],
  ['هل يمكنني الدفع بالبطاقة؟', 'Kann ich mit Karte zahlen?'],
  ['أعطني الإيصال.', 'Geben Sie mir die Quittung.'],
  ['هل هناك خصم؟', 'Gibt es einen Rabatt?']
], [
  ['Kann ich mit Karte ___?', ['zahlen', 'zahle', 'gezahlt'], 'zahlen', 'بعد kann نستخدم المصدر.'],
  ['"Quittung" means:', ['إيصال', 'سعر', 'خصم'], 'إيصال', 'Quittung = إيصال.'],
  ['"Rabatt" means:', ['خصم', 'دفع', 'سعر'], 'خصم', 'Rabatt = خصم.'],
  ['"kostenlos" means:', ['مجاني', 'غالي', 'رخيص'], 'مجاني', 'Kostenlos = مجاني.']
]),

L(72, 'الطبخ والطعام', [
  ['kochen', 'يطبخ'], ['braten', 'يقلي'], ['backen', 'يخبز'], ['schneiden', 'يقطع'],
  ['mischen', 'يخلط'], ['hinzufügen', 'يضيف'], ['Rezept', 'وصفة'], ['Zutat', 'مكون']
], [
  ['أطبخ العشاء.', 'Ich koche das Abendessen.'],
  ['أضف الملح.', 'Füge Salz hinzu.'],
  ['اخلط المكونات.', 'Mische die Zutaten.'],
  ['ما هي وصفة الكعكة؟', 'Was ist das Rezept für den Kuchen?']
], [
  ['___ Salz zur Suppe.', ['Füge', 'Schneide', 'Mische'], 'Füge', 'Hinzufügen = يضيف.'],
  ['"braten" means:', ['يقلي', 'يغلي', 'يخبز'], 'يقلي', 'Braten = يقلي.'],
  ['"Zutat" means:', ['مكون', 'وصفة', 'طبق'], 'مكون', 'Zutat = مكون.'],
  ['To cook in an oven:', ['backen', 'kochen', 'braten'], 'backen', 'Backen = يخبز.']
]),

L(73, 'العادات الصحية', [
  ['Sport machen', 'يمارس الرياضة'], ['schlafen', 'ينام'], ['gesund essen', 'يأكل صحياً'],
  ['Wasser trinken', 'يشرب الماء'], ['sich ausruhen', 'يرتاح'], ['rauchen', 'يدخن'],
  ['Gemüse', 'خضروات'], ['Obst', 'فواكه']
], [
  ['أنام ثماني ساعات.', 'Ich schlafe acht Stunden.'],
  ['آكل الفواكه.', 'Ich esse Obst.'],
  ['لا أدخن.', 'Ich rauche nicht.'],
  ['أشرب الماء كثيراً.', 'Ich trinke viel Wasser.']
], [
  ['Ich ___ jeden Tag, um fit zu bleiben.', ['mache Sport', 'rauche', 'schlafe'], 'mache Sport', 'Sport machen = يمارس الرياضة.'],
  ['Rauchen ist schlecht. Also ___ nicht!', ['rauche', 'gehe', 'ruhe dich aus'], 'rauche', 'لا تدخن = rauche nicht.'],
  ['"Gemüse" means:', ['خضروات', 'فواكه', 'لحوم'], 'خضروات', 'Gemüse = خضروات.'],
  ['To stay healthy you should:', ['gut schlafen', 'rauchen', 'Zucker essen'], 'gut schlafen', 'النوم الجيد صحي.']
]),

L(74, 'المواد الدراسية', [
  ['Mathematik', 'الرياضيات'], ['Englisch', 'الإنجليزية'], ['Geschichte', 'التاريخ'],
  ['Geografie', 'الجغرافيا'], ['Kunst', 'الفن'], ['Musik', 'الموسيقى'],
  ['Sport', 'التربية البدنية'], ['Informatik', 'الحاسوب']
], [
  ['أحب الرياضيات.', 'Ich mag Mathematik.'],
  ['الإنجليزية مفيدة.', 'Englisch ist nützlich.'],
  ['التاريخ ممتع.', 'Geschichte ist interessant.'],
  ['ما هي مادتك المفضلة؟', 'Was ist dein Lieblingsfach?']
], [
  ['We study numbers in ___.', ['Mathematik', 'Kunst', 'Musik'], 'Mathematik', 'Mathematik = الرياضيات.'],
  ['"Geschichte" means:', ['التاريخ', 'الجغرافيا', 'الفن'], 'التاريخ', 'Geschichte = التاريخ.'],
  ['We sing in ___ class.', ['Musik', 'Mathematik', 'Naturwissenschaften'], 'Musik', 'Musik = الموسيقى.'],
  ['"Fach" means:', ['مادة دراسية', 'مدرسة', 'كتاب'], 'مادة دراسية', 'Fach = مادة دراسية.']
]),

L(75, 'العمل وجدول اليوم', [
  ['Besprechung', 'اجتماع'], ['Chef', 'مدير'], ['Kollege', 'زميل'], ['Büro', 'مكتب'],
  ['Frist', 'موعد نهائي'], ['Projekt', 'مشروع'], ['Zeitplan', 'جدول'], ['Bericht', 'تقرير']
], [
  ['لدي اجتماع.', 'Ich habe eine Besprechung.'],
  ['المدير في المكتب.', 'Der Chef ist im Büro.'],
  ['استراحة الغداء الساعة الواحدة.', 'Die Mittagspause ist um ein Uhr.'],
  ['أحتاج لكتابة تقرير.', 'Ich muss einen Bericht schreiben.']
], [
  ['Meine ___ ist um 10 Uhr.', ['Besprechung', 'Pause', 'Aufgabe'], 'Besprechung', 'Besprechung = اجتماع.'],
  ['A person you work with:', ['Kollege', 'Chef', 'Lehrer'], 'Kollege', 'Kollege = زميل.'],
  ['"Frist" means:', ['موعد نهائي', 'استراحة', 'مهمة'], 'موعد نهائي', 'Frist = موعد نهائي.'],
  ['"Zeitplan" means:', ['جدول', 'مكتب', 'تقرير'], 'جدول', 'Zeitplan = جدول.']
]),

L(76, 'السفر والعطلات', [
  ['Urlaub', 'عطلة'], ['Reise', 'رحلة'], ['Führer', 'مرشد'], ['Strand', 'شاطئ'],
  ['Berge', 'جبال'], ['Souvenir', 'تذكار'], ['Kamera', 'كاميرا'], ['Fahrkarte', 'تذكرة']
], [
  ['أنا في عطلة.', 'Ich bin im Urlaub.'],
  ['نذهب إلى الشاطئ.', 'Wir gehen an den Strand.'],
  ['هذه صورة تذكارية.', 'Das ist ein Souvenirfoto.'],
  ['أين المرشد السياحي؟', 'Wo ist der Reiseführer?']
], [
  ['We swim at the ___.', ['Strand', 'Bergen', 'Büro'], 'Strand', 'Strand = شاطئ.'],
  ['"Souvenir" means:', ['تذكار', 'شاطئ', 'رحلة'], 'تذكار', 'Souvenir = تذكار.'],
  ['A person who shows tourists around:', ['Führer', 'Chef', 'Spieler'], 'Führer', 'Führer = مرشد.'],
  ['"Sightseeing" means:', ['مشاهدة المعالم', 'النوم', 'الطبخ'], 'مشاهدة المعالم', 'Sightseeing = مشاهدة المعالم.']
]),

L(77, 'الطقس والنشرة الجوية', [
  ['Vorhersage', 'توقعات الجو'], ['Grad', 'درجة'], ['Temperatur', 'درجة الحرارة'],
  ['Regen', 'مطر'], ['Schnee', 'ثلج'], ['Wind', 'رياح'], ['Sturm', 'عاصفة'], ['wolkig', 'غائم']
], [
  ['الجو حار اليوم.', 'Es ist heute heiß.'],
  ['ستمطر غداً.', 'Es wird morgen regnen.'],
  ['درجة الحرارة ثلاثون.', 'Die Temperatur ist dreißig Grad.'],
  ['هناك عاصفة قادمة.', 'Ein Sturm kommt.']
], [
  ['Die ___ sagt Regen voraus.', ['Vorhersage', 'Grad', 'Sonne'], 'Vorhersage', 'Vorhersage = توقعات.'],
  ['"Temperatur" means:', ['درجة الحرارة', 'مطر', 'رياح'], 'درجة الحرارة', 'Temperatur = درجة الحرارة.'],
  ['Water falls from the sky as ___.', ['Regen', 'Wind', 'Sonne'], 'Regen', 'Regen = مطر.'],
  ['"Sturm" means:', ['عاصفة', 'شمس', 'ثلج'], 'عاصفة', 'Sturm = عاصفة.']
]),

L(78, 'الاحتفالات والأعياد', [
  ['Geburtstag', 'عيد ميلاد'], ['Hochzeit', 'زفاف'], ['Party', 'حفلة'], ['Kuchen', 'كعكة'],
  ['Geschenk', 'هدية'], ['feiern', 'يحتفل'], ['Gäste', 'ضيوف'], ['Einladung', 'دعوة']
], [
  ['عيد ميلادي اليوم.', 'Mein Geburtstag ist heute.'],
  ['حفلة رائعة.', 'Es ist eine tolle Party.'],
  ['هذه هدية.', 'Das ist ein Geschenk.'],
  ['نحتفل معاً.', 'Wir feiern zusammen.']
], [
  ['We celebrate a birthday with a ___.', ['Kuchen', 'Buch', 'Auto'], 'Kuchen', 'Kuchen = كعكة.'],
  ['"Geschenk" means:', ['هدية', 'دعوة', 'كعكة'], 'هدية', 'Geschenk = هدية.'],
  ['"Hochzeit" means:', ['زفاف', 'عيد ميلاد', 'حفلة'], 'زفاف', 'Hochzeit = زفاف.'],
  ['People who come to a party:', ['Gäste', 'Chefs', 'Spieler'], 'Gäste', 'Gäste = ضيوف.']
]),

L(79, 'العائلة الممتدة والعلاقات', [
  ['Großvater', 'جد'], ['Großmutter', 'جدة'], ['Onkel', 'عم / خال'], ['Tante', 'عمة / خالة'],
  ['Cousin', 'ابن عم'], ['Neffe', 'ابن أخ'], ['Ehemann', 'زوج'], ['verheiratet', 'متزوج']
], [
  ['جدي يحب أن يروي القصص.', 'Mein Großvater erzählt gern Geschichten.'],
  ['عمي في السوق.', 'Mein Onkel ist auf dem Markt.'],
  ['ابن عمي طالب.', 'Mein Cousin ist Student.'],
  ['هي متزوجة.', 'Sie ist verheiratet.']
], [
  ['My father’s brother is my ___.', ['Onkel', 'Cousin', 'Neffe'], 'Onkel', 'Onkel = عم.'],
  ['My mother’s sister is my ___.', ['Tante', 'Onkel', 'Nichte'], 'Tante', 'Tante = خالة.'],
  ['A man who is married is an ___.', ['Ehemann', 'Ehefrau', 'Cousin'], 'Ehemann', 'Ehemann = زوج.'],
  ['"Cousin" means:', ['ابن عم/خال', 'جد', 'زوج'], 'ابن عم/خال', 'Cousin = ابن عم.']
]),

L(80, 'المعلومات الشخصية', [
  ['Name', 'اسم'], ['Alter', 'عمر'], ['Adresse', 'عنوان'], ['Telefonnummer', 'رقم الهاتف'],
  ['Staatsangehörigkeit', 'جنسية'], ['verheiratet', 'متزوج'], ['ledig', 'أعزب'], ['Beruf', 'مهنة']
], [
  ['ما رقم هاتفك؟', 'Wie ist deine Telefonnummer?'],
  ['عمري 25 سنة.', 'Ich bin 25 Jahre alt.'],
  ['أعمل في شركة دولية.', 'Ich arbeite in einem internationalen Unternehmen.'],
  ['رقم هاتفي هو 123456.', 'Meine Telefonnummer ist 123456.']
], [
  ['Wie ist dein ___?', ['Name', 'Adresse', 'Alter'], 'Name', 'Name = اسم.'],
  ['Ich bin ___ alt.', ['25 Jahre', '25', '25 Jahr'], '25 Jahre', 'العمر: Jahre alt.'],
  ['"Beruf" means:', ['مهنة', 'عمر', 'مدينة'], 'مهنة', 'Beruf = مهنة.'],
  ['A person who is not married is ___.', ['ledig', 'verheiratet', 'alt'], 'ledig', 'Ledig = أعزب.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_A1.push(

L(81, 'الإجابات القصيرة', [
  ['ja', 'نعم'], ['nein', 'لا'], ['ich', 'أنا'], ['du', 'أنت'],
  ['wir', 'نحن'], ['auch', 'أيضاً'], ['nicht', 'ليس'], ['doch', 'بلى']
], [
  ['هل تحب القهوة؟ نعم.', 'Magst du Kaffee? Ja.'],
  ['هل هي معلمة؟ لا.', 'Ist sie Lehrerin? Nein.'],
  ['هل تستطيع السباحة؟ نعم.', 'Kannst du schwimmen? Ja.'],
  ['هل لديك سيارة؟ لا.', 'Hast du ein Auto? Nein.']
], [
  ['Magst du Tee? ___, ich mag Tee.', ['Ja', 'Nein', 'Nicht'], 'Ja', 'إجابة إيجابية.'],
  ['Ist er Arzt? Nein, er ___ kein Arzt.', ['ist', 'hat', 'macht'], 'ist', 'النفي: er ist kein Arzt.'],
  ['Kannst du schwimmen? Ja, ich ___.', ['kann', 'mache', 'bin'], 'kann', 'Ja, ich kann.'],
  ['Short answers start with:', ['Ja / Nein', 'Wer / Was', 'Wo / Wann'], 'Ja / Nein', 'تبدأ بـ Ja/Nein.']
]),

L(82, 'مراجعة أدوات الاستفهام', [
  ['was', 'ماذا'], ['wo', 'أين'], ['wer', 'من'], ['wann', 'متى'],
  ['warum', 'لماذا'], ['wie', 'كيف'], ['welche', 'أي'], ['wie viel', 'كم (سعر)']
], [
  ['ما هذا؟', 'Was ist das?'],
  ['أين تقع المكتبة؟', 'Wo befindet sich die Bibliothek?'],
  ['من هو؟', 'Wer ist er?'],
  ['كم عمرك؟', 'Wie alt bist du?']
], [
  ['___ ist das? Das ist ein Buch.', ['Was', 'Wo', 'Wer'], 'Was', 'Was = ماذا.'],
  ['___ wohnst du? In Kairo.', ['Wo', 'Wann', 'Warum'], 'Wo', 'Wo = أين.'],
  ['___ weinst du? Weil ich traurig bin.', ['Warum', 'Wo', 'Wie'], 'Warum', 'Warum = لماذا.'],
  ['___ kostet diese Tasche?', ['Wie viel', 'Welche', 'Wo'], 'Wie viel', 'Wie viel للسعر.']
]),

L(83, 'أسئلة نعم/لا', [
  ['bist du', 'هل أنت'], ['ist er', 'هل هو'], ['ist sie', 'هل هي'],
  ['sind Sie', 'هل حضرتك'], ['hast du', 'هل لديك'], ['hat er', 'هل لديه'],
  ['kannst du', 'هل تستطيع'], ['wirst du', 'هل سوف']
], [
  ['هل تعرف أحمد؟', 'Kennst du Ahmed?'],
  ['هل هي هنا؟', 'Ist sie hier?'],
  ['هل تستطيع الطهي؟', 'Kannst du kochen?'],
  ['هل لديك وقت؟', 'Hast du Zeit?']
], [
  ['___ du Tee?', ['Magst', 'Mag', 'Mögen'], 'Magst', 'مع du نستخدم Magst.'],
  ['___ sie Kaffee?', ['Mag', 'Magst', 'Mögen'], 'Mag', 'مع sie نستخدم Mag.'],
  ['Yes/No questions begin with:', ['فعل', 'اسم', 'ظرف'], 'فعل', 'تبدأ بالفعل.'],
  ['___ du schwimmen?', ['Kannst', 'Kann', 'Können'], 'Kannst', 'مع du نستخدم Kannst.']
]),

L(84, 'حروف جر الزمن', [
  ['in', 'في (شهر/فصل)'], ['am', 'في (يوم)'], ['um', 'في (ساعة)'],
  ['vor', 'قبل'], ['nach', 'بعد'], ['während', 'خلال'], ['bis', 'حتى'], ['seit', 'منذ']
], [
  ['في الصباح.', 'Am Morgen.'],
  ['يوم الجمعة.', 'Am Freitag.'],
  ['الساعة الثالثة.', 'Um drei Uhr.'],
  ['قبل الغداء.', 'Vor dem Mittagessen.']
], [
  ['Ich sehe dich ___ Freitag.', ['am', 'im', 'um'], 'am', 'Am مع أيام الأسبوع.'],
  ['Wir treffen uns ___ 5 Uhr.', ['um', 'am', 'im'], 'um', 'Um مع الساعة.'],
  ['Es ist heiß ___ Sommer.', ['im', 'am', 'um'], 'im', 'Im مع الفصول.'],
  ['___ der Besprechung haben wir gegessen.', ['Nach', 'Um', 'Am'], 'Nach', 'Nach = بعد.']
]),

L(85, 'مراجعة حروف جر المكان', [
  ['in', 'في'], ['auf', 'على'], ['unter', 'تحت'], ['über', 'فوق'],
  ['hinter', 'خلف'], ['vor', 'أمام'], ['zwischen', 'بين'], ['neben', 'بجانب']
], [
  ['المصباح موضوع على الرف.', 'Die Lampe steht auf dem Regal.'],
  ['الكرة تحت الأريكة.', 'Der Ball liegt unter dem Sofa.'],
  ['أنا في المنزل.', 'Ich bin zu Hause.'],
  ['البنك بين المدرسة والمستشفى.', 'Die Bank ist zwischen der Schule und dem Krankenhaus.']
], [
  ['Der Stift ist ___ dem Tisch.', ['auf', 'in', 'unter'], 'auf', 'Auf = على.'],
  ['Ich bin ___ Hause.', ['zu', 'in', 'auf'], 'zu', 'Zu Hause تعبير ثابت.'],
  ['Sie steht ___ der Tür.', ['hinter', 'in', 'an'], 'hinter', 'Hinter = خلف.'],
  ['Zwischen is used with:', ['شيئين', 'ثلاثة', 'واحد'], 'شيئين', 'Zwischen بين شيئين.']
]),

L(86, 'ظروف الكيفية', [
  ['schnell', 'بسرعة'], ['langsam', 'ببطء'], ['vorsichtig', 'بحذر'], ['laut', 'بصوت عالٍ'],
  ['leise', 'بهدوء'], ['gut', 'بشكل جيد'], ['schlecht', 'بشكل سيئ'], ['leicht', 'بسهولة']
], [
  ['هو يعمل بسرعة.', 'Er arbeitet schnell.'],
  ['هي تدرس بجد.', 'Sie lernt hart.'],
  ['اقرأ ببطء.', 'Lies langsam.'],
  ['هو يتحدث الألمانية بشكل جيد.', 'Er spricht gut Deutsch.']
], [
  ['Er läuft ___.', ['schnell', 'schnelle', 'Schnelligkeit'], 'schnell', 'Schnell = بسرعة.'],
  ['Sie singt ___.', ['gut', 'gute', 'besser'], 'gut', 'Gut = بشكل جيد.'],
  ['"langsam" means:', ['ببطء', 'بسرعة', 'بهدوء'], 'ببطء', 'Langsam = ببطء.'],
  ['"leise" means:', ['بهدوء', 'بصوت عالٍ', 'بسرعة'], 'بهدوء', 'Leise = بهدوء.']
]),

L(87, 'الفرق بين mögen و möchten', [
  ['mögen', 'يحب (عام)'], ['möchten', 'يود (محدد)'], ['lieben', 'يعشق'], ['bevorzugen', 'يفضل'],
  ['hassen', 'يكره'], ['wollen', 'يريد'], ['Tee', 'شاي'], ['Wasser', 'ماء']
], [
  ['أحب القهوة.', 'Ich mag Kaffee.'],
  ['أود قهوة.', 'Ich möchte einen Kaffee.'],
  ['هل تود الجلوس؟', 'Möchten Sie sich setzen?'],
  ['في المقهى أطلب الشاي غالباً.', 'Im Café bestelle ich meistens Tee.']
], [
  ['Ich ___ jetzt Wasser.', ['möchte', 'mag', 'liebe'], 'möchte', 'Möchte = أود (محدد).'],
  ['Ich ___ Tee sehr.', ['mag', 'möchte', 'will'], 'mag', 'Mag = يحب عام.'],
  ['"möchte" is more:', ['مهذب', 'وقح', 'غاضب'], 'مهذب', 'Möchte أكثر تهذيباً.'],
  ['After "möchten" we use:', ['اسم أو مصدر', 'مضارع', 'ماضٍ'], 'اسم أو مصدر', 'möchten + اسم/مصدر.']
]),

L(88, 'too / very / really', [
  ['zu', 'أكثر من اللازم'], ['sehr', 'جداً'], ['wirklich', 'حقاً'], ['so', 'جداً'],
  ['ziemlich', 'إلى حد ما'], ['genug', 'كفاية'], ['viel', 'كثير'], ['ein bisschen', 'قليلاً']
], [
  ['هذه السترة أكبر من مقاسي.', 'Die Jacke ist mir zu groß.'],
  ['أنا متعب جداً.', 'Ich bin sehr müde.'],
  ['الفيلم ممتع حقاً.', 'Der Film ist wirklich interessant.'],
  ['هذا جيد بما يكفي.', 'Das ist gut genug.']
], [
  ['Der Kaffee ist ___ heiß zum Trinken.', ['zu', 'sehr', 'wirklich'], 'zu', 'Zu + صفة = أكثر من اللازم.'],
  ['Ich bin ___ glücklich heute.', ['sehr', 'zu', 'genug'], 'sehr', 'Sehr = جداً (إيجابي).'],
  ['"wirklich" means:', ['حقاً', 'أيضاً', 'فقط'], 'حقاً', 'Wirklich = حقاً.'],
  ['Opposite of "zu":', ['genug', 'sehr', 'viel'], 'genug', 'Genug = كفاية.']
]),

L(89, 'مراجعة some / any / much / many', [
  ['etwas', 'بعض'], ['einige', 'بعض'], ['viel', 'كثير'], ['viele', 'كثير (جمع)'],
  ['wenig', 'قليل'], ['wenige', 'قليل (جمع)'], ['alles', 'كل'], ['genug', 'كفاية']
], [
  ['نحتاج إلى بعض الماء لتحضير الشاي.', 'Wir brauchen etwas Wasser für den Tee.'],
  ['ليس لدي أطفال.', 'Ich habe keine Kinder.'],
  ['كم من الوقت؟', 'Wie viel Zeit?'],
  ['قليل من المال.', 'Wenig Geld.']
], [
  ['Ich habe ___ Geld.', ['etwas', 'viele', 'einige'], 'etwas', 'Etwas مع غير المعدود.'],
  ['Hast du ___ Brüder?', ['einige', 'viel', 'etwas'], 'einige', 'Einige في السؤال.'],
  ['"wenig" is used with:', ['غير المعدود', 'المعدود', 'كلاهما'], 'غير المعدود', 'Wenig مع غير المعدود.'],
  ['"viele" is used with:', ['المعدود', 'غير المعدود', 'المفرد'], 'المعدود', 'Viele مع المعدود.']
]),

L(90, 'الأفعال الناقصة: müssen / sollen / dürfen', [
  ['müssen', 'يجب'], ['sollen', 'ينبغي'], ['dürfen', 'مسموح'], ['verboten', 'ممنوع'],
  ['erlaubt', 'مسموح'], ['Pflicht', 'إلزامي'], ['obligatorisch', 'إلزامي'], ['optional', 'اختياري']
], [
  ['يجب أن أذهب.', 'Ich muss gehen.'],
  ['ممنوع التدخين هنا.', 'Rauchen ist hier verboten.'],
  ['عليّ العمل اليوم.', 'Ich muss heute arbeiten.'],
  ['يجب أن ترتاح.', 'Du solltest dich ausruhen.']
], [
  ['Hier ist Rauchen ___.', ['verboten', 'erlaubt', 'obligatorisch'], 'verboten', 'Verboten = ممنوع.'],
  ['Ich ___ gehen.', ['muss', 'musst', 'müssen'], 'muss', 'مع ich نستخدم muss.'],
  ['"sollen" is used for:', ['النصيحة', 'الأمر القوي', 'الطلب'], 'النصيحة', 'Sollen = ينصح.'],
  ['"dürfen" means:', ['مسموح', 'ممنوع', 'يجب'], 'مسموح', 'Dürfen = مسموح.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_A1.push(

L(91, 'مراجعة: الأزمنة الحاضرة', [
  ['Präsens', 'المضارع البسيط'], ['immer', 'دائماً'], ['jetzt', 'الآن'], ['jeden Tag', 'كل يوم'],
  ['gerade', 'جارٍ'], ['oft', 'غالباً'], ['heute', 'اليوم'], ['aktuell', 'حالياً']
], [
  ['أعمل كل يوم.', 'Ich arbeite jeden Tag.'],
  ['أنا أعمل الآن.', 'Ich arbeite gerade.'],
  ['دائماً أشرب القهوة.', 'Ich trinke immer Kaffee.'],
  ['أدرس الألمانية حالياً.', 'Ich lerne aktuell Deutsch.']
], [
  ['Ich ___ Deutsch jeden Tag.', ['lerne', 'lernte', 'lernen werde'], 'lerne', 'عادة يومية = Präsens.'],
  ['Sie ___ gerade fern.', ['schaut', 'schaute', 'schauen wird'], 'schaut', 'الآن = gerade + Präsens.'],
  ['Präsens is used for:', ['العادات والحاضر', 'الماضي فقط', 'المستقبل فقط'], 'العادات والحاضر', 'المضارع للعادات والحاضر.'],
  ['"gerade" is used for:', ['الآن', 'كل يوم', 'أمس'], 'الآن', 'Gerade = الآن.']
]),

L(92, 'مراجعة: الماضي والمستقبل', [
  ['Perfekt', 'الماضي المركب'], ['Präteritum', 'الماضي البسيط'], ['war', 'كنت'],
  ['gegangen', 'ذهب'], ['werde', 'سوف'], ['morgen', 'غداً'], ['gestern', 'أمس'], ['letzte Woche', 'الأسبوع الماضي']
], [
  ['ذهبت أمس.', 'Ich bin gestern gegangen.'],
  ['سأذهب غداً.', 'Ich werde morgen gehen.'],
  ['كنت طالباً.', 'Ich war Student.'],
  ['الأسبوع الماضي زرت جدي.', 'Letzte Woche habe ich meinen Großvater besucht.']
], [
  ['Ich ___ zum Markt gestern.', ['bin gegangen', 'gehe', 'werde gehen'], 'bin gegangen', 'Gestern = Perfekt.'],
  ['Ich ___ morgen reisen.', ['werde', 'bin', 'habe'], 'werde', 'Morgen = werden + مصدر.'],
  ['Past of "ich bin":', ['ich war', 'ich bin gewesen', 'ich werde sein'], 'ich war', 'الماضي من sein = war.'],
  ['Future of "ich spiele":', ['ich werde spielen', 'ich habe gespielt', 'ich spielte'], 'ich werde spielen', 'المستقبل: werden + مصدر.']
]),

L(93, 'مراجعة: تكوين الأسئلة', [
  ['W-Frage', 'سؤال بأداة استفهام'], ['Ja/Nein-Frage', 'سؤال نعم/لا'], ['Verb', 'فعل'],
  ['Fragewort', 'أداة استفهام'], ['Inversion', 'قلب الفعل'], ['Hilfsverb', 'فعل مساعد'],
  ['Was', 'ماذا'], ['Wo', 'أين']
], [
  ['هل تعرف الجار الجديد؟', 'Kennst du den neuen Nachbarn?'],
  ['أين ذهبت؟', 'Wo bist du hingegangen?'],
  ['متى ستأتي؟', 'Wann wirst du kommen?'],
  ['لماذا تأخرت؟', 'Warum bist du zu spät gekommen?']
], [
  ['___ du Tee?', ['Magst', 'Mögen', 'Mag'], 'Magst', 'سؤال نعم/لا يبدأ بالفعل.'],
  ['___ bist du gestern gegangen?', ['Wohin', 'Wann', 'Wer'], 'Wohin', 'Wohin = إلى أين.'],
  ['W-questions start with:', ['أداة استفهام', 'فعل', 'اسم'], 'أداة استفهام', 'تبدأ بأداة استفهام.'],
  ['Yes/No questions start with:', ['فعل', 'اسم', 'ظرف'], 'فعل', 'تبدأ بالفعل.']
]),

L(94, 'الأرقام والكميات', [
  ['eins', 'واحد'], ['zehn', 'عشرة'], ['hundert', 'مئة'], ['tausend', 'ألف'],
  ['Hälfte', 'نصف'], ['Viertel', 'ربع'], ['Paar', 'زوج'], ['Dutzend', 'دستة']
], [
  ['مئة ضيف يحتفلون اليوم.', 'Hundert Gäste feiern heute.'],
  ['ألف مشجع يزورون الملعب.', 'Tausend Zuschauer besuchen das Stadion.'],
  ['نصف المشاركين سيصلون بالحافلة.', 'Die Hälfte der Teilnehmer kommt mit dem Bus.'],
  ['المتجر يبيع دستة بيض في كل عبوة.', 'Der Laden verkauft ein Dutzend Eier pro Packung.']
], [
  ['Which German number word represents one hundred?', ['hundert', 'tausend', 'zehn'], 'hundert', '100 = hundert.'],
  ['Which German number word represents one thousand?', ['tausend', 'hundert', 'eine Million'], 'tausend', '1,000 = tausend.'],
  ['What is half of ten?', ['5', '2', '20'], '5', 'نصف العشرة خمسة.'],
  ['How many units does «ein Dutzend» represent?', ['12', '10', '20'], '12', 'الدستة 12.']
]),

L(95, 'ظروف الزمن والتعبيرات الزمنية', [
  ['heute', 'اليوم'], ['gestern', 'أمس'], ['morgen', 'غداً'], ['jetzt', 'الآن'],
  ['dann', 'ثم'], ['bald', 'قريباً'], ['schon', 'بالفعل'], ['noch', 'لا يزال']
], [
  ['اليوم المتحف مفتوح.', 'Heute ist das Museum geöffnet.'],
  ['أمس ذهبت إلى السوق.', 'Gestern bin ich zum Markt gegangen.'],
  ['غداً سأدرس.', 'Morgen werde ich lernen.'],
  ['أنا مشغول الآن.', 'Ich bin jetzt beschäftigt.']
], [
  ['Ich habe ihn ___ gesehen.', ['gestern', 'morgen', 'jetzt'], 'gestern', 'Gestern = أمس.'],
  ['Ich werde ___ gehen.', ['morgen', 'gestern', 'letzte Woche'], 'morgen', 'Morgen = غداً.'],
  ['"bald" means:', ['قريباً', 'أمس', 'الآن'], 'قريباً', 'Bald = قريباً.'],
  ['"schon" means:', ['بالفعل', 'بعد', 'أبداً'], 'بالفعل', 'Schon = بالفعل.']
]),

L(96, 'الروتين اليومي الموسع', [
  ['aufwachen', 'يستيقظ'], ['Zähne putzen', 'يفرش أسنانه'], ['duschen', 'يستحم'],
  ['anziehen', 'يرتدي'], ['Frühstück', 'إفطار'], ['Mittagessen', 'غداء'],
  ['sich entspannen', 'يسترخي'], ['schlafen', 'ينام']
], [
  ['أستيقظ في السابعة.', 'Ich wache um sieben Uhr auf.'],
  ['أستحم.', 'Ich dusche.'],
  ['أرتدي ملابسي.', 'Ich ziehe mich an.'],
  ['أتناول الإفطار.', 'Ich frühstücke.']
], [
  ['First, I ___ up at 7.', ['wache ... auf', 'dusche', 'ziehe ... an'], 'wache ... auf', 'Aufwachen = يستيقظ.'],
  ['Then I eat ___.', ['Frühstück', 'Abendessen', 'Mittagessen'], 'Frühstück', 'Frühstück = إفطار.'],
  ['"sich entspannen" means:', ['يسترخي', 'يعمل', 'ينام'], 'يسترخي', 'Sich entspannen = يسترخي.'],
  ['At night I ___.', ['schlafe', 'wache auf', 'dusche'], 'schlafe', 'Schlafen = ينام.']
]),

L(97, 'أنشطة نهاية الأسبوع', [
  ['sich entspannen', 'يسترخي'], ['besuchen', 'يزور'], ['einladen', 'يدعو'], ['ausgehen', 'يخرج'],
  ['kochen', 'يطبخ'], ['schauen', 'يشاهد'], ['sich ausruhen', 'يرتاح'], ['genießen', 'يستمتع']
], [
  ['في عطلة نهاية الأسبوع أرتاح.', 'Am Wochenende entspanne ich mich.'],
  ['أزور عائلتي.', 'Ich besuche meine Familie.'],
  ['نشاهد فيلماً.', 'Wir schauen einen Film.'],
  ['أستمتع بالوقت مع أصدقائي.', 'Ich genieße die Zeit mit meinen Freunden.']
], [
  ['Ich ___ meine Familie am Wochenende.', ['besuche', 'besuchst', 'besuchen'], 'besuche', 'مع ich نستخدم besuche.'],
  ['Wir ___ einen Film zusammen.', ['schauen', 'schaust', 'schaut'], 'schauen', 'مع wir نستخدم schauen.'],
  ['Which German reflexive expression describes relaxing during free time?', ['يسترخي', 'يعمل', 'يذهب'], 'يسترخي', 'Sich entspannen = يسترخي.'],
  ['"ausgehen" means:', ['يخرج', 'يدخل', 'ينام'], 'يخرج', 'Ausgehen = يخرج.']
]),

L(98, 'عمل الخطط والترتيبات', [
  ['Plan', 'خطة'], ['organisieren', 'يرتب'], ['treffen', 'يلتقي'], ['Lass uns', 'دعنا'],
  ['einladen', 'يدعو'], ['bestätigen', 'يؤكد'], ['absagen', 'يلغي'], ['verschieben', 'يؤجل']
], [
  ['دعنا نلتقي غداً.', 'Lass uns morgen treffen.'],
  ['سنلتقي الساعة 5.', 'Wir treffen uns um 5 Uhr.'],
  ['ألغيت الموعد.', 'Ich habe die Verabredung abgesagt.'],
  ['تم تأجيل الاجتماع.', 'Die Besprechung wurde verschoben.']
], [
  ['___ uns um 5 Uhr treffen.', ['Lass', 'Lassen', 'Lässt'], 'Lass', 'Lass uns = دعنا.'],
  ['"absagen" means:', ['يلغي', 'يؤكد', 'يؤجل'], 'يلغي', 'Absagen = يلغي.'],
  ['"verschieben" means:', ['يؤجل', 'يلغي', 'يؤكد'], 'يؤجل', 'Verschieben = يؤجل.'],
  ['"bestätigen" means:', ['يؤكد', 'يلغي', 'يدعو'], 'يؤكد', 'Bestätigen = يؤكد.']
]),

L(99, 'المحادثات الهاتفية', [
  ['Anruf', 'مكالمة'], ['klingeln', 'يرن'], ['antworten', 'يرد'], ['warten', 'انتظر'],
  ['auflegen', 'يغلق الخط'], ['Nachricht', 'رسالة'], ['besetzt', 'مشغول'], ['wählen', 'يتصل']
], [
  ['مرحباً، من معي؟', 'Hallo, wer ist am Apparat?'],
  ['لحظة من فضلك.', 'Warten Sie bitte einen Moment.'],
  ['سأعاود الاتصال.', 'Ich rufe zurück.'],
  ['الخط مشغول.', 'Die Leitung ist besetzt.']
], [
  ['___ Sie bitte einen Moment.', ['Warten', 'Auflegen', 'Wählen'], 'Warten', 'Warten = انتظر.'],
  ['"auflegen" means:', ['يغلق الخط', 'يرد', 'يتصل'], 'يغلق الخط', 'Auflegen = يغلق الخط.'],
  ['"besetzt" here means:', ['مشغول', 'سعيد', 'جاهز'], 'مشغول', 'Besetzt = مشغول.'],
  ['To make a call:', ['wählen', 'auflegen', 'warten'], 'wählen', 'Wählen = يتصل.']
]),

L(100, 'مراجعة نهائية شاملة', [
  ['Hallo', 'مرحباً'], ['Danke', 'شكراً'], ['Familie', 'عائلة'], ['Essen', 'طعام'],
  ['Arbeit', 'عمل'], ['Zeit', 'وقت'], ['glücklich', 'سعيد'], ['schön', 'جميل']
], [
  ['مرحباً، اسمي علي.', 'Hallo, ich heiße Ali.'],
  ['أنا من السودان وأعيش في الخرطوم.', 'Ich komme aus dem Sudan und wohne in Khartum.'],
  ['أعمل في مكتب وأحب القراءة.', 'Ich arbeite in einem Büro und lese gern.'],
  ['أستيقظ في السادسة كل صباح.', 'Ich wache jeden Morgen um sechs Uhr auf.']
], [
  ['Ich ___ Ahmed.', ['heiße', 'heißt', 'heißen'], 'heiße', 'Ich heiße = اسمي.'],
  ['Ich komme ___ dem Sudan.', ['aus', 'von', 'in'], 'aus', 'Aus = من (بلد).'],
  ['Ich ___ gern.', ['lese', 'liest', 'lesen'], 'lese', 'مع Ich نستخدم lese.'],
  ['How do you say "مع السلامة"?', ['Tschüss', 'Hallo', 'Danke'], 'Tschüss', 'Tschüss = مع السلامة.']
])

);

/* ===== فحص السلامة ===== */
(function validateDeA1() {
  const lessons = window.LESSONS_A1;
  const errors = [];
  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }
  lessons.forEach((lesson, index) => {
    const expectedId = 'de-a1-' + String(index + 1).padStart(2, '0');
    if (lesson.id !== expectedId) {
      errors.push('معرّف غير صحيح: ' + lesson.id + ' (المتوقع ' + expectedId + ')');
    }
    if (!lesson.t || !Array.isArray(lesson.w) || !Array.isArray(lesson.s) || !Array.isArray(lesson.c)) {
      errors.push('بنية غير صحيحة في الدرس: ' + lesson.id);
    }
    lesson.w.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) errors.push('مفردة غير مكتملة في: ' + lesson.id);
    });
    lesson.s.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) errors.push('جملة غير مكتملة في: ' + lesson.id);
    });
    lesson.c.forEach(item => {
      if (!Array.isArray(item) || item.length !== 4 || !Array.isArray(item[1]) || !item[1].includes(item[2])) {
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
    throw new Error('Repeated German assessment stems detected in de-a1.js.');
  }

  if (errors.length) console.error('DE A1 validation errors:', errors);
  else console.log('DE A1 loaded successfully: 100 lessons.');
})();

})();