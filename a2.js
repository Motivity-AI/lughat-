(function () {
'use strict';

window.LESSONS_A2 = [];

const L = (n, t, w, s, c) => ({
  id: 'a2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_A2.push(

L(1, 'الماضي المستمر', [
  ['Was doing', 'كان يفعل'], ['Were doing', 'كانوا يفعلون'], ['While', 'بينما'], ['When', 'عندما'],
  ['At that time', 'في ذلك الوقت'], ['Yesterday at 5', 'أمس الساعة 5'], ['Sleeping', 'نائم'], ['Studying', 'يدرس']
], [
  ['كنت أدرس عندما اتصلت.', 'I was studying when you called.'],
  ['كانوا يلعبون في الحديقة.', 'They were playing in the garden.'],
  ['بينما كنت أطبخ رنّ الهاتف.', 'While I was cooking, the phone rang.'],
  ['ماذا كنت تفعل في ذلك الوقت؟', 'What were you doing at that time?']
], [
  ['I ___ TV when he came.', ['was watching', 'watched', 'watch'], 'was watching', 'حدث مستمر في الماضي = was + V-ing.'],
  ['They ___ football yesterday at 5.', ['were playing', 'played', 'play'], 'were playing', 'مع they نستخدم were + V-ing.'],
  ['Past continuous describes:', ['حدث مستمر في الماضي', 'عادة', 'مستقبل'], 'حدث مستمر في الماضي', 'يعبر عن حدث مستمر في الماضي.'],
  ['"While" is usually followed by:', ['الماضي المستمر', 'المضارع', 'المستقبل'], 'الماضي المستمر', 'While + ماضٍ مستمر عادة.']
]),

L(2, 'الماضي المستمر مقابل الماضي البسيط', [
  ['While', 'بينما'], ['When', 'عندما'], ['Interrupted', 'قاطع'], ['Started', 'بدأ'],
  ['Rang', 'رنّ'], ['Walking', 'يمشي'], ['Meeting', 'يلتقي'], ['Suddenly', 'فجأة']
], [
  ['بينما كنت أمشي، بدأت تمطر.', 'While I was walking, it started to rain.'],
  ['عندما وصلت، كانوا يتعشون.', 'When I arrived, they were having dinner.'],
  ['كنت أستحم عندما رنّ الهاتف.', 'I was taking a shower when the phone rang.'],
  ['ماذا حدث بينما كنت نائماً؟', 'What happened while you were sleeping?']
], [
  ['While I ___ dinner, she called.', ['was cooking', 'cooked', 'cook'], 'was cooking', 'While + ماضٍ مستمر.'],
  ['When he arrived, I ___ TV.', ['was watching', 'watched', 'watch'], 'was watching', 'الحدث المستمر = was + V-ing.'],
  ['The shorter action is usually in:', ['الماضي البسيط', 'الماضي المستمر', 'المضارع'], 'الماضي البسيط', 'الحدث القاطع في الماضي البسيط.'],
  ['"Suddenly" often introduces:', ['الحدث القاطع', 'حدث مستمر', 'عادة'], 'الحدث القاطع', 'Suddenly للحدث المفاجئ.']
]),

L(3, 'المضارع التام: ever / never', [
  ['Ever', 'أبداً (للسؤال)'], ['Never', 'أبداً (للنفي)'], ['Been to', 'زار'], ['Eaten', 'أكل'],
  ['Seen', 'رأى'], ['Tried', 'جرّب'], ['Before', 'من قبل'], ['Have you ever', 'هل سبق لك']
], [
  ['هل زرت لندن من قبل؟', 'Have you ever been to London?'],
  ['لم أكل السوشي من قبل.', 'I have never eaten sushi.'],
  ['هل جرّبت السباحة؟', 'Have you ever tried swimming?'],
  ['لم أرَ هذا الفيلم من قبل.', 'I have never seen this movie before.']
], [
  ['Have you ___ been to Paris?', ['ever', 'never', 'yet'], 'ever', 'Ever في السؤال.'],
  ['I have ___ eaten sushi.', ['never', 'ever', 'just'], 'never', 'Never في النفي.'],
  ['"ever" is used in:', ['الأسئلة', 'الإثبات فقط', 'النفي فقط'], 'الأسئلة', 'Ever في الأسئلة.'],
  ['Structure of present perfect:', ['have/has + V3', 'have + V-ing', 'was + V3'], 'have/has + V3', 'المضارع التام: have/has + التصريف الثالث.']
]),

L(4, 'المضارع التام: just / already / yet', [
  ['Just', 'للتو'], ['Already', 'بالفعل'], ['Yet', 'بعد (في النفي والسؤال)'], ['Recently', 'مؤخراً'],
  ['Lately', 'حديثاً'], ['Still', 'لا يزال'], ['Finished', 'انتهى'], ['Arrived', 'وصل']
], [
  ['وصلتُ للتو.', 'I have just arrived.'],
  ['انتهيت من واجبي بالفعل.', 'I have already finished my homework.'],
  ['لم ينتهِ بعد.', 'He hasn’t finished yet.'],
  ['هل وصلت بعد؟', 'Have you arrived yet?']
], [
  ['I have ___ finished.', ['just', 'yet', 'ever'], 'just', 'Just = للتو.'],
  ['She has ___ eaten.', ['already', 'yet', 'ever'], 'already', 'Already في الإثبات.'],
  ['___ you finished yet?', ['Have', 'Has', 'Did'], 'Have', 'مع you: Have.'],
  ['"yet" is used in:', ['النفي والسؤال', 'الإثبات فقط', 'الأمر'], 'النفي والسؤال', 'Yet في النفي والسؤال.']
]),

L(5, 'المضارع التام: for / since', [
  ['For', 'لمدة'], ['Since', 'منذ'], ['Years', 'سنوات'], ['Months', 'أشهر'],
  ['Ago', 'مضى'], ['Known', 'عرف'], ['Lived', 'عاش'], ['Worked', 'عمل']
], [
  ['أعيش هنا منذ 2010.', 'I have lived here since 2010.'],
  ['أعمل هناك لمدة خمس سنوات.', 'I have worked there for five years.'],
  ['أعرفه منذ الطفولة.', 'I have known him since childhood.'],
  ['هل تعيش هنا منذ وقت طويل؟', 'Have you lived here for a long time?']
], [
  ['I have lived here ___ 2015.', ['since', 'for', 'ago'], 'since', 'Since مع نقطة زمنية.'],
  ['She has worked here ___ 3 years.', ['for', 'since', 'ago'], 'for', 'For مع فترة زمنية.'],
  ['"for" is used with:', ['فترة زمنية', 'نقطة زمنية', 'تاريخ'], 'فترة زمنية', 'For + فترة زمنية.'],
  ['"since" is used with:', ['نقطة زمنية', 'فترة', 'عدد'], 'نقطة زمنية', 'Since + نقطة بداية.']
]),

L(6, 'المضارع التام مقابل الماضي البسيط', [
  ['Just', 'للتو'], ['Yesterday', 'أمس'], ['Last year', 'العام الماضي'], ['Ever', 'أبداً'],
  ['Never', 'أبداً'], ['Recently', 'مؤخراً'], ['Ago', 'مضى'], ['Experience', 'خبرة']
], [
  ['زرت لندن العام الماضي.', 'I visited London last year.'],
  ['لقد زرت لندن مرتين.', 'I have visited London twice.'],
  ['أكلت منذ ساعة.', 'I ate an hour ago.'],
  ['هل أكلت منذ قليل؟', 'Have you eaten recently?']
], [
  ['I ___ London last year.', ['visited', 'have visited', 'visit'], 'visited', 'زمن محدد في الماضي → past simple.'],
  ['I ___ London twice.', ['have visited', 'visited', 'visit'], 'have visited', 'تجربة غير محددة → present perfect.'],
  ['Present perfect is used with:', ['وقت غير محدد', 'yesterday', 'last week'], 'وقت غير محدد', 'مع وقت غير محدد.'],
  ['Past simple is used with:', ['وقت محدد في الماضي', 'ever', 'never'], 'وقت محدد في الماضي', 'مع وقت محدد.']
]),

L(7, 'المستقبل مع will', [
  ['Will', 'سوف'], ['Won’t', 'لن'], ['Predict', 'يتوقع'], ['Promise', 'يعد'],
  ['Offer', 'عرض'], ['Decision', 'قرار'], ['Think', 'يعتقد'], ['Probably', 'ربما']
], [
  ['سأساعدك.', 'I will help you.'],
  ['أعتقد أنها ستمطر.', 'I think it will rain.'],
  ['لن أتأخر.', 'I won’t be late.'],
  ['هل ستأتي غداً؟', 'Will you come tomorrow?']
], [
  ['I ___ help you.', ['will', 'am', 'do'], 'will', 'Will + فعل أساسي.'],
  ['She ___ come.', ['won’t', 'isn’t', 'doesn’t'], 'won’t', 'النفي: will not / won’t.'],
  ['Will is used for:', ['قرارات وقائية', 'خطط مرتبة', 'عادة'], 'قرارات وقائية', 'Will للقرارات الفورية والتوقعات.'],
  ['"will" is followed by:', ['فعل أساسي', 'فعل + ing', 'to + فعل'], 'فعل أساسي', 'Will + V.']
]),

L(8, 'المستقبل مع going to', [
  ['Going to', 'سوف (خطة)'], ['Plan', 'خطة'], ['Intention', 'نية'], ['Evidence', 'دليل'],
  ['Clouds', 'غيوم'], ['Book', 'يحجز'], ['Tomorrow', 'غداً'], ['Next week', 'الأسبوع القادم']
], [
  ['سأسافر غداً.', 'I am going to travel tomorrow.'],
  ['انظر إلى الغيوم؛ ستمطر.', 'Look at the clouds; it’s going to rain.'],
  ['هم سيشترون سيارة.', 'They are going to buy a car.'],
  ['ماذا ستفعل في الصيف؟', 'What are you going to do in summer?']
], [
  ['I ___ visit my aunt tomorrow.', ['am going to', 'will go', 'go'], 'am going to', 'خطة مستقبلية = going to.'],
  ['Look at those clouds! It ___ rain.', ['is going to', 'will', 'is'], 'is going to', 'دليل حالي → going to.'],
  ['Going to is used for:', ['الخطط والنيات', 'قرارات فورية', 'عادة'], 'الخطط والنيات', 'Going to للخطط.'],
  ['Structure:', ['am/is/are + going to + V', 'will + V-ing', 'V + ing'], 'am/is/are + going to + V', 'be going to + فعل.']
]),

L(9, 'المستقبل مع المضارع المستمر (الترتيبات)', [
  ['Meeting', 'اجتماع'], ['Arrangement', 'ترتيب'], ['Appointment', 'موعد'], ['Tomorrow', 'غداً'],
  ['Tonight', 'الليلة'], ['Next week', 'الأسبوع القادم'], ['Flight', 'رحلة'], ['Dinner', 'عشاء']
], [
  ['ألتقي أحمد غداً.', 'I am meeting Ahmed tomorrow.'],
  ['نحن نتناول العشاء الليلة.', 'We are having dinner tonight.'],
  ['موعدي عند الطبيب غداً.', 'I am seeing the doctor tomorrow.'],
  ['ماذا تفعل غداً مساءً؟', 'What are you doing tomorrow evening?']
], [
  ['I ___ my friend tomorrow.', ['am meeting', 'meet', 'will meet'], 'am meeting', 'ترتيب مؤكد → present continuous.'],
  ['We ___ dinner tonight.', ['are having', 'have', 'had'], 'are having', 'ترتيب مسبق.'],
  ['Present continuous for future shows:', ['ترتيبات مؤكدة', 'توقعات', 'قرار فوري'], 'ترتيبات مؤكدة', 'ترتيبات مؤكدة.'],
  ['We usually use future time words like:', ['tomorrow / next week', 'yesterday', 'ago'], 'tomorrow / next week', 'كلمات زمن المستقبل.']
]),

L(10, 'الشرط الأول (First Conditional)', [
  ['If', 'إذا'], ['Will', 'سوف'], ['Unless', 'ما لم'], ['Rain', 'مطر'],
  ['Pass', 'ينجح'], ['Exam', 'اختبار'], ['Hurry', 'يسرع'], ['Late', 'متأخر']
], [
  ['إذا أمطرت، سنبقى في المنزل.', 'If it rains, we will stay at home.'],
  ['إذا درست، ستنجح.', 'If you study, you will pass.'],
  ['إن لم نسرع، سنتأخر.', 'Unless we hurry, we will be late.'],
  ['ماذا ستفعل إذا فزت؟', 'What will you do if you win?']
], [
  ['If it ___ tomorrow, we will stay.', ['rains', 'will rain', 'rained'], 'rains', 'بعد if نستخدم المضارع البسيط.'],
  ['If you study, you ___ pass.', ['will', 'would', 'are'], 'will', 'النتيجة بـ will.'],
  ['First conditional structure:', ['If + present, will + V', 'If + past, would + V', 'If + future, will'], 'If + present, will + V', 'If + مضارع، will + فعل.'],
  ['"Unless" means:', ['إذا لم', 'إذا', 'لأن'], 'إذا لم', 'Unless = if not.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_A2.push(

L(11, 'الشرط الصفري (Zero Conditional)', [
  ['If', 'إذا / عندما'], ['Water', 'ماء'], ['Boil', 'يغلي'], ['Freeze', 'يتجمد'],
  ['Ice', 'جليد'], ['Cause', 'يسبب'], ['Result', 'نتيجة'], ['Always', 'دائماً']
], [
  ['إذا غلى الماء، يتبخر.', 'If water boils, it evaporates.'],
  ['إذا تجمد الماء، يصبح جليداً.', 'If water freezes, it becomes ice.'],
  ['إذا لم أنم جيداً، أشعر بالتعب.', 'If I don’t sleep well, I feel tired.'],
  ['ماذا يحدث إذا سخّنت الجليد؟', 'What happens if you heat ice?']
], [
  ['If you heat ice, it ___.', ['melts', 'will melt', 'melted'], 'melts', 'حقيقة عامة = مضارع بسيط في الجملتين.'],
  ['Zero conditional structure:', ['If + present, present', 'If + past, would', 'If + future, will'], 'If + present, present', 'مضارع في الجملتين.'],
  ['Zero conditional expresses:', ['حقائق عامة', 'احتمالات', 'أوامر'], 'حقائق عامة', 'للحقائق العامة.'],
  ['"If" here means:', ['عندما / كلما', 'ربما', 'لو'], 'عندما / كلما', 'If هنا = when.']
]),

L(12, 'الشرط الثاني (Second Conditional)', [
  ['Would', 'سوف / كان سـ'], ['Could', 'كان يستطيع'], ['Were', 'كان'], ['Rich', 'غني'],
  ['Imagine', 'يتخيل'], ['Wish', 'يتمنى'], ['Dream', 'يحلم'], ['Win', 'يفوز']
], [
  ['إذا كنت غنياً، سأسافر حول العالم.', 'If I were rich, I would travel the world.'],
  ['إذا درست أكثر، ستنجح.', 'If you studied more, you would pass.'],
  ['ماذا ستفعل إذا فزت باليانصيب؟', 'What would you do if you won the lottery?'],
  ['أتمنى لو كنت طائراً.', 'I wish I were a bird.']
], [
  ['If I ___ you, I would apologize.', ['were', 'am', 'will be'], 'were', 'Second conditional: if + past, would + V.'],
  ['If I had money, I ___ travel.', ['would', 'will', 'am'], 'would', 'النتيجة: would + V.'],
  ['Second conditional expresses:', ['مواقف غير واقعية', 'حقائق', 'خطط'], 'مواقف غير واقعية', 'مواقف خيالية.'],
  ['We often use "were" instead of:', ['was', 'is', 'will be'], 'was', 'Were مع all persons.']
]),

L(13, 'الأفعال الناقصة: should / shouldn’t', [
  ['Should', 'ينبغي'], ['Shouldn’t', 'لا ينبغي'], ['Advice', 'نصيحة'], ['Rest', 'يرتاح'],
  ['Doctor', 'طبيب'], ['Healthy', 'صحي'], ['Smoke', 'يدخن'], ['Sleep', 'ينام']
], [
  ['يجب أن ترتاح.', 'You should rest.'],
  ['لا ينبغي أن تدخن.', 'You shouldn’t smoke.'],
  ['ينبغي أن تأكل أكثر.', 'You should eat more.'],
  ['ماذا تنصحني أن أفعل؟', 'What should I do?']
], [
  ['You ___ see a doctor.', ['should', 'should to', 'shoulds'], 'should', 'Should + فعل أساسي.'],
  ['You ___ smoke here.', ['shouldn’t', 'don’t should', 'not should'], 'shouldn’t', 'النفي: shouldn’t.'],
  ['Should is used for:', ['النصيحة', 'القدرة', 'الطلب'], 'النصيحة', 'Should للنصيحة.'],
  ['After "should" we use:', ['الفعل الأساسي', 'to + V', 'V-ing'], 'الفعل الأساسي', 'Should + V.']
]),

L(14, 'الأفعال الناقصة: might / may', [
  ['Might', 'قد'], ['May', 'قد / يمكن'], ['Perhaps', 'ربما'], ['Maybe', 'ربما'],
  ['Probably', 'على الأرجح'], ['Possibly', 'ممكن'], ['Certain', 'مؤكد'], ['Future', 'مستقبل']
], [
  ['قد تمطر غداً.', 'It might rain tomorrow.'],
  ['ربما أذهب إلى الحفلة.', 'I may go to the party.'],
  ['قد يكون في المنزل.', 'He might be at home.'],
  ['ربما نحتاج المزيد من الوقت.', 'We may need more time.']
], [
  ['It ___ rain later.', ['might', 'must', 'should'], 'might', 'Might = قد (احتمال).'],
  ['She ___ come to the meeting if she is free.', ['may', 'must', 'have to'], 'may', 'May = قد.'],
  ['Might/may express:', ['احتمال', 'إلزام', 'نصيحة'], 'احتمال', 'للتعبير عن الاحتمال.'],
  ['After "might" we use:', ['فعل أساسي', 'to + V', 'V-ing'], 'فعل أساسي', 'Might + V.']
]),

L(15, 'الأفعال الناقصة: could (القدرة/الطلب المهذب)', [
  ['Could', 'كان يستطيع / هل يمكن'], ['Was able to', 'كان قادراً على'], ['Politely', 'بلطف'], ['Ask', 'يطلب'],
  ['Help', 'يساعد'], ['Open', 'يفتح'], ['Child', 'طفل'], ['Swim', 'يسبح']
], [
  ['كان يستطيع السباحة عندما كان طفلاً.', 'He could swim when he was a child.'],
  ['هل يمكنك مساعدتي؟', 'Could you help me?'],
  ['هل يمكنك فتح النافذة؟', 'Could you open the window?'],
  ['لم أستطع الحضور أمس.', 'I couldn’t come yesterday.']
], [
  ['___ you help me, please?', ['Could', 'Must', 'Should'], 'Could', 'Could للطلب المهذب.'],
  ['He ___ swim at 5.', ['could', 'can', 'would'], 'could', 'الماضي = could.'],
  ['Could for polite requests is followed by:', ['فعل أساسي', 'to + V', 'V-ing'], 'فعل أساسي', 'Could + V.'],
  ['Past of can is:', ['could', 'caned', 'was can'], 'could', 'Can → could.']
]),

L(16, 'الأفعال الناقصة: must / have to / mustn’t / don’t have to', [
  ['Must', 'يجب'], ['Mustn’t', 'ممنوع'], ['Have to', 'يجب (إلزام)'], ['Don’t have to', 'غير لازم'],
  ['Rule', 'قاعدة'], ['Law', 'قانون'], ['Allowed', 'مسموح'], ['Forbidden', 'ممنوع']
], [
  ['يجب أن أذهب الآن.', 'I must go now.'],
  ['ممنوع التدخين هنا.', 'You mustn’t smoke here.'],
  ['عليّ ارتداء الزي الرسمي.', 'I have to wear a uniform.'],
  ['لا يجب أن تأتي مبكراً.', 'You don’t have to come early.']
], [
  ['You ___ not smoke here.', ['must', 'have', 'should'], 'must', 'Mustn’t = ممنوع.'],
  ['I ___ to work on Saturday.', ['have', 'must', 'should'], 'have', 'Have to مع I.'],
  ['"don’t have to" means:', ['غير لازم', 'ممنوع', 'يجب'], 'غير لازم', 'غير لازم.'],
  ['"mustn’t" means:', ['ممنوع', 'غير لازم', 'يجب'], 'ممنوع', 'Mustn’t = ممنوع.']
]),

L(17, 'التعبير عن العادات في الماضي: used to', [
  ['Used to', 'كان يعتاد'], ['Didn’t use to', 'لم يكن يعتاد'], ['Past', 'ماضي'], ['Habit', 'عادة'],
  ['Child', 'طفل'], ['Now', 'الآن'], ['Play', 'يلعب'], ['Live', 'يعيش']
], [
  ['كنت ألعب كرة القدم عندما كنت صغيراً.', 'I used to play football when I was young.'],
  ['لم أكن أستيقظ مبكراً.', 'I didn’t use to wake up early.'],
  ['كان يعيش في القاهرة.', 'He used to live in Cairo.'],
  ['هل كنت تلعب التنس؟', 'Did you use to play tennis?']
], [
  ['I ___ play football as a child.', ['used to', 'use to', 'am used to'], 'used to', 'Used to + فعل أساسي.'],
  ['She ___ live here.', ['used to', 'uses to', 'is used to'], 'used to', 'Used to + V.'],
  ['Negative form:', ['didn’t use to', 'didn’t used to', 'not use to'], 'didn’t use to', 'Didn’t use to.'],
  ['"used to" expresses:', ['عادة في الماضي', 'عادة الآن', 'مستقبل'], 'عادة في الماضي', 'عادة في الماضي.']
]),

L(18, 'المقارنة المتقدمة: as...as / less...than', [
  ['As...as', 'مثل...مثل'], ['Not as...as', 'ليس مثل'], ['Less', 'أقل'], ['More', 'أكثر'],
  ['Equal', 'متساوٍ'], ['Same', 'نفس'], ['Different', 'مختلف'], ['Slightly', 'قليلاً']
], [
  ['أحمد طويل مثل علي.', 'Ahmed is as tall as Ali.'],
  ['هذا الكتاب ليس ممتعاً مثل ذاك.', 'This book isn’t as interesting as that one.'],
  ['هذه السيارة أقل سرعة من تلك.', 'This car is less fast than that one.'],
  ['أنا أكثر انشغالاً منك.', 'I am busier than you.']
], [
  ['Ahmed is ___ tall as Ali.', ['as', 'more', 'less'], 'as', 'As...as للمساواة.'],
  ['This isn’t as ___ as that.', ['good', 'better', 'best'], 'good', 'Not as good as.'],
  ['Less is the opposite of:', ['more', 'as', 'than'], 'more', 'Less عكس more.'],
  ['As...as expresses:', ['المساواة', 'التفضيل', 'النقص'], 'المساواة', 'المساواة.']
]),

L(19, 'التفضيل المتقدم: one of the / the least', [
  ['The most', 'الأكثر'], ['The least', 'الأقل'], ['One of the', 'من بين'], ['In the world', 'في العالم'],
  ['Best', 'الأفضل'], ['Worst', 'الأسوأ'], ['Ever', 'أبداً'], ['Far', 'بكثير']
], [
  ['هو أحد أفضل اللاعبين في العالم.', 'He is one of the best players in the world.'],
  ['هذا أسوأ فيلم شاهدته.', 'This is the worst movie I have ever seen.'],
  ['هي الأقل تحدثاً.', 'She is the least talkative.'],
  ['هذه المدينة أجمل بكثير.', 'This city is far more beautiful.']
], [
  ['She is one of ___ singers.', ['the best', 'best', 'better'], 'the best', 'One of the + أفضل صفة.'],
  ['This is the ___ movie ever.', ['worst', 'worse', 'bad'], 'worst', 'Worst = الأسوأ.'],
  ['"the least" means:', ['الأقل', 'الأكثر', 'الأفضل'], 'الأقل', 'الأقل.'],
  ['"one of" is followed by:', ['اسم جمع', 'اسم مفرد', 'فعل'], 'اسم جمع', 'One of + جمع.']
]),

L(20, 'too / enough', [
  ['Too', 'أكثر من اللازم'], ['Enough', 'كفاية'], ['Not enough', 'غير كافٍ'], ['Too much', 'كثير جداً'],
  ['Too many', 'عدد كبير جداً'], ['Old enough', 'كبير بما يكفي'], ['Rich enough', 'غني بما يكفي'], ['Suit', 'يناسب']
], [
  ['هذا القميص كبير جداً.', 'This shirt is too big.'],
  ['هذا ليس كبيراً بما يكفي.', 'This isn’t big enough.'],
  ['عندي وقت كافٍ.', 'I have enough time.'],
  ['هو صغير جداً على القيادة.', 'He is too young to drive.']
], [
  ['This bag is ___ heavy.', ['too', 'enough', 'very'], 'too', 'Too = أكثر من اللازم.'],
  ['This isn’t good ___.', ['enough', 'too', 'very'], 'enough', 'Enough بعد الصفة.'],
  ['"too" means:', ['أكثر من اللازم', 'كافٍ', 'قليل'], 'أكثر من اللازم', 'أكثر من اللازم.'],
  ['Structure with enough:', ['adj + enough', 'enough + adj', 'too + adj'], 'adj + enough', 'صفة + enough.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_A2.push(

L(21, 'so / such', [
  ['So', 'جداً'], ['Such', 'مثل هذا'], ['So much', 'كثير جداً'], ['So many', 'عدد كبير جداً'],
  ['Such a', 'مثل هذا (مفرد)'], ['Very', 'جداً'], ['Result', 'نتيجة'], ['That', 'ذلك']
], [
  ['الفيلم ممتع جداً لدرجة أنني شاهدته مرتين.', 'The movie was so interesting that I watched it twice.'],
  ['كان يوماً جميلاً.', 'It was such a beautiful day.'],
  ['الناس كانوا لطفاء جداً.', 'The people were so kind.'],
  ['هذا كتاب مثير جداً.', 'It is such an exciting book.']
], [
  ['The film was ___ interesting.', ['so', 'such', 'such a'], 'so', 'So + صفة.'],
  ['It was ___ beautiful day.', ['such a', 'so', 'very a'], 'such a', 'Such + a + صفة + اسم.'],
  ['So is followed by:', ['صفة / ظرف', 'اسم', 'فعل'], 'صفة / ظرف', 'So + adj/adv.'],
  ['Such is followed by:', ['اسم', 'صفة فقط', 'فعل'], 'اسم', 'Such + (a) + adj + noun.']
]),

L(22, 'الجمل الوصلية: who', [
  ['Who', 'الذي (للأشخاص)'], ['Relative clause', 'جملة وصلية'], ['Person', 'شخص'], ['Doctor', 'طبيب'],
  ['Teacher', 'معلم'], ['Friend', 'صديق'], ['Man', 'رجل'], ['Woman', 'امرأة']
], [
  ['الرجل الذي يعمل هنا طبيب.', 'The man who works here is a doctor.'],
  ['المعلمة التي تدرّسنا لطيفة.', 'The teacher who teaches us is kind.'],
  ['هذا صديقي الذي يعيش في لندن.', 'This is my friend who lives in London.'],
  ['الأشخاص الذين يقرأون أذكياء.', 'People who read are smart.']
], [
  ['The man ___ works here is my uncle.', ['who', 'which', 'where'], 'who', 'Who للأشخاص.'],
  ['The woman ___ called you is my sister.', ['who', 'which', 'where'], 'who', 'Who للأشخاص.'],
  ['Relative clauses give:', ['معلومات إضافية', 'أمراً', 'سؤالاً'], 'معلومات إضافية', 'معلومة إضافية.'],
  ['"who" refers to:', ['الأشخاص', 'الأشياء', 'الأماكن'], 'الأشخاص', 'Who للأشخاص.']
]),

L(23, 'الجمل الوصلية: which / that', [
  ['Which', 'الذي (للأشياء)'], ['That', 'الذي (للأشخاص والأشياء)'], ['Thing', 'شيء'], ['Book', 'كتاب'],
  ['Car', 'سيارة'], ['House', 'منزل'], ['Defining', 'تحديدية'], ['Non-defining', 'غير تحديدية']
], [
  ['الكتاب الذي قرأته كان ممتازاً.', 'The book which I read was excellent.'],
  ['هذه السيارة التي اشتراها أبي.', 'This is the car that my father bought.'],
  ['المنزل الذي نعيش فيه قديم.', 'The house that we live in is old.'],
  ['الطعام الذي أكلناه كان لذيذاً.', 'The food which we ate was delicious.']
], [
  ['The book ___ I read was good.', ['which', 'who', 'where'], 'which', 'Which للأشياء.'],
  ['The car ___ he bought is new.', ['that', 'who', 'whose'], 'that', 'That للأشياء.'],
  ['Which refers to:', ['الأشياء', 'الأشخاص', 'الأماكن'], 'الأشياء', 'Which للأشياء.'],
  ['That can refer to:', ['الأشخاص والأشياء', 'الأشخاص فقط', 'الأشياء فقط'], 'الأشخاص والأشياء', 'That للأشخاص والأشياء.']
]),

L(24, 'الجمل الوصلية: where / when', [
  ['Where', 'حيث (للمكان)'], ['When', 'حين (للزمن)'], ['Place', 'مكان'], ['Time', 'وقت'],
  ['Restaurant', 'مطعم'], ['Moment', 'لحظة'], ['City', 'مدينة'], ['Day', 'يوم']
], [
  ['هذا المطعم الذي نأكل فيه.', 'This is the restaurant where we eat.'],
  ['أتذكر اليوم الذي تقابلنا فيه.', 'I remember the day when we met.'],
  ['القاهرة مدينة أعيش فيها.', 'Cairo is the city where I live.'],
  ['تلك كانت اللحظة التي تغير فيها كل شيء.', 'That was the moment when everything changed.']
], [
  ['This is the house ___ I live.', ['where', 'which', 'who'], 'where', 'Where للمكان.'],
  ['I remember the day ___ we met.', ['when', 'where', 'which'], 'when', 'When للزمن.'],
  ['Where refers to:', ['المكان', 'الزمان', 'الأشخاص'], 'المكان', 'Where للمكان.'],
  ['When refers to:', ['الزمان', 'المكان', 'الأشياء'], 'الزمان', 'When للزمان.']
]),

L(25, 'المصدر Gerund (V-ing)', [
  ['Swimming', 'السباحة'], ['Reading', 'القراءة'], ['Cooking', 'الطبخ'], ['Enjoy', 'يستمتع'],
  ['Love', 'يحب'], ['Hate', 'يكره'], ['Prefer', 'يفضل'], ['Good at', 'جيد في']
], [
  ['السباحة رياضة رائعة.', 'Swimming is a great sport.'],
  ['أحب القراءة.', 'I love reading.'],
  ['أنا جيد في الطبخ.', 'I am good at cooking.'],
  ['التعلم ممتع.', 'Learning is fun.']
], [
  ['___ is my hobby.', ['Reading', 'Read', 'To read'], 'Reading', 'V-ing كفاعل.'],
  ['I enjoy ___.', ['swimming', 'swim', 'to swim'], 'swimming', 'Enjoy + V-ing.'],
  ['After prepositions we use:', ['V-ing', 'V', 'to + V'], 'V-ing', 'بعد حروف الجر: V-ing.'],
  ['Gerund acts as:', ['اسم', 'صفة', 'فعل'], 'اسم', 'Gerund = اسم.']
]),

L(26, 'المصدر Infinitive (to + V)', [
  ['Want', 'يريد'], ['Need', 'يحتاج'], ['Decide', 'يقرر'], ['Hope', 'يأمل'],
  ['Plan', 'يخطط'], ['Try', 'يحاول'], ['Learn', 'يتعلم'], ['Agree', 'يوافق']
], [
  ['أريد أن أتعلم الإنجليزية.', 'I want to learn English.'],
  ['قررت أن أذهب.', 'I decided to go.'],
  ['أتمنى أن أراك.', 'I hope to see you.'],
  ['نحتاج أن نتحدث.', 'We need to talk.']
], [
  ['I want ___ learn English.', ['to', 'for', 'at'], 'to', 'Want + to + V.'],
  ['She decided ___ go.', ['to', 'for', 'in'], 'to', 'Decide + to + V.'],
  ['After "want" we use:', ['to + V', 'V-ing', 'V'], 'to + V', 'Want + to + V.'],
  ['After "enjoy" we use:', ['V-ing', 'to + V', 'V'], 'V-ing', 'Enjoy + V-ing.']
]),

L(27, 'المصدر: Gerund مقابل Infinitive', [
  ['Remember', 'يتذكر'], ['Forget', 'ينسى'], ['Stop', 'يتوقف'], ['Try', 'يحاول/يجرب'],
  ['Like', 'يحب'], ['Would like', 'يود'], ['Begin', 'يبدأ'], ['Start', 'يبدأ']
], [
  ['تذكرت أن أغلق الباب.', 'I remembered to lock the door.'],
  ['أتذكر إغلاق الباب.', 'I remember locking the door.'],
  ['توقف عن التدخين.', 'He stopped smoking.'],
  ['توقف ليدخن سيجارة.', 'He stopped to smoke a cigarette.']
], [
  ['I want ___ rest.', ['to', 'V-ing', 'V'], 'to', 'Want + to + V.'],
  ['She enjoys ___.', ['reading', 'to read', 'read'], 'reading', 'Enjoy + V-ing.'],
  ['"Remember to lock" means:', ['تذكر ثم أغلق', 'تذكر الإغلاق'], 'تذكر ثم أغلق', 'Remember to = تذكر أن.'],
  ['"Stop smoking" means:', ['أوقف التدخين', 'توقف ليدخن'], 'أوقف التدخين', 'Stop + V-ing = توقف عن.']
]),

L(28, 'الأفعال المركبة (Phrasal Verbs) 1', [
  ['Get up', 'ينهض'], ['Wake up', 'يستيقظ'], ['Turn on', 'يشغل'], ['Turn off', 'يطفئ'],
  ['Put on', 'يرتدي'], ['Take off', 'يخلع'], ['Look for', 'يبحث عن'], ['Find out', 'يكتشف']
], [
  ['أستيقظ في السادسة.', 'I wake up at six.'],
  ['أنهض من السرير.', 'I get up from bed.'],
  ['أشغل التلفاز.', 'I turn on the TV.'],
  ['أبحث عن مفاتيحي.', 'I am looking for my keys.']
], [
  ['Please ___ on the light.', ['turn', 'get', 'put'], 'turn', 'Turn on = يشغل.'],
  ['I need to ___ my shoes.', ['put on', 'put off', 'put out'], 'put on', 'Put on = يرتدي.'],
  ['"look for" means:', ['يبحث عن', 'يشاهد', 'ينظر'], 'يبحث عن', 'Look for = يبحث عن.'],
  ['"get up" means:', ['ينهض', 'ينام', 'يجلس'], 'ينهض', 'Get up = ينهض.']
]),

L(29, 'الأفعال المركبة (Phrasal Verbs) 2', [
  ['Give up', 'يستسلم'], ['Find out', 'يكتشف'], ['Come back', 'يعود'], ['Go on', 'يستمر'],
  ['Take care of', 'يعتني بـ'], ['Run out of', 'ينفد منه'], ['Break down', 'يتعطل'], ['Set up', 'يؤسس']
], [
  ['لا تستسلم!', 'Don’t give up!'],
  ['اكتشفت الحقيقة.', 'I found out the truth.'],
  ['سأعود قريباً.', 'I will come back soon.'],
  ['نفد منا الوقت.', 'We ran out of time.']
], [
  ['Don’t ___ up.', ['give', 'go', 'run'], 'give', 'Give up = يستسلم.'],
  ['We ___ out of petrol.', ['ran', 'took', 'broke'], 'ran', 'Run out of = ينفد.'],
  ['"take care of" means:', ['يعتني بـ', 'يترك', 'يجد'], 'يعتني بـ', 'يعتني بـ.'],
  ['"find out" means:', ['يكتشف', 'يبحث', 'يجد'], 'يكتشف', 'يكتشف.']
]),

L(30, 'المبني للمجهول: الحاضر', [
  ['Is made', 'يُصنع'], ['Are made', 'تُصنع'], ['Is used', 'يُستخدم'], ['Are used', 'تُستخدم'],
  ['Is spoken', 'يُتحدَّث به'], ['Is eaten', 'يُؤكل'], ['Produced', 'يُنتج'], ['Grown', 'يُزرع']
], [
  ['السيارات تُصنع في اليابان.', 'Cars are made in Japan.'],
  ['الإنجليزية تُتحدث في العديد من البلدان.', 'English is spoken in many countries.'],
  ['القهوة تُزرع في البرازيل.', 'Coffee is grown in Brazil.'],
  ['هذا التطبيق يُستخدم كثيراً.', 'This app is used a lot.']
], [
  ['Cars ___ made in Japan.', ['are', 'is', 'be'], 'are', 'جمع + are + V3.'],
  ['English ___ spoken worldwide.', ['is', 'are', 'be'], 'is', 'مفرد + is + V3.'],
  ['Passive voice structure:', ['be + V3', 'have + V3', 'do + V3'], 'be + V3', 'مبني للمجهول: be + التصريف الثالث.'],
  ['"is made" means:', ['يُصنع', 'يصنع', 'صنع'], 'يُصنع', 'مبني للمجهول.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_A2.push(

L(31, 'المبني للمجهول: الماضي', [
  ['Was built', 'بُني'], ['Were built', 'بُنيت'], ['Was written', 'كُتب'], ['Were written', 'كُتبت'],
  ['Was discovered', 'اكتُشف'], ['Was invented', 'اختُرع'], ['Was founded', 'أُسس'], ['Was made', 'صُنع']
], [
  ['بُني هذا المنزل عام 1990.', 'This house was built in 1990.'],
  ['كُتبت الرواية بالعربية.', 'The novel was written in Arabic.'],
  ['اكتُشفت أمريكا عام 1492.', 'America was discovered in 1492.'],
  ['اختُرع الهاتف عام 1876.', 'The telephone was invented in 1876.']
], [
  ['The house ___ built in 1900.', ['was', 'were', 'is'], 'was', 'مفرد → was + V3.'],
  ['The pyramids ___ built long ago.', ['were', 'was', 'are'], 'were', 'جمع → were + V3.'],
  ['Passive past =', ['was/were + V3', 'is + V3', 'have + V3'], 'was/were + V3', 'مبني للمجهول الماضي.'],
  ['"was written" means:', ['كُتب', 'يكتب', 'سيكتب'], 'كُتب', 'الماضي المبني للمجهول.']
]),

L(32, 'الكلام المنقول: الجمل', [
  ['Said', 'قال'], ['Told', 'أخبر'], ['That', 'أن'], ['Reported speech', 'الكلام المنقول'],
  ['Change', 'يغير'], ['Tense', 'زمن'], ['Pronoun', 'ضمير'], ['Time word', 'كلمة زمن']
], [
  ['قال إنه متعب.', 'He said (that) he was tired.'],
  ['أخبرتني أنها ستأتي.', 'She told me she would come.'],
  ['قال إنه يعيش في القاهرة.', 'He said he lived in Cairo.'],
  ['قالوا إنهم سعداء.', 'They said they were happy.']
], [
  ['"I am tired" → He said he ___ tired.', ['was', 'is', 'will be'], 'was', 'نرجع الزمن خطوة للوراء.'],
  ['"I will come" → She said she ___ come.', ['would', 'will', 'is'], 'would', 'Will → would.'],
  ['Say is followed by:', ['a reported statement', 'a person directly'], 'a reported statement', 'Say can introduce the words or content of a statement.'],
  ['Tell is followed by:', ['a person + information', 'only a question word'], 'a person + information', 'Tell normally takes an object before the information.']
].map(x => Array.isArray(x) ? x : x)),

L(33, 'الكلام المنقول: الأسئلة', [
  ['Asked', 'سأل'], ['Wanted to know', 'أراد أن يعرف'], ['If / whether', 'إذا'], ['Question word', 'أداة استفهام'],
  ['Order', 'ترتيب'], ['Reported question', 'سؤال منقول'], ['Change', 'يغير'], ['Tense', 'زمن']
], [
  ['سألني إذا كنت أعرف أحمد.', 'He asked me if I knew Ahmed.'],
  ['سألتني أين أعيش.', 'She asked me where I lived.'],
  ['أراد أن يعرف ماذا أفعل.', 'He wanted to know what I was doing.'],
  ['سألني إن كنت أستطيع المساعدة.', 'She asked if I could help.']
], [
  ['He asked me ___ I was tired.', ['if', 'that', 'what'], 'if', 'If للسؤال المغلق.'],
  ['She asked where I ___.', ['lived', 'live', 'will live'], 'lived', 'نرجع الزمن خطوة.'],
  ['Reported question structure:', ['verb + subject', 'subject + verb', 'question order'], 'subject + verb', 'ترتيب الجملة الطبيعية.'],
  ['Yes/No questions in reported speech use:', ['if / whether', 'that', 'who'], 'if / whether', 'If / whether.']
]),

L(34, 'Question Tags', [
  ['Isn’t it?', 'أليس كذلك؟'], ['Aren’t you?', 'ألست أنت؟'], ['Don’t you?', 'ألا تفعل؟'], ['Didn’t he?', 'ألم يفعل؟'],
  ['Tag', 'علامة استفهامية'], ['Opposite', 'عكس'], ['Auxiliary', 'فعل مساعد'], ['Confirm', 'يؤكد']
], [
  ['أنت طالب، أليس كذلك؟', 'You are a student, aren’t you?'],
  ['هي معلمة، أليست كذلك؟', 'She is a teacher, isn’t she?'],
  ['هم ذهبوا، أليس كذلك؟', 'They went, didn’t they?'],
  ['لا تحب القهوة، أليس كذلك؟', 'You don’t like coffee, do you?']
], [
  ['You are tired, ___ you?', ['aren’t', 'don’t', 'didn’t'], 'aren’t', 'Tag مع are = aren’t.'],
  ['She isn’t here, ___ she?', ['is', 'isn’t', 'does'], 'is', 'النفي → tag إثبات.'],
  ['Question tags use:', ['عكس الفعل المساعد', 'نفس الفعل', 'فعل جديد'], 'عكس الفعل المساعد', 'نستخدم عكس الفعل المساعد.'],
  ['Positive sentence →', ['negative tag', 'positive tag', 'no tag'], 'negative tag', 'جملة إيجابية → tag منفي.']
]),

L(35, 'حروف الجر للزمن (متقدم)', [
  ['In', 'في (شهر/سنة)'], ['On', 'في (يوم)'], ['At', 'في (ساعة)'], ['During', 'خلال'],
  ['Until', 'حتى'], ['By', 'بحلول'], ['For', 'لمدة'], ['Since', 'منذ'],
  ['Within', 'خلال'], ['From...to', 'من...إلى']
], [
  ['أنا في العطلة في يوليو.', 'I am on holiday in July.'],
  ['نلتقي يوم الاثنين.', 'We meet on Monday.'],
  ['الاجتماع في الساعة الثالثة.', 'The meeting is at three.'],
  ['سأنتهي بحلول الغد.', 'I will finish by tomorrow.']
], [
  ['We meet ___ Monday.', ['on', 'in', 'at'], 'on', 'On مع الأيام.'],
  ['I will finish ___ 5 PM.', ['by', 'until', 'in'], 'by', 'By = بحلول.'],
  ['"during" means:', ['خلال', 'قبل', 'بعد'], 'خلال', 'خلال.'],
  ['"until" means:', ['حتى', 'منذ', 'خلال'], 'حتى', 'حتى.']
]),

L(36, 'حروف الجر للمكان (متقدم)', [
  ['Across from', 'مقابل'], ['Along', 'على طول'], ['Through', 'عبر'], ['Around', 'حول'],
  ['Behind', 'خلف'], ['In front of', 'أمام'], ['Beside', 'بجانب'], ['Among', 'بين'],
  ['Above', 'فوق'], ['Below', 'تحت']
], [
  ['البنك مقابل المدرسة.', 'The bank is across from the school.'],
  ['نمشي على طول النهر.', 'We walk along the river.'],
  ['القطة تحت الطاولة.', 'The cat is under the table.'],
  ['مشينا عبر الحديقة.', 'We walked through the park.']
], [
  ['The shop is ___ the bank.', ['across from', 'on', 'at'], 'across from', 'مقابل.'],
  ['We walked ___ the forest.', ['through', 'on', 'at'], 'through', 'عبر.'],
  ['"among" is used for:', ['أكثر من شيئين', 'شيئين فقط', 'المكان'], 'أكثر من شيئين', 'بين أكثر من شيئين.'],
  ['"beside" means:', ['بجانب', 'تحت', 'خلف'], 'بجانب', 'بجانب.']
]),

L(37, 'حروف الجر بعد الأفعال والصفات', [
  ['Depend on', 'يعتمد على'], ['Good at', 'جيد في'], ['Interested in', 'مهتم بـ'], ['Afraid of', 'خائف من'],
  ['Listen to', 'يستمع إلى'], ['Look at', 'ينظر إلى'], ['Wait for', 'ينتظر'], ['Arrive at', 'يصل إلى (مكان)']
], [
  ['أنا جيد في الرياضيات.', 'I am good at math.'],
  ['أنا مهتم بالموسيقى.', 'I am interested in music.'],
  ['يعتمد الأمر عليك.', 'It depends on you.'],
  ['أنا خائف من الظلام.', 'I am afraid of the dark.']
], [
  ['I am good ___ English.', ['at', 'in', 'on'], 'at', 'Good at.'],
  ['She is interested ___ art.', ['in', 'at', 'on'], 'in', 'Interested in.'],
  ['We depend ___ you.', ['on', 'at', 'in'], 'on', 'Depend on.'],
  ['He is afraid ___ dogs.', ['of', 'for', 'at'], 'of', 'Afraid of.']
]),

L(38, 'ظروف الدرجة', [
  ['Very', 'جداً'], ['Quite', 'إلى حد ما'], ['Rather', 'إلى حد ما'], ['Fairly', 'إلى حد ما'],
  ['Extremely', 'للغاية'], ['Absolutely', 'تماماً'], ['Really', 'حقاً'], ['Pretty', 'إلى حد ما']
], [
  ['هذا صعب جداً.', 'This is very difficult.'],
  ['الفيلم ممتع حقاً.', 'The movie is really interesting.'],
  ['الطقس بارد جداً.', 'The weather is absolutely freezing.'],
  ['الكتاب جيد إلى حد ما.', 'The book is quite good.']
], [
  ['This is ___ difficult.', ['very', 'much', 'a'], 'very', 'Very + صفة.'],
  ['She is ___ friendly.', ['extremely', 'a lot', 'much'], 'extremely', 'Extremely + صفة.'],
  ['Very is followed by:', ['صفة / ظرف', 'اسم', 'فعل'], 'صفة / ظرف', 'Very + adj/adv.'],
  ['"absolutely" is used with:', ['صفات قوية', 'صفات ضعيفة', 'أفعال'], 'صفات قوية', 'مع صفات قوية مثل freezing.']
]),

L(39, 'ظروف الكيفية', [
  ['Quickly', 'بسرعة'], ['Slowly', 'ببطء'], ['Carefully', 'بحذر'], ['Loudly', 'بصوت عالٍ'],
  ['Quietly', 'بهدوء'], ['Well', 'بشكل جيد'], ['Badly', 'بشكل سيئ'], ['Easily', 'بسهولة']
], [
  ['هو يعمل بسرعة.', 'He works quickly.'],
  ['هي تدرس بجد.', 'She studies hard.'],
  ['اقرأ ببطء.', 'Read slowly.'],
  ['هو يتحدث الإنجليزية بشكل جيد.', 'He speaks English well.']
], [
  ['He runs ___.', ['quickly', 'quick', 'quickness'], 'quickly', 'Quickly ظرف.'],
  ['She sings ___.', ['beautifully', 'beautiful', 'beauty'], 'beautifully', 'ظرف.'],
  ['"well" is the adverb of:', ['good', 'wellness', 'better'], 'good', 'ظرف good.'],
  ['"slowly" means:', ['ببطء', 'بسرعة', 'بهدوء'], 'ببطء', 'ببطء.']
]),

L(40, 'روابط الجمل المتقدمة', [
  ['Although', 'رغم أن'], ['However', 'لكن'], ['Therefore', 'لذلك'], ['Because', 'لأن'],
  ['So', 'لذلك'], ['Whereas', 'بينما'], ['Despite', 'على الرغم من'], ['In addition', 'بالإضافة']
], [
  ['رغم أنه متعب، فهو يعمل.', 'Although he is tired, he works.'],
  ['الجو بارد، ومع ذلك خرج.', 'It is cold; however, he went out.'],
  ['كان متعباً، لذلك نام.', 'He was tired, therefore he slept.'],
  ['أحب الشاي، بينما تفضل هي القهوة.', 'I like tea, whereas she prefers coffee.']
], [
  ['___ he is tired, he works.', ['Although', 'Because', 'So'], 'Although', 'Although = رغم أن.'],
  ['He was tired; ___, he slept.', ['therefore', 'although', 'but'], 'therefore', 'Therefore = لذلك.'],
  ['"however" is used to:', ['تضاد', 'إضافة', 'سبب'], 'تضاد', 'لكن / على أي حال.'],
  ['"despite" is followed by:', ['اسم / V-ing', 'جملة كاملة', 'فعل'], 'اسم / V-ing', 'Despite + اسم.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_A2.push(

L(41, 'مفردات: السفر والسياحة', [
  ['Travel', 'يسافر'], ['Trip', 'رحلة'], ['Journey', 'رحلة طويلة'], ['Tourist', 'سائح'],
  ['Sightseeing', 'مشاهدة المعالم'], ['Destination', 'وجهة'], ['Tour guide', 'مرشد سياحي'], ['Luggage', 'أمتعة']
], [
  ['أحب السفر إلى بلدان جديدة.', 'I love travelling to new countries.'],
  ['كانت الرحلة ممتعة.', 'The trip was enjoyable.'],
  ['ذهبنا لمشاهدة المعالم.', 'We went sightseeing.'],
  ['ما هي وجهتك التالية؟', 'What is your next destination?']
], [
  ['We went ___ to see the city.', ['sightseeing', 'shopping', 'cooking'], 'sightseeing', 'مشاهدة المعالم.'],
  ['A person who travels for pleasure:', ['tourist', 'driver', 'farmer'], 'tourist', 'السائح.'],
  ['"destination" means:', ['وجهة', 'رحلة', 'أمتعة'], 'وجهة', 'الوجهة.'],
  ['"luggage" means:', ['أمتعة', 'تذكرة', 'جواز'], 'أمتعة', 'الأمتعة.']
]),

L(42, 'مفردات: المطار والرحلات', [
  ['Departure', 'مغادرة'], ['Arrival', 'وصول'], ['Boarding pass', 'بطاقة صعود'], ['Passport', 'جواز'],
  ['Gate', 'بوابة'], ['Flight', 'رحلة جوية'], ['Delay', 'تأخير'], ['Check-in', 'تسجيل الوصول']
], [
  ['الرحلة متأخرة ساعتين.', 'The flight is delayed two hours.'],
  ['أين بوابة 12؟', 'Where is gate 12?'],
  ['هذه بطاقتي وجوازي.', 'This is my boarding pass and passport.'],
  ['موعد الوصول العاشرة.', 'The arrival time is ten.']
], [
  ['You need a ___ to travel.', ['passport', 'bill', 'menu'], 'passport', 'جواز السفر.'],
  ['"delay" means:', ['تأخير', 'وصول', 'مغادرة'], 'تأخير', 'التأخير.'],
  ['"gate" here means:', ['بوابة', 'باب منزل', 'تذكرة'], 'بوابة', 'بوابة الطائرة.'],
  ['The opposite of "departure" is:', ['arrival', 'delay', 'flight'], 'arrival', 'الوصول عكس المغادرة.']
]),

L(43, 'مفردات: الفندق', [
  ['Reservation', 'حجز'], ['Reception', 'استقبال'], ['Suite', 'جناح'], ['Single room', 'غرفة مفردة'],
  ['Double room', 'غرفة مزدوجة'], ['Key card', 'بطاقة مفتاح'], ['Room service', 'خدمة الغرف'], ['Check out', 'تسجيل المغادرة']
], [
  ['لدي حجز باسم علي.', 'I have a reservation under the name Ali.'],
  ['أريد غرفة مزدوجة.', 'I want a double room.'],
  ['المفتاح في الاستقبال.', 'The key is at reception.'],
  ['أريد تسجيل المغادرة.', 'I would like to check out.']
], [
  ['I have a ___ for two nights.', ['reservation', 'reception', 'key'], 'reservation', 'الحجز.'],
  ['"check out" means:', ['تسجيل المغادرة', 'الحجز', 'الاستقبال'], 'تسجيل المغادرة', 'المغادرة.'],
  ['Room for one person:', ['single room', 'double room', 'suite'], 'single room', 'غرفة مفردة.'],
  ['"reception" means:', ['استقبال', 'حجز', 'غرفة'], 'استقبال', 'الاستقبال.']
]),

L(44, 'مفردات: العمل والوظائف', [
  ['Employee', 'موظف'], ['Employer', 'صاحب العمل'], ['Colleague', 'زميل'], ['Salary', 'راتب'],
  ['Interview', 'مقابلة'], ['Application', 'طلب'], ['Experience', 'خبرة'], ['Skill', 'مهارة']
], [
  ['أعمل موظفاً في بنك.', 'I work as an employee at a bank.'],
  ['راتبي جيد.', 'My salary is good.'],
  ['لدي مقابلة عمل غداً.', 'I have a job interview tomorrow.'],
  ['أحتاج المزيد من الخبرة.', 'I need more experience.']
], [
  ['I have a job ___ tomorrow.', ['interview', 'salary', 'skill'], 'interview', 'مقابلة عمل.'],
  ['A person you work with:', ['colleague', 'employer', 'client'], 'colleague', 'زميل.'],
  ['"salary" means:', ['راتب', 'عمل', 'مقابلة'], 'راتب', 'الراتب.'],
  ['"experience" means:', ['خبرة', 'مهارة', 'راتب'], 'خبرة', 'الخبرة.']
]),

L(45, 'مفردات: مقابلة العمل', [
  ['Apply for', 'يتقدم لـ'], ['CV', 'سيرة ذاتية'], ['Position', 'منصب'], ['Qualification', 'مؤهل'],
  ['Strengths', 'نقاط قوة'], ['Weaknesses', 'نقاط ضعف'], ['Confident', 'واثق'], ['Available', 'متاح']
], [
  ['تقدمت لوظيفة جديدة.', 'I applied for a new job.'],
  ['أحتاج إلى تحديث سيرتي الذاتية.', 'I need to update my CV.'],
  ['ما هي نقاط قوتك؟', 'What are your strengths?'],
  ['أنا متاح من الاثنين.', 'I am available from Monday.']
], [
  ['I ___ for the job last week.', ['applied', 'apply', 'applying'], 'applied', 'الماضي = applied.'],
  ['My ___ lists my experience.', ['CV', 'salary', 'key'], 'CV', 'السيرة الذاتية.'],
  ['"strengths" means:', ['نقاط قوة', 'ضعف', 'مؤهلات'], 'نقاط قوة', 'نقاط القوة.'],
  ['"available" means:', ['متاح', 'مشغول', 'غائب'], 'متاح', 'متاح.']
]),

L(46, 'مفردات: التعليم والمدرسة', [
  ['Primary school', 'مدرسة ابتدائية'], ['Secondary school', 'مدرسة ثانوية'], ['University', 'جامعة'],
  ['Degree', 'شهادة'], ['Subject', 'مادة'], ['Exam', 'اختبار'], ['Homework', 'واجب'], ['Teacher', 'معلم']
], [
  ['أدرس في الجامعة.', 'I study at university.'],
  ['حصلت على شهادة في الهندسة.', 'I got a degree in engineering.'],
  ['الاختبار غداً.', 'The exam is tomorrow.'],
  ['المعلم يشرح الدرس.', 'The teacher explains the lesson.']
], [
  ['My favourite ___ is math.', ['subject', 'degree', 'school'], 'subject', 'المادة الدراسية.'],
  ['A school for young children:', ['primary school', 'university', 'college'], 'primary school', 'ابتدائية.'],
  ['"degree" means:', ['شهادة', 'مادة', 'اختبار'], 'شهادة', 'شهادة جامعية.'],
  ['"homework" means:', ['واجب', 'اختبار', 'درس'], 'واجب', 'واجب منزلي.']
]),

L(47, 'مفردات: الحياة الجامعية', [
  ['Lecture', 'محاضرة'], ['Professor', 'أستاذ جامعي'], ['Library', 'مكتبة'], ['Student union', 'اتحاد الطلاب'],
  ['Scholarship', 'منحة'], ['Campus', 'حرم جامعي'], ['Assignment', 'تكليف'], ['Semester', 'فصل دراسي']
], [
  ['المحاضرة تبدأ في التاسعة.', 'The lecture starts at nine.'],
  ['أدرس في المكتبة.', 'I study in the library.'],
  ['حصلت على منحة.', 'I got a scholarship.'],
  ['هذا الفصل الدراسي صعب.', 'This semester is difficult.']
], [
  ['I attend a ___ every Monday.', ['lecture', 'library', 'campus'], 'lecture', 'المحاضرة.'],
  ['A place with many books:', ['library', 'campus', 'lecture'], 'library', 'المكتبة.'],
  ['"scholarship" means:', ['منحة', 'مكتبة', 'محاضرة'], 'منحة', 'منحة دراسية.'],
  ['"semester" means:', ['فصل دراسي', 'سنة', 'شهر'], 'فصل دراسي', 'فصل دراسي.']
]),

L(48, 'مفردات: الصحة والمرض', [
  ['Illness', 'مرض'], ['Symptom', 'عَرَض'], ['Pain', 'ألم'], ['Fever', 'حمى'],
  ['Cough', 'سعال'], ['Headache', 'صداع'], ['Medicine', 'دواء'], ['Recover', 'يتعافى']
], [
  ['أشعر بالصداع.', 'I have a headache.'],
  ['أعراضك خطيرة.', 'Your symptoms are serious.'],
  ['تناول الدواء مرتين يومياً.', 'Take the medicine twice a day.'],
  ['تعافى بعد أسبوع.', 'He recovered after a week.']
], [
  ['I have a ___.', ['headache', 'doctor', 'medicine'], 'headache', 'صداع.'],
  ['Signs of illness are:', ['symptoms', 'medicines', 'pains'], 'symptoms', 'الأعراض.'],
  ['"recover" means:', ['يتعافى', 'يمرض', 'يعطس'], 'يتعافى', 'يتعافى.'],
  ['"medicine" means:', ['دواء', 'مرض', 'طبيب'], 'دواء', 'الدواء.']
]),

L(49, 'مفردات: عند الطبيب', [
  ['Appointment', 'موعد'], ['Examine', 'يفحص'], ['Prescription', 'وصفة'], ['Pharmacy', 'صيدلية'],
  ['Allergy', 'حساسية'], ['Injection', 'حقنة'], ['Patient', 'مريض'], ['Clinic', 'عيادة']
], [
  ['لدي موعد مع الطبيب.', 'I have an appointment with the doctor.'],
  ['الطبيب سيفحصك الآن.', 'The doctor will examine you now.'],
  ['خذ هذه الوصفة للصيدلية.', 'Take this prescription to the pharmacy.'],
  ['هل لديك حساسية من البنسلين؟', 'Are you allergic to penicillin?']
], [
  ['The doctor will ___ you.', ['examine', 'excite', 'explain'], 'examine', 'يفحص.'],
  ['A paper for medicine:', ['prescription', 'exam', 'appointment'], 'prescription', 'وصفة طبية.'],
  ['Where to get medicine:', ['pharmacy', 'school', 'bank'], 'pharmacy', 'الصيدلية.'],
  ['"patient" means:', ['مريض', 'طبيب', 'ممرض'], 'مريض', 'المريض.']
]),

L(50, 'مفردات: الطعام والطبخ', [
  ['Boil', 'يغلي'], ['Fry', 'يقلي'], ['Bake', 'يخبز'], ['Grill', 'يشوي'],
  ['Recipe', 'وصفة'], ['Ingredient', 'مكوّن'], ['Salt', 'ملح'], ['Pepper', 'فلفل']
], [
  ['أغلي الماء للشاي.', 'I boil water for tea.'],
  ['نقلي البيض في الزيت.', 'We fry eggs in oil.'],
  ['تخبز أمي الكعكة.', 'My mother bakes cake.'],
  ['أحتاج الوصفة.', 'I need the recipe.']
], [
  ['___ the water first.', ['Boil', 'Fry', 'Bake'], 'Boil', 'يغلي.'],
  ['We ___ bread in the oven.', ['bake', 'boil', 'fry'], 'bake', 'يخبز.'],
  ['"recipe" means:', ['وصفة', 'مكون', 'ملح'], 'وصفة', 'وصفة طعام.'],
  ['"ingredient" means:', ['مكوّن', 'وصفة', 'طبق'], 'مكوّن', 'مكوّن.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_A2.push(

L(51, 'مفردات: المطعم', [
  ['Menu', 'قائمة'], ['Waiter', 'نادل'], ['Bill', 'فاتورة'], ['Order', 'يطلب'],
  ['Starter', 'مقبلات'], ['Main course', 'طبق رئيسي'], ['Dessert', 'حلوى'], ['Tip', 'بقشيش']
], [
  ['أريد قائمة الطعام.', 'I would like the menu.'],
  ['ماذا تطلب؟', 'What would you like to order?'],
  ['الفاتورة من فضلك.', 'The bill, please.'],
  ['أريد الحلوى بعد الطعام.', 'I want dessert after the meal.']
], [
  ['Can I have the ___ please?', ['bill', 'menu', 'tip'], 'bill', 'الفاتورة.'],
  ['First part of meal:', ['starter', 'dessert', 'main course'], 'starter', 'المقبلات.'],
  ['"dessert" means:', ['حلوى', 'طبق رئيسي', 'فاتورة'], 'حلوى', 'الحلوى.'],
  ['"tip" means:', ['بقشيش', 'فاتورة', 'قائمة'], 'بقشيش', 'البقشيش.']
]),

L(52, 'مفردات: التسوق', [
  ['Shop assistant', 'بائع'], ['Customer', 'زبون'], ['Trolley', 'عربة'], ['Checkout', 'صندوق الدفع'],
  ['Discount', 'خصم'], ['Receipt', 'إيصال'], ['Refund', 'استرداد'], ['Sale', 'تخفيضات']
], [
  ['أحتاج عربة تسوق.', 'I need a shopping trolley.'],
  ['هل هناك خصم؟', 'Is there a discount?'],
  ['أريد إيصالاً.', 'I want a receipt.'],
  ['الدفع عند الصندوق.', 'Payment is at the checkout.']
], [
  ['A person who buys things:', ['customer', 'shop assistant', 'waiter'], 'customer', 'الزبون.'],
  ['"discount" means:', ['خصم', 'سعر', 'إيصال'], 'خصم', 'الخصم.'],
  ['"refund" means:', ['استرداد', 'دفع', 'خصم'], 'استرداد', 'الاسترداد.'],
  ['Place to pay:', ['checkout', 'trolley', 'receipt'], 'checkout', 'صندوق الدفع.']
]),

L(53, 'مفردات: الملابس والموضة', [
  ['Size', 'مقاس'], ['Fit', 'يناسب'], ['Style', 'نمط'], ['Fashion', 'موضة'],
  ['Suit', 'يلائم'], ['Match', 'يتطابق'], ['Try on', 'يقيس'], ['Trend', 'اتجاه']
], [
  ['ما مقاسك؟', 'What is your size?'],
  ['هل يناسبني هذا؟', 'Does this fit me?'],
  ['هذا القميص يلائمك.', 'This shirt suits you.'],
  ['هل يمكنني تجربته؟', 'Can I try it on?']
], [
  ['Can I ___ it on?', ['try', 'fit', 'suit'], 'try', 'Try on.'],
  ['This dress ___ you well.', ['suits', 'fits', 'matches'], 'suits', 'Suit = يليق.'],
  ['"fashion" means:', ['موضة', 'مقاس', 'نوع'], 'موضة', 'الموضة.'],
  ['"trend" means:', ['اتجاه', 'مقاس', 'سعر'], 'اتجاه', 'الاتجاه.']
]),

L(54, 'مفردات: المال والبنوك', [
  ['Account', 'حساب'], ['Cash', 'نقد'], ['Loan', 'قرض'], ['Credit card', 'بطاقة ائتمان'],
  ['Withdraw', 'يسحب'], ['Deposit', 'يودع'], ['Interest', 'فائدة'], ['Balance', 'رصيد']
], [
  ['أريد فتح حساب.', 'I want to open an account.'],
  ['أريد سحب مئة دولار.', 'I want to withdraw one hundred dollars.'],
  ['ما رصيدي؟', 'What is my balance?'],
  ['الدفع بالبطاقة ممكن.', 'Payment by card is possible.']
], [
  ['I want to ___ money.', ['withdraw', 'deposit', 'balance'], 'withdraw', 'سحب.'],
  ['To put money in bank:', ['deposit', 'withdraw', 'loan'], 'deposit', 'إيداع.'],
  ['"loan" means:', ['قرض', 'حساب', 'رصيد'], 'قرض', 'القرض.'],
  ['"balance" means:', ['رصيد', 'قرض', 'فائدة'], 'رصيد', 'الرصيد.']
]),

L(55, 'مفردات: المدينة والحي', [
  ['Neighbourhood', 'حي'], ['Downtown', 'وسط المدينة'], ['Suburb', 'ضاحية'], ['Sidewalk', 'رصيف'],
  ['Traffic', 'مرور'], ['Crossroads', 'تقاطع'], ['Bus stop', 'موقف باص'], ['Skyscraper', 'ناطحة سحاب']
], [
  ['أعيش في حي هادئ.', 'I live in a quiet neighbourhood.'],
  ['وسط المدينة مزدحم.', 'Downtown is crowded.'],
  ['المرور سيئ اليوم.', 'The traffic is bad today.'],
  ['الموقف قريب.', 'The bus stop is near.']
], [
  ['A quiet part of the city:', ['neighbourhood', 'traffic', 'crossroads'], 'neighbourhood', 'الحي.'],
  ['"traffic" means:', ['مرور', 'سيارة', 'شارع'], 'مرور', 'المرور.'],
  ['"downtown" means:', ['وسط المدينة', 'الضاحية', 'الحي'], 'وسط المدينة', 'وسط المدينة.'],
  ['"suburb" means:', ['ضاحية', 'وسط', 'طريق'], 'ضاحية', 'الضاحية.']
]),

L(56, 'مفردات: المنزل والأثاث', [
  ['Furniture', 'أثاث'], ['Sofa', 'أريكة'], ['Wardrobe', 'خزانة ملابس'], ['Shelf', 'رف'],
  ['Carpet', 'سجادة'], ['Curtains', 'ستائر'], ['Ceiling', 'سقف'], ['Floor', 'أرضية']
], [
  ['أثاث المنزل جديد.', 'The furniture is new.'],
  ['الأريكة في غرفة المعيشة.', 'The sofa is in the living room.'],
  ['الستائر جميلة.', 'The curtains are beautiful.'],
  ['الكتاب على الرف.', 'The book is on the shelf.']
], [
  ['We sit on a ___.', ['sofa', 'shelf', 'ceiling'], 'sofa', 'الأريكة.'],
  ['We put clothes in a ___.', ['wardrobe', 'carpet', 'shelf'], 'wardrobe', 'خزانة الملابس.'],
  ['"ceiling" means:', ['سقف', 'أرضية', 'جدار'], 'سقف', 'السقف.'],
  ['"carpet" means:', ['سجادة', 'ستارة', 'رف'], 'سجادة', 'السجادة.']
]),

L(57, 'مفردات: التكنولوجيا والإنترنت', [
  ['Website', 'موقع'], ['App', 'تطبيق'], ['Download', 'يحمّل'], ['Upload', 'يرفع'],
  ['Password', 'كلمة مرور'], ['Username', 'اسم مستخدم'], ['Wi-Fi', 'واي فاي'], ['Charge', 'يشحن']
], [
  ['ما اسم المستخدم؟', 'What is the username?'],
  ['نسيت كلمة المرور.', 'I forgot the password.'],
  ['أريد تحميل التطبيق.', 'I want to download the app.'],
  ['الواي فاي بطيء.', 'The Wi-Fi is slow.']
], [
  ['I need to ___ the file.', ['download', 'charge', 'upload'], 'download', 'يحمّل.'],
  ['You need a ___ to login.', ['password', 'website', 'app'], 'password', 'كلمة المرور.'],
  ['"app" means:', ['تطبيق', 'موقع', 'شاشة'], 'تطبيق', 'تطبيق.'],
  ['"charge" means:', ['يشحن', 'يحمل', 'يرفع'], 'يشحن', 'يشحن.']
]),

L(58, 'مفردات: وسائل التواصل الاجتماعي', [
  ['Post', 'منشور'], ['Like', 'إعجاب'], ['Comment', 'تعليق'], ['Share', 'مشاركة'],
  ['Follower', 'متابع'], ['Feed', 'تغذية'], ['Profile', 'ملف شخصي'], ['Notification', 'إشعار']
], [
  ['أنشر صورة كل يوم.', 'I post a photo every day.'],
  ['إعجابات كثيرة على الصورة.', 'Many likes on the photo.'],
  ['أضفت تعليقاً.', 'I added a comment.'],
  ['لدي إشعارات جديدة.', 'I have new notifications.']
], [
  ['I ___ a photo yesterday.', ['posted', 'post', 'posting'], 'posted', 'الماضي = posted.'],
  ['She has 10,000 ___.', ['followers', 'comments', 'posts'], 'followers', 'متابعين.'],
  ['"profile" means:', ['ملف شخصي', 'منشور', 'إعجاب'], 'ملف شخصي', 'الملف الشخصي.'],
  ['"notification" means:', ['إشعار', 'تعليق', 'مشاركة'], 'إشعار', 'الإشعار.']
]),

L(59, 'مفردات: الاتصالات', [
  ['Call', 'مكالمة'], ['Message', 'رسالة'], ['Text', 'رسالة نصية'], ['Email', 'بريد إلكتروني'],
  ['Chat', 'دردشة'], ['Reply', 'رد'], ['Contact', 'جهة اتصال'], ['Network', 'شبكة']
], [
  ['سأرسل لك رسالة.', 'I will send you a message.'],
  ['أرسلت بريداً إلكترونياً.', 'I sent an email.'],
  ['جاري الشبكة ضعيف.', 'The network is weak.'],
  ['يرجى الرد قريباً.', 'Please reply soon.']
], [
  ['I will send you an ___.', ['email', 'network', 'contact'], 'email', 'بريد إلكتروني.'],
  ['A short digital message:', ['text', 'call', 'network'], 'text', 'رسالة نصية.'],
  ['"reply" means:', ['رد', 'سؤال', 'اتصال'], 'رد', 'الرد.'],
  ['"network" means:', ['شبكة', 'هاتف', 'رسالة'], 'شبكة', 'الشبكة.']
]),

L(60, 'مفردات: الطقس والفصول', [
  ['Forecast', 'توقعات'], ['Temperature', 'درجة الحرارة'], ['Humidity', 'رطوبة'], ['Breeze', 'نسيم'],
  ['Storm', 'عاصفة'], ['Lightning', 'برق'], ['Thunder', 'رعد'], ['Rainbow', 'قوس قزح']
], [
  ['الجو حار ورطب.', 'The weather is hot and humid.'],
  ['هناك عاصفة قادمة.', 'There is a storm coming.'],
  ['درجة الحرارة 30 اليوم.', 'The temperature is 30 today.'],
  ['رأيت قوس قزح.', 'I saw a rainbow.']
], [
  ['The weather station reports a ___ of 25 degrees.', ['temperature', 'humidity', 'breeze'], 'temperature', 'درجة الحرارة.'],
  ['Bright flash in the sky:', ['lightning', 'thunder', 'rainbow'], 'lightning', 'البرق.'],
  ['Loud sound in a storm:', ['thunder', 'breeze', 'humidity'], 'thunder', 'الرعد.'],
  ['"forecast" means:', ['توقعات', 'مطر', 'رياح'], 'توقعات', 'التوقعات.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_A2.push(

L(61, 'مفردات: البيئة', [
  ['Pollution', 'تلوث'], ['Environment', 'بيئة'], ['Recycle', 'يعيد التدوير'], ['Waste', 'نفايات'],
  ['Climate change', 'تغير المناخ'], ['Energy', 'طاقة'], ['Renewable', 'متجدد'], ['Protect', 'يحمي']
], [
  ['نحتاج لحماية البيئة.', 'We need to protect the environment.'],
  ['التلوث مشكلة كبيرة.', 'Pollution is a big problem.'],
  ['يجب إعادة تدوير النفايات.', 'We should recycle waste.'],
  ['الطاقة المتجددة مهمة.', 'Renewable energy is important.']
], [
  ['We must ___ the environment.', ['protect', 'pollute', 'waste'], 'protect', 'يحمي.'],
  ['___ is bad for nature.', ['Pollution', 'Energy', 'Recycle'], 'Pollution', 'التلوث.'],
  ['"renewable" means:', ['متجدد', 'محدود', 'نفايات'], 'متجدد', 'متجدد.'],
  ['"recycle" means:', ['يعيد التدوير', 'يرمي', 'يحرق'], 'يعيد التدوير', 'إعادة التدوير.']
]),

L(62, 'مفردات: الحيوانات والطبيعة', [
  ['Wild animal', 'حيوان بري'], ['Forest', 'غابة'], ['Desert', 'صحراء'], ['Ocean', 'محيط'],
  ['Mountain', 'جبل'], ['River', 'نهر'], ['Lake', 'بحيرة'], ['Island', 'جزيرة']
], [
  ['الأسد حيوان بري.', 'The lion is a wild animal.'],
  ['الغابة مليئة بالأشجار.', 'The forest is full of trees.'],
  ['البحرية مكان جميل.', 'The ocean is a beautiful place.'],
  ['هناك جزيرة صغيرة.', 'There is a small island.']
], [
  ['A large area of trees:', ['forest', 'desert', 'ocean'], 'forest', 'الغابة.'],
  ['A dry area of sand:', ['desert', 'forest', 'lake'], 'desert', 'الصحراء.'],
  ['"mountain" means:', ['جبل', 'نهر', 'بحر'], 'جبل', 'الجبل.'],
  ['"island" means:', ['جزيرة', 'بحيرة', 'نهر'], 'جزيرة', 'الجزيرة.']
]),

L(63, 'مفردات: الرياضة', [
  ['Football', 'كرة القدم'], ['Basketball', 'كرة السلة'], ['Tennis', 'تنس'], ['Swimming', 'سباحة'],
  ['Team', 'فريق'], ['Referee', 'حكم'], ['Coach', 'مدرب'], ['Championship', 'بطولة']
], [
  ['أحب مشاهدة كرة القدم.', 'I love watching football.'],
  ['الفريق فاز بالمباراة.', 'The team won the match.'],
  ['الحكم أعطى بطاقة حمراء.', 'The referee gave a red card.'],
  ['البطولة تبدأ غداً.', 'The championship starts tomorrow.']
], [
  ['A group of players:', ['team', 'match', 'referee'], 'team', 'الفريق.'],
  ['The person in charge of a match:', ['referee', 'coach', 'player'], 'referee', 'الحكم.'],
  ['"coach" means:', ['مدرب', 'لاعب', 'حكم'], 'مدرب', 'المدرب.'],
  ['"championship" means:', ['بطولة', 'مباراة', 'فريق'], 'بطولة', 'البطولة.']
]),

L(64, 'مفردات: الهوايات ووقت الفراغ', [
  ['Hobby', 'هواية'], ['Collect', 'يجمع'], ['Photography', 'تصوير'], ['Gardening', 'بستنة'],
  ['Painting', 'رسم'], ['Knitting', 'حياكة'], ['Chess', 'شطرنج'], ['Fishing', 'صيد']
], [
  ['هوايتي التصوير.', 'My hobby is photography.'],
  ['أحب جمع الطوابع.', 'I love collecting stamps.'],
  ['يلعب الشطرنج كل مساء.', 'He plays chess every evening.'],
  ['البستنة مريحة.', 'Gardening is relaxing.']
], [
  ['My ___ is painting.', ['hobby', 'job', 'time'], 'hobby', 'الهواية.'],
  ['After work, she enjoys ___.', ['painting', 'paint', 'paints'], 'painting', 'Enjoy + V-ing.'],
  ['"collect" means:', ['يجمع', 'يرسم', 'يلعب'], 'يجمع', 'يجمع.'],
  ['"gardening" means:', ['بستنة', 'رسم', 'صيد'], 'بستنة', 'البستنة.']
]),

L(65, 'مفردات: الترفيه والأفلام', [
  ['Movie', 'فيلم'], ['Cinema', 'سينما'], ['Actor', 'ممثل'], ['Director', 'مخرج'],
  ['Plot', 'حبكة'], ['Character', 'شخصية'], ['Sequel', 'جزء ثانٍ'], ['Trailer', 'إعلان']
], [
  ['شاهدت فيلماً رائعاً أمس.', 'I watched a great movie yesterday.'],
  ['المخرج مشهور.', 'The director is famous.'],
  ['الحبكة مثيرة.', 'The plot is interesting.'],
  ['شخصيتي المفضلة هي البطل.', 'My favourite character is the hero.']
], [
  ['The person who makes a film:', ['director', 'actor', 'character'], 'director', 'المخرج.'],
  ['The story of a film:', ['plot', 'trailer', 'sequel'], 'plot', 'الحبكة.'],
  ['"trailer" means:', ['إعلان', 'فيلم', 'مخرج'], 'إعلان', 'الإعلان.'],
  ['"sequel" means:', ['جزء ثانٍ', 'إعلان', 'فيلم أول'], 'جزء ثانٍ', 'الجزء الثاني.']
]),

L(66, 'مفردات: الموسيقى', [
  ['Song', 'أغنية'], ['Singer', 'مغنٍ'], ['Band', 'فرقة'], ['Concert', 'حفل'],
  ['Lyrics', 'كلمات الأغنية'], ['Instrument', 'آلة موسيقية'], ['Album', 'ألبوم'], ['Melody', 'لحن']
], [
  ['هذه أغنيتي المفضلة.', 'This is my favourite song.'],
  ['المغني مشهور.', 'The singer is famous.'],
  ['لدينا حفل الليلة.', 'We have a concert tonight.'],
  ['أعزف على الجيتار.', 'I play the guitar.']
], [
  ['I love this ___.', ['song', 'band', 'album'], 'song', 'الأغنية.'],
  ['A group of musicians:', ['band', 'album', 'singer'], 'band', 'الفرقة.'],
  ['"lyrics" means:', ['كلمات الأغنية', 'لحن', 'آلة'], 'كلمات الأغنية', 'كلمات الأغنية.'],
  ['"instrument" means:', ['آلة موسيقية', 'أغنية', 'ألبوم'], 'آلة موسيقية', 'الآلة.']
]),

L(67, 'مفردات: القراءة والكتب', [
  ['Novel', 'رواية'], ['Author', 'مؤلف'], ['Chapter', 'فصل'], ['Page', 'صفحة'],
  ['Plot', 'حبكة'], ['Genre', 'نوع أدبي'], ['Poem', 'قصيدة'], ['Publisher', 'ناشر']
], [
  ['أقرأ رواية جديدة.', 'I am reading a new novel.'],
  ['المؤلف مشهور.', 'The author is famous.'],
  ['هذا الفصل ممتع.', 'This chapter is interesting.'],
  ['أحب الشعر.', 'I love poetry.']
], [
  ['A long story book:', ['novel', 'poem', 'page'], 'novel', 'رواية.'],
  ['The writer of a book:', ['author', 'publisher', 'reader'], 'author', 'المؤلف.'],
  ['"genre" means:', ['نوع أدبي', 'صفحة', 'فصل'], 'نوع أدبي', 'النوع الأدبي.'],
  ['"chapter" means:', ['فصل', 'صفحة', 'غلاف'], 'فصل', 'الفصل.']
]),

L(68, 'مفردات: العلاقات', [
  ['Relationship', 'علاقة'], ['Friendship', 'صداقة'], ['Marriage', 'زواج'], ['Trust', 'ثقة'],
  ['Respect', 'احترام'], ['Love', 'حب'], ['Partner', 'شريك'], ['Couple', 'زوجان']
], [
  ['علاقتنا قوية.', 'Our relationship is strong.'],
  ['الصداقة كنز.', 'Friendship is a treasure.'],
  ['الثقة أساس أي علاقة.', 'Trust is the base of any relationship.'],
  ['هم زوجان سعيدان.', 'They are a happy couple.']
], [
  ['We have a good ___.', ['relationship', 'marriage', 'couple'], 'relationship', 'العلاقة.'],
  ['You must ___ each other.', ['respect', 'forget', 'ignore'], 'respect', 'يحترم.'],
  ['"trust" means:', ['ثقة', 'حب', 'زواج'], 'ثقة', 'الثقة.'],
  ['"couple" means:', ['زوجان', 'فرد', 'عائلة'], 'زوجان', 'الزوجان.']
]),

L(69, 'مفردات: العائلة والأصدقاء', [
  ['Relative', 'قريب'], ['Close friend', 'صديق مقرب'], ['Best friend', 'أفضل صديق'], ['Neighbour', 'جار'],
  ['Godparents', 'أهل الروحية'], ['In-laws', 'أهل الزوج/الزوجة'], ['Siblings', 'الأشقاء'], ['Twin', 'توأم']
], [
  ['أخي هو أفضل صديق لي.', 'My brother is my best friend.'],
  ['جارنا لطيف.', 'Our neighbour is kind.'],
  ['أشقائي ثلاثة.', 'I have three siblings.'],
  ['هم توأم.', 'They are twins.']
], [
  ['A person living next door:', ['neighbour', 'relative', 'twin'], 'neighbour', 'الجار.'],
  ['Brothers and sisters:', ['siblings', 'relatives', 'twins'], 'siblings', 'الأشقاء.'],
  ['"close friend" means:', ['صديق مقرب', 'جار', 'قريب'], 'صديق مقرب', 'صديق مقرب.'],
  ['"twin" means:', ['توأم', 'ابن عم', 'جار'], 'توأم', 'التوأم.']
]),

L(70, 'مفردات: المشاعر', [
  ['Excited', 'متحمس'], ['Nervous', 'متوتر'], ['Proud', 'فخور'], ['Jealous', 'غيور'],
  ['Disappointed', 'محبط'], ['Grateful', 'ممتن'], ['Confused', 'مرتبك'], ['Worried', 'قلق']
], [
  ['أنا متحمس للرحلة.', 'I am excited about the trip.'],
  ['أنا قلق على الامتحان.', 'I am worried about the exam.'],
  ['أنا فخور بك.', 'I am proud of you.'],
  ['أنا ممتن لمساعدتك.', 'I am grateful for your help.']
], [
  ['I am ___ about the exam.', ['worried', 'proud', 'excited'], 'worried', 'قلق.'],
  ['I feel ___ of my son.', ['proud', 'nervous', 'jealous'], 'proud', 'فخور.'],
  ['"grateful" means:', ['ممتن', 'قلق', 'غاضب'], 'ممتن', 'ممتن.'],
  ['"confused" means:', ['مرتبك', 'سعيد', 'غاضب'], 'مرتبك', 'مرتبك.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_A2.push(

L(71, 'مفردات: الشخصية', [
  ['Outgoing', 'اجتماعي'], ['Shy', 'خجول'], ['Ambitious', 'طموح'], ['Reliable', 'موثوق'],
  ['Honest', 'صادق'], ['Generous', 'كريم'], ['Patient', 'صبور'], ['Selfish', 'أناني']
], [
  ['هو شخص اجتماعي.', 'He is an outgoing person.'],
  ['هي طموحة جداً.', 'She is very ambitious.'],
  ['أختي كريمة.', 'My sister is generous.'],
  ['صديقي موثوق.', 'My friend is reliable.']
], [
  ['Someone who helps others a lot is ___.', ['generous', 'selfish', 'shy'], 'generous', 'كريم.'],
  ['Someone you can trust is ___.', ['reliable', 'shy', 'lazy'], 'reliable', 'موثوق.'],
  ['"outgoing" means:', ['اجتماعي', 'خجول', 'أناني'], 'اجتماعي', 'اجتماعي.'],
  ['Opposite of selfish:', ['generous', 'shy', 'lazy'], 'generous', 'كريم.']
]),

L(72, 'مفردات: وصف الأشخاص (المظهر)', [
  ['Curly hair', 'شعر مجعد'], ['Straight hair', 'شعر مستقيم'], ['Bald', 'أصلع'], ['Beard', 'لحية'],
  ['Moustache', 'شارب'], ['Freckles', 'نمش'], ['Slim', 'نحيف'], ['Overweight', 'سمين']
], [
  ['أخي لديه شعر مجعد.', 'My brother has curly hair.'],
  ['الرجل أصلع.', 'The man is bald.'],
  ['جدي لديه لحية.', 'My grandfather has a beard.'],
  ['هي نحيفة وطويلة.', 'She is slim and tall.']
], [
  ['He has ___ hair.', ['curly', 'curls', 'curling'], 'curly', 'شعر مجعد.'],
  ['A man with no hair is ___.', ['bald', 'hairy', 'slim'], 'bald', 'أصلع.'],
  ['Hair above the mouth:', ['moustache', 'beard', 'freckles'], 'moustache', 'شارب.'],
  ['"slim" means:', ['نحيف', 'سمين', 'طويل'], 'نحيف', 'نحيف.']
]),

L(73, 'مفردات: وصف الأماكن', [
  ['Crowded', 'مزدحم'], ['Peaceful', 'هادئ'], ['Polluted', 'ملوث'], ['Modern', 'حديث'],
  ['Historic', 'تاريخي'], ['Colourful', 'ملوّن'], ['Noisy', 'صاخب'], ['Lively', 'حيوي']
], [
  ['المدينة مزدحمة جداً.', 'The city is very crowded.'],
  ['القرية هادئة.', 'The village is peaceful.'],
  ['هذا حي تاريخي.', 'This is a historic area.'],
  ['السوق حيوي.', 'The market is lively.']
], [
  ['A quiet place is ___.', ['peaceful', 'noisy', 'crowded'], 'peaceful', 'هادئ.'],
  ['A place with many people:', ['crowded', 'empty', 'peaceful'], 'crowded', 'مزدحم.'],
  ['"historic" means:', ['تاريخي', 'حديث', 'ملوث'], 'تاريخي', 'تاريخي.'],
  ['"lively" means:', ['حيوي', 'هادئ', 'قذر'], 'حيوي', 'حيوي.']
]),

L(74, 'مفردات: وصف الأشياء', [
  ['Soft', 'ناعم'], ['Hard', 'صلب'], ['Heavy', 'ثقيل'], ['Light', 'خفيف'],
  ['Smooth', 'أملس'], ['Rough', 'خشن'], ['Sharp', 'حاد'], ['Broken', 'مكسور']
], [
  ['السرير ناعم.', 'The bed is soft.'],
  ['السكين حاد.', 'The knife is sharp.'],
  ['هذه الحقيبة ثقيلة.', 'This bag is heavy.'],
  ['الهاتف مكسور.', 'The phone is broken.']
], [
  ['The knife is very ___.', ['sharp', 'soft', 'smooth'], 'sharp', 'حاد.'],
  ['Opposite of heavy:', ['light', 'hard', 'sharp'], 'light', 'خفيف.'],
  ['"smooth" means:', ['أملس', 'خشن', 'حاد'], 'أملس', 'أملس.'],
  ['"broken" means:', ['مكسور', 'جديد', 'قوي'], 'مكسور', 'مكسور.']
]),

L(75, 'مفردات: وسائل النقل والاتجاهات', [
  ['Roundabout', 'دوّار'], ['Traffic lights', 'إشارة مرور'], ['Motorway', 'طريق سريع'], ['Pavement', 'رصيف'],
  ['Junction', 'تقاطع'], ['Bridge', 'جسر'], ['Tunnel', 'نفق'], ['Round trip', 'ذهاب وعودة']
], [
  ['انعطف عند الإشارة.', 'Turn at the traffic lights.'],
  ['الجسر طويل.', 'The bridge is long.'],
  ['النفق مظلم.', 'The tunnel is dark.'],
  ['أريد تذكرة ذهاب وعودة.', 'I want a round trip ticket.']
], [
  ['Stop at the ___.', ['traffic lights', 'bridge', 'tunnel'], 'traffic lights', 'إشارة مرور.'],
  ['A road over water:', ['bridge', 'tunnel', 'junction'], 'bridge', 'جسر.'],
  ['"roundabout" means:', ['دوّار', 'نفق', 'جسر'], 'دوّار', 'الدوّار.'],
  ['"round trip" means:', ['ذهاب وعودة', 'ذهاب فقط', 'عودة فقط'], 'ذهاب وعودة', 'ذهاب وعودة.']
]),

L(76, 'مفردات: الأعياد والاحتفالات', [
  ['Celebrate', 'يحتفل'], ['Tradition', 'تقليد'], ['Fireworks', 'ألعاب نارية'], ['Parade', 'استعراض'],
  ['Candle', 'شمعة'], ['Gift', 'هدية'], ['Ceremony', 'حفل'], ['Guest', 'ضيف']
], [
  ['نحتفل بالعيد غداً.', 'We celebrate the holiday tomorrow.'],
  ['هذا تقليد قديم.', 'This is an old tradition.'],
  ['هناك ألعاب نارية.', 'There are fireworks.'],
  ['نحن مدعوون كضيوف.', 'We are invited as guests.']
], [
  ['We ___ the New Year.', ['celebrate', 'celebrates', 'celebrating'], 'celebrate', 'نحتفل.'],
  ['Bright lights in the sky:', ['fireworks', 'candles', 'parade'], 'fireworks', 'ألعاب نارية.'],
  ['"tradition" means:', ['تقليد', 'احتفال', 'هدية'], 'تقليد', 'التقليد.'],
  ['"parade" means:', ['استعراض', 'حفل', 'هدية'], 'استعراض', 'الاستعراض.']
]),

L(77, 'مفردات: الثقافة والتقاليد', [
  ['Culture', 'ثقافة'], ['Custom', 'عرف'], ['Heritage', 'تراث'], ['Language', 'لغة'],
  ['Belief', 'معتقد'], ['Festival', 'مهرجان'], ['Folklore', 'فلكلور'], ['Generation', 'جيل']
], [
  ['الثقافة العربية غنية.', 'Arab culture is rich.'],
  ['هذا عرف قديم.', 'This is an old custom.'],
  ['اللغة جزء من الثقافة.', 'Language is part of culture.'],
  ['هذا التراث يجب حمايته.', 'This heritage must be protected.']
], [
  ['___ is part of our identity.', ['Culture', 'Weather', 'Traffic'], 'Culture', 'الثقافة.'],
  ['A tradition passed down:', ['custom', 'language', 'belief'], 'custom', 'العرف.'],
  ['"heritage" means:', ['تراث', 'ثقافة', 'لغة'], 'تراث', 'التراث.'],
  ['"generation" means:', ['جيل', 'مهرجان', 'عرف'], 'جيل', 'الجيل.']
]),

L(78, 'مفردات: الأخبار والإعلام', [
  ['News', 'أخبار'], ['Newspaper', 'صحيفة'], ['Journalist', 'صحفي'], ['Headline', 'عنوان رئيسي'],
  ['Article', 'مقال'], ['Broadcast', 'بث'], ['Channel', 'قناة'], ['Report', 'تقرير']
], [
  ['قرأت الخبر اليوم.', 'I read the news today.'],
  ['الصحفي يكتب مقالاً.', 'The journalist writes an article.'],
  ['ما هي القناة المفضلة لديك؟', 'What is your favourite channel?'],
  ['التقرير مفصل.', 'The report is detailed.']
], [
  ['The title of a news story:', ['headline', 'article', 'report'], 'headline', 'العنوان.'],
  ['A person who writes news:', ['journalist', 'driver', 'teacher'], 'journalist', 'الصحفي.'],
  ['"broadcast" means:', ['بث', 'قراءة', 'كتابة'], 'بث', 'البث.'],
  ['"channel" means:', ['قناة', 'صحيفة', 'مقال'], 'قناة', 'القناة.']
]),

L(79, 'مفردات: المجتمع والسياسة', [
  ['Government', 'حكومة'], ['Citizen', 'مواطن'], ['Election', 'انتخابات'], ['Vote', 'تصويت'],
  ['Law', 'قانون'], ['Rights', 'حقوق'], ['Society', 'مجتمع'], ['Public', 'عام']
], [
  ['الحكومة أعلنت قراراً جديداً.', 'The government announced a new decision.'],
  ['لكل مواطن حقوق.', 'Every citizen has rights.'],
  ['الانتخابات الشهر القادم.', 'The election is next month.'],
  ['القانون يطبق على الجميع.', 'The law applies to everyone.']
], [
  ['People choose leaders by ___.', ['election', 'law', 'society'], 'election', 'الانتخابات.'],
  ['A member of a country:', ['citizen', 'tourist', 'guest'], 'citizen', 'المواطن.'],
  ['"government" means:', ['حكومة', 'قانون', 'مجتمع'], 'حكومة', 'الحكومة.'],
  ['"rights" means:', ['حقوق', 'قوانين', 'مواطنون'], 'حقوق', 'الحقوق.']
]),

L(80, 'مفردات: الطوارئ', [
  ['Emergency', 'طارئ'], ['Ambulance', 'إسعاف'], ['Fire brigade', 'إطفاء'], ['Accident', 'حادث'],
  ['Injured', 'مصاب'], ['Rescue', 'إنقاذ'], ['Warning', 'تحذير'], ['Danger', 'خطر']
], [
  ['اتصل بالإسعاف!', 'Call an ambulance!'],
  ['كان هناك حادث أمس.', 'There was an accident yesterday.'],
  ['رجل مصاب يحتاج مساعدة.', 'An injured man needs help.'],
  ['هذا تحذير خطير.', 'This is a serious warning.']
], [
  ['Call an ___ quickly!', ['ambulance', 'account', 'apple'], 'ambulance', 'الإسعاف.'],
  ['A person hurt in an accident:', ['injured', 'rescue', 'danger'], 'injured', 'مصاب.'],
  ['"rescue" means:', ['إنقاذ', 'خطر', 'تحذير'], 'إنقاذ', 'الإنقاذ.'],
  ['"warning" means:', ['تحذير', 'إسعاف', 'حادث'], 'تحذير', 'التحذير.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_A2.push(

L(81, 'مفردات: الشرطة والأمن', [
  ['Police', 'شرطة'], ['Thief', 'لص'], ['Steal', 'يسرق'], ['Robbery', 'سرقة'],
  ['Witness', 'شاهد'], ['Suspect', 'مشتبه به'], ['Arrest', 'يعتقل'], ['Investigate', 'يحقق']
], [
  ['اتصل بالشرطة.', 'Call the police.'],
  ['اللص سرق حقيبتي.', 'The thief stole my bag.'],
  ['الشرطة تحقق في السرقة.', 'Police are investigating the robbery.'],
  ['شاهد رأى الحادثة.', 'A witness saw the incident.']
], [
  ['He ___ my phone.', ['stole', 'steal', 'stealing'], 'stole', 'الماضي من steal = stole.'],
  ['The police will ___ him.', ['arrest', 'steal', 'witness'], 'arrest', 'يعتقل.'],
  ['A person who saw the crime:', ['witness', 'thief', 'police'], 'witness', 'الشاهد.'],
  ['"investigate" means:', ['يحقق', 'يعتقل', 'يسرق'], 'يحقق', 'يحقق.']
]),

L(82, 'تعبيرات زمنية', [
  ['In the morning', 'في الصباح'], ['At night', 'في الليل'], ['Last week', 'الأسبوع الماضي'], ['Next year', 'العام القادم'],
  ['At the moment', 'في هذه اللحظة'], ['In a few days', 'بعد أيام قليلة'], ['By then', 'بحلول ذلك الحين'], ['From now on', 'من الآن']
], [
  ['أذهب للعمل في الصباح.', 'I go to work in the morning.'],
  ['أقرأ في الليل.', 'I read at night.'],
  ['زارني الأسبوع الماضي.', 'He visited me last week.'],
  ['سأبدأ من الآن.', 'I will start from now on.']
], [
  ['I read ___.', ['at night', 'in the night', 'on night'], 'at night', 'At night.'],
  ['We will meet ___ a few days.', ['in', 'on', 'at'], 'in', 'In + فترة.'],
  ['"from now on" means:', ['من الآن', 'قبل الآن', 'بعد غد'], 'من الآن', 'من الآن.'],
  ['"at the moment" means:', ['في هذه اللحظة', 'مؤخراً', 'قريباً'], 'في هذه اللحظة', 'في هذه اللحظة.']
]),

L(83, 'الأرقام والقياسات', [
  ['Height', 'طول'], ['Weight', 'وزن'], ['Width', 'عرض'], ['Depth', 'عمق'],
  ['Kilometre', 'كيلومتر'], ['Kilogram', 'كيلوجرام'], ['Litre', 'لتر'], ['Percentage', 'نسبة مئوية']
], [
  ['ما طولك؟', 'What is your height?'],
  ['وزني 70 كيلوجراماً.', 'My weight is 70 kilograms.'],
  ['المسافة عشرة كيلومترات.', 'The distance is ten kilometres.'],
  ['عشرون بالمئة خصم.', 'Twenty percent discount.']
], [
  ['What is your ___?', ['height', 'width', 'depth'], 'height', 'الطول.'],
  ['We measure weight in ___.', ['kilograms', 'litres', 'metres'], 'kilograms', 'الكيلوجرام.'],
  ['"litre" is used for:', ['السوائل', 'الطول', 'الوزن'], 'السوائل', 'السوائل.'],
  ['"percentage" means:', ['نسبة مئوية', 'طول', 'وزن'], 'نسبة مئوية', 'النسبة المئوية.']
]),

L(84, 'تكوين الكلمات: أسماء من أفعال', [
  ['Decide', 'يقرر → Decision'], ['Agree', 'يوافق → Agreement'], ['Improve', 'يحسن → Improvement'], ['Develop', 'يطور → Development'],
  ['Produce', 'ينتج → Production'], ['Invent', 'يخترع → Invention'], ['Achieve', 'يحقق → Achievement'], ['Enjoy', 'يستمتع → Enjoyment']
], [
  ['اتخذ قراراً مهماً.', 'He made an important decision.'],
  ['تطورت المدينة بسرعة.', 'The city’s development was fast.'],
  ['هذا اختراع عظيم.', 'This is a great invention.'],
  ['أنجزنا هدفنا.', 'We achieved our goal.']
], [
  ['He made a ___ to leave.', ['decision', 'decide', 'deciding'], 'decision', 'اسم من decide = decision.'],
  ['The ___ of the product was successful.', ['production', 'produce', 'producing'], 'production', 'اسم من produce.'],
  ['"invention" comes from:', ['invent', 'inventor', 'inventing'], 'invent', 'من فعل invent.'],
  ['"achievement" comes from:', ['achieve', 'achieving', 'achieved'], 'achieve', 'من achieve.']
]),

L(85, 'تكوين الكلمات: صفات من أسماء', [
  ['Beauty → Beautiful', 'جمال → جميل'], ['Danger → Dangerous', 'خطر → خطير'], ['Help → Helpful', 'مساعدة → مفيد'], ['Care → Careful', 'عناية → حذر'],
  ['Health → Healthy', 'صحة → صحي'], ['Power → Powerful', 'قوة → قوي'], ['Success → Successful', 'نجاح → ناجح'], ['Comfort → Comfortable', 'راحة → مريح']
], [
  ['الطقس جميل.', 'The weather is beautiful.'],
  ['الطريق خطير.', 'The road is dangerous.'],
  ['هذا الكتاب مفيد.', 'This book is helpful.'],
  ['هو شخص ناجح.', 'He is a successful person.']
], [
  ['The city is ___.', ['beautiful', 'beauty', 'beautify'], 'beautiful', 'صفة.'],
  ['Food is important for ___ living.', ['healthy', 'health', 'healthily'], 'healthy', 'صفة.'],
  ['"successful" comes from:', ['success', 'succeed', 'successfully'], 'success', 'من success.'],
  ['"comfortable" means:', ['مريح', 'قوي', 'جميل'], 'مريح', 'مريح.']
]),

L(86, 'البادئات الشائعة', [
  ['Un-', 'غير (unhappy)'], ['Dis-', 'غير (disagree)'], ['Re-', 'إعادة (redo)'], ['Pre-', 'قبل (preview)'],
  ['Mis-', 'خطأ (misunderstand)'], ['Over-', 'مفرط (overwork)'], ['Under-', 'تحت (underline)'], ['Im-', 'غير (impossible)']
], [
  ['هو غير سعيد.', 'He is unhappy.'],
  ['لا أوافق.', 'I disagree.'],
  ['أعد قراءة الدرس.', 'Re-read the lesson.'],
  ['هذا مستحيل.', 'This is impossible.']
], [
  ['The opposite of "happy":', ['unhappy', 'happy', 'happily'], 'unhappy', 'Un- نفي.'],
  ['Opposite of "agree":', ['disagree', 'agree', 'agreement'], 'disagree', 'Dis-.'],
  ['"re-" means:', ['إعادة', 'قبل', 'خطأ'], 'إعادة', 'إعادة.'],
  ['"impossible" means:', ['مستحيل', 'ممكن', 'صعب'], 'مستحيل', 'مستحيل.']
]),

L(87, 'اللواحق الشائعة', [
  ['-er (teacher)', 'فاعل'], ['-ist (artist)', 'شخص'], ['-ness (happiness)', 'اسم'], ['-ment (movement)', 'اسم'],
  ['-ful (useful)', 'صفة'], ['-less (careless)', 'بدون'], ['-ly (quickly)', 'ظرف'], ['-able (enjoyable)', 'قابل لـ']
], [
  ['المعلم يشرح.', 'The teacher explains.'],
  ['السعادة مهمة.', 'Happiness is important.'],
  ['هذا مفيد.', 'This is useful.'],
  ['هذا لا فائدة منه.', 'This is useless.']
], [
  ['A person who teaches:', ['teacher', 'teach', 'teaching'], 'teacher', '-er.'],
  ['"happiness" is a:', ['اسم', 'فعل', 'ظرف'], 'اسم', '-ness اسم.'],
  ['"useful" means:', ['مفيد', 'غير مفيد', 'سريع'], 'مفيد', '-ful صفة.'],
  ['"careless" means:', ['مهمل', 'حذر', 'سريع'], 'مهمل', '-less بدون.']
]),

L(88, 'التلازم اللفظي: make / do', [
  ['Make a decision', 'يتخذ قراراً'], ['Make a mistake', 'يرتكب خطأ'], ['Make money', 'يكسب مالاً'], ['Make progress', 'يحرز تقدماً'],
  ['Do homework', 'يعمل واجباً'], ['Do business', 'يمارس تجارة'], ['Do a favour', 'يقدم خدمة'], ['Do exercise', 'يمارس تمارين']
], [
  ['اتخذت قراراً صعباً.', 'I made a difficult decision.'],
  ['لا ترتكب خطأ.', 'Don’t make a mistake.'],
  ['أعمل واجبي كل مساء.', 'I do my homework every evening.'],
  ['هل يمكنك أن تقدم لي خدمة؟', 'Can you do me a favour?']
], [
  ['I ___ a decision.', ['made', 'did', 'took'], 'made', 'Make a decision.'],
  ['She ___ her homework.', ['did', 'made', 'took'], 'did', 'Do homework.'],
  ['"make a mistake" means:', ['يرتكب خطأ', 'يصحح خطأ', 'ينسى'], 'يرتكب خطأ', 'يرتكب خطأ.'],
  ['"do a favour" means:', ['يقدم خدمة', 'يأخذ خدمة', 'يرفض'], 'يقدم خدمة', 'يقدم خدمة.']
]),

L(89, 'التلازم اللفظي: have / take', [
  ['Have breakfast', 'يتناول الإفطار'], ['Have a shower', 'يستحم'], ['Have fun', 'يستمتع'], ['Have a look', 'يلقي نظرة'],
  ['Take a photo', 'يلتقط صورة'], ['Take a break', 'يأخذ استراحة'], ['Take a bus', 'يستقل باصاً'], ['Take care', 'يعتني / اعتن بنفسك']
], [
  ['أتناول الإفطار في السابعة.', 'I have breakfast at seven.'],
  ['استمتعنا كثيراً.', 'We had a lot of fun.'],
  ['التقط صورة.', 'Take a photo.'],
  ['أخذ استراحة قصيرة.', 'Take a short break.']
], [
  ['We ___ breakfast at 8.', ['have', 'take', 'do'], 'have', 'Have breakfast.'],
  ['Can you ___ a photo?', ['take', 'have', 'do'], 'take', 'Take a photo.'],
  ['"have fun" means:', ['يستمتع', 'يحزن', 'يعمل'], 'يستمتع', 'يستمتع.'],
  ['"take care" means:', ['اعتن بنفسك', 'اذهب', 'اهرب'], 'اعتن بنفسك', 'اعتن بنفسك.']
]),

L(90, 'التعابير الاصطلاحية (Idioms)', [
  ['Piece of cake', 'أمر سهل'], ['Break the ice', 'يكسر الجليد'], ['Once in a blue moon', 'نادراً'], ['Cost an arm and a leg', 'غالٍ جداً'],
  ['Hit the books', 'يذاكر بجد'], ['Under the weather', 'متعب/مريض'], ['Let the cat out of the bag', 'يفشي السر'], ['On cloud nine', 'في قمة السعادة']
], [
  ['هذا الامتحان قطعة كعكة.', 'This exam is a piece of cake.'],
  ['أذاكر بجد هذا الأسبوع.', 'I hit the books this week.'],
  ['أشعر بتعب اليوم.', 'I feel under the weather today.'],
  ['هو في قمة السعادة.', 'He is on cloud nine.']
], [
  ['"Piece of cake" means:', ['أمر سهل', 'طعام', 'كعكة حقيقية'], 'أمر سهل', 'سهل جداً.'],
  ['"Under the weather" means:', ['متعب / مريض', 'تحت المطر', 'سعيد'], 'متعب / مريض', 'متعب.'],
  ['"Once in a blue moon" means:', ['نادراً', 'دائماً', 'كل يوم'], 'نادراً', 'نادراً.'],
  ['"Hit the books" means:', ['يذاكر بجد', 'يضرب كتباً', 'يقرأ رواية'], 'يذاكر بجد', 'يذاكر.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_A2.push(

L(91, 'أفعال مركبة: السفر', [
  ['Check in', 'يسجل الوصول'], ['Check out', 'يسجل المغادرة'], ['Take off', 'تقلع الطائرة'], ['Land', 'تهبط'],
  ['Get on', 'يركب'], ['Get off', 'ينزل من'], ['Set off', 'ينطلق'], ['Pick up', 'يلتقط / يستقل']
], [
  ['تقلع الطائرة في العاشرة.', 'The plane takes off at ten.'],
  ['نزل من الحافلة.', 'He got off the bus.'],
  ['سننطلق مبكراً غداً.', 'We will set off early tomorrow.'],
  ['سألتقطك من المطار.', 'I will pick you up from the airport.']
], [
  ['The plane ___ at 9.', ['takes off', 'gets off', 'picks up'], 'takes off', 'تقلع.'],
  ['She ___ the train.', ['got on', 'got off', 'set off'], 'got on', 'تركب.'],
  ['"pick up" means:', ['يلتقط / يستقل', 'ينزل', 'يسجل'], 'يلتقط / يستقل', 'يلتقط.'],
  ['"check in" means:', ['يسجل الوصول', 'يسجل المغادرة', 'يطير'], 'يسجل الوصول', 'تسجيل الوصول.']
]),

L(92, 'أفعال مركبة: الحياة اليومية', [
  ['Get along', 'يتفاهم'], ['Look after', 'يعتني'], ['Turn down', 'يرفض / يخفض'], ['Turn up', 'يرفع / يحضر'],
  ['Bring up', 'يربي'], ['Put off', 'يؤجل'], ['Take up', 'يبدأ في'], ['Work out', 'يتمرن / ينجح']
], [
  ['أتفاهم مع أخي.', 'I get along with my brother.'],
  ['أعتني بأختي الصغيرة.', 'I look after my little sister.'],
  ['أجلنا الاجتماع.', 'We put off the meeting.'],
  ['بدأت في تعلم الجيتار.', 'I took up playing the guitar.']
], [
  ['I ___ with my boss.', ['get along', 'get up', 'get off'], 'get along', 'يتفاهم.'],
  ['We had to ___ the meeting.', ['put off', 'put on', 'put up'], 'put off', 'يؤجل.'],
  ['"look after" means:', ['يعتني بـ', 'يبحث عن', 'ينظر'], 'يعتني بـ', 'يعتني بـ.'],
  ['"take up" means:', ['يبدأ في', 'يترك', 'يأخذ'], 'يبدأ في', 'يبدأ في.']
]),

L(93, 'الطلبات المهذبة', [
  ['Could you', 'هل يمكنك'], ['Would you mind', 'هل تمانع'], ['May I', 'هل يمكنني'], ['Do you mind if', 'هل تمانع إذا'],
  ['I was wondering if', 'كنت أتساءل إذا'], ['Please', 'من فضلك'], ['Kindly', 'بلطف'], ['Sorry to bother you', 'آسف على الإزعاج']
], [
  ['هل يمكنك إغلاق الباب بهدوء؟', 'Could you close the door quietly?'],
  ['هل تمانع في إغلاق الباب؟', 'Would you mind closing the door?'],
  ['هل يمكنني الجلوس هنا؟', 'May I sit here?'],
  ['كنت أتساءل إن كان بإمكانك المساعدة.', 'I was wondering if you could help.']
], [
  ['___ you close the window?', ['Could', 'Are', 'Do'], 'Could', 'طلب مهذب.'],
  ['___ I come in?', ['May', 'Am', 'Do'], 'May', 'May I.'],
  ['"Would you mind" is followed by:', ['V-ing', 'to + V', 'V'], 'V-ing', 'Would you mind + V-ing.'],
  ['"Could you" is:', ['مهذب', 'وقح', 'أمر'], 'مهذب', 'مهذب.']
]),

L(94, 'تقديم النصيحة', [
  ['Should', 'ينبغي'], ['Ought to', 'ينبغي'], ['Had better', 'من الأفضل'], ['Why don’t you', 'لمَ لا'],
  ['If I were you', 'لو كنت مكانك'], ['Try to', 'حاول أن'], ['It’s a good idea', 'فكرة جيدة'], ['Suggest', 'يقترح']
], [
  ['ينبغي لك أن تأخذ استراحة قصيرة.', 'You should take a short break.'],
  ['من الأفضل أن ترى الطبيب.', 'You had better see a doctor.'],
  ['لو كنت مكانك، سأعتذر.', 'If I were you, I would apologize.'],
  ['لمَ لا تحاول مرة أخرى؟', 'Why don’t you try again?']
], [
  ['If the fever continues, you ___ see a doctor.', ['should', 'should to', 'shoulds'], 'should', 'Should + V.'],
  ['If I ___ you, I would go.', ['were', 'am', 'will be'], 'were', 'If I were you.'],
  ['"Why don’t you" is used for:', ['النصيحة', 'السؤال', 'الرفض'], 'النصيحة', 'النصيحة.'],
  ['"had better" is followed by:', ['فعل أساسي', 'V-ing', 'اسم'], 'فعل أساسي', 'Had better + V.']
]),

L(95, 'التعبير عن الرأي', [
  ['In my opinion', 'في رأيي'], ['I think', 'أعتقد'], ['I believe', 'أؤمن'], ['Personally', 'شخصياً'],
  ['As far as I know', 'حسب علمي'], ['From my point of view', 'من وجهة نظري'], ['It seems to me', 'يبدو لي'], ['I’m sure', 'أنا متأكد']
], [
  ['في رأيي، هذا أفضل.', 'In my opinion, this is better.'],
  ['أعتقد أنك على حق.', 'I think you are right.'],
  ['شخصياً، لا أوافق.', 'Personally, I disagree.'],
  ['من وجهة نظري، إنه خيار جيد.', 'From my point of view, it’s a good choice.']
], [
  ['___ my opinion, this is good.', ['In', 'On', 'At'], 'In', 'In my opinion.'],
  ['I ___ you are right.', ['think', 'thinking', 'thoughts'], 'think', 'I think.'],
  ['"personally" means:', ['شخصياً', 'رسمياً', 'علنياً'], 'شخصياً', 'شخصياً.'],
  ['"from my point of view" means:', ['من وجهة نظري', 'من أجلي', 'ضدي'], 'من وجهة نظري', 'من وجهة نظري.']
]),

L(96, 'الموافقة والاختلاف', [
  ['I agree', 'أوافق'], ['I disagree', 'لا أوافق'], ['You’re right', 'أنت على حق'], ['I don’t think so', 'لا أعتقد ذلك'],
  ['That’s true', 'هذا صحيح'], ['I see your point', 'أفهم وجهة نظرك'], ['I’m afraid I disagree', 'أخشى أنني لا أوافق'], ['Exactly', 'بالضبط']
], [
  ['أوافق معك.', 'I agree with you.'],
  ['لا أتفق مع هذا الاقتراح.', 'I do not agree with this proposal.'],
  ['أنت على حق تماماً.', 'You are absolutely right.'],
  ['أخشى أنني لا أوافق.', 'I’m afraid I disagree.']
], [
  ['I ___ with you.', ['agree', 'agreement', 'agrees'], 'agree', 'أوافق.'],
  ['That’s ___ true.', ['absolutely', 'absolute', 'absolutly'], 'absolutely', 'Absolutely true.'],
  ['To express disagreement:', ['I don’t think so', 'Exactly', 'That’s true'], 'I don’t think so', 'لا أعتقد.'],
  ['"I see your point" means:', ['أفهم وجهة نظرك', 'أوافق', 'لا أوافق'], 'أفهم وجهة نظرك', 'أفهم وجهة نظرك.']
]),

L(97, 'تقديم الاقتراحات', [
  ['Let’s', 'دعنا'], ['How about', 'ما رأيك بـ'], ['What about', 'ماذا عن'], ['Why don’t we', 'لمَ لا'],
  ['Shall we', 'هل'], ['I suggest', 'أقترح'], ['We could', 'يمكننا'], ['That sounds', 'يبدو']
], [
  ['دعنا نخرج الليلة.', 'Let’s go out tonight.'],
  ['ما رأيك في فيلم؟', 'How about a movie?'],
  ['لمَ لا نأكل هنا؟', 'Why don’t we eat here?'],
  ['يبدو ذلك جيداً.', 'That sounds good.']
], [
  ['___ go to the park.', ['Let’s', 'Let', 'We'], 'Let’s', 'Let’s = دعنا.'],
  ['How about ___ a coffee?', ['having', 'have', 'to have'], 'having', 'How about + V-ing.'],
  ['"Shall we" is used for:', ['الاقتراح', 'الأمر', 'الرفض'], 'الاقتراح', 'الاقتراح.'],
  ['"That sounds" is followed by:', ['صفة', 'اسم', 'فعل'], 'صفة', 'That sounds + adj.']
]),

L(98, 'التسوق والشكاوى', [
  ['Complain', 'يشتكي'], ['Faulty', 'معيب'], ['Refund', 'استرداد'], ['Exchange', 'استبدال'],
  ['Warranty', 'ضمان'], ['Manager', 'مدير'], ['Sorry for the inconvenience', 'آسف على الإزعاج'], ['Solve', 'يحل']
], [
  ['أريد أن أشتكي.', 'I would like to complain.'],
  ['هذا المنتج معيب.', 'This product is faulty.'],
  ['أريد استرداد أموالي.', 'I want a refund.'],
  ['هل يمكنني استبداله؟', 'Can I exchange it?']
], [
  ['This product is ___.', ['faulty', 'healthy', 'friendly'], 'faulty', 'معيب.'],
  ['I want a ___.', ['refund', 'menu', 'key'], 'refund', 'استرداد.'],
  ['"warranty" means:', ['ضمان', 'فاتورة', 'خصم'], 'ضمان', 'ضمان.'],
  ['"complain" means:', ['يشتكي', 'يشتري', 'يبيع'], 'يشتكي', 'يشتكي.']
]),

L(99, 'المحادثات الهاتفية المتقدمة', [
  ['Speak to', 'يتحدث إلى'], ['Hold on', 'انتظر'], ['Leave a message', 'يترك رسالة'], ['Call back', 'يعاود الاتصال'],
  ['The line is busy', 'الخط مشغول'], ['Wrong number', 'رقم خطأ'], ['Ring', 'يرن'], ['Cut off', 'ينقطع']
], [
  ['هل يمكنني التحدث إلى أحمد؟', 'Can I speak to Ahmed?'],
  ['انتظر لحظة من فضلك.', 'Hold on a moment, please.'],
  ['سأعاود الاتصال لاحقاً.', 'I will call back later.'],
  ['الخط مشغول.', 'The line is busy.']
], [
  ['Can I ___ to Ali?', ['speak', 'tell', 'say'], 'speak', 'Speak to.'],
  ['I will ___ back later.', ['call', 'ring', 'hold'], 'call', 'Call back.'],
  ['"the line is busy" means:', ['الخط مشغول', 'الخط مقطوع', 'الخط خاطئ'], 'الخط مشغول', 'مشغول.'],
  ['"wrong number" means:', ['رقم خطأ', 'الرقم صحيح', 'مكالمة'], 'رقم خطأ', 'رقم خطأ.']
]),

L(100, 'مراجعة نهائية شاملة A2', [
  ['Experience', 'خبرة'], ['Improve', 'يحسن'], ['Achieve', 'يحقق'], ['Opportunity', 'فرصة'],
  ['Challenge', 'تحدٍ'], ['Confident', 'واثق'], ['Success', 'نجاح'], ['Journey', 'رحلة']
], [
  ['تعلمت من تجربتي.', 'I learned from my experience.'],
  ['أريد تحسين لغتي.', 'I want to improve my language.'],
  ['هذه فرصة رائعة.', 'This is a great opportunity.'],
  ['التحديات تجعلنا أقوى.', 'Challenges make us stronger.']
], [
  ['I want to ___ my English.', ['improve', 'improvement', 'improving'], 'improve', 'فعل = improve.'],
  ['This is a great ___.', ['opportunity', 'confident', 'journey'], 'opportunity', 'فرصة.'],
  ['"success" means:', ['نجاح', 'فشل', 'تحدٍ'], 'نجاح', 'النجاح.'],
  ['"confident" means:', ['واثق', 'خائف', 'حزين'], 'واثق', 'واثق.']
])

);

/* ===== فحص السلامة ===== */
(function validateA2() {
  const lessons = window.LESSONS_A2;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'a2-' + String(index + 1).padStart(3, '0');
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
    console.error('A2 validation errors:', errors);
  } else {
    console.log('A2 loaded successfully: 100 lessons.');
  }
})();

})();