(function () {
'use strict';

window.LESSONS_B1 = [];

const L = (n, t, w, s, c) => ({
  id: 'b1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_B1.push(

L(1, 'المضارع التام المستمر', [
  ['Have been doing', 'كنت أفعل (مستمر)'], ['Has been doing', 'كان يفعل (مستمر)'], ['Lately', 'مؤخراً'], ['Recently', 'حديثاً'],
  ['How long', 'كم من الوقت'], ['All day', 'طوال اليوم'], ['Since', 'منذ'], ['For', 'لمدة']
], [
  ['لقد كنت أعمل هنا منذ ساعتين.', 'I have been working here for two hours.'],
  ['لقد كنت أدرس الإنجليزية مؤخراً.', 'I have been studying English lately.'],
  ['كم من الوقت كنت تنتظر؟', 'How long have you been waiting?'],
  ['لقد كنت أعيش هنا منذ 2010.', 'I have been living here since 2010.']
], [
  ['I ___ been studying for 2 hours.', ['have', 'has', 'had'], 'have', 'مع I نستخدم have been + V-ing.'],
  ['She ___ been working all day.', ['has', 'have', 'had'], 'has', 'مع she نستخدم has been.'],
  ['Present perfect continuous structure:', ['have/has been + V-ing', 'have + V3', 'was + V-ing'], 'have/has been + V-ing', 'التركيب الصحيح.'],
  ['"How long" asks about:', ['المدة', 'المكان', 'السبب'], 'المدة', 'يسأل عن المدة.']
]),

L(2, 'المضارع التام البسيط مقابل المستمر', [
  ['Finished', 'انتهى'], ['Been doing', 'كان يفعل'], ['Just', 'للتو'], ['Already', 'بالفعل'],
  ['For', 'لمدة'], ['Since', 'منذ'], ['How many', 'كم عدد'], ['How long', 'كم من الوقت'],
  ['Recently', 'مؤخراً'], ['Lately', 'حديثاً']
], [
  ['لقد قرأت هذا الكتاب.', 'I have read this book.'],
  ['لقد كنت أقرأ لمدة ساعتين.', 'I have been reading for two hours.'],
  ['لقد انتهيت للتو.', 'I have just finished.'],
  ['كم صفحة قرأت؟', 'How many pages have you read?']
], [
  ['I have ___ this book.', ['read', 'reading', 'been reading'], 'read', 'عمل مكتمل = V3.'],
  ['I have ___ reading for an hour.', ['been', 'be', 'being'], 'been', 'استمرار = been + V-ing.'],
  ['Present perfect simple for:', ['أعمال مكتملة', 'أعمال مستمرة', 'الماضي'], 'أعمال مكتملة', 'للعمل المكتمل.'],
  ['Present perfect continuous for:', ['أعمال مستمرة', 'أعمال مكتملة', 'المستقبل'], 'أعمال مستمرة', 'للاستمرار.']
]),

L(3, 'الماضي التام (Past Perfect)', [
  ['Had done', 'كان قد فعل'], ['Had gone', 'كان قد ذهب'], ['Had seen', 'كان قد رأى'], ['Before', 'قبل'],
  ['After', 'بعد'], ['Already', 'بالفعل'], ['By the time', 'بحلول الوقت'], ['Never', 'أبداً'],
  ['When', 'عندما'], ['Just', 'للتو']
], [
  ['عندما وصلت، كان قد غادر بالفعل.', 'When I arrived, he had already left.'],
  ['لم أكن قد رأيته من قبل.', 'I had never seen him before.'],
  ['كان قد أنهى عمله قبل السادسة.', 'He had finished his work before six.'],
  ['بحلول الوقت الذي وصلنا، كانوا قد أكلوا.', 'By the time we arrived, they had eaten.']
], [
  ['When I arrived, he ___ left.', ['had', 'has', 'was'], 'had', 'Past perfect = had + V3.'],
  ['I ___ never seen him before.', ['had', 'have', 'was'], 'had', 'الماضي التام.'],
  ['Past perfect structure:', ['had + V3', 'have + V3', 'was + V-ing'], 'had + V3', 'had + التصريف الثالث.'],
  ['"By the time" usually goes with:', ['الماضي التام', 'المضارع', 'المستقبل'], 'الماضي التام', 'مع الماضي التام.']
]),

L(4, 'الماضي التام المستمر', [
  ['Had been working', 'كان يعمل (مستمر)'], ['Had been waiting', 'كان ينتظر'], ['Had been studying', 'كان يدرس'],
  ['For', 'لمدة'], ['Since', 'منذ'], ['All day', 'طوال اليوم'], ['When', 'عندما'], ['Before', 'قبل'],
  ['How long', 'كم من الوقت'], ['Already', 'بالفعل']
], [
  ['كان يعمل لمدة ساعتين عندما وصلت.', 'He had been working for two hours when I arrived.'],
  ['كنت أنتظر منذ الصباح.', 'I had been waiting since morning.'],
  ['كانت تدرس طوال اليوم.', 'She had been studying all day.'],
  ['كم من الوقت كنت تعمل هناك قبل أن تستقيل؟', 'How long had you been working there before you resigned?']
], [
  ['He ___ been working for 2 hours.', ['had', 'has', 'have'], 'had', 'الماضي التام المستمر.'],
  ['They had been waiting ___ morning.', ['since', 'for', 'ago'], 'since', 'Since + نقطة زمنية.'],
  ['Past perfect continuous structure:', ['had been + V-ing', 'has been + V-ing', 'was + V-ing'], 'had been + V-ing', 'التركيب الصحيح.'],
  ['It emphasizes:', ['مدة قبل حدث ماضٍ', 'حدث مستقبلي', 'عادة'], 'مدة قبل حدث ماضٍ', 'مدة قبل حدث ماضي.']
]),

L(5, 'الماضي التام مقابل الماضي البسيط', [
  ['Had done', 'كان قد فعل'], ['Did', 'فعل'], ['Before', 'قبل'], ['After', 'بعد'],
  ['Then', 'ثم'], ['When', 'عندما'], ['Already', 'بالفعل'], ['By the time', 'بحلول الوقت'],
  ['First', 'أولاً'], ['Next', 'بعد ذلك']
], [
  ['بعد أن أكل، ذهب للنوم.', 'After he had eaten, he went to sleep.'],
  ['عندما وصلت، كان قد رحل.', 'When I arrived, he had left.'],
  ['أولاً أنهيت العمل، ثم خرجت.', 'First I finished work, then I went out.'],
  ['بحلول الوقت الذي وصلت فيه، كان قد انتهى.', 'By the time I arrived, it had finished.']
], [
  ['After he ___ eaten, he left.', ['had', 'has', 'was'], 'had', 'الماضي التام للأسبق.'],
  ['When I arrived, he ___.', ['had left', 'leaves', 'will leave'], 'had left', 'حدث أسبق = past perfect.'],
  ['Past perfect shows:', ['الماضي الأسبق', 'الماضي اللاحق', 'الحاضر'], 'الماضي الأسبق', 'الحدث الأسبق.'],
  ['Past simple shows:', ['الماضي اللاحق', 'الماضي الأسبق', 'الحاضر'], 'الماضي اللاحق', 'الحدث اللاحق.']
]),

L(6, 'المستقبل المستمر (Future Continuous)', [
  ['Will be doing', 'سأكون أفعل'], ['Will be working', 'سأكون أعمل'], ['At this time tomorrow', 'غداً في هذا الوقت'],
  ['This time next week', 'الأسبوع القادم في هذا الوقت'], ['When', 'عندما'], ['While', 'بينما'], ['Still', 'لا يزال'],
  ['By', 'بحلول'], ['In', 'خلال'], ['Next year', 'العام القادم']
], [
  ['غداً في هذا الوقت سأكون أعمل.', 'At this time tomorrow, I will be working.'],
  ['الأسبوع القادم في هذا الوقت سأكون أدرس.', 'This time next week, I will be studying.'],
  ['عندما تصل، سأكون أنتظرك.', 'When you arrive, I will be waiting for you.'],
  ['سأكون أعيش في القاهرة العام القادم.', 'I will be living in Cairo next year.']
], [
  ['At this time tomorrow, I ___ working.', ['will be', 'am', 'was'], 'will be', 'المستقبل المستمر.'],
  ['She ___ be studying next week.', ['will', 'is', 'was'], 'will', 'will be + V-ing.'],
  ['Future continuous structure:', ['will be + V-ing', 'will + V3', 'will have + V3'], 'will be + V-ing', 'التركيب الصحيح.'],
  ['It describes:', ['حدث مستمر في المستقبل', 'حدث ماضٍ', 'عادة'], 'حدث مستمر في المستقبل', 'حدث مستمر مستقبلي.']
]),

L(7, 'المستقبل التام (Future Perfect)', [
  ['Will have done', 'سأكون قد فعلت'], ['Will have finished', 'سأكون قد انتهيت'], ['By', 'بحلول'],
  ['By the time', 'بحلول الوقت'], ['By then', 'بحلول ذلك الحين'], ['Before', 'قبل'],
  ['Already', 'بالفعل'], ['By next year', 'بحلول العام القادم'], ['Completed', 'مكتمل'], ['Done', 'منتهٍ']
], [
  ['بحلول الساعة الخامسة سأكون قد أنهيت.', 'By 5 o’clock, I will have finished.'],
  ['بحلول العام القادم سأكون قد تخرجت.', 'By next year, I will have graduated.'],
  ['بحلول الوقت الذي تصل فيه، سأكون قد انتهيت.', 'By the time you arrive, I will have finished.'],
  ['سأكون قد قرأت الكتاب قبل الامتحان.', 'I will have read the book before the exam.']
], [
  ['By 5 PM, I ___ finished.', ['will have', 'will be', 'have'], 'will have', 'المستقبل التام.'],
  ['Future perfect structure:', ['will have + V3', 'will be + V-ing', 'have + V3'], 'will have + V3', 'التركيب الصحيح.'],
  ['The future perfect describes:', ['حدث مكتمل قبل وقت مستقبلي', 'حدث مستمر', 'عادة'], 'حدث مكتمل قبل وقت مستقبلي', 'مكتمل قبل مستقبل.'],
  ['"By" in future perfect means:', ['بحلول', 'بعد', 'خلال'], 'بحلول', 'بحلول.']
]),

L(8, 'المستقبل التام المستمر', [
  ['Will have been doing', 'سأكون قد كنت أفعل'], ['Will have been working', 'سأكون قد عملت'], ['For', 'لمدة'],
  ['By', 'بحلول'], ['Next month', 'الشهر القادم'], ['By then', 'بحلول ذلك الحين'], ['All day', 'طوال اليوم'],
  ['Hours', 'ساعات'], ['When', 'عندما'], ['Years', 'سنوات']
], [
  ['بحلول الشهر القادم سأكون قد عملت هنا لمدة 5 سنوات.', 'By next month, I will have been working here for 5 years.'],
  ['بحلول الوقت الذي تصل فيه، سأكون قد درست لمدة ساعتين.', 'By the time you arrive, I will have been studying for 2 hours.'],
  ['بحلول نهاية اليوم سأكون قد عملت 8 ساعات.', 'By the end of the day, I will have been working for 8 hours.']
], [
  ['By next month, I ___ been working here for 5 years.', ['will have', 'will be', 'have'], 'will have', 'المستقبل التام المستمر.'],
  ['Future perfect continuous structure:', ['will have been + V-ing', 'will be + V-ing', 'will have + V3'], 'will have been + V-ing', 'التركيب الصحيح.'],
  ['The future perfect continuous emphasizes:', ['مدة قبل وقت مستقبلي', 'حدث ماضٍ', 'عادة'], 'مدة قبل وقت مستقبلي', 'المدة قبل المستقبل.'],
  ['"for 5 years" shows:', ['المدة', 'النقطة', 'السبب'], 'المدة', 'المدة الزمنية.']
]),

L(9, 'الشرط الثالث (Third Conditional)', [
  ['Would have', 'كان سـ'], ['Had', 'كان قد'], ['If', 'لو'], ['Past perfect', 'الماضي التام'],
  ['Regret', 'ندم'], ['Imagine', 'يتخيل'], ['If only', 'لو فقط'], ['Wouldn’t have', 'ما كان سـ'],
  ['Could have', 'كان بإمكانه'], ['Would have done', 'كان سيفعل']
], [
  ['لو درست أكثر، لنجحت.', 'If I had studied more, I would have passed.'],
  ['لو عرفت، لكنت ساعدتك.', 'If I had known, I would have helped you.'],
  ['لو لم نتأخر، لما فاتنا القطار.', 'If we hadn’t been late, we wouldn’t have missed the train.'],
  ['لو كان عندي وقت، لكنت ذهبت.', 'If I had had time, I would have gone.']
], [
  ['If I ___ studied, I would have passed.', ['had', 'have', 'has'], 'had', 'If + had + V3.'],
  ['If I had known, I ___ helped.', ['would have', 'will have', 'have'], 'would have', 'النتيجة: would have + V3.'],
  ['Third conditional structure:', ['If + had + V3, would have + V3', 'If + V, will + V', 'If + past, would + V'], 'If + had + V3, would have + V3', 'التركيب الصحيح.'],
  ['The third conditional describes:', ['ماضٍ غير واقعي', 'حاضر', 'مستقبل'], 'ماضٍ غير واقعي', 'ماضٍ افتراضي.']
]),

L(10, 'الشروط المختلطة (Mixed Conditionals)', [
  ['Would have', 'كان سـ'], ['Had', 'كان قد'], ['If', 'لو'], ['Would be', 'سيكون'],
  ['Would have been', 'كان سيكون'], ['Now', 'الآن'], ['Then', 'حينها'], ['Present result', 'نتيجة حاضرة'],
  ['Past result', 'نتيجة ماضية'], ['Imagine', 'يتخيل']
], [
  ['لو درست بجد، لكنت الآن في الجامعة.', 'If I had studied hard, I would be at university now.'],
  ['لو كنت غنياً، لسافرت العام الماضي.', 'If I were rich, I would have travelled last year.'],
  ['لو لم تمطر أمس، لكنا ذهبنا.', 'If it hadn’t rained yesterday, we would have gone.'],
  ['لو كنت مكانك، لما فعلت ذلك.', 'If I were you, I wouldn’t have done that.']
], [
  ['If I had studied, I ___ be at university now.', ['would', 'will', 'am'], 'would', 'نتيجة حاضرة = would + V.'],
  ['Mixed conditional combines:', ['ماضي + حاضر', 'ماضي + ماضي', 'حاضر + حاضر'], 'ماضي + حاضر', 'يمزج الأزمنة.'],
  ['If + past perfect →', ['would + V (now)', 'will + V', 'am + V-ing'], 'would + V (now)', 'نتيجة حاضرة.'],
  ['If + past simple →', ['would have + V3', 'will + V', 'am'], 'would have + V3', 'نتيجة ماضية.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_B1.push(

L(11, 'التمني مع wish (الحاضر)', [
  ['Wish', 'يتمنى'], ['Were', 'كان'], ['Had', 'ملك'], ['Could', 'استطاع'],
  ['If only', 'لو فقط'], ['Present', 'حاضر'], ['Regret', 'ندم'], ['Want', 'يريد'],
  ['Now', 'الآن'], ['Reality', 'واقع']
], [
  ['أتمنى لو كنت طويلاً.', 'I wish I were tall.'],
  ['أتمنى لو كان عندي سيارة.', 'I wish I had a car.'],
  ['أتمنى لو أستطيع الطيران.', 'I wish I could fly.'],
  ['لو فقط أعرف الجواب.', 'If only I knew the answer.']
], [
  ['I wish I ___ taller.', ['were', 'am', 'will be'], 'were', 'Wish + past simple (were).'],
  ['I wish I ___ a car.', ['had', 'have', 'will have'], 'had', 'Wish + past simple.'],
  ['Wish + past describes:', ['حاضر غير واقعي', 'ماضٍ', 'مستقبل'], 'حاضر غير واقعي', 'حاضر افتراضي.'],
  ['In a sentence expressing a wish, “if only” means:', ['لو فقط', 'إذا', 'لأن'], 'لو فقط', 'لو فقط.']
]),

L(12, 'التمني مع wish (الماضي)', [
  ['Wish', 'يتمنى'], ['Had done', 'كان قد فعل'], ['Hadn’t done', 'لم يكن قد فعل'], ['Regret', 'ندم'],
  ['Past', 'ماضٍ'], ['If only', 'لو فقط'], ['Now', 'الآن'], ['Then', 'حينها'],
  ['Already', 'بالفعل'], ['Should have', 'كان ينبغي']
], [
  ['أتمنى لو درست أكثر.', 'I wish I had studied more.'],
  ['أتمنى لو لم أقل ذلك.', 'I wish I hadn’t said that.'],
  ['لو فقط ذهبت معك.', 'If only I had gone with you.'],
  ['أتمنى لو اشتريت تلك السيارة.', 'I wish I had bought that car.']
], [
  ['I wish I ___ studied more.', ['had', 'have', 'has'], 'had', 'Wish + past perfect.'],
  ['Wish + past perfect describes:', ['ماضٍ غير واقعي', 'حاضر', 'مستقبل'], 'ماضٍ غير واقعي', 'ندم على الماضي.'],
  ['"regret" means:', ['ندم', 'فرح', 'أمل'], 'ندم', 'الندم.'],
  ['If only + past perfect expresses:', ['ندم على الماضي', 'أمل', 'حاضر'], 'ندم على الماضي', 'ندم.']
]),

L(13, 'المبني للمجهول: الحاضر والماضي', [
  ['Is made', 'يُصنع'], ['Was made', 'صُنع'], ['Are used', 'تُستخدم'], ['Were used', 'استُخدمت'],
  ['Is spoken', 'يُتحدث به'], ['Was built', 'بُني'], ['Is known', 'يُعرف'], ['Was written', 'كُتب'],
  ['By', 'بواسطة'], ['Agent', 'الفاعل']
], [
  ['القهوة تُزرع في البرازيل.', 'Coffee is grown in Brazil.'],
  ['بُني هذا المنزل عام 1900.', 'This house was built in 1900.'],
  ['الإنجليزية تُتحدث في كل مكان.', 'English is spoken everywhere.'],
  ['كُتبت هذه الرواية بواسطة نجيب محفوظ.', 'This novel was written by Naguib Mahfouz.']
], [
  ['Coffee ___ grown in Brazil.', ['is', 'are', 'was'], 'is', 'مضارع مبني للمجهول.'],
  ['The house ___ built in 1900.', ['was', 'is', 'were'], 'was', 'ماضٍ مبني للمجهول.'],
  ['Passive voice structure:', ['be + V3', 'have + V3', 'do + V3'], 'be + V3', 'be + التصريف الثالث.'],
  ['The agent is introduced by:', ['by', 'with', 'of'], 'by', 'By + الفاعل.']
]),

L(14, 'المبني للمجهول: المستقبل والأفعال الناقصة', [
  ['Will be done', 'سيُفعل'], ['Can be done', 'يمكن فعله'], ['Must be done', 'يجب فعله'], ['Should be done', 'ينبغي فعله'],
  ['Will be built', 'سيُبنى'], ['Can be seen', 'يمكن رؤيته'], ['Must be finished', 'يجب إنهاؤه'],
  ['Could be done', 'كان يمكن فعله'], ['May be', 'قد يكون'], ['By', 'بواسطة']
], [
  ['سيُفتتح المتجر غداً.', 'The shop will be opened tomorrow.'],
  ['يمكن رؤية النجوم بالليل.', 'The stars can be seen at night.'],
  ['يجب إنهاء العمل اليوم.', 'The work must be finished today.'],
  ['ينبغي إرسال التقرير غداً.', 'The report should be sent tomorrow.']
], [
  ['The shop ___ be opened tomorrow.', ['will', 'is', 'was'], 'will', 'will be + V3.'],
  ['The work must ___ finished.', ['be', 'is', 'was'], 'be', 'modal + be + V3.'],
  ['Passive with modals:', ['modal + be + V3', 'modal + V3', 'modal + V-ing'], 'modal + be + V3', 'التركيب الصحيح.'],
  ['"can be seen" means:', ['يمكن رؤيته', 'يرى', 'رأى'], 'يمكن رؤيته', 'مبني للمجهول.']
]),

L(15, 'المبني للمجهول: الأزمنة التامة', [
  ['Has been done', 'تم فعله'], ['Had been done', 'كان قد تم'], ['Has been built', 'تم بناؤه'],
  ['Had been written', 'كان قد كُتب'], ['Have been sold', 'تم بيعها'], ['Had been found', 'كان قد وُجد'],
  ['Already', 'بالفعل'], ['Just', 'للتو'], ['By the time', 'بحلول الوقت'], ['Since', 'منذ']
], [
  ['تم بيع كل التذاكر.', 'All tickets have been sold.'],
  ['كان قد تم بناء الجسر قبل عام 2000.', 'The bridge had been built before 2000.'],
  ['تم إرسال التقرير للتو.', 'The report has just been sent.'],
  ['تم العثور على المفتاح أخيراً.', 'The key has been found finally.']
], [
  ['All tickets ___ been sold.', ['have', 'has', 'had'], 'have', 'جمع + have been + V3.'],
  ['The bridge ___ been built before 2000.', ['had', 'has', 'have'], 'had', 'الماضي التام المبني للمجهول.'],
  ['Present perfect passive:', ['has/have been + V3', 'had been + V3', 'is being + V3'], 'has/have been + V3', 'التركيب الصحيح.'],
  ['Past perfect passive:', ['had been + V3', 'has been + V3', 'is + V3'], 'had been + V3', 'التركيب الصحيح.']
]),

L(16, 'الكلام المنقول: الجمل (متقدم)', [
  ['Said', 'قال'], ['Told', 'أخبر'], ['That', 'أن'], ['Claimed', 'ادّعى'],
  ['Explained', 'أوضح'], ['Admitted', 'اعترف'], ['Denied', 'أنكر'], ['Promised', 'وعد'],
  ['Agreed', 'وافق'], ['Suggested', 'اقترح']
], [
  ['قال إنه سيسافر في اليوم التالي.', 'He said he would travel the next day.'],
  ['اعترف بأنه أخطأ.', 'He admitted that he had made a mistake.'],
  ['وعد بأنه سيساعدني.', 'He promised that he would help me.'],
  ['أوضح أنه كان مشغولاً.', 'He explained that he had been busy.']
], [
  ['He said he ___ travel the next day.', ['would', 'will', 'is'], 'would', 'Will → would.'],
  ['He admitted he ___ made a mistake.', ['had', 'has', 'was'], 'had', 'Past simple → past perfect.'],
  ['"say" is followed by:', ['that clause', 'object', 'to + V'], 'that clause', 'Say + جملة.'],
  ['"tell" requires:', ['object', 'that', 'to'], 'object', 'Tell + شخص.']
]),

L(17, 'الكلام المنقول: الأسئلة (متقدم)', [
  ['Asked', 'سأل'], ['Wondered', 'تساءل'], ['Wanted to know', 'أراد أن يعرف'], ['If', 'إذا'],
  ['Whether', 'إذا'], ['Why', 'لماذا'], ['Where', 'أين'], ['When', 'متى'],
  ['How', 'كيف'], ['Question word', 'أداة استفهام']
], [
  ['سألني إذا كنت أعرف.', 'He asked me if I knew.'],
  ['أراد أن يعرف أين أعيش.', 'He wanted to know where I lived.'],
  ['تساءلت لماذا تأخر.', 'I wondered why he was late.'],
  ['سألتني إن كنت أستطيع المساعدة.', 'She asked me whether I could help.']
], [
  ['He asked me ___ I knew.', ['if', 'that', 'what'], 'if', 'If للسؤال المغلق.'],
  ['She wanted to know ___ I lived.', ['where', 'if', 'that'], 'where', 'Where للسؤال المفتوح.'],
  ['Reported questions use:', ['statement word order', 'question order', 'auxiliary'], 'statement word order', 'ترتيب الجملة الطبيعية.'],
  ['"whether" is similar to:', ['if', 'that', 'what'], 'if', 'Whether ≈ if.']
]),

L(18, 'الكلام المنقول: الأوامر والطلبات', [
  ['Told', 'أخبر'], ['Asked', 'طلب'], ['Ordered', 'أمر'], ['Requested', 'طلب رسمياً'],
  ['Advised', 'نصح'], ['Warned', 'حذر'], ['Reminded', 'ذكّر'], ['Begged', 'توسل'],
  ['To', 'أن'], ['Not to', 'ألا']
], [
  ['أخبرني أن أجلس.', 'He told me to sit down.'],
  ['طلب مني ألا أتأخر.', 'He asked me not to be late.'],
  ['نصحني أن أدرس أكثر.', 'He advised me to study more.'],
  ['حذرني من الاقتراب.', 'He warned me not to go near.']
], [
  ['He told me ___ sit down.', ['to', 'for', 'at'], 'to', 'Tell + object + to + V.'],
  ['He asked me ___ to be late.', ['not', 'no', 'to not'], 'not', 'Not to + V.'],
  ['Reported commands use:', ['tell/ask + object + to + V', 'that clause', 'V-ing'], 'tell/ask + object + to + V', 'التركيب الصحيح.'],
  ['Negative commands use:', ['not to + V', 'don’t + V', 'no + V'], 'not to + V', 'النفي الصحيح.']
]),

L(19, 'الكلام المنقول: تغيير الزمن والمكان', [
  ['Now → then', 'الآن → حينها'], ['Today → that day', 'اليوم → ذلك اليوم'], ['Tomorrow → the next day', 'غداً → اليوم التالي'],
  ['Yesterday → the day before', 'أمس → اليوم السابق'], ['Here → there', 'هنا → هناك'], ['This → that', 'هذا → ذلك'],
  ['These → those', 'هذه → تلك'], ['Ago → before', 'مضى → قبل'], ['Next → the following', 'القادم → التالي'],
  ['Last → the previous', 'الماضي → السابق']
], [
  ['"أنا هنا الآن" → قال إنه كان هناك حينها.', '"I am here now" → He said he was there then.'],
  ['"سأراكم غداً" → قال إنه سيرانا في اليوم التالي.', '"I will see you tomorrow" → He said he would see us the next day.'],
  ['"التقيت به أمس" → قال إنه التقى به في اليوم السابق.', '"I met him yesterday" → He said he had met him the day before.']
], [
  ['"today" in reported speech becomes:', ['that day', 'this day', 'tomorrow'], 'that day', 'Today → that day.'],
  ['"tomorrow" becomes:', ['the next day', 'yesterday', 'today'], 'the next day', 'Tomorrow → the next day.'],
  ['"here" becomes:', ['there', 'this', 'that'], 'there', 'Here → there.'],
  ['"yesterday" becomes:', ['the day before', 'the next day', 'now'], 'the day before', 'Yesterday → the day before.']
]),

L(20, 'الجمل الوصلية: تعريفية وغير تعريفية', [
  ['Who', 'الذي (للأشخاص)'], ['Which', 'الذي (للأشياء)'], ['That', 'الذي'], ['Whose', 'الذي (ملكية)'],
  ['Where', 'حيث'], ['When', 'حين'], ['Defining', 'تحديدية'], ['Non-defining', 'غير تحديدية'],
  ['Comma', 'فاصلة'], ['Extra information', 'معلومة إضافية']
], [
  ['الرجل الذي يعمل هنا هو مديري.', 'The man who works here is my boss.'],
  ['أحمد، الذي هو طبيب، صديقي.', 'Ahmed, who is a doctor, is my friend.'],
  ['الكتاب الذي قرأته كان جيداً.', 'The book that I read was good.'],
  ['القاهرة، التي هي عاصمة مصر، كبيرة.', 'Cairo, which is the capital of Egypt, is big.']
], [
  ['The man ___ works here is my boss.', ['who', 'which', 'where'], 'who', 'Who للأشخاص.'],
  ['Ahmed, ___ is a doctor, is my friend.', ['who', 'which', 'where'], 'who', 'غير تحديدية للأشخاص.'],
  ['Non-defining clauses use:', ['commas', 'that', 'no commas'], 'commas', 'تستخدم الفواصل.'],
  ['"whose" shows:', ['possession', 'place', 'time'], 'possession', 'الملكية.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_B1.push(

L(21, 'الجمل الوصلية: whose / of which', [
  ['Whose', 'الذي (ملكية)'], ['Of which', 'الذي (للأشياء)'], ['Possession', 'ملكية'], ['Whose car', 'سيارته'],
  ['Whose book', 'كتابه'], ['Whose name', 'اسمه'], ['The name of which', 'اسمه'], ['Both', 'كلا'],
  ['Either', 'أي من'], ['Neither', 'لا هذا ولا ذاك']
], [
  ['الرجل الذي سيارته حمراء هو جاري.', 'The man whose car is red is my neighbour.'],
  ['الكتاب الذي غلافه ممزق قديم.', 'The book whose cover is torn is old.'],
  ['الفتاة التي اسمها سارة صديقتي.', 'The girl whose name is Sara is my friend.'],
  ['المنزل الذي بابه مفتوح فارغ.', 'The house whose door is open is empty.']
], [
  ['The man ___ car is red is my neighbour.', ['whose', 'who', 'which'], 'whose', 'Whose للملكية.'],
  ['"whose" indicates:', ['possession', 'place', 'time'], 'possession', 'الملكية.'],
  ['The girl ___ name is Sara is my friend.', ['whose', 'who', 'which'], 'whose', 'Whose للملكية.'],
  ['"of which" is used for:', ['things', 'people', 'places'], 'things', 'للأشياء.']
]),

L(22, 'أفعال الاستنتاج (الحاضر)', [
  ['Must be', 'لا بد أن يكون'], ['Can’t be', 'لا يمكن أن يكون'], ['Might be', 'قد يكون'], ['May be', 'قد يكون'],
  ['Could be', 'قد يكون'], ['Probably', 'على الأرجح'], ['Definitely', 'بالتأكيد'], ['Certainly', 'بكل تأكيد'],
  ['Looks like', 'يبدو أن'], ['Seems', 'يبدو']
], [
  ['هو لا بد أن يكون في المنزل لأن النور مضاء.', 'He must be at home because the light is on.'],
  ['هي لا يمكن أن تكون طبيبة، إنها صغيرة جداً.', 'She can’t be a doctor, she’s too young.'],
  ['ربما يكون في العمل.', 'He might be at work.'],
  ['يبدو متعباً.', 'He seems tired.']
], [
  ['He ___ be at home, the light is on.', ['must', 'can’t', 'might'], 'must', 'Must be = استنتاج قوي.'],
  ['She ___ be a doctor, she’s too young.', ['can’t', 'must', 'may'], 'can’t', 'Can’t be = استنتاج نفي.'],
  ['"must be" means:', ['لا بد أن يكون', 'لا يمكن', 'ربما'], 'لا بد أن يكون', 'استنتاج قوي.'],
  ['"can’t be" means:', ['لا يمكن أن يكون', 'لا بد أن', 'ربما'], 'لا يمكن أن يكون', 'استنتاج نفي.']
]),

L(23, 'أفعال الاستنتاج (الماضي)', [
  ['Must have done', 'لا بد أنه فعل'], ['Can’t have done', 'لا يمكن أنه فعل'], ['Might have done', 'ربما فعل'],
  ['May have done', 'ربما فعل'], ['Could have done', 'كان يمكن أن يفعل'], ['Probably', 'على الأرجح'],
  ['Maybe', 'ربما'], ['Seems to have', 'يبدو أنه'], ['Looks like', 'يبدو أن'], ['Definitely', 'بالتأكيد']
], [
  ['لا بد أنه نسي.', 'He must have forgotten.'],
  ['لا يمكن أن يكون قد قال ذلك.', 'He can’t have said that.'],
  ['ربما نسي.', 'He might have forgotten.'],
  ['لا بد أنه كان مريضاً.', 'He must have been sick.']
], [
  ['He ___ have forgotten.', ['must', 'can’t', 'would'], 'must', 'Must have + V3.'],
  ['He ___ have said that.', ['can’t', 'must', 'should'], 'can’t', 'Can’t have + V3.'],
  ['"must have done" means:', ['لا بد أنه فعل', 'لا يمكن أنه فعل', 'ربما'], 'لا بد أنه فعل', 'استنتاج ماضي.'],
  ['"might have done" means:', ['ربما فعل', 'لا بد أنه فعل', 'لا يمكن'], 'ربما فعل', 'احتمال ماضي.']
]),

L(24, 'الأفعال الناقصة في الماضي: should/could/would have', [
  ['Should have', 'كان ينبغي'], ['Shouldn’t have', 'ما كان ينبغي'], ['Could have', 'كان بإمكانه'], ['Couldn’t have', 'ما كان بإمكانه'],
  ['Would have', 'كان سـ'], ['Wouldn’t have', 'ما كان سـ'], ['Regret', 'ندم'], ['Criticism', 'انتقاد'],
  ['Past', 'ماضٍ'], ['Opportunity', 'فرصة']
], [
  ['كان ينبغي أن تدرس أكثر.', 'You should have studied more.'],
  ['ما كان ينبغي أن تقول ذلك.', 'You shouldn’t have said that.'],
  ['كان بإمكانك الفوز.', 'You could have won.'],
  ['كنت سأساعدك لكنني كنت مشغولاً.', 'I would have helped you but I was busy.']
], [
  ['You ___ have studied more.', ['should', 'would', 'could'], 'should', 'Should have + V3 = نصيحة ماضية.'],
  ['You ___ have said that.', ['shouldn’t', 'wouldn’t', 'couldn’t'], 'shouldn’t', 'Shouldn’t have = انتقاد.'],
  ['"should have" expresses:', ['regret / criticism', 'ability', 'permission'], 'regret / criticism', 'ندم/انتقاد.'],
  ['"could have" expresses:', ['past possibility', 'obligation', 'habit'], 'past possibility', 'إمكانية ماضية.']
]),

L(25, 'used to / be used to / get used to', [
  ['Used to', 'كان يعتاد'], ['Be used to', 'معتاد على'], ['Get used to', 'يتعوّد على'], ['Accustomed', 'معتاد'],
  ['Habit', 'عادة'], ['Past', 'ماضٍ'], ['Now', 'الآن'], ['Gradually', 'تدريجياً'],
  ['Familiar', 'مألوف'], ['Normally', 'عادةً']
], [
  ['كنت ألعب التنس عندما كنت صغيراً.', 'I used to play tennis when I was young.'],
  ['أنا معتاد على الاستيقاظ مبكراً.', 'I am used to waking up early.'],
  ['تعوّدت على الحياة هنا.', 'I got used to living here.'],
  ['هي معتادة على العمل تحت الضغط.', 'She is used to working under pressure.']
], [
  ['I ___ play tennis when I was young.', ['used to', 'am used to', 'get used to'], 'used to', 'Used to + V = عادة ماضية.'],
  ['I am used to ___ up early.', ['waking', 'wake', 'woke'], 'waking', 'Be used to + V-ing.'],
  ['"be used to" is followed by:', ['V-ing', 'V', 'to + V'], 'V-ing', 'Be used to + V-ing.'],
  ['"used to" expresses:', ['past habit', 'present habit', 'future'], 'past habit', 'عادة ماضية.']
]),

L(26, 'المصدر: أفعال تتبعها V-ing', [
  ['Enjoy', 'يستمتع'], ['Mind', 'يهتم / يمانع'], ['Avoid', 'يتجنب'], ['Suggest', 'يقترح'],
  ['Recommend', 'يوصي'], ['Consider', 'يفكر في'], ['Postpone', 'يؤجل'], ['Finish', 'ينتهي من'],
  ['Keep', 'يستمر في'], ['Admit', 'يعترف بـ']
], [
  ['أستمتع بالقراءة.', 'I enjoy reading.'],
  ['هل تمانع فتح النافذة؟', 'Do you mind opening the window?'],
  ['تجنب الكذب.', 'Avoid lying.'],
  ['أقترح الذهاب.', 'I suggest going.']
], [
  ['I enjoy ___.', ['reading', 'read', 'to read'], 'reading', 'Enjoy + V-ing.'],
  ['Do you mind ___ the window?', ['opening', 'open', 'to open'], 'opening', 'Mind + V-ing.'],
  ['"suggest" is followed by:', ['V-ing', 'to + V', 'V'], 'V-ing', 'Suggest + V-ing.'],
  ['"avoid" is followed by:', ['V-ing', 'to + V', 'V'], 'V-ing', 'Avoid + V-ing.']
]),

L(27, 'المصدر: أفعال تتبعها to + V', [
  ['Decide', 'يقرر'], ['Hope', 'يأمل'], ['Plan', 'يخطط'], ['Promise', 'يوعد'],
  ['Agree', 'يوافق'], ['Refuse', 'يرفض'], ['Offer', 'يعرض'], ['Want', 'يريد'],
  ['Need', 'يحتاج'], ['Manage', 'يتمكن من']
], [
  ['قررت أن أذهب.', 'I decided to go.'],
  ['أتمنى أن أراك.', 'I hope to see you.'],
  ['وعد بأن يساعدني.', 'He promised to help me.'],
  ['رفض أن يذهب.', 'He refused to go.']
], [
  ['I decided ___ go.', ['to', 'for', 'at'], 'to', 'Decide + to + V.'],
  ['He promised ___ help.', ['to', 'for', 'at'], 'to', 'Promise + to + V.'],
  ['"hope" is followed by:', ['to + V', 'V-ing', 'V'], 'to + V', 'Hope + to + V.'],
  ['"refuse" is followed by:', ['to + V', 'V-ing', 'V'], 'to + V', 'Refuse + to + V.']
]),

L(28, 'المصدر: تغير المعنى (remember/forget/stop/try)', [
  ['Remember', 'يتذكر'], ['Forget', 'ينسى'], ['Stop', 'يتوقف'], ['Try', 'يحاول / يجرب'],
  ['Regret', 'يندم'], ['Mean', 'يعني'], ['Need', 'يحتاج'], ['Go on', 'يستمر'],
  ['Like', 'يحب'], ['Would like', 'يود']
], [
  ['تذكرت أن أغلق الباب.', 'I remembered to lock the door.'],
  ['أتذكر إغلاق الباب.', 'I remember locking the door.'],
  ['توقف عن التدخين.', 'He stopped smoking.'],
  ['توقف ليدخن سيجارة.', 'He stopped to smoke.']
], [
  ['I remember ___ the door (having locked).', ['locking', 'to lock', 'lock'], 'locking', 'Remember + V-ing = يتذكر حدثاً ماضياً.'],
  ['He stopped ___ (quit).', ['smoking', 'to smoke', 'smoke'], 'smoking', 'Stop + V-ing = يتوقف عن.'],
  ['He stopped ___ (purpose).', ['to smoke', 'smoking', 'smoke'], 'to smoke', 'Stop to + V = يتوقف لـ.'],
  ['"regret + V-ing" means:', ['يندم على', 'يبلغ بخبر سيئ', 'يحاول'], 'يندم على', 'ندم على الماضي.']
]),

L(29, 'التسبب: have/get something done', [
  ['Have done', 'يُرتب لفعل شيء'], ['Get done', 'يُرتب لفعل شيء'], ['Have my hair cut', 'يقص شعره'], ['Get my car repaired', 'يصلح سيارته'],
  ['Have my house painted', 'يدهن منزله'], ['Service', 'صيانة'], ['Arrange', 'يرتب'], ['Hire', 'يستأجر'],
  ['Fix', 'يصلح'], ['Done', 'منتهٍ']
], [
  ['قصصت شعري.', 'I had my hair cut.'],
  ['أصلحت سيارتي.', 'I got my car repaired.'],
  ['دهنت منزلي.', 'I had my house painted.'],
  ['نظفت الحديقة.', 'I got my garden cleaned.']
], [
  ['I had my hair ___.', ['cut', 'cutting', 'to cut'], 'cut', 'Have + object + V3.'],
  ['I got my car ___.', ['repaired', 'repair', 'repairing'], 'repaired', 'Get + object + V3.'],
  ['Causative structure:', ['have/get + object + V3', 'have + V3', 'get + V-ing'], 'have/get + object + V3', 'التركيب الصحيح.'],
  ['It means:', ['arrange for something to be done', 'do something yourself', 'refuse to do'], 'arrange for something to be done', 'ترتيب فعل شيء.']
]),

L(30, 'الأسئلة: الفاعل مقابل المفعول', [
  ['Who', 'من'], ['What', 'ماذا'], ['Subject question', 'سؤال الفاعل'], ['Object question', 'سؤال المفعول'],
  ['Auxiliary', 'فعل مساعد'], ['Do', 'فعل مساعد'], ['Does', 'فعل مساعد'], ['Did', 'فعل مساعد'],
  ['Question word', 'أداة استفهام'], ['Answer', 'إجابة']
], [
  ['من اتصل؟', 'Who called?'],
  ['من اتصلت به؟', 'Who did you call?'],
  ['ماذا حدث؟', 'What happened?'],
  ['ماذا فعلت؟', 'What did you do?']
], [
  ['___ called you?', ['Who', 'Who did', 'Did who'], 'Who', 'سؤال فاعل بدون مساعد.'],
  ['Who ___ you call?', ['did', 'does', 'do'], 'did', 'سؤال مفعول يحتاج مساعداً.'],
  ['Subject questions don’t use:', ['auxiliary do/does/did', 'question word', 'verb'], 'auxiliary do/does/did', 'لا يستخدم المساعد.'],
  ['Object questions use:', ['auxiliary', 'no auxiliary', 'that'], 'auxiliary', 'يستخدم المساعد.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_B1.push(

L(31, 'Question Tags المتقدمة', [
  ['Isn’t it?', 'أليس كذلك؟'], ['Aren’t you?', 'ألست أنت؟'], ['Don’t you?', 'ألا تفعل؟'], ['Didn’t he?', 'ألم يفعل؟'],
  ['Won’t she?', 'ألن تفعل؟'], ['Hasn’t he?', 'ألم يفعل؟'], ['Can’t you?', 'ألا تستطيع؟'], ['Should we?', 'هل ينبغي؟'],
  ['Let’s', 'دعنا'], ['Shall we?', 'أليس كذلك؟ (دعنا)']
], [
  ['أنت طالب، أليس كذلك؟', 'You are a student, aren’t you?'],
  ['هي لن تأتي، أليس كذلك؟', 'She won’t come, will she?'],
  ['دعنا نذهب، أليس كذلك؟', 'Let’s go, shall we?'],
  ['هو لم ينهِ، أليس كذلك؟', 'He hasn’t finished, has he?']
], [
  ['You are a student, ___ you?', ['aren’t', 'don’t', 'didn’t'], 'aren’t', 'Tag مع are = aren’t.'],
  ['Let’s go, ___ we?', ['shall', 'will', 'do'], 'shall', 'بعد Let’s نستخدم shall we.'],
  ['After "Let’s", tag is:', ['shall we', 'will we', 'do we'], 'shall we', 'Shall we.'],
  ['With negative statement, tag is:', ['positive', 'negative', 'same'], 'positive', 'Tag عكس الجملة.']
]),

L(32, 'أدوات التعريف (متقدم)', [
  ['A', 'أداة تنكير'], ['An', 'أداة تنكير قبل متحرك'], ['The', 'أداة تعريف'], ['Zero article', 'بدون أداة'],
  ['Specific', 'محدد'], ['General', 'عام'], ['Unique', 'فريد'], ['First mention', 'الذكر الأول'],
  ['Second mention', 'الذكر الثاني'], ['Superlative', 'تفضيل']
], [
  ['رأيت كلباً. الكلب كان كبيراً.', 'I saw a dog. The dog was big.'],
  ['الشمس مشرقة.', 'The sun is shining.'],
  ['أحب الموسيقى.', 'I love music.'],
  ['هو الأفضل.', 'He is the best.']
], [
  ['I saw ___ dog.', ['a', 'an', 'the'], 'a', 'الذكر الأول = a.'],
  ['___ sun is bright.', ['The', 'A', 'An'], 'The', 'فريد = the.'],
  ['We use "the" for:', ['specific / unique', 'general', 'first mention'], 'specific / unique', 'المحدد/الفريد.'],
  ['Zero article is used with:', ['general plural / uncountable', 'specific', 'unique'], 'general plural / uncountable', 'الجمع العام/غير المعدود.']
]),

L(33, 'المحددات الكمية (متقدم)', [
  ['Both', 'كلا'], ['Either', 'أي من'], ['Neither', 'لا هذا ولا ذاك'], ['All', 'كل'],
  ['None', 'لا شيء'], ['Each', 'كل واحد'], ['Every', 'كل'], ['A few', 'قليل (معدود)'],
  ['A little', 'قليل (غير معدود)'], ['Plenty of', 'الكثير من']
], [
  ['كلا الفريقين فاز.', 'Both teams won.'],
  ['أي من الكتابين جيد.', 'Either book is good.'],
  ['لا أحد منهم جاء.', 'None of them came.'],
  ['كل طالب يجب أن يقرأ.', 'Each student must read.']
], [
  ['___ teams won.', ['Both', 'All', 'Either'], 'Both', 'Both للاثنين.'],
  ['___ of them came.', ['None', 'Neither', 'Both'], 'None', 'None = لا أحد.'],
  ['"both" is used for:', ['اثنين', 'أكثر من اثنين', 'واحد'], 'اثنين', 'للاثنين.'],
  ['"neither" means:', ['لا هذا ولا ذاك', 'كلاهما', 'أحدهما'], 'لا هذا ولا ذاك', 'لا هذا ولا ذاك.']
]),

L(34, 'so / such / too / enough (متقدم)', [
  ['So...that', 'لدرجة أن'], ['Such...that', 'لدرجة أن'], ['Too...to', 'أكثر من اللازم لـ'], ['Enough to', 'بما يكفي لـ'],
  ['So much', 'كثير جداً'], ['So many', 'عدد كبير جداً'], ['Such a', 'مثل هذا'], ['Too much', 'كثير جداً'],
  ['Too many', 'عدد كبير جداً'], ['Too few', 'قليل جداً']
], [
  ['كان الجو حاراً جداً لدرجة أننا لم نخرج.', 'It was so hot that we didn’t go out.'],
  ['كان يوماً جميلاً لدرجة أننا خرجنا.', 'It was such a beautiful day that we went out.'],
  ['هو صغير جداً على القيادة.', 'He is too young to drive.'],
  ['هو كبير بما يكفي للقيادة.', 'He is old enough to drive.']
], [
  ['It was ___ hot that we stayed inside.', ['so', 'such', 'too'], 'so', 'So + adj + that.'],
  ['It was ___ a beautiful day that we went out.', ['such', 'so', 'too'], 'such', 'Such + a + adj + noun.'],
  ['"too" + adjective + "to":', ['too young to drive', 'too young for drive', 'too young driving'], 'too young to drive', 'التركيب الصحيح.'],
  ['"enough" comes:', ['after adjective', 'before adjective', 'before verb'], 'after adjective', 'بعد الصفة.']
]),

L(35, 'أدوات الربط: التناقض', [
  ['Although', 'رغم أن'], ['Though', 'رغم أن'], ['Even though', 'حتى رغم أن'], ['Despite', 'رغم'],
  ['In spite of', 'رغم'], ['However', 'لكن'], ['Nevertheless', 'ومع ذلك'], ['Whereas', 'بينما'],
  ['While', 'بينما'], ['But', 'لكن']
], [
  ['رغم أنه متعب، فهو يعمل.', 'Although he is tired, he works.'],
  ['رغم التعب، فهو يعمل.', 'Despite being tired, he works.'],
  ['الجو بارد، لكنه خرج.', 'It is cold; however, he went out.'],
  ['أحب الشاي بينما تفضل هي القهوة.', 'I like tea, whereas she prefers coffee.']
], [
  ['___ he is tired, he works.', ['Although', 'Despite', 'However'], 'Although', 'Although + جملة.'],
  ['___ being tired, he works.', ['Despite', 'Although', 'However'], 'Despite', 'Despite + V-ing.'],
  ['Despite is followed by:', ['noun / V-ing', 'clause', 'verb'], 'noun / V-ing', 'اسم أو V-ing.'],
  ['However is a:', ['conjunction adverb', 'preposition', 'conjunction'], 'conjunction adverb', 'ظرف ربط.']
]),

L(36, 'أدوات الربط: السبب والنتيجة', [
  ['Because', 'لأن'], ['Since', 'بما أن'], ['As', 'بما أن'], ['Therefore', 'لذلك'],
  ['So', 'لذلك'], ['Consequently', 'وبالتالي'], ['Due to', 'بسبب'], ['Owing to', 'بسبب'],
  ['As a result', 'نتيجة لذلك'], ['That’s why', 'لهذا السبب']
], [
  ['تأخرت لأن الباص كان متأخراً.', 'I was late because the bus was late.'],
  ['كان المطر غزيراً، لذلك لم نخرج.', 'It was raining heavily; therefore, we didn’t go out.'],
  ['بسبب الطقس، ألغي الرحلة.', 'Due to the weather, the trip was cancelled.'],
  ['كنت متعباً، لهذا السبب نمت.', 'I was tired, that’s why I slept.']
], [
  ['I was late ___ the bus was late.', ['because', 'due to', 'therefore'], 'because', 'Because + جملة.'],
  ['___ the weather, the trip was cancelled.', ['Due to', 'Because', 'Therefore'], 'Due to', 'Due to + اسم.'],
  ['"therefore" means:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'لذلك.'],
  ['"due to" is followed by:', ['noun', 'clause', 'verb'], 'noun', 'اسم.']
]),

L(37, 'أدوات الربط: الهدف والنتيجة', [
  ['To', 'لـ'], ['In order to', 'لكي'], ['So as to', 'كي'], ['So that', 'كي'],
  ['In order that', 'كي'], ['For', 'لـ'], ['So', 'لذلك'], ['Such that', 'لدرجة أن'],
  ['Therefore', 'لذلك'], ['As a result', 'نتيجة لذلك']
], [
  ['أدرس لأنجح.', 'I study to pass.'],
  ['أدرس لكي أنجح.', 'I study in order to pass.'],
  ['أدرس كي أنجح.', 'I study so that I can pass.'],
  ['أنا هنا للتعلم.', 'I am here for learning.']
], [
  ['I study ___ pass.', ['to', 'for', 'so'], 'to', 'To + V.'],
  ['I study ___ that I can pass.', ['so', 'to', 'for'], 'so', 'So that + جملة.'],
  ['"in order to" is followed by:', ['V', 'V-ing', 'clause'], 'V', 'In order to + V.'],
  ['"so that" is followed by:', ['clause', 'V', 'noun'], 'clause', 'So that + جملة.']
]),

L(38, 'القلب (Inversion) - أساسي', [
  ['Never', 'أبداً'], ['Rarely', 'نادراً'], ['Seldom', 'نادراً'], ['Hardly', 'بالكاد'],
  ['No sooner', 'ما إن'], ['Not only', 'ليس فقط'], ['Little', 'قليلاً'], ['Under no circumstances', 'تحت أي ظرف'],
  ['On no account', 'لأي سبب'], ['At no time', 'في أي وقت']
], [
  ['لم أرَ شيئاً كهذا من قبل.', 'Never have I seen such a thing.'],
  ['نادراً ما أذهب إلى هناك.', 'Rarely do I go there.'],
  ['لم أكن أعلم بذلك.', 'Little did I know.'],
  ['ليس فقط هو ذكي، بل أيضاً مجتهد.', 'Not only is he smart, but he is also hardworking.']
], [
  ['Never ___ I seen such a thing.', ['have', 'did', 'was'], 'have', 'بعد Never نقلب الفعل المساعد.'],
  ['Rarely ___ I go there.', ['do', 'am', 'have'], 'do', 'بعد Rarely نقلب.'],
  ['Inversion means:', ['auxiliary before subject', 'subject before auxiliary', 'no subject'], 'auxiliary before subject', 'المساعد قبل الفاعل.'],
  ['After "never" at the beginning:', ['invert subject/auxiliary', 'normal order', 'no inversion'], 'invert subject/auxiliary', 'نقلب.']
]),

L(39, 'الجمل المشقوقة (Cleft Sentences)', [
  ['It was...that', 'كان...هو الذي'], ['It is...who', 'هو...الذي'], ['What...is', 'ما...هو'], ['What I need is', 'ما أحتاجه هو'],
  ['It is because', 'إنه بسبب'], ['The reason is', 'السبب هو'], ['All I want', 'كل ما أريده'], ['The thing that', 'الشيء الذي'],
  ['It was he who', 'كان هو من'], ['It was in 1990 that', 'كان ذلك في 1990']
], [
  ['ما أحتاجه هو المال.', 'What I need is money.'],
  ['كان أحمد هو من اتصل.', 'It was Ahmed who called.'],
  ['كان ذلك في عام 1990.', 'It was in 1990 that it happened.'],
  ['كل ما أريده هو السلام.', 'All I want is peace.']
], [
  ['___ I need is money.', ['What', 'That', 'It'], 'What', 'What I need is…'],
  ['It was Ahmed ___ called.', ['who', 'which', 'that'], 'who', 'It was… who للأشخاص.'],
  ['Cleft sentences emphasize:', ['part of sentence', 'whole sentence', 'nothing'], 'part of sentence', 'جزءاً من الجملة.'],
  ['"What I need is":', ['structure of cleft', 'question', 'negative'], 'structure of cleft', 'تركيب مشقوق.']
]),

L(40, 'الحذف والاستبدال (So/Neither do I)', [
  ['So do I', 'وأنا أيضاً'], ['Neither do I', 'وأنا أيضاً (نفي)'], ['So am I', 'وأنا أيضاً'], ['Neither am I', 'وأنا أيضاً (نفي)'],
  ['I do too', 'وأنا أيضاً'], ['I don’t either', 'وأنا أيضاً (نفي)'], ['So did I', 'وأنا أيضاً (ماضٍ)'], ['Neither did I', 'وأنا أيضاً (ماضٍ نفي)'],
  ['Neither can I', 'وأنا لا أستطيع أيضاً'], ['So can I', 'وأنا أستطيع أيضاً']
], [
  ['أحب القهوة. - وأنا أيضاً.', 'I like coffee. - So do I.'],
  ['لا أحب الشاي. - وأنا أيضاً.', 'I don’t like tea. - Neither do I.'],
  ['أنا متعب. - وأنا أيضاً.', 'I am tired. - So am I.'],
  ['لا أستطيع السباحة. - وأنا أيضاً.', 'I can’t swim. - Neither can I.']
], [
  ['I like coffee. - ___ do I.', ['So', 'Neither', 'Either'], 'So', 'So do I للإثبات.'],
  ['I don’t like tea. - ___ do I.', ['Neither', 'So', 'Either'], 'Neither', 'Neither do I للنفي.'],
  ['"So do I" means:', ['وأنا أيضاً', 'أنا لا', 'ربما'], 'وأنا أيضاً', 'اتفاق إيجابي.'],
  ['"Neither do I" means:', ['وأنا أيضاً (نفي)', 'وأنا أيضاً (إيجاب)', 'لا أعرف'], 'وأنا أيضاً (نفي)', 'اتفاق نفي.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_B1.push(

L(41, 'مفردات: العمل والحياة المهنية', [
  ['Career', 'مسار مهني'], ['Profession', 'مهنة'], ['Promotion', 'ترقية'], ['Resignation', 'استقالة'],
  ['Salary', 'راتب'], ['Benefits', 'مزايا'], ['Deadline', 'موعد نهائي'], ['Colleague', 'زميل'],
  ['Employee', 'موظف'], ['Employer', 'صاحب العمل']
], [
  ['أريد تحسين مسيرتي المهنية.', 'I want to improve my career.'],
  ['حصلت على ترقية.', 'I got a promotion.'],
  ['قدمت استقالتي.', 'I resigned.'],
  ['الراتب جيد والمزايا أفضل.', 'The salary is good and the benefits are better.']
], [
  ['She got a ___.', ['promotion', 'resignation', 'deadline'], 'promotion', 'ترقية.'],
  ['He ___ his resignation.', ['submitted', 'made', 'did'], 'submitted', 'قدم استقالته.'],
  ['"career" means:', ['مسار مهني', 'وظيفة', 'راتب'], 'مسار مهني', 'المسار المهني.'],
  ['"benefits" means:', ['مزايا', 'رواتب', 'خصومات'], 'مزايا', 'المزايا.']
]),

L(42, 'مفردات: مقابلات العمل', [
  ['CV', 'سيرة ذاتية'], ['Cover letter', 'خطاب تقديم'], ['Reference', 'توصية'], ['Shortlist', 'قائمة مختصرة'],
  ['Candidate', 'مرشح'], ['Qualification', 'مؤهل'], ['Experience', 'خبرة'], ['Strengths', 'نقاط قوة'],
  ['Weaknesses', 'نقاط ضعف'], ['Salary expectations', 'توقعات الراتب']
], [
  ['أرسلت سيرتي الذاتية.', 'I sent my CV.'],
  ['أحتاج خطاب تقديم.', 'I need a cover letter.'],
  ['ما هي توقعاتك للراتب؟', 'What are your salary expectations?'],
  ['ما هي نقاط قوتك وضعفك؟', 'What are your strengths and weaknesses?']
], [
  ['I sent my ___.', ['CV', 'reference', 'candidate'], 'CV', 'السيرة الذاتية.'],
  ['A person applying for a job:', ['candidate', 'employer', 'reference'], 'candidate', 'المرشح.'],
  ['"reference" means:', ['توصية', 'سيرة', 'مقابلة'], 'توصية', 'التوصية.'],
  ['"salary expectations":', ['توقعات الراتب', 'الراتب الحالي', 'مزايا'], 'توقعات الراتب', 'توقعات الراتب.']
]),

L(43, 'مفردات: التعليم والتعلم', [
  ['Curriculum', 'منهج'], ['Syllabus', 'مقرر'], ['Lecture', 'محاضرة'], ['Seminar', 'ندوة'],
  ['Tutorial', 'درس تعليمي'], ['Assignment', 'تكليف'], ['Deadline', 'موعد نهائي'], ['Grade', 'درجة'],
  ['Certificate', 'شهادة'], ['Qualification', 'مؤهل']
], [
  ['المنهج صعب هذا العام.', 'The curriculum is difficult this year.'],
  ['لدي محاضرة غداً.', 'I have a lecture tomorrow.'],
  ['سلمت التكليف قبل الموعد النهائي.', 'I submitted the assignment before the deadline.'],
  ['حصلت على شهادة.', 'I got a certificate.']
], [
  ['The school revised its ___ to include more project-based learning.', ['curriculum', 'lecture', 'grade'], 'curriculum', 'المنهج.'],
  ['I have a ___ tomorrow.', ['lecture', 'certificate', 'deadline'], 'lecture', 'المحاضرة.'],
  ['"deadline" means:', ['موعد نهائي', 'محاضرة', 'درجة'], 'موعد نهائي', 'الموعد النهائي.'],
  ['"qualification" means:', ['مؤهل', 'شهادة', 'منهج'], 'مؤهل', 'المؤهل.']
]),

L(44, 'مفردات: الحياة الجامعية', [
  ['Campus', 'حرم جامعي'], ['Dormitory', 'سكن جامعي'], ['Faculty', 'كلية'], ['Semester', 'فصل دراسي'],
  ['Scholarship', 'منحة'], ['Tuition', 'رسوم دراسية'], ['Graduation', 'تخرج'], ['Alumnus', 'خريج'],
  ['Student union', 'اتحاد الطلاب'], ['Professor', 'أستاذ جامعي']
], [
  ['الحرم الجامعي كبير.', 'The campus is big.'],
  ['أعيش في السكن الجامعي.', 'I live in the dormitory.'],
  ['حصلت على منحة دراسية.', 'I got a scholarship.'],
  ['التخرج في يونيو.', 'Graduation is in June.']
], [
  ['I live in the ___.', ['dormitory', 'campus', 'faculty'], 'dormitory', 'السكن الجامعي.'],
  ['I got a ___.', ['scholarship', 'tuition', 'graduation'], 'scholarship', 'المنحة.'],
  ['"tuition" means:', ['رسوم دراسية', 'منحة', 'فصل'], 'رسوم دراسية', 'الرسوم.'],
  ['"campus" means:', ['حرم جامعي', 'سكن', 'كلية'], 'حرم جامعي', 'الحرم الجامعي.']
]),

L(45, 'مفردات: الصحة واللياقة', [
  ['Fitness', 'لياقة'], ['Workout', 'تمرين'], ['Gym', 'نادٍ رياضي'], ['Exercise', 'تمرين'],
  ['Muscle', 'عضلة'], ['Stamina', 'تحمل'], ['Injury', 'إصابة'], ['Warm-up', 'إحماء'],
  ['Stretch', 'يتمدد'], ['Trainer', 'مدرب']
], [
  ['أذهب إلى النادي كل يوم.', 'I go to the gym every day.'],
  ['أحتاج لتمرين.', 'I need a workout.'],
  ['أصبت في المباراة.', 'I got injured in the match.'],
  ['الإحماء مهم.', 'Warm-up is important.']
], [
  ['I go to the ___.', ['gym', 'fitness', 'muscle'], 'gym', 'النادي.'],
  ['I got an ___.', ['injury', 'exercise', 'trainer'], 'injury', 'الإصابة.'],
  ['"stamina" means:', ['تحمل', 'عضلة', 'إحماء'], 'تحمل', 'التحمل.'],
  ['"workout" means:', ['تمرين', 'عضلة', 'نادٍ'], 'تمرين', 'التمرين.']
]),

L(46, 'مفردات: الغذاء والتغذية', [
  ['Nutrition', 'تغذية'], ['Diet', 'نظام غذائي'], ['Calories', 'سعرات حرارية'], ['Protein', 'بروتين'],
  ['Carbohydrates', 'كربوهيدرات'], ['Vitamins', 'فيتامينات'], ['Balanced diet', 'نظام متوازن'],
  ['Junk food', 'طعام غير صحي'], ['Organic', 'عضوي'], ['Vegetarian', 'نباتي']
], [
  ['تحتاج نظاماً غذائياً متوازناً.', 'You need a balanced diet.'],
  ['كم عدد السعرات؟', 'How many calories?'],
  ['البروتين مهم للعضلات.', 'Protein is important for muscles.'],
  ['الأكل الصحي أفضل.', 'Healthy food is better.']
], [
  ['You need a balanced ___.', ['diet', 'calories', 'protein'], 'diet', 'النظام الغذائي.'],
  ['Protein is important for ___.', ['muscles', 'calories', 'vitamins'], 'muscles', 'العضلات.'],
  ['"calories" means:', ['سعرات حرارية', 'بروتين', 'فيتامينات'], 'سعرات حرارية', 'السعرات.'],
  ['"vegetarian" means:', ['نباتي', 'لحوم', 'عضوي'], 'نباتي', 'نباتي.']
]),

L(47, 'مفردات: النوم والراحة', [
  ['Insomnia', 'أرق'], ['Nap', 'قيلولة'], ['Sleep deprivation', 'حرمان من النوم'], ['Bedtime', 'وقت النوم'],
  ['Alarm', 'منبه'], ['Exhausted', 'منهك'], ['Refresh', 'ينعش'], ['Rest', 'راحة'],
  ['Dream', 'حلم'], ['Snore', 'يشخر']
], [
  ['أعاني من الأرق.', 'I suffer from insomnia.'],
  ['آخذ قيلولة قصيرة.', 'I take a short nap.'],
  ['أنا منهك.', 'I am exhausted.'],
  ['أحتاج للراحة.', 'I need to rest.']
], [
  ['A person who has difficulty sleeping may say, “I suffer from ___.”', ['insomnia', 'nap', 'alarm'], 'insomnia', 'الأرق.'],
  ['I take a short ___.', ['nap', 'dream', 'rest'], 'nap', 'قيلولة.'],
  ['"exhausted" means:', ['منهك', 'منعش', 'نائم'], 'منهك', 'منهك.'],
  ['"refresh" means:', ['ينعش', 'ينام', 'يحلم'], 'ينعش', 'ينعش.']
]),

L(48, 'مفردات: التوتر والصحة النفسية', [
  ['Stress', 'توتر'], ['Anxiety', 'قلق'], ['Depression', 'اكتئاب'], ['Therapy', 'علاج'],
  ['Relax', 'يسترخي'], ['Meditation', 'تأمل'], ['Well-being', 'رفاهية'], ['Cope', 'يتعامل'],
  ['Pressure', 'ضغط'], ['Support', 'دعم']
], [
  ['أعاني من التوتر.', 'I suffer from stress.'],
  ['أحتاج للاسترخاء.', 'I need to relax.'],
  ['التأمل يساعد.', 'Meditation helps.'],
  ['الصحة النفسية مهمة.', 'Mental health is important.']
], [
  ['I suffer from ___.', ['stress', 'support', 'therapy'], 'stress', 'التوتر.'],
  ['___ helps.', ['Meditation', 'Pressure', 'Anxiety'], 'Meditation', 'التأمل.'],
  ['"anxiety" means:', ['قلق', 'توتر', 'اكتئاب'], 'قلق', 'القلق.'],
  ['"cope" means:', ['يتعامل', 'يسترخي', 'ينام'], 'يتعامل', 'يتعامل.']
]),

L(49, 'مفردات: البيئة والمناخ', [
  ['Climate change', 'تغير المناخ'], ['Global warming', 'الاحتباس الحراري'], ['Greenhouse effect', 'تأثير الدفيئة'],
  ['Carbon footprint', 'بصمة كربونية'], ['Emission', 'انبعاث'], ['Sustainable', 'مستدام'],
  ['Renewable', 'متجدد'], ['Deforestation', 'إزالة الغابات'], ['Ecosystem', 'نظام بيئي'], ['Biodiversity', 'تنوع حيوي']
], [
  ['تغير المناخ مشكلة كبيرة.', 'Climate change is a big problem.'],
  ['يجب تقليل الانبعاثات.', 'We must reduce emissions.'],
  ['الطاقة المتجددة مهمة.', 'Renewable energy is important.'],
  ['إزالة الغابات خطيرة.', 'Deforestation is dangerous.']
], [
  ['___ change is a big problem.', ['Climate', 'Carbon', 'Global'], 'Climate', 'تغير المناخ.'],
  ['We must reduce ___.', ['emissions', 'ecosystems', 'footprints'], 'emissions', 'الانبعاثات.'],
  ['"sustainable" means:', ['مستدام', 'متجدد', 'خطير'], 'مستدام', 'مستدام.'],
  ['"biodiversity" means:', ['تنوع حيوي', 'انبعاث', 'غابات'], 'تنوع حيوي', 'التنوع الحيوي.']
]),

L(50, 'مفردات: التلوث وإعادة التدوير', [
  ['Pollution', 'تلوث'], ['Waste', 'نفايات'], ['Recycle', 'يعيد التدوير'], ['Reuse', 'يعيد الاستخدام'],
  ['Reduce', 'يقلل'], ['Landfill', 'مكب نفايات'], ['Plastic', 'بلاستيك'], ['Toxic', 'سام'],
  ['Contaminate', 'يلوث'], ['Dispose', 'يتخلص']
], [
  ['التلوث يزداد.', 'Pollution is increasing.'],
  ['يجب إعادة التدوير.', 'We should recycle.'],
  ['البلاستيك خطر.', 'Plastic is dangerous.'],
  ['تخلص من النفايات بشكل صحيح.', 'Dispose of waste properly.']
], [
  ['We should ___.', ['recycle', 'pollute', 'contaminate'], 'recycle', 'إعادة التدوير.'],
  ['___ is dangerous.', ['Plastic', 'Waste', 'Recycle'], 'Plastic', 'البلاستيك.'],
  ['"toxic" means:', ['سام', 'آمن', 'نظيف'], 'سام', 'سام.'],
  ['"landfill" means:', ['مكب نفايات', 'مصنع', 'حديقة'], 'مكب نفايات', 'مكب النفايات.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_B1.push(

L(51, 'مفردات: الطاقة المتجددة', [
  ['Solar', 'شمسي'], ['Wind', 'رياح'], ['Hydro', 'مائي'], ['Geothermal', 'حراري أرضي'],
  ['Renewable', 'متجدد'], ['Sustainable', 'مستدام'], ['Fossil fuel', 'وقود أحفوري'], ['Carbon', 'كربون'],
  ['Emission', 'انبعاث'], ['Source', 'مصدر']
], [
  ['الطاقة الشمسية نظيفة.', 'Solar energy is clean.'],
  ['طاقة الرياح متجددة.', 'Wind power is renewable.'],
  ['يجب التوقف عن الوقود الأحفوري.', 'We should stop fossil fuels.'],
  ['يمكن استخدام مصادر متجددة.', 'We can use renewable sources.']
], [
  ['___ energy is clean.', ['Solar', 'Fossil', 'Carbon'], 'Solar', 'الشمسية.'],
  ['Wind power is ___.', ['renewable', 'fossil', 'toxic'], 'renewable', 'متجددة.'],
  ['"fossil fuel" means:', ['وقود أحفوري', 'طاقة شمسية', 'رياح'], 'وقود أحفوري', 'الوقود الأحفوري.'],
  ['"emission" means:', ['انبعاثات', 'مصادر', 'كربون'], 'انبعاثات', 'الانبعاثات.']
]),

L(52, 'مفردات: التكنولوجيا والابتكار', [
  ['Innovation', 'ابتكار'], ['Invention', 'اختراع'], ['Breakthrough', 'اختراق'], ['Gadget', 'أداة'],
  ['Device', 'جهاز'], ['High-tech', 'عالي التقنية'], ['Upgrade', 'ترقية'], ['Obsolete', 'متقادم'],
  ['Cutting-edge', 'رائد'], ['Prototype', 'نموذج أولي']
], [
  ['هذه تقنية رائدة.', 'This is cutting-edge technology.'],
  ['يحتاج الجهاز لتحديث.', 'The device needs an upgrade.'],
  ['الاختراع مذهل.', 'The invention is amazing.'],
  ['الطرق التقليدية أصبحت متقادمة.', 'Traditional methods have become obsolete.']
], [
  ['This is ___ technology.', ['cutting-edge', 'obsolete', 'fossil'], 'cutting-edge', 'رائد.'],
  ['The device needs an ___.', ['upgrade', 'invention', 'device'], 'upgrade', 'ترقية.'],
  ['"innovation" means:', ['ابتكار', 'اختراع', 'تقنية'], 'ابتكار', 'الابتكار.'],
  ['"obsolete" means:', ['متقادم', 'رائد', 'جديد'], 'متقادم', 'متقادم.']
]),

L(53, 'مفردات: الإنترنت والتواصل الاجتماعي', [
  ['Platform', 'منصة'], ['Viral', 'فيروسي'], ['Influencer', 'مؤثر'], ['Content', 'محتوى'],
  ['Privacy', 'خصوصية'], ['Cybersecurity', 'أمن سيبراني'], ['Digital footprint', 'بصمة رقمية'], ['Online', 'عبر الإنترنت'],
  ['Upload', 'يرفع'], ['Download', 'يحمّل']
], [
  ['الفيديو أصبح فيروسياً.', 'The video went viral.'],
  ['المؤثر مشهور.', 'The influencer is famous.'],
  ['الخصوصية مهمة.', 'Privacy is important.'],
  ['لدي بصمة رقمية.', 'I have a digital footprint.']
], [
  ['The video went ___.', ['viral', 'online', 'content'], 'viral', 'فيروسي.'],
  ['Users should review their settings to protect their online ___.', ['Privacy', 'Content', 'Platform'], 'Privacy', 'الخصوصية.'],
  ['"influencer" means:', ['مؤثر', 'منصة', 'محتوى'], 'مؤثر', 'المؤثر.'],
  ['"cybersecurity" means:', ['أمن سيبراني', 'خصوصية', 'إنترنت'], 'أمن سيبراني', 'الأمن السيبراني.']
]),

L(54, 'مفردات: الذكاء الاصطناعي', [
  ['Artificial intelligence', 'ذكاء اصطناعي'], ['Machine learning', 'تعلم آلي'], ['Algorithm', 'خوارزمية'], ['Robot', 'روبوت'],
  ['Automation', 'أتمتة'], ['Data', 'بيانات'], ['Programming', 'برمجة'], ['Chatbot', 'روبوت محادثة'],
  ['Autonomous', 'ذاتي'], ['Virtual', 'افتراضي']
], [
  ['الذكاء الاصطناعي يتطور بسرعة.', 'AI is developing quickly.'],
  ['الخوارزمية تحلل البيانات.', 'The algorithm analyses data.'],
  ['الروبوتات تعمل في المصانع.', 'Robots work in factories.'],
  ['الأتمتة توفر الوقت.', 'Automation saves time.']
], [
  ['AI means:', ['artificial intelligence', 'automatic internet', 'advanced input'], 'artificial intelligence', 'الذكاء الاصطناعي.'],
  ['___ analyses data.', ['Algorithm', 'Robot', 'Chatbot'], 'Algorithm', 'الخوارزمية.'],
  ['"automation" means:', ['أتمتة', 'برمجة', 'بيانات'], 'أتمتة', 'الأتمتة.'],
  ['"autonomous" means:', ['ذاتي', 'افتراضي', 'آلي'], 'ذاتي', 'ذاتي.']
]),

L(55, 'مفردات: السفر والسياحة', [
  ['Destination', 'وجهة'], ['Itinerary', 'خطة رحلة'], ['Accommodation', 'إقامة'], ['Sightseeing', 'مشاهدة المعالم'],
  ['Souvenir', 'تذكار'], ['Tourist attraction', 'معلم سياحي'], ['Package tour', 'رحلة منظمة'],
  ['Backpacking', 'سفر بالحقيبة'], ['Local cuisine', 'مأكولات محلية'], ['Travel insurance', 'تأمين سفر']
], [
  ['ما هي وجهتك؟', 'What is your destination?'],
  ['أحتاج خطة رحلة.', 'I need an itinerary.'],
  ['الإقامة جيدة.', 'The accommodation is good.'],
  ['أحب المأكولات المحلية.', 'I love local cuisine.']
], [
  ['What is your ___?', ['destination', 'souvenir', 'itinerary'], 'destination', 'الوجهة.'],
  ['I need an ___.', ['itinerary', 'accommodation', 'souvenir'], 'itinerary', 'خطة الرحلة.'],
  ['"accommodation" means:', ['إقامة', 'وجهة', 'تذكار'], 'إقامة', 'الإقامة.'],
  ['"souvenir" means:', ['تذكار', 'رحلة', 'وجهة'], 'تذكار', 'التذكار.']
]),

L(56, 'مفردات: النقل والمرور', [
  ['Traffic jam', 'زحام مروري'], ['Rush hour', 'ساعة الذروة'], ['Public transport', 'نقل عام'], ['Fare', 'أجرة'],
  ['Pedestrian', 'مشاة'], ['Cyclist', 'راكب دراجة'], ['Lane', 'مسار'], ['Motorway', 'طريق سريع'],
  ['Traffic lights', 'إشارة مرور'], ['Pedestrian crossing', 'معبر مشاة']
], [
  ['الزحام المروري فظيع.', 'The traffic jam is terrible.'],
  ['أستخدم النقل العام.', 'I use public transport.'],
  ['ساعة الذروة مزدحمة.', 'Rush hour is crowded.'],
  ['هناك إشارة مرور.', 'There are traffic lights.']
], [
  ['We were late because a serious ___ blocked the main road.', ['traffic jam', 'fare', 'lane'], 'traffic jam', 'الزحام المروري.'],
  ['I use public ___.', ['transport', 'pedestrian', 'fare'], 'transport', 'النقل.'],
  ['"fare" means:', ['أجرة', 'مسار', 'زحام'], 'أجرة', 'الأجرة.'],
  ['"pedestrian" means:', ['مشاة', 'سائق', 'راكب دراجة'], 'مشاة', 'المشاة.']
]),

L(57, 'مفردات: الإقامة والسكن', [
  ['Rent', 'إيجار'], ['Mortgage', 'رهن عقاري'], ['Landlord', 'مالك'], ['Tenant', 'مستأجر'],
  ['Lease', 'عقد إيجار'], ['Utilities', 'خدمات'], ['Furnished', 'مفروش'], ['Deposit', 'وديعة'],
  ['Neighbourhood', 'حي'], ['Move in', 'ينتقل للسكن']
], [
  ['أدفع الإيجار شهرياً.', 'I pay rent monthly.'],
  ['المالك لطيف.', 'The landlord is kind.'],
  ['الشقة مفروشة.', 'The flat is furnished.'],
  ['أحتاج وديعة.', 'I need a deposit.']
], [
  ['I pay ___.', ['rent', 'deposit', 'lease'], 'rent', 'الإيجار.'],
  ['The ___ agreed to repair the leaking roof before the new tenant moved in.', ['landlord', 'tenant', 'deposit'], 'landlord', 'المالك.'],
  ['"mortgage" means:', ['رهن عقاري', 'إيجار', 'وديعة'], 'رهن عقاري', 'الرهن العقاري.'],
  ['"furnished" means:', ['مفروش', 'فارغ', 'جديد'], 'مفروش', 'مفروش.']
]),

L(58, 'مفردات: المال والبنوك', [
  ['Account', 'حساب'], ['Interest rate', 'سعر فائدة'], ['Loan', 'قرض'], ['Mortgage', 'رهن عقاري'],
  ['Currency', 'عملة'], ['Exchange rate', 'سعر صرف'], ['Transfer', 'تحويل'], ['Withdraw', 'يسحب'],
  ['Deposit', 'يودع'], ['Savings', 'مدخرات']
], [
  ['أريد فتح حساب.', 'I want to open an account.'],
  ['ما سعر الفائدة؟', 'What is the interest rate?'],
  ['أحتاج قرضاً.', 'I need a loan.'],
  ['أريد تحويل الأموال.', 'I want to transfer money.']
], [
  ['I want to open an ___.', ['account', 'loan', 'transfer'], 'account', 'الحساب.'],
  ['What is the ___ rate?', ['interest', 'transfer', 'exchange'], 'interest', 'سعر الفائدة.'],
  ['"loan" means:', ['قرض', 'حساب', 'عملة'], 'قرض', 'القرض.'],
  ['"withdraw" means:', ['يسحب', 'يودع', 'يحول'], 'يسحب', 'يسحب.']
]),

L(59, 'مفردات: التسوق والاستهلاكية', [
  ['Consumer', 'مستهلك'], ['Brand', 'ماركة'], ['Discount', 'خصم'], ['Bargain', 'صفقة'],
  ['Refund', 'استرداد'], ['Warranty', 'ضمان'], ['Purchase', 'شراء'], ['Receipt', 'إيصال'],
  ['Loyalty card', 'بطاقة ولاء'], ['Shopping spree', 'جولة تسوق']
], [
  ['المستهلك يشتري كثيراً.', 'The consumer buys a lot.'],
  ['هذه ماركة مشهورة.', 'This is a famous brand.'],
  ['كانت صفقة رابحة.', 'It was a bargain.'],
  ['أريد استرداد أموالي.', 'I want a refund.']
], [
  ['This is a famous ___.', ['brand', 'refund', 'bargain'], 'brand', 'الماركة.'],
  ['It was a ___.', ['bargain', 'brand', 'receipt'], 'bargain', 'الصفقة.'],
  ['"consumer" means:', ['مستهلك', 'بائع', 'ماركة'], 'مستهلك', 'المستهلك.'],
  ['"purchase" means:', ['شراء', 'بيع', 'استرداد'], 'شراء', 'الشراء.']
]),

L(60, 'مفردات: الإعلانات', [
  ['Advertisement', 'إعلان'], ['Commercial', 'إعلان تجاري'], ['Campaign', 'حملة'], ['Slogan', 'شعار'],
  ['Target audience', 'جمهور مستهدف'], ['Billboard', 'لوحة إعلانية'], ['Sponsor', 'راعٍ'], ['Promote', 'يروّج'],
  ['Brand awareness', 'وعي بالعلامة'], ['Endorse', 'يؤيد']
], [
  ['الإعلان مشهور.', 'The advertisement is famous.'],
  ['الحملة الإعلانية ناجحة.', 'The advertising campaign is successful.'],
  ['الشعار جذاب.', 'The slogan is catchy.'],
  ['الجمهور المستهدف شباب.', 'The target audience is young.']
], [
  ['The television ___ introduced the product to millions of viewers.', ['advertisement', 'slogan', 'campaign'], 'advertisement', 'الإعلان.'],
  ['The short phrase Just do it is an example of a memorable ___.', ['slogan', 'campaign', 'brand'], 'slogan', 'الشعار.'],
  ['"campaign" means:', ['حملة', 'إعلان', 'شعار'], 'حملة', 'الحملة.'],
  ['"target audience" means:', ['الجمهور المستهدف', 'الراعي', 'الشعار'], 'الجمهور المستهدف', 'الجمهور المستهدف.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_B1.push(

L(61, 'مفردات: الإعلام والأخبار', [
  ['Headline', 'عنوان رئيسي'], ['Journalist', 'صحفي'], ['Broadcast', 'بث'], ['Media', 'إعلام'],
  ['Coverage', 'تغطية'], ['Breaking news', 'خبر عاجل'], ['Source', 'مصدر'], ['Interview', 'مقابلة'],
  ['Article', 'مقال'], ['Editorial', 'مقال افتتاحي']
], [
  ['العنوان الرئيسي مثير.', 'The headline is shocking.'],
  ['الصحفي يكتب مقالاً.', 'The journalist writes an article.'],
  ['البث مباشر.', 'The broadcast is live.'],
  ['المصدر موثوق.', 'The source is reliable.']
], [
  ['The newspaper\'s front-page ___ revealed the unexpected election result.', ['headline', 'source', 'coverage'], 'headline', 'العنوان.'],
  ['Before quoting a statistic, check whether the ___ is reliable.', ['source', 'headline', 'article'], 'source', 'المصدر.'],
  ['"breaking news" means:', ['خبر عاجل', 'مقال', 'مقابلة'], 'خبر عاجل', 'خبر عاجل.'],
  ['"editorial" means:', ['مقال افتتاحي', 'خبر', 'تغطية'], 'مقال افتتاحي', 'مقال افتتاحي.']
]),

L(62, 'مفردات: التلفاز والبث', [
  ['Channel', 'قناة'], ['Streaming service', 'خدمة بث'], ['Series', 'مسلسل'], ['Episode', 'حلقة'],
  ['Season', 'موسم'], ['Documentary', 'وثائقي'], ['Reality show', 'برنامج واقعي'], ['Sitcom', 'مسلسل كوميدي'],
  ['Subtitle', 'ترجمة'], ['Binge-watch', 'مشاهدة متواصلة']
], [
  ['المسلسل رائع.', 'The series is great.'],
  ['شاهدت الحلقة الأخيرة.', 'I watched the last episode.'],
  ['الوثائقي مفيد.', 'The documentary is useful.'],
  ['أشاهد مع الترجمة.', 'I watch with subtitles.']
], [
  ['I watched the last ___.', ['episode', 'season', 'series'], 'episode', 'الحلقة.'],
  ['The ___ explored the history of the Nile using interviews and archive footage.', ['documentary', 'sitcom', 'channel'], 'documentary', 'الوثائقي.'],
  ['"binge-watch" means:', ['مشاهدة متواصلة', 'بث', 'ترجمة'], 'مشاهدة متواصلة', 'المشاهدة المتواصلة.'],
  ['"streaming service" means:', ['خدمة بث', 'قناة', 'مسلسل'], 'خدمة بث', 'خدمة البث.']
]),

L(63, 'مفردات: السينما والأفلام', [
  ['Plot', 'حبكة'], ['Character', 'شخصية'], ['Director', 'مخرج'], ['Soundtrack', 'موسيقى تصويرية'],
  ['Sequel', 'جزء ثانٍ'], ['Prequel', 'جزء سابق'], ['Special effects', 'مؤثرات خاصة'], ['Cast', 'طاقم الممثلين'],
  ['Box office', 'شباك التذاكر'], ['Screenplay', 'سيناريو']
], [
  ['الحبكة مثيرة.', 'The plot is exciting.'],
  ['الشخصية الرئيسية رائعة.', 'The main character is great.'],
  ['الموسيقى التصويرية جميلة.', 'The soundtrack is beautiful.'],
  ['المخرج مشهور.', 'The director is famous.']
], [
  ['The film\'s unexpected twist made the ___ exciting.', ['plot', 'cast', 'sequel'], 'plot', 'الحبكة.'],
  ['The film\'s emotional ___ combined orchestral music with traditional instruments.', ['soundtrack', 'plot', 'cast'], 'soundtrack', 'الموسيقى.'],
  ['"sequel" means:', ['جزء ثانٍ', 'جزء سابق', 'حبكة'], 'جزء ثانٍ', 'الجزء الثاني.'],
  ['"cast" means:', ['طاقم الممثلين', 'مخرج', 'مؤثرات'], 'طاقم الممثلين', 'طاقم الممثلين.']
]),

L(64, 'مفردات: الموسيقى والفنون', [
  ['Genre', 'نوع فني'], ['Melody', 'لحن'], ['Lyrics', 'كلمات الأغنية'], ['Rhythm', 'إيقاع'],
  ['Orchestra', 'أوركسترا'], ['Conductor', 'قائد أوركسترا'], ['Exhibit', 'معرض'], ['Gallery', 'صالة عرض'],
  ['Masterpiece', 'تحفة فنية'], ['Sculpture', 'نحت']
], [
  ['هذه الأغنية جميلة.', 'This song is beautiful.'],
  ['كلمات الأغنية رائعة.', 'The lyrics are beautiful.'],
  ['المعرض مثير.', 'The exhibition is interesting.'],
  ['النحت تحفة فنية.', 'The sculpture is a masterpiece.']
], [
  ['The ___ are beautiful.', ['lyrics', 'melody', 'rhythm'], 'lyrics', 'الكلمات.'],
  ['The museum displayed a marble ___ created by a local artist.', ['sculpture', 'lyrics', 'genre'], 'sculpture', 'النحت.'],
  ['"genre" means:', ['نوع فني', 'لحن', 'إيقاع'], 'نوع فني', 'النوع الفني.'],
  ['"gallery" means:', ['صالة عرض', 'أوركسترا', 'نحت'], 'صالة عرض', 'صالة العرض.']
]),

L(65, 'مفردات: الأدب والقراءة', [
  ['Novel', 'رواية'], ['Poetry', 'شعر'], ['Author', 'مؤلف'], ['Plot', 'حبكة'],
  ['Character', 'شخصية'], ['Fiction', 'خيال'], ['Non-fiction', 'غير خيالي'], ['Biography', 'سيرة'],
  ['Autobiography', 'سيرة ذاتية'], ['Bestseller', 'الأكثر مبيعاً']
], [
  ['أقرأ رواية.', 'I am reading a novel.'],
  ['المؤلف مشهور.', 'The author is famous.'],
  ['أحب الشعر.', 'I love poetry.'],
  ['هذه السيرة الذاتية مؤثرة.', 'This autobiography is touching.']
], [
  ['I am reading a ___.', ['novel', 'author', 'poetry'], 'novel', 'الرواية.'],
  ['The ___ discussed her new novel during a public reading.', ['author', 'novel', 'plot'], 'author', 'المؤلف.'],
  ['"fiction" means:', ['خيال', 'واقع', 'شعر'], 'خيال', 'الخيال.'],
  ['"biography" means:', ['سيرة', 'رواية', 'شعر'], 'سيرة', 'السيرة.']
]),

L(66, 'مفردات: الرياضة والتمارين', [
  ['Athlete', 'رياضي'], ['Championship', 'بطولة'], ['Tournament', 'دورة'], ['Referee', 'حكم'],
  ['Spectator', 'متفرج'], ['Score', 'نتيجة'], ['Coach', 'مدرب'], ['Teammate', 'زميل فريق'],
  ['Opponent', 'خصم'], ['Medal', 'ميدالية']
], [
  ['الفريق فاز بالمباراة.', 'The team won the match.'],
  ['البطولة تبدأ غداً.', 'The championship starts tomorrow.'],
  ['الحكم أعطى بطاقة حمراء.', 'The referee gave a red card.'],
  ['فاز بالميدالية الذهبية.', 'He won the gold medal.']
], [
  ['The ___ starts tomorrow.', ['championship', 'medal', 'score'], 'championship', 'البطولة.'],
  ['The ___ gave a red card.', ['referee', 'coach', 'spectator'], 'referee', 'الحكم.'],
  ['"spectator" means:', ['متفرج', 'لاعب', 'مدرب'], 'متفرج', 'المتفرج.'],
  ['"opponent" means:', ['خصم', 'زميل', 'حكم'], 'خصم', 'الخصم.']
]),

L(67, 'مفردات: الهوايات ووقت الفراغ', [
  ['Hobby', 'هواية'], ['Pastime', 'تسلية'], ['Collect', 'يجمع'], ['Photography', 'تصوير'],
  ['Gardening', 'بستنة'], ['Knitting', 'حياكة'], ['Chess', 'شطرنج'], ['Fishing', 'صيد'],
  ['Hiking', 'مشي طويل'], ['Painting', 'رسم']
], [
  ['هوايتي التصوير.', 'My hobby is photography.'],
  ['أحب جمع الطوابع.', 'I love collecting stamps.'],
  ['البستنة مريحة.', 'Gardening is relaxing.'],
  ['ألعب الشطرنج.', 'I play chess.']
], [
  ['My ___ is photography.', ['hobby', 'pastime', 'collect'], 'hobby', 'الهواية.'],
  ['I love ___ stamps.', ['collecting', 'collect', 'collection'], 'collecting', 'جمع.'],
  ['"pastime" means:', ['تسلية', 'هواية', 'عمل'], 'تسلية', 'التسلية.'],
  ['"knitting" means:', ['حياكة', 'رسم', 'صيد'], 'حياكة', 'الحياكة.']
]),

L(68, 'مفردات: الطعام والطبخ', [
  ['Recipe', 'وصفة'], ['Ingredient', 'مكوّن'], ['Cuisine', 'مطبخ / طعام'], ['Grill', 'يشوي'],
  ['Roast', 'يحمّر'], ['Boil', 'يغلي'], ['Fry', 'يقلي'], ['Bake', 'يخبز'],
  ['Seasoning', 'توابل'], ['Delicious', 'لذيذ']
], [
  ['الوصفة سهلة.', 'The recipe is easy.'],
  ['ما هي المكونات؟', 'What are the ingredients?'],
  ['الطعام لذيذ.', 'The food is delicious.'],
  ['أحب المأكولات الإيطالية.', 'I love Italian cuisine.']
], [
  ['The ___ explains how to prepare the dish step by step.', ['recipe', 'cuisine', 'seasoning'], 'recipe', 'الوصفة.'],
  ['The food is ___.', ['delicious', 'cuisine', 'ingredient'], 'delicious', 'لذيذ.'],
  ['"cuisine" means:', ['مطبخ / طعام', 'وصفة', 'مكون'], 'مطبخ / طعام', 'المطبخ.'],
  ['"seasoning" means:', ['توابل', 'مكون', 'وصفة'], 'توابل', 'التوابل.']
]),

L(69, 'مفردات: المطاعم وتناول الطعام خارجاً', [
  ['Reservation', 'حجز'], ['Menu', 'قائمة'], ['Waiter', 'نادل'], ['Bill', 'فاتورة'],
  ['Tip', 'بقشيش'], ['Starter', 'مقبلات'], ['Main course', 'طبق رئيسي'], ['Dessert', 'حلوى'],
  ['Takeaway', 'طلب خارجي'], ['Vegetarian', 'نباتي']
], [
  ['لدي حجز.', 'I have a reservation.'],
  ['القائمة متنوعة.', 'The menu is varied.'],
  ['أريد الفاتورة.', 'I want the bill.'],
  ['سأطلب طبقاً رئيسياً.', 'I will order a main course.']
], [
  ['I have a ___.', ['reservation', 'bill', 'tip'], 'reservation', 'الحجز.'],
  ['I want the ___.', ['bill', 'menu', 'tip'], 'bill', 'الفاتورة.'],
  ['"tip" means:', ['بقشيش', 'فاتورة', 'حجز'], 'بقشيش', 'البقشيش.'],
  ['"takeaway" means:', ['طلب خارجي', 'مقبلات', 'حلوى'], 'طلب خارجي', 'الطلب الخارجي.']
]),

L(70, 'مفردات: الثقافة والتقاليد', [
  ['Culture', 'ثقافة'], ['Custom', 'عرف'], ['Tradition', 'تقليد'], ['Heritage', 'تراث'],
  ['Belief', 'معتقد'], ['Festival', 'مهرجان'], ['Folklore', 'فلكلور'], ['Generation', 'جيل'],
  ['Ritual', 'طقس'], ['Celebrate', 'يحتفل']
], [
  ['الثقافة العربية غنية.', 'Arab culture is rich.'],
  ['هذا تقليد قديم.', 'This is an old tradition.'],
  ['التراث مهم.', 'Heritage is important.'],
  ['نحتفل بالمهرجان.', 'We celebrate the festival.']
], [
  ['___ is rich.', ['Culture', 'Custom', 'Ritual'], 'Culture', 'الثقافة.'],
  ['This is an old ___.', ['tradition', 'heritage', 'festival'], 'tradition', 'التقليد.'],
  ['"heritage" means:', ['تراث', 'ثقافة', 'تقليد'], 'تراث', 'التراث.'],
  ['"ritual" means:', ['طقس', 'مهرجان', 'عرف'], 'طقس', 'الطقس.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_B1.push(

L(71, 'مفردات: الأعياد والاحتفالات', [
  ['Celebrate', 'يحتفل'], ['Festival', 'مهرجان'], ['Anniversary', 'ذكرى سنوية'], ['Ceremony', 'حفل'],
  ['Parade', 'استعراض'], ['Fireworks', 'ألعاب نارية'], ['Decoration', 'زينة'], ['Gift', 'هدية'],
  ['Guest', 'ضيف'], ['Traditional', 'تقليدي']
], [
  ['نحتفل بالعيد.', 'We celebrate the holiday.'],
  ['الحفل رائع.', 'The ceremony is wonderful.'],
  ['هناك ألعاب نارية.', 'There are fireworks.'],
  ['الهدايا جميلة.', 'The gifts are beautiful.']
], [
  ['We ___ the holiday.', ['celebrate', 'celebrates', 'celebrating'], 'celebrate', 'نحتفل.'],
  ['There are ___.', ['fireworks', 'gifts', 'guests'], 'fireworks', 'الألعاب النارية.'],
  ['"anniversary" means:', ['ذكرى سنوية', 'حفل', 'استعراض'], 'ذكرى سنوية', 'الذكرى السنوية.'],
  ['"ceremony" means:', ['حفل', 'عيد', 'هدية'], 'حفل', 'الحفل.']
]),

L(72, 'مفردات: العلاقات الأسرية', [
  ['Relative', 'قريب'], ['Sibling', 'شقيق'], ['In-laws', 'أهل الزوج/الزوجة'], ['Generation', 'جيل'],
  ['Upbringing', 'تربية'], ['Nuclear family', 'أسرة نووية'], ['Extended family', 'أسرة ممتدة'], ['Ancestor', 'سلف'],
  ['Descendant', 'سليل'], ['Guardian', 'ولي أمر']
], [
  ['عائلتي كبيرة.', 'My family is big.'],
  ['لدي ثلاثة أشقاء.', 'I have three siblings.'],
  ['جدي هو الجيل الأكبر.', 'My grandfather is the oldest generation.'],
  ['تربيتي كانت صارمة.', 'My upbringing was strict.']
], [
  ['I have three ___.', ['siblings', 'ancestors', 'relatives'], 'siblings', 'الأشقاء.'],
  ['My ___ was strict.', ['upbringing', 'generation', 'guardian'], 'upbringing', 'التربية.'],
  ['"ancestor" means:', ['سلف', 'سليل', 'قريب'], 'سلف', 'السلف.'],
  ['"descendant" means:', ['سليل', 'سلف', 'جد'], 'سليل', 'السليل.']
]),

L(73, 'مفردات: الصداقة', [
  ['Friendship', 'صداقة'], ['Loyal', 'مخلص'], ['Trustworthy', 'موثوق'], ['Supportive', 'داعم'],
  ['Companion', 'رفيق'], ['Acquaintance', 'معرفة'], ['Bond', 'رابطة'], ['Keep in touch', 'يتواصل'],
  ['Fall out', 'يتشاجر'], ['Make up', 'يتصالح']
], [
  ['الصداقة كنز.', 'Friendship is a treasure.'],
  ['صديقي مخلص.', 'My friend is loyal.'],
  ['نحن على تواصل دائم.', 'We keep in touch regularly.'],
  ['تشاجرنا ثم تصالحنا.', 'We fell out then made up.']
], [
  ['Friendship is a ___.', ['treasure', 'bond', 'companion'], 'treasure', 'كنز.'],
  ['My friend is ___.', ['loyal', 'acquaintance', 'bond'], 'loyal', 'مخلص.'],
  ['"acquaintance" means:', ['معرفة', 'صديق', 'رفيق'], 'معرفة', 'المعرفة.'],
  ['"keep in touch" means:', ['يتواصل', 'يتشاجر', 'يتصالح'], 'يتواصل', 'يتواصل.']
]),

L(74, 'مفردات: الحب والزواج', [
  ['Romance', 'رومانسية'], ['Relationship', 'علاقة'], ['Date', 'موعد'], ['Engagement', 'خطوبة'],
  ['Wedding', 'زفاف'], ['Marriage', 'زواج'], ['Divorce', 'طلاق'], ['Couple', 'زوجان'],
  ['Spouse', 'زوج/زوجة'], ['Partner', 'شريك']
], [
  ['علاقتنا قوية.', 'Our relationship is strong.'],
  ['خطوبتنا في الصيف.', 'Our engagement is in summer.'],
  ['الزفاف في يونيو.', 'The wedding is in June.'],
  ['هم زوجان سعيدان.', 'They are a happy couple.']
], [
  ['Our ___ is strong.', ['relationship', 'engagement', 'wedding'], 'relationship', 'العلاقة.'],
  ['Their ___ is in June, so the family has begun making arrangements.', ['wedding', 'engagement', 'date'], 'wedding', 'الزفاف.'],
  ['"engagement" means:', ['خطوبة', 'زواج', 'طلاق'], 'خطوبة', 'الخطوبة.'],
  ['"spouse" means:', ['زوج/زوجة', 'شريك', 'زوجان'], 'زوج/زوجة', 'الزوج/الزوجة.']
]),

L(75, 'مفردات: المشاعر والأحاسيس', [
  ['Excited', 'متحمس'], ['Nervous', 'متوتر'], ['Anxious', 'قلق'], ['Disappointed', 'محبط'],
  ['Grateful', 'ممتن'], ['Jealous', 'غيور'], ['Embarrassed', 'محرج'], ['Frustrated', 'محبط'],
  ['Relieved', 'مرتاح'], ['Overwhelmed', 'مثقل']
], [
  ['أنا متحمس للرحلة.', 'I am excited about the trip.'],
  ['أشعر بالقلق.', 'I feel anxious.'],
  ['أنا ممتن لمساعدتك.', 'I am grateful for your help.'],
  ['شعرت بالإحراج.', 'I felt embarrassed.']
], [
  ['I am ___ about the trip.', ['excited', 'grateful', 'relieved'], 'excited', 'متحمس.'],
  ['I am ___ for your help.', ['grateful', 'jealous', 'nervous'], 'grateful', 'ممتن.'],
  ['"jealous" means:', ['غيور', 'متحمس', 'قلق'], 'غيور', 'غيور.'],
  ['"relieved" means:', ['مرتاح', 'قلق', 'محبط'], 'مرتاح', 'مرتاح.']
]),

L(76, 'مفردات: الشخصية والطبع', [
  ['Outgoing', 'اجتماعي'], ['Introverted', 'انطوائي'], ['Ambitious', 'طموح'], ['Reliable', 'موثوق'],
  ['Honest', 'صادق'], ['Generous', 'كريم'], ['Patient', 'صبور'], ['Stubborn', 'عنيد'],
  ['Optimistic', 'متفائل'], ['Pessimistic', 'متشائم']
], [
  ['هو شخص اجتماعي.', 'He is outgoing.'],
  ['هي طموحة.', 'She is ambitious.'],
  ['صديقي موثوق.', 'My friend is reliable.'],
  ['هو متفائل.', 'He is optimistic.']
], [
  ['At networking events, an ___ person often starts conversations with strangers.', ['outgoing', 'introverted', 'stubborn'], 'outgoing', 'اجتماعي.'],
  ['She is ___ and hopes to lead an international research team one day.', ['ambitious', 'pessimistic', 'introverted'], 'ambitious', 'طموحة.'],
  ['"stubborn" means:', ['عنيد', 'صبور', 'كريم'], 'عنيد', 'عنيد.'],
  ['"pessimistic" means:', ['متشائم', 'متفائل', 'طموح'], 'متشائم', 'متشائم.']
]),

L(77, 'مفردات: المظهر والموضة', [
  ['Trendy', 'عصري'], ['Fashionable', 'أنيق'], ['Elegant', 'أنيق'], ['Casual', 'غير رسمي'],
  ['Formal', 'رسمي'], ['Stylish', 'أنيق'], ['Outfit', 'ملابس كاملة'], ['Accessory', 'إكسسوار'],
  ['Groomed', 'مهندم'], ['Well-dressed', 'أنيق']
], [
  ['ملابسه أنيقة.', 'His clothes are elegant.'],
  ['الزي غير رسمي.', 'The outfit is casual.'],
  ['هو أنيق.', 'He is well-dressed.'],
  ['الموضة تتغير.', 'Fashion changes.']
], [
  ['His clothes are ___.', ['elegant', 'casual', 'trendy'], 'elegant', 'أنيقة.'],
  ['The presenter looked ___ in a tailored suit at the conference.', ['well-dressed', 'casual', 'stylish'], 'well-dressed', 'أنيق.'],
  ['"accessory" means:', ['إكسسوار', 'زي', 'موضة'], 'إكسسوار', 'الإكسسوار.'],
  ['"trendy" means:', ['عصري', 'رسمي', 'أنيق'], 'عصري', 'عصري.']
]),

L(78, 'مفردات: الحياة في المدينة مقابل الريف', [
  ['Urban', 'حضري'], ['Rural', 'ريفي'], ['Countryside', 'ريف'], ['Suburb', 'ضاحية'],
  ['City centre', 'وسط المدينة'], ['Commute', 'تنقل'], ['Pollution', 'تلوث'], ['Peaceful', 'هادئ'],
  ['Crowded', 'مزدحم'], ['Facilities', 'مرافق']
], [
  ['الحياة في المدينة مزدحمة.', 'Urban life is crowded.'],
  ['الريف هادئ.', 'The countryside is peaceful.'],
  ['أتنقل يومياً.', 'I commute every day.'],
  ['المدينة بها مرافق أكثر.', 'The city has more facilities.']
], [
  ['___ life is crowded.', ['Urban', 'Rural', 'Countryside'], 'Urban', 'الحضرية.'],
  ['They moved to the ___ to enjoy quieter roads and open fields.', ['countryside', 'city centre', 'suburb'], 'countryside', 'الريف.'],
  ['"rural" means:', ['ريفي', 'حضري', 'ضاحية'], 'ريفي', 'ريفي.'],
  ['"commute" means:', ['تنقل', 'سكن', 'عمل'], 'تنقل', 'التنقل.']
]),

L(79, 'مفردات: الجيرة والمجتمع', [
  ['Neighbourhood', 'حي'], ['Community', 'مجتمع'], ['Resident', 'مقيم'], ['Local', 'محلي'],
  ['Volunteer', 'متطوع'], ['Charity', 'عمل خيري'], ['Event', 'حدث'], ['Participate', 'يشارك'],
  ['Support', 'دعم'], ['Get along', 'يتفاهم']
], [
  ['الجيرة هادئة.', 'The neighbourhood is quiet.'],
  ['أنا متطوع.', 'I am a volunteer.'],
  ['نشارك في الأنشطة.', 'We participate in events.'],
  ['أتفق مع جيراني.', 'I get along with my neighbours.']
], [
  ['The ___ becomes quiet after the shops close at night.', ['neighbourhood', 'community', 'resident'], 'neighbourhood', 'الحي.'],
  ['I am a ___.', ['volunteer', 'resident', 'local'], 'volunteer', 'متطوع.'],
  ['"resident" means:', ['مقيم', 'متطوع', 'محلي'], 'مقيم', 'المقيم.'],
  ['"get along" means:', ['يتفاهم', 'يتشاجر', 'يشارك'], 'يتفاهم', 'يتفاهم.']
]),

L(80, 'مفردات: الجريمة والقانون', [
  ['Crime', 'جريمة'], ['Criminal', 'مجرم'], ['Theft', 'سرقة'], ['Robbery', 'سطو'],
  ['Murder', 'قتل'], ['Punishment', 'عقاب'], ['Court', 'محكمة'], ['Judge', 'قاضٍ'],
  ['Lawyer', 'محامٍ'], ['Sentence', 'حكم']
], [
  ['الجريمة تزداد.', 'Crime is increasing.'],
  ['الشرطة تحقق.', 'The police are investigating.'],
  ['المحكمة أصدرت الحكم.', 'The court passed the sentence.'],
  ['المحامي يدافع عن موكله.', 'The lawyer defends his client.']
], [
  ['Police statistics show that reported ___ is increasing in the city.', ['Crime', 'Court', 'Punishment'], 'Crime', 'الجريمة.'],
  ['After the robbery, investigators from the ___ began interviewing witnesses.', ['police', 'judge', 'lawyer'], 'police', 'الشرطة.'],
  ['"punishment" means:', ['عقاب', 'حكم', 'محكمة'], 'عقاب', 'العقاب.'],
  ['"lawyer" means:', ['محامٍ', 'قاضٍ', 'مجرم'], 'محامٍ', 'المحامي.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_B1.push(

L(81, 'مفردات: السياسة والحكومة', [
  ['Government', 'حكومة'], ['Election', 'انتخابات'], ['Vote', 'تصويت'], ['Parliament', 'برلمان'],
  ['President', 'رئيس'], ['Minister', 'وزير'], ['Policy', 'سياسة'], ['Democracy', 'ديمقراطية'],
  ['Citizen', 'مواطن'], ['Campaign', 'حملة']
], [
  ['الحكومة أعلنت سياسة جديدة.', 'The government announced a new policy.'],
  ['الانتخابات الشهر القادم.', 'The election is next month.'],
  ['الرئيس زار البلاد.', 'The president visited the country.'],
  ['المواطنون يصوتون.', 'Citizens vote.']
], [
  ['The ___ announced a new policy.', ['government', 'election', 'vote'], 'government', 'الحكومة.'],
  ['The national ___ is next month, and candidates are preparing for debates.', ['election', 'campaign', 'policy'], 'election', 'الانتخابات.'],
  ['"parliament" means:', ['برلمان', 'حكومة', 'وزير'], 'برلمان', 'البرلمان.'],
  ['"democracy" means:', ['ديمقراطية', 'حكومة', 'سياسة'], 'ديمقراطية', 'الديمقراطية.']
]),

L(82, 'مفردات: المجتمع والقضايا الاجتماعية', [
  ['Society', 'مجتمع'], ['Inequality', 'عدم مساواة'], ['Poverty', 'فقر'], ['Discrimination', 'تمييز'],
  ['Diversity', 'تنوع'], ['Inclusion', 'شمول'], ['Justice', 'عدالة'], ['Charity', 'عمل خيري'],
  ['Welfare', 'رفاهية'], ['Human rights', 'حقوق الإنسان']
], [
  ['المساواة مهمة.', 'Equality is important.'],
  ['الفقر مشكلة.', 'Poverty is a problem.'],
  ['التمييز غير مقبول.', 'Discrimination is unacceptable.'],
  ['التنوع قوة.', 'Diversity is a strength.']
], [
  ['Equal access to education is essential for social ___.', ['Equality', 'Poverty', 'Discrimination'], 'Equality', 'المساواة.'],
  ['Lack of stable employment can trap families in long-term ___.', ['Poverty', 'Diversity', 'Justice'], 'Poverty', 'الفقر.'],
  ['"inequality" means:', ['عدم مساواة', 'مساواة', 'تنوع'], 'عدم مساواة', 'عدم المساواة.'],
  ['"human rights" means:', ['حقوق الإنسان', 'عدالة', 'رفاهية'], 'حقوق الإنسان', 'حقوق الإنسان.']
]),

L(83, 'مفردات: التطوع والعمل الخيري', [
  ['Volunteer', 'متطوع'], ['Charity', 'عمل خيري'], ['Donation', 'تبرع'], ['Fundraising', 'جمع تبرعات'],
  ['Non-profit', 'غير ربحي'], ['Community service', 'خدمة مجتمعية'], ['Help out', 'يساعد'], ['Contribute', 'يساهم'],
  ['Cause', 'قضية'], ['Awareness', 'وعي']
], [
  ['أنا أتطوع.', 'I volunteer.'],
  ['تبرعنا للمؤسسة الخيرية.', 'We donated to the charity.'],
  ['ننظم حملة لجمع التبرعات.', 'We organise a fundraising campaign.'],
  ['أساعد في المجتمع.', 'I help in the community.']
], [
  ['I ___.', ['volunteer', 'donation', 'charity'], 'volunteer', 'أتطوع.'],
  ['We ___.', ['donated', 'volunteer', 'awareness'], 'donated', 'تبرعنا.'],
  ['"charity" means:', ['عمل خيري', 'تبرع', 'قضية'], 'عمل خيري', 'العمل الخيري.'],
  ['"awareness" means:', ['وعي', 'تبرع', 'حملة'], 'وعي', 'الوعي.']
]),

L(84, 'مفردات: العلوم والبحث', [
  ['Research', 'بحث'], ['Experiment', 'تجربة'], ['Hypothesis', 'فرضية'], ['Evidence', 'دليل'],
  ['Theory', 'نظرية'], ['Discovery', 'اكتشاف'], ['Data', 'بيانات'], ['Laboratory', 'مختبر'],
  ['Analysis', 'تحليل'], ['Findings', 'نتائج']
], [
  ['نجري بحثاً.', 'We are conducting research.'],
  ['التجربة نجحت.', 'The experiment succeeded.'],
  ['النظرية مثبتة.', 'The theory is proven.'],
  ['الاكتشاف مذهل.', 'The discovery is amazing.']
], [
  ['We are conducting ___.', ['research', 'theory', 'discovery'], 'research', 'بحث.'],
  ['The ___ succeeded.', ['experiment', 'hypothesis', 'data'], 'experiment', 'تجربة.'],
  ['"hypothesis" means:', ['فرضية', 'نظرية', 'دليل'], 'فرضية', 'الفرضية.'],
  ['"evidence" means:', ['دليل', 'بيانات', 'تحليل'], 'دليل', 'الدليل.']
]),

L(85, 'مفردات: الفضاء والاستكشاف', [
  ['Space', 'فضاء'], ['Universe', 'كون'], ['Planet', 'كوكب'], ['Galaxy', 'مجرة'],
  ['Astronaut', 'رائد فضاء'], ['Satellite', 'قمر صناعي'], ['Spacecraft', 'مركبة فضائية'], ['Orbit', 'مدار'],
  ['Mission', 'مهمة'], ['Launch', 'إطلاق']
], [
  ['الفضاء واسع.', 'Space is vast.'],
  ['رواد الفضاء يعملون.', 'Astronauts work.'],
  ['القمر تابع للأرض.', 'The moon is Earth’s satellite.'],
  ['الإطلاق نجح.', 'The launch succeeded.']
], [
  ['___ is vast.', ['Space', 'Galaxy', 'Orbit'], 'Space', 'الفضاء.'],
  ['In a research report, the ___ succeeded.', ['launch', 'orbit', 'spacecraft'], 'launch', 'الإطلاق.'],
  ['"astronaut" means:', ['رائد فضاء', 'مجرة', 'كوكب'], 'رائد فضاء', 'رائد الفضاء.'],
  ['"galaxy" means:', ['مجرة', 'كون', 'كوكب'], 'مجرة', 'المجرة.']
]),

L(86, 'مفردات: التاريخ والماضي', [
  ['Ancient', 'قديم'], ['Medieval', 'قروسطي'], ['Modern', 'حديث'], ['Revolution', 'ثورة'],
  ['Empire', 'إمبراطورية'], ['Civilisation', 'حضارة'], ['Century', 'قرن'], ['Archaeology', 'علم الآثار'],
  ['Artefact', 'قطعة أثرية'], ['Historical', 'تاريخي']
], [
  ['مصر القديمة عظيمة.', 'Ancient Egypt was great.'],
  ['الثورة غيرت التاريخ.', 'The revolution changed history.'],
  ['الإمبراطورية الرومانية كبيرة.', 'The Roman Empire was large.'],
  ['علم الآثار يكتشف الماضي.', 'Archaeology discovers the past.']
], [
  ['___ Egypt was great.', ['Ancient', 'Modern', 'Medieval'], 'Ancient', 'القديمة.'],
  ['The Roman ___ was large.', ['Empire', 'Revolution', 'Century'], 'Empire', 'الإمبراطورية.'],
  ['"medieval" means:', ['قروسطي', 'حديث', 'قديم'], 'قروسطي', 'قروسطي.'],
  ['"artefact" means:', ['قطعة أثرية', 'حضارة', 'قرن'], 'قطعة أثرية', 'القطعة الأثرية.']
]),

L(87, 'مفردات: اللغات والتواصل', [
  ['Fluent', 'طليق'], ['Bilingual', 'ثنائي اللغة'], ['Native', 'أصلي'], ['Accent', 'لكنة'],
  ['Dialect', 'لهجة'], ['Translate', 'يترجم'], ['Interpret', 'يترجم شفهياً'], ['Mother tongue', 'لغة أم'],
  ['Foreign language', 'لغة أجنبية'], ['Communicate', 'يتواصل']
], [
  ['أنا طليق في الإنجليزية.', 'I am fluent in English.'],
  ['هو ثنائي اللغة.', 'He is bilingual.'],
  ['الترجمة صعبة.', 'Translation is difficult.'],
  ['أحتاج مترجماً.', 'I need an interpreter.']
], [
  ['I am ___ in English.', ['fluent', 'bilingual', 'native'], 'fluent', 'طليق.'],
  ['Because he speaks Arabic and English fluently, he is ___.', ['bilingual', 'fluent', 'native'], 'bilingual', 'ثنائي اللغة.'],
  ['"accent" means:', ['لكنة', 'لهجة', 'لغة'], 'لكنة', 'اللكنة.'],
  ['"mother tongue" means:', ['لغة أم', 'لغة أجنبية', 'لهجة'], 'لغة أم', 'اللغة الأم.']
]),

L(88, 'مفردات: إدارة الوقت', [
  ['Deadline', 'موعد نهائي'], ['Priority', 'أولوية'], ['Multitask', 'تعدد المهام'], ['Procrastinate', 'يؤجل'],
  ['Schedule', 'جدول'], ['Agenda', 'أجندة'], ['Efficient', 'فعال'], ['Time-consuming', 'مستهلك للوقت'],
  ['Organise', 'ينظم'], ['Focus', 'يركز']
], [
  ['يجب ترتيب أولوياتك.', 'You should prioritise.'],
  ['لا تؤجل.', 'Don’t procrastinate.'],
  ['جدولي مزدحم.', 'My schedule is busy.'],
  ['أحتاج للتركيز.', 'I need to focus.']
], [
  ['You should ___.', ['prioritise', 'procrastinate', 'multitask'], 'prioritise', 'ترتب أولوياتك.'],
  ['My ___ is busy.', ['schedule', 'priority', 'focus'], 'schedule', 'جدولي.'],
  ['"procrastinate" means:', ['يؤجل', 'ينظم', 'يركز'], 'يؤجل', 'التأجيل.'],
  ['"time-consuming" means:', ['مستهلك للوقت', 'سريع', 'فعال'], 'مستهلك للوقت', 'مستهلك للوقت.']
]),

L(89, 'مفردات: القرارات والاختيارات', [
  ['Decide', 'يقرر'], ['Choice', 'خيار'], ['Option', 'خيار متاح'], ['Alternative', 'بديل'],
  ['Consider', 'يفكر في'], ['Weigh up', 'يوازن'], ['Consequence', 'نتيجة'], ['Make up your mind', 'يتخذ قراره'],
  ['Regret', 'ندم'], ['Dilemma', 'معضلة']
], [
  ['اتخذت قراري.', 'I made my decision.'],
  ['لدي خياران.', 'I have two options.'],
  ['أفكر في البدائل.', 'I am considering alternatives.'],
  ['اتخذ قرارك.', 'Make up your mind.']
], [
  ['I made my ___.', ['decision', 'choice', 'dilemma'], 'decision', 'قراري.'],
  ['I have two ___.', ['options', 'decisions', 'regrets'], 'options', 'خياران.'],
  ['"dilemma" means:', ['معضلة', 'خيار', 'قرار'], 'معضلة', 'المعضلة.'],
  ['"consequence" means:', ['نتيجة', 'بديل', 'خيار'], 'نتيجة', 'النتيجة.']
]),

L(90, 'مفردات: النجاح والفشل', [
  ['Succeed', 'ينجح'], ['Achieve', 'يحقق'], ['Accomplish', 'ينجز'], ['Goal', 'هدف'],
  ['Ambition', 'طموح'], ['Failure', 'فشل'], ['Overcome', 'يتغلب على'], ['Struggle', 'يكافح'],
  ['Perseverance', 'مثابرة'], ['Potential', 'إمكانية']
], [
  ['نجحت في الامتحان.', 'I succeeded in the exam.'],
  ['حققت هدفي.', 'I achieved my goal.'],
  ['تغلبنا على الصعوبات.', 'We overcame difficulties.'],
  ['المثابرة مهمة.', 'Perseverance is important.']
], [
  ['I ___ in the exam.', ['succeeded', 'achieved', 'overcame'], 'succeeded', 'نجحت.'],
  ['I ___ my goal.', ['achieved', 'succeeded', 'struggled'], 'achieved', 'حققت.'],
  ['"overcome" means:', ['يتغلب على', 'ينجح', 'يكافح'], 'يتغلب على', 'يتغلب على.'],
  ['"perseverance" means:', ['مثابرة', 'فشل', 'هدف'], 'مثابرة', 'المثابرة.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_B1.push(

L(91, 'إبداء الرأي والاتفاق والاختلاف', [
  ['In my opinion', 'في رأيي'], ['I believe', 'أعتقد'], ['Personally', 'شخصياً'], ['From my point of view', 'من وجهة نظري'],
  ['I agree', 'أوافق'], ['I disagree', 'لا أوافق'], ['I see your point', 'أرى وجهة نظرك'], ['That’s true', 'هذا صحيح'],
  ['Exactly', 'بالضبط'], ['I’m afraid', 'أخشى']
], [
  ['في رأيي، هذا أفضل.', 'In my opinion, this is better.'],
  ['أعتقد أنك على حق.', 'I believe you are right.'],
  ['شخصياً، لا أوافق.', 'Personally, I disagree.'],
  ['أرى وجهة نظرك.', 'I see your point.']
], [
  ['___ my opinion, this is better.', ['In', 'On', 'At'], 'In', 'In my opinion.'],
  ['I ___ with you.', ['agree', 'agrees', 'agreement'], 'agree', 'أوافق.'],
  ['"personally" means:', ['شخصياً', 'رسمياً', 'علنياً'], 'شخصياً', 'شخصياً.'],
  ['"I see your point" means:', ['أرى وجهة نظرك', 'أوافق', 'أرفض'], 'أرى وجهة نظرك', 'أرى وجهة نظرك.']
]),

L(92, 'الاقتراحات والتوصيات', [
  ['Suggest', 'يقترح'], ['Recommend', 'يوصي'], ['How about', 'ما رأيك'], ['Why don’t we', 'لمَ لا'],
  ['Let’s', 'دعنا'], ['Shall we', 'هل'], ['It might be a good idea', 'قد تكون فكرة جيدة'], ['You could', 'يمكنك'],
  ['Consider', 'يفكر في'], ['Try', 'يحاول']
], [
  ['أقترح الاجتماع بعد الغداء.', 'I suggest meeting after lunch.'],
  ['أوصي بهذا المطعم.', 'I recommend this restaurant.'],
  ['ما رأيك في فيلم؟', 'How about a movie?'],
  ['لمَ لا نجرب؟', 'Why don’t we try?']
], [
  ['I ___ going.', ['suggest', 'recommend', 'consider'], 'suggest', 'أقترح.'],
  ['How about ___ a movie?', ['watching', 'watch', 'to watch'], 'watching', 'How about + V-ing.'],
  ['"recommend" means:', ['يوصي', 'يقترح', 'يحاول'], 'يوصي', 'يوصي.'],
  ['"why don’t we" is used for:', ['الاقتراح', 'الأمر', 'الرفض'], 'الاقتراح', 'الاقتراح.']
]),

L(93, 'تقديم النصيحة', [
  ['Should', 'ينبغي'], ['Ought to', 'ينبغي'], ['Had better', 'من الأفضل'], ['Why don’t you', 'لمَ لا'],
  ['If I were you', 'لو كنت مكانك'], ['Advice', 'نصيحة'], ['Recommend', 'يوصي'], ['Suggest', 'يقترح'],
  ['Consider', 'يفكر في'], ['It’s a good idea', 'فكرة جيدة']
], [
  ['يجب أن ترتاح.', 'You should rest.'],
  ['من الأفضل أن ترى الطبيب.', 'You had better see a doctor.'],
  ['لو كنت مكانك، سأعتذر.', 'If I were you, I would apologize.'],
  ['أنصحك بالدراسة.', 'I advise you to study.']
], [
  ['You ___ rest.', ['should', 'should to', 'shoulds'], 'should', 'Should + V.'],
  ['If I ___ you, I would go.', ['were', 'am', 'will be'], 'were', 'If I were you.'],
  ['"advice" means:', ['نصيحة', 'أمر', 'طلب'], 'نصيحة', 'النصيحة.'],
  ['"had better" +', ['verb', 'to + verb', 'V-ing'], 'verb', 'Had better + V.']
]),

L(94, 'الشكاوى والاعتذار', [
  ['Complain', 'يشتكي'], ['Apologize', 'يعتذر'], ['Make a complaint', 'يقدم شكوى'], ['I’m sorry', 'أنا آسف'],
  ['I apologize', 'أعتذر'], ['Excuse me', 'عذراً'], ['It won’t happen again', 'لن يتكرر'], ['Refund', 'استرداد'],
  ['Fault', 'خطأ'], ['Solve', 'يحل']
], [
  ['أريد أن أشتكي.', 'I would like to complain.'],
  ['أعتذر عن التأخير.', 'I apologize for being late.'],
  ['هذا خطئي.', 'It’s my fault.'],
  ['سأحل المشكلة.', 'I will solve the problem.']
], [
  ['I would like to ___.', ['complain', 'apologize', 'solve'], 'complain', 'أشتكي.'],
  ['I ___ for being late.', ['apologize', 'complain', 'refund'], 'apologize', 'أعتذر.'],
  ['"fault" means:', ['خطأ', 'شكوى', 'اعتذار'], 'خطأ', 'الخطأ.'],
  ['"refund" means:', ['استرداد', 'شكوى', 'اعتذار'], 'استرداد', 'الاسترداد.']
]),

L(95, 'وصف الأشخاص والأشياء', [
  ['Tall', 'طويل'], ['Slim', 'نحيف'], ['Curly', 'مجعد'], ['Beard', 'لحية'],
  ['Friendly', 'ودود'], ['Generous', 'كريم'], ['Reliable', 'موثوق'], ['Modern', 'حديث'],
  ['Spacious', 'واسع'], ['Comfortable', 'مريح']
], [
  ['هو طويل ونحيف.', 'He is tall and slim.'],
  ['شعره مجعد.', 'His hair is curly.'],
  ['هي ودودة.', 'She is friendly.'],
  ['المنزل واسع.', 'The house is spacious.']
], [
  ['He is tall and ___.', ['slim', 'curly', 'modern'], 'slim', 'نحيف.'],
  ['Although she had never met the visitors, she was warm and ___.', ['friendly', 'spacious', 'modern'], 'friendly', 'ودودة.'],
  ['"spacious" means:', ['واسع', 'مريح', 'حديث'], 'واسع', 'واسع.'],
  ['"reliable" means:', ['موثوق', 'ودود', 'كريم'], 'موثوق', 'موثوق.']
]),

L(96, 'سرد القصص والطرائف', [
  ['Once upon a time', 'كان يا ما كان'], ['One day', 'في يوم من الأيام'], ['Suddenly', 'فجأة'], ['In the end', 'في النهاية'],
  ['Then', 'ثم'], ['After that', 'بعد ذلك'], ['Finally', 'أخيراً'], ['Luckily', 'لحسن الحظ'],
  ['Unfortunately', 'لسوء الحظ'], ['To make a long story short', 'باختصار']
], [
  ['كان يا ما كان.', 'Once upon a time.'],
  ['في يوم من الأيام.', 'One day.'],
  ['فجأة.', 'Suddenly.'],
  ['في النهاية.', 'In the end.']
], [
  ['___ upon a time.', ['Once', 'One', 'Then'], 'Once', 'Once upon a time.'],
  ['___ day.', ['One', 'Once', 'Then'], 'One', 'One day.'],
  ['"suddenly" means:', ['فجأة', 'أخيراً', 'ثم'], 'فجأة', 'فجأة.'],
  ['"in the end" means:', ['في النهاية', 'في البداية', 'فجأة'], 'في النهاية', 'في النهاية.']
]),

L(97, 'التعبير عن الأمنيات والندم', [
  ['Wish', 'يتمنى'], ['If only', 'لو فقط'], ['Regret', 'ندم'], ['Should have', 'كان ينبغي'],
  ['Could have', 'كان بإمكانه'], ['I wish I had', 'أتمنى لو كنت قد'], ['I wish I could', 'أتمنى لو كنت أستطيع'],
  ['If only I had', 'لو فقط كنت قد'], ['I regret', 'أندم على'], ['I wish I were', 'أتمنى لو كنت']
], [
  ['أتمنى لو كنت أستطيع.', 'I wish I could.'],
  ['أتمنى لو درست.', 'I wish I had studied.'],
  ['أندم على ذلك.', 'I regret that.'],
  ['كان ينبغي أن أذهب.', 'I should have gone.']
], [
  ['I wish I ___ studied.', ['had', 'have', 'has'], 'had', 'Wish + past perfect.'],
  ['I ___ that.', ['regret', 'wish', 'if'], 'regret', 'أندم.'],
  ['"if only" means:', ['لو فقط', 'إذا', 'لأن'], 'لو فقط', 'لو فقط.'],
  ['"should have" +', ['V3', 'V', 'V-ing'], 'V3', 'Should have + V3.']
]),

L(98, 'التنبؤات', [
  ['Predict', 'يتنبأ'], ['Forecast', 'توقعات'], ['Will', 'سوف'], ['Going to', 'سوف'],
  ['Might', 'قد'], ['Probably', 'على الأرجح'], ['Definitely', 'بالتأكيد'], ['Likely', 'محتمل'],
  ['Unlikely', 'غير محتمل'], ['Expect', 'يتوقع']
], [
  ['أتوقع أن تمطر.', 'I expect it to rain.'],
  ['من المحتمل أن يفوز.', 'He is likely to win.'],
  ['ربما يحدث.', 'It might happen.'],
  ['بالتأكيد سأذهب.', 'I will definitely go.']
], [
  ['It is ___ to rain.', ['likely', 'definitely', 'probably'], 'likely', 'محتمل.'],
  ['It ___ happen.', ['might', 'must', 'should'], 'might', 'قد.'],
  ['"forecast" means:', ['توقعات', 'تنبؤ', 'احتمال'], 'توقعات', 'التوقعات.'],
  ['"predict" means:', ['يتنبأ', 'يتوقع', 'يعرف'], 'يتنبأ', 'يتنبأ.']
]),

L(99, 'المقارنة والتباين', [
  ['Compared to', 'مقارنة بـ'], ['In contrast', 'على النقيض'], ['Whereas', 'بينما'], ['While', 'بينما'],
  ['On the other hand', 'من ناحية أخرى'], ['Similarly', 'بالمثل'], ['Likewise', 'كذلك'], ['Both', 'كلا'],
  ['Neither', 'لا هذا ولا ذاك'], ['The same as', 'نفس']
], [
  ['مقارنة بالأمس، الجو أفضل.', 'Compared to yesterday, the weather is better.'],
  ['على النقيض.', 'In contrast.'],
  ['بينما هو يحب الشاي، هي تفضل القهوة.', 'While he likes tea, she prefers coffee.'],
  ['من ناحية أخرى.', 'On the other hand.']
], [
  ['___ to yesterday, the weather is better.', ['Compared', 'Contrast', 'Similarly'], 'Compared', 'Compared to.'],
  ['___ he likes tea, she prefers coffee.', ['While', 'Compared', 'Similarly'], 'While', 'While = بينما.'],
  ['"on the other hand" means:', ['من ناحية أخرى', 'بالمثل', 'على النقيض'], 'من ناحية أخرى', 'من ناحية أخرى.'],
  ['"similarly" means:', ['بالمثل', 'على النقيض', 'بينما'], 'بالمثل', 'بالمثل.']
]),

L(100, 'مراجعة نهائية شاملة B1', [
  ['Experience', 'خبرة'], ['Improve', 'يحسن'], ['Achieve', 'يحقق'], ['Opportunity', 'فرصة'],
  ['Challenge', 'تحدٍ'], ['Confident', 'واثق'], ['Success', 'نجاح'], ['Journey', 'رحلة'],
  ['Goal', 'هدف'], ['Perseverance', 'مثابرة']
], [
  ['تعلمت من تجربتي.', 'I learned from my experience.'],
  ['أريد تحسين لغتي.', 'I want to improve my language.'],
  ['هذه فرصة رائعة.', 'This is a great opportunity.'],
  ['التحديات تجعلنا أقوى.', 'Challenges make us stronger.']
], [
  ['I want to ___ my English.', ['improve', 'achieved', 'challenge'], 'improve', 'أحسّن.'],
  ['This is a great ___.', ['opportunity', 'perseverance', 'journey'], 'opportunity', 'فرصة.'],
  ['"perseverance" means:', ['مثابرة', 'نجاح', 'تحدٍ'], 'مثابرة', 'المثابرة.'],
  ['"confidence" means:', ['ثقة', 'نجاح', 'خبرة'], 'ثقة', 'الثقة.']
])

);

/* ===== فحص السلامة ===== */
(function validateB1() {
  const lessons = window.LESSONS_B1;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'b1-' + String(index + 1).padStart(3, '0');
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
    console.error('B1 validation errors:', errors);
  } else {
    console.log('B1 loaded successfully: 100 lessons.');
  }
})();

})();