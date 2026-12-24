(function () {
'use strict';

window.LESSONS_A1 = [];

const L = (n, t, w, s, c) => ({
  id: 'a1-' + String(n).padStart(2, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_A1.push(

L(1, 'التحيات والتعارف', [
  ['Hello', 'مرحباً'], ['Hi', 'أهلاً'], ['Good morning', 'صباح الخير'], ['Good evening', 'مساء الخير'],
  ['Goodbye', 'مع السلامة'], ['Please', 'من فضلك'], ['Thank you', 'شكراً لك'], ['You are welcome', 'العفو']
], [
  ['مرحباً، اسمي أحمد.', 'Hello, my name is Ahmed.'],
  ['صباح الخير، كيف حالك؟', 'Good morning, how are you?'],
  ['أنا بخير، شكراً لك.', 'I am fine, thank you.'],
  ['سعيد بلقائك.', 'Nice to meet you.']
], [
  ['What does Hello mean?', ['مرحباً', 'وداعاً', 'شكراً'], 'مرحباً', 'Hello تعني مرحباً.'],
  ['How do you say صباح الخير?', ['Good night', 'Good morning', 'Goodbye'], 'Good morning', 'Good morning تعني صباح الخير.'],
  ['___ name is Sara.', ['My', 'Me', 'I'], 'My', 'نستخدم My قبل الاسم للدلالة على الملكية.'],
  ['How do you respond to Thank you?', ['Goodbye', 'You are welcome', 'Sorry'], 'You are welcome', 'You are welcome تعني العفو.']
]),

L(2, 'تقديم نفسك', [
  ['Name', 'اسم'], ['Age', 'عمر'], ['Country', 'بلد'], ['City', 'مدينة'],
  ['Student', 'طالب'], ['Teacher', 'معلم'], ['Live', 'يسكن'], ['From', 'من']
], [
  ['اسمي سارة.', 'My name is Sara.'],
  ['أنا من السودان.', 'I am from Sudan.'],
  ['أعيش في الخرطوم.', 'I live in Khartoum.'],
  ['عمري عشرون سنة.', 'I am twenty years old.']
], [
  ['My ___ is Ali.', ['name', 'age', 'city'], 'name', 'Name تعني الاسم.'],
  ['I am ___ Sudan.', ['from', 'at', 'on'], 'from', 'نستخدم from للتعبير عن البلد الأصلي.'],
  ['I ___ in Nairobi.', ['live', 'lives', 'living'], 'live', 'مع I نستخدم الفعل بصيغته الأساسية.'],
  ['How old are you? asks about:', ['العمر', 'الاسم', 'المدينة'], 'العمر', 'How old are you? تعني كم عمرك؟']
]),

L(3, 'الضمائر وأفعال الكينونة', [
  ['I', 'أنا'], ['You', 'أنت'], ['He', 'هو'], ['She', 'هي'],
  ['It', 'هو أو هي لغير العاقل'], ['We', 'نحن'], ['They', 'هم'], ['Are', 'تكون / يكونون']
], [
  ['أنا طالب.', 'I am a student.'],
  ['هي معلمة.', 'She is a teacher.'],
  ['نحن أصدقاء.', 'We are friends.'],
  ['هم في المنزل.', 'They are at home.']
], [
  ['I ___ happy.', ['am', 'is', 'are'], 'am', 'نستخدم am مع I.'],
  ['She ___ a doctor.', ['is', 'are', 'am'], 'is', 'نستخدم is مع he وshe وit.'],
  ['They ___ students.', ['are', 'is', 'am'], 'are', 'نستخدم are مع they.'],
  ['Which pronoun means نحن?', ['We', 'They', 'You'], 'We', 'We تعني نحن.']
]),

L(4, 'العائلة والأقارب', [
  ['Family', 'عائلة'], ['Mother', 'أم'], ['Father', 'أب'], ['Brother', 'أخ'],
  ['Sister', 'أخت'], ['Son', 'ابن'], ['Daughter', 'ابنة'], ['Parents', 'الوالدان']
], [
  ['هذه عائلتي.', 'This is my family.'],
  ['أمي طبيبة.', 'My mother is a doctor.'],
  ['لدي أخ وأخت.', 'I have a brother and a sister.'],
  ['أبي يعمل في شركة.', 'My father works in a company.']
], [
  ['Mother means:', ['أم', 'أخت', 'ابنة'], 'أم', 'Mother تعني أم.'],
  ['My father ___ kind.', ['is', 'are', 'am'], 'is', 'Father مفرد، لذلك نستخدم is.'],
  ['I have two ___.', ['brothers', 'brother', 'brotheres'], 'brothers', 'بعد two نستخدم الاسم الجمع.'],
  ['Parents means:', ['الوالدان', 'الأصدقاء', 'الأطفال'], 'الوالدان', 'Parents تعني الأب والأم.']
]),

L(5, 'الأرقام والعمر', [
  ['One', 'واحد'], ['Two', 'اثنان'], ['Three', 'ثلاثة'], ['Four', 'أربعة'],
  ['Five', 'خمسة'], ['Ten', 'عشرة'], ['Twenty', 'عشرون'], ['Hundred', 'مئة']
], [
  ['لدي ثلاثة كتب.', 'I have three books.'],
  ['أخي عمره عشر سنوات.', 'My brother is ten years old.'],
  ['أريد خمسة أقلام.', 'I want five pens.'],
  ['عمري خمسة وعشرون عاماً.', 'I am twenty-five years old.']
], [
  ['What is the meaning of Five?', ['خمسة', 'أربعة', 'عشرة'], 'خمسة', 'Five تعني خمسة.'],
  ['I have three ___.', ['books', 'book', 'a book'], 'books', 'بعد three نستخدم الجمع.'],
  ['Twenty means:', ['عشرون', 'اثنا عشر', 'مئة'], 'عشرون', 'Twenty تعني عشرين.'],
  ['How do you say عمري عشر سنوات?', ['I am ten years old', 'I have ten years', 'I ten old'], 'I am ten years old', 'هذه هي الصيغة الصحيحة للتعبير عن العمر.']
]),

L(6, 'الألوان والوصف', [
  ['Red', 'أحمر'], ['Blue', 'أزرق'], ['Green', 'أخضر'], ['Black', 'أسود'],
  ['White', 'أبيض'], ['Yellow', 'أصفر'], ['Beautiful', 'جميل'], ['Color', 'لون']
], [
  ['السيارة حمراء.', 'The car is red.'],
  ['السماء زرقاء.', 'The sky is blue.'],
  ['هذا منزل جميل.', 'This is a beautiful house.'],
  ['ما لون حقيبتك؟', 'What color is your bag?']
], [
  ['The sky is usually ___.', ['blue', 'red', 'black'], 'blue', 'Blue تعني أزرق.'],
  ['White means:', ['أبيض', 'أسود', 'أصفر'], 'أبيض', 'White تعني أبيض.'],
  ['This is ___ beautiful house.', ['a', 'an', 'are'], 'a', 'نستخدم a قبل الاسم المفرد الذي يبدأ بصوت ساكن.'],
  ['What color is your bag? asks about:', ['اللون', 'العمر', 'الاسم'], 'اللون', 'What color للسؤال عن اللون.']
]),

L(7, 'الطعام والوجبات', [
  ['Food', 'طعام'], ['Bread', 'خبز'], ['Rice', 'أرز'], ['Meat', 'لحم'],
  ['Chicken', 'دجاج'], ['Fish', 'سمك'], ['Breakfast', 'إفطار'], ['Lunch', 'غداء']
], [
  ['أنا أحب الأرز.', 'I like rice.'],
  ['أتناول الإفطار في الصباح.', 'I eat breakfast in the morning.'],
  ['نحن نأكل الدجاج.', 'We eat chicken.'],
  ['أريد بعض الخبز.', 'I want some bread.']
], [
  ['Rice means:', ['أرز', 'خبز', 'لحم'], 'أرز', 'Rice تعني أرز.'],
  ['I ___ chicken every week.', ['eat', 'eats', 'eating'], 'eat', 'مع I نستخدم eat.'],
  ['Breakfast means:', ['إفطار', 'عشاء', 'غداء'], 'إفطار', 'Breakfast هي وجبة الصباح.'],
  ['I want ___ bread.', ['some', 'many', 'two'], 'some', 'نستخدم some مع الأسماء غير المعدودة مثل bread.']
]),

L(8, 'المشروبات والطلبات', [
  ['Water', 'ماء'], ['Milk', 'حليب'], ['Tea', 'شاي'], ['Coffee', 'قهوة'],
  ['Juice', 'عصير'], ['Drink', 'يشرب'], ['Glass', 'كوب زجاجي'], ['Bottle', 'زجاجة']
], [
  ['أشرب الماء كل يوم.', 'I drink water every day.'],
  ['أريد كوباً من الشاي.', 'I want a cup of tea.'],
  ['هل تريد عصيراً؟', 'Would you like some juice?'],
  ['زجاجة الماء على الطاولة.', 'The bottle of water is on the table.']
], [
  ['Water means:', ['ماء', 'حليب', 'عصير'], 'ماء', 'Water تعني ماء.'],
  ['She ___ coffee every morning.', ['drinks', 'drink', 'drinking'], 'drinks', 'مع she نضيف s للفعل في المضارع البسيط.'],
  ['I want a cup ___ tea.', ['of', 'at', 'in'], 'of', 'نقول a cup of tea.'],
  ['Would you like some juice? is:', ['عرض مهذب', 'وداع', 'سؤال عن العمر'], 'عرض مهذب', 'Would you like صيغة مهذبة لتقديم شيء.']
]),

L(9, 'أيام الأسبوع والوقت', [
  ['Monday', 'الاثنين'], ['Tuesday', 'الثلاثاء'], ['Wednesday', 'الأربعاء'], ['Thursday', 'الخميس'],
  ['Friday', 'الجمعة'], ['Saturday', 'السبت'], ['Sunday', 'الأحد'], ['Today', 'اليوم']
], [
  ['اليوم هو الاثنين.', 'Today is Monday.'],
  ['أعمل يوم الجمعة.', 'I work on Friday.'],
  ['غداً يوم السبت.', 'Tomorrow is Saturday.'],
  ['أذهب إلى المدرسة كل يوم.', 'I go to school every day.']
], [
  ['Friday means:', ['الجمعة', 'الأحد', 'الثلاثاء'], 'الجمعة', 'Friday تعني الجمعة.'],
  ['Today ___ Sunday.', ['is', 'are', 'am'], 'is', 'Today مفرد ونستخدم معه is.'],
  ['I work ___ Friday.', ['on', 'in', 'at'], 'on', 'نستخدم on مع أيام الأسبوع.'],
  ['Tomorrow means:', ['غداً', 'أمس', 'اليوم'], 'غداً', 'Tomorrow تعني غداً.']
]),

L(10, 'الوقت والساعة والروتين', [
  ['Time', 'وقت'], ['Hour', 'ساعة'], ['Minute', 'دقيقة'], ['Morning', 'صباح'],
  ['Afternoon', 'بعد الظهر'], ['Evening', 'مساء'], ['Night', 'ليل'], ['Early', 'مبكراً']
], [
  ['الساعة الآن الثالثة.', 'It is three o’clock.'],
  ['أستيقظ في السادسة صباحاً.', 'I wake up at six in the morning.'],
  ['أذهب إلى العمل مبكراً.', 'I go to work early.'],
  ['أنام في العاشرة مساءً.', 'I go to sleep at ten in the evening.']
], [
  ['The class starts ___ nine.', ['at', 'on', 'in'], 'at', 'نستخدم at مع الساعة المحددة.'],
  ['Morning means:', ['صباح', 'مساء', 'ليل'], 'صباح', 'Morning تعني صباح.'],
  ['I ___ up early.', ['wake', 'wakes', 'waking'], 'wake', 'مع I نستخدم wake.'],
  ['It is ten o’clock means:', ['الساعة العاشرة', 'عشرة أيام', 'عشرة كتب'], 'الساعة العاشرة', 'O’clock تستخدم لقراءة الساعة.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_A1.push(

L(11, 'الملابس والمظهر', [
  ['Shirt', 'قميص'], ['T-shirt', 'قميص قصير الأكمام'], ['Trousers', 'بنطال'], ['Shoes', 'حذاء'],
  ['Dress', 'فستان'], ['Jacket', 'سترة'], ['Hat', 'قبعة'], ['Wear', 'يرتدي']
], [
  ['أنا أرتدي قميصاً أبيض.', 'I am wearing a white shirt.'],
  ['هي ترتدي فستاناً جميلاً.', 'She is wearing a beautiful dress.'],
  ['حذائي جديد.', 'My shoes are new.'],
  ['أحتاج إلى سترة في الشتاء.', 'I need a jacket in winter.']
], [
  ['What does Shoes mean?', ['حذاء', 'قميص', 'قبعة'], 'حذاء', 'Shoes تعني أحذية أو حذاء.'],
  ['She is ___ a red dress.', ['wearing', 'wear', 'wears'], 'wearing', 'بعد is في المضارع المستمر نستخدم الفعل مع ing.'],
  ['My ___ are black.', ['shoes', 'shirt', 'hat'], 'shoes', 'نستخدم are مع shoes لأنها جمع.'],
  ['What do you wear in winter?', ['A jacket', 'A swimsuit', 'Sandals'], 'A jacket', 'السترة مناسبة للطقس البارد.']
]),

L(12, 'أجزاء الجسم والصحة', [
  ['Head', 'رأس'], ['Face', 'وجه'], ['Eye', 'عين'], ['Ear', 'أذن'], ['Nose', 'أنف'],
  ['Mouth', 'فم'], ['Hand', 'يد'], ['Foot', 'قدم'], ['Body', 'جسم'], ['Stomach', 'معدة']
], [
  ['لدي عينان وأذنان.', 'I have two eyes and two ears.'],
  ['رأسي يؤلمني.', 'My head hurts.'],
  ['أغسل يدي قبل الطعام.', 'I wash my hands before eating.'],
  ['فمي صغير.', 'My mouth is small.']
], [
  ['We see with our ___.', ['eyes', 'ears', 'hands'], 'eyes', 'نرى باستخدام أعيننا.'],
  ['I hear with my ___.', ['ears', 'nose', 'feet'], 'ears', 'نسمع باستخدام الأذنين.'],
  ['My stomach ___.', ['hurts', 'hurt', 'hurting'], 'hurts', 'Stomach مفرد، لذلك نضيف s للفعل في المضارع البسيط.'],
  ['What does Hand mean?', ['يد', 'قدم', 'وجه'], 'يد', 'Hand تعني يد.']
]),

L(13, 'الحيوانات والطبيعة', [
  ['Cat', 'قطة'], ['Dog', 'كلب'], ['Bird', 'طائر'], ['Fish', 'سمكة'], ['Horse', 'حصان'],
  ['Elephant', 'فيل'], ['Lion', 'أسد'], ['Rabbit', 'أرنب'], ['Animal', 'حيوان'], ['Forest', 'غابة']
], [
  ['لدي قطة صغيرة.', 'I have a small cat.'],
  ['الأسد حيوان قوي.', 'The lion is a strong animal.'],
  ['الطيور تطير في السماء.', 'Birds fly in the sky.'],
  ['الفيل كبير جداً.', 'The elephant is very big.']
], [
  ['Which animal can fly?', ['Bird', 'Fish', 'Cat'], 'Bird', 'الطائر يستطيع الطيران.'],
  ['The elephant is ___.', ['big', 'small', 'tiny'], 'big', 'الفيل حيوان كبير.'],
  ['A fish lives in ___.', ['water', 'trees', 'houses'], 'water', 'السمكة تعيش في الماء.'],
  ['What does Forest mean?', ['غابة', 'بحر', 'مدينة'], 'غابة', 'Forest تعني غابة.']
]),

L(14, 'المنزل والغرف', [
  ['House', 'منزل'], ['Home', 'بيت'], ['Kitchen', 'مطبخ'], ['Bedroom', 'غرفة نوم'],
  ['Bathroom', 'حمام'], ['Living room', 'غرفة المعيشة'], ['Garden', 'حديقة'], ['Door', 'باب'],
  ['Window', 'نافذة'], ['Roof', 'سقف']
], [
  ['منزلي كبير.', 'My house is big.'],
  ['أمي في المطبخ.', 'My mother is in the kitchen.'],
  ['أنام في غرفة النوم.', 'I sleep in the bedroom.'],
  ['لدينا حديقة جميلة.', 'We have a beautiful garden.']
], [
  ['Where do you sleep?', ['In the bedroom', 'In the kitchen', 'In the garden'], 'In the bedroom', 'ننام في غرفة النوم.'],
  ['My mother is ___ the kitchen.', ['in', 'on', 'under'], 'in', 'نستخدم in للتعبير عن وجود شيء داخل مكان.'],
  ['What does Window mean?', ['نافذة', 'باب', 'سقف'], 'نافذة', 'Window تعني نافذة.'],
  ['We cook food in the ___.', ['kitchen', 'bedroom', 'bathroom'], 'kitchen', 'نطبخ الطعام في المطبخ.']
]),

L(15, 'الأثاث والأشياء المنزلية', [
  ['Table', 'طاولة'], ['Chair', 'كرسي'], ['Bed', 'سرير'], ['Sofa', 'أريكة'], ['Desk', 'مكتب'],
  ['Lamp', 'مصباح'], ['Mirror', 'مرآة'], ['Cupboard', 'خزانة'], ['Carpet', 'سجادة'], ['Refrigerator', 'ثلاجة']
], [
  ['الكتاب على الطاولة.', 'The book is on the table.'],
  ['أجلس على الكرسي.', 'I sit on the chair.'],
  ['الثلاجة في المطبخ.', 'The refrigerator is in the kitchen.'],
  ['هناك مصباح بجانب السرير.', 'There is a lamp next to the bed.']
], [
  ['We sit on a ___.', ['chair', 'lamp', 'mirror'], 'chair', 'نجلس على الكرسي.'],
  ['The food is in the ___.', ['refrigerator', 'bed', 'carpet'], 'refrigerator', 'نحفظ الطعام في الثلاجة.'],
  ['The book is ___ the table.', ['on', 'in', 'under'], 'on', 'On تعني على.'],
  ['What does Mirror mean?', ['مرآة', 'مصباح', 'خزانة'], 'مرآة', 'Mirror تعني مرآة.']
]),

L(16, 'الأماكن في المدينة', [
  ['City', 'مدينة'], ['Street', 'شارع'], ['Hospital', 'مستشفى'], ['School', 'مدرسة'],
  ['Bank', 'بنك'], ['Market', 'سوق'], ['Restaurant', 'مطعم'], ['Park', 'حديقة عامة'],
  ['Mosque', 'مسجد'], ['Pharmacy', 'صيدلية']
], [
  ['المستشفى قريب من منزلي.', 'The hospital is near my house.'],
  ['أذهب إلى السوق كل أسبوع.', 'I go to the market every week.'],
  ['المسجد بجانب المدرسة.', 'The mosque is next to the school.'],
  ['نحن نأكل في المطعم.', 'We eat at the restaurant.']
], [
  ['Where can you buy medicine?', ['Pharmacy', 'School', 'Park'], 'Pharmacy', 'Pharmacy تعني صيدلية.'],
  ['We study at a ___.', ['school', 'bank', 'restaurant'], 'school', 'ندرس في المدرسة.'],
  ['The park is ___ my house.', ['near', 'eat', 'drink'], 'near', 'Near تعني قريب من.'],
  ['What does Hospital mean?', ['مستشفى', 'سوق', 'مطعم'], 'مستشفى', 'Hospital تعني مستشفى.']
]),

L(17, 'وسائل النقل والسفر', [
  ['Car', 'سيارة'], ['Bus', 'حافلة'], ['Train', 'قطار'], ['Airplane', 'طائرة'],
  ['Taxi', 'سيارة أجرة'], ['Bicycle', 'دراجة'], ['Airport', 'مطار'], ['Station', 'محطة'],
  ['Ticket', 'تذكرة'], ['Travel', 'يسافر']
], [
  ['أسافر بالطائرة.', 'I travel by airplane.'],
  ['أذهب إلى العمل بالحافلة.', 'I go to work by bus.'],
  ['أحتاج إلى تذكرة قطار.', 'I need a train ticket.'],
  ['المطار بعيد عن المدينة.', 'The airport is far from the city.']
], [
  ['I travel ___ airplane.', ['by', 'on', 'at'], 'by', 'نستخدم by عند الحديث عن وسيلة النقل.'],
  ['Where do airplanes arrive?', ['Airport', 'School', 'Hospital'], 'Airport', 'Airport تعني مطار.'],
  ['I need a ___ to travel by train.', ['ticket', 'window', 'chair'], 'ticket', 'Ticket تعني تذكرة.'],
  ['What does Bicycle mean?', ['دراجة', 'قطار', 'سيارة'], 'دراجة', 'Bicycle تعني دراجة.']
]),

L(18, 'المهن والعمل', [
  ['Doctor', 'طبيب'], ['Teacher', 'معلم'], ['Engineer', 'مهندس'], ['Driver', 'سائق'],
  ['Nurse', 'ممرض'], ['Farmer', 'مزارع'], ['Police officer', 'شرطي'], ['Chef', 'طاهٍ'],
  ['Job', 'وظيفة'], ['Work', 'عمل']
], [
  ['أبي مهندس.', 'My father is an engineer.'],
  ['أمي معلمة.', 'My mother is a teacher.'],
  ['الطبيب يعمل في المستشفى.', 'The doctor works in a hospital.'],
  ['أخي سائق.', 'My brother is a driver.']
], [
  ['A person who teaches is a ___.', ['teacher', 'doctor', 'driver'], 'teacher', 'Teacher تعني معلم.'],
  ['A doctor works in a ___.', ['hospital', 'school', 'bank'], 'hospital', 'الطبيب يعمل في المستشفى.'],
  ['My father ___ an engineer.', ['is', 'are', 'am'], 'is', 'نستخدم is مع المفرد الغائب.'],
  ['What does Farmer mean?', ['مزارع', 'شرطي', 'طاهٍ'], 'مزارع', 'Farmer تعني مزارع.']
]),

L(19, 'الأفعال اليومية والروتين', [
  ['Wake up', 'يستيقظ'], ['Get up', 'ينهض من السرير'], ['Wash', 'يغسل'], ['Eat', 'يأكل'],
  ['Drink', 'يشرب'], ['Go', 'يذهب'], ['Study', 'يدرس'], ['Work', 'يعمل'],
  ['Come back', 'يعود'], ['Sleep', 'ينام']
], [
  ['يستيقظ والدي في السادسة صباحاً.', 'My father wakes up at six in the morning.'],
  ['أغسل وجهي كل صباح.', 'I wash my face every morning.'],
  ['أذهب إلى العمل في الثامنة.', 'I go to work at eight.'],
  ['أعود إلى المنزل مساءً.', 'I come back home in the evening.']
], [
  ['I ___ up at seven.', ['wake', 'wakes', 'waking'], 'wake', 'مع I نستخدم الفعل الأساسي wake.'],
  ['He ___ to school every day.', ['goes', 'go', 'going'], 'goes', 'مع he نضيف s، ويتحول go إلى goes.'],
  ['What does Sleep mean?', ['ينام', 'يأكل', 'يستيقظ'], 'ينام', 'Sleep تعني ينام.'],
  ['I ___ water every morning.', ['drink', 'drinks', 'drinking'], 'drink', 'مع I نستخدم drink دون إضافة s.']
]),

L(20, 'المضارع البسيط والعادات', [
  ['Always', 'دائماً'], ['Usually', 'عادةً'], ['Often', 'غالباً'], ['Sometimes', 'أحياناً'],
  ['Never', 'أبداً'], ['Every day', 'كل يوم'], ['Every week', 'كل أسبوع'], ['Habit', 'عادة'],
  ['Like', 'يحب'], ['Play', 'يلعب']
], [
  ['أنا أقرأ كل يوم.', 'I read every day.'],
  ['هي تشرب القهوة صباحاً.', 'She drinks coffee in the morning.'],
  ['نحن نلعب كرة القدم يوم الجمعة.', 'We play football on Friday.'],
  ['هو لا يعمل يوم الأحد.', 'He does not work on Sunday.']
], [
  ['She ___ English every day.', ['studies', 'study', 'studying'], 'studies', 'مع she نضيف s، ويتحول study إلى studies.'],
  ['I ___ football on Friday.', ['play', 'plays', 'playing'], 'play', 'مع I نستخدم play.'],
  ['Never means:', ['أبداً', 'دائماً', 'غالباً'], 'أبداً', 'Never تعني أبداً.'],
  ['He does not ___ coffee.', ['like', 'likes', 'liking'], 'like', 'بعد does not نستخدم الفعل بصيغته الأساسية.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_A1.push(

L(21, 'تكوين الأسئلة الأساسية', [
  ['What', 'ماذا / ما'], ['Where', 'أين'], ['Who', 'من'], ['When', 'متى'], ['Why', 'لماذا'],
  ['How', 'كيف'], ['Which', 'أي'], ['Question', 'سؤال'], ['Answer', 'إجابة'], ['Ask', 'يسأل']
], [
  ['ما اسمك؟', 'What is your name?'],
  ['أين تعيش؟', 'Where do you live?'],
  ['من هذا الرجل؟', 'Who is this man?'],
  ['كيف حالك اليوم؟', 'How are you today?'],
  ['متى تبدأ المدرسة؟', 'When does school start?']
], [
  ['___ is your name?', ['What', 'Where', 'Who'], 'What', 'نستخدم What للسؤال عن الاسم أو الشيء.'],
  ['___ do you live?', ['Where', 'When', 'Why'], 'Where', 'Where للسؤال عن المكان.'],
  ['___ is your brother?', ['Who', 'How', 'What'], 'Who', 'Who للسؤال عن الأشخاص.'],
  ['___ are you late?', ['Why', 'Where', 'Who'], 'Why', 'Why للسؤال عن السبب.']
]),

L(22, 'النفي في اللغة الإنجليزية', [
  ['Not', 'ليس / لا'], ['No', 'لا'], ['Never', 'أبداً'], ['Nothing', 'لا شيء'],
  ['Nobody', 'لا أحد'], ['Do not', 'لا يفعل'], ['Does not', 'لا يفعل للمفرد الغائب'],
  ['Cannot', 'لا يستطيع'], ['Don’t', 'اختصار do not'], ['Doesn’t', 'اختصار does not']
], [
  ['أنا لا أحب القهوة.', 'I do not like coffee.'],
  ['هي لا تعمل يوم الجمعة.', 'She does not work on Friday.'],
  ['نحن لا نعيش في لندن.', 'We do not live in London.'],
  ['هو لا يستطيع السباحة.', 'He cannot swim.'],
  ['ليس لدي سيارة.', 'I do not have a car.']
], [
  ['I ___ like tea.', ['do not', 'does not', 'is not'], 'do not', 'نستخدم do not مع I.'],
  ['She ___ speak French.', ['does not', 'do not', 'are not'], 'does not', 'نستخدم does not مع she.'],
  ['He does not ___ football.', ['play', 'plays', 'playing'], 'play', 'بعد does not يأتي الفعل الأساسي.'],
  ['Cannot means:', ['لا يستطيع', 'يستطيع', 'يريد'], 'لا يستطيع', 'Cannot تعني عدم القدرة على فعل شيء.']
]),

L(23, 'الملكية والعلاقات', [
  ['My', 'لي / خاصتي'], ['Your', 'لك / خاصتك'], ['His', 'له / خاصته'], ['Her', 'لها / خاصتها'],
  ['Our', 'لنا / خاصتنا'], ['Their', 'لهم / خاصتهم'], ['Mine', 'ملكي'], ['Yours', 'ملكك'],
  ['Family', 'عائلة'], ['Belong', 'ينتمي']
], [
  ['هذا كتابي.', 'This is my book.'],
  ['هذه سيارتها.', 'This is her car.'],
  ['منزله كبير.', 'His house is big.'],
  ['هذه مدرستنا.', 'This is our school.'],
  ['هذا القلم ملكي.', 'This pen is mine.']
], [
  ['This is ___ house.', ['my', 'I', 'me'], 'my', 'نستخدم my قبل الاسم للدلالة على الملكية.'],
  ['Ahmed loves ___ mother.', ['his', 'her', 'their'], 'his', 'نستخدم his عندما نتحدث عن ملكية أحمد.'],
  ['This is ___ classroom.', ['our', 'we', 'us'], 'our', 'Our تعني خاصتنا.'],
  ['Mine means:', ['ملكي', 'ملكك', 'ملكهم'], 'ملكي', 'Mine ضمير ملكية ويأتي دون اسم بعده.']
]),

L(24, 'أسماء الإشارة والمكان', [
  ['This', 'هذا / هذه'], ['That', 'ذلك / تلك'], ['These', 'هؤلاء / هذه للجمع القريب'],
  ['Those', 'أولئك / تلك للجمع البعيد'], ['Here', 'هنا'], ['There', 'هناك'],
  ['Near', 'قريب'], ['Far', 'بعيد'], ['Next to', 'بجانب'], ['Between', 'بين']
], [
  ['هذا دفتري الجديد.', 'This is my new notebook.'],
  ['تلك سيارة جميلة.', 'That is a beautiful car.'],
  ['هؤلاء أصدقائي.', 'These are my friends.'],
  ['المدرسة بجانب المسجد.', 'The school is next to the mosque.'],
  ['المتجر بين البنك والمستشفى.', 'The shop is between the bank and the hospital.']
], [
  ['___ is my pen here.', ['This', 'Those', 'These'], 'This', 'This للمفرد القريب.'],
  ['___ are my friends.', ['These', 'This', 'That'], 'These', 'These للجمع القريب.'],
  ['The bank is ___ the hospital and school.', ['between', 'under', 'behind'], 'between', 'Between تعني بين شيئين.'],
  ['Far means:', ['بعيد', 'قريب', 'هنا'], 'بعيد', 'Far تعني بعيد.']
]),

L(25, 'حروف الجر الأساسية', [
  ['In', 'في / داخل'], ['On', 'على'], ['At', 'عند / في'], ['Under', 'تحت'],
  ['Behind', 'خلف'], ['In front of', 'أمام'], ['Between', 'بين'], ['Next to', 'بجانب'],
  ['Above', 'فوق'], ['Inside', 'بالداخل']
], [
  ['الكتاب في الحقيبة.', 'The book is in the bag.'],
  ['الهاتف على الطاولة.', 'The phone is on the table.'],
  ['القطة تحت الكرسي.', 'The cat is under the chair.'],
  ['السيارة أمام المنزل.', 'The car is in front of the house.'],
  ['أنا في المدرسة.', 'I am at school.']
], [
  ['The keys are ___ the table.', ['on', 'under', 'behind'], 'on', 'On تعني على.'],
  ['The cat is ___ the chair.', ['under', 'between', 'above'], 'under', 'Under تعني تحت.'],
  ['I am ___ school.', ['at', 'on', 'under'], 'at', 'At تستخدم في تعبيرات مثل at school.'],
  ['The car is ___ the house.', ['in front of', 'inside', 'under'], 'in front of', 'In front of تعني أمام.']
]),

L(26, 'الصفات ووصف الأشخاص', [
  ['Tall', 'طويل القامة'], ['Short', 'قصير'], ['Young', 'شاب / صغير السن'], ['Old', 'كبير السن / قديم'],
  ['Beautiful', 'جميل'], ['Friendly', 'ودود'], ['Kind', 'لطيف'], ['Funny', 'مضحك'],
  ['Smart', 'ذكي'], ['Strong', 'قوي']
], [
  ['أخي طويل.', 'My brother is tall.'],
  ['صديقتي لطيفة.', 'My friend is kind.'],
  ['المعلم ذكي.', 'The teacher is smart.'],
  ['هذا الرجل ودود.', 'This man is friendly.'],
  ['الطفل مضحك.', 'The child is funny.']
], [
  ['A person who helps others is ___.', ['kind', 'angry', 'lazy'], 'kind', 'Kind تعني لطيف.'],
  ['My brother is very ___. He is 190 cm.', ['tall', 'short', 'small'], 'tall', 'Tall تعني طويل القامة.'],
  ['Smart means:', ['ذكي', 'حزين', 'غاضب'], 'ذكي', 'Smart تعني ذكي.'],
  ['The opposite of old is:', ['young', 'strong', 'friendly'], 'young', 'Young عكس old عند وصف العمر.']
]),

L(27, 'الطقس والفصول', [
  ['Weather', 'طقس'], ['Sunny', 'مشمس'], ['Rainy', 'ممطر'], ['Cloudy', 'غائم'], ['Windy', 'عاصف'],
  ['Hot', 'حار'], ['Cold', 'بارد'], ['Spring', 'الربيع'], ['Summer', 'الصيف'],
  ['Winter', 'الشتاء'], ['Autumn', 'الخريف']
], [
  ['الطقس مشمس اليوم.', 'The weather is sunny today.'],
  ['الجو بارد في الشتاء.', 'The weather is cold in winter.'],
  ['أحب فصل الصيف.', 'I like summer.'],
  ['إنها تمطر الآن.', 'It is raining now.'],
  ['السماء غائمة.', 'The sky is cloudy.']
], [
  ['It is ___ today. Take an umbrella.', ['rainy', 'sunny', 'hot'], 'rainy', 'Rainy تعني ممطر.'],
  ['Winter means:', ['الشتاء', 'الصيف', 'الربيع'], 'الشتاء', 'Winter تعني الشتاء.'],
  ['The opposite of hot is:', ['cold', 'warm', 'sunny'], 'cold', 'Cold عكس hot.'],
  ['The sky is full of clouds. It is ___.', ['cloudy', 'windy', 'hot'], 'cloudy', 'Cloudy تعني غائم.']
]),

L(28, 'في المطعم وطلب الطعام', [
  ['Menu', 'قائمة الطعام'], ['Waiter', 'نادل'], ['Waitress', 'نادلة'], ['Order', 'يطلب / طلب'],
  ['Bill', 'فاتورة'], ['Table', 'طاولة'], ['Delicious', 'لذيذ'], ['Hungry', 'جائع'],
  ['Thirsty', 'عطشان'], ['Water', 'ماء'], ['Please', 'من فضلك']
], [
  ['أريد قائمة الطعام من فضلك.', 'I would like the menu, please.'],
  ['هل يمكنني طلب الطعام؟', 'Can I order food?'],
  ['هذا الطعام لذيذ جداً.', 'This food is very delicious.'],
  ['أريد الفاتورة من فضلك.', 'I would like the bill, please.'],
  ['أنا عطشان، أريد ماءً.', 'I am thirsty. I want some water.']
], [
  ['I am very ___. I need food.', ['hungry', 'thirsty', 'sleepy'], 'hungry', 'Hungry تعني جائع.'],
  ['Can I ___ a pizza?', ['order', 'orders', 'ordering'], 'order', 'بعد can نستخدم الفعل الأساسي.'],
  ['The ___ brings food to the table.', ['waiter', 'doctor', 'driver'], 'waiter', 'Waiter هو النادل.'],
  ['I want the ___, please.', ['bill', 'window', 'pencil'], 'bill', 'Bill تعني الفاتورة.']
]),

L(29, 'التسوق والمال والأسعار', [
  ['Shop', 'متجر'], ['Market', 'سوق'], ['Buy', 'يشتري'], ['Sell', 'يبيع'], ['Price', 'سعر'],
  ['Cheap', 'رخيص'], ['Expensive', 'غالي'], ['Money', 'مال'], ['Cash', 'نقد'],
  ['Change', 'الباقي / فكة'], ['How much', 'بكم']
], [
  ['كم سعر هذا القميص؟', 'How much is this shirt?'],
  ['أريد شراء حذاء جديد.', 'I want to buy new shoes.'],
  ['هذا الهاتف غالي جداً.', 'This phone is very expensive.'],
  ['هل تقبل الدفع نقداً؟', 'Do you accept cash?'],
  ['هذا المتجر يبيع الملابس.', 'This shop sells clothes.']
], [
  ['How much means:', ['بكم', 'أين', 'متى'], 'بكم', 'How much تستخدم للسؤال عن السعر أو الكمية.'],
  ['I want to ___ a new phone.', ['buy', 'buys', 'buying'], 'buy', 'بعد want to نستخدم الفعل الأساسي.'],
  ['The opposite of expensive is:', ['cheap', 'beautiful', 'strong'], 'cheap', 'Cheap تعني رخيص.'],
  ['Do you accept ___?', ['cash', 'weather', 'home'], 'cash', 'Cash تعني الدفع النقدي.']
]),

L(30, 'الساعة والمواعيد والحياة اليومية', [
  ['Clock', 'ساعة حائط'], ['Watch', 'ساعة يد'], ['Time', 'وقت'], ['Early', 'مبكراً'],
  ['Late', 'متأخراً'], ['Appointment', 'موعد'], ['Today', 'اليوم'], ['Tomorrow', 'غداً'],
  ['Yesterday', 'أمس'], ['Minute', 'دقيقة'], ['Weekend', 'عطلة نهاية الأسبوع']
], [
  ['لدي موعد في الساعة العاشرة.', 'I have an appointment at ten o’clock.'],
  ['أنا متأخر خمس دقائق.', 'I am five minutes late.'],
  ['سأراك غداً.', 'I will see you tomorrow.'],
  ['تبدأ والدتي عملها مبكراً.', 'My mother starts work early.'],
  ['أمس ذهبت إلى السوق.', 'Yesterday, I went to the market.']
], [
  ['The meeting starts ___ eight.', ['at', 'on', 'under'], 'at', 'نستخدم at مع الساعة المحددة.'],
  ['In “I will call you tomorrow,” tomorrow refers to:', ['غداً', 'أمس', 'اليوم'], 'غداً', 'Tomorrow تعني غداً.'],
  ['I am five minutes ___.', ['late', 'early', 'hungry'], 'late', 'Late تعني متأخر.'],
  ['Weekend means:', ['عطلة نهاية الأسبوع', 'بداية الأسبوع', 'منتصف اليوم'], 'عطلة نهاية الأسبوع', 'Weekend تعني عطلة نهاية الأسبوع.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_A1.push(

L(31, 'المضارع المستمر', [
  ['Now', 'الآن'], ['At the moment', 'في هذه اللحظة'], ['Doing', 'يفعل'], ['Watching', 'يشاهد'],
  ['Playing', 'يلعب'], ['Reading', 'يقرأ'], ['Writing', 'يكتب'], ['Listening', 'يستمع'],
  ['Speaking', 'يتحدث'], ['Studying', 'يدرس']
], [
  ['أنا أقرأ الآن.', 'I am reading now.'],
  ['هي تشاهد التلفاز.', 'She is watching TV.'],
  ['هم يلعبون كرة القدم.', 'They are playing football.'],
  ['نحن ندرس الإنجليزية حالياً.', 'We are studying English at the moment.'],
  ['ماذا تفعل الآن؟', 'What are you doing now?']
], [
  ['She ___ TV now.', ['is watching', 'watch', 'watches'], 'is watching', 'المضارع المستمر: am/is/are + V-ing.'],
  ['They ___ playing.', ['are', 'is', 'am'], 'are', 'مع they نستخدم are.'],
  ['I am ___ (study).', ['studying', 'study', 'studies'], 'studying', 'نضيف ing للفعل في المضارع المستمر.'],
  ['Present continuous describes:', ['حدث الآن', 'عادة', 'حدث ماضٍ'], 'حدث الآن', 'المضارع المستمر يصف حدثاً يقع الآن.']
]),

L(32, 'القدرة can / can’t', [
  ['Can', 'يستطيع'], ['Cannot / Can’t', 'لا يستطيع'], ['Swim', 'يسبح'], ['Drive', 'يقود'],
  ['Cook', 'يطبخ'], ['Speak', 'يتحدث'], ['Understand', 'يفهم'], ['Play', 'يلعب'],
  ['Help', 'يساعد'], ['Ability', 'قدرة']
], [
  ['أستطيع السباحة.', 'I can swim.'],
  ['لا أستطيع الطهي.', 'I cannot cook.'],
  ['هل تستطيع التحدث بالإنجليزية؟', 'Can you speak English?'],
  ['هي تستطيع القيادة.', 'She can drive.'],
  ['هل يمكنك مساعدتي؟', 'Can you help me?']
], [
  ['I ___ swim.', ['can', 'cans', 'can to'], 'can', 'Can لا تأخذ s مع I.'],
  ['She ___ speak French at work every day.', ['can', 'cans', 'can to'], 'can', 'Can لا تتغير مع she.'],
  ['Can you...? asks about:', ['القدرة', 'الوقت', 'المكان'], 'القدرة', 'Can you للسؤال عن القدرة.'],
  ['After "can" we use:', ['الفعل الأساسي', 'الفعل + ing', 'الفعل + s'], 'الفعل الأساسي', 'بعد can نستخدم الفعل بصيغته الأساسية.']
]),

L(33, 'الماضي البسيط: was / were', [
  ['Was', 'كان'], ['Were', 'كانوا'], ['Yesterday', 'أمس'], ['Last night', 'الليلة الماضية'],
  ['Ago', 'منذ'], ['Born', 'مولود'], ['Tired', 'متعب'], ['Happy', 'سعيد'],
  ['Sad', 'حزين'], ['At home', 'في المنزل']
], [
  ['كنت في المنزل أمس.', 'I was at home yesterday.'],
  ['كان الجو بارداً.', 'The weather was cold.'],
  ['كنا في المدرسة.', 'We were at school.'],
  ['كانوا متعبين.', 'They were tired.'],
  ['أين كنت أمس؟', 'Where were you yesterday?']
], [
  ['I ___ at home yesterday.', ['was', 'were', 'am'], 'was', 'مع I نستخدم was.'],
  ['They ___ happy.', ['were', 'was', 'are'], 'were', 'مع they نستخدم were.'],
  ['Past of "am/is" is:', ['was', 'were', 'been'], 'was', 'الماضي من am/is هو was.'],
  ['Past of "are" is:', ['were', 'was', 'be'], 'were', 'الماضي من are هو were.']
]),

L(34, 'الماضي البسيط: الأفعال المنتظمة', [
  ['Played', 'لعب'], ['Worked', 'عمل'], ['Studied', 'درس'], ['Visited', 'زار'],
  ['Watched', 'شاهد'], ['Walked', 'مشى'], ['Talked', 'تحدث'], ['Liked', 'أحب'],
  ['Wanted', 'أراد'], ['Last week', 'الأسبوع الماضي']
], [
  ['لعبت كرة القدم أمس.', 'I played football yesterday.'],
  ['زرت جدي الأسبوع الماضي.', 'I visited my grandfather last week.'],
  ['درست الإنجليزية أمس.', 'I studied English yesterday.'],
  ['عملت في المكتب.', 'I worked in the office.'],
  ['شاهدت فيلماً جيداً.', 'I watched a good movie.']
], [
  ['I ___ football yesterday.', ['played', 'play', 'playing'], 'played', 'الماضي المنتظم: فعل + ed.'],
  ['She ___ TV last night.', ['watched', 'watch', 'watching'], 'watched', 'Watch → watched.'],
  ['Past of "play" is:', ['played', 'plaied', 'playd'], 'played', 'نضيف ed مباشرة.'],
  ['Past of "study" is:', ['studied', 'studyed', 'studed'], 'studied', 'y تتحول إلى i ثم نضيف ed.']
]),

L(35, 'الماضي البسيط: الأفعال الشاذة', [
  ['Went', 'ذهب'], ['Came', 'جاء'], ['Saw', 'رأى'], ['Ate', 'أكل'], ['Drank', 'شرب'],
  ['Had', 'ملك / تناول'], ['Made', 'صنع'], ['Took', 'أخذ'], ['Said', 'قال'], ['Got', 'حصل على']
], [
  ['ذهبت إلى السوق.', 'I went to the market.'],
  ['أكلت الطعام.', 'I ate the food.'],
  ['رأيت صديقي.', 'I saw my friend.'],
  ['أخذت الحافلة.', 'I took the bus.'],
  ['شربت الماء.', 'I drank water.']
], [
  ['I ___ to school.', ['went', 'goed', 'go'], 'went', 'الماضي من go هو went.'],
  ['She ___ a book.', ['read', 'readed', 'reads'], 'read', 'Read فعل شاذ لا يتغير شكله.'],
  ['Past of "go" is:', ['went', 'goed', 'gone'], 'went', 'Go → went.'],
  ['Past of "eat" is:', ['ate', 'eated', 'eat'], 'ate', 'Eat → ate.']
]),

L(36, 'المستقبل مع going to', [
  ['Going to', 'سوف'], ['Tomorrow', 'غداً'], ['Next week', 'الأسبوع القادم'], ['Next year', 'السنة القادمة'],
  ['Soon', 'قريباً'], ['Plan', 'خطة'], ['Will', 'سوف'], ['Travel', 'يسافر'],
  ['Visit', 'يزور'], ['Future', 'مستقبل']
], [
  ['سأسافر غداً.', 'I am going to travel tomorrow.'],
  ['هي ستدرس الليلة.', 'She is going to study tonight.'],
  ['نحن سنزور جدتي.', 'We are going to visit my grandmother.'],
  ['هل ستأتي معنا؟', 'Are you going to come with us?'],
  ['سيمطر غداً.', 'It is going to rain tomorrow.']
], [
  ['I am ___ to travel.', ['going', 'go', 'went'], 'going', 'be going to + فعل أساسي.'],
  ['She ___ going to study.', ['is', 'are', 'am'], 'is', 'مع she نستخدم is.'],
  ['"be going to" expresses:', ['خطة مستقبلية', 'حدث ماضٍ', 'عادة'], 'خطة مستقبلية', 'Going to تعبر عن خطة أو نية مستقبلية.'],
  ['After going to we use:', ['الفعل الأساسي', 'الفعل + ing', 'الفعل + ed'], 'الفعل الأساسي', 'بعد going to نستخدم الفعل الأساسي.']
]),

L(37, 'There is / There are', [
  ['There is', 'يوجد (مفرد)'], ['There are', 'يوجد (جمع)'], ['Some', 'بعض'], ['Any', 'أي'],
  ['Many', 'كثير'], ['A lot of', 'الكثير من'], ['Room', 'غرفة'], ['People', 'أشخاص'],
  ['Book', 'كتاب'], ['Children', 'أطفال']
], [
  ['هناك كتاب على الطاولة.', 'There is a book on the table.'],
  ['هناك أطفال في الحديقة.', 'There are children in the garden.'],
  ['هل هناك مطعم قريب؟', 'Is there a restaurant near here?'],
  ['لا يوجد ماء.', 'There is no water.'],
  ['هناك كثير من الناس.', 'There are a lot of people.']
], [
  ['___ a book on the table.', ['There is', 'There are', 'There'], 'There is', 'There is مع المفرد.'],
  ['___ many students.', ['There are', 'There is', 'It is'], 'There are', 'There are مع الجمع.'],
  ['"There is" is used with:', ['المفرد', 'الجمع', 'كلاهما'], 'المفرد', 'There is مع الاسم المفرد.'],
  ['"There are" is used with:', ['الجمع', 'المفرد', 'لا شيء'], 'الجمع', 'There are مع الاسم الجمع.']
]),

L(38, 'Have got / Has got', [
  ['Have got', 'لدي'], ['Has got', 'لديه / لديها'], ['Haven’t got', 'ليس لدي'], ['Hasn’t got', 'ليس لديه'],
  ['Pet', 'حيوان أليف'], ['Brother', 'أخ'], ['Sister', 'أخت'], ['Hair', 'شعر'],
  ['Eyes', 'عيون'], ['Car', 'سيارة']
], [
  ['لدي أخ.', 'I have got a brother.'],
  ['لديها قطة.', 'She has got a cat.'],
  ['لدينا سيارة.', 'We have got a car.'],
  ['ليس لدي سيارة.', 'I haven’t got a car.'],
  ['هل لديك كلب؟', 'Have you got a dog?']
], [
  ['I ___ a cat.', ['have got', 'has got', 'am got'], 'have got', 'مع I نستخدم have got.'],
  ['She ___ long hair.', ['has got', 'have got', 'is got'], 'has got', 'مع she نستخدم has got.'],
  ['"have got" means:', ['لدي', 'أنا', 'ليست'], 'لدي', 'Have got تعني الملكية.'],
  ['Negative of "have got":', ['haven’t got', 'don’t got', 'not got'], 'haven’t got', 'النفي: haven’t got.']
]),

L(39, 'أدوات التعريف a / an / the', [
  ['A', 'أداة تنكير قبل ساكن'], ['An', 'أداة تنكير قبل متحرك'], ['The', 'أداة تعريف'],
  ['Apple', 'تفاحة'], ['Book', 'كتاب'], ['Egg', 'بيضة'], ['Hour', 'ساعة'], ['University', 'جامعة'],
  ['Hospital', 'مستشفى'], ['Sun', 'الشمس']
], [
  ['ابن عمي طالب.', 'My cousin is a student.'],
  ['أريد تفاحة.', 'I want an apple.'],
  ['القمر مضيء.', 'The moon is bright.'],
  ['هذه ساعة.', 'This is an hour.'],
  ['الجامعة قريبة.', 'The university is near.']
], [
  ['I have ___ apple.', ['an', 'a', 'the'], 'an', 'قبل صوت متحرك نستخدم an.'],
  ['She is ___ teacher.', ['a', 'an', 'the'], 'a', 'قبل صوت ساكن نستخدم a.'],
  ['"university" takes "a" because:', ['يبدأ بصوت ساكن /juː/', 'يبدأ بحرف متحرك', 'كلمة طويلة'], 'يبدأ بصوت ساكن /juː/', 'رغم أن الحرف u، الصوت ساكن.'],
  ['"hour" takes "an" because:', ['h صامتة', 'كلمة قصيرة', 'جمع'], 'h صامتة', 'الحرف h لا يُنطق.']
]),

L(40, 'صيغ الجمع', [
  ['Books', 'كتب'], ['Children', 'أطفال'], ['Women', 'نساء'], ['Men', 'رجال'],
  ['Feet', 'أقدام'], ['Teeth', 'أسنان'], ['People', 'أشخاص'], ['Sheep', 'خراف'],
  ['Fish', 'أسماك'], ['Mice', 'فئران']
], [
  ['توجد ثلاثة كتب على مكتبي.', 'There are three books on my desk.'],
  ['الأطفال يلعبون.', 'The children are playing.'],
  ['النساء يعملن.', 'The women are working.'],
  ['هناك أرجل كثيرة.', 'There are many feet.'],
  ['أسنانك نظيفة.', 'Your teeth are clean.']
], [
  ['Plural of "child" is:', ['children', 'childs', 'childes'], 'children', 'جمع شاذ.'],
  ['Plural of "foot" is:', ['feet', 'foots', 'footes'], 'feet', 'جمع شاذ.'],
  ['Plural of "man" is:', ['men', 'mans', 'menes'], 'men', 'جمع شاذ.'],
  ['Plural of "sheep" is:', ['sheep', 'sheeps', 'sheepes'], 'sheep', 'Sheep لا تتغير.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_A1.push(

L(41, 'المعدود وغير المعدود: some / any / much / many', [
  ['Some', 'بعض'], ['Any', 'أي'], ['Much', 'كثير (غير معدود)'], ['Many', 'كثير (معدود)'],
  ['A lot of', 'الكثير من'], ['Water', 'ماء'], ['Rice', 'أرز'], ['Money', 'مال'],
  ['People', 'أشخاص'], ['Time', 'وقت']
], [
  ['عندي بعض الماء.', 'I have some water.'],
  ['هل لديك أي أطفال؟', 'Do you have any children?'],
  ['ليس لدينا وقت كثير.', 'We don’t have much time.'],
  ['هناك أموال كثيرة.', 'There is a lot of money.'],
  ['كم عدد الطلاب؟', 'How many students are there?']
], [
  ['I have ___ water.', ['some', 'many', 'a'], 'some', 'Some مع غير المعدود في الإثبات.'],
  ['Do you have ___ questions?', ['any', 'some', 'much'], 'any', 'Any في السؤال والنفي.'],
  ['"much" is used with:', ['غير المعدود', 'المعدود', 'الجمع'], 'غير المعدود', 'Much مع غير المعدود.'],
  ['"many" is used with:', ['المعدود', 'غير المعدود', 'المفرد'], 'المعدود', 'Many مع المعدود.']
]),

L(42, 'ظروف التكرار', [
  ['Always', 'دائماً'], ['Usually', 'عادةً'], ['Often', 'غالباً'], ['Sometimes', 'أحياناً'],
  ['Never', 'أبداً'], ['Rarely', 'نادراً'], ['Occasionally', 'من حين لآخر'], ['Every day', 'كل يوم'],
  ['Once', 'مرة'], ['Twice', 'مرتين']
], [
  ['دائماً أستيقظ مبكراً.', 'I always wake up early.'],
  ['عادةً أشرب القهوة.', 'I usually drink coffee.'],
  ['أحياناً أذهب إلى السوق.', 'I sometimes go to the market.'],
  ['لا أذهب أبداً.', 'I never go.'],
  ['أذهب مرتين في الأسبوع.', 'I go twice a week.']
], [
  ['I ___ wake up early.', ['always', 'always to', 'to always'], 'always', 'ظرف التكرار قبل الفعل الأساسي.'],
  ['In the sentence "I never go", what does "never" mean?', ['أبداً', 'دائماً', 'غالباً'], 'أبداً', 'Never تعني أبداً.'],
  ['"always" means:', ['دائماً', 'أبداً', 'أحياناً'], 'دائماً', 'Always تعني دائماً.'],
  ['Position of frequency adverb:', ['قبل الفعل الأساسي', 'بعد الفعل', 'آخر الجملة'], 'قبل الفعل الأساسي', 'يوضع عادةً قبل الفعل الأساسي.']
]),

L(43, 'المقارنة (Comparatives)', [
  ['Taller', 'أطول'], ['Shorter', 'أقصر'], ['Older', 'أكبر'], ['Younger', 'أصغر'],
  ['Bigger', 'أكبر حجماً'], ['Smaller', 'أصغر'], ['Better', 'أفضل'], ['Worse', 'أسوأ'],
  ['Than', 'من'], ['More', 'أكثر']
], [
  ['أخي أطول مني.', 'My brother is taller than me.'],
  ['القاهرة أكبر من أسيوط.', 'Cairo is bigger than Asyut.'],
  ['هذه السيارة أفضل من تلك.', 'This car is better than that one.'],
  ['هو أصغر من أخته.', 'He is younger than his sister.'],
  ['هذا الكتاب أكثر إثارة.', 'This book is more interesting.']
], [
  ['She is ___ than me.', ['taller', 'tall', 'tallest'], 'taller', 'المقارنة: taller + than.'],
  ['This is ___ than that.', ['better', 'good', 'best'], 'better', 'مقارنة good هي better.'],
  ['Comparative of "big":', ['bigger', 'biger', 'more big'], 'bigger', 'نضاعف الحرف الأخير ثم ed.'],
  ['Comparative of "expensive":', ['more expensive', 'expensiver', 'expensivest'], 'more expensive', 'الصفات الطويلة تأخذ more.']
]),

L(44, 'التفضيل (Superlatives)', [
  ['The tallest', 'الأطول'], ['The best', 'الأفضل'], ['The biggest', 'الأكبر'], ['The most beautiful', 'الأجمل'],
  ['The oldest', 'الأقدم'], ['The worst', 'الأسوأ'], ['In the world', 'في العالم'], ['Of all', 'من بين الكل'],
  ['The most', 'الأكثر'], ['The least', 'الأقل']
], [
  ['هو الأطول في الصف.', 'He is the tallest in the class.'],
  ['هذه أفضل سيارة.', 'This is the best car.'],
  ['إنها أجمل مدينة.', 'It is the most beautiful city.'],
  ['القاهرة أكبر مدينة في مصر.', 'Cairo is the biggest city in Egypt.'],
  ['هذا أسوأ فيلم.', 'This is the worst movie.']
], [
  ['She is ___ in the class.', ['the tallest', 'taller', 'tall'], 'the tallest', 'التفضيل: the + tallest.'],
  ['Superlative of "good":', ['the best', 'the goodest', 'better'], 'the best', 'Good → best.'],
  ['Superlative with long adjectives:', ['the most + adj', 'adj + est', 'more + adj'], 'the most + adj', 'الصفات الطويلة: the most.'],
  ['"biggest" is superlative of:', ['big', 'bigger', 'bigly'], 'big', 'Big → bigger → biggest.']
]),

L(45, 'صيغة الأمر (Imperatives)', [
  ['Sit down', 'اجلس'], ['Stand up', 'قف'], ['Open', 'افتح'], ['Close', 'أغلق'],
  ['Come here', 'تعال هنا'], ['Don’t', 'لا'], ['Please', 'من فضلك'], ['Listen', 'استمع'],
  ['Stop', 'توقف'], ['Look', 'انظر']
], [
  ['اجلس من فضلك.', 'Sit down, please.'],
  ['افتح الكتاب.', 'Open the book.'],
  ['لا تتأخر.', 'Don’t be late.'],
  ['استمع إلي.', 'Listen to me.'],
  ['انظر إلى السبورة.', 'Look at the board.']
], [
  ['___ the door.', ['Open', 'Opens', 'Opening'], 'Open', 'الأمر بالفعل الأساسي.'],
  ['___ smoke here.', ['Don’t', 'Not', 'No'], 'Don’t', 'النفي في الأمر: Don’t + فعل.'],
  ['Imperative form of "come":', ['Come', 'Comes', 'Coming'], 'Come', 'الأمر: الفعل الأساسي.'],
  ['Imperatives are used for:', ['الأوامر والطلبات', 'الماضي', 'المستقبل'], 'الأوامر والطلبات', 'صيغة الأمر للأوامر والطلبات.']
]),

L(46, 'ضمائر المفعول (Object Pronouns)', [
  ['Me', 'إياي'], ['You', 'إياك'], ['Him', 'إياه'], ['Her', 'إياها'], ['It', 'إياه / إياها'],
  ['Us', 'إيانا'], ['Them', 'إياهم'], ['Love', 'يحب'], ['Help', 'يساعد'],
  ['See', 'يرى'], ['Know', 'يعرف']
], [
  ['أحبك.', 'I love you.'],
  ['أعرفه.', 'I know him.'],
  ['ساعدهم.', 'Help them.'],
  ['شاهدتها.', 'I saw her.'],
  ['هل يمكنك إرشادي إلى المحطة؟', 'Can you show me the way to the station?']
], [
  ['I love ___ (she).', ['her', 'she', 'hers'], 'her', 'ضمير مفعول she هو her.'],
  ['She helped ___ (I).', ['me', 'I', 'my'], 'me', 'ضمير مفعول I هو me.'],
  ['Object of "he" is:', ['him', 'he', 'his'], 'him', 'He → him.'],
  ['Object of "they" is:', ['them', 'they', 'their'], 'them', 'They → them.']
]),

L(47, 'الملكية بـ ’s', [
  ['Ahmed’s', 'خاص بأحمد'], ['My brother’s', 'خاص بأخي'], ['My mother’s', 'خاص بأمي'],
  ['Sara’s', 'خاص بسارة'], ['House', 'منزل'], ['Car', 'سيارة'], ['Book', 'كتاب'],
  ['Friend', 'صديق'], ['Name', 'اسم'], ['Possessive', 'ملكية']
], [
  ['هذا كتاب أحمد.', 'This is Ahmed’s book.'],
  ['سيارة أمي جديدة.', 'My mother’s car is new.'],
  ['صديق أخي طبيب.', 'My brother’s friend is a doctor.'],
  ['بيت سارة كبير.', 'Sara’s house is big.'],
  ['ما اسم صديقك؟', 'What is your friend’s name?']
], [
  ['This is ___ book.', ['Ahmed’s', 'Ahmed', 'Ahmeds'], 'Ahmed’s', 'نضيف ’s للملكية.'],
  ['___ car is red.', ['Sara’s', 'Sara', 'Saras'], 'Sara’s', 'الملكية: Sara’s.'],
  ['Possessive ’s shows:', ['الملكية', 'الجمع', 'الماضي'], 'الملكية', '’s تدل على الملكية.'],
  ['"my brother’s car" means:', ['سيارة أخي', 'أخي وسيارة', 'سيارة وأخ'], 'سيارة أخي', 'الملكية تعني سيارة أخي.']
]),

L(48, 'أشهر السنة والتواريخ', [
  ['January', 'يناير'], ['February', 'فبراير'], ['March', 'مارس'], ['April', 'أبريل'],
  ['May', 'مايو'], ['June', 'يونيو'], ['July', 'يوليو'], ['August', 'أغسطس'],
  ['September', 'سبتمبر'], ['October', 'أكتوبر'], ['November', 'نوفمبر'], ['December', 'ديسمبر']
], [
  ['عيد ميلادي في مارس.', 'My birthday is in March.'],
  ['الشهر الأول هو يناير.', 'The first month is January.'],
  ['نذهب في يوليو.', 'We go in July.'],
  ['أعيادنا في ديسمبر.', 'Our holidays are in December.'],
  ['ما تاريخ اليوم؟', 'What is the date today?']
], [
  ['First month of the year:', ['January', 'February', 'December'], 'January', 'يناير هو الشهر الأول.'],
  ['"March" is month number:', ['3', '5', '1'], '3', 'مارس هو الشهر الثالث.'],
  ['We use ___ with months.', ['in', 'on', 'at'], 'in', 'نستخدم in مع الأشهر.'],
  ['December is month number:', ['12', '10', '2'], '12', 'ديسمبر هو الشهر الثاني عشر.']
]),

L(49, 'الأرقام الترتيبية', [
  ['First', 'الأول'], ['Second', 'الثاني'], ['Third', 'الثالث'], ['Fourth', 'الرابع'],
  ['Fifth', 'الخامس'], ['Sixth', 'السادس'], ['Seventh', 'السابع'], ['Eighth', 'الثامن'],
  ['Ninth', 'التاسع'], ['Tenth', 'العاشر']
], [
  ['هو الأول في الفصل.', 'He is the first in the class.'],
  ['اليوم الثالث من الأسبوع.', 'It is the third day of the week.'],
  ['أخي الثاني.', 'My brother is the second.'],
  ['الشهر الخامس هو مايو.', 'The fifth month is May.'],
  ['هذا هو العاشر.', 'This is the tenth.']
], [
  ['Ordinal of "one":', ['first', 'oneth', 'one'], 'first', 'One → first.'],
  ['"3rd" is:', ['third', 'thirth', 'threeth'], 'third', '3rd = third.'],
  ['"second" means:', ['الثاني', 'الأول', 'الثالث'], 'الثاني', 'Second تعني الثاني.'],
  ['Ordinal of "five":', ['fifth', 'fiveth', 'five'], 'fifth', 'Five → fifth.']
]),

L(50, 'الساعة بالتفصيل', [
  ['O’clock', 'تمام الساعة'], ['Half past', 'والنصف'], ['Quarter past', 'والربع'],
  ['Quarter to', 'إلا ربعاً'], ['A.M.', 'صباحاً'], ['P.M.', 'مساءً'], ['Noon', 'الظهر'],
  ['Midnight', 'منتصف الليل'], ['Sharp', 'تماماً'], ['About', 'حوالي']
], [
  ['الساعة الثالثة والنصف.', 'It is half past three.'],
  ['الساعة الثالثة والربع.', 'It is quarter past three.'],
  ['الساعة الثالثة وعشر دقائق.', 'It is ten past three.'],
  ['الساعة الرابعة إلا ربعاً.', 'It is quarter to four.'],
  ['الاجتماع في الثانية عشرة ظهراً.', 'The meeting is at twelve noon.']
], [
  ['Half past three =', ['3:30', '3:15', '2:30'], '3:30', 'Half past = والنصف.'],
  ['Quarter to four =', ['3:45', '4:15', '4:45'], '3:45', 'Quarter to = إلا ربعاً.'],
  ['12:00 PM is:', ['noon', 'midnight', 'morning'], 'noon', '12:00 PM = الظهر.'],
  ['Quarter past two =', ['2:15', '2:45', '1:45'], '2:15', 'Quarter past = والربع.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_A1.push(

L(51, 'الأرقام الكبيرة والكميات', [
  ['Hundred', 'مئة'], ['Thousand', 'ألف'], ['Million', 'مليون'], ['Billion', 'مليار'],
  ['Half', 'نصف'], ['Quarter', 'ربع'], ['Pair', 'زوج'], ['Dozen', 'دستة'],
  ['Double', 'ضعف'], ['Single', 'واحد / فردي']
], [
  ['مئة قلم.', 'One hundred pens.'],
  ['ألف شخص.', 'One thousand people.'],
  ['نصف الكعكة.', 'Half the cake.'],
  ['كيلو تفاح.', 'A kilo of apples.'],
  ['اشتريت دستة بيض.', 'I bought a dozen eggs.']
], [
  ['100 =', ['one hundred', 'one thousand', 'ten'], 'one hundred', '100 = one hundred.'],
  ['1,000 =', ['one thousand', 'one hundred', 'one million'], 'one thousand', '1,000 = one thousand.'],
  ['Half of 10 =', ['5', '2', '20'], '5', 'نصف العشرة خمسة.'],
  ['A dozen =', ['12', '10', '20'], '12', 'الدستة 12.']
]),

L(52, 'الاتجاهات', [
  ['Left', 'يسار'], ['Right', 'يمين'], ['Straight', 'مستقيم'], ['Turn', 'انعطف'],
  ['Corner', 'زاوية'], ['Opposite', 'مقابل'], ['Between', 'بين'], ['Near', 'قريب'],
  ['Far', 'بعيد'], ['Cross', 'يعبر']
], [
  ['اذهب إلى اليمين.', 'Go right.'],
  ['استمر مستقيماً.', 'Go straight.'],
  ['المستشفى على اليسار.', 'The hospital is on the left.'],
  ['البنك مقابل المسجد.', 'The bank is opposite the mosque.'],
  ['انعطف عند الزاوية.', 'Turn at the corner.']
], [
  ['Turn ___ at the corner.', ['left', 'in', 'at'], 'left', 'Left تعني يسار.'],
  ['Go ___ ahead.', ['straight', 'right', 'left'], 'straight', 'Straight تعني مستقيم.'],
  ['"opposite" means:', ['مقابل', 'بجانب', 'خلف'], 'مقابل', 'Opposite تعني مقابل.'],
  ['"near" means:', ['قريب', 'بعيد', 'فوق'], 'قريب', 'Near تعني قريب.']
]),

L(53, 'في الفندق', [
  ['Hotel', 'فندق'], ['Room', 'غرفة'], ['Key', 'مفتاح'], ['Check in', 'تسجيل الوصول'],
  ['Check out', 'تسجيل المغادرة'], ['Reception', 'استقبال'], ['Single room', 'غرفة مفردة'],
  ['Double room', 'غرفة مزدوجة'], ['Reservation', 'حجز'], ['Breakfast', 'إفطار']
], [
  ['أريد غرفة مفردة.', 'I would like a single room.'],
  ['لدي حجز.', 'I have a reservation.'],
  ['المفتاح في الاستقبال.', 'The key is at reception.'],
  ['متى الإفطار؟', 'When is breakfast?'],
  ['أريد تسجيل المغادرة.', 'I want to check out.']
], [
  ['"check in" means:', ['تسجيل الوصول', 'تسجيل المغادرة', 'الحجز'], 'تسجيل الوصول', 'Check in = تسجيل الوصول.'],
  ['"reception" means:', ['استقبال', 'غرفة', 'مفتاح'], 'استقبال', 'Reception = استقبال.'],
  ['A room for one person:', ['single room', 'double room', 'big room'], 'single room', 'Single room = غرفة مفردة.'],
  ['"reservation" means:', ['حجز', 'فاتورة', 'مفتاح'], 'حجز', 'Reservation = حجز.']
]),

L(54, 'عند الطبيب', [
  ['Doctor', 'طبيب'], ['Patient', 'مريض'], ['Headache', 'صداع'], ['Fever', 'حمى'], ['Cough', 'سعال'],
  ['Medicine', 'دواء'], ['Prescription', 'وصفة طبية'], ['Pain', 'ألم'], ['Sick', 'مريض'],
  ['Healthy', 'صحي']
], [
  ['أشعر بالصداع.', 'I have a headache.'],
  ['لدي حمى.', 'I have a fever.'],
  ['أحتاج دواء.', 'I need medicine.'],
  ['اشرب الماء وارتاح.', 'Drink water and rest.'],
  ['أين يؤلمك؟', 'Where does it hurt?']
], [
  ['I have a ___.', ['headache', 'doctor', 'medicine'], 'headache', 'Headache = صداع.'],
  ['"prescription" means:', ['وصفة طبية', 'دواء', 'طبيب'], 'وصفة طبية', 'Prescription = وصفة طبية.'],
  ['A ___ examines patients.', ['doctor', 'driver', 'teacher'], 'doctor', 'الطبيب يفحص المرضى.'],
  ['"healthy" means:', ['صحي', 'مريض', 'متعب'], 'صحي', 'Healthy = صحي.']
]),

L(55, 'في المطار', [
  ['Airport', 'مطار'], ['Passport', 'جواز سفر'], ['Luggage', 'أمتعة'], ['Boarding pass', 'بطاقة صعود'],
  ['Gate', 'بوابة'], ['Flight', 'رحلة جوية'], ['Departure', 'مغادرة'], ['Arrival', 'وصول'],
  ['Delay', 'تأخير'], ['Seat', 'مقعد']
], [
  ['أين بوابة الطيران؟', 'Where is the gate?'],
  ['هذه تذكرتي وجواز سفري.', 'This is my ticket and passport.'],
  ['الرحلة متأخرة.', 'The flight is delayed.'],
  ['أين حقيبتي؟', 'Where is my luggage?'],
  ['أحتاج بطاقة الصعود.', 'I need a boarding pass.']
], [
  ['You need a ___ to travel abroad.', ['passport', 'menu', 'bill'], 'passport', 'جواز السفر للسفر.'],
  ['"luggage" means:', ['أمتعة', 'طعام', 'تذكرة'], 'أمتعة', 'Luggage = أمتعة.'],
  ['"delay" means:', ['تأخير', 'وصول', 'مغادرة'], 'تأخير', 'Delay = تأخير.'],
  ['You board a plane at the ___.', ['gate', 'kitchen', 'garden'], 'gate', 'البوابة = gate.']
]),

L(56, 'الإعجاب والتفضيل: love / like / hate + ing', [
  ['Love', 'يحب بشدة'], ['Like', 'يحب'], ['Enjoy', 'يستمتع'], ['Hate', 'يكره'],
  ['Dislike', 'لا يحب'], ['Prefer', 'يفضل'], ['Interested in', 'مهتم بـ'], ['Favourite', 'المفضل'],
  ['Reading', 'القراءة'], ['Swimming', 'السباحة']
], [
  ['أحب القراءة.', 'I love reading.'],
  ['أكره الرياضيات.', 'I hate math.'],
  ['أفضل الشاي.', 'I prefer tea.'],
  ['أنا مهتم بالموسيقى.', 'I am interested in music.'],
  ['ما هو طعامك المفضل؟', 'What is your favourite food?']
], [
  ['After "love/like/hate" we use:', ['V-ing', 'to + V', 'V + ed'], 'V-ing', 'نستخدم الفعل + ing.'],
  ['I enjoy ___.', ['reading', 'read', 'reads'], 'reading', 'Enjoy + V-ing.'],
  ['"prefer" means:', ['يفضل', 'يكره', 'يحب'], 'يفضل', 'Prefer = يفضل.'],
  ['"favourite" means:', ['المفضل', 'المكروه', 'الممل'], 'المفضل', 'Favourite = المفضل.']
]),

L(57, 'الهوايات ووقت الفراغ', [
  ['Hobby', 'هواية'], ['Reading', 'القراءة'], ['Writing', 'الكتابة'], ['Drawing', 'الرسم'],
  ['Painting', 'التلوين'], ['Singing', 'الغناء'], ['Dancing', 'الرقص'], ['Cooking', 'الطبخ'],
  ['Swimming', 'السباحة'], ['Hiking', 'المشي الطويل']
], [
  ['هوايتي القراءة.', 'My hobby is reading.'],
  ['أحب الرسم.', 'I like drawing.'],
  ['أطبخ في وقتي الحر.', 'I cook in my free time.'],
  ['ألعب كرة القدم.', 'I play football.'],
  ['ما هوايتك؟', 'What is your hobby?']
], [
  ['"hobby" means:', ['هواية', 'عمل', 'طعام'], 'هواية', 'Hobby = هواية.'],
  ['A person who paints is interested in:', ['painting', 'cooking', 'singing'], 'painting', 'Painting = التلوين/الرسم.'],
  ['"dancing" means:', ['الرقص', 'الغناء', 'السباحة'], 'الرقص', 'Dancing = الرقص.'],
  ['Free time activity:', ['hobby', 'work', 'school'], 'hobby', 'الهواية نشاط وقت الفراغ.']
]),

L(58, 'الرياضة', [
  ['Football', 'كرة القدم'], ['Basketball', 'كرة السلة'], ['Tennis', 'التنس'], ['Swimming', 'السباحة'],
  ['Running', 'الجري'], ['Cycling', 'ركوب الدراجة'], ['Team', 'فريق'], ['Player', 'لاعب'],
  ['Match', 'مباراة'], ['Coach', 'مدرب']
], [
  ['أحب كرة القدم.', 'I love football.'],
  ['هو لاعب ممتاز.', 'He is an excellent player.'],
  ['نلعب التنس.', 'We play tennis.'],
  ['المباراة اليوم.', 'The match is today.'],
  ['المدرب في الملعب.', 'The coach is at the field.']
], [
  ['A person who plays sport:', ['player', 'coach', 'referee'], 'player', 'Player = لاعب.'],
  ['A group of players:', ['team', 'match', 'ball'], 'team', 'Team = فريق.'],
  ['"match" means:', ['مباراة', 'مدرب', 'لاعب'], 'مباراة', 'Match = مباراة.'],
  ['A person who trains players:', ['coach', 'player', 'fan'], 'coach', 'Coach = مدرب.']
]),

L(59, 'التكنولوجيا والهواتف', [
  ['Phone', 'هاتف'], ['Computer', 'حاسوب'], ['Internet', 'إنترنت'], ['Email', 'بريد إلكتروني'],
  ['Message', 'رسالة'], ['Call', 'مكالمة'], ['Camera', 'كاميرا'], ['Screen', 'شاشة'],
  ['Battery', 'بطارية'], ['Charge', 'يشحن']
], [
  ['هاتفي ميت (نفدت بطاريته).', 'My phone is dead.'],
  ['أحتاج للاتصال.', 'I need to call.'],
  ['الإنترنت بطيء.', 'The internet is slow.'],
  ['أنا أرسل رسالة.', 'I am sending a message.'],
  ['أحتاج لشحن هاتفي.', 'I need to charge my phone.']
], [
  ['"battery" means:', ['بطارية', 'شاشة', 'كاميرا'], 'بطارية', 'Battery = بطارية.'],
  ['To give power to a phone:', ['charge', 'call', 'send'], 'charge', 'Charge = يشحن.'],
  ['"screen" means:', ['شاشة', 'بطارية', 'رسالة'], 'شاشة', 'Screen = شاشة.'],
  ['A written message sent online:', ['email', 'battery', 'screen'], 'email', 'Email = بريد إلكتروني.']
]),

L(60, 'الأفلام والترفيه', [
  ['Movie', 'فيلم'], ['Cinema', 'سينما'], ['Theatre', 'مسرح'], ['Actor', 'ممثل'],
  ['Actress', 'ممثلة'], ['Film', 'فيلم'], ['Watch', 'يشاهد'], ['Funny', 'مضحك'],
  ['Boring', 'ممل'], ['Interesting', 'ممتع / مثير للاهتمام']
], [
  ['أحب الأفلام.', 'I love movies.'],
  ['الفيلم ممتع.', 'The movie is interesting.'],
  ['دعنا نذهب إلى السينما.', 'Let’s go to the cinema.'],
  ['هذا المسلسل ممل.', 'This series is boring.'],
  ['من هو ممثلك المفضل؟', 'Who is your favourite actor?']
], [
  ['We watch a movie at the ___.', ['cinema', 'kitchen', 'market'], 'cinema', 'السينما = cinema.'],
  ['"boring" means:', ['ممل', 'ممتع', 'مضحك'], 'ممل', 'Boring = ممل.'],
  ['A female actor:', ['actress', 'actor', 'player'], 'actress', 'Actress = ممثلة.'],
  ['"interesting" means:', ['مثير للاهتمام', 'ممل', 'غريب'], 'مثير للاهتمام', 'Interesting = مثير للاهتمام.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_A1.push(

L(61, 'المشاعر والأحاسيس', [
  ['Happy', 'سعيد'], ['Sad', 'حزين'], ['Angry', 'غاضب'], ['Tired', 'متعب'], ['Hungry', 'جائع'],
  ['Thirsty', 'عطشان'], ['Bored', 'مملول'], ['Excited', 'متحمس'], ['Afraid', 'خائف'],
  ['Surprised', 'متفاجئ']
], [
  ['أنا سعيد.', 'I am happy.'],
  ['هي حزينة.', 'She is sad.'],
  ['هم متعبون.', 'They are tired.'],
  ['أشعر بالبرد.', 'I am cold.'],
  ['لماذا أنت غاضب؟', 'Why are you angry?']
], [
  ['I feel ___.', ['sad', 'sadness', 'sadly'], 'sad', 'نستخدم الصفة بعد feel.'],
  ['"afraid" means:', ['خائف', 'سعيد', 'غاضب'], 'خائف', 'Afraid = خائف.'],
  ['"excited" means:', ['متحمس', 'متعب', 'حزين'], 'متحمس', 'Excited = متحمس.'],
  ['Opposite of happy:', ['sad', 'glad', 'angry'], 'sad', 'Sad عكس happy.']
]),

L(62, 'صفات الشخصية', [
  ['Friendly', 'ودود'], ['Kind', 'لطيف'], ['Funny', 'مضحك'], ['Smart', 'ذكي'], ['Shy', 'خجول'],
  ['Confident', 'واثق'], ['Patient', 'صبور'], ['Generous', 'كريم'], ['Honest', 'صادق'],
  ['Lazy', 'كسول']
], [
  ['صديقي ودود.', 'My friend is friendly.'],
  ['هي ذكية.', 'She is smart.'],
  ['هو خجول.', 'He is shy.'],
  ['معلمتي صبورة.', 'My teacher is patient.'],
  ['أخي كسول.', 'My brother is lazy.']
], [
  ['A person who tells the truth is ___.', ['honest', 'lazy', 'shy'], 'honest', 'Honest = صادق.'],
  ['A person who shares with others is ___.', ['generous', 'lazy', 'shy'], 'generous', 'Generous = كريم.'],
  ['"patient" means:', ['صبور', 'غاضب', 'ممل'], 'صبور', 'Patient = صبور.'],
  ['Opposite of hardworking:', ['lazy', 'smart', 'kind'], 'lazy', 'Lazy = كسول.']
]),

L(63, 'وصف المظهر', [
  ['Tall', 'طويل'], ['Short', 'قصير'], ['Thin', 'نحيف'], ['Fat', 'سمين'], ['Young', 'شاب'],
  ['Old', 'كبير'], ['Beautiful', 'جميل'], ['Handsome', 'وسيم'], ['Curly hair', 'شعر مجعد'],
  ['Straight hair', 'شعر مستقيم']
], [
  ['أختي طويلة.', 'My sister is tall.'],
  ['صديقتي جميلة.', 'My friend is beautiful.'],
  ['جدي كبير السن.', 'My grandfather is old.'],
  ['شعري مجعد.', 'My hair is curly.'],
  ['هو وسيم.', 'He is handsome.']
], [
  ['My hair is ___.', ['curly', 'curls', 'curling'], 'curly', 'Curly = مجعد.'],
  ['A man who looks good is ___.', ['handsome', 'beautiful', 'ugly'], 'handsome', 'Handsome = وسيم.'],
  ['Opposite of thin:', ['fat', 'tall', 'short'], 'fat', 'Fat = سمين.'],
  ['"short" means:', ['قصير', 'طويل', 'نحيف'], 'قصير', 'Short = قصير.']
]),

L(64, 'وصف الأشياء', [
  ['Big', 'كبير'], ['Small', 'صغير'], ['New', 'جديد'], ['Old', 'قديم'], ['Heavy', 'ثقيل'],
  ['Light', 'خفيف'], ['Expensive', 'غالي'], ['Cheap', 'رخيص'], ['Beautiful', 'جميل'],
  ['Ugly', 'قبيح']
], [
  ['هذا كتاب جديد.', 'This is a new book.'],
  ['الحقيبة ثقيلة.', 'The bag is heavy.'],
  ['السيارة غالية.', 'The car is expensive.'],
  ['البيت جميل.', 'The house is beautiful.'],
  ['الهاتف خفيف.', 'The phone is light.']
], [
  ['The bag is very ___. I can’t carry it.', ['heavy', 'light', 'cheap'], 'heavy', 'Heavy = ثقيل.'],
  ['Opposite of new:', ['old', 'big', 'small'], 'old', 'Old = قديم.'],
  ['"cheap" means:', ['رخيص', 'غالي', 'ثقيل'], 'رخيص', 'Cheap = رخيص.'],
  ['Opposite of beautiful:', ['ugly', 'nice', 'good'], 'ugly', 'Ugly = قبيح.']
]),

L(65, 'وصف الأماكن', [
  ['Busy', 'مزدحم'], ['Quiet', 'هادئ'], ['Noisy', 'صاخب'], ['Clean', 'نظيف'], ['Dirty', 'متسخ'],
  ['Crowded', 'مزدحم'], ['Peaceful', 'هادئ / مسالم'], ['Modern', 'حديث'], ['Beautiful', 'جميل'],
  ['Old', 'قديم']
], [
  ['المدينة مزدحمة.', 'The city is busy.'],
  ['الحديقة هادئة.', 'The park is quiet.'],
  ['الشارع نظيف.', 'The street is clean.'],
  ['السوق صاخب.', 'The market is noisy.'],
  ['المنزل حديث.', 'The house is modern.']
], [
  ['A place with many people:', ['crowded', 'quiet', 'clean'], 'crowded', 'Crowded = مزدحم.'],
  ['Opposite of noisy:', ['quiet', 'busy', 'clean'], 'quiet', 'Quiet = هادئ.'],
  ['"dirty" means:', ['متسخ', 'نظيف', 'حديث'], 'متسخ', 'Dirty = متسخ.'],
  ['Opposite of modern:', ['old', 'new', 'clean'], 'old', 'Old = قديم.']
]),

L(66, 'أدوات الربط', [
  ['And', 'و'], ['But', 'لكن'], ['Or', 'أو'], ['Because', 'لأن'], ['So', 'لذلك'],
  ['Also', 'أيضاً'], ['Too', 'أيضاً'], ['However', 'لكن'], ['Although', 'رغم أن'],
  ['If', 'إذا']
], [
  ['أحب الشاي والقهوة.', 'I like tea and coffee.'],
  ['هو ذكي لكنه خجول.', 'He is smart but shy.'],
  ['أنا متعب لأنني عملت.', 'I am tired because I worked.'],
  ['أذهب أو أبقى.', 'I go or stay.'],
  ['إذا أمطرت، سنبقى.', 'If it rains, we will stay.']
], [
  ['I am tired ___ I worked.', ['because', 'but', 'or'], 'because', 'Because = لأن.'],
  ['He is smart ___ shy.', ['but', 'and', 'or'], 'but', 'But = لكن.'],
  ['"so" means:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'So = لذلك.'],
  ['"although" means:', ['رغم أن', 'بسبب', 'أيضاً'], 'رغم أن', 'Although = رغم أن.']
]),

L(67, 'الطلبات المهذبة', [
  ['Could you', 'هل يمكنك'], ['Would you', 'هل تود'], ['Can you', 'هل تستطيع'],
  ['Please', 'من فضلك'], ['May I', 'هل يمكنني'], ['Excuse me', 'عذراً'],
  ['Sorry', 'آسف'], ['Pardon', 'عذراً'], ['Kindly', 'بلطف'], ['Thank you', 'شكراً']
], [
  ['هل يمكنك مساعدتي؟', 'Could you help me?'],
  ['هل تمانع فتح النافذة؟', 'Would you mind opening the window?'],
  ['هل يمكنني الدخول؟', 'May I come in?'],
  ['من فضلك، أعطني الماء.', 'Please, give me water.'],
  ['عذراً، أين الحمام؟', 'Excuse me, where is the bathroom?']
], [
  ['___ I come in?', ['May', 'Do', 'Am'], 'May', 'May I = هل يمكنني.'],
  ['___ you help me, please?', ['Could', 'Are', 'Is'], 'Could', 'Could you = طلب مهذب.'],
  ['A polite way to say "I’m sorry":', ['Excuse me', 'Hey', 'No'], 'Excuse me', 'Excuse me أسلوب مهذب.'],
  ['"Please" means:', ['من فضلك', 'شكراً', 'عذراً'], 'من فضلك', 'Please = من فضلك.']
]),

L(68, 'الدعوات والعروض', [
  ['Would you like', 'هل تود'], ['Let’s', 'دعنا'], ['How about', 'ما رأيك في'], ['Invite', 'يدعو'],
  ['Party', 'حفلة'], ['Free', 'متفرغ'], ['Join', 'ينضم'], ['Together', 'معاً'], ['Offer', 'عرض'],
  ['Accept', 'يقبل']
], [
  ['هل تود الحضور؟', 'Would you like to come?'],
  ['دعنا نذهب.', 'Let’s go.'],
  ['ما رأيك في فيلم؟', 'How about a movie?'],
  ['انضم إلينا.', 'Join us.'],
  ['أنا متفرغ غداً.', 'I am free tomorrow.']
], [
  ['___ go to the park.', ['Let’s', 'Let', 'We'], 'Let’s', 'Let’s = دعنا.'],
  ['Would you like ___ come?', ['to', 'for', 'at'], 'to', 'Would you like to + فعل.'],
  ['"join" means:', ['ينضم', 'يدعو', 'يقبل'], 'ينضم', 'Join = ينضم.'],
  ['"free" means:', ['متفرغ', 'مشغول', 'سعيد'], 'متفرغ', 'Free = متفرغ.']
]),

L(69, 'الاعتذار', [
  ['Sorry', 'آسف'], ['Apologize', 'يعتذر'], ['Forgive me', 'سامحني'], ['My mistake', 'خطئي'],
  ['No problem', 'لا مشكلة'], ['It’s okay', 'لا بأس'], ['Don’t worry', 'لا تقلق'],
  ['Excuse me', 'عذراً'], ['Late', 'متأخر'], ['Fault', 'خطأ']
], [
  ['أنا آسف.', 'I am sorry.'],
  ['أعتذر عن التأخير.', 'I apologize for being late.'],
  ['لا مشكلة.', 'No problem.'],
  ['لا تقلق.', 'Don’t worry.'],
  ['هذا خطئي.', 'It’s my mistake.']
], [
  ['I ___ for being late.', ['apologize', 'sorry', 'excuse'], 'apologize', 'Apologize = يعتذر.'],
  ['"No problem" means:', ['لا مشكلة', 'شكراً', 'آسف'], 'لا مشكلة', 'No problem = لا مشكلة.'],
  ['A response to an apology:', ['It’s okay', 'Thank you', 'Hello'], 'It’s okay', 'It’s okay = لا بأس.'],
  ['"forgive me" means:', ['سامحني', 'شكراً', 'من فضلك'], 'سامحني', 'Forgive me = سامحني.']
]),

L(70, 'شراء الملابس', [
  ['Size', 'مقاس'], ['Small', 'صغير'], ['Medium', 'متوسط'], ['Large', 'كبير'],
  ['Try on', 'يقيس'], ['Fitting room', 'غرفة القياس'], ['Fit', 'يناسب'], ['Suit', 'يلائم'],
  ['Style', 'نمط'], ['Fashion', 'موضة']
], [
  ['ما مقاسك؟', 'What is your size?'],
  ['هل يمكنني تجربته؟', 'Can I try it on?'],
  ['هذا كبير جداً.', 'This is too big.'],
  ['إنه يناسبني.', 'It fits me.'],
  ['أين غرفة القياس؟', 'Where is the fitting room?']
], [
  ['Can I ___ it on?', ['try', 'fit', 'suit'], 'try', 'Try on = يقيس.'],
  ['What is your ___?', ['size', 'fit', 'style'], 'size', 'Size = مقاس.'],
  ['"It fits me" means:', ['يناسبني', 'كبير', 'صغير'], 'يناسبني', 'Fits = يناسب.'],
  ['A room to try clothes:', ['fitting room', 'bedroom', 'kitchen'], 'fitting room', 'Fitting room = غرفة القياس.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_A1.push(

L(71, 'المال والدفع', [
  ['Pay', 'يدفع'], ['Cash', 'نقد'], ['Credit card', 'بطاقة ائتمان'], ['Change', 'الباقي'],
  ['Receipt', 'إيصال'], ['Cost', 'تكلفة'], ['Price', 'سعر'], ['Discount', 'خصم'],
  ['Free', 'مجاني'], ['Total', 'الإجمالي']
], [
  ['كم السعر؟', 'How much is the price?'],
  ['هل يمكنني الدفع بالبطاقة؟', 'Can I pay by card?'],
  ['أعطني الإيصال.', 'Give me the receipt.'],
  ['هل هناك خصم؟', 'Is there a discount?'],
  ['الإجمالي عشرة دولارات.', 'The total is ten dollars.']
], [
  ['Can I ___ by card?', ['pay', 'paid', 'paying'], 'pay', 'بعد can نستخدم الفعل الأساسي.'],
  ['"receipt" means:', ['إيصال', 'سعر', 'خصم'], 'إيصال', 'Receipt = إيصال.'],
  ['"discount" means:', ['خصم', 'دفع', 'سعر'], 'خصم', 'Discount = خصم.'],
  ['"change" here means:', ['الباقي', 'تغيير', 'تبديل'], 'الباقي', 'Change = الباقي من النقود.']
]),

L(72, 'الطبخ والطعام', [
  ['Cook', 'يطبخ'], ['Boil', 'يغلي'], ['Fry', 'يقلي'], ['Bake', 'يخبز'], ['Cut', 'يقطع'],
  ['Mix', 'يخلط'], ['Add', 'يضيف'], ['Recipe', 'وصفة'], ['Ingredient', 'مكون'],
  ['Taste', 'يتذوق']
], [
  ['أطبخ العشاء.', 'I cook dinner.'],
  ['أضف الملح.', 'Add salt.'],
  ['اخلط المكونات.', 'Mix the ingredients.'],
  ['هذا لذيذ.', 'This tastes delicious.'],
  ['ما هي وصفة الكعكة؟', 'What is the cake recipe?']
], [
  ['___ salt to the soup.', ['Add', 'Cut', 'Mix'], 'Add', 'Add = يضيف.'],
  ['"boil" means:', ['يغلي', 'يقلي', 'يخبز'], 'يغلي', 'Boil = يغلي.'],
  ['"ingredient" means:', ['مكون', 'وصفة', 'طبق'], 'مكون', 'Ingredient = مكون.'],
  ['To cook in an oven:', ['bake', 'boil', 'fry'], 'bake', 'Bake = يخبز.']
]),

L(73, 'العادات الصحية', [
  ['Exercise', 'يمارس الرياضة'], ['Sleep', 'ينام'], ['Eat healthy', 'يأكل صحياً'], ['Drink water', 'يشرب الماء'],
  ['Walk', 'يمشي'], ['Rest', 'يرتاح'], ['Smoke', 'يدخن'], ['Vegetables', 'خضروات'],
  ['Fruits', 'فواكه'], ['Sugar', 'سكر']
], [
  ['أنام ثماني ساعات.', 'I sleep eight hours.'],
  ['آكل الفواكه.', 'I eat fruits.'],
  ['أتمشى يومياً.', 'I walk every day.'],
  ['لا أدخن.', 'I don’t smoke.'],
  ['أشرب الماء كثيراً.', 'I drink a lot of water.']
], [
  ['I ___ every day to stay fit.', ['exercise', 'smoke', 'sleep'], 'exercise', 'Exercise = يمارس الرياضة.'],
  ['Smoking is bad. So, don’t ___.', ['smoke', 'walk', 'rest'], 'smoke', 'لا تدخن = don’t smoke.'],
  ['"vegetables" means:', ['خضروات', 'فواكه', 'لحوم'], 'خضروات', 'Vegetables = خضروات.'],
  ['To stay healthy you should:', ['sleep well', 'smoke', 'eat sugar'], 'sleep well', 'النوم الجيد صحي.']
]),

L(74, 'المواد الدراسية', [
  ['Math', 'الرياضيات'], ['Science', 'العلوم'], ['English', 'الإنجليزية'], ['Arabic', 'العربية'],
  ['History', 'التاريخ'], ['Geography', 'الجغرافيا'], ['Art', 'الفن'], ['Music', 'الموسيقى'],
  ['PE', 'التربية البدنية'], ['Computer', 'الحاسوب']
], [
  ['أحب الرياضيات.', 'I like math.'],
  ['الإنجليزية مفيدة.', 'English is useful.'],
  ['التاريخ ممتع.', 'History is interesting.'],
  ['ندرس الفن.', 'We study art.'],
  ['ما هو درسك المفضل؟', 'What is your favourite subject?']
], [
  ['We study numbers in ___.', ['math', 'art', 'music'], 'math', 'Math = الرياضيات.'],
  ['"history" means:', ['التاريخ', 'الجغرافيا', 'الفن'], 'التاريخ', 'History = التاريخ.'],
  ['We sing in ___ class.', ['music', 'math', 'science'], 'music', 'Music = الموسيقى.'],
  ['"subject" means:', ['مادة دراسية', 'مدرسة', 'كتاب'], 'مادة دراسية', 'Subject = مادة دراسية.']
]),

L(75, 'العمل وجدول اليوم', [
  ['Meeting', 'اجتماع'], ['Boss', 'مدير'], ['Colleague', 'زميل'], ['Office', 'مكتب'],
  ['Deadline', 'موعد نهائي'], ['Project', 'مشروع'], ['Lunch break', 'استراحة الغداء'],
  ['Schedule', 'جدول'], ['Task', 'مهمة'], ['Report', 'تقرير']
], [
  ['لدي اجتماع.', 'I have a meeting.'],
  ['المدير في المكتب.', 'The boss is in the office.'],
  ['موعدي في الثالثة.', 'My appointment is at three.'],
  ['استراحة الغداء الساعة الواحدة.', 'Lunch break is at one.'],
  ['أحتاج لكتابة تقرير.', 'I need to write a report.']
], [
  ['My ___ is at 10 AM.', ['meeting', 'lunch', 'report'], 'meeting', 'Meeting = اجتماع.'],
  ['A person you work with:', ['colleague', 'boss', 'teacher'], 'colleague', 'Colleague = زميل.'],
  ['"deadline" means:', ['موعد نهائي', 'استراحة', 'مهمة'], 'موعد نهائي', 'Deadline = موعد نهائي.'],
  ['"schedule" means:', ['جدول', 'مكتب', 'تقرير'], 'جدول', 'Schedule = جدول.']
]),

L(76, 'السفر والعطلات', [
  ['Holiday', 'عطلة'], ['Vacation', 'إجازة'], ['Trip', 'رحلة'], ['Tour', 'جولة'],
  ['Guide', 'مرشد'], ['Sightseeing', 'مشاهدة المعالم'], ['Beach', 'شاطئ'], ['Mountains', 'جبال'],
  ['Souvenir', 'تذكار'], ['Camera', 'كاميرا']
], [
  ['أنا في عطلة.', 'I am on holiday.'],
  ['السفر ممتع.', 'Travel is fun.'],
  ['نذهب إلى الشاطئ.', 'We go to the beach.'],
  ['هذه صورة تذكارية.', 'This is a souvenir photo.'],
  ['أين المرشد السياحي؟', 'Where is the tour guide?']
], [
  ['We swim at the ___.', ['beach', 'mountains', 'office'], 'beach', 'Beach = شاطئ.'],
  ['"souvenir" means:', ['تذكار', 'شاطئ', 'رحلة'], 'تذكار', 'Souvenir = تذكار.'],
  ['A person who shows tourists around:', ['guide', 'boss', 'player'], 'guide', 'Guide = مرشد.'],
  ['"sightseeing" means:', ['مشاهدة المعالم', 'النوم', 'الطبخ'], 'مشاهدة المعالم', 'Sightseeing = مشاهدة المعالم.']
]),

L(77, 'الطقس والنشرة الجوية', [
  ['Forecast', 'توقعات الجو'], ['Degree', 'درجة'], ['Temperature', 'درجة الحرارة'], ['Rain', 'مطر'],
  ['Snow', 'ثلج'], ['Sun', 'شمس'], ['Wind', 'رياح'], ['Storm', 'عاصفة'],
  ['Cloudy', 'غائم'], ['Hot', 'حار']
], [
  ['الجو حار اليوم.', 'The weather is hot today.'],
  ['ستمطر غداً.', 'It will rain tomorrow.'],
  ['درجة الحرارة ثلاثون.', 'The temperature is thirty degrees.'],
  ['هناك عاصفة قادمة.', 'There is a storm coming.'],
  ['غالباً ما تمطر في الشتاء.', 'It often rains in winter.']
], [
  ['The ___ will rain tomorrow.', ['forecast', 'degree', 'sun'], 'forecast', 'Forecast = توقعات الجو.'],
  ['"temperature" means:', ['درجة الحرارة', 'مطر', 'رياح'], 'درجة الحرارة', 'Temperature = درجة الحرارة.'],
  ['Water falls from the sky as ___.', ['rain', 'wind', 'sun'], 'rain', 'Rain = مطر.'],
  ['"storm" means:', ['عاصفة', 'شمس', 'ثلج'], 'عاصفة', 'Storm = عاصفة.']
]),

L(78, 'الاحتفالات والأعياد', [
  ['Birthday', 'عيد ميلاد'], ['Wedding', 'حفل زفاف'], ['Party', 'حفلة'], ['Cake', 'كعكة'],
  ['Gift', 'هدية'], ['Celebrate', 'يحتفل'], ['Guests', 'ضيوف'], ['Invitation', 'دعوة'],
  ['Candle', 'شمعة'], ['Happy', 'سعيد']
], [
  ['عيد ميلادي اليوم.', 'My birthday is today.'],
  ['حفلة رائعة.', 'It is a great party.'],
  ['هذه هدية.', 'This is a gift.'],
  ['نحتفل معاً.', 'We celebrate together.'],
  ['شكراً على الدعوة.', 'Thank you for the invitation.']
], [
  ['We celebrate a birthday with a ___.', ['cake', 'book', 'car'], 'cake', 'Cake = كعكة.'],
  ['"gift" means:', ['هدية', 'دعوة', 'كعكة'], 'هدية', 'Gift = هدية.'],
  ['"wedding" means:', ['زفاف', 'عيد ميلاد', 'حفلة'], 'زفاف', 'Wedding = زفاف.'],
  ['People who come to a party:', ['guests', 'bosses', 'players'], 'guests', 'Guests = ضيوف.']
]),

L(79, 'العائلة الممتدة والعلاقات', [
  ['Grandfather', 'جد'], ['Grandmother', 'جدة'], ['Uncle', 'عم / خال'], ['Aunt', 'عمة / خالة'],
  ['Cousin', 'ابن عم / خال'], ['Nephew', 'ابن أخ / أخت'], ['Niece', 'ابنة أخ / أخت'],
  ['Husband', 'زوج'], ['Wife', 'زوجة'], ['Married', 'متزوج']
], [
  ['جدتي متقدمة في السن.', 'My grandmother is elderly.'],
  ['عمي في السوق.', 'My uncle is at the market.'],
  ['عمتي طالبة جامعية.', 'My aunt is a university student.'],
  ['هي متزوجة.', 'She is married.'],
  ['زوجها طبيب.', 'Her husband is a doctor.']
], [
  ['My father’s brother is my ___.', ['uncle', 'cousin', 'nephew'], 'uncle', 'Uncle = عم.'],
  ['My mother’s sister is my ___.', ['aunt', 'uncle', 'niece'], 'aunt', 'Aunt = خالة.'],
  ['A man who is married is a ___.', ['husband', 'wife', 'cousin'], 'husband', 'Husband = زوج.'],
  ['"cousin" means:', ['ابن عم/خال', 'جد', 'زوج'], 'ابن عم/خال', 'Cousin = ابن عم/خال.']
]),

L(80, 'المعلومات الشخصية', [
  ['Name', 'اسم'], ['Age', 'عمر'], ['Address', 'عنوان'], ['Phone number', 'رقم الهاتف'],
  ['Email', 'بريد إلكتروني'], ['Nationality', 'جنسية'], ['Married', 'متزوج'], ['Single', 'أعزب'],
  ['Occupation', 'مهنة'], ['City', 'مدينة']
], [
  ['ما اسم عائلتك؟', 'What is your family name?'],
  ['عمري 25 سنة.', 'I am 25 years old.'],
  ['بلدتي هي بورتسودان.', 'My hometown is Port Sudan.'],
  ['رقم هاتفي هو 123456.', 'My phone number is 123456.'],
  ['يدرس ابن عمي في الجامعة.', 'My cousin studies at university.']
], [
  ['At a registration desk, “What is your ___?” asks for your name:', ['name', 'address', 'age'], 'name', 'Name = اسم.'],
  ['My ___ is 20.', ['age', 'name', 'address'], 'age', 'Age = عمر.'],
  ['"occupation" means:', ['مهنة', 'عمر', 'مدينة'], 'مهنة', 'Occupation = مهنة.'],
  ['A person who is not married is ___.', ['single', 'married', 'old'], 'single', 'Single = أعزب.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_A1.push(

L(81, 'الإجابات القصيرة', [
  ['Yes', 'نعم'], ['No', 'لا'], ['Do', 'فعل مساعد'], ['Does', 'فعل مساعد'],
  ['Am', 'أكون'], ['Is', 'يكون'], ['Are', 'يكونون'], ['Can', 'يستطيع'],
  ['Have', 'يملك'], ['Will', 'سوف']
], [
  ['هل تحب القهوة؟ نعم، أحبها.', 'Do you like coffee? Yes, I do.'],
  ['هل هي معلمة؟ لا، ليست كذلك.', 'Is she a teacher? No, she isn’t.'],
  ['هل تستطيع السباحة؟ نعم، أستطيع.', 'Can you swim? Yes, I can.'],
  ['هل لديك سيارة؟ لا، ليس لدي.', 'Do you have a car? No, I don’t.']
], [
  ['Do you like tea? ___, I do.', ['Yes', 'No', 'Not'], 'Yes', 'إجابة إيجابية قصيرة.'],
  ['Is he a doctor? No, he ___.', ['isn’t', 'aren’t', 'don’t'], 'isn’t', 'النفي مع is = isn’t.'],
  ['Can she swim? Yes, she ___.', ['can', 'does', 'is'], 'can', 'Yes, she can.'],
  ['Short answers start with:', ['Yes / No', 'What / Who', 'How / Why'], 'Yes / No', 'الإجابات القصيرة تبدأ بـ Yes/No.']
]),

L(82, 'مراجعة أدوات الاستفهام', [
  ['What', 'ماذا / ما'], ['Where', 'أين'], ['Who', 'من'], ['When', 'متى'], ['Why', 'لماذا'],
  ['How', 'كيف'], ['Which', 'أي'], ['Whose', 'لمن'], ['How much', 'كم (سعر)'],
  ['How many', 'كم (عدد)']
], [
  ['ما هذا؟', 'What is this?'],
  ['في أي مدينة تسكن؟', 'Which city do you live in?'],
  ['من هو؟', 'Who is he?'],
  ['كم عمرك؟', 'How old are you?'],
  ['لماذا أنت حزين؟', 'Why are you sad?']
], [
  ['___ is this? It is a book.', ['What', 'Where', 'Who'], 'What', 'What = ماذا.'],
  ['___ do you live? In Cairo.', ['Where', 'When', 'Why'], 'Where', 'Where = أين.'],
  ['___ are you crying? Because I’m sad.', ['Why', 'Where', 'How'], 'Why', 'Why = لماذا.'],
  ['___ much is this bag?', ['How', 'What', 'Where'], 'How', 'How much للسعر.']
]),

L(83, 'أسئلة نعم/لا', [
  ['Do', 'هل (فعل)'], ['Does', 'هل (مع he/she/it)'], ['Am', 'هل أنا'], ['Is', 'هل هو/هي'],
  ['Are', 'هل أنت/نحن/هم'], ['Can', 'هل يستطيع'], ['Have', 'هل يملك'], ['Has', 'هل يملك (مفرد غائب)'],
  ['Will', 'هل سوف'], ['Was', 'هل كان']
], [
  ['هل تعرف أحمد؟', 'Do you know Ahmed?'],
  ['هل هي هنا؟', 'Is she here?'],
  ['هل تستطيع الطهي؟', 'Can you cook?'],
  ['هل لديك وقت؟', 'Do you have time?'],
  ['هل ستأتي غداً؟', 'Will you come tomorrow?']
], [
  ['___ you like tea?', ['Do', 'Does', 'Is'], 'Do', 'مع you نستخدم Do.'],
  ['___ she like coffee?', ['Does', 'Do', 'Is'], 'Does', 'مع she نستخدم Does.'],
  ['Yes/No questions begin with:', ['فعل مساعد', 'اسم', 'ظرف'], 'فعل مساعد', 'تبدأ بالفعل المساعد.'],
  ['___ you swim?', ['Can', 'Is', 'Do'], 'Can', 'Can you swim? سؤال قدرة.']
]),

L(84, 'حروف جر الزمن', [
  ['In', 'في (شهر/سنة/فترة)'], ['On', 'في (يوم/تاريخ)'], ['At', 'في (ساعة/لحظة)'],
  ['Before', 'قبل'], ['After', 'بعد'], ['During', 'خلال'], ['Until', 'حتى'],
  ['Since', 'منذ'], ['For', 'لمدة'], ['From', 'من']
], [
  ['في الصباح.', 'In the morning.'],
  ['يوم الجمعة.', 'On Friday.'],
  ['الساعة الثالثة.', 'At three o’clock.'],
  ['قبل الغداء.', 'Before lunch.'],
  ['بعد المدرسة.', 'After school.']
], [
  ['I will see you ___ Friday.', ['on', 'in', 'at'], 'on', 'On مع أيام الأسبوع.'],
  ['We meet ___ 5 PM.', ['at', 'on', 'in'], 'at', 'At مع الساعة.'],
  ['It is hot ___ summer.', ['in', 'on', 'at'], 'in', 'In مع الفصول.'],
  ['___ the meeting, we had lunch.', ['After', 'At', 'In'], 'After', 'After = بعد.']
]),

L(85, 'مراجعة حروف جر المكان', [
  ['In', 'في'], ['On', 'على'], ['At', 'عند'], ['Under', 'تحت'], ['Over', 'فوق'],
  ['Behind', 'خلف'], ['In front of', 'أمام'], ['Between', 'بين'], ['Among', 'بين (أكثر من 2)'],
  ['Near', 'قريب من']
], [
  ['المفاتيح على الطاولة.', 'The keys are on the table.'],
  ['الكلب تحت الكرسي.', 'The dog is under the chair.'],
  ['أنا في المنزل.', 'I am at home.'],
  ['البنك بين المدرسة والمستشفى.', 'The bank is between the school and the hospital.'],
  ['الحافلة أمام المدرسة.', 'The bus is in front of the school.']
], [
  ['The pen is ___ the desk.', ['on', 'in', 'under'], 'on', 'On = على.'],
  ['I am ___ home.', ['at', 'in', 'on'], 'at', 'At home تعبير ثابت.'],
  ['She is standing ___ the door.', ['behind', 'in', 'at'], 'behind', 'Behind = خلف.'],
  ['Between is used with:', ['شيئين', 'ثلاثة', 'واحد'], 'شيئين', 'Between بين شيئين.']
]),

L(86, 'ظروف الكيفية', [
  ['Quickly', 'بسرعة'], ['Slowly', 'ببطء'], ['Carefully', 'بحذر'], ['Loudly', 'بصوت عالٍ'],
  ['Quietly', 'بهدوء'], ['Well', 'بشكل جيد'], ['Badly', 'بشكل سيئ'], ['Easily', 'بسهولة'],
  ['Hard', 'بجد'], ['Fast', 'سريعاً']
], [
  ['هو يعمل بسرعة.', 'He works quickly.'],
  ['هي تدرس بجد.', 'She studies hard.'],
  ['اقرأ ببطء.', 'Read slowly.'],
  ['تحدث بهدوء.', 'Speak quietly.'],
  ['هو يتحدث الإنجليزية بشكل جيد.', 'He speaks English well.']
], [
  ['He runs ___.', ['quickly', 'quick', 'quickness'], 'quickly', 'Quickly = بسرعة.'],
  ['She sings ___.', ['beautifully', 'beautiful', 'beauty'], 'beautifully', 'Beautifully = بشكل جميل.'],
  ['"well" is the adverb of:', ['good', 'wellness', 'better'], 'good', 'Well ظرف good.'],
  ['"slowly" means:', ['ببطء', 'بسرعة', 'بهدوء'], 'ببطء', 'Slowly = ببطء.']
]),

L(87, 'الفرق بين like و would like', [
  ['Like', 'يحب (عام)'], ['Would like', 'يود (محدد)'], ['Love', 'يحب بشدة'], ['Enjoy', 'يستمتع'],
  ['Prefer', 'يفضل'], ['Want', 'يريد'], ['Would prefer', 'يفضل (مهذب)'], ['Tea', 'شاي'],
  ['Coffee', 'قهوة'], ['Juice', 'عصير']
], [
  ['أحب القهوة.', 'I like coffee.'],
  ['أود قهوة.', 'I would like a coffee.'],
  ['هل تود الجلوس؟', 'Would you like to sit?'],
  ['هو يفضل الشاي الأخضر.', 'He prefers green tea.'],
  ['أريد بعض الماء.', 'I want some water.']
], [
  ['I ___ some water now.', ['would like', 'like', 'love'], 'would like', 'Would like = يود (محدد).'],
  ['I ___ tea very much.', ['like', 'would like', 'am like'], 'like', 'Like = يحب عام.'],
  ['"Would like" is more:', ['مهذب', 'وقح', 'غاضب'], 'مهذب', 'Would like أكثر تهذيباً.'],
  ['After "would like" we use:', ['to + V', 'V-ing', 'V + s'], 'to + V', 'Would like to + فعل.']
]),

L(88, 'too / very / really', [
  ['Too', 'أكثر من اللازم'], ['Very', 'جداً'], ['Really', 'حقاً'], ['So', 'جداً / لذلك'],
  ['Quite', 'إلى حد ما'], ['Enough', 'كفاية'], ['Much', 'كثير'], ['A little', 'قليلاً'],
  ['Extremely', 'للغاية'], ['Fairly', 'إلى حد ما']
], [
  ['هذا الحذاء كبير جداً.', 'These shoes are too big.'],
  ['أنا متعب جداً.', 'I am very tired.'],
  ['الفيلم ممتع حقاً.', 'The movie is really interesting.'],
  ['هذا صعب جداً.', 'This is so difficult.'],
  ['هذا جيد بما يكفي.', 'This is good enough.']
], [
  ['The coffee is ___ hot to drink.', ['too', 'very', 'really'], 'too', 'Too + صفة = أكثر من اللازم.'],
  ['I am ___ happy today.', ['very', 'too', 'enough'], 'very', 'Very = جداً (إيجابي).'],
  ['"really" means:', ['حقاً', 'أيضاً', 'فقط'], 'حقاً', 'Really = حقاً.'],
  ['Opposite of "too":', ['enough', 'very', 'much'], 'enough', 'Enough = كفاية.']
]),

L(89, 'مراجعة some / any / much / many', [
  ['Some', 'بعض'], ['Any', 'أي'], ['Much', 'كثير (غير معدود)'], ['Many', 'كثير (معدود)'],
  ['A lot of', 'الكثير من'], ['Few', 'قليل (معدود)'], ['Little', 'قليل (غير معدود)'],
  ['All', 'كل'], ['None', 'لا شيء'], ['Enough', 'كفاية']
], [
  ['يوجد بعض الماء في الزجاجة.', 'There is some water in the bottle.'],
  ['ليس لدي أطفال.', 'I don’t have any children.'],
  ['كم من الوقت؟', 'How much time?'],
  ['كثير من الناس.', 'A lot of people.'],
  ['قليل من المال.', 'A little money.']
], [
  ['I have ___ money.', ['some', 'many', 'a'], 'some', 'Some مع غير المعدود.'],
  ['Do you have ___ brothers?', ['any', 'some', 'much'], 'any', 'Any في السؤال.'],
  ['"few" is used with:', ['المعدود', 'غير المعدود', 'كلاهما'], 'المعدود', 'Few مع المعدود.'],
  ['"a lot of" is used with:', ['الاثنين', 'المعدود فقط', 'غير المعدود فقط'], 'الاثنين', 'A lot of مع الاثنين.']
]),

L(90, 'الأفعال الناقصة: must / have to', [
  ['Must', 'يجب'], ['Mustn’t', 'يجب ألا'], ['Have to', 'يجب (إلزام)'], ['Has to', 'يجب (مع مفرد)'],
  ['Don’t have to', 'لا يجب (غير لازم)'], ['Should', 'ينبغي'], ['Shouldn’t', 'لا ينبغي'],
  ['Need to', 'يحتاج أن'], ['Allowed', 'مسموح'], ['Forbidden', 'ممنوع']
], [
  ['يجب أن أذهب.', 'I must go.'],
  ['لا يجب أن تدخن هنا.', 'You mustn’t smoke here.'],
  ['عليّ العمل اليوم.', 'I have to work today.'],
  ['هي عليها الدراسة.', 'She has to study.'],
  ['يجب أن ترتاح.', 'You should rest.']
], [
  ['You ___ not smoke here.', ['must', 'have', 'should'], 'must', 'Must not = ممنوع.'],
  ['She ___ to study today.', ['has', 'have', 'is'], 'has', 'Has to مع she.'],
  ['"should" is used for:', ['النصيحة', 'الأمر القوي', 'الطلب'], 'النصيحة', 'Should للنصيحة.'],
  ['"don’t have to" means:', ['غير لازم', 'ممنوع', 'يجب'], 'غير لازم', 'Don’t have to = غير لازم.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_A1.push(

L(91, 'مراجعة: الأزمنة الحاضرة', [
  ['Simple present', 'المضارع البسيط'], ['Present continuous', 'المضارع المستمر'],
  ['Always', 'دائماً'], ['Now', 'الآن'], ['Every day', 'كل يوم'], ['At the moment', 'في هذه اللحظة'],
  ['Usually', 'عادةً'], ['Currently', 'حالياً'], ['Today', 'اليوم'], ['Tonight', 'الليلة']
], [
  ['أعمل كل يوم.', 'I work every day.'],
  ['أنا أعمل الآن.', 'I am working now.'],
  ['دائماً أشرب القهوة.', 'I always drink coffee.'],
  ['أدرس الإنجليزية حالياً.', 'I am studying English currently.'],
  ['هي تلعب التنس الآن.', 'She is playing tennis now.']
], [
  ['I ___ English every day.', ['study', 'am studying', 'studied'], 'study', 'عادة يومية = simple present.'],
  ['She ___ TV now.', ['is watching', 'watches', 'watch'], 'is watching', 'الآن = present continuous.'],
  ['Simple present is used for:', ['العادات', 'الآن', 'الماضي'], 'العادات', 'للعادات والروتين.'],
  ['Present continuous is used for:', ['الآن', 'كل يوم', 'أمس'], 'الآن', 'للأحداث الحالية.']
]),

L(92, 'مراجعة: الماضي والمستقبل', [
  ['Past simple', 'الماضي البسيط'], ['Was', 'كان'], ['Were', 'كانوا'], ['Went', 'ذهب'],
  ['Going to', 'سوف'], ['Will', 'سوف'], ['Yesterday', 'أمس'], ['Tomorrow', 'غداً'],
  ['Last week', 'الأسبوع الماضي'], ['Next week', 'الأسبوع القادم']
], [
  ['ذهبت أمس.', 'I went yesterday.'],
  ['سأذهب غداً.', 'I will go tomorrow.'],
  ['كنت طالباً.', 'I was a student.'],
  ['سأدرس.', 'I am going to study.'],
  ['الأسبوع الماضي زرت جدي.', 'Last week I visited my grandfather.']
], [
  ['I ___ to the market yesterday.', ['went', 'go', 'will go'], 'went', 'Yesterday = past simple.'],
  ['I ___ travel tomorrow.', ['will', 'was', 'am'], 'will', 'Tomorrow = will + فعل.'],
  ['Past of "is":', ['was', 'were', 'be'], 'was', 'Is → was.'],
  ['Future of "I play":', ['I will play', 'I played', 'I play'], 'I will play', 'المستقبل: will + فعل.']
]),

L(93, 'مراجعة: تكوين الأسئلة', [
  ['Do', 'هل (فعل)'], ['Does', 'هل (مع مفرد)'], ['Did', 'هل (ماضٍ)'], ['Am', 'هل أنا'],
  ['Is', 'هل هو/هي'], ['Are', 'هل أنتم/هم'], ['Was', 'هل كان'], ['Were', 'هل كانوا'],
  ['Wh-words', 'أدوات الاستفهام'], ['Auxiliary', 'فعل مساعد']
], [
  ['هل سبق أن قابلت أحمد؟', 'Have you met Ahmed?'],
  ['أين ذهبت؟', 'Where did you go?'],
  ['متى ستأتي؟', 'When will you come?'],
  ['لماذا تأخرت؟', 'Why were you late?'],
  ['هل هي في المنزل؟', 'Is she at home?']
], [
  ['___ you like tea?', ['Do', 'Does', 'Did'], 'Do', 'مع you: Do.'],
  ['___ she go yesterday?', ['Did', 'Does', 'Do'], 'Did', 'مع yesterday: Did.'],
  ['Wh-questions start with:', ['أداة استفهام', 'فعل', 'اسم'], 'أداة استفهام', 'تبدأ بأداة استفهام.'],
  ['Yes/No questions start with:', ['فعل مساعد', 'اسم', 'ظرف'], 'فعل مساعد', 'تبدأ بفعل مساعد.']
]),

L(94, 'الأرقام والكميات', [
  ['One', 'واحد'], ['Ten', 'عشرة'], ['Twenty', 'عشرون'], ['Hundred', 'مئة'], ['Thousand', 'ألف'],
  ['Half', 'نصف'], ['Quarter', 'ربع'], ['Double', 'ضعف'], ['Pair', 'زوج'],
  ['Dozen', 'دستة']
], [
  ['يحتوي الصندوق على مئة قلم.', 'The box contains one hundred pencils.'],
  ['يتسع الملعب لألف شخص.', 'The stadium holds one thousand people.'],
  ['أكلت نصف الشطيرة.', 'I ate half the sandwich.'],
  ['نحتاج إلى كيلو من البطاطس.', 'We need a kilo of potatoes.'],
  ['اشترت هي دستة برتقال.', 'She bought a dozen oranges.']
], [
  ['Write the number 100 in words:', ['one hundred', 'one thousand', 'ten'], 'one hundred', '100 = one hundred.'],
  ['Which words represent 1,000?', ['one thousand', 'one hundred', 'one million'], 'one thousand', '1,000 = one thousand.'],
  ['What is the result of dividing 10 by 2?', ['5', '2', '20'], '5', 'نصف العشرة خمسة.'],
  ['How many items are in a dozen?', ['12', '10', '20'], '12', 'الدستة 12.']
]),

L(95, 'ظروف الزمن والتعبيرات الزمنية', [
  ['Today', 'اليوم'], ['Yesterday', 'أمس'], ['Tomorrow', 'غداً'], ['Now', 'الآن'], ['Then', 'ثم'],
  ['Soon', 'قريباً'], ['Already', 'بالفعل'], ['Still', 'لا يزال'], ['Yet', 'بعد'],
  ['Ever', 'أبداً (للسؤال)']
], [
  ['اليوم هو الخميس.', 'Today is Thursday.'],
  ['أمس ذهبت إلى المتحف.', 'Yesterday I went to the museum.'],
  ['غداً سأدرس.', 'Tomorrow I will study.'],
  ['أنا مشغول الآن.', 'I am busy now.'],
  ['هل انتهيت بعد؟', 'Have you finished yet?']
], [
  ['I saw him ___.', ['yesterday', 'tomorrow', 'now'], 'yesterday', 'Yesterday = أمس.'],
  ['I will go ___.', ['tomorrow', 'yesterday', 'last week'], 'tomorrow', 'Tomorrow = غداً.'],
  ['"soon" means:', ['قريباً', 'أمس', 'الآن'], 'قريباً', 'Soon = قريباً.'],
  ['"already" means:', ['بالفعل', 'بعد', 'أبداً'], 'بالفعل', 'Already = بالفعل.']
]),

L(96, 'الروتين اليومي الموسع', [
  ['Wake up', 'يستيقظ'], ['Brush', 'يفرش أسنانه'], ['Shower', 'يستحم'], ['Dress', 'يرتدي'],
  ['Breakfast', 'إفطار'], ['Work', 'عمل'], ['Lunch', 'غداء'], ['Dinner', 'عشاء'],
  ['Relax', 'يسترخي'], ['Sleep', 'ينام']
], [
  ['أستيقظ في السابعة.', 'I wake up at seven.'],
  ['أستحم.', 'I take a shower.'],
  ['أرتدي ملابسي.', 'I get dressed.'],
  ['أتناول الإفطار.', 'I eat breakfast.'],
  ['يفتح المتجر أبوابه في الثامنة.', 'The shop opens at eight.']
], [
  ['First, I ___ up at 7.', ['wake', 'woke', 'waking'], 'wake', 'Wake up = يستيقظ.'],
  ['Then I eat ___.', ['breakfast', 'lunch', 'dinner'], 'breakfast', 'Breakfast = إفطار.'],
  ['"relax" means:', ['يسترخي', 'يعمل', 'ينام'], 'يسترخي', 'Relax = يسترخي.'],
  ['At night I ___.', ['sleep', 'wake', 'work'], 'sleep', 'Sleep = ينام.']
]),

L(97, 'أنشطة نهاية الأسبوع', [
  ['Relax', 'يسترخي'], ['Visit', 'يزور'], ['Invite', 'يدعو'], ['Go out', 'يخرج'],
  ['Cook', 'يطبخ'], ['Watch', 'يشاهد'], ['Play', 'يلعب'], ['Read', 'يقرأ'],
  ['Rest', 'يرتاح'], ['Enjoy', 'يستمتع']
], [
  ['في عطلة نهاية الأسبوع أرتاح.', 'On the weekend, I relax.'],
  ['أزور عائلتي.', 'I visit my family.'],
  ['نشاهد فيلماً.', 'We watch a movie.'],
  ['نطبخ معاً.', 'We cook together.'],
  ['أستمتع بالوقت مع أصدقائي.', 'I enjoy time with my friends.']
], [
  ['I ___ my family on weekends.', ['visit', 'visits', 'visiting'], 'visit', 'مع I نستخدم الفعل الأساسي.'],
  ['We ___ TV together.', ['watch', 'watches', 'watching'], 'watch', 'مع we نستخدم الفعل الأساسي.'],
  ['In a weekend plan, “relax” means:', ['يسترخي', 'يعمل', 'ينام'], 'يسترخي', 'Relax = يسترخي.'],
  ['"go out" means:', ['يخرج', 'يدخل', 'ينام'], 'يخرج', 'Go out = يخرج.']
]),

L(98, 'عمل الخطط والترتيبات', [
  ['Plan', 'خطة'], ['Arrange', 'يرتب'], ['Meet', 'يلتقي'], ['Shall', 'هل (للعرض)'],
  ['Let’s', 'دعنا'], ['Would', 'هل (مهذب)'], ['Invite', 'يدعو'], ['Confirm', 'يؤكد'],
  ['Cancel', 'يلغي'], ['Postpone', 'يؤجل']
], [
  ['دعنا نلتقي غداً.', 'Let’s meet tomorrow.'],
  ['هل تود الذهاب؟', 'Would you like to go?'],
  ['سنلتقي الساعة 5.', 'We will meet at 5.'],
  ['ألغيت الموعد.', 'I canceled the appointment.'],
  ['تم تأجيل الاجتماع.', 'The meeting was postponed.']
], [
  ['___ meet at 5 PM.', ['Let’s', 'Let', 'We'], 'Let’s', 'Let’s = دعنا.'],
  ['"cancel" means:', ['يلغي', 'يؤكد', 'يؤجل'], 'يلغي', 'Cancel = يلغي.'],
  ['"postpone" means:', ['يؤجل', 'يلغي', 'يؤكد'], 'يؤجل', 'Postpone = يؤجل.'],
  ['"confirm" means:', ['يؤكد', 'يلغي', 'يدعو'], 'يؤكد', 'Confirm = يؤكد.']
]),

L(99, 'المحادثات الهاتفية', [
  ['Call', 'مكالمة'], ['Ring', 'يرن'], ['Answer', 'يرد'], ['Hold on', 'انتظر'],
  ['Hang up', 'يغلق الخط'], ['Message', 'رسالة'], ['Voicemail', 'بريد صوتي'], ['Dial', 'يتصل'],
  ['Busy', 'مشغول'], ['Break up', 'ينقطع']
], [
  ['مرحباً، من معي؟', 'Hello, who is calling?'],
  ['لحظة من فضلك.', 'Hold on, please.'],
  ['سأعاود الاتصال.', 'I will call back.'],
  ['الخط مشغول.', 'The line is busy.'],
  ['سأترك رسالة.', 'I will leave a message.']
], [
  ['___ on, please.', ['Hold', 'Hang', 'Dial'], 'Hold', 'Hold on = انتظر.'],
  ['"hang up" means:', ['يغلق الخط', 'يرد', 'يتصل'], 'يغلق الخط', 'Hang up = يغلق الخط.'],
  ['"busy" here means:', ['مشغول', 'سعيد', 'جاهز'], 'مشغول', 'Busy = مشغول.'],
  ['To make a call:', ['dial', 'hang up', 'hold'], 'dial', 'Dial = يتصل.']
]),

L(100, 'مراجعة نهائية شاملة', [
  ['Hello', 'مرحباً'], ['Thank you', 'شكراً'], ['Please', 'من فضلك'], ['Family', 'عائلة'],
  ['Food', 'طعام'], ['Work', 'عمل'], ['Time', 'وقت'], ['Happy', 'سعيد'],
  ['Beautiful', 'جميل'], ['Goodbye', 'مع السلامة']
], [
  ['مرحباً، اسمي علي.', 'Hello, my name is Ali.'],
  ['أنا من السودان وأعيش في الخرطوم.', 'I am from Sudan and I live in Khartoum.'],
  ['أعمل في مكتب وأحب القراءة.', 'I work in an office and I love reading.'],
  ['أستيقظ في السادسة كل صباح.', 'I wake up at six every morning.'],
  ['مع السلامة، شكراً لك.', 'Goodbye, thank you.']
], [
  ['My name ___ Ahmed.', ['is', 'are', 'am'], 'is', 'My name is… صيغة ثابتة.'],
  ['I ___ from Sudan.', ['am', 'is', 'are'], 'am', 'I am from… صيغة ثابتة.'],
  ['I ___ reading.', ['love', 'loves', 'loving'], 'love', 'مع I نستخدم الفعل الأساسي.'],
  ['How do you say "مع السلامة"?', ['Goodbye', 'Hello', 'Please'], 'Goodbye', 'Goodbye = مع السلامة.']
])

);

/* ===== فحص السلامة ===== */
(function validateA1() {
  const lessons = window.LESSONS_A1;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'a1-' + String(index + 1).padStart(2, '0');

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
        !Array.isArray(item) ||
        item.length !== 4 ||
        !Array.isArray(item[1]) ||
        !item[1].includes(item[2])
      ) {
        errors.push('سؤال أو إجابة غير صحيحة في: ' + lesson.id);
      }
    });
  });

  if (errors.length) {
    console.error('A1 validation errors:', errors);
  } else {
    console.log('A1 loaded successfully: 100 lessons.');
  }
})();

})(); 