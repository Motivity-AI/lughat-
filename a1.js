/* ============================================================================
 * lessons-a1.js — A1 Curriculum (100 lessons, enhanced v3 — fixed)
 * Schema (JSDoc):
 *   @typedef {Object} Word
 *   @property {string} en
 *   @property {string} ar
 *   @property {string|null} ipa
 *
 *   @typedef {Object} Sentence
 *   @property {string} ar
 *   @property {string} en
 *
 *   @typedef {Object} MCQ
 *   @property {'mcq'} type
 *   @property {string} q
 *   @property {string[]} options
 *   @property {string} answer
 *   @property {string} explanation
 *
 *   @typedef {Object} Fill
 *   @property {'fill'} type
 *   @property {string} q
 *   @property {string} answer
 *   @property {string} hint
 *   @property {string} explanation
 *
 *   @typedef {Object} Order
 *   @property {'order'} type
 *   @property {string[]} words
 *   @property {string} answer
 *   @property {string} explanation
 *
 *   @typedef {Object} Translate
 *   @property {'translate'} type
 *   @property {'ar'|'en'} from
 *   @property {'ar'|'en'} to
 *   @property {string} q
 *   @property {string} answer
 *   @property {string} explanation
 *
 *   @typedef {Object} Match
 *   @property {'match'} type
 *   @property {Array<[string, string]>} pairs
 *   @property {string} explanation
 *
 *   @typedef {MCQ|Fill|Order|Translate|Match} Question
 *
 *   @typedef {Object} Lesson
 *   @property {string} id
 *   @property {number} unit
 *   @property {string} category
 *   @property {string|null} grammarPoint
 *   @property {string[]} canDo
 *   @property {number} minutes
 *   @property {number} difficulty
 *   @property {string} t
 *   @property {Word[]} w
 *   @property {Sentence[]} s
 *   @property {Question[]} c
 *   @property {Array<{speaker:string,en:string,ar:string}>} dialogue
 *   @property {string|null} grammarNote
 *
 * NOTE for the app: when checking typed answers, normalize apostrophes:
 *   const norm = (s) => s.trim().toLowerCase().replace(/[’‘]/g, "'");
 * ========================================================================== */

