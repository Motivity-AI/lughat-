/* ═══════════════════════════════════════════════════════════════════════
   منهج اللغة الإنجليزية — المستوى A1 (CEFR)
   100 درساً موزّعة على 10 وحدات تعليمية
   المعرّف id ثابت: a1-01 … a1-100 — لا يُغيّر بعد النشر

   مخطط الدرس:
   {
     id, n, lvl:'A1', unit,
     t,      // العنوان العربي
     tEn,    // English title
     obj: [أهداف التعلم],
     w:  [[en, ar, ipa?]],
     s:  [[ar, en]],
     c:  [[q, [opts], ans, exp]],
     g:  { title, body, ex:[[ar,en]] },
     tip: نصيحة,
     cultural?: ملاحظة ثقافية
   }
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const unitOf = (n) => Math.ceil(n / 10);
  const mk = (n, o) => Object.assign(
    { id: 'a1-' + String(n).padStart(2, '0'), n, lvl: 'A1', unit: unitOf(n) },
    o
  );

  window.LESSONS_A1 = [

    /* ───────────── الوحدة 1: الأساسيات (1-10) ───────────── */

    mk(1, {
      t: 'التحيات', tEn: 'Greetings',
      obj: ['إلقاء التحية حسب الوقت', 'التعريف بالنفس', 'استخدام صيغ التأدب'],
      w: [
        ['Hello', 'مرحباً', '/həˈloʊ/'],
        ['Good morning', 'صباح الخير', '/ɡʊd ˈmɔːrnɪŋ/'],
        ['Good evening', 'مساء الخير', '/ɡʊd ˈiːvnɪŋ/'],
        ['Goodbye', 'مع السلامة', '/ɡʊdˈbaɪ/'],
        ['Please', 'من فضلك', '/pliːz/'],
        ['Thanks', 'شكراً', '/θæŋks/'],
        ['Sorry', 'آسف', '/ˈsɒri/'],
        ['Excuse me', 'عذراً', '/ɪkˈskjuːz miː/']
      ],
      s: [
        ['مرحباً، اسمي سارة', 'Hello, my name is Sara'],
        ['صباح الخير، كيف حالك؟', 'Good morning, how are you?'],
        ['شكراً جزيلاً، وأنا بخير', 'Thank you very much, and I am fine']
      ],
      c: [
        ['When you meet someone at 9 AM, you say:',
          ['Good night', 'Good morning', 'Good evening', 'Goodbye'],
          'Good morning', 'تُستخدم Good morning في الصباح'],
        ['The polite word when asking for something is:',
          ['Sorry', 'Please', 'Hello', 'Goodbye'],
          'Please', 'Please تُستخدم للطلب بأدب']
      ],
      g: {
        title: 'التحية حسب الوقت',
        body: 'Good morning (صباحاً)، Good afternoon (بعد الظهر)، Good evening (مساءً). أما Good night فهي للوداع ليلاً وليست تحية.',
        ex: [['صباح الخير يا معلم', 'Good morning, teacher'], ['مساء الخير يا سيدي', 'Good evening, sir']]
      },
      tip: 'كرر التحيات بصوت عالٍ 3 مراتٍ يومياً؛ النطق مفتاح المستوى A1.',
      cultural: 'عادةً تُتبع التحية بسؤال قصير: "How are you?" — "Fine, thanks."'
    }),

    mk(2, {
      t: 'الطعام', tEn: 'Food',
      obj: ['تسمية الأطعمة الأساسية', 'التعبير عن الرغبة بأدب', 'استخدام المضارع البسيط'],
      w: [
        ['Water', 'ماء', '/ˈwɔːtər/'],
        ['Bread', 'خبز', '/bred/'],
        ['Rice', 'أرز', '/raɪs/'],
        ['Meat', 'لحم', '/miːt/'],
        ['Fish', 'سمك', '/fɪʃ/'],
        ['Chicken', 'دجاج', '/ˈtʃɪkɪn/'],
        ['Fruit', 'فاكهة', '/fruːt/'],
        ['Vegetables', 'خضروات', '/ˈvedʒtəblz/']
      ],
      s: [
        ['أريد ماءً من فضلك', 'I want water please'],
        ['أنا آكل الخبز كل يوم', 'I eat bread every day'],
        ['هو لا يأكل اللحم', 'He does not eat meat']
      ],
      c: [
        ['I ___ bread every day.', ['eat', 'eats', 'eating', 'ate'], 'eat', 'مع I نستخدم المصدر eat'],
        ['She ___ vegetables.', ['eat', 'eats', 'eating', 'ate'], 'eats', 'مع she نضيف s للفعل']
      ],
      g: {
        title: 'المضارع البسيط',
        body: 'الفعل في المضارع البسيط: مع I/you/we/they → eat. مع he/she/it → eat + s = eats.',
        ex: [['هي تأكل الأرز', 'She eats rice'], ['هم يأكلون السمك', 'They eat fish']]
      },
      tip: 'اربط كل كلمة بصورةٍ ذهنية؛ الصورة تُثبّت المفردة أسرع من الترجمة.'
    }),

    mk(3, {
      t: 'العائلة', tEn: 'Family',
      obj: ['تسمية أفراد العائلة', 'استخدام have/has', 'التعبير عن الملكية'],
      w: [
        ['Mother', 'أم', '/ˈmʌðər/'],
        ['Father', 'أب', '/ˈfɑːðər/'],
        ['Brother', 'أخ', '/ˈbrʌðər/'],
        ['Sister', 'أخت', '/ˈsɪstər/'],
        ['Parents', 'والدان', '/ˈpeərənts/'],
        ['Son', 'ابن', '/sʌn/'],
        ['Daughter', 'ابنة', '/ˈdɔːtər/'],
        ['Family', 'عائلة', '/ˈfæməli/']
      ],
      s: [
        ['لدي أخ واحد', 'I have one brother'],
        ['هم والداي', 'They are my parents'],
        ['عائلتي صغيرة', 'My family is small']
      ],
      c: [
        ['They ___ my parents.', ['is', 'am', 'are', 'be'], 'are', 'مع they نستخدم are'],
        ['She ___ two sisters.', ['have', 'has', 'having', 'haves'], 'has', 'مع she نستخدم has']
      ],
      g: {
        title: 'have / has',
        body: 'الفعل have يعني "يملك". مع he/she/it نستخدم has. مثال: I have – she has – they have.',
        ex: [['لدي أخت', 'I have a sister'], ['لديه أخ', 'He has a brother']]
      },
      tip: 'ارسم شجرة عائلتك وسمِّ كل فردٍ بالإنجليزية؛ التعلم السياقي أنجح.'
    }),

    mk(4, {
      t: 'الأرقام', tEn: 'Numbers 1–10',
      obj: ['عدّ الأرقام من 1 إلى 10', 'استخدام الجمع بعد الأرقام', 'السؤال عن العدد بـ How many'],
      w: [
        ['One', 'واحد', '/wʌn/'],
        ['Two', 'اثنان', '/tuː/'],
        ['Three', 'ثلاثة', '/θriː/'],
        ['Four', 'أربعة', '/fɔːr/'],
        ['Five', 'خمسة', '/faɪv/'],
        ['Six', 'ستة', '/sɪks/'],
        ['Seven', 'سبعة', '/ˈsevn/'],
        ['Ten', 'عشرة', '/ten/']
      ],
      s: [
        ['لدي ثلاثة كتب', 'I have three books'],
        ['كم عمرك؟', 'How old are you?'],
        ['عمري عشر سنوات', 'I am ten years old']
      ],
      c: [
        ['I have two ___.', ['book', 'books', 'a book', 'bookes'], 'books', 'بعد two نستخدم الجمع'],
        ['___ many cats do you have?', ['What', 'How', 'Who', 'Why'], 'How', 'How many للسؤال عن العدد']
      ],
      g: {
        title: 'الجمع بعد الأرقام',
        body: 'بعد الأرقام أكبر من 1 نستخدم الاسم في صيغة الجمع: two books، three cars، five cats.',
        ex: [['أربعة أطفال', 'four children'], ['عشر دقائق', 'ten minutes']]
      },
      tip: 'عدّ الأشياء حولك بالإنجليزية (خطوات، نوافذ، أزرار) — تكرار طبيعي.'
    }),

    mk(5, {
      t: 'الألوان', tEn: 'Colors',
      obj: ['تسمية الألوان الأساسية', 'وصف الأشياء بألوانها', 'ترتيب الصفة والاسم'],
      w: [
        ['Red', 'أحمر', '/red/'],
        ['Blue', 'أزرق', '/bluː/'],
        ['Green', 'أخضر', '/ɡriːn/'],
        ['Yellow', 'أصفر', '/ˈjeloʊ/'],
        ['Black', 'أسود', '/blæk/'],
        ['White', 'أبيض', '/waɪt/'],
        ['Pink', 'وردي', '/pɪŋk/'],
        ['Brown', 'بني', '/braʊn/']
      ],
      s: [
        ['السيارة حمراء', 'The car is red'],
        ['السماء زرقاء', 'The sky is blue'],
        ['أحب اللون الأخضر', 'I like green']
      ],
      c: [
        ['The sky is ___.', ['blue', 'black', 'green', 'red'], 'blue', 'لون السماء الأزرق'],
        ['In English, the color comes ___ the noun.', ['before', 'after', 'inside', 'with'], 'before', 'الصفة تسبق الاسم: a red car']
      ],
      g: {
        title: 'موقع الصفة',
        body: 'في الإنجليزية الصفة تسبق الاسم: a red car (سيارة حمراء). عكس العربية.',
        ex: [['بيت أبيض كبير', 'a big white house'], ['قطة سوداء صغيرة', 'a small black cat']]
      },
      tip: 'انظر حولك وسمِّ 5 أشياء بألوانها بالإنجليزية كل صباح.'
    }),

    mk(6, {
      t: 'الحيوانات', tEn: 'Animals',
      obj: ['تسمية حيوانات شائعة', 'إضافة s للفعل مع الفاعل المفرد', 'وصف ما تفعله الحيوانات'],
      w: [
        ['Cat', 'قطة', '/kæt/'],
        ['Dog', 'كلب', '/dɔːɡ/'],
        ['Bird', 'طائر', '/bɜːrd/'],
        ['Fish', 'سمكة', '/fɪʃ/'],
        ['Horse', 'حصان', '/hɔːrs/'],
        ['Rabbit', 'أرنب', '/ˈræbɪt/'],
        ['Lion', 'أسد', '/ˈlaɪən/'],
        ['Elephant', 'فيل', '/ˈelɪfənt/']
      ],
      s: [
        ['عندي كلب', 'I have a dog'],
        ['القطة تجلس على الأريكة', 'The cat sits on the sofa'],
        ['الطيور تطير', 'Birds fly']
      ],
      c: [
        ['The cat ___ on the sofa.', ['sits', 'sit', 'sitting', 'sitted'], 'sits', 'مع الفاعل المفرد الغائب نضيف s'],
        ['Birds ___ in the sky.', ['fly', 'flies', 'flying', 'flew'], 'fly', 'مع الجمع (birds) نستخدم المصدر']
      ],
      g: {
        title: 'قاعدة s للفاعل المفرد',
        body: 'الفاعل المفرد الغائب (he/she/it/the cat) → الفعل + s. الفاعل الجمع (they/birds) → الفعل مجرد.',
        ex: [['الكلب يجري', 'The dog runs'], ['الكلاب تجري', 'Dogs run']]
      },
      tip: 'شاهد فيديو قصيراً عن الحيوانات بالإنجليزية وسمِّ ما تراه.'
    }),

    mk(7, {
      t: 'السفر', tEn: 'Travel',
      obj: ['مفردات المطار', 'السؤال عن الأماكن بـ Where', 'التعبير عن الحاجة بـ I need'],
      w: [
        ['Ticket', 'تذكرة', '/ˈtɪkɪt/'],
        ['Airport', 'مطار', '/ˈeərpɔːrt/'],
        ['Luggage', 'أمتعة', '/ˈlʌɡɪdʒ/'],
        ['Passport', 'جواز سفر', '/ˈpæspɔːrt/'],
        ['Flight', 'رحلة جوية', '/flaɪt/'],
        ['Gate', 'بوابة', '/ɡeɪt/'],
        ['Hotel', 'فندق', '/hoʊˈtel/'],
        ['Station', 'محطة', '/ˈsteɪʃn/']
      ],
      s: [
        ['أين المحطة؟', 'Where is the station?'],
        ['أحتاج جواز سفري في المطار', 'I need my passport at the airport'],
        ['رقم رحلتي هو 305', 'My flight number is three-oh-five']
      ],
      c: [
        ['I need my ___ at the airport.', ['passport', 'apple', 'chair', 'door'], 'passport', 'جواز السفر مطلوب في المطار'],
        ['___ is the gate?', ['What', 'Where', 'Who', 'When'], 'Where', 'Where للسؤال عن المكان']
      ],
      g: {
        title: 'أداة السؤال Where',
        body: 'Where = أين. صيغة السؤال: Where + is/are + الفاعل؟ مثال: Where is the hotel?',
        ex: [['أين الحمام؟', 'Where is the bathroom?'], ['أين الحافلات؟', 'Where are the buses?']]
      },
      tip: 'تخيّل رحلة حقيقية وسمِّ كل خطوة بالإنجليزية قبل النوم.'
    }),

    mk(8, {
      t: 'الأيام والشهور', tEn: 'Days & Months',
      obj: ['أيام الأسبوع', 'أشهر السنة', 'استخدام in مع الشهور'],
      w: [
        ['Monday', 'الاثنين', '/ˈmʌndeɪ/'],
        ['Tuesday', 'الثلاثاء', '/ˈtuːzdeɪ/'],
        ['Friday', 'الجمعة', '/ˈfraɪdeɪ/'],
        ['Sunday', 'الأحد', '/ˈsʌndeɪ/'],
        ['January', 'يناير', '/ˈdʒænjueri/'],
        ['May', 'مايو', '/meɪ/'],
        ['July', 'يوليو', '/dʒuˈlaɪ/'],
        ['December', 'ديسمبر', '/dɪˈsembər/']
      ],
      s: [
        ['اليوم هو الاثنين', 'Today is Monday'],
        ['عيد ميلادي في مايو', 'My birthday is in May'],
        ['نحن ندرس يوم الأحد', 'We study on Sunday']
      ],
      c: [
        ['My birthday is ___ May.', ['in', 'on', 'at', 'by'], 'in', 'مع الشهور نستخدم in'],
        ['We study ___ Sunday.', ['in', 'on', 'at', 'by'], 'on', 'مع الأيام نستخدم on']
      ],
      g: {
        title: 'in / on / at مع الوقت',
        body: 'in + شهر/سنة (in May, in 2024) — on + يوم (on Monday) — at + ساعة (at 3 o\'clock).',
        ex: [['في يوليو', 'in July'], ['يوم الجمعة', 'on Friday'], ['الساعة الخامسة', 'at 5 o\'clock']]
      },
      tip: 'علّق تقويماً إنجليزياً على الحائط واقرأ التاريخ كل صباح.'
    }),

    mk(9, {
      t: 'الوقت والساعة', tEn: 'Time',
      obj: ['قراءة الساعة', 'السؤال بـ What time', 'استخدام at مع الساعات'],
      w: [
        ['Hour', 'ساعة', '/ˈaʊər/'],
        ['Minute', 'دقيقة', '/ˈmɪnɪt/'],
        ['Morning', 'صباح', '/ˈmɔːrnɪŋ/'],
        ['Afternoon', 'بعد الظهر', '/ˌæftərˈnuːn/'],
        ['Evening', 'مساء', '/ˈiːvnɪŋ/'],
        ['Night', 'ليل', '/naɪt/'],
        ['O\'clock', 'الساعة تماماً', '/əˈklɒk/'],
        ['Half', 'نصف', '/hæf/']
      ],
      s: [
        ['الساعة الآن الثالثة', 'It is three o\'clock'],
        ['الحصة تبدأ في التاسعة', 'The class starts at nine'],
        ['أستيقظ في السادسة صباحاً', 'I wake up at six in the morning']
      ],
      c: [
        ['The class starts ___ nine.', ['at', 'in', 'on', 'of'], 'at', 'مع الساعة نستخدم at'],
        ['It is ___ o\'clock.', ['three', 'third', 'thirth', 'three-th'], 'three', 'قراءة الساعة بالعدد الأساسي']
      ],
      g: {
        title: 'السؤال عن الوقت',
        body: 'What time is it? — It is + العدد + o\'clock. أو It is half past + العدد (والنصف).',
        ex: [['الساعة الخامسة والنصف', 'It is half past five'], ['الساعة السابعة تماماً', 'It is seven o\'clock']]
      },
      tip: 'اسأل نفسك "What time is it?" كل ساعةٍ وقل الجواب بالإنجليزية.'
    }),

    mk(10, {
      t: 'في المطعم', tEn: 'At the Restaurant',
      obj: ['مفردات المطعم', 'الطلب بأدب', 'استخدام can للمهارة والطلب'],
      w: [
        ['Menu', 'قائمة الطعام', '/ˈmenjuː/'],
        ['Waiter', 'نادل', '/ˈweɪtər/'],
        ['Bill', 'الفاتورة', '/bɪl/'],
        ['Table', 'طاولة', '/ˈteɪbl/'],
        ['Order', 'يطلب', '/ˈɔːrdər/'],
        ['Drink', 'شراب', '/drɪŋk/'],
        ['Food', 'طعام', '/fuːd/'],
        ['Delicious', 'لذيذ', '/dɪˈlɪʃəs/']
      ],
      s: [
        ['أريد الفاتورة من فضلك', 'I want the bill please'],
        ['هل يمكنني رؤية القائمة؟', 'Can I see the menu?'],
        ['هذا الطعام لذيذ', 'This food is delicious']
      ],
      c: [
        ['Can I ___ the menu?', ['see', 'sees', 'seeing', 'saw'], 'see', 'بعد can نستخدم المصدر'],
        ['The ___ brings the food to the table.', ['waiter', 'menu', 'bill', 'table'], 'waiter', 'النادل يقدّم الطعام']
      ],
      g: {
        title: 'استخدام can',
        body: 'بعد can نستخدم الفعل في المصدر (بدون to): Can I see? — Can you help? — He can swim.',
        ex: [['هل يمكنني الجلوس؟', 'Can I sit?'], ['هل يمكنك المساعدة؟', 'Can you help?']]
      },
      tip: 'مثّل حوار طلبٍ في مطعم مع صديقٍ؛ الحوار يُسرّع التعلم.'
    }),

    /* ───────────── الوحدة 2: الحياة اليومية (11-20) ───────────── */

    mk(11, {
      t: 'الملابس', tEn: 'Clothes',
      obj: ['تسمية الملابس', 'استخدام wear', 'وصف الملابس بالصفة واللون'],
      w: [
        ['Shirt', 'قميص', '/ʃɜːrt/'],
        ['Shoes', 'حذاء', '/ʃuːz/'],
        ['Hat', 'قبعة', '/hæt/'],
        ['Dress', 'فستان', '/dres/'],
        ['Pants', 'بنطال', '/pænts/'],
        ['Jacket', 'سترة', '/ˈdʒækɪt/'],
        ['Socks', 'جوارب', '/sɒks/'],
        ['Glasses', 'نظارة', '/ˈɡlæsɪz/']
      ],
      s: [
        ['أرتدي قميصاً أزرق', 'I wear a blue shirt'],
        ['هي ترتدي فستاناً أحمر', 'She wears a red dress'],
        ['هذا الحذاء جديد', 'These shoes are new']
      ],
      c: [
        ['She ___ a red dress.', ['wears', 'wear', 'wearing', 'worn'], 'wears', 'مع she نضيف s'],
        ['I ___ a jacket today.', ['wear', 'wears', 'wearing', 'worn'], 'wear', 'مع I نستخدم wear']
      ],
      g: {
        title: 'الفعل wear',
        body: 'wear = يرتدي. التصريف: I wear / he wears / we wear / they wear.',
        ex: [['أرتدي معطفاً', 'I wear a coat'], ['هو يرتدي قبعة', 'He wears a hat']]
      },
      tip: 'قبل الخروج، سمِّ كل قطعة ملابس ترتديها بالإنجليزية.'
    }),

    mk(12, {
      t: 'أجزاء الجسم', tEn: 'Body Parts',
      obj: ['تسمية أعضاء الجسم', 'التعبير عن الألم', 'الربط بين الحاسة والعضو'],
      w: [
        ['Head', 'رأس', '/hed/'],
        ['Hand', 'يد', '/hænd/'],
        ['Eye', 'عين', '/aɪ/'],
        ['Ear', 'أذن', '/ɪr/'],
        ['Nose', 'أنف', '/noʊz/'],
        ['Mouth', 'فم', '/maʊθ/'],
        ['Leg', 'ساق', '/leɡ/'],
        ['Foot', 'قدم', '/fʊt/']
      ],
      s: [
        ['يدي تؤلمني', 'My hand hurts'],
        ['أرى بعيني', 'I see with my eyes'],
        ['عندي ألم في الرأس', 'I have a headache']
      ],
      c: [
        ['I see with my ___.', ['eyes', 'hands', 'legs', 'ears'], 'eyes', 'نرى بالعيون'],
        ['I hear with my ___.', ['ears', 'eyes', 'nose', 'feet'], 'ears', 'نسمع بالأذنين']
      ],
      g: {
        title: 'وصف الألم',
        body: 'My + عضو + hurts = عضوي يؤلمني. أو I have a + [headache / stomachache].',
        ex: [['قدمي تؤلمني', 'My foot hurts'], ['عندي ألم معدة', 'I have a stomachache']]
      },
      tip: 'أشر إلى كل عضو وسمِّه؛ الحركة تعزز الحفظ الحركي.'
    }),

    mk(13, {
      t: 'الطقس', tEn: 'Weather',
      obj: ['وصف الطقس', 'استخدام It is', 'قراءة درجات الحرارة'],
      w: [
        ['Sunny', 'مشمس', '/ˈsʌni/'],
        ['Rainy', 'ممطر', '/ˈreɪni/'],
        ['Cold', 'بارد', '/koʊld/'],
        ['Hot', 'حار', '/hɒt/'],
        ['Windy', 'عاصف', '/ˈwɪndi/'],
        ['Cloudy', 'غائم', '/ˈklaʊdi/'],
        ['Snowy', 'مثلج', '/ˈsnoʊi/'],
        ['Weather', 'طقس', '/ˈweðər/']
      ],
      s: [
        ['الطقس حار اليوم', 'The weather is hot today'],
        ['الجو ممطر، خذ مظلة', 'It is rainy, take an umbrella'],
        ['الطقس بارد في الشتاء', 'It is cold in winter']
      ],
      c: [
        ['It is ___ today, take an umbrella.', ['rainy', 'sunny', 'hot', 'dry'], 'rainy', 'المظلة للمطر'],
        ['It is very ___ in summer.', ['hot', 'cold', 'snowy', 'icy'], 'hot', 'الصيف حار']
      ],
      g: {
        title: 'It is + وصف الطقس',
        body: 'لوصف الطقس نستخدم It is + صفة: It is hot / rainy / cold. It هنا ضمير الطقس.',
        ex: [['الجو بارد', 'It is cold'], ['الجو مشمس', 'It is sunny']]
      },
      tip: 'افتح تطبيق الطقس بالإنجليزية واقرأ التوقعات يومياً.'
    }),

    mk(14, {
      t: 'الأماكن في المدينة', tEn: 'Places in the City',
      obj: ['أسماء الأماكن', 'السؤال عن مكان', 'استخدام in the للحديث عن المكان'],
      w: [
        ['Bank', 'بنك', '/bæŋk/'],
        ['Hospital', 'مستشفى', '/ˈhɒspɪtl/'],
        ['Park', 'حديقة عامة', '/pɑːrk/'],
        ['Market', 'سوق', '/ˈmɑːrkɪt/'],
        ['School', 'مدرسة', '/skuːl/'],
        ['Mosque', 'مسجد', '/mɒsk/'],
        ['Restaurant', 'مطعم', '/ˈrestərɒnt/'],
        ['Library', 'مكتبة', '/ˈlaɪbreri/']
      ],
      s: [
        ['أين المستشفى؟', 'Where is the hospital?'],
        ['نلعب في الحديقة', 'We play in the park'],
        ['البنك بجانب المدرسة', 'The bank is next to the school']
      ],
      c: [
        ['We play football in the ___.', ['park', 'bank', 'hospital', 'library'], 'park', 'نلعب في الحديقة'],
        ['We borrow books from the ___.', ['library', 'park', 'bank', 'market'], 'library', 'الكتب من المكتبة']
      ],
      g: {
        title: 'the + اسم المكان',
        body: 'نستخدم the للتعريف: the park، the bank. عند السؤال: Where is the + اسم؟',
        ex: [['أين السوق؟', 'Where is the market?'], ['أين المطعم؟', 'Where is the restaurant?']]
      },
      tip: 'اذهب في نزهةٍ وسمِّ 10 أماكن تمر بها بالإنجليزية.'
    }),

    mk(15, {
      t: 'المهن', tEn: 'Jobs',
      obj: ['أسماء المهن', 'وصف مهنة الآخرين', 'استخدام a/an'],
      w: [
        ['Doctor', 'طبيب', '/ˈdɒktər/'],
        ['Teacher', 'معلم', '/ˈtiːtʃər/'],
        ['Driver', 'سائق', '/ˈdraɪvər/'],
        ['Engineer', 'مهندس', '/ˌendʒɪˈnɪr/'],
        ['Nurse', 'ممرض', '/nɜːrs/'],
        ['Farmer', 'مزارع', '/ˈfɑːrmər/'],
        ['Cook', 'طاهٍ', '/kʊk/'],
        ['Police officer', 'شرطي', '/pəˈliːs ˈɒfɪsər/']
      ],
      s: [
        ['أبي مهندس', 'My father is an engineer'],
        ['هي طبيبة', 'She is a doctor'],
        ['أريد أن أصبح معلماً', 'I want to be a teacher']
      ],
      c: [
        ['She is ___ engineer.', ['an', 'a', 'the', 'two'], 'an', 'an قبل صوت متحرك'],
        ['He is ___ doctor.', ['a', 'an', 'the', 'two'], 'a', 'a قبل صوت ساكن']
      ],
      g: {
        title: 'a / an',
        body: 'نستخدم a قبل الحرف الساكن: a doctor. و an قبل الحرف المتحرك (a,e,i,o,u): an engineer, an apple.',
        ex: [['مهندس', 'an engineer'], ['معلم', 'a teacher']]
      },
      tip: 'اسأل 3 أشخاص عن مهنهم بالإنجليزية: What do you do?'
    }),

    mk(16, {
      t: 'غرف البيت', tEn: 'Rooms in the House',
      obj: ['تسمية غرف البيت', 'وصف البيت', 'استخدام in the للحديث عن الغرفة'],
      w: [
        ['Kitchen', 'مطبخ', '/ˈkɪtʃɪn/'],
        ['Bedroom', 'غرفة نوم', '/ˈbedruːm/'],
        ['Bathroom', 'حمام', '/ˈbæθruːm/'],
        ['Living room', 'غرفة معيشة', '/ˈlɪvɪŋ ruːm/'],
        ['Garden', 'حديقة المنزل', '/ˈɡɑːrdn/'],
        ['Garage', 'مرآب', '/ɡəˈrɑːʒ/'],
        ['Stairs', 'سلّم', '/sterz/'],
        ['Roof', 'سقف', '/ruːf/']
      ],
      s: [
        ['المطبخ كبير', 'The kitchen is big'],
        ['أنام في غرفة النوم', 'I sleep in the bedroom'],
        ['البيت فيه ثلاث غرف', 'The house has three rooms']
      ],
      c: [
        ['I sleep in the ___.', ['bedroom', 'kitchen', 'garden', 'bathroom'], 'bedroom', 'ننام في غرفة النوم'],
        ['We cook in the ___.', ['kitchen', 'bedroom', 'garden', 'garage'], 'kitchen', 'نطبخ في المطبخ']
      ],
      g: {
        title: 'in the + غرفة',
        body: 'للحديث عن النشاط داخل الغرفة نستخدم in the: in the kitchen, in the bedroom.',
        ex: [['أطبخ في المطبخ', 'I cook in the kitchen'], ['أستحم في الحمام', 'I shower in the bathroom']]
      },
      tip: 'صف بيتك بالإنجليزية بصوت مسموع في 5 جمل.'
    }),

    mk(17, {
      t: 'الأثاث', tEn: 'Furniture',
      obj: ['أسماء قطع الأثاث', 'استخدام حروف الجر للمكان', 'وصف مواقع الأشياء'],
      w: [
        ['Chair', 'كرسي', '/tʃer/'],
        ['Desk', 'مكتب', '/desk/'],
        ['Bed', 'سرير', '/bed/'],
        ['Sofa', 'أريكة', '/ˈsoʊfə/'],
        ['Table', 'طاولة', '/ˈteɪbl/'],
        ['Lamp', 'مصباح', '/læmp/'],
        ['Shelf', 'رف', '/ʃelf/'],
        ['Door', 'باب', '/dɔːr/']
      ],
      s: [
        ['الكتاب على الطاولة', 'The book is on the table'],
        ['القطة تحت الكرسي', 'The cat is under the chair'],
        ['المصباح بجانب السرير', 'The lamp is next to the bed']
      ],
      c: [
        ['The cat is ___ the chair.', ['under', 'of', 'but', 'and'], 'under', 'under تعني تحت'],
        ['The book is ___ the table.', ['on', 'in', 'at', 'of'], 'on', 'on تعني على (سطح)']
      ],
      g: {
        title: 'حروف الجر للمكان',
        body: 'in = داخل، on = على (سطح)، under = تحت، next to = بجانب، behind = خلف، in front of = أمام.',
        ex: [['خلف الباب', 'behind the door'], ['أمام البيت', 'in front of the house']]
      },
      tip: 'ضع 3 أشياء في مواقع مختلفة وصف مواقعها بالإنجليزية.'
    }),

    mk(18, {
      t: 'الأفعال اليومية', tEn: 'Daily Verbs',
      obj: ['وصف روتين اليوم', 'استخدام goes/go', 'الترتيب الزمني للأنشطة'],
      w: [
        ['Wake up', 'يستيقظ', '/weɪk ʌp/'],
        ['Eat', 'يأكل', '/iːt/'],
        ['Work', 'يعمل', '/wɜːrk/'],
        ['Sleep', 'ينام', '/sliːp/'],
        ['Go', 'يذهب', '/ɡoʊ/'],
        ['Come', 'يأتي', '/kʌm/'],
        ['Study', 'يدرس', '/ˈstʌdi/'],
        ['Play', 'يلعب', '/pleɪ/']
      ],
      s: [
        ['أستيقظ مبكراً', 'I wake up early'],
        ['هو يذهب إلى العمل كل يوم', 'He goes to work every day'],
        ['نحن ندرس في المساء', 'We study in the evening']
      ],
      c: [
        ['He ___ to work every day.', ['goes', 'go', 'going', 'went'], 'goes', 'مع he نستخدم goes'],
        ['I ___ up at 6 AM.', ['wake', 'wakes', 'waking', 'woke'], 'wake', 'مع I نستخدم wake']
      ],
      g: {
        title: 'go / goes',
        body: 'الفعل go يصبح goes مع he/she/it. باقي الضمائر تستخدم go.',
        ex: [['هي تذهب للمدرسة', 'She goes to school'], ['هم يذهبون معاً', 'They go together']]
      },
      tip: 'اكتب روتينك اليومي بالإنجليزية في 5 جمل قبل النوم.'
    }),

    mk(19, {
      t: 'الضمائر', tEn: 'Pronouns',
      obj: ['الضمائر الشخصية', 'مطابقة الضمير بالفعل', 'الحديث عن الآخرين'],
      w: [
        ['I', 'أنا', '/aɪ/'],
        ['You', 'أنت', '/juː/'],
        ['He', 'هو', '/hiː/'],
        ['She', 'هي', '/ʃiː/'],
        ['It', 'هو/هي لغير العاقل', '/ɪt/'],
        ['We', 'نحن', '/wiː/'],
        ['They', 'هم', '/ðeɪ/'],
        ['Everyone', 'الجميع', '/ˈevriwʌn/']
      ],
      s: [
        ['هي طالبة', 'She is a student'],
        ['هم أصدقائي', 'They are my friends'],
        ['نحن في المنزل', 'We are at home']
      ],
      c: [
        ['___ am from Egypt.', ['I', 'He', 'She', 'They'], 'I', 'am تأتي مع I'],
        ['___ is my brother.', ['He', 'She', 'It', 'They'], 'He', 'He للمذكر العاقل']
      ],
      g: {
        title: 'الضمائر والفعل be',
        body: 'I am — He/She/It is — You/We/They are. الضمير يحدد صيغة be.',
        ex: [['أنا سعيد', 'I am happy'], ['هم هنا', 'They are here']]
      },
      tip: 'اكتب 5 جمل عن نفسك، و5 عن أفراد عائلتك باستخدام الضمائر.'
    }),

    mk(20, {
      t: 'أفعال الكينونة', tEn: 'Verb "to be"',
      obj: ['إتقان am/is/are', 'النفي بـ not', 'السؤال بالعكس'],
      w: [
        ['Am', 'أكون (مع I)', '/æm/'],
        ['Is', 'يكون (مع he/she/it)', '/ɪz/'],
        ['Are', 'تكون (مع you/we/they)', '/ɑːr/'],
        ['Was', 'كان', '/wɒz/'],
        ['Were', 'كانوا', '/wɜːr/'],
        ['Be', 'يكون', '/biː/'],
        ['Not', 'ليس', '/nɒt/'],
        ['Question', 'سؤال', '/ˈkwestʃən/']
      ],
      s: [
        ['نحن في المنزل', 'We are at home'],
        ['هو ليس طالباً', 'He is not a student'],
        ['هل أنت جاهز؟', 'Are you ready?']
      ],
      c: [
        ['You ___ my friend.', ['are', 'is', 'am', 'be'], 'are', 'مع you نستخدم are'],
        ['She ___ not here.', ['is', 'are', 'am', 'be'], 'is', 'مع she نستخدم is']
      ],
      g: {
        title: 'النفي والسؤال',
        body: 'النفي: ضمير + be + not (He is not). السؤال: be + ضمير؟ (Is he?).',
        ex: [['أنا لست متعباً', 'I am not tired'], ['هل هي طبيبة؟', 'Is she a doctor?']]
      },
      tip: 'اكتب 10 جمل بالكينونة؛ 5 مثبتة، 5 منفية.'
    }),

    /* ───────────── الوحدة 3: البنية (21-30) ───────────── */

    mk(21, {
      t: 'الجمع', tEn: 'Plurals',
      obj: ['قواعد الجمع النظامي', 'الجمع الشاذ', 'استخدام many مع الجمع'],
      w: [
        ['Books', 'كتب', '/bʊks/'],
        ['Cars', 'سيارات', '/kɑːrz/'],
        ['Children', 'أطفال', '/ˈtʃɪldrən/'],
        ['Men', 'رجال', '/men/'],
        ['Women', 'نساء', '/ˈwɪmɪn/'],
        ['Feet', 'أقدام', '/fiːt/'],
        ['Mice', 'فئران', '/maɪs/'],
        ['People', 'أشخاص', '/ˈpiːpl/']
      ],
      s: [
        ['لدي كتب كثيرة', 'I have many books'],
        ['الأطفال يلعبون', 'The children are playing'],
        ['رجال ونساء', 'Men and women']
      ],
      c: [
        ['The plural of child is ___.', ['children', 'childs', 'childes', 'child'], 'children', 'جمع شاذ'],
        ['The plural of man is ___.', ['men', 'mans', 'manes', 'man'], 'men', 'جمع شاذ']
      ],
      g: {
        title: 'قواعد الجمع',
        body: 'نظامي: + s (books). بعد s, sh, ch, x: + es (boxes). بعض الكلمات شاذة: child→children، man→men، foot→feet.',
        ex: [['صناديق', 'boxes'], ['نساء', 'women']]
      },
      tip: 'اكتب 10 أسماء حولك في صيغة الجمع.'
    }),

    mk(22, {
      t: 'الأسئلة الأساسية', tEn: 'Basic Questions',
      obj: ['أدوات الاستفهام', 'بناء سؤال صحيح', 'الإجابة عن الأسئلة'],
      w: [
        ['What', 'ماذا', '/wɒt/'],
        ['Where', 'أين', '/wer/'],
        ['Who', 'من', '/huː/'],
        ['When', 'متى', '/wen/'],
        ['Why', 'لماذا', '/waɪ/'],
        ['How', 'كيف', '/haʊ/'],
        ['Which', 'أي', '/wɪtʃ/'],
        ['Because', 'لأن', '/bɪˈkɒz/']
      ],
      s: [
        ['ما اسمك؟', 'What is your name?'],
        ['من هو معلمك؟', 'Who is your teacher?'],
        ['لماذا تدرس الإنجليزية؟', 'Why do you study English?']
      ],
      c: [
        ['___ is your teacher?', ['Who', 'Where', 'Why', 'When'], 'Who', 'Who للسؤال عن شخص'],
        ['___ do you live?', ['Where', 'Who', 'Why', 'When'], 'Where', 'Where للسؤال عن مكان']
      ],
      g: {
        title: 'بناء السؤال',
        body: 'أداة استفهام + be/do + فاعل؟ (What is your name?) أو (Where do you live?).',
        ex: [['متى نلتقي؟', 'When do we meet?'], ['كيف حالك؟', 'How are you?']]
      },
      tip: 'اسأل نفسك 5 أسئلة يومياً بالإنجليزية وأجب عليها.'
    }),

    mk(23, {
      t: 'التعريف بالنفس', tEn: 'Introducing Yourself',
      obj: ['التحدث عن نفسك', 'ذكر العمر والبلد والوظيفة', 'استخدام I am'],
      w: [
        ['Name', 'اسم', '/neɪm/'],
        ['Age', 'عمر', '/eɪdʒ/'],
        ['Country', 'بلد', '/ˈkʌntri/'],
        ['City', 'مدينة', '/ˈsɪti/'],
        ['Job', 'وظيفة', '/dʒɒb/'],
        ['Hobby', 'هواية', '/ˈhɒbi/'],
        ['Live', 'يعيش', '/lɪv/'],
        ['Speak', 'يتحدث', '/spiːk/']
      ],
      s: [
        ['عمري عشرون سنة', 'I am twenty years old'],
        ['أعيش في القاهرة', 'I live in Cairo'],
        ['أعمل مهندساً', 'I work as an engineer']
      ],
      c: [
        ['My ___ is Ahmed.', ['name', 'age', 'job', 'city'], 'name', 'الاسم أحمد'],
        ['I am twenty ___ old.', ['years', 'year', 'yeared', 'yearly'], 'years', 'بعد العشرين نستخدم years']
      ],
      g: {
        title: 'صيغة التعريف',
        body: 'I am + اسم/عمر/صفة. I live in + مدينة. I work as + مهنة.',
        ex: [['أنا سارة، طالبة', 'I am Sara, a student'], ['أعيش في الرياض', 'I live in Riyadh']]
      },
      tip: 'سجّل تعريفاً بنفسك مدته 30 ثانيةً وأعد الاستماع لتحسين النطق.'
    }),

    mk(24, {
      t: 'الدول والجنسيات', tEn: 'Countries & Nationalities',
      obj: ['أسماء دول وجنسيات', 'استخدام I am from', 'وصف جنسية شخص'],
      w: [
        ['Egypt', 'مصر', '/ˈiːdʒɪpt/'],
        ['Saudi Arabia', 'السعودية', '/ˌsaʊdi əˈreɪbiə/'],
        ['Egyptian', 'مصري', '/ɪˈdʒɪpʃn/'],
        ['Saudi', 'سعودي', '/ˈsaʊdi/'],
        ['America', 'أمريكا', '/əˈmerɪkə/'],
        ['American', 'أمريكي', '/əˈmerɪkən/'],
        ['France', 'فرنسا', '/fræns/'],
        ['French', 'فرنسي', '/frentʃ/']
      ],
      s: [
        ['أنا من مصر', 'I am from Egypt'],
        ['هو مصري', 'He is Egyptian'],
        ['هم من السعودية', 'They are from Saudi Arabia']
      ],
      c: [
        ['He is from Egypt. He is ___.', ['Egyptian', 'Egypt', 'Egyptians', 'Egyptic'], 'Egyptian', 'الجنسية صفة'],
        ['She is from France. She is ___.', ['French', 'France', 'Frenches', 'Franc'], 'French', 'الجنسية مشتقة من البلد']
      ],
      g: {
        title: 'البلد مقابل الجنسية',
        body: 'البلد اسم (Egypt). الجنسية صفة (Egyptian). نستخدم: I am from + بلد / I am + جنسية.',
        ex: [['أنا من أمريكا، أنا أمريكي', 'I am from America, I am American'], ['هي من السعودية', 'She is from Saudi Arabia']]
      },
      tip: 'اكتب قائمة بـ 10 دول وجنسياتٍ وحاول استخدام كل واحدة في جملة.'
    }),

    mk(25, {
      t: 'الهاتف', tEn: 'Phone',
      obj: ['مفردات الهاتف', 'طلب استخدام الهاتف بأدب', 'صيغة الأمر بالمصدر'],
      w: [
        ['Phone', 'هاتف', '/foʊn/'],
        ['Call', 'اتصال', '/kɔːl/'],
        ['Message', 'رسالة', '/ˈmesɪdʒ/'],
        ['Number', 'رقم', '/ˈnʌmbər/'],
        ['Answer', 'يجيب', '/ˈænsər/'],
        ['Ring', 'يرن', '/rɪŋ/'],
        ['Text', 'رسالة نصية', '/tekst/'],
        ['Voicemail', 'بريد صوتي', '/ˈvɔɪsmeɪl/']
      ],
      s: [
        ['هل يمكنني استخدام هاتفك؟', 'Can I use your phone?'],
        ['من فضلك اتصل بي غداً', 'Please call me tomorrow'],
        ['هاتفي يرن', 'My phone is ringing']
      ],
      c: [
        ['Please ___ me tomorrow.', ['call', 'calls', 'calling', 'called'], 'call', 'أمر بصيغة المصدر'],
        ['My phone is ___.', ['ringing', 'rings', 'rang', 'ring'], 'ringing', 'is + ing للحالة المستمرة']
      ],
      g: {
        title: 'الأمر المهذب',
        body: 'Please + فعل مصدر = أمر مهذب: Please call me. للطلب: Can I + فعل؟',
        ex: [['من فضلك اتصل بأمي', 'Please call my mother'], ['هل يمكنني إرسال رسالة؟', 'Can I send a message?']]
      },
      tip: 'سجّل رسالةً صوتيةً بالإنجليزية تعرّف فيها بنفسك.'
    }),

    mk(26, {
      t: 'الأرقام الكبيرة', tEn: 'Large Numbers',
      obj: ['مئة، ألف، مليون', 'تركيب الأعداد الكبيرة', 'قراءة الأسعار'],
      w: [
        ['Ten', 'عشرة', '/ten/'],
        ['Hundred', 'مئة', '/ˈhʌndrəd/'],
        ['Thousand', 'ألف', '/ˈθaʊznd/'],
        ['Million', 'مليون', '/ˈmɪljən/'],
        ['Billion', 'مليار', '/ˈbɪljən/'],
        ['Half', 'نصف', '/hæf/'],
        ['Quarter', 'ربع', '/ˈkwɔːrtər/'],
        ['Amount', 'مبلغ', '/əˈmaʊnt/']
      ],
      s: [
        ['لدي ألف كتاب', 'I have one thousand books'],
        ['هذا يكلف مليون دولار', 'This costs one million dollars'],
        ['مئة زائد مئة يساوي مئتين', 'One hundred plus one hundred is two hundred']
      ],
      c: [
        ['One hundred plus one hundred is two ___.', ['hundred', 'hundreds', 'hundreded', 'hundredth'], 'hundred', 'بعد الرقم لا نضيف s'],
        ['One thousand = ___ hundred.', ['ten', 'one', 'hundred', 'thousand'], 'ten', 'الألف = عشرة مئات']
      ],
      g: {
        title: 'الأعداد الكبيرة',
        body: 'hundred/thousand/million لا تُجمع بعد الرقم: two hundred، three thousand. لكن hundreds (بمعنى مئات) تُجمع عند عدم التحديد.',
        ex: [['ألفا شخص', 'two thousand people'], ['مئات الأشخاص', 'hundreds of people']]
      },
      tip: 'اقرأ أسعار أشياء في السوق بالإنجليزية يومياً.'
    }),

    mk(27, {
      t: 'الفواكه', tEn: 'Fruits',
      obj: ['أسماء الفواكه', 'التعبير عن التفضيل', 'استخدام like/likes'],
      w: [
        ['Apple', 'تفاحة', '/ˈæpl/'],
        ['Banana', 'موز', '/bəˈnænə/'],
        ['Orange', 'برتقال', '/ˈɒrɪndʒ/'],
        ['Grapes', 'عنب', '/ɡreɪps/'],
        ['Strawberry', 'فراولة', '/ˈstrɔːberi/'],
        ['Watermelon', 'بطيخ', '/ˈwɔːtərmelən/'],
        ['Lemon', 'ليمون', '/ˈlemən/'],
        ['Mango', 'مانجو', '/ˈmæŋɡoʊ/']
      ],
      s: [
        ['أحب الموز', 'I like bananas'],
        ['هي تحب التفاح', 'She likes apples'],
        ['الفواكه صحية', 'Fruits are healthy']
      ],
      c: [
        ['She ___ apples.', ['likes', 'like', 'liking', 'liked'], 'likes', 'مع she نضيف s'],
        ['I ___ bananas.', ['like', 'likes', 'liking', 'liked'], 'like', 'مع I نستخدم like']
      ],
      g: {
        title: 'الفعل like',
        body: 'like = يحب. I like / he likes / she likes / they like.',
        ex: [['أحب البرتقال', 'I like oranges'], ['هو يحب العنب', 'He likes grapes']]
      },
      tip: 'اشترِ 3 فواكه وسمّها بالإنجليزية بصوت عالٍ.'
    }),

    mk(28, {
      t: 'الخضروات', tEn: 'Vegetables',
      obj: ['أسماء الخضروات', 'جمع الأسماء المنتهية بـ o', 'التسوق للخضروات'],
      w: [
        ['Tomato', 'طماطم', '/təˈmeɪtoʊ/'],
        ['Potato', 'بطاطس', '/pəˈteɪtoʊ/'],
        ['Carrot', 'جزر', '/ˈkærət/'],
        ['Onion', 'بصل', '/ˈʌnjən/'],
        ['Cucumber', 'خيار', '/ˈkjuːkʌmbər/'],
        ['Lettuce', 'خس', '/ˈletɪs/'],
        ['Pepper', 'فلفل', '/ˈpepər/'],
        ['Garlic', 'ثوم', '/ˈɡɑːrlɪk/']
      ],
      s: [
        ['أريد طماطم', 'I want tomatoes'],
        ['نحتاج بصلتين', 'We need two onions'],
        ['الخضروات طازجة', 'The vegetables are fresh']
      ],
      c: [
        ['We need two ___.', ['tomatoes', 'tomato', 'tomatos', 'tomatoies'], 'tomatoes', 'جمع tomato = tomatoes'],
        ['I want three ___.', ['potatoes', 'potatos', 'potato', 'potatose'], 'potatoes', 'جمع potato = potatoes']
      ],
      g: {
        title: 'جمع المنتهي بـ o',
        body: 'بعض الكلمات المنتهية بـ o تأخذ es: tomato→tomatoes، potato→potatoes، hero→heroes.',
        ex: [['طماطم كثيرة', 'many tomatoes'], ['بطاطس', 'potatoes']]
      },
      tip: 'اكتب قائمة تسوقٍ بالإنجليزية واشترِ حسبها.'
    }),

    mk(29, {
      t: 'المشروبات', tEn: 'Drinks',
      obj: ['أسماء المشروبات', 'طلب مشروب بأدب', 'استخدام would like'],
      w: [
        ['Tea', 'شاي', '/tiː/'],
        ['Juice', 'عصير', '/dʒuːs/'],
        ['Milk', 'حليب', '/mɪlk/'],
        ['Coffee', 'قهوة', '/ˈkɒfi/'],
        ['Water', 'ماء', '/ˈwɔːtər/'],
        ['Soda', 'مشروب غازي', '/ˈsoʊdə/'],
        ['Hot chocolate', 'شوكولاتة ساخنة', '/hɒt ˈtʃɒklət/'],
        ['Smoothie', 'عصير مخفوق', '/ˈsmuːði/']
      ],
      s: [
        ['أشرب الشاي كل صباح', 'I drink tea every morning'],
        ['هل ترغب في بعض العصير؟', 'Would you like some juice?'],
        ['أريد كوب ماء', 'I want a glass of water']
      ],
      c: [
        ['Would you like some ___?', ['tea', 'shirt', 'hat', 'shoe'], 'tea', 'نشرب الشاي'],
        ['I ___ coffee every morning.', ['drink', 'drinks', 'drinking', 'drank'], 'drink', 'مع I نستخدم drink']
      ],
      g: {
        title: 'some في الطلب',
        body: 'نستخدم some في الطلبات والعروض: Would you like some tea? — Can I have some water?',
        ex: [['هل تريد بعض القهوة؟', 'Would you like some coffee?'], ['أريد بعض الماء', 'I want some water']]
      },
      tip: 'اطلب مشروبك المفضل بالإنجليزية في المقهى مرةً واحدةً أسبوعياً.'
    }),

    mk(30, {
      t: 'المدرسة', tEn: 'School',
      obj: ['مفردات المدرسة', 'استخدام are مع الجمع', 'وصف الفصل'],
      w: [
        ['School', 'مدرسة', '/skuːl/'],
        ['Student', 'طالب', '/ˈstjuːdənt/'],
        ['Book', 'كتاب', '/bʊk/'],
        ['Pencil', 'قلم رصاص', '/ˈpensl/'],
        ['Teacher', 'معلم', '/ˈtiːtʃər/'],
        ['Classroom', 'فصل دراسي', '/ˈklæsruːm/'],
        ['Homework', 'واجب', '/ˈhoʊmwɜːrk/'],
        ['Exam', 'امتحان', '/ɪɡˈzæm/']
      ],
      s: [
        ['أنا أذهب إلى المدرسة', 'I go to school'],
        ['الطلاب في الفصل', 'The students are in the classroom'],
        ['لدي واجب اليوم', 'I have homework today']
      ],
      c: [
        ['The students ___ in the classroom.', ['are', 'is', 'am', 'be'], 'are', 'الجمع مع are'],
        ['I go ___ school every day.', ['to', 'at', 'in', 'of'], 'to', 'go to + مكان']
      ],
      g: {
        title: 'go to + مكان',
        body: 'نستخدم go to للذهاب إلى مكان: go to school, go to work. استثناء: go home (بدون to).',
        ex: [['أذهب إلى العمل', 'I go to work'], ['أذهب إلى المنزل', 'I go home']]
      },
      tip: 'ضع ملصقاتٍ بالإنجليزية على أدواتك الدراسية.'
    })

    // ▶ ستُضاف الدروس 31–100 تلقائياً من الصيغة المضغوطة أدناه
  ];

  /* ═══════════════════════════════════════════════════════════════════
     دروس 31–100 — صيغة مضغوطة محسّنة
     الحقول (7) مفصولة بـ | :
       العنوان | tEn | كلمة=معنى=ipa;... | ar=en;... | q;o1;o2;o3;o4;ans;exp~... | gTitle | gBody
     ═══════════════════════════════════════════════════════════════════ */
  const D = `
الأشكال|Shapes|Circle=دائرة=/ˈsɜːrkl/;Square=مربع=/skwer/;Triangle=مثلث=/ˈtraɪæŋɡl/;Rectangle=مستطيل=/ˈrektæŋɡl/;Line=خط=/laɪn/;Oval=بيضاوي=/ˈoʊvl/|المثلث له ثلاثة أضلاع=A triangle has three sides;الدائرة مستديرة=A circle is round|A ___ has three sides.;triangle;circle;line;oval;triangle;المثلث ثلاثة أضلاع~A ___ is round.;circle;square;line;oval;circle;الدائرة مستديرة|أشكال هندسية|نستخدم a/an قبل الأشكال: a circle, a square
الاتجاهات|Directions|Left=يسار=/left/;Right=يمين=/raɪt/;Straight=مستقيم=/streɪt/;Near=قريب=/nɪr/;Far=بعيد=/fɑːr/;Opposite=مقابل=/ˈɒpəzɪt/|اذهب يميناً=Turn right;البنك قريب=The bank is near|Turn ___ at the light.;left;near;big;far;left;left تعني يسار~The bank is ___.;near;far;left;right;near;قريب منك|اتجاهات|نستخدم: go straight، turn left/right، next to
حروف الجر|Prepositions|In=في=/ɪn/;On=على=/ɒn/;Under=تحت=/ˈʌndər/;Behind=خلف=/bɪˈhaɪnd/;Between=بين=/bɪˈtwiːn/;In front of=أمام=/ɪn frʌnt ɒv/|الكتاب في الحقيبة=The book is in the bag;القطة تحت الكرسي=The cat is under the chair|The book is ___ the bag.;in;on;under;behind;in;in للداخل~The cat is ___ the chair.;under;on;in;behind;under;under تعني تحت|حروف الجر للمكان|in داخل، on على، under تحت، behind خلف
الصفات|Adjectives|Big=كبير=/bɪɡ/;Small=صغير=/smɔːl/;Tall=طويل=/tɔːl/;Short=قصير=/ʃɔːrt/;Wide=واسع=/waɪd/;Narrow=ضيق=/ˈnæroʊ/|المنزل كبير=The house is big;هي طويلة=She is tall|The elephant is ___.;big;small;short;tall;big;الفيل كبير~This street is very ___.;narrow;wide;big;short;narrow;ضيق|موضع الصفة|الصفة تسبق الاسم: a big house
الصفات المعاكسة|Opposites|Old=قديم=/oʊld/;New=جديد=/njuː/;Young=شاب=/jʌŋ/;Fast=سريع=/fæst/;Slow=بطيء=/sloʊ/;Strong=قوي=/strɒŋ/|سيارتي جديدة=My car is new;الأرنب سريع=A rabbit is fast|A rabbit is ___.;fast;slow;cold;new;fast;الأرنب سريع~This car is very ___.;slow;fast;new;old;slow;بطيء|الأضداد|تعلم الصفات مع أضدادها يضاعف الحصيلة
المشاعر|Emotions|Happy=سعيد=/ˈhæpi/;Sad=حزين=/sæd/;Angry=غاضب=/ˈæŋɡri/;Tired=متعب=/ˈtaɪərd/;Excited=متحمس=/ɪkˈsaɪtɪd/;Scared=خائف=/skerd/|أنا سعيد اليوم=I am happy today;هي حزينة=She is sad|I want to sleep. I am ___.;tired;fast;green;sad;tired;متعب يريد النوم~She has a gift. She is ___.;excited;sad;tired;old;excited;متحمس|المشاعر|نستخدم I am + صفة للمشاعر
أبواب ونوافذ|Doors & Windows|Door=باب=/dɔːr/;Window=نافذة=/ˈwɪndoʊ/;Key=مفتاح=/kiː/;Wall=جدار=/wɒl/;Roof=سقف=/ruːf/;Floor=أرضية=/flɔːr/|افتح الباب=Open the door;النافذة مفتوحة=The window is open|I open the ___ with a key.;door;wall;sofa;roof;door;نفتح الباب بالمفتاح~The window is on the ___.;wall;floor;door;roof;wall;النافذة على الجدار|البيت|door, window, wall, roof, floor
النظافة|Hygiene|Soap=صابون=/soʊp/;Towel=منشفة=/ˈtaʊəl/;Shower=دش=/ˈʃaʊər/;Toothbrush=فرشاة أسنان=/ˈtuːθbrʌʃ/;Toothpaste=معجون أسنان=/ˈtuːθpeɪst/;Comb=مشط=/koʊm/|أغسل يدي بالصابون=I wash my hands with soap;أستحم كل صباح=I shower every morning|I brush my teeth with a ___.;toothbrush;towel;soap;comb;toothbrush;فرشاة الأسنان~I wash my hands with ___.;soap;comb;shower;towel;soap;نغسل بالصابون|النظافة|أدوات النظافة اليومية
أدوات المطبخ|Kitchen Tools|Spoon=ملعقة=/spuːn/;Fork=شوكة=/fɔːrk/;Knife=سكين=/naɪf/;Plate=صحن=/pleɪt/;Cup=كوب=/kʌp/;Bowl=وعاء=/boʊl/|أريد ملعقة=I want a spoon;الطبق على الطاولة=The plate is on the table|We eat soup with a ___.;spoon;knife;plate;cup;spoon;الحساء بالملعقة~I drink water from a ___.;cup;plate;knife;fork;cup;نشرب من الكوب|المطبخ|أدوات المائدة
وجبات اليوم|Meals|Breakfast=فطور=/ˈbrekfəst/;Lunch=غداء=/lʌntʃ/;Dinner=عشاء=/ˈdɪnər/;Snack=وجبة خفيفة=/snæk/;Morning=صباح=/ˈmɔːrnɪŋ/;Evening=مساء=/ˈiːvnɪŋ/|أتناول الفطور في الصباح=I eat breakfast in the morning;نأكل العشاء مساءً=We eat dinner in the evening|We eat ___ at night.;dinner;breakfast;lunch;snack;dinner;العشاء مساءً~I eat ___ in the morning.;breakfast;dinner;lunch;snack;breakfast;الفطور صباحاً|الوجبات|breakfast صباحاً، lunch ظهراً، dinner مساءً
الحلويات|Sweets|Cake=كعكة=/keɪk/;Chocolate=شوكولاتة=/ˈtʃɒklət/;Ice cream=آيس كريم=/aɪs kriːm/;Sugar=سكر=/ˈʃʊɡər/;Honey=عسل=/ˈhʌni/;Cookie=بسكويت=/ˈkʊki/|أحب الشوكولاتة=I love chocolate;الكعكة لذيذة=The cake is delicious|Add some ___ to my tea.;sugar;chair;door;cake;sugar;السكر للشاي~I love ___.;chocolate;door;plate;salt;chocolate;الشوكولاتة حلوة|الحلويات|أسماء الحلويات الشائعة
الأجبان والتوابل|Spices|Salt=ملح=/sɔːlt/;Pepper=فلفل=/ˈpepər/;Oil=زيت=/ɔɪl/;Cheese=جبن=/tʃiːz/;Butter=زبدة=/ˈbʌtər/;Vinegar=خل=/ˈvɪnɪɡər/|الحساء يحتاج ملحاً=The soup needs salt;الجبن لذيذ=The cheese is delicious|Cheese is made from ___.;milk;rice;tea;salt;milk;الجبن من الحليب~Add some ___ to the salad.;oil;spoon;plate;knife;oil;الزيت للسلطة|التوابل|أسماء توابل ومكونات
المال|Money|Money=مال=/ˈmʌni/;Cash=نقد=/kæʃ/;Coin=عملة معدنية=/kɔɪn/;Wallet=محفظة=/ˈwɒlɪt/;Price=سعر=/praɪs/;Change=فكة=/tʃeɪndʒ/|أين محفظتي=Where is my wallet;السعر مرتفع=The price is high|I put money in my ___.;wallet;shoe;hat;cup;wallet;المال في المحفظة~The ___ of this shirt is low.;price;coin;cash;change;price;السعر|المال|مفردات التعامل النقدي
التسوق|Shopping|Shop=متجر=/ʃɒp/;Sale=تخفيضات=/seɪl/;Cheap=رخيص=/tʃiːp/;Expensive=غالٍ=/ɪkˈspensɪv/;Size=مقاس=/saɪz/;Receipt=إيصال=/rɪˈsiːt/|هذا غالٍ جداً=This is very expensive;أريد مقاساً أكبر=I want a bigger size|The shirt is only five dollars. It is ___.;cheap;expensive;tall;big;cheap;خمسة دولارات رخيص~This watch costs one thousand dollars. It is ___.;expensive;cheap;small;old;expensive;غالٍ|التسوق|مفردات التعامل مع البائع
ألوان أخرى|More Colors|Yellow=أصفر=/ˈjeloʊ/;White=أبيض=/waɪt/;Pink=وردي=/pɪŋk/;Brown=بني=/braʊn/;Gray=رمادي=/ɡreɪ/;Purple=بنفسجي=/ˈpɜːrpl/|القطة بيضاء=The cat is white;السماء رمادية=The sky is gray|Milk is ___.;white;black;green;pink;white;الحليب أبيض~An orange is ___.;orange;white;brown;gray;orange;البرتقال برتقالي|الألوان|ألوان إضافية
الطبيعة|Nature|Tree=شجرة=/triː/;Flower=زهرة=/ˈflaʊər/;River=نهر=/ˈrɪvər/;Mountain=جبل=/ˈmaʊntən/;Sea=بحر=/siː/;Sky=سماء=/skaɪ/|الجبل عالٍ=The mountain is high;النهر طويل=The river is long|A ___ has water.;river;mountain;flower;sky;river;النهر فيه ماء~We see the ___ above us.;sky;river;tree;flower;sky;السماء فوقنا|الطبيعة|مفردات طبيعية
السماء|Sky|Sun=شمس=/sʌn/;Moon=قمر=/muːn/;Star=نجمة=/stɑːr/;Cloud=سحابة=/klaʊd/;Sky=سماء=/skaɪ/;Rainbow=قوس قزح=/ˈreɪnboʊ/|القمر جميل=The moon is beautiful;الشمس مشرقة=The sun is bright|We see the sun during the ___.;day;night;moon;star;day;الشمس نهاراً~We see the ___ at night.;moon;sun;cloud;rainbow;moon;القمر ليلاً|السماء|الأجرام السماوية
حيوانات المزرعة|Farm Animals|Horse=حصان=/hɔːrs/;Cow=بقرة=/kaʊ/;Sheep=خروف=/ʃiːp/;Lion=أسد=/ˈlaɪən/;Goat=ماعز=/ɡoʊt/;Duck=بطة=/dʌk/|الأسد قوي=The lion is strong;البقرة تعطينا الحليب=A cow gives us milk|A cow gives us ___.;milk;wool;eggs;meat;milk;البقرة تعطي الحليب~A ___ gives us wool.;sheep;cow;horse;lion;sheep;الخروف يعطي الصوف|حيوانات المزرعة|حيوانات ومنتجاتها
الطيور والحشرات|Birds & Insects|Duck=بطة=/dʌk/;Chicken=دجاجة=/ˈtʃɪkɪn/;Bee=نحلة=/biː/;Butterfly=فراشة=/ˈbʌtərflaɪ/;Ant=نملة=/ænt/;Spider=عنكبوت=/ˈspaɪdər/|النحلة تصنع العسل=The bee makes honey;الدجاجة تعطينا البيض=A chicken gives us eggs|A chicken gives us ___.;eggs;milk;wool;honey;eggs;الدجاجة تعطي البيض~A bee makes ___.;honey;milk;eggs;wool;honey;النحلة تصنع العسل|الطيور والحشرات|مفردات الحشرات والطيور
الرياضة|Sports|Football=كرة القدم=/ˈfʊtbɔːl/;Swimming=سباحة=/ˈswɪmɪŋ/;Running=ركض=/ˈrʌnɪŋ/;Tennis=تنس=/ˈtenɪs/;Basketball=كرة سلة=/ˈbæskɪtbɔːl/;Cycling=دراجة=/ˈsaɪklɪŋ/|أحب كرة القدم=I like football;هو يلعب التنس=He plays tennis|He ___ football every Friday.;plays;play;playing;played;plays;مع he نضيف s~I ___ swimming in summer.;like;likes;liking;liked;like;مع I نستخدم like|الرياضة|أسماء رياضات وplays
الهوايات|Hobbies|Reading=قراءة=/ˈriːdɪŋ/;Music=موسيقى=/ˈmjuːzɪk/;Painting=رسم=/ˈpeɪntɪŋ/;Cooking=طبخ=/ˈkʊkɪŋ/;Writing=كتابة=/ˈraɪtɪŋ/;Singing=غناء=/ˈsɪŋɪŋ/|هوايتي القراءة=My hobby is reading;أحب الرسم=I like painting|I like ___ books.;reading;read;reads;reader;reading;بعد like نستخدم ing~My hobby is ___. I paint every day.;painting;paint;painted;paints;painting;الرسم painting|الهوايات|أسماء هوايات بصيغة ing
الترفيه|Entertainment|Game=لعبة=/ɡeɪm/;Movie=فيلم=/ˈmuːvi/;Song=أغنية=/sɒŋ/;Party=حفلة=/ˈpɑːrti/;Theater=مسرح=/ˈθiːətər/;Concert=حفل موسيقي=/ˈkɒnsərt/|نشاهد فيلماً الليلة=We watch a movie tonight;الحفلة رائعة=The party is great|We ___ a movie tonight.;watch;watches;watching;watched;watch;مع we نستخدم watch~The ___ is fun.;party;door;spoon;moon;party;الحفلة ممتعة|الترفيه|أسماء أنشطة ترفيهية
وسائل النقل|Transport|Car=سيارة=/kɑːr/;Bus=حافلة=/bʌs/;Train=قطار=/treɪn/;Bicycle=دراجة=/ˈbaɪsɪkl/;Plane=طائرة=/pleɪn/;Boat=قارب=/boʊt/|أذهب بالحافلة=I go by bus;القطار سريع=The train is fast|I go to school ___ bus.;by;in;at;on;by;by bus بالحافلة~A ___ flies in the sky.;plane;car;bicycle;boat;plane;الطائرة تطير|النقل|by + وسيلة نقل
الشارع|Street|Street=شارع=/striːt/;Bridge=جسر=/brɪdʒ/;Corner=زاوية=/ˈkɔːrnər/;Traffic=مرور=/ˈtræfɪk/;Sidewalk=رصيف=/ˈsaɪdwɔːk/;Crosswalk=معبر=/ˈkrɒswɔːk/|هناك مرور كثير=There is a lot of traffic;الشارع مزدحم=The street is busy|Cross the ___ carefully.;street;moon;soup;bridge;street;نعبر الشارع~The car is on the ___.;bridge;sky;spoon;bee;bridge;الجسر طريق فوق الماء|الشارع|مفردات حركة المرور
الفندق|Hotel|Hotel=فندق=/hoʊˈtel/;Room=غرفة=/ruːm/;Reservation=حجز=/ˌrezərˈveɪʃn/;Reception=استقبال=/rɪˈsepʃn/;Key=مفتاح=/kiː/;Lobby=بهو=/ˈlɒbi/|لدي حجز=I have a reservation;الغرفة نظيفة=The room is clean|I have a ___ at the hotel.;reservation;spoon;cloud;key;reservation;حجز في الفندق~I pick up my room ___ at reception.;key;bed;door;wall;key;المفتاح من الاستقبال|الفندق|مفردات الحجز والإقامة
الصيدلية|Pharmacy|Medicine=دواء=/ˈmedɪsn/;Pharmacy=صيدلية=/ˈfɑːrməsi/;Fever=حمى=/ˈfiːvər/;Pain=ألم=/peɪn/;Pill=حبة دواء=/pɪl/;Prescription=وصفة طبية=/prɪˈskrɪpʃn/|أحتاج دواءً=I need medicine;عندي حمى=I have a fever|I have a ___ and I feel hot.;fever;bridge;sofa;key;fever;الحمى حرارة~I need a doctor's ___ for this medicine.;prescription;key;spoon;flower;prescription;وصفة طبية|الصيدلية|مفردات طبية أساسية
عند الطبيب|At the Doctor|Appointment=موعد=/əˈpɔɪntmənt/;Cough=سعال=/kɒf/;Headache=صداع=/ˈhedeɪk/;Healthy=صحي=/ˈhelθi/;Pill=حبة=/pɪl/;Sick=مريض=/sɪk/|عندي صداع=I have a headache;أنا مريض=I am sick|I have a ___. I need a pill.;headache;bridge;cheap;flower;headache;الصداع يحتاج دواء~She is not sick. She is ___.;healthy;sick;tired;old;healthy;سليمة معافاة|عند الطبيب|مفردات الزيارة الطبية
المكتب|Office|Office=مكتب عمل=/ˈɒfɪs/;Boss=مدير=/bɒs/;Salary=راتب=/ˈsæləri/;Email=بريد إلكتروني=/ˈiːmeɪl/;Meeting=اجتماع=/ˈmiːtɪŋ/;Report=تقرير=/rɪˈpɔːrt/|أرسل بريداً إلكترونياً=I send an email;المدير مشغول=The boss is busy|He works in an ___.;office;river;song;tree;office;يعمل في مكتب~I have a ___ with my boss today.;meeting;movie;meal;party;meeting;اجتماع عمل|المكتب|مفردات بيئة العمل
القرطاسية|Stationery|Pen=قلم حبر=/pen/;Paper=ورق=/ˈpeɪpər/;Notebook=دفتر=/ˈnoʊtbʊk/;Ruler=مسطرة=/ˈruːlər/;Eraser=ممحاة=/ɪˈreɪzər/;Scissors=مقص=/ˈsɪzərz/|أحتاج قلماً=I need a pen;الورقة بيضاء=The paper is white|I write on ___.;paper;water;soup;moon;paper;نكتب على الورق~I cut paper with ___.;scissors;ruler;eraser;pen;scissors;المقص للقطع|القرطاسية|أدوات الكتابة
الحاسوب|Computer|Computer=حاسوب=/kəmˈpjuːtər/;Screen=شاشة=/skriːn/;Keyboard=لوحة مفاتيح=/ˈkiːbɔːrd/;Internet=إنترنت=/ˈɪntərnet/;Mouse=فأرة=/maʊs/;Password=كلمة مرور=/ˈpæswɜːrd/|أستخدم الحاسوب=I use a computer;الإنترنت سريع=The internet is fast|I type on the ___.;keyboard;mountain;cloud;screen;keyboard;نكتب بلوحة المفاتيح~I enter my ___ to log in.;password;mouse;screen;keyboard;password;كلمة المرور|الحاسوب|مفردات التقنية
الأسرة الممتدة|Extended Family|Grandfather=جد=/ˈɡrænfɑːðər/;Grandmother=جدة=/ˈɡrænmʌðər/;Uncle=عم/خال=/ˈʌŋkl/;Aunt=عمة/خالة=/ænt/;Cousin=ابن عم/خال=/ˈkʌzn/;Nephew=ابن أخ=/ˈnefjuː/|جدي كبير في السن=My grandfather is old;عمي طيب=My uncle is kind|My father's brother is my ___.;uncle;aunt;sister;cousin;uncle;أخو الأب عم~My aunt's son is my ___.;cousin;brother;uncle;nephew;cousin;ابن العمة|الأسرة الممتدة|أقارب من الدرجة الثانية
الأصدقاء والأطفال|Friends & Kids|Friend=صديق=/frend/;Baby=طفل رضيع=/ˈbeɪbi/;Boy=ولد=/bɔɪ/;Girl=بنت=/ɡɜːrl/;Man=رجل=/mæn/;Woman=امرأة=/ˈwʊmən/|هي صديقتي=She is my friend;الطفل يضحك=The baby is laughing|A young female child is a ___.;girl;boy;baby;woman;girl;girl بنت~An adult male is a ___.;man;boy;girl;woman;man;رجل بالغ|الأشخاص|مفردات وصف الأشخاص
المجاملات|Politeness|Welcome=أهلاً بك=/ˈwelkəm/;Sorry=آسف=/ˈsɒri/;Excuse me=عذراً=/ɪkˈskjuːz miː/;Congratulations=مبروك=/kənˌɡrætʃuˈleɪʃnz/;Thank you=شكراً=/θæŋk juː/;You're welcome=على الرحب=/jʊər ˈwelkəm/|آسف للتأخر=Sorry I am late;مبروك النجاح=Congratulations on your success|When you are wrong say ___.;sorry;welcome;goodbye;hello;sorry;نعتذر عند الخطأ~After "thank you" you say ___.;you're welcome;sorry;hello;goodbye;you're welcome;رد المجاملة|المجاملات|صيغ التأدب الأساسية
الأوامر البسيطة|Commands|Open=افتح=/ˈoʊpən/;Close=أغلق=/kloʊz/;Stand=قف=/stænd/;Sit=اجلس=/sɪt/;Come=تعال=/kʌm/;Go=اذهب=/ɡoʊ/|اجلس من فضلك=Please sit down;افتح الكتاب=Open the book|___ the door, please. It is cold.;Close;Eat;Sit;Open;Close;نغلق الباب في البرد~Please ___ down on the chair.;sit;stand;open;close;sit;نجلس على الكرسي|الأوامر|الأمر بالفعل المجرد
أفعال شائعة ١|Common Verbs 1|Go=يذهب=/ɡoʊ/;Come=يأتي=/kʌm/;Give=يعطي=/ɡɪv/;Take=يأخذ=/teɪk/;Put=يضع=/pʊt/;Get=يحصل=/ɡet/|آخذ الكتاب=I take the book;تعال إلى هنا=Come here|Please ___ me the pen.;give;gives;giving;gave;give;بعد please المصدر~I ___ the bus to school.;take;give;put;get;take;نأخذ الحافلة|أفعال شائعة|أفعال الحركة والأخذ
أفعال شائعة ٢|Common Verbs 2|Read=يقرأ=/riːd/;Write=يكتب=/raɪt/;Listen=يستمع=/ˈlɪsn/;Speak=يتحدث=/spiːk/;Watch=يشاهد=/wɒtʃ/;Hear=يسمع=/hɪr/|أتحدث الإنجليزية=I speak English;أستمع للموسيقى=I listen to music|We ___ to music.;listen;listens;listening;listened;listen;مع we نستخدم listen~She ___ English every day.;speaks;speak;speaking;spoke;speaks;مع she نضيف s|أفعال التواصل|read/write/listen/speak
أفعال شائعة ٣|Common Verbs 3|Buy=يشتري=/baɪ/;Sell=يبيع=/sel/;Cook=يطبخ=/kʊk/;Clean=ينظف=/kliːn/;Wash=يغسل=/wɒʃ/;Fix=يصلح=/fɪks/|أنظف غرفتي=I clean my room;أطبخ العشاء=I cook dinner|She ___ dinner every day.;cooks;cook;cooking;cooked;cooks;مع she نضيف s~I ___ my hands before eating.;wash;washing;washes;washed;wash;مع I نستخدم wash|أفعال يومية|أفعال المهام المنزلية
المضارع المستمر|Present Continuous|Now=الآن=/naʊ/;Today=اليوم=/təˈdeɪ/;Always=دائماً=/ˈɔːlweɪz/;Often=غالباً=/ˈɒfn/;Sometimes=أحياناً=/ˈsʌmtaɪmz/;Never=أبداً=/ˈnevər/|أنا آكل الآن=I am eating now;هي تقرأ الآن=She is reading now|He is ___ a book now.;reading;reads;read;reader;reading;is + ing~I ___ eating now.;am;is;are;be;am;مع I نستخدم am|المضارع المستمر|am/is/are + فعل + ing
الماضي البسيط|Simple Past|Yesterday=أمس=/ˈjestərdeɪ/;Ago=منذ=/əˈɡoʊ/;Last week=الأسبوع الماضي=/læst wiːk/;Before=قبل=/bɪˈfɔːr/;Last night=الليلة الماضية=/læst naɪt/;Last year=العام الماضي=/læst jɪr/|ذهبت إلى السوق أمس=I went to the market yesterday;هي درست أمس=She studied yesterday|I ___ to school yesterday.;went;go;going;gone;went;ماضي go = went~She ___ TV last night.;watched;watch;watching;watches;watched;ماضي watch = watched|الماضي البسيط|أفعال منتظمة +ed، شاذة تُحفظ
المستقبل|Future|Tomorrow=غداً=/təˈmɒroʊ/;Soon=قريباً=/suːn/;Next week=الأسبوع القادم=/nekst wiːk/;Later=لاحقاً=/ˈleɪtər/;Tonight=الليلة=/təˈnaɪt/;Soon after=بعد قليل=/suːn ˈæftər/|سأسافر غداً=I will travel tomorrow;سنتصل بك لاحقاً=We will call you later|I ___ call you later.;will;did;was;am;will;will للمستقبل~She ___ come tomorrow.;will;did;was;is;will;will للجميع|المستقبل|will + المصدر
النفي|Negation|No=لا=/noʊ/;Not=ليس=/nɒt/;Nothing=لا شيء=/ˈnʌθɪŋ/;Nobody=لا أحد=/ˈnoʊbədi/;Never=أبداً=/ˈnevər/;None=لا أحد/لا شيء=/nʌn/|أنا لا أحب القهوة=I do not like coffee;هي لا تشرب الشاي=She does not drink tea|She ___ like tea.;does not;do not;is not;not;does not;مع she نستخدم does not~I ___ like coffee.;do not;does not;am not;not;do not;مع I نستخدم do not|النفي|do/does + not + مصدر
الملكية|Possessives|My=لي=/maɪ/;Your=لك=/jʊər/;His=له=/hɪz/;Her=لها=/hɜːr/;Our=لنا=/ˈaʊər/;Their=لهم=/ðer/|هذا كتابي=This is my book;هذه سيارتها=This is her car|She loves ___ cat.;her;his;my;their;her;her لها~___ book is this? It is mine.;Whose;Who;What;Which;Whose;Whose للملكية|الملكية|ضمائر الملكية: my/your/his/her/our/their
أسماء الإشارة|Demonstratives|This=هذا=/ðɪs/;That=ذلك=/ðæt/;These=هؤلاء=/ðiːz/;Those=أولئك=/ðoʊz/;Here=هنا=/hɪr/;There=هناك=/ðer/|هذا بيتي=This is my house;هؤلاء أصدقائي=These are my friends|___ are my books. They are near me.;These;This;That;Those;These;these للجمع القريب~___ is my pen. It is far.;That;This;These;Those;That;that للبعيد المفرد|أسماء الإشارة|this/these قريب، that/those بعيد
الكميات|Quantifiers|Some=بعض=/sʌm/;Many=كثير للمعدود=/ˈmeni/;Much=كثير لغير المعدود=/mʌtʃ/;Few=قليل=/fjuː/;Little=قليل لغير المعدود=/ˈlɪtl/;A lot of=الكثير=/ə lɒt ɒv/|لدي بعض الأصدقاء=I have some friends;الماء قليل=There is little water|I do not have ___ money.;much;many;few;some;much;المال غير معدود~I have ___ friends.;many;much;little;few;many;الأصدقاء معدودون|الكميات|much لغير المعدود، many للمعدود
المقارنة|Comparison|Bigger=أكبر=/ˈbɪɡər/;Smaller=أصغر=/ˈsmɔːlər/;Better=أفضل=/ˈbetər/;Worse=أسوأ=/wɜːrs/;Faster=أسرع=/ˈfæstər/;Slower=أبطأ=/ˈsloʊər/|هذا أفضل من ذاك=This is better than that;سيارتي أسرع=My car is faster|My car is ___ than your car.;faster;fast;fastest;fasting;faster;مقارنة بين اثنين~This book is ___ than that one.;better;good;best;gooder;better;better شاذة|المقارنة|صفة + er + than
أدوات السؤال|Question Words|When=متى=/wen/;Which=أي=/wɪtʃ/;How=كيف=/haʊ/;How much=بكم=/haʊ mʌtʃ/;How many=كم عدداً=/haʊ ˈmeni/;How old=كم عمر=/haʊ oʊld/|كم عمرك=How old are you;متى الحافلة=When is the bus|___ is the bus? At five.;When;Who;Where;Why;When;السؤال عن الوقت~___ much is this?;How;What;Who;Why;How;How much للسعر|أدوات السؤال|تراكيب How + ...
الطلبات|Requests|Invite=يدعو=/ɪnˈvaɪt/;Ask=يسأل=/æsk/;Want=يريد=/wɒnt/;Need=يحتاج=/niːd/;Offer=يعرض=/ˈɒfər/;Accept=يقبل=/əkˈsept/|أحتاج مساعدة=I need help;هل تريد بعض الشاي=Do you want some tea|Can you ___ me?;help;helps;helping;helped;help;بعد can المصدر~I ___ some water please.;need;needs;needing;needed;need;مع I المصدر|الطلبات|can/would you + مصدر
المناسبات|Occasions|Birthday=عيد ميلاد=/ˈbɜːrθdeɪ/;Holiday=عطلة=/ˈhɒlɪdeɪ/;Wedding=زفاف=/ˈwedɪŋ/;Gift=هدية=/ɡɪft/;Anniversary=ذكرى سنوية=/ˌænɪˈvɜːrsəri/;Celebration=احتفال=/ˌselɪˈbreɪʃn/|عيد ميلاد سعيد=Happy birthday;الزفاف اليوم=The wedding is today|I buy a ___ for my friend.;gift;river;door;plate;gift;نشتري هدية~Happy ___!;birthday;door;moon;plate;birthday;عيد ميلاد سعيد|المناسبات|مفردات المناسبات الاجتماعية
الأعياد|Festivals|Eid=عيد=/iːd/;Ramadan=رمضان=/ˈræmədæn/;Feast=وليمة=/fiːst/;Celebrate=يحتفل=/ˈselɪbreɪt/;Fasting=صيام=/ˈfæstɪŋ/;Family=عائلة=/ˈfæməli/|نحتفل بالعيد=We celebrate Eid;رمضان شهر الصيام=Ramadan is a month of fasting|We ___ Eid with our family.;celebrate;celebrates;celebrating;celebrated;celebrate;مع we المصدر~___ is a month of fasting.;Ramadan;Eid;Wedding;Feast;Ramadan;شهر الصيام|الأعياد|مفردات المناسبات الدينية
السوبرماركت|Supermarket|Basket=سلة=/ˈbɑːskɪt/;Bag=كيس=/bæɡ/;Cart=عربة=/kɑːrt/;Cashier=أمين الصندوق=/kæˈʃɪr/;Aisle=ممر=/aɪl/;Shelf=رف=/ʃelf/|أحتاج كيساً=I need a bag;الصندوق مزدحم=The cashier is busy|I put fruit in the ___.;basket;sky;mountain;bee;basket;الفواكه في السلة~I pay at the ___.;cashier;shelf;aisle;cart;cashier;أمين الصندوق|السوبرماركت|مفردات التسوق
البنك والبريد|Bank & Post|Account=حساب=/əˈkaʊnt/;Card=بطاقة=/kɑːrd/;Letter=خطاب=/ˈletər/;Stamp=طابع=/stæmp/;Envelope=مغلف=/ˈenvəloʊp/;Address=عنوان=/əˈdres/|أريد فتح حساب=I want to open an account;أرسل خطاباً=I send a letter|I send a ___ by post.;letter;tree;moon;spoon;letter;نرسل خطاباً~I need a ___ to send this letter.;stamp;card;address;envelope;stamp;طابع البريد|البنك والبريد|مفردات الخدمات
الحيوانات الأليفة|Pets & Animals|Zoo=حديقة حيوان=/zuː/;Pet=حيوان أليف=/pet/;Grass=عشب=/ɡræs/;Beach=شاطئ=/biːtʃ/;Forest=غابة=/ˈfɒrɪst/;Desert=صحراء=/ˈdezərt/|نذهب إلى الشاطئ=We go to the beach;الحيوانات في الغابة=Animals are in the forest|Many animals live in a ___.;zoo;kitchen;bank;school;zoo;الحيوانات في الحديقة~A ___ is made of sand.;beach;forest;desert;zoo;beach;الشاطئ رمل|الأماكن الطبيعية|مفردات البيئات
البحر|Sea|Sea=بحر=/siː/;Sand=رمل=/sænd/;Wave=موجة=/weɪv/;Boat=قارب=/boʊt/;Fish=سمكة=/fɪʃ/;Shell=صدفة=/ʃel/|القارب في البحر=The boat is in the sea;الرمل ناعم=The sand is soft|A boat is on the ___.;sea;road;desk;sky;sea;القارب في البحر~I collect ___ on the beach.;shells;fish;waves;boats;shells;أصداف|البحر|مفردات الشاطئ
الفصول|Seasons|Spring=ربيع=/sprɪŋ/;Summer=صيف=/ˈsʌmər/;Autumn=خريف=/ˈɔːtəm/;Winter=شتاء=/ˈwɪntər/;Season=فصل=/ˈsiːzn/;Weather=طقس=/ˈweðər/|الصيف حار=Summer is hot;الربيع جميل=Spring is beautiful|It snows in ___.;winter;summer;spring;autumn;winter;الثلج شتاءً~Flowers bloom in ___.;spring;winter;summer;autumn;spring;الزهور في الربيع|الفصول|فصول السنة الأربعة
الرياح والعواصف|Weather Hazards|Wind=رياح=/wɪnd/;Storm=عاصفة=/stɔːrm/;Snow=ثلج=/snoʊ/;Rain=مطر=/reɪn/;Thunder=رعد=/ˈθʌndər/;Lightning=برق=/ˈlaɪtnɪŋ/|يوجد رياح قوية=There is a strong wind;العاصفة قادمة=The storm is coming|It is cold and there is ___.;snow;sand;sun;wind;snow;برد وثلج~I hear ___ in the sky.;thunder;rain;snow;wind;thunder;الرعد في السماء|الطقس القاسي|مفردات الطقس المتطرف
الصحة اليومية|Daily Health|Sleep=نوم=/sliːp/;Exercise=تمرين=/ˈeksərsaɪz/;Rest=راحة=/rest/;Diet=نظام غذائي=/ˈdaɪət/;Water=ماء=/ˈwɔːtər/;Fruit=فاكهة=/fruːt/|أحتاج إلى راحة=I need rest;أشرب الماء كثيراً=I drink water a lot|You should ___ every day for health.;exercise;sleeps;bridge;door;exercise;التمرين للصحة~Drink a lot of ___.;water;sand;tea;milk;water;الماء صحي|الصحة|نصائح صحية
الدراسة|Study|Lesson=درس=/ˈlesn/;Homework=واجب=/ˈhoʊmwɜːrk/;Exam=امتحان=/ɪɡˈzæm/;Class=فصل دراسي=/klæs/;Subject=مادة=/ˈsʌbdʒɪkt/;Grade=درجة=/ɡreɪd/|عندي امتحان غداً=I have an exam tomorrow;الدرس صعب=The lesson is difficult|I do my ___ at home.;homework;mountain;moon;door;homework;الواجب في البيت~I study for the ___.;exam;door;spoon;tree;exam;الامتحان للدراسة|الدراسة|مفردات الدراسة
الجامعة|University|University=جامعة=/ˌjuːnɪˈvɜːrsəti/;Subject=مادة=/ˈsʌbdʒɪkt/;Degree=شهادة=/dɪˈɡriː/;Library=مكتبة=/ˈlaɪbreri/;Professor=أستاذ=/prəˈfesər/;Major=تخصص=/ˈmeɪdʒər/|أدرس في الجامعة=I study at university;المكتبة كبيرة=The library is big|I borrow books from the ___.;library;hotel;zoo;market;library;الكتب من المكتبة~My ___ is engineering.;major;degree;library;professor;major;التخصص الدراسي|الجامعة|مفردات التعليم العالي
المواد الدراسية|School Subjects|Math=رياضيات=/mæθ/;Science=علوم=/ˈsaɪəns/;History=تاريخ=/ˈhɪstəri/;English=الإنجليزية=/ˈɪŋɡlɪʃ/;Geography=جغرافيا=/dʒiˈɒɡrəfi/;Art=فنون=/ɑːrt/|أحب الرياضيات=I like math;التاريخ ممتع=History is fun|We learn about the past in ___.;history;math;science;art;history;التاريخ يدرس الماضي~I draw pictures in ___ class.;art;math;science;history;art;الفنون للرسم|المواد الدراسية|أسماء مواد المدرسة
اللغات|Languages|Arabic=العربية=/ˈærəbɪk/;French=الفرنسية=/frentʃ/;Language=لغة=/ˈlæŋɡwɪdʒ/;Word=كلمة=/wɜːrd/;Sentence=جملة=/ˈsentəns/;Translate=يترجم=/trænzˈleɪt/|أتعلم لغة جديدة=I learn a new language;العربية لغتي=Arabic is my language|Arabic is a ___.;language;color;fruit;animal;language;العربية لغة~I ___ this word to Arabic.;translate;translation;translator;translated;translate;الفعل translate|اللغات|مفردات تعلم اللغات
القياسات|Measurements|Kilo=كيلو=/ˈkiːloʊ/;Liter=لتر=/ˈliːtər/;Meter=متر=/ˈmiːtər/;Half=نصف=/hæf/;Gram=غرام=/ɡræm/;Kilometer=كيلومتر=/kɪˈlɒmɪtər/|أريد كيلو من الأرز=I want a kilo of rice;أحتاج لتراً من الحليب=I need a liter of milk|I drink a ___ of water.;liter;meter;mile;gram;liter;الماء باللتر~The road is one ___ long.;kilometer;gram;liter;half;kilometer;المسافة بالكيلومتر|القياسات|وحدات القياس
الحواس|Senses|See=يرى=/siː/;Hear=يسمع=/hɪr/;Smell=يشم=/smel/;Taste=يتذوق=/teɪst/;Touch=يلمس=/tʌtʃ/;Feel=يشعر=/fiːl/|أسمع الموسيقى=I hear the music;أشم الزهور=I smell the flowers|We ___ with our ears.;hear;see;taste;smell;hear;نسمع بالأذن~We ___ with our eyes.;see;hear;smell;taste;see;نرى بالعين|الحواس الخمس|كل حاسة وعضوها
روتين الصباح|Morning Routine|Brush=ينظف بالفرشاة=/brʌʃ/;Wash=يغسل=/wɒʃ/;Dress=يلبس=/dres/;Leave=يغادر=/liːv/;Wake up=يستيقظ=/weɪk ʌp/;Breakfast=فطور=/ˈbrekfəst/|أغسل وجهي=I wash my face;أستيقظ مبكراً=I wake up early|I ___ my teeth every morning.;brush;brushes;brushing;brushed;brush;مع I المصدر~I ___ the house at 8 AM.;leave;leaves;leaving;left;leave;مع I المصدر|روتين الصباح|أفعال الصباح
الإعلام|Media|News=أخبار=/njuːz/;Newspaper=صحيفة=/ˈnjuːzpeɪpər/;Radio=راديو=/ˈreɪdioʊ/;Television=تلفاز=/ˈtelɪvɪʒn/;Magazine=مجلة=/ˈmæɡəziːn/;Internet=إنترنت=/ˈɪntərnet/|أشاهد التلفاز=I watch television;أقرأ الأخبار=I read the news|I read the ___ every morning.;newspaper;moon;door;spoon;newspaper;نقرأ الصحيفة~I watch the ___ at night.;television;radio;newspaper;magazine;television;التلفاز للمشاهدة|الإعلام|وسائل الإعلام
الأمان|Safety|Danger=خطر=/ˈdeɪndʒər/;Safe=آمن=/seɪf/;Police=شرطة=/pəˈliːs/;Fire=حريق=/ˈfaɪər/;Help=مساعدة=/help/;Emergency=طوارئ=/ɪˈmɜːrdʒənsi/|اتصل بالشرطة=Call the police;المنزل آمن=The house is safe|Call the ___ if there is danger.;police;tailor;chef;waiter;police;نتصل بالشرطة~The ___ is dangerous.;fire;water;milk;rice;fire;الحريق خطر|الأمان|مفردات الطوارئ
الطوارئ|Emergencies|Help=مساعدة=/help/;Emergency=طوارئ=/ɪˈmɜːrdʒənsi/;Ambulance=إسعاف=/ˈæmbjələns/;Hurt=يؤذي=/hɜːrt/;Accident=حادث=/ˈæksɪdənt/;Hospital=مستشفى=/ˈhɒspɪtl/|أحتاج مساعدة عاجلة=I need urgent help;هناك حادث=There is an accident|Call an ___ now.;ambulance;pencil;carpet;chair;ambulance;نتصل بالإسعاف~He had an ___.;accident;apple;office;orange;accident;حادث|الطوارئ|مفردات الطوارئ والإسعاف
وصف الشخصية|Personality|Kind=لطيف=/kaɪnd/;Funny=مضحك=/ˈfʌni/;Smart=ذكي=/smɑːrt/;Shy=خجول=/ʃaɪ/;Brave=شجاع=/breɪv/;Honest=صادق=/ˈɒnɪst/|أخي ذكي=My brother is smart;هي لطيفة=She is kind|She helps everyone. She is ___.;kind;late;blue;tall;kind;تساعد الجميع لطيفة~He tells the truth. He is ___.;honest;shy;funny;late;honest;صادق يقول الحق|وصف الشخصية|صفات شخصية شائعة
الوصف الجسدي|Physical Description|Hair=شعر=/her/;Beard=لحية=/bɪrd/;Thin=نحيف=/θɪn/;Strong=قوي=/strɒŋ/;Tall=طويل=/tɔːl/;Beautiful=جميل=/ˈbjuːtɪfl/|لديه شعر أسود=He has black hair;هي طويلة=She is tall|He lifts heavy boxes. He is ___.;strong;sad;late;thin;strong;يرفع الأثقال قوي~She has long black ___.;hair;beard;eye;leg;hair;الشعر|الوصف الجسدي|وصف المظهر
الأرقام الترتيبية|Ordinal Numbers|First=الأول=/fɜːrst/;Second=الثاني=/ˈsekənd/;Third=الثالث=/θɜːrd/;Last=الأخير=/læst/;Fourth=الرابع=/fɔːrθ/;Fifth=الخامس=/fɪfθ/|هذا الدرس الأول=This is the first lesson;هو الثاني=He is the second|January is the ___ month.;first;one;two;third;first;الأول first~She is the ___ in line.;first;one;two;three;first;الأول في الصف|الأرقام الترتيبية|first, second, third...
المراجعة الشاملة|Comprehensive Review|Learn=يتعلم=/lɜːrn/;Practice=يتدرب=/ˈpræktɪs/;Remember=يتذكر=/rɪˈmembər/;Finish=ينهي=/ˈfɪnɪʃ/;Review=يراجع=/rɪˈvjuː/;Progress=يتقدم=/ˈprɒɡres/|أنهيت المستوى الأول=I finished the first level;أراجع كل يوم=I review every day|I ___ English every day.;practice;practices;practicing;practiced;practice;مع I المصدر~I ___ the lesson before the exam.;review;reviews;reviewing;reviewed;review;أراجع الدرس|خاتمة المستوى|مبروك! أنهيت المستوى A1`;

  let lessonNum = 31;
  D.split(/\r?\n/).map(l => l.trim()).filter(Boolean).forEach((line) => {
    const [t, tEn, wRaw, sRaw, cRaw, gTitle, gBody] = line.split('|');
    const w = wRaw.split(';').map(p => {
      const [en, ar, ipa] = p.split('=');
      return ipa ? [en, ar, ipa] : [en, ar];
    });
    const s = sRaw.split(';').map(p => {
      const [ar, en] = p.split('=');
      return [ar, en];
    });
    const c = cRaw.split('~').map(q => {
      const parts = q.split(';');
      const qText = parts[0];
      const ans = parts[parts.length - 2];
      const exp = parts[parts.length - 1];
      const choices = parts.slice(1, parts.length - 2);
      return [qText, choices, ans, exp];
    });
    const num = lessonNum++;
    window.LESSONS_A1.push(mk(num, {
      t, tEn,
      obj: [`إتقان مفردات درس "${t}"`, `استخدامها في جمل يومية`],
      w, s, c,
      g: { title: gTitle, body: gBody, ex: s.slice(0, 2) },
      tip: 'راجع الدرس بعد 24 ساعة (تكرار متباعد) لتثبيت الحفظ.'
    }));
  });

  /* ───────────── دوال مساعدة والتحقق ───────────── */

  window.A1 = {
    /** الحصول على درس بالمعرّف */
    get: (id) => window.LESSONS_A1.find(l => l.id === id),

    /** دروس وحدة كاملة */
    byUnit: (u) => window.LESSONS_A1.filter(l => l.unit === u),

    /** بحث نصي آمن في العنوان والمفردات */
    search: (q) => {
      const raw = String(q ?? '').trim();
      if (!raw) return [];
      const s = raw.toLowerCase();
      return window.LESSONS_A1.filter(l =>
        l.t.includes(raw) ||
        l.tEn.toLowerCase().includes(s) ||
        l.w.some(([en, ar]) => en.toLowerCase().includes(s) || ar.includes(raw))
      );
    },

    /** إحصاءات المنهج */
    stats: () => ({
      lessons: window.LESSONS_A1.length,
      units: new Set(window.LESSONS_A1.map(l => l.unit)).size,
      words: window.LESSONS_A1.reduce((n, l) => n + l.w.length, 0),
      questions: window.LESSONS_A1.reduce((n, l) => n + l.c.length, 0),
      level: 'A1'
    }),

    /** التحقق من سلامة جميع الدروس والأسئلة والمعرّفات */
    validate: () => {
      const issues = [];
      const seenIds = new Set();

      if (window.LESSONS_A1.length !== 100) {
        issues.push(`عدد الدروس ${window.LESSONS_A1.length} بدلاً من 100`);
      }

      window.LESSONS_A1.forEach((l, idx) => {
        const expectedNum = idx + 1;
        const expectedId = 'a1-' + String(expectedNum).padStart(2, '0');

        if (l.n !== expectedNum) issues.push(`ترتيب غير متسق في الدرس ${l.id}: n=${l.n}`);
        if (l.id !== expectedId) issues.push(`معرّف غير متوقع: ${l.id} (المتوقع ${expectedId})`);
        if (seenIds.has(l.id)) issues.push(`معرّف مكرر: ${l.id}`);
        seenIds.add(l.id);

        if (!l.t || !l.tEn) issues.push(`عنوان ناقص في ${l.id}`);
        if (!Array.isArray(l.w) || l.w.length === 0) issues.push(`مفردات فارغة في ${l.id}`);
        if (!Array.isArray(l.s) || l.s.length === 0) issues.push(`جمل فارغة في ${l.id}`);

        (l.c || []).forEach(([qText, opts, ans], qIdx) => {
          if (!qText || !Array.isArray(opts) || opts.length < 2) {
            issues.push(`سؤال ناقص في ${l.id} رقم ${qIdx + 1}`);
          } else if (!opts.includes(ans)) {
            issues.push(`الإجابة "${ans}" غير موجودة ضمن خيارات السؤال ${qIdx + 1} في ${l.id}`);
          }
        });
      });

      return { ok: issues.length === 0, issues };
    }
  };
})();