(function () {
  'use strict';

  /* ---------------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------------- */

  const FILL = (q, answer, hint, explanation) =>
    ({ type: 'fill', q, answer, hint, explanation });

  const ORDER = (words, answer, explanation) =>
    ({ type: 'order', words, answer, explanation });

  const TRANSLATE = (from, to, q, answer, explanation) =>
    ({ type: 'translate', from, to, q, answer, explanation });

  const MATCH = (pairs, explanation) =>
    ({ type: 'match', pairs, explanation });

  /**
   * L — build a lesson object.
   * Words accept ['en', 'ar', optional IPA]
   * Sentences accept ['ar', 'en']
   * Questions accept tuple (legacy MCQ) or object (typed)
   */
  const L = (n, t, w, s, c, meta = {}) => ({
    id: `a1-${String(n).padStart(2, '0')}`,
    unit: Math.ceil(n / 5),
    category: meta.cat || 'general',
    grammarPoint: meta.g || null,
    canDo: meta.can || [],
    minutes: meta.min || 10,
    difficulty: meta.dif || 1,
    dialogue: meta.dlg || [],
    grammarNote: meta.note || null,
    t,
    w: w.map(x =>
      Array.isArray(x) ? { en: x[0], ar: x[1], ipa: x[2] || null } : x
    ),
    s: s.map(x =>
      Array.isArray(x) ? { ar: x[0], en: x[1] } : x
    ),
    c: c.map(q =>
      Array.isArray(q)
        ? { type: 'mcq', q: q[0], options: q[1], answer: q[2], explanation: q[3] }
        : q
    )
  });

  /* ---------------------------------------------------------------------
   * LESSONS
   * ------------------------------------------------------------------- */

  const lessons = [];

  /* ===== الدروس 1 – 10 ===== */
  lessons.push(

    L(1, 'التحيات والتعارف', [
      ['Hello', 'مرحباً', '/həˈləʊ/'], ['Hi', 'أهلاً', '/haɪ/'],
      ['Good morning', 'صباح الخير', '/ˌɡʊd ˈmɔːnɪŋ/'],
      ['Good evening', 'مساء الخير', '/ˌɡʊd ˈiːvnɪŋ/'],
      ['Goodbye', 'مع السلامة', '/ˌɡʊdˈbaɪ/'],
      ['Please', 'من فضلك', '/pliːz/'],
      ['Thank you', 'شكراً لك', '/ˈθæŋk juː/'],
      ['You are welcome', 'العفو', '/juː ɑːr ˈwelkəm/']
    ], [
      ['مرحباً، اسمي أحمد.', 'Hello, my name is Ahmed.'],
      ['صباح الخير، كيف حالك؟', 'Good morning, how are you?'],
      ['أنا بخير، شكراً لك.', 'I am fine, thank you.'],
      ['سعيد بلقائك.', 'Nice to meet you.']
    ], [
      ['What does Hello mean?', ['مرحباً', 'وداعاً', 'شكراً'], 'مرحباً',
        'Hello هي التحية الأكثر شيوعاً في الإنجليزية وتُستخدم في أي وقت.'],
      ['How do you say صباح الخير?', ['Good night', 'Good morning', 'Goodbye'],
        'Good morning', 'Good morning تستخدم في الصباح حتى الظهر.'],
      FILL('___ name is Sara.', 'My', 'ضمير ملكية للمتكلم',
        'نستخدم My قبل الاسم للدلالة على الملكية.'),
      TRANSLATE('en', 'ar', 'You are welcome', 'العفو',
        'You are welcome هي الردّ المهذّب على Thank you.'),
      MATCH([
        ['Hello', 'مرحباً'], ['Goodbye', 'مع السلامة'],
        ['Please', 'من فضلك'], ['Thank you', 'شكراً']
      ], 'مطابقة التحيات الأكثر شيوعاً.')
    ], {
      cat: 'greetings',
      g: 'verb_to_be',
      can: ['يُحيّي باللغة الإنجليزية', 'يرد على Thank you', 'يقدم نفسه'],
      min: 8,
      note: 'تُستخدم Hello في أي وقت، وGood morning قبل الظهر فقط.'
    }),

    L(2, 'تقديم نفسك', [
      ['Name', 'اسم', '/neɪm/'], ['Age', 'عمر', '/eɪdʒ/'],
      ['Country', 'بلد', '/ˈkʌntri/'], ['City', 'مدينة', '/ˈsɪti/'],
      ['Student', 'طالب', '/ˈstjuːdnt/'], ['Teacher', 'معلم', '/ˈtiːtʃər/'],
      ['Live', 'يسكن', '/lɪv/'], ['From', 'من', '/frɒm/']
    ], [
      ['اسمي سارة.', 'My name is Sara.'],
      ['أنا من السودان.', 'I am from Sudan.'],
      ['أعيش في الخرطوم.', 'I live in Khartoum.'],
      ['عمري عشرون سنة.', 'I am twenty years old.']
    ], [
      FILL('My ___ is Ali.', 'name', 'كلمة تعني "اسم"',
        'Name تعني الاسم.'),
      FILL('I am ___ Sudan.', 'from', 'حرف جر يُستخدم للبلد الأصلي',
        'نستخدم from للتعبير عن البلد الأصلي.'),
      ['I ___ in Nairobi.', ['live', 'lives', 'living'], 'live',
        'مع I نستخدم الفعل بصيغته الأساسية.'],
      ['How old are you? asks about:', ['العمر', 'الاسم', 'المدينة'], 'العمر',
        'How old are you? تعني كم عمرك؟'],
      ORDER(['from', 'I', 'am', 'Sudan'], 'I am from Sudan',
        'ترتيب الجملة: Subject + be + من + البلد.')
    ], {
      cat: 'greetings',
      g: 'verb_to_be',
      can: ['يقدم نفسه', 'يذكر عمره وبلده', 'يستخدم to be + from'],
      min: 10,
      dlg: [
        { speaker: 'A', en: 'Hi, I am Omar.', ar: 'مرحباً، أنا عمر.' },
        { speaker: 'B', en: 'Nice to meet you. Where are you from?',
          ar: 'سعيد بلقائك. من أين أنت؟' },
        { speaker: 'A', en: 'I am from Egypt.', ar: 'أنا من مصر.' }
      ]
    }),

    L(3, 'الضمائر وأفعال الكينونة', [
      ['I', 'أنا', '/aɪ/'], ['You', 'أنت', '/juː/'],
      ['He', 'هو', '/hiː/'], ['She', 'هي', '/ʃiː/'],
      ['It', 'هو/هي لغير العاقل', '/ɪt/'], ['We', 'نحن', '/wiː/'],
      ['They', 'هم', '/ðeɪ/'], ['Are', 'يكونون', '/ɑːr/']
    ], [
      ['أنا طالب.', 'I am a student.'],
      ['هي معلمة.', 'She is a teacher.'],
      ['نحن أصدقاء.', 'We are friends.'],
      ['هم في المنزل.', 'They are at home.']
    ], [
      FILL('I ___ happy.', 'am', 'فعل يكون مع I',
        'نستخدم am مع I.'),
      FILL('She ___ a doctor.', 'is', 'فعل يكون مع she',
        'نستخدم is مع he/she/it.'),
      FILL('They ___ students.', 'are', 'فعل يكون مع they',
        'نستخدم are مع they.'),
      ['Which pronoun means نحن?', ['We', 'They', 'You'], 'We',
        'We تعني نحن.'],
      MATCH([['I', 'am'], ['He', 'is'], ['She', 'is'], ['They', 'are']],
        'كل ضمير يرافقه فعل الكينونة المناسب.')
    ], {
      cat: 'grammar',
      g: 'verb_to_be',
      can: ['يستخدم am/is/are بشكل صحيح', 'يعرف جميع ضمائر الفاعل'],
      min: 12,
      note: 'am مع I فقط، is مع he/she/it، are مع you/we/they.'
    }),

    L(4, 'العائلة والأقارب', [
      ['Family', 'عائلة', '/ˈfæməli/'], ['Mother', 'أم', '/ˈmʌðər/'],
      ['Father', 'أب', '/ˈfɑːðər/'], ['Brother', 'أخ', '/ˈbrʌðər/'],
      ['Sister', 'أخت', '/ˈsɪstər/'], ['Son', 'ابن', '/sʌn/'],
      ['Daughter', 'ابنة', '/ˈdɔːtər/'], ['Parents', 'الوالدان', '/ˈpeərənts/']
    ], [
      ['هذه عائلتي.', 'This is my family.'],
      ['أمي طبيبة.', 'My mother is a doctor.'],
      ['لدي أخ وأخت.', 'I have a brother and a sister.'],
      ['أبي يعمل في شركة.', 'My father works in a company.']
    ], [
      ['Mother means:', ['أم', 'أخت', 'ابنة'], 'أم', 'Mother تعني أم.'],
      FILL('My father ___ kind.', 'is', 'فعل يكون مع المفرد',
        'Father مفرد، لذلك نستخدم is.'),
      ['I have two ___.', ['brothers', 'brother', 'brotheres'], 'brothers',
        'بعد two نستخدم الاسم الجمع.'],
      ['Parents means:', ['الوالدان', 'الأصدقاء', 'الأطفال'], 'الوالدان',
        'Parents تعني الأب والأم.'],
      MATCH([['Mother','أم'],['Father','أب'],['Sister','أخت'],['Brother','أخ']],
        'أفراد العائلة الأساسيون.')
    ], {
      cat: 'family',
      can: ['يسمّي أفراد العائلة', 'يستخدم my/your للأسرة'],
      min: 10,
      dlg: [
        { speaker: 'A', en: 'How many brothers do you have?',
          ar: 'كم أخاً لديك؟' },
        { speaker: 'B', en: 'I have one brother and two sisters.',
          ar: 'لدي أخ واحد وأختان.' }
      ]
    }),

    L(5, 'الأرقام والعمر', [
      ['One', 'واحد', '/wʌn/'], ['Two', 'اثنان', '/tuː/'],
      ['Three', 'ثلاثة', '/θriː/'], ['Four', 'أربعة', '/fɔːr/'],
      ['Five', 'خمسة', '/faɪv/'], ['Ten', 'عشرة', '/ten/'],
      ['Twenty', 'عشرون', '/ˈtwenti/'], ['Hundred', 'مئة', '/ˈhʌndrəd/']
    ], [
      ['لدي ثلاثة كتب.', 'I have three books.'],
      ['أخي عمره عشر سنوات.', 'My brother is ten years old.'],
      ['أريد خمسة أقلام.', 'I want five pens.'],
      ['عمري خمسة وعشرون عاماً.', 'I am twenty-five years old.']
    ], [
      ['What is the meaning of Five?', ['خمسة', 'أربعة', 'عشرة'], 'خمسة',
        'Five تعني خمسة.'],
      FILL('I have three ___.', 'books', 'جمع book',
        'بعد three نستخدم الجمع books.'),
      ['Twenty means:', ['عشرون', 'اثنا عشر', 'مئة'], 'عشرون',
        'Twenty تعني عشرين.'],
      TRANSLATE('ar', 'en', 'عمري عشر سنوات.', 'I am ten years old.',
        'التعبير عن العمر: I am + عدد + years old.'),
      ORDER(['is', 'ten', 'my', 'brother'], 'My brother is ten',
        'ترتيب الجملة الاسمية.')
    ], {
      cat: 'numbers',
      can: ['يعدّ من 1 إلى 100', 'يعبّر عن عمره'],
      min: 10
    }),

    L(6, 'الألوان والوصف', [
      ['Red', 'أحمر', '/red/'], ['Blue', 'أزرق', '/bluː/'],
      ['Green', 'أخضر', '/ɡriːn/'], ['Black', 'أسود', '/blæk/'],
      ['White', 'أبيض', '/waɪt/'], ['Yellow', 'أصفر', '/ˈjeləʊ/'],
      ['Beautiful', 'جميل', '/ˈbjuːtɪfl/'], ['Color', 'لون', '/ˈkʌlər/']
    ], [
      ['السيارة حمراء.', 'The car is red.'],
      ['السماء زرقاء.', 'The sky is blue.'],
      ['هذا منزل جميل.', 'This is a beautiful house.'],
      ['ما لون حقيبتك؟', 'What color is your bag?']
    ], [
      FILL('The sky is usually ___.', 'blue', 'لون السماء',
        'Blue تعني أزرق.'),
      ['White means:', ['أبيض', 'أسود', 'أصفر'], 'أبيض',
        'White تعني أبيض.'],
      FILL('This is ___ beautiful house.', 'a', 'أداة تنكير قبل صوت ساكن',
        'نستخدم a قبل الاسم المفرد الذي يبدأ بصوت ساكن.'),
      ['What color is your bag? asks about:', ['اللون', 'العمر', 'الاسم'],
        'اللون', 'What color للسؤال عن اللون.'],
      MATCH([['Red','أحمر'],['Blue','أزرق'],['Green','أخضر'],['Yellow','أصفر']],
        'الألوان الأساسية.')
    ], {
      cat: 'description',
      g: 'articles',
      can: ['يسمّي الألوان', 'يصف الأشياء بألوانها'],
      min: 10
    }),

    L(7, 'الطعام والوجبات', [
      ['Food', 'طعام', '/fuːd/'], ['Bread', 'خبز', '/bred/'],
      ['Rice', 'أرز', '/raɪs/'], ['Meat', 'لحم', '/miːt/'],
      ['Chicken', 'دجاج', '/ˈtʃɪkɪn/'], ['Fish', 'سمك', '/fɪʃ/'],
      ['Breakfast', 'إفطار', '/ˈbrekfəst/'], ['Lunch', 'غداء', '/lʌntʃ/']
    ], [
      ['أنا أحب الأرز.', 'I like rice.'],
      ['أتناول الإفطار في الصباح.', 'I eat breakfast in the morning.'],
      ['نحن نأكل الدجاج.', 'We eat chicken.'],
      ['أريد بعض الخبز.', 'I want some bread.']
    ], [
      ['Rice means:', ['أرز', 'خبز', 'لحم'], 'أرز', 'Rice تعني أرز.'],
      FILL('I ___ chicken every week.', 'eat', 'فعل مع I في المضارع',
        'مع I نستخدم eat.'),
      ['Breakfast means:', ['إفطار', 'عشاء', 'غداء'], 'إفطار',
        'Breakfast هي وجبة الصباح.'],
      FILL('I want ___ bread.', 'some', 'كمية لغير المعدود',
        'نستخدم some مع الأسماء غير المعدودة مثل bread.'),
      TRANSLATE('ar', 'en', 'أنا أحب الأرز.', 'I like rice.',
        'I like + اسم للتعبير عن الإعجاب.')
    ], {
      cat: 'food',
      g: 'present_simple',
      can: ['يسمّي الأطعمة', 'يعبّر عن تفضيله'],
      min: 10
    }),

    L(8, 'المشروبات والطلبات', [
      ['Water', 'ماء', '/ˈwɔːtər/'], ['Milk', 'حليب', '/mɪlk/'],
      ['Tea', 'شاي', '/tiː/'], ['Coffee', 'قهوة', '/ˈkɒfi/'],
      ['Juice', 'عصير', '/dʒuːs/'], ['Drink', 'يشرب', '/drɪŋk/'],
      ['Glass', 'كوب زجاجي', '/ɡlɑːs/'], ['Bottle', 'زجاجة', '/ˈbɒtl/']
    ], [
      ['أشرب الماء كل يوم.', 'I drink water every day.'],
      ['أريد كوباً من الشاي.', 'I want a cup of tea.'],
      ['هل تريد عصيراً؟', 'Would you like some juice?'],
      ['زجاجة الماء على الطاولة.', 'The bottle of water is on the table.']
    ], [
      ['Water means:', ['ماء', 'حليب', 'عصير'], 'ماء', 'Water تعني ماء.'],
      FILL('She ___ coffee every morning.', 'drinks', 'صيغة she من drink',
        'مع she نضيف s للفعل في المضارع البسيط.'),
      FILL('I want a cup ___ tea.', 'of', 'حرف يربط الكمية بالمادة',
        'نقول a cup of tea.'),
      ['Would you like some juice? is:', ['عرض مهذب', 'وداع', 'سؤال عن العمر'],
        'عرض مهذب', 'Would you like صيغة مهذبة لتقديم شيء.'],
      ORDER(['want', 'I', 'of', 'a cup', 'coffee'], 'I want a cup of coffee',
        'ترتيب الطلب.')
    ], {
      cat: 'food',
      g: 'present_simple',
      can: ['يطلب مشروباً', 'يعرض شيئاً بأدب'],
      min: 10,
      dlg: [
        { speaker: 'A', en: 'Would you like some tea?', ar: 'هل تود بعض الشاي؟' },
        { speaker: 'B', en: 'Yes, please. Thank you.', ar: 'نعم من فضلك. شكراً.' }
      ]
    }),

    L(9, 'أيام الأسبوع والوقت', [
      ['Monday', 'الاثنين', '/ˈmʌndeɪ/'], ['Tuesday', 'الثلاثاء', '/ˈtjuːzdeɪ/'],
      ['Wednesday', 'الأربعاء', '/ˈwenzdeɪ/'], ['Thursday', 'الخميس', '/ˈθɜːzdeɪ/'],
      ['Friday', 'الجمعة', '/ˈfraɪdeɪ/'], ['Saturday', 'السبت', '/ˈsætədeɪ/'],
      ['Sunday', 'الأحد', '/ˈsʌndeɪ/'], ['Today', 'اليوم', '/təˈdeɪ/']
    ], [
      ['اليوم هو الاثنين.', 'Today is Monday.'],
      ['أعمل يوم الجمعة.', 'I work on Friday.'],
      ['غداً يوم السبت.', 'Tomorrow is Saturday.'],
      ['أذهب إلى المدرسة كل يوم.', 'I go to school every day.']
    ], [
      ['Friday means:', ['الجمعة', 'الأحد', 'الثلاثاء'], 'الجمعة',
        'Friday تعني الجمعة.'],
      FILL('Today ___ Sunday.', 'is', 'فعل يكون مع Today',
        'Today مفرد ونستخدم معه is.'),
      FILL('I work ___ Friday.', 'on', 'حرف جر مع أيام الأسبوع',
        'نستخدم on مع أيام الأسبوع.'),
      ['Tomorrow means:', ['غداً', 'أمس', 'اليوم'], 'غداً',
        'Tomorrow تعني غداً.'],
      ORDER(['is', 'Monday', 'today'], 'Today is Monday',
        'ترتيب: الفاعل + be + الخبر.')
    ], {
      cat: 'time',
      g: 'prepositions_time',
      can: ['يسمّي أيام الأسبوع', 'يستخدم on مع الأيام'],
      min: 10
    }),

    L(10, 'الوقت والساعة والروتين', [
      ['Time', 'وقت', '/taɪm/'], ['Hour', 'ساعة', '/ˈaʊər/'],
      ['Minute', 'دقيقة', '/ˈmɪnɪt/'], ['Morning', 'صباح', '/ˈmɔːnɪŋ/'],
      ['Afternoon', 'بعد الظهر', '/ˌɑːftərˈnuːn/'],
      ['Evening', 'مساء', '/ˈiːvnɪŋ/'], ['Night', 'ليل', '/naɪt/'],
      ['Early', 'مبكراً', '/ˈɜːli/']
    ], [
      ['الساعة الآن الثالثة.', 'It is three o’clock.'],
      ['أستيقظ في السادسة صباحاً.', 'I wake up at six in the morning.'],
      ['أذهب إلى العمل مبكراً.', 'I go to work early.'],
      ['أنام في العاشرة مساءً.', 'I go to sleep at ten in the evening.']
    ], [
      FILL('The class starts ___ nine.', 'at', 'حرف جر مع الساعة',
        'نستخدم at مع الساعة المحددة.'),
      ['Morning means:', ['صباح', 'مساء', 'ليل'], 'صباح',
        'Morning تعني صباح.'],
      FILL('I ___ up early.', 'wake', 'فعل مع I',
        'مع I نستخدم wake.'),
      ['It is ten o’clock means:', ['الساعة العاشرة', 'عشرة أيام', 'عشرة كتب'],
        'الساعة العاشرة', 'O’clock تستخدم لقراءة الساعة.'],
      TRANSLATE('ar', 'en', 'أستيقظ في السادسة.', 'I wake up at six.',
        'wake up + at + الساعة.')
    ], {
      cat: 'time',
      g: 'prepositions_time',
      can: ['يقرأ الساعة', 'يصف روتينه الصباحي'],
      min: 10,
      note: 'نستخدم at مع الساعة، in مع الفترات (morning/evening).'
    })
  );

  /* ===== الدروس 11 – 20 ===== */
  lessons.push(

    L(11, 'الملابس والمظهر', [
      ['Shirt', 'قميص', '/ʃɜːt/'], ['T-shirt', 'تي شيرت', '/ˈtiː ʃɜːt/'],
      ['Trousers', 'بنطال', '/ˈtraʊzəz/'], ['Shoes', 'حذاء', '/ʃuːz/'],
      ['Dress', 'فستان', '/dres/'], ['Jacket', 'سترة', '/ˈdʒækɪt/'],
      ['Hat', 'قبعة', '/hæt/'], ['Wear', 'يرتدي', '/weər/']
    ], [
      ['أنا أرتدي قميصاً أبيض.', 'I am wearing a white shirt.'],
      ['هي ترتدي فستاناً جميلاً.', 'She is wearing a beautiful dress.'],
      ['حذائي جديد.', 'My shoes are new.'],
      ['أحتاج إلى سترة في الشتاء.', 'I need a jacket in winter.']
    ], [
      ['What does Shoes mean?', ['حذاء', 'قميص', 'قبعة'], 'حذاء',
        'Shoes تعني حذاء.'],
      FILL('She is ___ a red dress.', 'wearing', 'صيغة V-ing من wear',
        'بعد is في المضارع المستمر نستخدم الفعل + ing.'),
      ['My ___ are black.', ['shoes', 'shirt', 'hat'], 'shoes',
        'نستخدم are مع shoes لأنها جمع.'],
      ['What do you wear in winter?', ['A jacket', 'A swimsuit', 'Sandals'],
        'A jacket', 'السترة مناسبة للطقس البارد.'],
      MATCH([['Shirt','قميص'],['Shoes','حذاء'],['Dress','فستان'],['Hat','قبعة']],
        'مطابقة الملابس.')
    ], {
      cat: 'clothing',
      g: 'present_continuous',
      can: ['يسمّي الملابس', 'يصف ما يلبسه الآن'],
      min: 10
    }),

    L(12, 'أجزاء الجسم والصحة', [
      ['Head', 'رأس', '/hed/'], ['Face', 'وجه', '/feɪs/'],
      ['Eye', 'عين', '/aɪ/'], ['Ear', 'أذن', '/ɪər/'],
      ['Nose', 'أنف', '/nəʊz/'], ['Mouth', 'فم', '/maʊθ/'],
      ['Hand', 'يد', '/hænd/'], ['Foot', 'قدم', '/fʊt/'],
      ['Body', 'جسم', '/ˈbɒdi/'], ['Stomach', 'معدة', '/ˈstʌmək/']
    ], [
      ['لدي عينان وأذنان.', 'I have two eyes and two ears.'],
      ['رأسي يؤلمني.', 'My head hurts.'],
      ['أغسل يدي قبل الطعام.', 'I wash my hands before eating.'],
      ['فمي صغير.', 'My mouth is small.']
    ], [
      ['We see with our ___.', ['eyes', 'ears', 'hands'], 'eyes',
        'نرى باستخدام أعيننا.'],
      ['I hear with my ___.', ['ears', 'nose', 'feet'], 'ears',
        'نسمع باستخدام الأذنين.'],
      FILL('My stomach ___.', 'hurts', 'صيغة المفرد من hurt',
        'Stomach مفرد، لذلك نضيف s للفعل في المضارع البسيط.'),
      ['What does Hand mean?', ['يد', 'قدم', 'وجه'], 'يد',
        'Hand تعني يد.'],
      MATCH([['Eye','عين'],['Ear','أذن'],['Nose','أنف'],['Mouth','فم']],
        'أعضاء الوجه.')
    ], {
      cat: 'body',
      g: 'present_simple',
      can: ['يسمّي أجزاء الجسم', 'يصف ألماً بسيطاً'],
      min: 10
    }),

    L(13, 'الحيوانات والطبيعة', [
      ['Cat', 'قطة', '/kæt/'], ['Dog', 'كلب', '/dɒɡ/'],
      ['Bird', 'طائر', '/bɜːd/'], ['Fish', 'سمكة', '/fɪʃ/'],
      ['Horse', 'حصان', '/hɔːs/'], ['Elephant', 'فيل', '/ˈelɪfənt/'],
      ['Lion', 'أسد', '/ˈlaɪən/'], ['Animal', 'حيوان', '/ˈænɪml/'],
      ['Forest', 'غابة', '/ˈfɒrɪst/'], ['Rabbit', 'أرنب', '/ˈræbɪt/']
    ], [
      ['لدي قطة صغيرة.', 'I have a small cat.'],
      ['الأسد حيوان قوي.', 'The lion is a strong animal.'],
      ['الطيور تطير في السماء.', 'Birds fly in the sky.'],
      ['الفيل كبير جداً.', 'The elephant is very big.']
    ], [
      ['Which animal can fly?', ['Bird', 'Fish', 'Cat'], 'Bird',
        'الطائر يستطيع الطيران.'],
      FILL('The elephant is ___.', 'big', 'صفة تعني ضخم',
        'الفيل حيوان كبير.'),
      ['A fish lives in ___.', ['water', 'trees', 'houses'], 'water',
        'السمكة تعيش في الماء.'],
      ['What does Forest mean?', ['غابة', 'بحر', 'مدينة'], 'غابة',
        'Forest تعني غابة.'],
      MATCH([['Cat','قطة'],['Dog','كلب'],['Lion','أسد'],['Elephant','فيل']],
        'مطابقة الحيوانات.')
    ], {
      cat: 'nature',
      can: ['يسمّي حيوانات', 'يصف حيواناً'],
      min: 10
    }),

    L(14, 'المنزل والغرف', [
      ['House', 'منزل', '/haʊs/'], ['Home', 'بيت', '/həʊm/'],
      ['Kitchen', 'مطبخ', '/ˈkɪtʃɪn/'], ['Bedroom', 'غرفة نوم', '/ˈbedruːm/'],
      ['Bathroom', 'حمام', '/ˈbɑːθruːm/'],
      ['Living room', 'غرفة معيشة', '/ˈlɪvɪŋ ruːm/'],
      ['Garden', 'حديقة', '/ˈɡɑːdn/'], ['Door', 'باب', '/dɔːr/'],
      ['Window', 'نافذة', '/ˈwɪndəʊ/'], ['Roof', 'سقف', '/ruːf/']
    ], [
      ['منزلي كبير.', 'My house is big.'],
      ['أمي في المطبخ.', 'My mother is in the kitchen.'],
      ['أنام في غرفة النوم.', 'I sleep in the bedroom.'],
      ['لدينا حديقة جميلة.', 'We have a beautiful garden.']
    ], [
      ['Where do you sleep?', ['In the bedroom', 'In the kitchen', 'In the garden'],
        'In the bedroom', 'ننام في غرفة النوم.'],
      FILL('My mother is ___ the kitchen.', 'in', 'حرف جر للمكان المغلق',
        'نستخدم in للتعبير عن وجود شيء داخل مكان.'),
      ['What does Window mean?', ['نافذة', 'باب', 'سقف'], 'نافذة',
        'Window تعني نافذة.'],
      ['We cook food in the ___.', ['kitchen', 'bedroom', 'bathroom'], 'kitchen',
        'نطبخ الطعام في المطبخ.'],
      MATCH([['Kitchen','مطبخ'],['Bedroom','غرفة نوم'],['Bathroom','حمام'],['Garden','حديقة']],
        'غرف المنزل.')
    ], {
      cat: 'home',
      g: 'prepositions_place',
      can: ['يسمّي غرف المنزل', 'يستخدم in للمكان'],
      min: 10,
      note: 'House هو المبنى نفسه، أما Home فهو البيت بمعنى المكان الذي تعيش فيه (at home).'
    }),

    L(15, 'الأثاث والأشياء المنزلية', [
      ['Table', 'طاولة', '/ˈteɪbl/'], ['Chair', 'كرسي', '/tʃeər/'],
      ['Bed', 'سرير', '/bed/'], ['Sofa', 'أريكة', '/ˈsəʊfə/'],
      ['Desk', 'مكتب', '/desk/'], ['Lamp', 'مصباح', '/læmp/'],
      ['Mirror', 'مرآة', '/ˈmɪrər/'], ['Cupboard', 'خزانة', '/ˈkʌbəd/'],
      ['Carpet', 'سجادة', '/ˈkɑːpɪt/'], ['Refrigerator', 'ثلاجة', '/rɪˈfrɪdʒəreɪtər/']
    ], [
      ['الكتاب على الطاولة.', 'The book is on the table.'],
      ['أجلس على الكرسي.', 'I sit on the chair.'],
      ['الثلاجة في المطبخ.', 'The refrigerator is in the kitchen.'],
      ['هناك مصباح بجانب السرير.', 'There is a lamp next to the bed.']
    ], [
      ['We sit on a ___.', ['chair', 'lamp', 'mirror'], 'chair',
        'نجلس على الكرسي.'],
      ['The food is in the ___.', ['refrigerator', 'bed', 'carpet'], 'refrigerator',
        'نحفظ الطعام في الثلاجة.'],
      FILL('The book is ___ the table.', 'on', 'حرف جر للسطح',
        'On تعني على.'),
      ['What does Mirror mean?', ['مرآة', 'مصباح', 'خزانة'], 'مرآة',
        'Mirror تعني مرآة.'],
      ORDER(['is', 'the lamp', 'next to', 'the bed'],
        'The lamp is next to the bed', 'ترتيب جملة مكانية.')
    ], {
      cat: 'home',
      g: 'prepositions_place',
      can: ['يسمّي الأثاث', 'يستخدم on/next to'],
      min: 10
    }),

    L(16, 'الأماكن في المدينة', [
      ['City', 'مدينة', '/ˈsɪti/'], ['Street', 'شارع', '/striːt/'],
      ['Hospital', 'مستشفى', '/ˈhɒspɪtl/'], ['School', 'مدرسة', '/skuːl/'],
      ['Bank', 'بنك', '/bæŋk/'], ['Market', 'سوق', '/ˈmɑːkɪt/'],
      ['Restaurant', 'مطعم', '/ˈrestrɒnt/'], ['Park', 'حديقة عامة', '/pɑːk/'],
      ['Mosque', 'مسجد', '/mɒsk/'], ['Pharmacy', 'صيدلية', '/ˈfɑːməsi/']
    ], [
      ['المستشفى قريب من منزلي.', 'The hospital is near my house.'],
      ['أذهب إلى السوق كل أسبوع.', 'I go to the market every week.'],
      ['المسجد بجانب المدرسة.', 'The mosque is next to the school.'],
      ['نحن نأكل في المطعم.', 'We eat at the restaurant.']
    ], [
      ['Where can you buy medicine?', ['Pharmacy', 'School', 'Park'], 'Pharmacy',
        'Pharmacy تعني صيدلية.'],
      ['We study at a ___.', ['school', 'bank', 'restaurant'], 'school',
        'ندرس في المدرسة.'],
      FILL('The park is ___ my house.', 'near', 'تعني قريب من',
        'Near تعني قريب من.'),
      ['What does Hospital mean?', ['مستشفى', 'سوق', 'مطعم'], 'مستشفى',
        'Hospital تعني مستشفى.'],
      MATCH([['Bank','بنك'],['School','مدرسة'],['Hospital','مستشفى'],['Pharmacy','صيدلية']],
        'أماكن في المدينة.')
    ], {
      cat: 'places',
      g: 'prepositions_place',
      can: ['يسمّي الأماكن', 'يستخدم near/next to'],
      min: 10
    }),

    L(17, 'وسائل النقل والسفر', [
      ['Car', 'سيارة', '/kɑːr/'], ['Bus', 'حافلة', '/bʌs/'],
      ['Train', 'قطار', '/treɪn/'], ['Airplane', 'طائرة', '/ˈeəpleɪn/'],
      ['Taxi', 'سيارة أجرة', '/ˈtæksi/'], ['Bicycle', 'دراجة', '/ˈbaɪsɪkl/'],
      ['Airport', 'مطار', '/ˈeəpɔːt/'], ['Station', 'محطة', '/ˈsteɪʃn/'],
      ['Ticket', 'تذكرة', '/ˈtɪkɪt/'], ['Travel', 'يسافر', '/ˈtrævl/']
    ], [
      ['أسافر بالطائرة.', 'I travel by airplane.'],
      ['أذهب إلى العمل بالحافلة.', 'I go to work by bus.'],
      ['أحتاج إلى تذكرة قطار.', 'I need a train ticket.'],
      ['المطار بعيد عن المدينة.', 'The airport is far from the city.']
    ], [
      FILL('I travel ___ airplane.', 'by', 'حرف جر مع وسائل النقل',
        'نستخدم by عند الحديث عن وسيلة النقل.'),
      ['Where do airplanes arrive?', ['Airport', 'School', 'Hospital'], 'Airport',
        'Airport تعني مطار.'],
      ['I need a ___ to travel by train.', ['ticket', 'window', 'chair'], 'ticket',
        'Ticket تعني تذكرة.'],
      ['What does Bicycle mean?', ['دراجة', 'قطار', 'سيارة'], 'دراجة',
        'Bicycle تعني دراجة.'],
      MATCH([['Car','سيارة'],['Bus','حافلة'],['Train','قطار'],['Airplane','طائرة']],
        'وسائل النقل.')
    ], {
      cat: 'travel',
      g: 'prepositions_place',
      can: ['يسمّي وسائل النقل', 'يستخدم by + وسيلة'],
      min: 10
    }),

    L(18, 'المهن والعمل', [
      ['Doctor', 'طبيب', '/ˈdɒktər/'], ['Teacher', 'معلم', '/ˈtiːtʃər/'],
      ['Engineer', 'مهندس', '/ˌendʒɪˈnɪər/'], ['Driver', 'سائق', '/ˈdraɪvər/'],
      ['Nurse', 'ممرض', '/nɜːs/'], ['Farmer', 'مزارع', '/ˈfɑːmər/'],
      ['Police officer', 'شرطي', '/pəˈliːs ˈɒfɪsər/'],
      ['Chef', 'طاهٍ', '/ʃef/'], ['Job', 'وظيفة', '/dʒɒb/'], ['Work', 'عمل', '/wɜːk/']
    ], [
      ['أبي مهندس.', 'My father is an engineer.'],
      ['أمي معلمة.', 'My mother is a teacher.'],
      ['الطبيب يعمل في المستشفى.', 'The doctor works in a hospital.'],
      ['أخي سائق.', 'My brother is a driver.']
    ], [
      ['A person who teaches is a ___.', ['teacher', 'doctor', 'driver'], 'teacher',
        'Teacher تعني معلم.'],
      ['A doctor works in a ___.', ['hospital', 'school', 'bank'], 'hospital',
        'الطبيب يعمل في المستشفى.'],
      FILL('My father ___ an engineer.', 'is', 'فعل يكون مع المفرد',
        'نستخدم is مع المفرد الغائب.'),
      ['What does Farmer mean?', ['مزارع', 'شرطي', 'طاهٍ'], 'مزارع',
        'Farmer تعني مزارع.'],
      MATCH([['Doctor','طبيب'],['Teacher','معلم'],['Engineer','مهندس'],['Chef','طاهٍ']],
        'مطابقة المهن.')
    ], {
      cat: 'work',
      g: 'present_simple',
      can: ['يسمّي المهن', 'يصف مهنة شخص'],
      min: 10
    }),

    L(19, 'الأفعال اليومية والروتين', [
      ['Wake up', 'يستيقظ', '/weɪk ʌp/'], ['Get up', 'ينهض', '/ɡet ʌp/'],
      ['Wash', 'يغسل', '/wɒʃ/'], ['Eat', 'يأكل', '/iːt/'],
      ['Drink', 'يشرب', '/drɪŋk/'], ['Go', 'يذهب', '/ɡəʊ/'],
      ['Study', 'يدرس', '/ˈstʌdi/'], ['Work', 'يعمل', '/wɜːk/'],
      ['Come back', 'يعود', '/kʌm bæk/'], ['Sleep', 'ينام', '/sliːp/']
    ], [
      ['أستيقظ في السادسة صباحاً.', 'I wake up at six in the morning.'],
      ['أغسل وجهي كل صباح.', 'I wash my face every morning.'],
      ['أذهب إلى العمل في الثامنة.', 'I go to work at eight.'],
      ['أعود إلى المنزل مساءً.', 'I come back home in the evening.']
    ], [
      FILL('I ___ up at seven.', 'wake', 'فعل مع I',
        'مع I نستخدم الفعل الأساسي wake.'),
      FILL('He ___ to school every day.', 'goes', 'صيغة he من go',
        'مع he نضيف es لـ go.'),
      ['What does Sleep mean?', ['ينام', 'يأكل', 'يستيقظ'], 'ينام',
        'Sleep تعني ينام.'],
      FILL('I ___ water every morning.', 'drink', 'فعل مع I',
        'مع I نستخدم drink دون إضافة s.'),
      ORDER(['up', 'I', 'at', 'wake', 'seven'],
        'I wake up at seven', 'ترتيب جملة الروتين.')
    ], {
      cat: 'daily_routine',
      g: 'present_simple',
      can: ['يصف روتينه اليومي'],
      min: 12,
      dlg: [
        { speaker: 'A', en: 'What time do you wake up?', ar: 'في أي ساعة تستيقظ؟' },
        { speaker: 'B', en: 'I wake up at six every morning.', ar: 'أستيقظ في السادسة كل صباح.' }
      ]
    }),

    L(20, 'المضارع البسيط والعادات', [
      ['Always', 'دائماً', '/ˈɔːlweɪz/'], ['Usually', 'عادةً', '/ˈjuːʒuəli/'],
      ['Often', 'غالباً', '/ˈɒfn/'], ['Sometimes', 'أحياناً', '/ˈsʌmtaɪmz/'],
      ['Never', 'أبداً', '/ˈnevər/'], ['Every day', 'كل يوم', '/ˈevri deɪ/'],
      ['Every week', 'كل أسبوع', '/ˈevri wiːk/'], ['Habit', 'عادة', '/ˈhæbɪt/'],
      ['Like', 'يحب', '/laɪk/'], ['Play', 'يلعب', '/pleɪ/']
    ], [
      ['أنا أقرأ كل يوم.', 'I read every day.'],
      ['هي تشرب القهوة صباحاً.', 'She drinks coffee in the morning.'],
      ['نحن نلعب كرة القدم يوم الجمعة.', 'We play football on Friday.'],
      ['هو يعمل يوم الأحد.', 'He works on Sunday.']
    ], [
      FILL('She ___ English every day.', 'studies', 'صيغة she من study',
        'مع she نضيف s، ويتحول study إلى studies.'),
      FILL('I ___ football on Friday.', 'play', 'فعل مع I',
        'مع I نستخدم play.'),
      ['Never means:', ['أبداً', 'دائماً', 'غالباً'], 'أبداً',
        'Never تعني أبداً.'],
      FILL('He ___ coffee every morning.', 'likes', 'صيغة he من like',
        'مع he نضيف s للفعل.'),
      ORDER(['read', 'every day', 'I'], 'I read every day',
        'ترتيب جملة العادة.')
    ], {
      cat: 'grammar',
      g: 'present_simple',
      can: ['يستخدم المضارع البسيط', 'يستخدم ظروف التكرار'],
      min: 12,
      note: 'نضيف s للفعل مع he/she/it، والظروف (always/usually) توضع قبل الفعل.'
    })
  );

  /* ===== الدروس 21 – 30 ===== */
  lessons.push(

    L(21, 'تكوين الأسئلة الأساسية', [
      ['What', 'ماذا / ما', '/wɒt/'], ['Where', 'أين', '/weər/'],
      ['Who', 'من', '/huː/'], ['When', 'متى', '/wen/'],
      ['Why', 'لماذا', '/waɪ/'], ['How', 'كيف', '/haʊ/'],
      ['Which', 'أي', '/wɪtʃ/'], ['Question', 'سؤال', '/ˈkwestʃən/'],
      ['Answer', 'إجابة', '/ˈɑːnsər/'], ['Ask', 'يسأل', '/ɑːsk/']
    ], [
      ['ما اسمك؟', 'What is your name?'],
      ['أين تعيش؟', 'Where do you live?'],
      ['من هذا الرجل؟', 'Who is this man?'],
      ['كيف حالك اليوم؟', 'How are you today?'],
      ['متى تبدأ المدرسة؟', 'When does school start?']
    ], [
      FILL('___ is your name?', 'What', 'أداة سؤال للشيء',
        'نستخدم What للسؤال عن الاسم.'),
      FILL('___ do you live?', 'Where', 'أداة سؤال للمكان',
        'Where للسؤال عن المكان.'),
      ['___ is your brother?', ['Who', 'How', 'What'], 'Who',
        'Who للسؤال عن الأشخاص.'],
      ['___ are you late?', ['Why', 'Where', 'Who'], 'Why',
        'Why للسؤال عن السبب.'],
      MATCH([['What','ماذا'],['Where','أين'],['Who','من'],['Why','لماذا']],
        'أدوات الاستفهام.')
    ], {
      cat: 'grammar',
      g: 'questions',
      can: ['يسأل أسئلة Wh- أساسية'],
      min: 12
    }),

    L(22, 'النفي في اللغة الإنجليزية', [
      ['Not', 'ليس / لا', '/nɒt/'], ['No', 'لا', '/nəʊ/'],
      ['Never', 'أبداً', '/ˈnevər/'], ['Nothing', 'لا شيء', '/ˈnʌθɪŋ/'],
      ['Nobody', 'لا أحد', '/ˈnəʊbədi/'], ['Do not', 'لا يفعل', '/duː nɒt/'],
      ['Does not', 'لا يفعل (مفرد)', '/dʌz nɒt/'], ['Cannot', 'لا يستطيع', '/ˈkænɒt/'],
      ['Don’t', 'صيغة مختصرة من لا يفعل', '/dəʊnt/'],
      ['Doesn’t', 'صيغة مختصرة من لا يفعل (مفرد)', '/ˈdʌznt/']
    ], [
      ['أنا لا أحب القهوة.', 'I do not like coffee.'],
      ['هي لا تعمل يوم الجمعة.', 'She does not work on Friday.'],
      ['نحن لا نعيش في لندن.', 'We do not live in London.'],
      ['هو لا يستطيع السباحة.', 'He cannot swim.'],
      ['ليس لدي سيارة.', 'I do not have a car.']
    ], [
      FILL('I ___ like tea.', 'do not', 'نفي المضارع مع I',
        'نستخدم do not مع I.'),
      FILL('She ___ speak French.', 'does not', 'نفي المضارع مع she',
        'نستخدم does not مع she.'),
      FILL('He does not ___ football.', 'play', 'بعد does not',
        'بعد does not يأتي الفعل الأساسي.'),
      ['Cannot means:', ['لا يستطيع', 'يستطيع', 'يريد'], 'لا يستطيع',
        'Cannot تعني عدم القدرة على فعل شيء.'],
      TRANSLATE('ar', 'en', 'أنا لا أحب القهوة.', 'I do not like coffee.',
        'النفي: Subject + do/does + not + V.')
    ], {
      cat: 'grammar',
      g: 'negation',
      can: ['ينفي الجمل في المضارع البسيط'],
      min: 12
    }),

    L(23, 'الملكية والعلاقات', [
      ['My', 'لي / خاصتي', '/maɪ/'], ['Your', 'لك', '/jɔːr/'],
      ['His', 'له', '/hɪz/'], ['Her', 'لها', '/hɜːr/'],
      ['Our', 'لنا', '/ˈaʊər/'], ['Their', 'لهم', '/ðeər/'],
      ['Mine', 'ملكي', '/maɪn/'], ['Yours', 'ملكك', '/jɔːrz/'],
      ['Family', 'عائلة', '/ˈfæməli/'], ['Belong', 'ينتمي', '/bɪˈlɒŋ/']
    ], [
      ['هذا كتابي.', 'This is my book.'],
      ['هذه سيارتها.', 'This is her car.'],
      ['منزله كبير.', 'His house is big.'],
      ['هذه مدرستنا.', 'This is our school.'],
      ['هذا القلم ملكي.', 'This pen is mine.']
    ], [
      FILL('This is ___ house.', 'my', 'ضمير ملكية للمتكلم',
        'نستخدم my قبل الاسم للدلالة على الملكية.'),
      ['Ahmed loves ___ mother.', ['his', 'her', 'their'], 'his',
        'نستخدم his عندما نتحدث عن ملكية أحمد.'],
      FILL('This is ___ classroom.', 'our', 'ضمير ملكية لـ we',
        'Our تعني خاصتنا.'),
      ['Mine means:', ['ملكي', 'ملكك', 'ملكهم'], 'ملكي',
        'Mine ضمير ملكية ويأتي دون اسم بعده.'],
      MATCH([['My','خاصتي'],['Your','خاصتك'],['His','خاصته'],['Her','خاصتها']],
        'ضمائر الملكية.')
    ], {
      cat: 'grammar',
      g: 'possessives',
      can: ['يستخدم ضمائر الملكية'],
      min: 12
    }),

    L(24, 'أسماء الإشارة والمكان', [
      ['This', 'هذا / هذه', '/ðɪs/'], ['That', 'ذلك / تلك', '/ðæt/'],
      ['These', 'هؤلاء', '/ðiːz/'], ['Those', 'أولئك', '/ðəʊz/'],
      ['Here', 'هنا', '/hɪər/'], ['There', 'هناك', '/ðeər/'],
      ['Near', 'قريب', '/nɪər/'], ['Far', 'بعيد', '/fɑːr/'],
      ['Next to', 'بجانب', '/nekst tuː/'], ['Between', 'بين', '/bɪˈtwiːn/']
    ], [
      ['هذا كتابي.', 'This is my book.'],
      ['تلك سيارة جميلة.', 'That is a beautiful car.'],
      ['هؤلاء أصدقائي.', 'These are my friends.'],
      ['المدرسة بجانب المسجد.', 'The school is next to the mosque.'],
      ['المتجر بين البنك والمستشفى.', 'The shop is between the bank and the hospital.']
    ], [
      FILL('___ is my pen here.', 'This', 'للمفرد القريب',
        'This للمفرد القريب.'),
      FILL('___ are my friends.', 'These', 'للجمع القريب',
        'These للجمع القريب.'),
      FILL('The bank is ___ the hospital and school.', 'between',
        'تعني بين شيئين', 'Between تعني بين شيئين.'),
      ['Far means:', ['بعيد', 'قريب', 'هنا'], 'بعيد',
        'Far تعني بعيد.'],
      MATCH([['This','هذا'],['That','ذلك'],['These','هؤلاء'],['Those','أولئك']],
        'أسماء الإشارة.')
    ], {
      cat: 'grammar',
      g: 'demonstratives',
      can: ['يستخدم this/that/these/those'],
      min: 12
    }),

    L(25, 'حروف الجر الأساسية', [
      ['In', 'في', '/ɪn/'], ['On', 'على', '/ɒn/'],
      ['At', 'عند', '/æt/'], ['Under', 'تحت', '/ˈʌndər/'],
      ['Behind', 'خلف', '/bɪˈhaɪnd/'], ['In front of', 'أمام', '/ɪn frʌnt əv/'],
      ['Between', 'بين', '/bɪˈtwiːn/'], ['Next to', 'بجانب', '/nekst tuː/'],
      ['Above', 'فوق', '/əˈbʌv/'], ['Inside', 'بالداخل', '/ɪnˈsaɪd/']
    ], [
      ['الكتاب في الحقيبة.', 'The book is in the bag.'],
      ['الهاتف على الطاولة.', 'The phone is on the table.'],
      ['القطة تحت الكرسي.', 'The cat is under the chair.'],
      ['السيارة أمام المنزل.', 'The car is in front of the house.'],
      ['أنا في المدرسة.', 'I am at school.']
    ], [
      FILL('The keys are ___ the table.', 'on', 'فوق السطح',
        'On تعني على.'),
      FILL('The cat is ___ the chair.', 'under', 'تحت',
        'Under تعني تحت.'),
      FILL('I am ___ school.', 'at', 'تعبير ثابت مع school',
        'At تستخدم في تعبيرات مثل at school.'),
      FILL('The car is ___ the house.', 'in front of', 'عكس behind',
        'In front of تعني أمام.'),
      MATCH([['In','في'],['On','على'],['Under','تحت'],['Behind','خلف']],
        'حروف الجر المكانية.')
    ], {
      cat: 'grammar',
      g: 'prepositions_place',
      can: ['يستخدم حروف الجر المكانية'],
      min: 12
    }),

    L(26, 'الصفات ووصف الأشخاص', [
      ['Tall', 'طويل', '/tɔːl/'], ['Short', 'قصير', '/ʃɔːt/'],
      ['Young', 'شاب', '/jʌŋ/'], ['Old', 'كبير السن', '/əʊld/'],
      ['Beautiful', 'جميل', '/ˈbjuːtɪfl/'], ['Friendly', 'ودود', '/ˈfrendli/'],
      ['Kind', 'لطيف', '/kaɪnd/'], ['Funny', 'مضحك', '/ˈfʌni/'],
      ['Smart', 'ذكي', '/smɑːt/'], ['Strong', 'قوي', '/strɒŋ/']
    ], [
      ['أخي طويل.', 'My brother is tall.'],
      ['صديقتي لطيفة.', 'My friend is kind.'],
      ['المعلم ذكي.', 'The teacher is smart.'],
      ['هذا الرجل ودود.', 'This man is friendly.'],
      ['الطفل مضحك.', 'The child is funny.']
    ], [
      ['A person who helps others is ___.', ['kind', 'angry', 'lazy'], 'kind',
        'Kind تعني لطيف.'],
      ['My brother is very ___. He is 190 cm.', ['tall', 'short', 'small'], 'tall',
        'Tall تعني طويل القامة.'],
      ['Smart means:', ['ذكي', 'حزين', 'غاضب'], 'ذكي',
        'Smart تعني ذكي.'],
      ['The opposite of old is:', ['young', 'strong', 'friendly'], 'young',
        'Young عكس old.'],
      MATCH([['Tall','طويل'],['Short','قصير'],['Kind','لطيف'],['Funny','مضحك']],
        'صفات الأشخاص.')
    ], {
      cat: 'description',
      can: ['يصف الناس بصفات'],
      min: 10
    }),

    L(27, 'الطقس والفصول', [
      ['Weather', 'طقس', '/ˈweðər/'], ['Sunny', 'مشمس', '/ˈsʌni/'],
      ['Rainy', 'ممطر', '/ˈreɪni/'], ['Cloudy', 'غائم', '/ˈklaʊdi/'],
      ['Windy', 'عاصف', '/ˈwɪndi/'], ['Hot', 'حار', '/hɒt/'],
      ['Cold', 'بارد', '/kəʊld/'], ['Spring', 'الربيع', '/sprɪŋ/'],
      ['Summer', 'الصيف', '/ˈsʌmər/'], ['Winter', 'الشتاء', '/ˈwɪntər/'],
      ['Autumn', 'الخريف', '/ˈɔːtəm/']
    ], [
      ['الطقس مشمس اليوم.', 'The weather is sunny today.'],
      ['الجو بارد في الشتاء.', 'The weather is cold in winter.'],
      ['أحب فصل الصيف.', 'I like summer.'],
      ['إنها تمطر الآن.', 'It is raining now.'],
      ['السماء غائمة.', 'The sky is cloudy.']
    ], [
      ['It is ___ today. Take an umbrella.', ['rainy', 'sunny', 'hot'], 'rainy',
        'Rainy تعني ممطر.'],
      ['Winter means:', ['الشتاء', 'الصيف', 'الربيع'], 'الشتاء',
        'Winter تعني الشتاء.'],
      ['The opposite of hot is:', ['cold', 'warm', 'sunny'], 'cold',
        'Cold عكس hot.'],
      ['The sky is full of clouds. It is ___.', ['cloudy', 'windy', 'hot'], 'cloudy',
        'Cloudy تعني غائم.'],
      MATCH([['Sunny','مشمس'],['Rainy','ممطر'],['Hot','حار'],['Cold','بارد']],
        'أحوال الطقس.')
    ], {
      cat: 'weather',
      can: ['يصف الطقس والفصول'],
      min: 10
    }),

    L(28, 'في المطعم وطلب الطعام', [
      ['Menu', 'قائمة طعام', '/ˈmenjuː/'], ['Waiter', 'نادل', '/ˈweɪtər/'],
      ['Waitress', 'نادلة', '/ˈweɪtrəs/'], ['Order', 'يطلب', '/ˈɔːdər/'],
      ['Bill', 'فاتورة', '/bɪl/'], ['Table', 'طاولة', '/ˈteɪbl/'],
      ['Delicious', 'لذيذ', '/dɪˈlɪʃəs/'], ['Hungry', 'جائع', '/ˈhʌŋɡri/'],
      ['Thirsty', 'عطشان', '/ˈθɜːsti/'], ['Water', 'ماء', '/ˈwɔːtər/']
    ], [
      ['أريد قائمة الطعام من فضلك.', 'I would like the menu, please.'],
      ['هل يمكنني طلب الطعام؟', 'Can I order food?'],
      ['هذا الطعام لذيذ جداً.', 'This food is very delicious.'],
      ['أريد الفاتورة من فضلك.', 'I would like the bill, please.'],
      ['أنا عطشان، أريد ماءً.', 'I am thirsty. I want some water.']
    ], [
      ['I am very ___. I need food.', ['hungry', 'thirsty', 'sleepy'], 'hungry',
        'Hungry تعني جائع.'],
      FILL('Can I ___ a pizza?', 'order', 'بعد can',
        'بعد can نستخدم الفعل الأساسي.'),
      ['The ___ brings food to the table.', ['waiter', 'doctor', 'driver'], 'waiter',
        'Waiter هو النادل.'],
      ['I want the ___, please.', ['bill', 'window', 'pencil'], 'bill',
        'Bill تعني الفاتورة.'],
      ORDER(['would', 'I', 'the menu', 'like'], 'I would like the menu',
        'صيغة طلب مهذبة.')
    ], {
      cat: 'food',
      can: ['يطلب طعاماً بأدب'],
      min: 12,
      dlg: [
        { speaker: 'Waiter', en: 'Are you ready to order?', ar: 'هل أنت جاهز للطلب؟' },
        { speaker: 'Guest', en: 'Yes, I would like a pizza, please.', ar: 'نعم، أريد بيتزا من فضلك.' },
        { speaker: 'Waiter', en: 'Anything to drink?', ar: 'أي شيء للشرب؟' },
        { speaker: 'Guest', en: 'Just water, please.', ar: 'ماء فقط من فضلك.' }
      ]
    }),

    L(29, 'التسوق والمال والأسعار', [
      ['Shop', 'متجر', '/ʃɒp/'], ['Market', 'سوق', '/ˈmɑːkɪt/'],
      ['Buy', 'يشتري', '/baɪ/'], ['Sell', 'يبيع', '/sel/'],
      ['Price', 'سعر', '/praɪs/'], ['Cheap', 'رخيص', '/tʃiːp/'],
      ['Expensive', 'غالي', '/ɪkˈspensɪv/'], ['Money', 'مال', '/ˈmʌni/'],
      ['Cash', 'نقد', '/kæʃ/'], ['Change', 'الباقي', '/tʃeɪndʒ/'],
      ['How much', 'بكم', '/haʊ mʌtʃ/']
    ], [
      ['كم سعر هذا القميص؟', 'How much is this shirt?'],
      ['أريد شراء حذاء جديد.', 'I want to buy new shoes.'],
      ['هذا الهاتف غالي جداً.', 'This phone is very expensive.'],
      ['هل تقبل الدفع نقداً؟', 'Do you accept cash?'],
      ['هذا المتجر يبيع الملابس.', 'This shop sells clothes.']
    ], [
      ['How much means:', ['بكم', 'أين', 'متى'], 'بكم',
        'How much تستخدم للسؤال عن السعر.'],
      FILL('I want to ___ a new phone.', 'buy', 'بعد want to',
        'بعد want to نستخدم الفعل الأساسي.'),
      ['The opposite of expensive is:', ['cheap', 'beautiful', 'strong'], 'cheap',
        'Cheap تعني رخيص.'],
      ['Do you accept ___?', ['cash', 'weather', 'home'], 'cash',
        'Cash تعني الدفع النقدي.'],
      MATCH([['Buy','يشتري'],['Sell','يبيع'],['Cheap','رخيص'],['Expensive','غالي']],
        'مفردات التسوق.')
    ], {
      cat: 'shopping',
      can: ['يسأل عن السعر', 'يشتري شيئاً'],
      min: 10
    }),

    L(30, 'الساعة والمواعيد والحياة اليومية', [
      ['Clock', 'ساعة حائط', '/klɒk/'], ['Watch', 'ساعة يد', '/wɒtʃ/'],
      ['Time', 'وقت', '/taɪm/'], ['Early', 'مبكراً', '/ˈɜːli/'],
      ['Late', 'متأخراً', '/leɪt/'], ['Appointment', 'موعد', '/əˈpɔɪntmənt/'],
      ['Today', 'اليوم', '/təˈdeɪ/'], ['Tomorrow', 'غداً', '/təˈmɒrəʊ/'],
      ['Yesterday', 'أمس', '/ˈjestədeɪ/'], ['Minute', 'دقيقة', '/ˈmɪnɪt/'],
      ['Weekend', 'عطلة نهاية الأسبوع', '/ˌwiːkˈend/']
    ], [
      ['لدي موعد في الساعة العاشرة.', 'I have an appointment at ten o’clock.'],
      ['أنا متأخر خمس دقائق.', 'I am five minutes late.'],
      ['سأراك غداً.', 'I will see you tomorrow.'],
      ['أذهب إلى العمل مبكراً.', 'I go to work early.'],
      ['موعدي غداً.', 'My appointment is tomorrow.']
    ], [
      FILL('The meeting starts ___ eight.', 'at', 'حرف جر مع الساعة',
        'نستخدم at مع الساعة المحددة.'),
      ['Yesterday means:', ['أمس', 'غداً', 'اليوم'], 'أمس',
        'Yesterday تعني أمس.'],
      ['I am five minutes ___.', ['late', 'early', 'hungry'], 'late',
        'Late تعني متأخر.'],
      ['Weekend means:', ['عطلة نهاية الأسبوع', 'بداية الأسبوع', 'منتصف اليوم'],
        'عطلة نهاية الأسبوع', 'Weekend تعني عطلة نهاية الأسبوع.'],
      TRANSLATE('ar', 'en', 'أنا متأخر خمس دقائق.', 'I am five minutes late.',
        'التعبير عن التأخر: be + عدد + minutes late.')
    ], {
      cat: 'time',
      g: 'time_expressions',
      can: ['يتحدث عن المواعيد', 'يستخدم today/yesterday/tomorrow'],
      min: 12
    })
  );

  /* ===== الدروس 31 – 40 ===== */
  lessons.push(

    L(31, 'المضارع المستمر', [
      ['Now', 'الآن', '/naʊ/'], ['At the moment', 'في هذه اللحظة', '/æt ðə ˈməʊmənt/'],
      ['Doing', 'يفعل', '/ˈduːɪŋ/'], ['Watching', 'يشاهد', '/ˈwɒtʃɪŋ/'],
      ['Playing', 'يلعب', '/ˈpleɪɪŋ/'], ['Reading', 'يقرأ', '/ˈriːdɪŋ/'],
      ['Writing', 'يكتب', '/ˈraɪtɪŋ/'], ['Listening', 'يستمع', '/ˈlɪsnɪŋ/'],
      ['Speaking', 'يتحدث', '/ˈspiːkɪŋ/'], ['Studying', 'يدرس', '/ˈstʌdiɪŋ/']
    ], [
      ['أنا أقرأ الآن.', 'I am reading now.'],
      ['هي تشاهد التلفاز.', 'She is watching TV.'],
      ['هم يلعبون كرة القدم.', 'They are playing football.'],
      ['نحن ندرس الإنجليزية حالياً.', 'We are studying English at the moment.'],
      ['ماذا تفعل الآن؟', 'What are you doing now?']
    ], [
      FILL('She ___ TV now.', 'is watching', 'is + V-ing',
        'المضارع المستمر: am/is/are + V-ing.'),
      FILL('They ___ playing.', 'are', 'فعل يكون مع they',
        'مع they نستخدم are.'),
      FILL('I am ___ (study).', 'studying', 'صيغة V-ing',
        'نضيف ing للفعل في المضارع المستمر.'),
      ['Present continuous describes:', ['حدث الآن', 'عادة', 'حدث ماضٍ'],
        'حدث الآن', 'المضارع المستمر يصف حدثاً يقع الآن.'],
      ORDER(['am', 'I', 'reading', 'now'], 'I am reading now',
        'ترتيب جملة المضارع المستمر.')
    ], {
      cat: 'grammar',
      g: 'present_continuous',
      can: ['يصف حدثاً يقع الآن'],
      min: 12,
      note: 'التكوين: am/is/are + الفعل + ing.'
    }),

    L(32, 'القدرة can / can’t', [
      ['Can', 'يستطيع', '/kæn/'], ['Cannot / Can’t', 'لا يستطيع', '/ˈkænɒt/'],
      ['Swim', 'يسبح', '/swɪm/'], ['Drive', 'يقود', '/draɪv/'],
      ['Cook', 'يطبخ', '/kʊk/'], ['Speak', 'يتحدث', '/spiːk/'],
      ['Understand', 'يفهم', '/ˌʌndəˈstænd/'], ['Play', 'يلعب', '/pleɪ/'],
      ['Help', 'يساعد', '/help/'], ['Ability', 'قدرة', '/əˈbɪləti/']
    ], [
      ['أستطيع السباحة.', 'I can swim.'],
      ['لا أستطيع الطهي.', 'I cannot cook.'],
      ['هل تستطيع التحدث بالإنجليزية؟', 'Can you speak English?'],
      ['هي تستطيع القيادة.', 'She can drive.'],
      ['هل يمكنك مساعدتي؟', 'Can you help me?']
    ], [
      FILL('I ___ swim.', 'can', 'فعل قدرة',
        'Can لا تأخذ s مع I.'),
      FILL('She ___ speak French.', 'can', 'فعل قدرة',
        'Can لا تتغير مع she.'),
      ['Can you...? asks about:', ['القدرة', 'الوقت', 'المكان'], 'القدرة',
        'Can you للسؤال عن القدرة.'],
      ['After "can" we use:', ['الفعل الأساسي', 'الفعل + ing', 'الفعل + s'],
        'الفعل الأساسي', 'بعد can نستخدم الفعل بصيغته الأساسية.'],
      MATCH([['Can','يستطيع'],['Cannot','لا يستطيع'],['Swim','يسبح'],['Drive','يقود']],
        'مفردات القدرة.')
    ], {
      cat: 'grammar',
      g: 'modals',
      can: ['يعبّر عن قدرته'],
      min: 12
    }),

    L(33, 'الماضي البسيط: was / were', [
      ['Was', 'كان', '/wɒz/'], ['Were', 'كانوا', '/wɜːr/'],
      ['Yesterday', 'أمس', '/ˈjestədeɪ/'], ['Last night', 'الليلة الماضية', '/lɑːst naɪt/'],
      ['Ago', 'منذ', '/əˈɡəʊ/'], ['Born', 'مولود', '/bɔːn/'],
      ['Tired', 'متعب', '/ˈtaɪəd/'], ['Happy', 'سعيد', '/ˈhæpi/'],
      ['Sad', 'حزين', '/sæd/'], ['At home', 'في المنزل', '/æt həʊm/']
    ], [
      ['كنت في المنزل أمس.', 'I was at home yesterday.'],
      ['كان الجو بارداً.', 'The weather was cold.'],
      ['كنا في المدرسة.', 'We were at school.'],
      ['كانوا متعبين.', 'They were tired.'],
      ['أين كنت أمس؟', 'Where were you yesterday?'],
      ['ولدت في عام 2000.', 'I was born in 2000.']
    ], [
      FILL('I ___ at home yesterday.', 'was', 'ماضي is مع I',
        'مع I نستخدم was.'),
      FILL('They ___ happy.', 'were', 'ماضي are مع they',
        'مع they نستخدم were.'),
      ['Past of "am/is" is:', ['was', 'were', 'been'], 'was',
        'الماضي من am/is هو was.'],
      ['Past of "are" is:', ['were', 'was', 'be'], 'were',
        'الماضي من are هو were.'],
      TRANSLATE('ar', 'en', 'كنت في المنزل أمس.', 'I was at home yesterday.',
        'was + مكان + ظرف الزمن.')
    ], {
      cat: 'grammar',
      g: 'past_to_be',
      can: ['يتحدث عن الماضي بـ was/were'],
      min: 12
    }),

    L(34, 'الماضي البسيط: الأفعال المنتظمة', [
      ['Played', 'لعب', '/pleɪd/'], ['Worked', 'عمل', '/wɜːkt/'],
      ['Studied', 'درس', '/ˈstʌdid/'], ['Visited', 'زار', '/ˈvɪzɪtɪd/'],
      ['Watched', 'شاهد', '/wɒtʃt/'], ['Walked', 'مشى', '/wɔːkt/'],
      ['Talked', 'تحدث', '/tɔːkt/'], ['Liked', 'أحب', '/laɪkt/'],
      ['Wanted', 'أراد', '/ˈwɒntɪd/'], ['Last week', 'الأسبوع الماضي', '/lɑːst wiːk/']
    ], [
      ['لعبت كرة القدم أمس.', 'I played football yesterday.'],
      ['زرت جدي الأسبوع الماضي.', 'I visited my grandfather last week.'],
      ['درست الإنجليزية أمس.', 'I studied English yesterday.'],
      ['عملت في المكتب.', 'I worked in the office.'],
      ['شاهدت فيلماً جيداً.', 'I watched a good movie.']
    ], [
      FILL('I ___ football yesterday.', 'played', 'ماضي play',
        'الماضي المنتظم: فعل + ed.'),
      FILL('She ___ TV last night.', 'watched', 'ماضي watch',
        'Watch → watched.'),
      ['Past of "play" is:', ['played', 'plaied', 'playd'], 'played',
        'نضيف ed مباشرة.'],
      ['Past of "study" is:', ['studied', 'studyed', 'studed'], 'studied',
        'y تتحول إلى i ثم نضيف ed.'],
      MATCH([['Play','played'],['Work','worked'],['Study','studied'],['Watch','watched']],
        'الأفعال المنتظمة في الماضي.')
    ], {
      cat: 'grammar',
      g: 'past_simple_regular',
      can: ['يستخدم الماضي البسيط للأفعال المنتظمة'],
      min: 14,
      note: 'قاعدة: V + ed. الأفعال المنتهية بـ y تتحول إلى i + ed.'
    }),

    L(35, 'الماضي البسيط: الأفعال الشاذة', [
      ['Went', 'ذهب', '/went/'], ['Came', 'جاء', '/keɪm/'],
      ['Saw', 'رأى', '/sɔː/'], ['Ate', 'أكل', '/eɪt/'],
      ['Drank', 'شرب', '/dræŋk/'], ['Had', 'ملك / تناول', '/hæd/'],
      ['Made', 'صنع', '/meɪd/'], ['Took', 'أخذ', '/tʊk/'],
      ['Said', 'قال', '/sed/'], ['Got', 'حصل على', '/ɡɒt/']
    ], [
      ['ذهبت إلى السوق.', 'I went to the market.'],
      ['أكلت الطعام.', 'I ate the food.'],
      ['رأيت صديقي.', 'I saw my friend.'],
      ['أخذت الحافلة.', 'I took the bus.'],
      ['شربت الماء.', 'I drank water.']
    ], [
      FILL('I ___ to school yesterday.', 'went', 'ماضي go',
        'الماضي من go هو went.'),
      ['She ___ a book yesterday.', ['read', 'readed', 'reads'], 'read',
        'Read فعل شاذ: شكله لا يتغير لكن نطقه يصبح /red/.'],
      ['Past of "go" is:', ['went', 'goed', 'gone'], 'went',
        'Go → went.'],
      ['Past of "eat" is:', ['ate', 'eated', 'eat'], 'ate',
        'Eat → ate.'],
      MATCH([['Go','went'],['Eat','ate'],['See','saw'],['Drink','drank']],
        'أفعال شاذة في الماضي.')
    ], {
      cat: 'grammar',
      g: 'past_simple_irregular',
      can: ['يعرف أشهر الأفعال الشاذة'],
      min: 14,
      note: 'الأفعال الشاذة لا تتبع قاعدة ed. راجع جدولها باستمرار.'
    }),

    L(36, 'المستقبل مع going to', [
      ['Going to', 'سوف', '/ˈɡəʊɪŋ tuː/'], ['Tomorrow', 'غداً', '/təˈmɒrəʊ/'],
      ['Next week', 'الأسبوع القادم', '/nekst wiːk/'],
      ['Next year', 'السنة القادمة', '/nekst jɪər/'], ['Soon', 'قريباً', '/suːn/'],
      ['Plan', 'خطة', '/plæn/'], ['Will', 'سوف', '/wɪl/'],
      ['Travel', 'يسافر', '/ˈtrævl/'], ['Visit', 'يزور', '/ˈvɪzɪt/'],
      ['Future', 'مستقبل', '/ˈfjuːtʃər/']
    ], [
      ['سأسافر غداً.', 'I am going to travel tomorrow.'],
      ['هي ستدرس الليلة.', 'She is going to study tonight.'],
      ['نحن سنزور جدتي.', 'We are going to visit my grandmother.'],
      ['هل ستأتي معنا؟', 'Are you going to come with us?'],
      ['سيمطر غداً.', 'It is going to rain tomorrow.']
    ], [
      FILL('I am ___ to travel.', 'going', 'be + going to',
        'be going to + فعل أساسي.'),
      FILL('She ___ going to study.', 'is', 'فعل يكون مع she',
        'مع she نستخدم is.'),
      ['"be going to" expresses:', ['خطة مستقبلية', 'حدث ماضٍ', 'عادة'],
        'خطة مستقبلية', 'Going to تعبر عن خطة أو نية مستقبلية.'],
      ['After going to we use:', ['الفعل الأساسي', 'الفعل + ing', 'الفعل + ed'],
        'الفعل الأساسي', 'بعد going to نستخدم الفعل الأساسي.'],
      ORDER(['going', 'am', 'I', 'to', 'travel'],
        'I am going to travel', 'ترتيب جملة going to.')
    ], {
      cat: 'grammar',
      g: 'future_going_to',
      can: ['يعبّر عن خطة مستقبلية'],
      min: 12,
      note: 'Going to للخطط المقررة مسبقاً، وWill للقرارات اللحظية والوعود.'
    }),

    L(37, 'There is / There are', [
      ['There is', 'يوجد (مفرد)', '/ðeər ɪz/'],
      ['There are', 'يوجد (جمع)', '/ðeər ɑːr/'],
      ['Some', 'بعض', '/sʌm/'], ['Any', 'أي', '/ˈeni/'],
      ['Many', 'كثير', '/ˈmeni/'], ['A lot of', 'الكثير من', '/ə lɒt əv/'],
      ['Room', 'غرفة', '/ruːm/'], ['People', 'أشخاص', '/ˈpiːpl/'],
      ['Book', 'كتاب', '/bʊk/'], ['Children', 'أطفال', '/ˈtʃɪldrən/']
    ], [
      ['هناك كتاب على الطاولة.', 'There is a book on the table.'],
      ['هناك أطفال في الحديقة.', 'There are children in the garden.'],
      ['هل هناك مطعم قريب؟', 'Is there a restaurant near here?'],
      ['لا يوجد ماء.', 'There is no water.'],
      ['هناك كثير من الناس.', 'There are a lot of people.']
    ], [
      FILL('___ a book on the table.', 'There is', 'للمفرد',
        'There is مع المفرد.'),
      FILL('___ many students.', 'There are', 'للجمع',
        'There are مع الجمع.'),
      ['"There is" is used with:', ['المفرد', 'الجمع', 'كلاهما'], 'المفرد',
        'There is مع الاسم المفرد.'],
      ['"There are" is used with:', ['الجمع', 'المفرد', 'لا شيء'], 'الجمع',
        'There are مع الاسم الجمع.'],
      ORDER(['is', 'there', 'a book', 'on the table'],
        'There is a book on the table', 'ترتيب جملة يوجد.')
    ], {
      cat: 'grammar',
      g: 'there_is_are',
      can: ['يصف وجود الأشياء'],
      min: 10
    }),

    L(38, 'Have got / Has got', [
      ['Have got', 'لدي', '/hæv ɡɒt/'], ['Has got', 'لديه', '/hæz ɡɒt/'],
      ['Haven’t got', 'ليس لدي', '/ˈhævnt ɡɒt/'],
      ['Hasn’t got', 'ليس لديه', '/ˈhæznt ɡɒt/'],
      ['Pet', 'حيوان أليف', '/pet/'], ['Brother', 'أخ', '/ˈbrʌðər/'],
      ['Sister', 'أخت', '/ˈsɪstər/'], ['Hair', 'شعر', '/heər/'],
      ['Eyes', 'عيون', '/aɪz/'], ['Car', 'سيارة', '/kɑːr/']
    ], [
      ['لدي أخ.', 'I have got a brother.'],
      ['لديها قطة.', 'She has got a cat.'],
      ['لدينا سيارة.', 'We have got a car.'],
      ['ليس لدي سيارة.', 'I haven’t got a car.'],
      ['هل لديك كلب؟', 'Have you got a dog?']
    ], [
      FILL('I ___ a cat.', 'have got', 'مع I',
        'مع I نستخدم have got.'),
      FILL('She ___ long hair.', 'has got', 'مع she',
        'مع she نستخدم has got.'),
      ['"have got" means:', ['لدي', 'أنا', 'ليست'], 'لدي',
        'Have got تعني الملكية.'],
      ['Negative of "have got":', ['haven’t got', 'don’t got', 'not got'],
        'haven’t got', 'النفي: haven’t got.'],
      MATCH([['I have got','لدي'],['She has got','لديها'],
             ['I haven’t got','ليس لدي'],['She hasn’t got','ليس لديها']],
        'مطابقة have got مع معناها.')
    ], {
      cat: 'grammar',
      g: 'have_got',
      can: ['يعبّر عن الملكية'],
      min: 10
    }),

    L(39, 'أدوات التعريف a / an / the', [
      ['A', 'أداة تنكير قبل ساكن', '/ə/'], ['An', 'أداة تنكير قبل متحرك', '/æn/'],
      ['The', 'أداة تعريف', '/ðə/'], ['Apple', 'تفاحة', '/ˈæpl/'],
      ['Book', 'كتاب', '/bʊk/'], ['Egg', 'بيضة', '/eɡ/'],
      ['Hour', 'ساعة', '/ˈaʊər/'], ['University', 'جامعة', '/ˌjuːnɪˈvɜːsəti/'],
      ['Hospital', 'مستشفى', '/ˈhɒspɪtl/'], ['Sun', 'الشمس', '/sʌn/']
    ], [
      ['أنا طالب.', 'I am a student.'],
      ['أريد تفاحة.', 'I want an apple.'],
      ['القمر مضيء.', 'The moon is bright.'],
      ['انتظرت ساعة.', 'I waited for an hour.'],
      ['الجامعة قريبة.', 'The university is near.']
    ], [
      FILL('I have ___ apple.', 'an', 'قبل صوت متحرك',
        'قبل صوت متحرك نستخدم an.'),
      FILL('She is ___ teacher.', 'a', 'قبل صوت ساكن',
        'قبل صوت ساكن نستخدم a.'),
      ['"university" takes "a" because:', ['يبدأ بصوت ساكن /juː/', 'يبدأ بحرف متحرك', 'كلمة طويلة'],
        'يبدأ بصوت ساكن /juː/', 'رغم أن الحرف u، الصوت ساكن.'],
      ['"hour" takes "an" because:', ['h صامتة', 'كلمة قصيرة', 'جمع'],
        'h صامتة', 'الحرف h لا يُنطق.'],
      MATCH([['Apple','an'],['Book','a'],['Egg','an'],['University','a']],
        'اختيار الأداة المناسبة.')
    ], {
      cat: 'grammar',
      g: 'articles',
      can: ['يستخدم a/an/the بشكل صحيح'],
      min: 14,
      note: 'a قبل صوت ساكن، an قبل صوت متحرك (ليس حرفاً متحركاً فقط).'
    }),

    L(40, 'صيغ الجمع', [
      ['Books', 'كتب', '/bʊks/'], ['Children', 'أطفال', '/ˈtʃɪldrən/'],
      ['Women', 'نساء', '/ˈwɪmɪn/'], ['Men', 'رجال', '/men/'],
      ['Feet', 'أقدام', '/fiːt/'], ['Teeth', 'أسنان', '/tiːθ/'],
      ['People', 'أشخاص', '/ˈpiːpl/'], ['Sheep', 'خراف', '/ʃiːp/'],
      ['Fish', 'أسماك', '/fɪʃ/'], ['Mice', 'فئران', '/maɪs/']
    ], [
      ['لدي ثلاثة كتب.', 'I have three books.'],
      ['الأطفال يلعبون.', 'The children are playing.'],
      ['النساء يعملن.', 'The women are working.'],
      ['قدماي متعبتان.', 'My feet are tired.'],
      ['أسنانك نظيفة.', 'Your teeth are clean.']
    ], [
      ['Plural of "child" is:', ['children', 'childs', 'childes'], 'children',
        'جمع شاذ.'],
      ['Plural of "foot" is:', ['feet', 'foots', 'footes'], 'feet',
        'جمع شاذ.'],
      ['Plural of "man" is:', ['men', 'mans', 'menes'], 'men',
        'جمع شاذ.'],
      ['Plural of "sheep" is:', ['sheep', 'sheeps', 'sheepes'], 'sheep',
        'Sheep لا تتغير.'],
      MATCH([['Child','children'],['Foot','feet'],['Man','men'],['Woman','women']],
        'صيغ الجمع الشاذة.')
    ], {
      cat: 'grammar',
      g: 'plurals',
      can: ['يعرف صيغ الجمع الشاذة'],
      min: 12
    })
  );

  /* ===== الدروس 41 – 50 ===== */
  lessons.push(

    L(41, 'المعدود وغير المعدود', [
      ['Some', 'بعض', '/sʌm/'], ['Any', 'أي', '/ˈeni/'],
      ['Much', 'كثير (غير معدود)', '/mʌtʃ/'], ['Many', 'كثير (معدود)', '/ˈmeni/'],
      ['A lot of', 'الكثير من', '/ə lɒt əv/'], ['Water', 'ماء', '/ˈwɔːtər/'],
      ['Rice', 'أرز', '/raɪs/'], ['Money', 'مال', '/ˈmʌni/'],
      ['People', 'أشخاص', '/ˈpiːpl/'], ['Time', 'وقت', '/taɪm/']
    ], [
      ['عندي بعض الماء.', 'I have some water.'],
      ['هل لديك أي أطفال؟', 'Do you have any children?'],
      ['ليس لدينا وقت كثير.', 'We don’t have much time.'],
      ['هناك أموال كثيرة.', 'There is a lot of money.'],
      ['كم عدد الطلاب؟', 'How many students are there?']
    ], [
      FILL('I have ___ water.', 'some', 'مع غير المعدود في الإثبات',
        'Some مع غير المعدود في الإثبات.'),
      FILL('Do you have ___ questions?', 'any', 'في السؤال',
        'Any في السؤال والنفي.'),
      ['"much" is used with:', ['غير المعدود', 'المعدود', 'الجمع'], 'غير المعدود',
        'Much مع غير المعدود.'],
      ['"many" is used with:', ['المعدود', 'غير المعدود', 'المفرد'], 'المعدود',
        'Many مع المعدود.'],
      MATCH([['Much','غير معدود'],['Many','معدود'],['Some','إثبات'],['Any','سؤال/نفي']],
        'استخدامات الكميات.')
    ], {
      cat: 'grammar',
      g: 'quantifiers',
      can: ['يميز المعدود وغير المعدود'],
      min: 12
    }),

    L(42, 'ظروف التكرار', [
      ['Always', 'دائماً', '/ˈɔːlweɪz/'], ['Usually', 'عادةً', '/ˈjuːʒuəli/'],
      ['Often', 'غالباً', '/ˈɒfn/'], ['Sometimes', 'أحياناً', '/ˈsʌmtaɪmz/'],
      ['Never', 'أبداً', '/ˈnevər/'], ['Rarely', 'نادراً', '/ˈreəli/'],
      ['Occasionally', 'من حين لآخر', '/əˈkeɪʒənəli/'],
      ['Every day', 'كل يوم', '/ˈevri deɪ/'], ['Once', 'مرة', '/wʌns/'],
      ['Twice', 'مرتين', '/twaɪs/']
    ], [
      ['دائماً أستيقظ مبكراً.', 'I always wake up early.'],
      ['عادةً أشرب القهوة.', 'I usually drink coffee.'],
      ['أحياناً أذهب إلى السوق.', 'I sometimes go to the market.'],
      ['لا أذهب أبداً.', 'I never go.'],
      ['أذهب مرتين في الأسبوع.', 'I go twice a week.']
    ], [
      FILL('I ___ wake up early.', 'always', 'ظرف تكرار = 100%',
        'Always = دائماً.'),
      ['"never" means:', ['أبداً', 'دائماً', 'غالباً'], 'أبداً',
        'Never تعني أبداً.'],
      ['"always" means:', ['دائماً', 'أبداً', 'أحياناً'], 'دائماً',
        'Always تعني دائماً.'],
      ['Position of frequency adverb:', ['قبل الفعل الأساسي', 'بعد الفعل', 'آخر الجملة'],
        'قبل الفعل الأساسي', 'يوضع عادةً قبل الفعل الأساسي.'],
      ORDER(['never', 'I', 'coffee', 'drink'], 'I never drink coffee',
        'ترتيب: ظرف + فعل + مفعول.')
    ], {
      cat: 'grammar',
      g: 'adverbs_frequency',
      can: ['يستخدم ظروف التكرار'],
      min: 10
    }),

    L(43, 'المقارنة (Comparatives)', [
      ['Taller', 'أطول', '/ˈtɔːlər/'], ['Shorter', 'أقصر', '/ˈʃɔːtər/'],
      ['Older', 'أكبر', '/ˈəʊldər/'], ['Younger', 'أصغر', '/ˈjʌŋɡər/'],
      ['Bigger', 'أكبر حجماً', '/ˈbɪɡər/'], ['Smaller', 'أصغر', '/ˈsmɔːlər/'],
      ['Better', 'أفضل', '/ˈbetər/'], ['Worse', 'أسوأ', '/wɜːs/'],
      ['Than', 'من', '/ðæn/'], ['More', 'أكثر', '/mɔːr/']
    ], [
      ['أخي أطول مني.', 'My brother is taller than me.'],
      ['القاهرة أكبر من أسيوط.', 'Cairo is bigger than Asyut.'],
      ['هذه السيارة أفضل من تلك.', 'This car is better than that one.'],
      ['هو أصغر من أخته.', 'He is younger than his sister.'],
      ['هذا الكتاب أكثر إثارة.', 'This book is more interesting.']
    ], [
      FILL('She is ___ than me.', 'taller', 'مقارنة tall',
        'المقارنة: taller + than.'),
      ['This is ___ than that.', ['better', 'good', 'best'], 'better',
        'مقارنة good هي better.'],
      ['Comparative of "big":', ['bigger', 'biger', 'more big'], 'bigger',
        'نضاعف الحرف الأخير ثم نضيف er.'],
      ['Comparative of "expensive":', ['more expensive', 'expensiver', 'expensivest'],
        'more expensive', 'الصفات الطويلة تأخذ more.'],
      MATCH([['Good','better'],['Bad','worse'],['Big','bigger'],['Tall','taller']],
        'مقارنات شاذة ومنتظمة.')
    ], {
      cat: 'grammar',
      g: 'comparatives',
      can: ['يقارن بين شيئين'],
      min: 14,
      note: 'صفات قصيرة: +er، صفات طويلة: more + adj. Good → better، bad → worse.'
    }),

    L(44, 'التفضيل (Superlatives)', [
      ['The tallest', 'الأطول', '/ðə ˈtɔːlɪst/'],
      ['The best', 'الأفضل', '/ðə best/'],
      ['The biggest', 'الأكبر', '/ðə ˈbɪɡɪst/'],
      ['The most beautiful', 'الأجمل', '/ðə məʊst ˈbjuːtɪfl/'],
      ['The oldest', 'الأقدم', '/ði ˈəʊldɪst/'],
      ['The worst', 'الأسوأ', '/ðə wɜːst/'],
      ['In the world', 'في العالم', '/ɪn ðə wɜːld/'],
      ['Of all', 'من بين الكل', '/əv ɔːl/'],
      ['The most', 'الأكثر', '/ðə məʊst/'],
      ['The least', 'الأقل', '/ðə liːst/']
    ], [
      ['هو الأطول في الصف.', 'He is the tallest in the class.'],
      ['هذه أفضل سيارة.', 'This is the best car.'],
      ['إنها أجمل مدينة.', 'It is the most beautiful city.'],
      ['القاهرة أكبر مدينة في مصر.', 'Cairo is the biggest city in Egypt.'],
      ['هذا أسوأ فيلم.', 'This is the worst movie.']
    ], [
      FILL('She is ___ in the class.', 'the tallest', 'the + superlative',
        'التفضيل: the + tallest.'),
      ['Superlative of "good":', ['the best', 'the goodest', 'better'], 'the best',
        'Good → best.'],
      ['Superlative with long adjectives:', ['the most + adj', 'adj + est', 'more + adj'],
        'the most + adj', 'الصفات الطويلة: the most.'],
      ['"biggest" is superlative of:', ['big', 'bigger', 'bigly'], 'big',
        'Big → bigger → biggest.'],
      MATCH([['Good','the best'],['Bad','the worst'],['Big','the biggest'],['Tall','the tallest']],
        'صيغ التفضيل.')
    ], {
      cat: 'grammar',
      g: 'superlatives',
      can: ['يستخدم التفضيل للمقارنة بين أكثر من شيئين'],
      min: 14
    }),

    L(45, 'صيغة الأمر (Imperatives)', [
      ['Sit down', 'اجلس', '/sɪt daʊn/'], ['Stand up', 'قف', '/stænd ʌp/'],
      ['Open', 'افتح', '/ˈəʊpən/'], ['Close', 'أغلق', '/kləʊz/'],
      ['Come here', 'تعال هنا', '/kʌm hɪər/'], ['Don’t', 'لا', '/dəʊnt/'],
      ['Please', 'من فضلك', '/pliːz/'], ['Listen', 'استمع', '/ˈlɪsn/'],
      ['Stop', 'توقف', '/stɒp/'], ['Look', 'انظر', '/lʊk/']
    ], [
      ['اجلس من فضلك.', 'Sit down, please.'],
      ['افتح الكتاب.', 'Open the book.'],
      ['لا تتأخر.', 'Don’t be late.'],
      ['استمع إلي.', 'Listen to me.'],
      ['انظر إلى السبورة.', 'Look at the board.']
    ], [
      FILL('___ the door.', 'Open', 'فعل أمر',
        'الأمر بالفعل الأساسي.'),
      FILL('___ smoke here.', 'Don’t', 'نفي الأمر',
        'النفي في الأمر: Don’t + فعل.'),
      ['Imperative form of "come":', ['Come', 'Comes', 'Coming'], 'Come',
        'الأمر: الفعل الأساسي.'],
      ['Imperatives are used for:', ['الأوامر والطلبات', 'الماضي', 'المستقبل'],
        'الأوامر والطلبات', 'صيغة الأمر للأوامر والطلبات.'],
      TRANSLATE('ar', 'en', 'افتح الكتاب.', 'Open the book.',
        'صيغة الأمر: الفعل + المفعول.')
    ], {
      cat: 'grammar',
      g: 'imperatives',
      can: ['يعطي أمراً أو طلباً'],
      min: 10
    }),

    L(46, 'ضمائر المفعول (Object Pronouns)', [
      ['Me', 'إياي', '/miː/'], ['You', 'إياك', '/juː/'],
      ['Him', 'إياه', '/hɪm/'], ['Her', 'إياها', '/hɜːr/'],
      ['It', 'إياه', '/ɪt/'], ['Us', 'إيانا', '/ʌs/'],
      ['Them', 'إياهم', '/ðem/'], ['Love', 'يحب', '/lʌv/'],
      ['Help', 'يساعد', '/help/'], ['See', 'يرى', '/siː/'],
      ['Know', 'يعرف', '/nəʊ/']
    ], [
      ['أحبك.', 'I love you.'],
      ['أعرفه.', 'I know him.'],
      ['ساعدهم.', 'Help them.'],
      ['شاهدتها.', 'I saw her.'],
      ['هل يمكنك مساعدتي؟', 'Can you help me?']
    ], [
      FILL('I love ___ (she).', 'her', 'ضمير مفعول she',
        'ضمير مفعول she هو her.'),
      FILL('She helped ___ (I).', 'me', 'ضمير مفعول I',
        'ضمير مفعول I هو me.'),
      ['Object of "he" is:', ['him', 'he', 'his'], 'him',
        'He → him.'],
      ['Object of "they" is:', ['them', 'they', 'their'], 'them',
        'They → them.'],
      MATCH([['I','me'],['He','him'],['She','her'],['They','them']],
        'ضمائر الفاعل والمفعول.')
    ], {
      cat: 'grammar',
      g: 'object_pronouns',
      can: ['يستخدم ضمائر المفعول'],
      min: 12
    }),

    L(47, 'الملكية بـ ’s', [
      ['Ahmed’s', 'خاص بأحمد', '/ˈɑːmedz/'],
      ['My brother’s', 'خاص بأخي', '/maɪ ˈbrʌðərz/'],
      ['My mother’s', 'خاص بأمي', '/maɪ ˈmʌðərz/'],
      ['Sara’s', 'خاص بسارة', '/ˈsɑːrəz/'],
      ['House', 'منزل', '/haʊs/'], ['Car', 'سيارة', '/kɑːr/'],
      ['Book', 'كتاب', '/bʊk/'], ['Friend', 'صديق', '/frend/'],
      ['Name', 'اسم', '/neɪm/'], ['Possessive', 'ملكية', '/pəˈzesɪv/']
    ], [
      ['هذا كتاب أحمد.', 'This is Ahmed’s book.'],
      ['سيارة أمي جديدة.', 'My mother’s car is new.'],
      ['صديق أخي طبيب.', 'My brother’s friend is a doctor.'],
      ['بيت سارة كبير.', 'Sara’s house is big.'],
      ['ما اسم صديقك؟', 'What is your friend’s name?']
    ], [
      FILL('This is ___ book.', 'Ahmed’s', 'أضف ’s للملكية',
        'نضيف ’s للملكية.'),
      FILL('___ car is red.', 'Sara’s', 'ملكية Sara',
        'الملكية: Sara’s.'),
      ['Possessive ’s shows:', ['الملكية', 'الجمع', 'الماضي'], 'الملكية',
        '’s تدل على الملكية.'],
      ['"my brother’s car" means:', ['سيارة أخي', 'أخي وسيارة', 'سيارة وأخ'],
        'سيارة أخي', 'الملكية تعني سيارة أخي.'],
      MATCH([['Sara','Sara’s'],['Ahmed','Ahmed’s'],['My mother','My mother’s'],['My brother','My brother’s']],
        'مطابقة ’s للملكية.')
    ], {
      cat: 'grammar',
      g: 'possessive_s',
      can: ['يعبّر عن الملكية بـ ’s'],
      min: 10
    }),

    L(48, 'أشهر السنة والتواريخ', [
      ['January', 'يناير', '/ˈdʒænjuəri/'], ['February', 'فبراير', '/ˈfebruəri/'],
      ['March', 'مارس', '/mɑːtʃ/'], ['April', 'أبريل', '/ˈeɪprəl/'],
      ['May', 'مايو', '/meɪ/'], ['June', 'يونيو', '/dʒuːn/'],
      ['July', 'يوليو', '/dʒʊˈlaɪ/'], ['August', 'أغسطس', '/ˈɔːɡəst/'],
      ['September', 'سبتمبر', '/sepˈtembər/'], ['October', 'أكتوبر', '/ɒkˈtəʊbər/'],
      ['November', 'نوفمبر', '/nəʊˈvembər/'], ['December', 'ديسمبر', '/dɪˈsembər/']
    ], [
      ['عيد ميلادي في مارس.', 'My birthday is in March.'],
      ['الشهر الأول هو يناير.', 'The first month is January.'],
      ['نذهب في يوليو.', 'We go in July.'],
      ['أعيادنا في ديسمبر.', 'Our holidays are in December.'],
      ['ما تاريخ اليوم؟', 'What is the date today?']
    ], [
      ['First month of the year:', ['January', 'February', 'December'], 'January',
        'يناير هو الشهر الأول.'],
      ['"March" is month number:', ['3', '5', '1'], '3',
        'مارس هو الشهر الثالث.'],
      FILL('We use ___ with months.', 'in', 'حرف جر مع الأشهر',
        'نستخدم in مع الأشهر.'),
      ['December is month number:', ['12', '10', '2'], '12',
        'ديسمبر هو الشهر الثاني عشر.'],
      MATCH([['March','مارس'],['June','يونيو'],['September','سبتمبر'],['December','ديسمبر']],
        'أشهر السنة.')
    ], {
      cat: 'time',
      g: 'prepositions_time',
      can: ['يسمّي أشهر السنة', 'يستخدم in مع الأشهر'],
      min: 10
    }),

    L(49, 'الأرقام الترتيبية', [
      ['First', 'الأول', '/fɜːst/'], ['Second', 'الثاني', '/ˈsekənd/'],
      ['Third', 'الثالث', '/θɜːd/'], ['Fourth', 'الرابع', '/fɔːθ/'],
      ['Fifth', 'الخامس', '/fɪfθ/'], ['Sixth', 'السادس', '/sɪksθ/'],
      ['Seventh', 'السابع', '/ˈsevnθ/'], ['Eighth', 'الثامن', '/eɪtθ/'],
      ['Ninth', 'التاسع', '/naɪnθ/'], ['Tenth', 'العاشر', '/tenθ/']
    ], [
      ['هو الأول في الفصل.', 'He is the first in the class.'],
      ['اليوم الثالث من الأسبوع.', 'It is the third day of the week.'],
      ['هو الثاني في الصف.', 'He is the second in the class.'],
      ['الشهر الخامس هو مايو.', 'The fifth month is May.'],
      ['هذا هو العاشر.', 'This is the tenth.']
    ], [
      ['Ordinal of "one":', ['first', 'oneth', 'one'], 'first',
        'One → first.'],
      ['"3rd" is:', ['third', 'thirth', 'threeth'], 'third',
        '3rd = third.'],
      ['"second" means:', ['الثاني', 'الأول', 'الثالث'], 'الثاني',
        'Second تعني الثاني.'],
      ['Ordinal of "five":', ['fifth', 'fiveth', 'five'], 'fifth',
        'Five → fifth.'],
      MATCH([['One','first'],['Two','second'],['Three','third'],['Five','fifth']],
        'أرقام ترتيبية.')
    ], {
      cat: 'numbers',
      can: ['يستخدم الأرقام الترتيبية'],
      min: 10
    }),

    L(50, 'الساعة بالتفصيل', [
      ['O’clock', 'تمام الساعة', '/əˈklɒk/'],
      ['Half past', 'والنصف', '/hɑːf pɑːst/'],
      ['Quarter past', 'والربع', '/ˈkwɔːtər pɑːst/'],
      ['Quarter to', 'إلا ربعاً', '/ˈkwɔːtər tuː/'],
      ['A.M.', 'صباحاً', '/ˌeɪ ˈem/'], ['P.M.', 'مساءً', '/ˌpiː ˈem/'],
      ['Noon', 'الظهر', '/nuːn/'], ['Midnight', 'منتصف الليل', '/ˈmɪdnaɪt/'],
      ['Sharp', 'تماماً', '/ʃɑːp/'], ['About', 'حوالي', '/əˈbaʊt/']
    ], [
      ['الساعة الآن الثالثة تماماً.', 'It is three o’clock.'],
      ['الساعة الثالثة والنصف.', 'It is half past three.'],
      ['الساعة الثالثة والربع.', 'It is quarter past three.'],
      ['الساعة الرابعة إلا ربعاً.', 'It is quarter to four.'],
      ['الاجتماع في الثانية عشرة ظهراً.', 'The meeting is at twelve noon.']
    ], [
      ['Half past three =', ['3:30', '3:15', '2:30'], '3:30',
        'Half past = والنصف.'],
      ['Quarter to four =', ['3:45', '4:15', '4:45'], '3:45',
        'Quarter to = إلا ربعاً.'],
      ['12:00 PM is:', ['noon', 'midnight', 'morning'], 'noon',
        '12:00 PM = الظهر.'],
      ['Quarter past two =', ['2:15', '2:45', '1:45'], '2:15',
        'Quarter past = والربع.'],
      MATCH([['3:00','three o’clock'],['3:15','quarter past three'],['3:30','half past three'],['3:45','quarter to four']],
        'قراءة الساعة.')
    ], {
      cat: 'time',
      can: ['يقرأ الساعة بأشكالها'],
      min: 10
    })
  );

  /* ===== الدروس 51 – 60 ===== */
  lessons.push(

    L(51, 'الأرقام الكبيرة والكميات', [
      ['Hundred', 'مئة', '/ˈhʌndrəd/'], ['Thousand', 'ألف', '/ˈθaʊzənd/'],
      ['Million', 'مليون', '/ˈmɪljən/'], ['Billion', 'مليار', '/ˈbɪljən/'],
      ['Half', 'نصف', '/hɑːf/'], ['Quarter', 'ربع', '/ˈkwɔːtər/'],
      ['Pair', 'زوج', '/peər/'], ['Dozen', 'دستة', '/ˈdʌzn/'],
      ['Double', 'ضعف', '/ˈdʌbl/'], ['Single', 'فردي', '/ˈsɪŋɡl/']
    ], [
      ['مئة قلم.', 'One hundred pens.'],
      ['ألف شخص.', 'One thousand people.'],
      ['نصف الكعكة.', 'Half the cake.'],
      ['كيلو تفاح.', 'A kilo of apples.'],
      ['اشتريت دستة بيض.', 'I bought a dozen eggs.']
    ], [
      ['100 =', ['one hundred', 'one thousand', 'ten'], 'one hundred',
        '100 = one hundred.'],
      ['1,000 =', ['one thousand', 'one hundred', 'one million'], 'one thousand',
        '1,000 = one thousand.'],
      ['Half of 10 =', ['5', '2', '20'], '5',
        'نصف العشرة خمسة.'],
      ['A dozen =', ['12', '10', '20'], '12',
        'الدستة 12.'],
      MATCH([['Hundred','100'],['Thousand','1000'],['Million','1,000,000'],['Dozen','12']],
        'مطابقة الأرقام.')
    ], {
      cat: 'numbers',
      can: ['يستخدم الأرقام الكبيرة'],
      min: 10
    }),

    L(52, 'الاتجاهات', [
      ['Left', 'يسار', '/left/'], ['Right', 'يمين', '/raɪt/'],
      ['Straight', 'مستقيم', '/streɪt/'], ['Turn', 'انعطف', '/tɜːn/'],
      ['Corner', 'زاوية', '/ˈkɔːnər/'], ['Opposite', 'مقابل', '/ˈɒpəzɪt/'],
      ['Between', 'بين', '/bɪˈtwiːn/'], ['Near', 'قريب', '/nɪər/'],
      ['Far', 'بعيد', '/fɑːr/'], ['Cross', 'يعبر', '/krɒs/']
    ], [
      ['اذهب إلى اليمين.', 'Go right.'],
      ['استمر مستقيماً.', 'Go straight.'],
      ['المستشفى على اليسار.', 'The hospital is on the left.'],
      ['البنك مقابل المسجد.', 'The bank is opposite the mosque.'],
      ['انعطف عند الزاوية.', 'Turn at the corner.']
    ], [
      FILL('Turn ___ at the corner.', 'left', 'اتجاه',
        'Left تعني يسار.'),
      FILL('Go ___ ahead.', 'straight', 'بدون انعطاف',
        'Straight تعني مستقيم.'),
      ['"opposite" means:', ['مقابل', 'بجانب', 'خلف'], 'مقابل',
        'Opposite تعني مقابل.'],
      ['"near" means:', ['قريب', 'بعيد', 'فوق'], 'قريب',
        'Near تعني قريب.'],
      MATCH([['Left','يسار'],['Right','يمين'],['Straight','مستقيم'],['Turn','انعطف']],
        'الاتجاهات.')
    ], {
      cat: 'directions',
      can: ['يطلب ويتبع الاتجاهات'],
      min: 10
    }),

    L(53, 'في الفندق', [
      ['Hotel', 'فندق', '/həʊˈtel/'], ['Room', 'غرفة', '/ruːm/'],
      ['Key', 'مفتاح', '/kiː/'], ['Check in', 'تسجيل الوصول', '/tʃek ɪn/'],
      ['Check out', 'تسجيل المغادرة', '/tʃek aʊt/'],
      ['Reception', 'استقبال', '/rɪˈsepʃn/'],
      ['Single room', 'غرفة مفردة', '/ˈsɪŋɡl ruːm/'],
      ['Double room', 'غرفة مزدوجة', '/ˈdʌbl ruːm/'],
      ['Reservation', 'حجز', '/ˌrezəˈveɪʃn/'],
      ['Breakfast', 'إفطار', '/ˈbrekfəst/']
    ], [
      ['أريد غرفة مفردة.', 'I would like a single room.'],
      ['لدي حجز.', 'I have a reservation.'],
      ['المفتاح في الاستقبال.', 'The key is at reception.'],
      ['متى الإفطار؟', 'When is breakfast?'],
      ['أريد تسجيل المغادرة.', 'I want to check out.']
    ], [
      ['"check in" means:', ['تسجيل الوصول', 'تسجيل المغادرة', 'الحجز'],
        'تسجيل الوصول', 'Check in = تسجيل الوصول.'],
      ['"reception" means:', ['استقبال', 'غرفة', 'مفتاح'], 'استقبال',
        'Reception = استقبال.'],
      ['A room for one person:', ['single room', 'double room', 'big room'],
        'single room', 'Single room = غرفة مفردة.'],
      ['"reservation" means:', ['حجز', 'فاتورة', 'مفتاح'], 'حجز',
        'Reservation = حجز.'],
      MATCH([['Check in','تسجيل الوصول'],['Check out','تسجيل المغادرة'],['Key','مفتاح'],['Breakfast','إفطار']],
        'مفردات الفندق.')
    ], {
      cat: 'travel',
      can: ['يحجز غرفة في فندق'],
      min: 10
    }),

    L(54, 'عند الطبيب', [
      ['Doctor', 'طبيب', '/ˈdɒktər/'], ['Patient', 'مريض', '/ˈpeɪʃnt/'],
      ['Headache', 'صداع', '/ˈhedeɪk/'], ['Fever', 'حمى', '/ˈfiːvər/'],
      ['Cough', 'سعال', '/kɒf/'], ['Medicine', 'دواء', '/ˈmedsn/'],
      ['Prescription', 'وصفة طبية', '/prɪˈskrɪpʃn/'],
      ['Pain', 'ألم', '/peɪn/'], ['Sick', 'مريض', '/sɪk/'],
      ['Healthy', 'صحي', '/ˈhelθi/']
    ], [
      ['أشعر بالصداع.', 'I have a headache.'],
      ['لدي حمى.', 'I have a fever.'],
      ['أحتاج دواء.', 'I need medicine.'],
      ['اشرب الماء وارتاح.', 'Drink water and rest.'],
      ['أين يؤلمك؟', 'Where does it hurt?']
    ], [
      FILL('I have a ___.', 'headache', 'صداع',
        'Headache = صداع.'),
      ['"prescription" means:', ['وصفة طبية', 'دواء', 'طبيب'], 'وصفة طبية',
        'Prescription = وصفة طبية.'],
      ['A ___ examines patients.', ['doctor', 'driver', 'teacher'], 'doctor',
        'الطبيب يفحص المرضى.'],
      ['"healthy" means:', ['صحي', 'مريض', 'متعب'], 'صحي',
        'Healthy = صحي.'],
      MATCH([['Headache','صداع'],['Fever','حمى'],['Cough','سعال'],['Medicine','دواء']],
        'مفردات الصحة.')
    ], {
      cat: 'health',
      can: ['يصف مرضاً بسيطاً'],
      min: 10
    }),

    L(55, 'في المطار', [
      ['Airport', 'مطار', '/ˈeəpɔːt/'], ['Passport', 'جواز سفر', '/ˈpɑːspɔːt/'],
      ['Luggage', 'أمتعة', '/ˈlʌɡɪdʒ/'], ['Boarding pass', 'بطاقة صعود', '/ˈbɔːdɪŋ pɑːs/'],
      ['Gate', 'بوابة', '/ɡeɪt/'], ['Flight', 'رحلة جوية', '/flaɪt/'],
      ['Departure', 'مغادرة', '/dɪˈpɑːtʃər/'], ['Arrival', 'وصول', '/əˈraɪvl/'],
      ['Delay', 'تأخير', '/dɪˈleɪ/'], ['Seat', 'مقعد', '/siːt/']
    ], [
      ['أين بوابة الطيران؟', 'Where is the gate?'],
      ['هذه تذكرتي وجواز سفري.', 'This is my ticket and passport.'],
      ['الرحلة متأخرة.', 'The flight is delayed.'],
      ['أين حقيبتي؟', 'Where is my luggage?'],
      ['أحتاج بطاقة الصعود.', 'I need a boarding pass.']
    ], [
      ['You need a ___ to travel abroad.', ['passport', 'menu', 'bill'], 'passport',
        'جواز السفر للسفر.'],
      ['"luggage" means:', ['أمتعة', 'طعام', 'تذكرة'], 'أمتعة',
        'Luggage = أمتعة.'],
      ['"delay" means:', ['تأخير', 'وصول', 'مغادرة'], 'تأخير',
        'Delay = تأخير.'],
      ['You board a plane at the ___.', ['gate', 'kitchen', 'garden'], 'gate',
        'البوابة = gate.'],
      MATCH([['Passport','جواز سفر'],['Gate','بوابة'],['Flight','رحلة'],['Luggage','أمتعة']],
        'مفردات المطار.')
    ], {
      cat: 'travel',
      can: ['يتصرف في المطار'],
      min: 10
    }),

    L(56, 'الإعجاب والتفضيل', [
      ['Love', 'يحب بشدة', '/lʌv/'], ['Like', 'يحب', '/laɪk/'],
      ['Enjoy', 'يستمتع', '/ɪnˈdʒɔɪ/'], ['Hate', 'يكره', '/heɪt/'],
      ['Dislike', 'لا يحب', '/dɪsˈlaɪk/'], ['Prefer', 'يفضل', '/prɪˈfɜːr/'],
      ['Interested in', 'مهتم بـ', '/ˈɪntrəstɪd ɪn/'],
      ['Favourite', 'المفضل', '/ˈfeɪvərɪt/'],
      ['Reading', 'القراءة', '/ˈriːdɪŋ/'], ['Swimming', 'السباحة', '/ˈswɪmɪŋ/']
    ], [
      ['أحب القراءة.', 'I love reading.'],
      ['أكره الرياضيات.', 'I hate math.'],
      ['أفضل الشاي.', 'I prefer tea.'],
      ['أنا مهتم بالموسيقى.', 'I am interested in music.'],
      ['ما هو طعامك المفضل؟', 'What is your favourite food?']
    ], [
      ['After "love/like/hate" we use:', ['V-ing', 'to + V', 'V + ed'], 'V-ing',
        'نستخدم الفعل + ing.'],
      FILL('I enjoy ___.', 'reading', 'enjoy + V-ing',
        'Enjoy + V-ing.'),
      ['"prefer" means:', ['يفضل', 'يكره', 'يحب'], 'يفضل',
        'Prefer = يفضل.'],
      ['"favourite" means:', ['المفضل', 'المكروه', 'الممل'], 'المفضل',
        'Favourite = المفضل.'],
      MATCH([['Love','يحب بشدة'],['Hate','يكره'],['Prefer','يفضل'],['Enjoy','يستمتع']],
        'أفعال التفضيل.')
    ], {
      cat: 'preferences',
      g: 'gerund',
      can: ['يعبّر عن تفضيلاته'],
      min: 12,
      note: 'After like/love/hate/enjoy نستخدم V-ing.'
    }),

    L(57, 'الهوايات ووقت الفراغ', [
      ['Hobby', 'هواية', '/ˈhɒbi/'], ['Reading', 'القراءة', '/ˈriːdɪŋ/'],
      ['Writing', 'الكتابة', '/ˈraɪtɪŋ/'], ['Drawing', 'الرسم', '/ˈdrɔːɪŋ/'],
      ['Painting', 'التلوين', '/ˈpeɪntɪŋ/'], ['Singing', 'الغناء', '/ˈsɪŋɪŋ/'],
      ['Dancing', 'الرقص', '/ˈdɑːnsɪŋ/'], ['Cooking', 'الطبخ', '/ˈkʊkɪŋ/'],
      ['Swimming', 'السباحة', '/ˈswɪmɪŋ/'], ['Hiking', 'المشي الطويل', '/ˈhaɪkɪŋ/']
    ], [
      ['هوايتي القراءة.', 'My hobby is reading.'],
      ['أحب الرسم.', 'I like drawing.'],
      ['أطبخ في وقتي الحر.', 'I cook in my free time.'],
      ['ألعب كرة القدم.', 'I play football.'],
      ['ما هوايتك؟', 'What is your hobby?']
    ], [
      ['"hobby" means:', ['هواية', 'عمل', 'طعام'], 'هواية',
        'Hobby = هواية.'],
      ['A person who paints is interested in:', ['painting', 'cooking', 'singing'],
        'painting', 'Painting = التلوين/الرسم.'],
      ['"dancing" means:', ['الرقص', 'الغناء', 'السباحة'], 'الرقص',
        'Dancing = الرقص.'],
      ['Free time activity:', ['hobby', 'work', 'school'], 'hobby',
        'الهواية نشاط وقت الفراغ.'],
      MATCH([['Reading','القراءة'],['Drawing','الرسم'],['Singing','الغناء'],['Cooking','الطبخ']],
        'هوايات.')
    ], {
      cat: 'hobbies',
      can: ['يتحدث عن هواياته'],
      min: 10,
      dlg: [
        { speaker: 'A', en: 'What do you do in your free time?', ar: 'ماذا تفعل في وقت فراغك؟' },
        { speaker: 'B', en: 'I love reading and drawing.', ar: 'أحب القراءة والرسم.' }
      ]
    }),

    L(58, 'الرياضة', [
      ['Football', 'كرة القدم', '/ˈfʊtbɔːl/'], ['Basketball', 'كرة السلة', '/ˈbɑːskɪtbɔːl/'],
      ['Tennis', 'التنس', '/ˈtenɪs/'], ['Swimming', 'السباحة', '/ˈswɪmɪŋ/'],
      ['Running', 'الجري', '/ˈrʌnɪŋ/'], ['Cycling', 'ركوب الدراجة', '/ˈsaɪklɪŋ/'],
      ['Team', 'فريق', '/tiːm/'], ['Player', 'لاعب', '/ˈpleɪər/'],
      ['Match', 'مباراة', '/mætʃ/'], ['Coach', 'مدرب', '/kəʊtʃ/']
    ], [
      ['أحب كرة القدم.', 'I love football.'],
      ['هو لاعب ممتاز.', 'He is an excellent player.'],
      ['نلعب التنس.', 'We play tennis.'],
      ['المباراة اليوم.', 'The match is today.'],
      ['المدرب في الملعب.', 'The coach is at the field.']
    ], [
      ['A person who plays sport:', ['player', 'coach', 'referee'], 'player',
        'Player = لاعب.'],
      ['A group of players:', ['team', 'match', 'ball'], 'team',
        'Team = فريق.'],
      ['"match" means:', ['مباراة', 'مدرب', 'لاعب'], 'مباراة',
        'Match = مباراة.'],
      ['A person who trains players:', ['coach', 'player', 'fan'], 'coach',
        'Coach = مدرب.'],
      MATCH([['Football','كرة القدم'],['Tennis','تنس'],['Team','فريق'],['Coach','مدرب']],
        'مفردات الرياضة.')
    ], {
      cat: 'sports',
      can: ['يتحدث عن الرياضة'],
      min: 10
    }),

    L(59, 'التكنولوجيا والهواتف', [
      ['Phone', 'هاتف', '/fəʊn/'], ['Computer', 'حاسوب', '/kəmˈpjuːtər/'],
      ['Internet', 'إنترنت', '/ˈɪntənet/'], ['Email', 'بريد إلكتروني', '/ˈiːmeɪl/'],
      ['Message', 'رسالة', '/ˈmesɪdʒ/'], ['Call', 'مكالمة', '/kɔːl/'],
      ['Camera', 'كاميرا', '/ˈkæmərə/'], ['Screen', 'شاشة', '/skriːn/'],
      ['Battery', 'بطارية', '/ˈbætəri/'], ['Charge', 'يشحن', '/tʃɑːdʒ/']
    ], [
      ['نفدت بطارية هاتفي.', 'My phone battery is dead.'],
      ['أحتاج للاتصال.', 'I need to call.'],
      ['الإنترنت بطيء.', 'The internet is slow.'],
      ['أنا أرسل رسالة.', 'I am sending a message.'],
      ['أحتاج لشحن هاتفي.', 'I need to charge my phone.']
    ], [
      ['"battery" means:', ['بطارية', 'شاشة', 'كاميرا'], 'بطارية',
        'Battery = بطارية.'],
      ['To give power to a phone:', ['charge', 'call', 'send'], 'charge',
        'Charge = يشحن.'],
      ['"screen" means:', ['شاشة', 'بطارية', 'رسالة'], 'شاشة',
        'Screen = شاشة.'],
      ['A written message sent online:', ['email', 'battery', 'screen'], 'email',
        'Email = بريد إلكتروني.'],
      MATCH([['Phone','هاتف'],['Internet','إنترنت'],['Email','بريد'],['Battery','بطارية']],
        'مفردات التكنولوجيا.')
    ], {
      cat: 'technology',
      can: ['يتحدث عن استخدام التقنية'],
      min: 10
    }),

    L(60, 'الأفلام والترفيه', [
      ['Movie', 'فيلم', '/ˈmuːvi/'], ['Cinema', 'سينما', '/ˈsɪnəmə/'],
      ['Theatre', 'مسرح', '/ˈθɪətər/'], ['Actor', 'ممثل', '/ˈæktər/'],
      ['Actress', 'ممثلة', '/ˈæktrəs/'], ['Film', 'فيلم', '/fɪlm/'],
      ['Watch', 'يشاهد', '/wɒtʃ/'], ['Funny', 'مضحك', '/ˈfʌni/'],
      ['Boring', 'ممل', '/ˈbɔːrɪŋ/'], ['Interesting', 'مثير للاهتمام', '/ˈɪntrəstɪŋ/']
    ], [
      ['أحب الأفلام.', 'I love movies.'],
      ['الفيلم ممتع.', 'The movie is interesting.'],
      ['دعنا نذهب إلى السينما.', 'Let’s go to the cinema.'],
      ['هذا المسلسل ممل.', 'This series is boring.'],
      ['من هو ممثلك المفضل؟', 'Who is your favourite actor?']
    ], [
      ['We watch a movie at the ___.', ['cinema', 'kitchen', 'market'], 'cinema',
        'السينما = cinema.'],
      ['"boring" means:', ['ممل', 'ممتع', 'مضحك'], 'ممل',
        'Boring = ممل.'],
      ['A female actor:', ['actress', 'actor', 'player'], 'actress',
        'Actress = ممثلة.'],
      ['"interesting" means:', ['مثير للاهتمام', 'ممل', 'غريب'],
        'مثير للاهتمام', 'Interesting = مثير للاهتمام.'],
      MATCH([['Cinema','سينما'],['Actor','ممثل'],['Boring','ممل'],['Funny','مضحك']],
        'مفردات الترفيه.')
    ], {
      cat: 'entertainment',
      can: ['يتحدث عن الأفلام'],
      min: 10
    })
  );

  /* ===== الدروس 61 – 70 ===== */
  lessons.push(

    L(61, 'المشاعر والأحاسيس', [
      ['Happy', 'سعيد', '/ˈhæpi/'], ['Sad', 'حزين', '/sæd/'],
      ['Angry', 'غاضب', '/ˈæŋɡri/'], ['Tired', 'متعب', '/ˈtaɪəd/'],
      ['Hungry', 'جائع', '/ˈhʌŋɡri/'], ['Thirsty', 'عطشان', '/ˈθɜːsti/'],
      ['Bored', 'مملول', '/bɔːd/'], ['Excited', 'متحمس', '/ɪkˈsaɪtɪd/'],
      ['Afraid', 'خائف', '/əˈfreɪd/'], ['Surprised', 'متفاجئ', '/səˈpraɪzd/']
    ], [
      ['أنا سعيد.', 'I am happy.'],
      ['هي حزينة.', 'She is sad.'],
      ['هم متعبون.', 'They are tired.'],
      ['أنا خائف.', 'I am afraid.'],
      ['لماذا أنت غاضب؟', 'Why are you angry?']
    ], [
      FILL('I feel ___.', 'sad', 'صفة مشاعر',
        'نستخدم الصفة بعد feel.'),
      ['"afraid" means:', ['خائف', 'سعيد', 'غاضب'], 'خائف',
        'Afraid = خائف.'],
      ['"excited" means:', ['متحمس', 'متعب', 'حزين'], 'متحمس',
        'Excited = متحمس.'],
      ['Opposite of happy:', ['sad', 'glad', 'angry'], 'sad',
        'Sad عكس happy.'],
      MATCH([['Happy','سعيد'],['Sad','حزين'],['Angry','غاضب'],['Tired','متعب']],
        'المشاعر.')
    ], {
      cat: 'feelings',
      can: ['يعبّر عن مشاعره'],
      min: 10
    }),

    L(62, 'صفات الشخصية', [
      ['Friendly', 'ودود', '/ˈfrendli/'], ['Kind', 'لطيف', '/kaɪnd/'],
      ['Funny', 'مضحك', '/ˈfʌni/'], ['Smart', 'ذكي', '/smɑːt/'],
      ['Shy', 'خجول', '/ʃaɪ/'], ['Confident', 'واثق', '/ˈkɒnfɪdənt/'],
      ['Patient', 'صبور', '/ˈpeɪʃnt/'], ['Generous', 'كريم', '/ˈdʒenərəs/'],
      ['Honest', 'صادق', '/ˈɒnɪst/'], ['Lazy', 'كسول', '/ˈleɪzi/']
    ], [
      ['صديقي ودود.', 'My friend is friendly.'],
      ['هي ذكية.', 'She is smart.'],
      ['هو خجول.', 'He is shy.'],
      ['معلمتي صبورة.', 'My teacher is patient.'],
      ['أخي كسول.', 'My brother is lazy.']
    ], [
      ['A person who tells the truth is ___.', ['honest', 'lazy', 'shy'], 'honest',
        'Honest = صادق.'],
      ['A person who shares with others is ___.', ['generous', 'lazy', 'shy'],
        'generous', 'Generous = كريم.'],
      ['"patient" means:', ['صبور', 'غاضب', 'ممل'], 'صبور',
        'Patient = صبور.'],
      ['Opposite of hardworking:', ['lazy', 'smart', 'kind'], 'lazy',
        'Lazy = كسول.'],
      MATCH([['Honest','صادق'],['Generous','كريم'],['Patient','صبور'],['Shy','خجول']],
        'صفات الشخصية.')
    ], {
      cat: 'personality',
      can: ['يصف شخصية الآخرين'],
      min: 10
    }),

    L(63, 'وصف المظهر', [
      ['Tall', 'طويل', '/tɔːl/'], ['Short', 'قصير', '/ʃɔːt/'],
      ['Thin', 'نحيف', '/θɪn/'], ['Fat', 'سمين', '/fæt/'],
      ['Young', 'شاب', '/jʌŋ/'], ['Old', 'كبير', '/əʊld/'],
      ['Beautiful', 'جميل', '/ˈbjuːtɪfl/'], ['Handsome', 'وسيم', '/ˈhænsəm/'],
      ['Curly hair', 'شعر مجعد', '/ˈkɜːli heər/'],
      ['Straight hair', 'شعر مستقيم', '/streɪt heər/']
    ], [
      ['أخي طويل.', 'My brother is tall.'],
      ['صديقتي جميلة.', 'My friend is beautiful.'],
      ['جدي كبير السن.', 'My grandfather is old.'],
      ['شعري مجعد.', 'My hair is curly.'],
      ['هو وسيم.', 'He is handsome.']
    ], [
      FILL('My hair is ___.', 'curly', 'شعر مجعد',
        'Curly = مجعد.'),
      ['A man who looks good is ___.', ['handsome', 'beautiful', 'ugly'], 'handsome',
        'Handsome = وسيم.'],
      ['Opposite of thin:', ['fat', 'tall', 'short'], 'fat',
        'Fat = سمين.'],
      ['"short" means:', ['قصير', 'طويل', 'نحيف'], 'قصير',
        'Short = قصير.'],
      MATCH([['Tall','طويل'],['Short','قصير'],['Thin','نحيف'],['Handsome','وسيم']],
        'وصف المظهر.')
    ], {
      cat: 'description',
      can: ['يصف مظهر الأشخاص'],
      min: 10
    }),

    L(64, 'وصف الأشياء', [
      ['Big', 'كبير', '/bɪɡ/'], ['Small', 'صغير', '/smɔːl/'],
      ['New', 'جديد', '/njuː/'], ['Old', 'قديم', '/əʊld/'],
      ['Heavy', 'ثقيل', '/ˈhevi/'], ['Light', 'خفيف', '/laɪt/'],
      ['Expensive', 'غالي', '/ɪkˈspensɪv/'], ['Cheap', 'رخيص', '/tʃiːp/'],
      ['Beautiful', 'جميل', '/ˈbjuːtɪfl/'], ['Ugly', 'قبيح', '/ˈʌɡli/']
    ], [
      ['هذا كتاب جديد.', 'This is a new book.'],
      ['الحقيبة ثقيلة.', 'The bag is heavy.'],
      ['السيارة غالية.', 'The car is expensive.'],
      ['البيت جميل.', 'The house is beautiful.'],
      ['الهاتف خفيف.', 'The phone is light.']
    ], [
      FILL('The bag is very ___. I can’t carry it.', 'heavy', 'ثقيل',
        'Heavy = ثقيل.'),
      ['Opposite of new:', ['old', 'big', 'small'], 'old',
        'Old = قديم.'],
      ['"cheap" means:', ['رخيص', 'غالي', 'ثقيل'], 'رخيص',
        'Cheap = رخيص.'],
      ['Opposite of beautiful:', ['ugly', 'nice', 'good'], 'ugly',
        'Ugly = قبيح.'],
      MATCH([['Big','كبير'],['Small','صغير'],['Heavy','ثقيل'],['Light','خفيف']],
        'صفات الأشياء.')
    ], {
      cat: 'description',
      can: ['يصف الأشياء بصفات'],
      min: 10
    }),

    L(65, 'وصف الأماكن', [
      ['Busy', 'مزدحم', '/ˈbɪzi/'], ['Quiet', 'هادئ', '/ˈkwaɪət/'],
      ['Noisy', 'صاخب', '/ˈnɔɪzi/'], ['Clean', 'نظيف', '/kliːn/'],
      ['Dirty', 'متسخ', '/ˈdɜːti/'], ['Crowded', 'مزدحم', '/ˈkraʊdɪd/'],
      ['Peaceful', 'مسالم', '/ˈpiːsfl/'], ['Modern', 'حديث', '/ˈmɒdn/'],
      ['Beautiful', 'جميل', '/ˈbjuːtɪfl/'], ['Old', 'قديم', '/əʊld/']
    ], [
      ['المدينة مزدحمة.', 'The city is busy.'],
      ['الحديقة هادئة.', 'The park is quiet.'],
      ['الشارع نظيف.', 'The street is clean.'],
      ['السوق صاخب.', 'The market is noisy.'],
      ['المنزل حديث.', 'The house is modern.']
    ], [
      ['A place with many people:', ['crowded', 'quiet', 'clean'], 'crowded',
        'Crowded = مزدحم.'],
      ['Opposite of noisy:', ['quiet', 'busy', 'clean'], 'quiet',
        'Quiet = هادئ.'],
      ['"dirty" means:', ['متسخ', 'نظيف', 'حديث'], 'متسخ',
        'Dirty = متسخ.'],
      ['Opposite of modern:', ['old', 'new', 'clean'], 'old',
        'Old = قديم.'],
      MATCH([['Busy','مزدحم'],['Quiet','هادئ'],['Clean','نظيف'],['Modern','حديث']],
        'صفات الأماكن.')
    ], {
      cat: 'description',
      can: ['يصف الأماكن'],
      min: 10
    }),

    L(66, 'أدوات الربط', [
      ['And', 'و', '/ænd/'], ['But', 'لكن', '/bʌt/'],
      ['Or', 'أو', '/ɔːr/'], ['Because', 'لأن', '/bɪˈkɒz/'],
      ['So', 'لذلك', '/səʊ/'], ['Also', 'أيضاً', '/ˈɔːlsəʊ/'],
      ['Too', 'أيضاً', '/tuː/'], ['However', 'لكن', '/haʊˈevər/'],
      ['Although', 'رغم أن', '/ɔːlˈðəʊ/'], ['If', 'إذا', '/ɪf/']
    ], [
      ['أحب الشاي والقهوة.', 'I like tea and coffee.'],
      ['هو ذكي لكنه خجول.', 'He is smart but shy.'],
      ['أنا متعب لأنني عملت.', 'I am tired because I worked.'],
      ['أذهب أو أبقى.', 'I go or stay.'],
      ['إذا أمطرت، سنبقى.', 'If it rains, we will stay.']
    ], [
      FILL('I am tired ___ I worked.', 'because', 'سبب',
        'Because = لأن.'),
      FILL('He is smart ___ shy.', 'but', 'تناقض',
        'But = لكن.'),
      ['"so" means:', ['لذلك', 'لأن', 'لكن'], 'لذلك',
        'So = لذلك.'],
      ['"although" means:', ['رغم أن', 'بسبب', 'أيضاً'], 'رغم أن',
        'Although = رغم أن.'],
      MATCH([['And','و'],['But','لكن'],['Because','لأن'],['So','لذلك']],
        'أدوات الربط.')
    ], {
      cat: 'grammar',
      g: 'conjunctions',
      can: ['يربط الجمل بأدوات مناسبة'],
      min: 12
    }),

    L(67, 'الطلبات المهذبة', [
      ['Could you', 'هل يمكنك', '/kʊd juː/'], ['Would you', 'هل تود', '/wʊd juː/'],
      ['Can you', 'هل تستطيع', '/kæn juː/'], ['Please', 'من فضلك', '/pliːz/'],
      ['May I', 'هل يمكنني', '/meɪ aɪ/'], ['Excuse me', 'عذراً', '/ɪkˈskjuːz miː/'],
      ['Sorry', 'آسف', '/ˈsɒri/'], ['Pardon', 'عذراً', '/ˈpɑːdn/'],
      ['Kindly', 'بلطف', '/ˈkaɪndli/'], ['Thank you', 'شكراً', '/ˈθæŋk juː/']
    ], [
      ['هل يمكنك مساعدتي؟', 'Could you help me?'],
      ['هل تود فتح النافذة؟', 'Would you open the window?'],
      ['هل يمكنني الدخول؟', 'May I come in?'],
      ['من فضلك، أعطني الماء.', 'Please, give me water.'],
      ['عذراً، أين الحمام؟', 'Excuse me, where is the bathroom?']
    ], [
      FILL('___ I come in?', 'May', 'طلب إذن',
        'May I = هل يمكنني.'),
      FILL('___ you help me, please?', 'Could', 'طلب مهذب',
        'Could you = طلب مهذب.'),
      ['A polite way to get attention:', ['Excuse me', 'Hey', 'No'], 'Excuse me',
        'Excuse me أسلوب مهذب.'],
      ['"Please" means:', ['من فضلك', 'شكراً', 'عذراً'], 'من فضلك',
        'Please = من فضلك.'],
      MATCH([['Could you','هل يمكنك'],['May I','هل يمكنني'],['Please','من فضلك'],['Excuse me','عذراً']],
        'عبارات الطلب المهذب.')
    ], {
      cat: 'communication',
      can: ['يقدم طلبات مهذبة'],
      min: 10
    }),

    L(68, 'الدعوات والعروض', [
      ['Would you like', 'هل تود', '/wʊd juː laɪk/'],
      ['Let’s', 'دعنا', '/lets/'], ['How about', 'ما رأيك في', '/haʊ əˈbaʊt/'],
      ['Invite', 'يدعو', '/ɪnˈvaɪt/'], ['Party', 'حفلة', '/ˈpɑːti/'],
      ['Free', 'متفرغ', '/friː/'], ['Join', 'ينضم', '/dʒɔɪn/'],
      ['Together', 'معاً', '/təˈɡeðər/'], ['Offer', 'عرض', '/ˈɒfər/'],
      ['Accept', 'يقبل', '/əkˈsept/']
    ], [
      ['هل تود الحضور؟', 'Would you like to come?'],
      ['دعنا نذهب.', 'Let’s go.'],
      ['ما رأيك في فيلم؟', 'How about a movie?'],
      ['انضم إلينا.', 'Join us.'],
      ['أنا متفرغ غداً.', 'I am free tomorrow.']
    ], [
      FILL('___ go to the park.', 'Let’s', 'اقتراح',
        'Let’s = دعنا.'),
      FILL('Would you like ___ come?', 'to', 'would like to',
        'Would you like to + فعل.'),
      ['"join" means:', ['ينضم', 'يدعو', 'يقبل'], 'ينضم',
        'Join = ينضم.'],
      ['"free" means:', ['متفرغ', 'مشغول', 'سعيد'], 'متفرغ',
        'Free = متفرغ.'],
      MATCH([['Let’s','دعنا'],['Would you like','هل تود'],['Join','ينضم'],['Invite','يدعو']],
        'عبارات الدعوة.')
    ], {
      cat: 'communication',
      can: ['يدعو ويقبل الدعوات'],
      min: 10,
      dlg: [
        { speaker: 'A', en: 'Would you like to come to my party?', ar: 'هل تود الحضور إلى حفلتي؟' },
        { speaker: 'B', en: 'Sure! When is it?', ar: 'بالتأكيد! متى؟' }
      ]
    }),

    L(69, 'الاعتذار', [
      ['Sorry', 'آسف', '/ˈsɒri/'], ['Apologize', 'يعتذر', '/əˈpɒlədʒaɪz/'],
      ['Forgive me', 'سامحني', '/fəˈɡɪv miː/'],
      ['My mistake', 'خطئي', '/maɪ mɪˈsteɪk/'],
      ['No problem', 'لا مشكلة', '/nəʊ ˈprɒbləm/'],
      ['It’s okay', 'لا بأس', '/ɪts əʊˈkeɪ/'],
      ['Don’t worry', 'لا تقلق', '/dəʊnt ˈwʌri/'],
      ['Excuse me', 'عذراً', '/ɪkˈskjuːz miː/'],
      ['Late', 'متأخر', '/leɪt/'], ['Fault', 'خطأ', '/fɔːlt/']
    ], [
      ['أنا آسف.', 'I am sorry.'],
      ['أعتذر عن التأخير.', 'I apologize for being late.'],
      ['لا مشكلة.', 'No problem.'],
      ['لا تقلق.', 'Don’t worry.'],
      ['هذا خطئي.', 'It’s my mistake.']
    ], [
      FILL('I ___ for being late.', 'apologize', 'فعل اعتذار',
        'Apologize = يعتذر.'),
      ['"No problem" means:', ['لا مشكلة', 'شكراً', 'آسف'], 'لا مشكلة',
        'No problem = لا مشكلة.'],
      ['A response to an apology:', ['It’s okay', 'Thank you', 'Hello'], 'It’s okay',
        'It’s okay = لا بأس.'],
      ['"forgive me" means:', ['سامحني', 'شكراً', 'من فضلك'], 'سامحني',
        'Forgive me = سامحني.'],
      MATCH([['Sorry','آسف'],['Apologize','يعتذر'],['Don’t worry','لا تقلق'],['My mistake','خطئي']],
        'عبارات الاعتذار.')
    ], {
      cat: 'communication',
      can: ['يعتذر ويرد على الاعتذار'],
      min: 10
    }),

    L(70, 'شراء الملابس', [
      ['Size', 'مقاس', '/saɪz/'], ['Small', 'صغير', '/smɔːl/'],
      ['Medium', 'متوسط', '/ˈmiːdiəm/'], ['Large', 'كبير', '/lɑːdʒ/'],
      ['Try on', 'يقيس', '/traɪ ɒn/'],
      ['Fitting room', 'غرفة القياس', '/ˈfɪtɪŋ ruːm/'],
      ['Fit', 'يناسب', '/fɪt/'], ['Suit', 'يلائم', '/suːt/'],
      ['Style', 'نمط', '/staɪl/'], ['Fashion', 'موضة', '/ˈfæʃn/']
    ], [
      ['ما مقاسك؟', 'What is your size?'],
      ['هل يمكنني تجربته؟', 'Can I try it on?'],
      ['هذا كبير جداً.', 'This is too big.'],
      ['إنه يناسبني.', 'It fits me.'],
      ['أين غرفة القياس؟', 'Where is the fitting room?']
    ], [
      FILL('Can I ___ it on?', 'try', 'try on = يقيس',
        'Try on = يقيس.'),
      FILL('What is your ___?', 'size', 'مقاس',
        'Size = مقاس.'),
      ['"It fits me" means:', ['يناسبني', 'كبير', 'صغير'], 'يناسبني',
        'Fits = يناسب.'],
      ['A room to try clothes:', ['fitting room', 'bedroom', 'kitchen'],
        'fitting room', 'Fitting room = غرفة القياس.'],
      MATCH([['Small','صغير'],['Medium','متوسط'],['Large','كبير'],['Size','مقاس']],
        'مقاسات الملابس.')
    ], {
      cat: 'shopping',
      can: ['يشتري ملابس ويقيسها'],
      min: 10
    })
  );

  /* ===== الدروس 71 – 80 ===== */
  lessons.push(

    L(71, 'المال والدفع', [
      ['Pay', 'يدفع', '/peɪ/'], ['Cash', 'نقد', '/kæʃ/'],
      ['Credit card', 'بطاقة ائتمان', '/ˈkredɪt kɑːd/'],
      ['Change', 'الباقي', '/tʃeɪndʒ/'], ['Receipt', 'إيصال', '/rɪˈsiːt/'],
      ['Cost', 'تكلفة', '/kɒst/'], ['Price', 'سعر', '/praɪs/'],
      ['Discount', 'خصم', '/ˈdɪskaʊnt/'], ['Free', 'مجاني', '/friː/'],
      ['Total', 'الإجمالي', '/ˈtəʊtl/']
    ], [
      ['كم السعر؟', 'How much is the price?'],
      ['هل يمكنني الدفع بالبطاقة؟', 'Can I pay by card?'],
      ['أعطني الإيصال.', 'Give me the receipt.'],
      ['هل هناك خصم؟', 'Is there a discount?'],
      ['الإجمالي عشرة دولارات.', 'The total is ten dollars.']
    ], [
      FILL('Can I ___ by card?', 'pay', 'بعد can',
        'بعد can نستخدم الفعل الأساسي.'),
      ['"receipt" means:', ['إيصال', 'سعر', 'خصم'], 'إيصال',
        'Receipt = إيصال.'],
      ['"discount" means:', ['خصم', 'دفع', 'سعر'], 'خصم',
        'Discount = خصم.'],
      ['"change" here means:', ['الباقي', 'تغيير', 'تبديل'], 'الباقي',
        'Change = الباقي من النقود.'],
      MATCH([['Pay','يدفع'],['Cash','نقد'],['Price','سعر'],['Discount','خصم']],
        'مفردات الدفع.')
    ], {
      cat: 'shopping',
      can: ['يتعامل مع الدفع'],
      min: 10
    }),

    L(72, 'الطبخ والطعام', [
      ['Cook', 'يطبخ', '/kʊk/'], ['Boil', 'يغلي', '/bɔɪl/'],
      ['Fry', 'يقلي', '/fraɪ/'], ['Bake', 'يخبز', '/beɪk/'],
      ['Cut', 'يقطع', '/kʌt/'], ['Mix', 'يخلط', '/mɪks/'],
      ['Add', 'يضيف', '/æd/'], ['Recipe', 'وصفة', '/ˈresəpi/'],
      ['Ingredient', 'مكون', '/ɪnˈɡriːdiənt/'], ['Taste', 'يتذوق', '/teɪst/']
    ], [
      ['أطبخ العشاء.', 'I cook dinner.'],
      ['أضف الملح.', 'Add salt.'],
      ['اخلط المكونات.', 'Mix the ingredients.'],
      ['هذا لذيذ.', 'This tastes delicious.'],
      ['ما هي وصفة الكعكة؟', 'What is the cake recipe?']
    ], [
      FILL('___ salt to the soup.', 'Add', 'أضف',
        'Add = يضيف.'),
      ['"boil" means:', ['يغلي', 'يقلي', 'يخبز'], 'يغلي',
        'Boil = يغلي.'],
      ['"ingredient" means:', ['مكون', 'وصفة', 'طبق'], 'مكون',
        'Ingredient = مكون.'],
      ['To cook in an oven:', ['bake', 'boil', 'fry'], 'bake',
        'Bake = يخبز.'],
      MATCH([['Boil','يغلي'],['Fry','يقلي'],['Bake','يخبز'],['Mix','يخلط']],
        'طرق الطبخ.')
    ], {
      cat: 'food',
      can: ['يتبع وصفة بسيطة'],
      min: 10
    }),

    L(73, 'العادات الصحية', [
      ['Exercise', 'يمارس الرياضة', '/ˈeksəsaɪz/'], ['Sleep', 'ينام', '/sliːp/'],
      ['Eat healthy', 'يأكل صحياً', '/iːt ˈhelθi/'],
      ['Drink water', 'يشرب الماء', '/drɪŋk ˈwɔːtər/'],
      ['Walk', 'يمشي', '/wɔːk/'], ['Rest', 'يرتاح', '/rest/'],
      ['Smoke', 'يدخن', '/sməʊk/'], ['Vegetables', 'خضروات', '/ˈvedʒtəblz/'],
      ['Fruits', 'فواكه', '/fruːts/'], ['Sugar', 'سكر', '/ˈʃʊɡər/']
    ], [
      ['أنام ثماني ساعات.', 'I sleep eight hours.'],
      ['آكل الفواكه.', 'I eat fruits.'],
      ['أتمشى يومياً.', 'I walk every day.'],
      ['لا أدخن.', 'I don’t smoke.'],
      ['أشرب الماء كثيراً.', 'I drink a lot of water.']
    ], [
      FILL('I ___ every day to stay fit.', 'exercise', 'فعل رياضي',
        'Exercise = يمارس الرياضة.'),
      ['Smoking is bad. So, don’t ___.', ['smoke', 'walk', 'rest'], 'smoke',
        'لا تدخن = don’t smoke.'],
      ['"vegetables" means:', ['خضروات', 'فواكه', 'لحوم'], 'خضروات',
        'Vegetables = خضروات.'],
      ['To stay healthy you should:', ['sleep well', 'smoke', 'eat sugar'],
        'sleep well', 'النوم الجيد صحي.'],
      MATCH([['Exercise','يمارس الرياضة'],['Sleep','ينام'],['Walk','يمشي'],['Smoke','يدخن']],
        'عادات صحية وغير صحية.')
    ], {
      cat: 'health',
      can: ['يتحدث عن عادات صحية'],
      min: 10
    }),

    L(74, 'المواد الدراسية', [
      ['Math', 'الرياضيات', '/mæθ/'], ['Science', 'العلوم', '/ˈsaɪəns/'],
      ['English', 'الإنجليزية', '/ˈɪŋɡlɪʃ/'], ['Arabic', 'العربية', '/ˈærəbɪk/'],
      ['History', 'التاريخ', '/ˈhɪstri/'], ['Geography', 'الجغرافيا', '/dʒiˈɒɡrəfi/'],
      ['Art', 'الفن', '/ɑːt/'], ['Music', 'الموسيقى', '/ˈmjuːzɪk/'],
      ['PE', 'التربية البدنية', '/ˌpiː ˈiː/'], ['Computer', 'الحاسوب', '/kəmˈpjuːtər/']
    ], [
      ['أحب الرياضيات.', 'I like math.'],
      ['الإنجليزية مفيدة.', 'English is useful.'],
      ['التاريخ ممتع.', 'History is interesting.'],
      ['ندرس الفن.', 'We study art.'],
      ['ما هو درسك المفضل؟', 'What is your favourite subject?']
    ], [
      ['We study numbers in ___.', ['math', 'art', 'music'], 'math',
        'Math = الرياضيات.'],
      ['"history" means:', ['التاريخ', 'الجغرافيا', 'الفن'], 'التاريخ',
        'History = التاريخ.'],
      ['We sing in ___ class.', ['music', 'math', 'science'], 'music',
        'Music = الموسيقى.'],
      ['"subject" means:', ['مادة دراسية', 'مدرسة', 'كتاب'], 'مادة دراسية',
        'Subject = مادة دراسية.'],
      MATCH([['Math','رياضيات'],['History','تاريخ'],['Geography','جغرافيا'],['Music','موسيقى']],
        'المواد الدراسية.')
    ], {
      cat: 'school',
      can: ['يتحدث عن المواد الدراسية'],
      min: 10
    }),

    L(75, 'العمل وجدول اليوم', [
      ['Meeting', 'اجتماع', '/ˈmiːtɪŋ/'], ['Boss', 'مدير', '/bɒs/'],
      ['Colleague', 'زميل', '/ˈkɒliːɡ/'], ['Office', 'مكتب', '/ˈɒfɪs/'],
      ['Deadline', 'موعد نهائي', '/ˈdedlaɪn/'], ['Project', 'مشروع', '/ˈprɒdʒekt/'],
      ['Lunch break', 'استراحة الغداء', '/lʌntʃ breɪk/'],
      ['Schedule', 'جدول', '/ˈʃedjuːl/'], ['Task', 'مهمة', '/tɑːsk/'],
      ['Report', 'تقرير', '/rɪˈpɔːt/']
    ], [
      ['لدي اجتماع.', 'I have a meeting.'],
      ['المدير في المكتب.', 'The boss is in the office.'],
      ['موعدي في الثالثة.', 'My appointment is at three.'],
      ['استراحة الغداء الساعة الواحدة.', 'Lunch break is at one.'],
      ['أحتاج لكتابة تقرير.', 'I need to write a report.']
    ], [
      ['My ___ is at 10 AM.', ['meeting', 'lunch', 'report'], 'meeting',
        'Meeting = اجتماع.'],
      ['A person you work with:', ['colleague', 'boss', 'teacher'], 'colleague',
        'Colleague = زميل.'],
      ['"deadline" means:', ['موعد نهائي', 'استراحة', 'مهمة'], 'موعد نهائي',
        'Deadline = موعد نهائي.'],
      ['"schedule" means:', ['جدول', 'مكتب', 'تقرير'], 'جدول',
        'Schedule = جدول.'],
      MATCH([['Meeting','اجتماع'],['Boss','مدير'],['Colleague','زميل'],['Task','مهمة']],
        'مفردات العمل.')
    ], {
      cat: 'work',
      can: ['يتحدث عن جدول العمل'],
      min: 10
    }),

    L(76, 'السفر والعطلات', [
      ['Holiday', 'عطلة', '/ˈhɒlɪdeɪ/'], ['Vacation', 'إجازة', '/vəˈkeɪʃn/'],
      ['Trip', 'رحلة', '/trɪp/'], ['Tour', 'جولة', '/tʊər/'],
      ['Guide', 'مرشد', '/ɡaɪd/'], ['Sightseeing', 'مشاهدة المعالم', '/ˈsaɪtsiːɪŋ/'],
      ['Beach', 'شاطئ', '/biːtʃ/'], ['Mountains', 'جبال', '/ˈmaʊntɪnz/'],
      ['Souvenir', 'تذكار', '/ˌsuːvəˈnɪər/'], ['Camera', 'كاميرا', '/ˈkæmərə/']
    ], [
      ['أنا في عطلة.', 'I am on holiday.'],
      ['السفر ممتع.', 'Travel is fun.'],
      ['نذهب إلى الشاطئ.', 'We go to the beach.'],
      ['هذه صورة تذكارية.', 'This is a souvenir photo.'],
      ['أين المرشد السياحي؟', 'Where is the tour guide?']
    ], [
      ['We swim at the ___.', ['beach', 'mountains', 'office'], 'beach',
        'Beach = شاطئ.'],
      ['"souvenir" means:', ['تذكار', 'شاطئ', 'رحلة'], 'تذكار',
        'Souvenir = تذكار.'],
      ['A person who shows tourists around:', ['guide', 'boss', 'player'], 'guide',
        'Guide = مرشد.'],
      ['"sightseeing" means:', ['مشاهدة المعالم', 'النوم', 'الطبخ'],
        'مشاهدة المعالم', 'Sightseeing = مشاهدة المعالم.'],
      MATCH([['Holiday','عطلة'],['Trip','رحلة'],['Beach','شاطئ'],['Souvenir','تذكار']],
        'مفردات السفر.')
    ], {
      cat: 'travel',
      can: ['يتحدث عن العطلة'],
      min: 10
    }),

    L(77, 'الطقس والنشرة الجوية', [
      ['Forecast', 'توقعات الجو', '/ˈfɔːkɑːst/'], ['Degree', 'درجة', '/dɪˈɡriː/'],
      ['Temperature', 'درجة الحرارة', '/ˈtemprətʃər/'], ['Rain', 'مطر', '/reɪn/'],
      ['Snow', 'ثلج', '/snəʊ/'], ['Sun', 'شمس', '/sʌn/'],
      ['Wind', 'رياح', '/wɪnd/'], ['Storm', 'عاصفة', '/stɔːm/'],
      ['Cloudy', 'غائم', '/ˈklaʊdi/'], ['Hot', 'حار', '/hɒt/']
    ], [
      ['الجو حار اليوم.', 'The weather is hot today.'],
      ['ستمطر غداً.', 'It will rain tomorrow.'],
      ['درجة الحرارة ثلاثون.', 'The temperature is thirty degrees.'],
      ['هناك عاصفة قادمة.', 'There is a storm coming.'],
      ['الجو بارد في الشتاء.', 'The weather is cold in winter.']
    ], [
      ['The ___ says it will rain tomorrow.', ['forecast', 'degree', 'sun'], 'forecast',
        'Forecast = توقعات الجو.'],
      ['"temperature" means:', ['درجة الحرارة', 'مطر', 'رياح'], 'درجة الحرارة',
        'Temperature = درجة الحرارة.'],
      ['Water falls from the sky as ___.', ['rain', 'wind', 'sun'], 'rain',
        'Rain = مطر.'],
      ['"storm" means:', ['عاصفة', 'شمس', 'ثلج'], 'عاصفة',
        'Storm = عاصفة.'],
      MATCH([['Rain','مطر'],['Snow','ثلج'],['Wind','رياح'],['Storm','عاصفة']],
        'ظواهر جوية.')
    ], {
      cat: 'weather',
      can: ['يفهم نشرة جوية بسيطة'],
      min: 10
    }),

    L(78, 'الاحتفالات والأعياد', [
      ['Birthday', 'عيد ميلاد', '/ˈbɜːθdeɪ/'], ['Wedding', 'حفل زفاف', '/ˈwedɪŋ/'],
      ['Party', 'حفلة', '/ˈpɑːti/'], ['Cake', 'كعكة', '/keɪk/'],
      ['Gift', 'هدية', '/ɡɪft/'], ['Celebrate', 'يحتفل', '/ˈselɪbreɪt/'],
      ['Guests', 'ضيوف', '/ɡests/'], ['Invitation', 'دعوة', '/ˌɪnvɪˈteɪʃn/'],
      ['Candle', 'شمعة', '/ˈkændl/'], ['Balloon', 'بالون', '/bəˈluːn/']
    ], [
      ['عيد ميلادي اليوم.', 'My birthday is today.'],
      ['حفلة رائعة.', 'It is a great party.'],
      ['هذه هدية.', 'This is a gift.'],
      ['نحتفل معاً.', 'We celebrate together.'],
      ['شكراً على الدعوة.', 'Thank you for the invitation.']
    ], [
      ['We celebrate a birthday with a ___.', ['cake', 'book', 'car'], 'cake',
        'Cake = كعكة.'],
      ['"gift" means:', ['هدية', 'دعوة', 'كعكة'], 'هدية',
        'Gift = هدية.'],
      ['"wedding" means:', ['زفاف', 'عيد ميلاد', 'حفلة'], 'زفاف',
        'Wedding = زفاف.'],
      ['People who come to a party:', ['guests', 'bosses', 'players'], 'guests',
        'Guests = ضيوف.'],
      MATCH([['Birthday','عيد ميلاد'],['Wedding','زفاف'],['Gift','هدية'],['Cake','كعكة']],
        'مفردات الاحتفالات.')
    ], {
      cat: 'celebrations',
      can: ['يتحدث عن الاحتفالات'],
      min: 10
    }),

    L(79, 'العائلة الممتدة والعلاقات', [
      ['Grandfather', 'جد', '/ˈɡrænfɑːðər/'], ['Grandmother', 'جدة', '/ˈɡrænmʌðər/'],
      ['Uncle', 'عم/خال', '/ˈʌŋkl/'], ['Aunt', 'عمة/خالة', '/ɑːnt/'],
      ['Cousin', 'ابن عم/خال', '/ˈkʌzn/'], ['Nephew', 'ابن أخ/أخت', '/ˈnefjuː/'],
      ['Niece', 'ابنة أخ/أخت', '/niːs/'], ['Husband', 'زوج', '/ˈhʌzbənd/'],
      ['Wife', 'زوجة', '/waɪf/'], ['Married', 'متزوج', '/ˈmærid/']
    ], [
      ['جدي كبير السن.', 'My grandfather is old.'],
      ['عمي في السوق.', 'My uncle is at the market.'],
      ['ابن عمي طالب.', 'My cousin is a student.'],
      ['هي متزوجة.', 'She is married.'],
      ['زوجها طبيب.', 'Her husband is a doctor.']
    ], [
      ['My father’s brother is my ___.', ['uncle', 'cousin', 'nephew'], 'uncle',
        'Uncle = عم.'],
      ['My mother’s sister is my ___.', ['aunt', 'uncle', 'niece'], 'aunt',
        'Aunt = خالة.'],
      ['A man who is married is a ___.', ['husband', 'wife', 'cousin'], 'husband',
        'Husband = زوج.'],
      ['"cousin" means:', ['ابن عم/خال', 'جد', 'زوج'], 'ابن عم/خال',
        'Cousin = ابن عم/خال.'],
      MATCH([['Grandfather','جد'],['Grandmother','جدة'],['Uncle','عم'],['Aunt','خالة']],
        'العائلة الممتدة.')
    ], {
      cat: 'family',
      can: ['يسمّي أفراد العائلة الممتدة'],
      min: 10
    }),

    L(80, 'المعلومات الشخصية', [
      ['Name', 'اسم', '/neɪm/'], ['Age', 'عمر', '/eɪdʒ/'],
      ['Address', 'عنوان', '/əˈdres/'], ['Phone number', 'رقم الهاتف', '/fəʊn ˈnʌmbər/'],
      ['Email', 'بريد إلكتروني', '/ˈiːmeɪl/'], ['Nationality', 'جنسية', '/ˌnæʃəˈnæləti/'],
      ['Married', 'متزوج', '/ˈmærid/'], ['Single', 'أعزب', '/ˈsɪŋɡl/'],
      ['Occupation', 'مهنة', '/ˌɒkjuˈpeɪʃn/'], ['City', 'مدينة', '/ˈsɪti/']
    ], [
      ['ما اسمك؟', 'What is your name?'],
      ['عمري 25 سنة.', 'I am 25 years old.'],
      ['أنا من السودان.', 'I am from Sudan.'],
      ['رقم هاتفي هو 123456.', 'My phone number is 123456.'],
      ['أنا طالب.', 'I am a student.']
    ], [
      FILL('What is your ___?', 'name', 'اسم',
        'Name = اسم.'),
      ['My ___ is 20.', ['age', 'name', 'address'], 'age',
        'Age = عمر.'],
      ['"occupation" means:', ['مهنة', 'عمر', 'مدينة'], 'مهنة',
        'Occupation = مهنة.'],
      ['A person who is not married is ___.', ['single', 'married', 'old'],
        'single', 'Single = أعزب.'],
      MATCH([['Name','اسم'],['Age','عمر'],['Address','عنوان'],['Occupation','مهنة']],
        'المعلومات الشخصية.')
    ], {
      cat: 'personal_info',
      can: ['يعطي معلوماته الشخصية'],
      min: 10
    })
  );

  /* ===== الدروس 81 – 90 ===== */
  lessons.push(

    L(81, 'الإجابات القصيرة', [
      ['Yes', 'نعم', '/jes/'], ['No', 'لا', '/nəʊ/'],
      ['Do', 'فعل مساعد', '/duː/'], ['Does', 'فعل مساعد', '/dʌz/'],
      ['Am', 'أكون', '/æm/'], ['Is', 'يكون', '/ɪz/'],
      ['Are', 'يكونون', '/ɑːr/'], ['Can', 'يستطيع', '/kæn/'],
      ['Have', 'يملك', '/hæv/'], ['Will', 'سوف', '/wɪl/']
    ], [
      ['هل تحب القهوة؟ نعم، أحبها.', 'Do you like coffee? Yes, I do.'],
      ['هل هي معلمة؟ لا، ليست كذلك.', 'Is she a teacher? No, she isn’t.'],
      ['هل تستطيع السباحة؟ نعم، أستطيع.', 'Can you swim? Yes, I can.'],
      ['هل لديك سيارة؟ لا، ليس لدي.', 'Do you have a car? No, I don’t.']
    ], [
      FILL('Do you like tea? ___, I do.', 'Yes', 'إجابة إيجابية قصيرة',
        'إجابة إيجابية قصيرة.'),
      FILL('Is he a doctor? No, he ___.', 'isn’t', 'نفي is',
        'النفي مع is = isn’t.'),
      FILL('Can she swim? Yes, she ___.', 'can', 'إجابة قصيرة',
        'Yes, she can.'),
      ['Short answers start with:', ['Yes / No', 'What / Who', 'How / Why'],
        'Yes / No', 'الإجابات القصيرة تبدأ بـ Yes/No.'],
      MATCH([['Do','Yes, I do'],['Is','Yes, he is'],['Can','Yes, I can'],['Are','Yes, they are']],
        'الإجابات القصيرة.')
    ], {
      cat: 'grammar',
      g: 'short_answers',
      can: ['يجيب إجابات قصيرة'],
      min: 10
    }),

    L(82, 'مراجعة أدوات الاستفهام', [
      ['What', 'ماذا', '/wɒt/'], ['Where', 'أين', '/weər/'],
      ['Who', 'من', '/huː/'], ['When', 'متى', '/wen/'],
      ['Why', 'لماذا', '/waɪ/'], ['How', 'كيف', '/haʊ/'],
      ['Which', 'أي', '/wɪtʃ/'], ['Whose', 'لمن', '/huːz/'],
      ['How much', 'كم (سعر)', '/haʊ mʌtʃ/'],
      ['How many', 'كم (عدد)', '/haʊ ˈmeni/']
    ], [
      ['ما هذا؟', 'What is this?'],
      ['أين تعيش؟', 'Where do you live?'],
      ['من هو؟', 'Who is he?'],
      ['كم عمرك؟', 'How old are you?'],
      ['لماذا أنت حزين؟', 'Why are you sad?']
    ], [
      FILL('___ is this? It is a book.', 'What', 'سؤال عن شيء',
        'What = ماذا.'),
      FILL('___ do you live? In Cairo.', 'Where', 'سؤال عن مكان',
        'Where = أين.'),
      FILL('___ are you crying? Because I’m sad.', 'Why', 'سؤال عن سبب',
        'Why = لماذا.'),
      FILL('___ much is this bag?', 'How', 'سؤال عن سعر',
        'How much للسعر.'),
      MATCH([['What','شيء'],['Where','مكان'],['Who','شخص'],['When','زمن']],
        'استخدامات أدوات الاستفهام.')
    ], {
      cat: 'grammar',
      g: 'questions',
      can: ['يستخدم أدوات الاستفهام بشكل صحيح'],
      min: 12
    }),

    L(83, 'أسئلة نعم/لا', [
      ['Do', 'هل (فعل)', '/duː/'], ['Does', 'هل (للمفرد الغائب)', '/dʌz/'],
      ['Am', 'هل أنا', '/æm/'], ['Is', 'هل هو/هي', '/ɪz/'],
      ['Are', 'هل أنت/نحن/هم', '/ɑːr/'], ['Can', 'هل يستطيع', '/kæn/'],
      ['Have', 'هل يملك', '/hæv/'], ['Has', 'هل يملك (مفرد)', '/hæz/'],
      ['Will', 'هل سوف', '/wɪl/'], ['Was', 'هل كان', '/wɒz/']
    ], [
      ['هل تعرف أحمد؟', 'Do you know Ahmed?'],
      ['هل هي هنا؟', 'Is she here?'],
      ['هل تستطيع الطهي؟', 'Can you cook?'],
      ['هل لديك وقت؟', 'Do you have time?'],
      ['هل ستأتي غداً؟', 'Will you come tomorrow?']
    ], [
      FILL('___ you like tea?', 'Do', 'فعل مساعد مع you',
        'مع you نستخدم Do.'),
      FILL('___ she like coffee?', 'Does', 'فعل مساعد مع she',
        'مع she نستخدم Does.'),
      ['Yes/No questions begin with:', ['فعل مساعد', 'اسم', 'ظرف'],
        'فعل مساعد', 'تبدأ بالفعل المساعد.'],
      FILL('___ you swim?', 'Can', 'سؤال قدرة',
        'Can you swim? سؤال قدرة.'),
      MATCH([['Do','you/we/they'],['Does','he/she/it'],['Is','he/she/it'],['Are','you/we/they']],
        'الفعل المساعد مع الضمير.')
    ], {
      cat: 'grammar',
      g: 'questions',
      can: ['يطرح أسئلة نعم/لا'],
      min: 12
    }),

    L(84, 'حروف جر الزمن', [
      ['In', 'في (شهر/سنة)', '/ɪn/'], ['On', 'في (يوم/تاريخ)', '/ɒn/'],
      ['At', 'في (ساعة/لحظة)', '/æt/'], ['Before', 'قبل', '/bɪˈfɔːr/'],
      ['After', 'بعد', '/ˈɑːftər/'], ['During', 'خلال', '/ˈdjʊərɪŋ/'],
      ['Until', 'حتى', '/ənˈtɪl/'], ['Since', 'منذ', '/sɪns/'],
      ['For', 'لمدة', '/fɔːr/'], ['From', 'من', '/frɒm/']
    ], [
      ['في الصباح.', 'In the morning.'],
      ['يوم الجمعة.', 'On Friday.'],
      ['الساعة الثالثة.', 'At three o’clock.'],
      ['قبل الغداء.', 'Before lunch.'],
      ['بعد المدرسة.', 'After school.']
    ], [
      FILL('I will see you ___ Friday.', 'on', 'يوم من الأسبوع',
        'On مع أيام الأسبوع.'),
      FILL('We meet ___ 5 PM.', 'at', 'تحديد ساعة',
        'At مع الساعة.'),
      FILL('It is hot ___ summer.', 'in', 'فصل',
        'In مع الفصول.'),
      FILL('___ the meeting, we had lunch.', 'After', 'بعد',
        'After = بعد.'),
      MATCH([['In','فصل/شهر'],['On','يوم'],['At','ساعة'],['After','بعد']],
        'حروف جر الزمن.')
    ], {
      cat: 'grammar',
      g: 'prepositions_time',
      can: ['يستخدم حروف جر الزمن'],
      min: 12
    }),

    L(85, 'مراجعة حروف جر المكان', [
      ['In', 'في', '/ɪn/'], ['On', 'على', '/ɒn/'],
      ['At', 'عند', '/æt/'], ['Under', 'تحت', '/ˈʌndər/'],
      ['Over', 'فوق', '/ˈəʊvər/'], ['Behind', 'خلف', '/bɪˈhaɪnd/'],
      ['In front of', 'أمام', '/ɪn frʌnt əv/'],
      ['Between', 'بين (2)', '/bɪˈtwiːn/'],
      ['Among', 'بين (أكثر)', '/əˈmʌŋ/'], ['Near', 'قريب من', '/nɪər/']
    ], [
      ['الكتاب على الطاولة.', 'The book is on the table.'],
      ['القطة تحت الكرسي.', 'The cat is under the chair.'],
      ['أنا في المنزل.', 'I am at home.'],
      ['البنك بين المدرسة والمستشفى.', 'The bank is between the school and the hospital.'],
      ['السيارة أمام المنزل.', 'The car is in front of the house.']
    ], [
      FILL('The pen is ___ the desk.', 'on', 'على سطح',
        'On = على.'),
      FILL('I am ___ home.', 'at', 'تعبير ثابت',
        'At home تعبير ثابت.'),
      FILL('She is standing ___ the door.', 'behind', 'خلف',
        'Behind = خلف.'),
      ['Between is used with:', ['شيئين', 'ثلاثة', 'واحد'], 'شيئين',
        'Between بين شيئين.'],
      MATCH([['In','في'],['On','على'],['Under','تحت'],['Behind','خلف']],
        'حروف جر المكان.')
    ], {
      cat: 'grammar',
      g: 'prepositions_place',
      can: ['يستخدم حروف جر المكان بدقة'],
      min: 12
    }),

    L(86, 'ظروف الكيفية', [
      ['Quickly', 'بسرعة', '/ˈkwɪkli/'], ['Slowly', 'ببطء', '/ˈsləʊli/'],
      ['Carefully', 'بحذر', '/ˈkeəfəli/'], ['Loudly', 'بصوت عالٍ', '/ˈlaʊdli/'],
      ['Quietly', 'بهدوء', '/ˈkwaɪətli/'], ['Well', 'بشكل جيد', '/wel/'],
      ['Badly', 'بشكل سيئ', '/ˈbædli/'], ['Easily', 'بسهولة', '/ˈiːzəli/'],
      ['Hard', 'بجد', '/hɑːd/'], ['Fast', 'سريعاً', '/fɑːst/']
    ], [
      ['هو يعمل بسرعة.', 'He works quickly.'],
      ['هي تدرس بجد.', 'She studies hard.'],
      ['اقرأ ببطء.', 'Read slowly.'],
      ['تحدث بهدوء.', 'Speak quietly.'],
      ['هو يتحدث الإنجليزية بشكل جيد.', 'He speaks English well.']
    ], [
      FILL('He runs ___.', 'quickly', 'ظرف سرعة',
        'Quickly = بسرعة.'),
      FILL('She sings ___.', 'well', 'ظرف good',
        'Well هو ظرف الكيفية من good.'),
      ['"well" is the adverb of:', ['good', 'wellness', 'better'], 'good',
        'Well ظرف good.'],
      ['"slowly" means:', ['ببطء', 'بسرعة', 'بهدوء'], 'ببطء',
        'Slowly = ببطء.'],
      MATCH([['Quickly','بسرعة'],['Slowly','ببطء'],['Well','بشكل جيد'],['Hard','بجد']],
        'ظروف الكيفية.')
    ], {
      cat: 'grammar',
      g: 'adverbs_manner',
      can: ['يستخدم ظروف الكيفية'],
      min: 12,
      note: 'ظرف الكيفية يُكوَّن عادةً بـ: صفة + ly.'
    }),

    L(87, 'الفرق بين like و would like', [
      ['Like', 'يحب (عام)', '/laɪk/'], ['Would like', 'يود (محدد)', '/wʊd laɪk/'],
      ['Love', 'يحب بشدة', '/lʌv/'], ['Enjoy', 'يستمتع', '/ɪnˈdʒɔɪ/'],
      ['Prefer', 'يفضل', '/prɪˈfɜːr/'], ['Want', 'يريد', '/wɒnt/'],
      ['Would prefer', 'يفضل (مهذب)', '/wʊd prɪˈfɜːr/'],
      ['Tea', 'شاي', '/tiː/'], ['Coffee', 'قهوة', '/ˈkɒfi/'],
      ['Juice', 'عصير', '/dʒuːs/']
    ], [
      ['أحب القهوة.', 'I like coffee.'],
      ['أود قهوة.', 'I would like a coffee.'],
      ['هل تود الجلوس؟', 'Would you like to sit?'],
      ['أفضل الشاي.', 'I prefer tea.'],
      ['أريد بعض الماء.', 'I want some water.']
    ], [
      FILL('I ___ some water now.', 'would like', 'طلب محدد مهذب',
        'Would like = يود (محدد).'),
      FILL('I ___ tea very much.', 'like', 'تفضيل عام',
        'Like = يحب عام.'),
      ['"Would like" is more:', ['مهذب', 'وقح', 'غاضب'], 'مهذب',
        'Would like أكثر تهذيباً.'],
      ['After "would like" we use:', ['to + V', 'V-ing', 'V + s'], 'to + V',
        'Would like to + فعل.'],
      MATCH([['Like','يحب عموماً'],['Would like','يود تحديداً'],['Love','يحب بشدة'],['Prefer','يفضل']],
        'أفعال الرغبة.')
    ], {
      cat: 'grammar',
      g: 'would_like',
      can: ['يفرّق بين like وwould like'],
      min: 12
    }),

    L(88, 'too / very / really', [
      ['Too', 'أكثر من اللازم', '/tuː/'], ['Very', 'جداً', '/ˈveri/'],
      ['Really', 'حقاً', '/ˈrɪəli/'], ['So', 'جداً', '/səʊ/'],
      ['Quite', 'إلى حد ما', '/kwaɪt/'], ['Enough', 'كفاية', '/ɪˈnʌf/'],
      ['Much', 'كثير', '/mʌtʃ/'], ['A little', 'قليلاً', '/ə ˈlɪtl/'],
      ['Extremely', 'للغاية', '/ɪkˈstriːmli/'],
      ['Fairly', 'إلى حد ما', '/ˈfeəli/']
    ], [
      ['هذا كبير جداً.', 'This is too big.'],
      ['أنا متعب جداً.', 'I am very tired.'],
      ['الفيلم ممتع حقاً.', 'The movie is really interesting.'],
      ['هذا صعب جداً.', 'This is so difficult.'],
      ['هذا جيد بما يكفي.', 'This is good enough.']
    ], [
      FILL('The coffee is ___ hot to drink.', 'too', 'أكثر من اللازم',
        'Too + صفة = أكثر من اللازم.'),
      FILL('I am ___ happy today.', 'very', 'توكيد إيجابي',
        'Very = جداً (إيجابي).'),
      ['"really" means:', ['حقاً', 'أيضاً', 'فقط'], 'حقاً',
        'Really = حقاً.'],
      ['Opposite of "too":', ['enough', 'very', 'much'], 'enough',
        'Enough = كفاية.'],
      MATCH([['Too','أكثر من اللازم'],['Very','جداً'],['Really','حقاً'],['Enough','كفاية']],
        'ظروف التوكيد.')
    ], {
      cat: 'grammar',
      g: 'intensifiers',
      can: ['يستخدم too/very/really'],
      min: 10
    }),

    L(89, 'مراجعة some / any / much / many', [
      ['Some', 'بعض', '/sʌm/'], ['Any', 'أي', '/ˈeni/'],
      ['Much', 'كثير (غير معدود)', '/mʌtʃ/'],
      ['Many', 'كثير (معدود)', '/ˈmeni/'],
      ['A lot of', 'الكثير من', '/ə lɒt əv/'],
      ['Few', 'قليل (معدود)', '/fjuː/'],
      ['Little', 'قليل (غير معدود)', '/ˈlɪtl/'],
      ['All', 'كل', '/ɔːl/'], ['None', 'لا شيء', '/nʌn/'],
      ['Enough', 'كفاية', '/ɪˈnʌf/']
    ], [
      ['عندي بعض الماء.', 'I have some water.'],
      ['ليس لدي أطفال.', 'I don’t have any children.'],
      ['كم من الوقت؟', 'How much time?'],
      ['كثير من الناس.', 'A lot of people.'],
      ['قليل من المال.', 'A little money.']
    ], [
      FILL('I have ___ money.', 'some', 'غير معدود',
        'Some مع غير المعدود.'),
      FILL('Do you have ___ brothers?', 'any', 'في السؤال',
        'Any في السؤال.'),
      ['"few" is used with:', ['المعدود', 'غير المعدود', 'كلاهما'], 'المعدود',
        'Few مع المعدود.'],
      ['"a lot of" is used with:', ['الاثنين', 'المعدود فقط', 'غير المعدود فقط'],
        'الاثنين', 'A lot of مع الاثنين.'],
      MATCH([['Much','غير معدود'],['Many','معدود'],['Few','قليل معدود'],['Little','قليل غير معدود']],
        'الكميات.')
    ], {
      cat: 'grammar',
      g: 'quantifiers',
      can: ['يستخدم الكميات بشكل صحيح'],
      min: 12
    }),

    L(90, 'الأفعال الناقصة: must / have to', [
      ['Must', 'يجب', '/mʌst/'], ['Mustn’t', 'يجب ألا', '/ˈmʌsnt/'],
      ['Have to', 'يجب (إلزام)', '/hæv tuː/'], ['Has to', 'يجب (مفرد)', '/hæz tuː/'],
      ['Don’t have to', 'غير لازم', '/dəʊnt hæv tuː/'],
      ['Should', 'ينبغي', '/ʃʊd/'], ['Shouldn’t', 'لا ينبغي', '/ˈʃʊdnt/'],
      ['Need to', 'يحتاج أن', '/niːd tuː/'], ['Allowed', 'مسموح', '/əˈlaʊd/'],
      ['Forbidden', 'ممنوع', '/fəˈbɪdn/']
    ], [
      ['يجب أن أذهب.', 'I must go.'],
      ['لا يجب أن تدخن هنا.', 'You mustn’t smoke here.'],
      ['عليّ العمل اليوم.', 'I have to work today.'],
      ['هي عليها الدراسة.', 'She has to study.'],
      ['يجب أن ترتاح.', 'You should rest.']
    ], [
      FILL('You ___ not smoke here.', 'must', 'منع قوي',
        'Must not = ممنوع.'),
      FILL('She ___ to study today.', 'has', 'صيغة she من have to',
        'Has to مع she.'),
      ['"should" is used for:', ['النصيحة', 'الأمر القوي', 'الطلب'], 'النصيحة',
        'Should للنصيحة.'],
      ['"don’t have to" means:', ['غير لازم', 'ممنوع', 'يجب'], 'غير لازم',
        'Don’t have to = غير لازم.'],
      MATCH([['Must','يجب'],['Mustn’t','ممنوع'],['Should','ينبغي'],['Have to','عليّ']],
        'الأفعال الناقصة.')
    ], {
      cat: 'grammar',
      g: 'modals',
      can: ['يعبّر عن الوجوب والنصيحة'],
      min: 12
    })
  );

  /* ===== الدروس 91 – 100 ===== */
  lessons.push(

    L(91, 'مراجعة: الأزمنة الحاضرة', [
      ['Simple present', 'المضارع البسيط', '/ˈsɪmpl ˈpreznt/'],
      ['Present continuous', 'المضارع المستمر', '/ˈpreznt kənˈtɪnjuəs/'],
      ['Always', 'دائماً', '/ˈɔːlweɪz/'], ['Now', 'الآن', '/naʊ/'],
      ['Every day', 'كل يوم', '/ˈevri deɪ/'],
      ['At the moment', 'في هذه اللحظة', '/æt ðə ˈməʊmənt/'],
      ['Usually', 'عادةً', '/ˈjuːʒuəli/'], ['Currently', 'حالياً', '/ˈkʌrəntli/'],
      ['Today', 'اليوم', '/təˈdeɪ/'], ['Tonight', 'الليلة', '/təˈnaɪt/']
    ], [
      ['أعمل كل يوم.', 'I work every day.'],
      ['أنا أعمل الآن.', 'I am working now.'],
      ['دائماً أشرب القهوة.', 'I always drink coffee.'],
      ['أدرس الإنجليزية حالياً.', 'I am studying English currently.'],
      ['هي تلعب التنس الآن.', 'She is playing tennis now.']
    ], [
      FILL('I ___ English every day.', 'study', 'عادة يومية',
        'عادة يومية = simple present.'),
      FILL('She ___ TV now.', 'is watching', 'الآن',
        'الآن = present continuous.'),
      ['Simple present is used for:', ['العادات', 'الآن', 'الماضي'], 'العادات',
        'للعادات والروتين.'],
      ['Present continuous is used for:', ['الآن', 'كل يوم', 'أمس'], 'الآن',
        'للأحداث الحالية.'],
      MATCH([['Simple present','عادة'],['Present continuous','الآن'],['Always','دائماً'],['Now','الآن']],
        'الأزمنة الحاضرة.')
    ], {
      cat: 'grammar',
      g: 'tenses_review',
      can: ['يفرّق بين المضارع البسيط والمستمر'],
      min: 12,
      note: 'Simple = عادات/حقائق. Continuous = أحداث آنية.'
    }),

    L(92, 'مراجعة: الماضي والمستقبل', [
      ['Past simple', 'الماضي البسيط', '/pɑːst ˈsɪmpl/'],
      ['Was', 'كان', '/wɒz/'], ['Were', 'كانوا', '/wɜːr/'],
      ['Went', 'ذهب', '/went/'], ['Going to', 'سوف', '/ˈɡəʊɪŋ tuː/'],
      ['Will', 'سوف', '/wɪl/'], ['Yesterday', 'أمس', '/ˈjestədeɪ/'],
      ['Tomorrow', 'غداً', '/təˈmɒrəʊ/'],
      ['Last week', 'الأسبوع الماضي', '/lɑːst wiːk/'],
      ['Next week', 'الأسبوع القادم', '/nekst wiːk/']
    ], [
      ['ذهبت أمس.', 'I went yesterday.'],
      ['سأذهب غداً.', 'I will go tomorrow.'],
      ['كنت طالباً.', 'I was a student.'],
      ['سأدرس.', 'I am going to study.'],
      ['الأسبوع الماضي زرت جدي.', 'Last week I visited my grandfather.']
    ], [
      FILL('I ___ to the market yesterday.', 'went', 'ماضي go',
        'Yesterday = past simple.'),
      FILL('I ___ travel tomorrow.', 'will', 'مستقبل',
        'Tomorrow = will + فعل.'),
      ['Past of "is":', ['was', 'were', 'be'], 'was',
        'Is → was.'],
      ['Future of "I play":', ['I will play', 'I played', 'I play'], 'I will play',
        'المستقبل: will + فعل.'],
      MATCH([['Yesterday','ماضي'],['Tomorrow','مستقبل'],['Was','ماضي'],['Will','مستقبل']],
        'أزمنة الماضي والمستقبل.')
    ], {
      cat: 'grammar',
      g: 'tenses_review',
      can: ['يفرّق بين الماضي والمستقبل'],
      min: 12
    }),

    L(93, 'مراجعة: تكوين الأسئلة', [
      ['Do', 'هل (فعل)', '/duː/'], ['Does', 'هل (مفرد)', '/dʌz/'],
      ['Did', 'هل (ماضٍ)', '/dɪd/'], ['Am', 'هل أنا', '/æm/'],
      ['Is', 'هل هو/هي', '/ɪz/'], ['Are', 'هل هم', '/ɑːr/'],
      ['Was', 'هل كان', '/wɒz/'], ['Were', 'هل كانوا', '/wɜːr/'],
      ['Wh-words', 'أدوات الاستفهام', '/ˈdʌbljuː eɪtʃ wɜːdz/'],
      ['Auxiliary', 'فعل مساعد', '/ɔːɡˈzɪliəri/']
    ], [
      ['هل تعرف أحمد؟', 'Do you know Ahmed?'],
      ['أين ذهبت؟', 'Where did you go?'],
      ['متى ستأتي؟', 'When will you come?'],
      ['لماذا تأخرت؟', 'Why were you late?'],
      ['هل هي في المنزل؟', 'Is she at home?']
    ], [
      FILL('___ you like tea?', 'Do', 'مع you',
        'مع you: Do.'),
      FILL('___ she go yesterday?', 'Did', 'مع yesterday',
        'مع yesterday: Did.'),
      ['Wh-questions start with:', ['أداة استفهام', 'فعل', 'اسم'], 'أداة استفهام',
        'تبدأ بأداة استفهام.'],
      ['Yes/No questions start with:', ['فعل مساعد', 'اسم', 'ظرف'], 'فعل مساعد',
        'تبدأ بفعل مساعد.'],
      MATCH([['What','شيء'],['Where','مكان'],['When','زمن'],['Why','سبب']],
        'أدوات الاستفهام.')
    ], {
      cat: 'grammar',
      g: 'questions',
      can: ['يبني أسئلة متنوعة'],
      min: 12
    }),

    L(94, 'مراجعة شاملة للأرقام والمقادير', [
      ['One hundred', 'مئة', '/wʌn ˈhʌndrəd/'],
      ['One thousand', 'ألف', '/wʌn ˈθaʊzənd/'],
      ['A million', 'مليون', '/ə ˈmɪljən/'],
      ['Half', 'نصف', '/hɑːf/'], ['A quarter', 'ربع', '/ə ˈkwɔːtər/'],
      ['A pair', 'زوج', '/ə peər/'], ['A dozen', 'دستة', '/ə ˈdʌzn/'],
      ['A few', 'قليل من', '/ə fjuː/'],
      ['Several', 'عدة', '/ˈsevrəl/'], ['A lot of', 'كثير من', '/ə lɒt əv/']
    ], [
      ['مئة ريال.', 'One hundred riyals.'],
      ['ألف كتاب.', 'One thousand books.'],
      ['ربع ساعة.', 'A quarter of an hour.'],
      ['زوج من الأحذية.', 'A pair of shoes.'],
      ['عدة أشخاص.', 'Several people.']
    ], [
      FILL('100 pens = ___ pens.', 'one hundred', 'العدد 100',
        '100 = one hundred.'),
      FILL('1,000 people = ___ people.', 'one thousand', 'العدد 1000',
        '1,000 = one thousand.'),
      ['A quarter =', ['25%', '50%', '10%'], '25%',
        'الربع = 25%.'],
      ['A pair =', ['2', '12', '10'], '2',
        'الزوج = 2.'],
      MATCH([['Half','50%'],['A quarter','25%'],['A dozen','12'],['A pair','2']],
        'المقادير.')
    ], {
      cat: 'numbers',
      can: ['يستخدم الأعداد والمقادير'],
      min: 10,
      note: 'مراجعة للأعداد الكبيرة والمقادير التي مرّت في الدرس 51.'
    }),

    L(95, 'ظروف الزمن والتعبيرات الزمنية', [
      ['Today', 'اليوم', '/təˈdeɪ/'], ['Yesterday', 'أمس', '/ˈjestədeɪ/'],
      ['Tomorrow', 'غداً', '/təˈmɒrəʊ/'], ['Now', 'الآن', '/naʊ/'],
      ['Then', 'ثم', '/ðen/'], ['Soon', 'قريباً', '/suːn/'],
      ['Already', 'بالفعل', '/ɔːlˈredi/'], ['Still', 'لا يزال', '/stɪl/'],
      ['Yet', 'بعد', '/jet/'], ['Ever', 'أبداً (للسؤال)', '/ˈevər/']
    ], [
      ['اليوم هو الاثنين.', 'Today is Monday.'],
      ['أمس ذهبت إلى السوق.', 'Yesterday I went to the market.'],
      ['غداً سأدرس.', 'Tomorrow I will study.'],
      ['أنا مشغول الآن.', 'I am busy now.'],
      ['هل انتهيت بعد؟', 'Have you finished yet?']
    ], [
      FILL('I saw him ___.', 'yesterday', 'زمن ماضٍ',
        'Yesterday = أمس.'),
      FILL('I will go ___.', 'tomorrow', 'زمن مستقبل',
        'Tomorrow = غداً.'),
      ['"soon" means:', ['قريباً', 'أمس', 'الآن'], 'قريباً',
        'Soon = قريباً.'],
      ['"already" means:', ['بالفعل', 'بعد', 'أبداً'], 'بالفعل',
        'Already = بالفعل.'],
      MATCH([['Now','الآن'],['Soon','قريباً'],['Already','بالفعل'],['Yet','بعد']],
        'ظروف الزمن.')
    ], {
      cat: 'time',
      can: ['يستخدم ظروف الزمن'],
      min: 10
    }),

    L(96, 'الروتين اليومي الموسع', [
      ['Wake up', 'يستيقظ', '/weɪk ʌp/'], ['Brush', 'يفرش أسنانه', '/brʌʃ/'],
      ['Shower', 'يستحم', '/ˈʃaʊər/'], ['Dress', 'يرتدي', '/dres/'],
      ['Breakfast', 'إفطار', '/ˈbrekfəst/'], ['Work', 'عمل', '/wɜːk/'],
      ['Lunch', 'غداء', '/lʌntʃ/'], ['Dinner', 'عشاء', '/ˈdɪnər/'],
      ['Relax', 'يسترخي', '/rɪˈlæks/'], ['Sleep', 'ينام', '/sliːp/']
    ], [
      ['أستيقظ في السابعة.', 'I wake up at seven.'],
      ['أستحم.', 'I take a shower.'],
      ['أرتدي ملابسي.', 'I get dressed.'],
      ['أتناول الإفطار.', 'I eat breakfast.'],
      ['أذهب إلى العمل في الثامنة.', 'I go to work at eight.']
    ], [
      FILL('First, I ___ up at 7.', 'wake', 'بداية اليوم',
        'Wake up = يستيقظ.'),
      FILL('Then I eat ___.', 'breakfast', 'وجبة صباحية',
        'Breakfast = إفطار.'),
      ['"relax" means:', ['يسترخي', 'يعمل', 'ينام'], 'يسترخي',
        'Relax = يسترخي.'],
      ['At night I ___.', ['sleep', 'wake', 'work'], 'sleep',
        'Sleep = ينام.'],
      ORDER(['wake', 'I', 'at', 'up', 'seven'],
        'I wake up at seven', 'ترتيب روتين الصباح.')
    ], {
      cat: 'daily_routine',
      can: ['يصف روتينه بالتفصيل'],
      min: 12
    }),

    L(97, 'أنشطة نهاية الأسبوع', [
      ['Relax', 'يسترخي', '/rɪˈlæks/'], ['Visit', 'يزور', '/ˈvɪzɪt/'],
      ['Invite', 'يدعو', '/ɪnˈvaɪt/'], ['Go out', 'يخرج', '/ɡəʊ aʊt/'],
      ['Cook', 'يطبخ', '/kʊk/'], ['Watch', 'يشاهد', '/wɒtʃ/'],
      ['Play', 'يلعب', '/pleɪ/'], ['Read', 'يقرأ', '/riːd/'],
      ['Rest', 'يرتاح', '/rest/'], ['Enjoy', 'يستمتع', '/ɪnˈdʒɔɪ/']
    ], [
      ['في عطلة نهاية الأسبوع أرتاح.', 'On the weekend, I relax.'],
      ['أزور عائلتي.', 'I visit my family.'],
      ['نشاهد فيلماً.', 'We watch a movie.'],
      ['نطبخ معاً.', 'We cook together.'],
      ['أستمتع بالوقت مع أصدقائي.', 'I enjoy time with my friends.']
    ], [
      FILL('I ___ my family on weekends.', 'visit', 'مع I',
        'مع I نستخدم الفعل الأساسي.'),
      FILL('We ___ TV together.', 'watch', 'مع we',
        'مع we نستخدم الفعل الأساسي.'),
      ['"rest" means:', ['يرتاح', 'يعمل', 'يذهب'], 'يرتاح',
        'Rest = يرتاح.'],
      ['"go out" means:', ['يخرج', 'يدخل', 'ينام'], 'يخرج',
        'Go out = يخرج.'],
      MATCH([['Visit','يزور'],['Cook','يطبخ'],['Watch','يشاهد'],['Relax','يسترخي']],
        'أنشطة العطلة.')
    ], {
      cat: 'hobbies',
      can: ['يتحدث عن أنشطته في العطلة'],
      min: 10
    }),

    L(98, 'عمل الخطط والترتيبات', [
      ['Plan', 'خطة', '/plæn/'], ['Arrange', 'يرتب', '/əˈreɪndʒ/'],
      ['Meet', 'يلتقي', '/miːt/'], ['Shall', 'هل (للعرض)', '/ʃæl/'],
      ['Let’s', 'دعنا', '/lets/'], ['Would', 'هل (مهذب)', '/wʊd/'],
      ['Invite', 'يدعو', '/ɪnˈvaɪt/'], ['Confirm', 'يؤكد', '/kənˈfɜːm/'],
      ['Cancel', 'يلغي', '/ˈkænsl/'], ['Postpone', 'يؤجل', '/pəˈspəʊn/']
    ], [
      ['دعنا نلتقي غداً.', 'Let’s meet tomorrow.'],
      ['هل تود الذهاب؟', 'Would you like to go?'],
      ['سنلتقي الساعة 5.', 'We will meet at 5.'],
      ['ألغيت الموعد.', 'I canceled the appointment.'],
      ['تم تأجيل الاجتماع.', 'The meeting was postponed.']
    ], [
      FILL('___ meet at 5 PM.', 'Let’s', 'اقتراح',
        'Let’s = دعنا.'),
      ['"cancel" means:', ['يلغي', 'يؤكد', 'يؤجل'], 'يلغي',
        'Cancel = يلغي.'],
      ['"postpone" means:', ['يؤجل', 'يلغي', 'يؤكد'], 'يؤجل',
        'Postpone = يؤجل.'],
      ['"confirm" means:', ['يؤكد', 'يلغي', 'يدعو'], 'يؤكد',
        'Confirm = يؤكد.'],
      MATCH([['Cancel','يلغي'],['Postpone','يؤجل'],['Confirm','يؤكد'],['Arrange','يرتب']],
        'أفعال الترتيبات.')
    ], {
      cat: 'communication',
      can: ['يخطط ويرتب مواعيد'],
      min: 12
    }),

    L(99, 'المحادثات الهاتفية', [
      ['Call', 'مكالمة', '/kɔːl/'], ['Ring', 'يرن', '/rɪŋ/'],
      ['Answer', 'يرد', '/ˈɑːnsər/'], ['Hold on', 'انتظر', '/həʊld ɒn/'],
      ['Hang up', 'يغلق الخط', '/hæŋ ʌp/'], ['Message', 'رسالة', '/ˈmesɪdʒ/'],
      ['Voicemail', 'بريد صوتي', '/ˈvɔɪsmeɪl/'], ['Dial', 'يتصل', '/ˈdaɪəl/'],
      ['Busy', 'مشغول', '/ˈbɪzi/'], ['Break up', 'ينقطع', '/breɪk ʌp/']
    ], [
      ['مرحباً، من معي؟', 'Hello, who is calling?'],
      ['لحظة من فضلك.', 'Hold on, please.'],
      ['سأعاود الاتصال.', 'I will call back.'],
      ['الخط مشغول.', 'The line is busy.'],
      ['سأترك رسالة.', 'I will leave a message.']
    ], [
      FILL('___ on, please.', 'Hold', 'انتظر',
        'Hold on = انتظر.'),
      ['"hang up" means:', ['يغلق الخط', 'يرد', 'يتصل'], 'يغلق الخط',
        'Hang up = يغلق الخط.'],
      ['"busy" here means:', ['مشغول', 'سعيد', 'جاهز'], 'مشغول',
        'Busy = مشغول.'],
      ['To make a call:', ['dial', 'hang up', 'hold'], 'dial',
        'Dial = يتصل.'],
      MATCH([['Hold on','انتظر'],['Hang up','أغلق'],['Call','مكالمة'],['Dial','يتصل']],
        'مفردات الهاتف.')
    ], {
      cat: 'communication',
      can: ['يجري محادثة هاتفية بسيطة'],
      min: 10,
      dlg: [
        { speaker: 'A', en: 'Hello, who is calling?', ar: 'مرحباً، من معي؟' },
        { speaker: 'B', en: 'Hi, it’s Omar. Can I speak to Sara?', ar: 'مرحباً، أنا عمر. هل يمكنني التحدث إلى سارة؟' },
        { speaker: 'A', en: 'Hold on, please.', ar: 'لحظة من فضلك.' }
      ]
    }),

    L(100, 'مراجعة نهائية شاملة', [
      ['Hello', 'مرحباً', '/həˈləʊ/'], ['Thank you', 'شكراً', '/ˈθæŋk juː/'],
      ['Please', 'من فضلك', '/pliːz/'], ['Family', 'عائلة', '/ˈfæməli/'],
      ['Food', 'طعام', '/fuːd/'], ['Work', 'عمل', '/wɜːk/'],
      ['Time', 'وقت', '/taɪm/'], ['Happy', 'سعيد', '/ˈhæpi/'],
      ['Beautiful', 'جميل', '/ˈbjuːtɪfl/'],
      ['Goodbye', 'مع السلامة', '/ˌɡʊdˈbaɪ/']
    ], [
      ['مرحباً، اسمي علي.', 'Hello, my name is Ali.'],
      ['أنا من السودان وأعيش في الخرطوم.', 'I am from Sudan and I live in Khartoum.'],
      ['أعمل في مكتب وأحب القراءة.', 'I work in an office and I love reading.'],
      ['أستيقظ في السادسة كل صباح.', 'I wake up at six every morning.'],
      ['مع السلامة، شكراً لك.', 'Goodbye, thank you.']
    ], [
      FILL('My name ___ Ahmed.', 'is', 'صيغة ثابتة',
        'My name is… صيغة ثابتة.'),
      FILL('I ___ from Sudan.', 'am', 'صيغة ثابتة',
        'I am from… صيغة ثابتة.'),
      FILL('I ___ reading.', 'love', 'فعل مع I',
        'مع I نستخدم الفعل الأساسي.'),
      ['How do you say "مع السلامة"?', ['Goodbye', 'Hello', 'Please'], 'Goodbye',
        'Goodbye = مع السلامة.'],
      TRANSLATE('ar', 'en', 'أنا من السودان وأعيش في الخرطوم.',
        'I am from Sudan and I live in Khartoum.',
        'مراجعة شاملة: be + from + live in.')
    ], {
      cat: 'review',
      can: ['يستخدم ما تعلمه في محادثة تقديمية'],
      min: 15
    })
  );

  /* ---------------------------------------------------------------------
   * Post-processing: seeded shuffle so the correct answer is not always
   * in the same position (deterministic: same order on every load)
   * ------------------------------------------------------------------- */

  function seededRandom(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
  }

  function shuffleOptions(lesson) {
    lesson.c.forEach((q, i) => {
      if (q.type !== 'mcq') return;
      const rand = seededRandom(
        Number(lesson.id.slice(-2)) * 101 + i * 31 + q.q.length
      );
      const opts = [...q.options];
      for (let k = opts.length - 1; k > 0; k--) {
        const j = Math.floor(rand() * (k + 1));
        [opts[k], opts[j]] = [opts[j], opts[k]];
      }
      q.options = opts;
    });
  }

  lessons.forEach(shuffleOptions);

  /* ---------------------------------------------------------------------
   * Freeze
   * ------------------------------------------------------------------- */

  lessons.forEach((lesson) => {
    lesson.w.forEach(Object.freeze);
    lesson.s.forEach(Object.freeze);
    lesson.c.forEach((q) => {
      if (q.options) Object.freeze(q.options);
      if (q.words) Object.freeze(q.words);
      if (q.pairs) {
        q.pairs.forEach(Object.freeze);
        Object.freeze(q.pairs);
      }
      Object.freeze(q);
    });
    lesson.dialogue.forEach(Object.freeze);
    Object.freeze(lesson.w);
    Object.freeze(lesson.s);
    Object.freeze(lesson.c);
    Object.freeze(lesson.dialogue);
    Object.freeze(lesson.canDo);
    Object.freeze(lesson);
  });
  Object.freeze(lessons);

  window.LESSONS_A1 = lessons;

  /* ---------------------------------------------------------------------
   * Public helpers (units, queries, search)
   * ------------------------------------------------------------------- */

  window.A1 = {
    all: () => lessons,
    getUnit: (n) => lessons.filter((l) => l.unit === n),
    getLesson: (id) => lessons.find((l) => l.id === id),
    units: () => [...new Set(lessons.map((l) => l.unit))],
    byCategory: (cat) => lessons.filter((l) => l.category === cat),
    byGrammar: (g) => lessons.filter((l) => l.grammarPoint === g),
    categories: () => [...new Set(lessons.map((l) => l.category))],
    search: (query) => {
      const q = query.trim().toLowerCase();
      if (!q) return [];
      return lessons.filter((l) =>
        l.t.toLowerCase().includes(q) ||
        l.w.some((w) => w.en.toLowerCase().includes(q) || w.ar.includes(q)) ||
        l.s.some((s) => s.en.toLowerCase().includes(q) || s.ar.includes(q))
      );
    }
  };

  /* ---------------------------------------------------------------------
   * Validation
   * ------------------------------------------------------------------- */

  function validateA1(items) {
    const errors = [];
    const seenIds = new Set();
    const seenQuestions = new Set();

    if (items.length !== 100) {
      errors.push(`عدد الدروس غير صحيح. المتوقع 100، الموجود ${items.length}`);
    }

    items.forEach((lesson, i) => {
      const expected = `a1-${String(i + 1).padStart(2, '0')}`;
      if (lesson.id !== expected)
        errors.push(`ID خاطئ: ${lesson.id} (متوقع ${expected})`);
      if (seenIds.has(lesson.id))
        errors.push(`ID مكرر: ${lesson.id}`);
      seenIds.add(lesson.id);

      if (!lesson.t || !lesson.t.trim())
        errors.push(`${lesson.id}: عنوان فارغ`);
      if (!lesson.canDo?.length)
        errors.push(`${lesson.id}: canDo فارغة`);
      if (!Array.isArray(lesson.w) || lesson.w.length < 4)
        errors.push(`${lesson.id}: مفردات ناقصة`);
      if (!Array.isArray(lesson.s) || lesson.s.length < 2)
        errors.push(`${lesson.id}: جمل ناقصة`);
      if (!Array.isArray(lesson.c) || lesson.c.length < 3)
        errors.push(`${lesson.id}: أسئلة ناقصة`);

      lesson.w?.forEach((w, j) => {
        if (!w?.en?.trim() || !w?.ar?.trim())
          errors.push(`${lesson.id}: مفردة فارغة #${j}`);
        if (/[A-Za-z]/.test(w.ar || ''))
          errors.push(`${lesson.id}: ترجمة عربية تحتوي حروفاً إنجليزية #${j}`);
      });

      lesson.c?.forEach((q, j) => {
        if (q.type === 'mcq') {
          if (!q.options || !q.options.includes(q.answer))
            errors.push(`${lesson.id}: MCQ الإجابة غير موجودة #${j}`);
          if (new Set(q.options).size !== q.options.length)
            errors.push(`${lesson.id}: خيارات مكررة #${j}`);
          const key = q.q.trim();
          if (seenQuestions.has(key))
            errors.push(`${lesson.id}: سؤال مكرر «${key}»`);
          seenQuestions.add(key);
        }
        if (q.type === 'fill' && !q.answer?.trim())
          errors.push(`${lesson.id}: fill بلا إجابة #${j}`);
        if (q.type === 'order' && (!q.words?.length || !q.answer))
          errors.push(`${lesson.id}: order ناقص #${j}`);
        if (q.type === 'translate' && (!q.q || !q.answer))
          errors.push(`${lesson.id}: translate ناقص #${j}`);
        if (q.type === 'match' && (!q.pairs?.length))
          errors.push(`${lesson.id}: match بلا أزواج #${j}`);
      });
    });

    return errors;
  }

  const validationErrors = validateA1(lessons);

  if (validationErrors.length) {
    console.error('❌ A1 Validation errors:', validationErrors);
  } else {
    console.log(
      `✅ A1 loaded successfully: ${lessons.length} lessons, ` +
      `${lessons.reduce((acc, l) => acc + l.w.length, 0)} words, ` +
      `${lessons.reduce((acc, l) => acc + l.c.length, 0)} exercises.`
    );
  }

})();
