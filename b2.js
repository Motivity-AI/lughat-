(function () {
'use strict';

window.LESSONS_B2 = [];

const L = (n, t, w, s, c) => ({
  id: 'b2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10: قواعد متقدمة ===== */
window.LESSONS_B2.push(

L(1, 'المضارع التام والماضي البسيط: فروق دقيقة', [
  ['Have been', 'كنت (تجربة)'], ['Have gone', 'ذهبت (ولم أعد)'], ['Have been to', 'زرت'], ['Have gone to', 'ذهب إلى'],
  ['Ever', 'أبداً'], ['Never', 'أبداً'], ['Just', 'للتو'], ['Recently', 'مؤخراً'],
  ['Lately', 'حديثاً'], ['So far', 'حتى الآن']
], [
  ['زرت باريس مرتين.', 'I have been to Paris twice.'],
  ['ذهبت إلى باريس (ولم أعد بعد).', 'She has gone to Paris.'],
  ['لم أره منذ سنوات.', 'I haven’t seen him for years.'],
  ['قرأت الكتاب الأسبوع الماضي.', 'I read the book last week.']
], [
  ['She has ___ to Paris (and is still there).', ['gone', 'been', 'went'], 'gone', 'Have gone to = ذهب ولم يعد.'],
  ['I have ___ to Paris twice.', ['been', 'gone', 'went'], 'been', 'Have been to = زار.'],
  ['With specific past time, use:', ['past simple', 'present perfect', 'present continuous'], 'past simple', 'مع زمن محدد نستخدم الماضي البسيط.'],
  ['Present perfect focuses on:', ['experience / result now', 'specific time', 'sequence'], 'experience / result now', 'الخبرة أو النتيجة الحالية.']
]),

L(2, 'المضارع التام المستمر: استخدامات دقيقة', [
  ['Have been doing', 'كنت أفعل'], ['Has been doing', 'كان يفعل'], ['All day', 'طوال اليوم'], ['Lately', 'مؤخراً'],
  ['Recently', 'حديثاً'], ['How long', 'كم من الوقت'], ['For', 'لمدة'], ['Since', 'منذ'],
  ['Just finished', 'انتهى للتو'], ['Only just', 'للتو فقط']
], [
  ['يدي متسخة لأنني كنت أعمل في الحديقة.', 'My hands are dirty because I have been working in the garden.'],
  ['لقد كنت أقرأ كتابك (ولم أنتهِ).', 'I have been reading your book.'],
  ['انتهيت للتو من القراءة.', 'I have just finished reading.'],
  ['كم من الوقت كنت تنتظر؟', 'How long have you been waiting?']
], [
  ['I have been ___ for two hours.', ['reading', 'read', 'to read'], 'reading', 'Perfect continuous = have been + V-ing.'],
  ['She has ___ finished.', ['just', 'yet', 'ever'], 'just', 'Just = للتو.'],
  ['Perfect continuous emphasizes:', ['duration', 'completion', 'result'], 'duration', 'يركز على المدة.'],
  ['Perfect simple emphasizes:', ['completion / result', 'duration', 'habit'], 'completion / result', 'يركز على الإنجاز.']
]),

L(3, 'الماضي التام المستمر: استخدامات متقدمة', [
  ['Had been doing', 'كنت أفعل'], ['For hours', 'لساعات'], ['Since', 'منذ'], ['When', 'عندما'],
  ['By the time', 'بحلول الوقت'], ['Already', 'بالفعل'], ['All day', 'طوال اليوم'], ['Explain', 'يفسر'],
  ['Cause', 'سبب'], ['Result', 'نتيجة']
], [
  ['كان الجو مبللاً لأنها كانت تمطر طوال الليل.', 'The ground was wet because it had been raining all night.'],
  ['كان متعباً لأنه كان يعمل طوال اليوم.', 'He was tired because he had been working all day.'],
  ['كانت تنتظر منذ ساعتين عندما وصل.', 'She had been waiting for two hours when he arrived.'],
  ['كانوا يلعبون طوال الصباح.', 'They had been playing all morning.']
], [
  ['The ground was wet because it ___ raining.', ['had been', 'has been', 'was'], 'had been', 'الماضي التام المستمر.'],
  ['He was tired because he ___ working all day.', ['had been', 'has been', 'was'], 'had been', 'التركيب الصحيح.'],
  ['Past perfect continuous emphasizes:', ['duration before past event', 'single event', 'future'], 'duration before past event', 'المدة قبل حدث ماضٍ.'],
  ['"because" often introduces:', ['result / cause', 'time', 'place'], 'result / cause', 'السبب أو النتيجة.']
]),

L(4, 'المستقبل التام والمستمر: متقدم', [
  ['Will have done', 'سأكون قد فعلت'], ['Will have been doing', 'سأكون قد كنت أفعل'], ['By', 'بحلول'],
  ['By the time', 'بحلول الوقت'], ['Next year', 'العام القادم'], ['This time next week', 'الأسبوع القادم في هذا الوقت'],
  ['By the end of', 'بحلول نهاية'], ['Will be doing', 'سأكون أفعل'], ['At this time', 'في هذا الوقت'], ['Already', 'بالفعل']
], [
  ['بحلول نهاية العام سأكون قد أنجزت المشروع.', 'By the end of the year, I will have completed the project.'],
  ['غداً في هذا الوقت سأكون أعمل.', 'Tomorrow at this time, I will be working.'],
  ['بحلول الوقت الذي تصل فيه، سأكون قد انتهيت.', 'By the time you arrive, I will have finished.'],
  ['بحلول الشهر القادم سأكون قد عملت هنا لمدة سنة.', 'By next month, I will have been working here for a year.']
], [
  ['By next year, I ___ graduated.', ['will have', 'will be', 'have'], 'will have', 'Future perfect.'],
  ['Tomorrow at 10, I ___ working.', ['will be', 'will have', 'am'], 'will be', 'Future continuous.'],
  ['Future perfect emphasizes:', ['completion before future time', 'duration', 'now'], 'completion before future time', 'إنجاز قبل وقت مستقبلي.'],
  ['Future continuous emphasizes:', ['ongoing future action', 'completed future', 'past'], 'ongoing future action', 'حدث مستقبلي مستمر.']
]),

L(5, 'المبني للمجهول مع أفعال القول', [
  ['It is said that', 'يقال إن'], ['It is believed that', 'يعتقد أن'], ['It is thought that', 'يُظن أن'],
  ['It is reported that', 'يُذكر أن'], ['It is known that', 'من المعروف أن'], ['Is said to', 'يقال إنه'],
  ['Is believed to', 'يعتقد أنه'], ['Is reported to', 'يُذكر أنه'], ['Allegedly', 'زعماً'], ['Apparently', 'ظاهرياً']
], [
  ['يقال إنه غني.', 'It is said that he is rich. / He is said to be rich.'],
  ['يعتقد أن الفيلم ناجح.', 'The film is believed to be successful.'],
  ['يُذكر أنه غادر البلاد.', 'He is reported to have left the country.'],
  ['من المعروف أنها طبيبة.', 'She is known to be a doctor.']
], [
  ['It is ___ that he is rich.', ['said', 'say', 'saying'], 'said', 'It is said that.'],
  ['He is said ___ be rich.', ['to', 'for', 'at'], 'to', 'Is said to + V.'],
  ['"It is believed that" means:', ['يعتقد أن', 'يقال إن', 'من المعروف'], 'يعتقد أن', 'يعتقد أن.'],
  ['Passive with reporting verbs:', ['It is + V3 + that / subject + is + V3 + to', 'It + V3 + that', 'subject + V3 + that'], 'It is + V3 + that / subject + is + V3 + to', 'التركيب الصحيح.']
]),

L(6, 'المبني للمجهول: have/get + object + V3', [
  ['Have done', 'يُرتب لفعل شيء'], ['Get done', 'يُرتب لفعل شيء'], ['Have repaired', 'يصلح'], ['Get cleaned', 'ينظف'],
  ['Have cut', 'يقص'], ['Get stolen', 'يُسرق'], ['Have painted', 'يدهن'], ['Get broken', 'ينكسر'],
  ['Service', 'صيانة'], ['Fix', 'إصلاح']
], [
  ['أصلحت سيارتي.', 'I had my car repaired.'],
  ['قصصت شعري.', 'I got my hair cut.'],
  ['سُرقت محفظتي.', 'I had my wallet stolen.'],
  ['انكسر هاتفي.', 'I got my phone broken.']
], [
  ['I had my car ___.', ['repaired', 'repair', 'repairing'], 'repaired', 'Have + object + V3.'],
  ['I got my hair ___.', ['cut', 'cutting', 'to cut'], 'cut', 'Get + object + V3.'],
  ['"I had my wallet stolen" means:', ['سُرقت محفظتي', 'سرقت محفظتي', 'أصلحت محفظتي'], 'سُرقت محفظتي', 'حدث لي (تجربة سيئة).'],
  ['Causative structure:', ['have/get + object + V3', 'have + V3', 'get + V-ing'], 'have/get + object + V3', 'التركيب الصحيح.']
]),

L(7, 'الكلام المنقول: أفعال متقدمة', [
  ['Admitted', 'اعترف'], ['Denied', 'أنكر'], ['Suggested', 'اقترح'], ['Insisted', 'أصر'],
  ['Complained', 'اشتكى'], ['Warned', 'حذر'], ['Threatened', 'هدد'], ['Refused', 'رفض'],
  ['Offered', 'عرض'], ['Promised', 'وعد']
], [
  ['اعترف بأنه ارتكب الخطأ.', 'He admitted making a mistake. / He admitted that he had made a mistake.'],
  ['أنكر أنه سرق المال.', 'He denied stealing the money.'],
  ['اقترح الذهاب إلى السينما.', 'He suggested going to the cinema.'],
  ['حذرني من الاقتراب.', 'He warned me not to go near.']
], [
  ['He admitted ___ a mistake.', ['making', 'make', 'to make'], 'making', 'Admit + V-ing.'],
  ['He denied ___ the money.', ['stealing', 'steal', 'to steal'], 'stealing', 'Deny + V-ing.'],
  ['"suggest" + V-ing means:', ['اقترح', 'رفض', 'أنكر'], 'اقترح', 'اقترح.'],
  ['"warned me not to go" means:', ['حذرني من الذهاب', 'طلب مني الذهاب', 'منعني من الذهاب'], 'حذرني من الذهاب', 'حذرني.']
]),

L(8, 'الشروط: البدائل المتقدمة', [
  ['Unless', 'ما لم'], ['Provided that', 'بشرط أن'], ['As long as', 'طالما'], ['In case', 'في حال'],
  ['Otherwise', 'وإلا'], ['Or else', 'وإلا'], ['Even if', 'حتى لو'], ['Only if', 'فقط إذا'],
  ['Supposing', 'لنفترض'], ['What if', 'ماذا لو']
], [
  ['سأذهب بشرط أن تأتي.', 'I will go provided that you come.'],
  ['طالما أنك هنا، سأساعدك.', 'As long as you are here, I will help you.'],
  ['خذ مظلة في حال أمطرت.', 'Take an umbrella in case it rains.'],
  ['أسرع، وإلا ستتأخر.', 'Hurry up, otherwise you will be late.']
], [
  ['I will go ___ that you come.', ['provided', 'unless', 'in case'], 'provided', 'Provided that.'],
  ['Take an umbrella ___ it rains.', ['in case', 'unless', 'provided'], 'in case', 'In case.'],
  ['"unless" means:', ['if not', 'if', 'because'], 'if not', 'Unless = if not.'],
  ['"otherwise" means:', ['وإلا', 'بشرط', 'طالما'], 'وإلا', 'وإلا.']
]),

L(9, 'الشروط المختلطة: متقدم', [
  ['Would have', 'كان سـ'], ['Had', 'كان قد'], ['Would be', 'سيكون'], ['Mixed', 'مختلط'],
  ['Past → present', 'ماضٍ → حاضر'], ['Present → past', 'حاضر → ماضٍ'], ['Imagine', 'يتخيل'], ['Regret', 'ندم'],
  ['If only', 'لو فقط'], ['Consequence', 'نتيجة']
], [
  ['لو درست بجد، لكنت الآن في الجامعة.', 'If I had studied hard, I would be at university now.'],
  ['لو كنت غنياً، لسافرت العام الماضي.', 'If I were rich, I would have travelled last year.'],
  ['لو لم أمطر أمس، لكنا ذهبنا.', 'If it hadn’t rained yesterday, we would have gone.'],
  ['لو كنت مكانك، لما فعلت ذلك.', 'If I were you, I wouldn’t have done that.']
], [
  ['If I had studied, I ___ be at university now.', ['would', 'will', 'am'], 'would', 'Mixed: past → present.'],
  ['If I were rich, I ___ have travelled last year.', ['would', 'will', 'am'], 'would', 'Mixed: present → past.'],
  ['Mixed conditional 1: past cause, present result uses:', ['would + V (now)', 'would have + V3', 'will + V'], 'would + V (now)', 'النتيجة حاضرة.'],
  ['Mixed conditional 2: present cause, past result uses:', ['would have + V3', 'would + V', 'will + V'], 'would have + V3', 'النتيجة ماضية.']
]),

L(10, 'التمني والندم: متقدم', [
  ['Wish', 'يتمنى'], ['If only', 'لو فقط'], ['It’s time', 'حان الوقت'], ['I’d rather', 'أفضل'],
  ['I’d sooner', 'أفضل'], ['Suppose', 'لنفترض'], ['Imagine', 'يتخيل'], ['Regret', 'ندم'],
  ['Would rather', 'أفضل'], ['Had better', 'من الأفضل']
], [
  ['حان الوقت لأن نذهب.', 'It’s time we went.'],
  ['أفضل أن تبقى.', 'I’d rather you stayed.'],
  ['أتمنى لو لم أقل ذلك.', 'I wish I hadn’t said that.'],
  ['لو فقط كان عندي المزيد من الوقت.', 'If only I had more time.']
], [
  ['It’s time we ___.', ['went', 'go', 'will go'], 'went', 'It’s time + past simple.'],
  ['I’d rather you ___.', ['stayed', 'stay', 'will stay'], 'stayed', 'I’d rather + past simple (لشخص آخر).'],
  ['Wish + past perfect expresses:', ['regret about past', 'wish about present', 'future'], 'regret about past', 'ندم على الماضي.'],
  ['It’s time + past simple means:', ['حان الوقت لـ', 'الوقت الماضي', 'مستقبل'], 'حان الوقت لـ', 'حان الوقت.']
])

);

/* ===== الدروس 11 - 20: قواعد متقدمة ===== */
window.LESSONS_B2.push(

L(11, 'أفعال الاستنتاج: الماضي المتقدم', [
  ['Must have done', 'لا بد أنه فعل'], ['Can’t have done', 'لا يمكن أنه فعل'], ['Might have done', 'ربما فعل'],
  ['May have done', 'ربما فعل'], ['Could have done', 'كان يمكن أن يفعل'], ['Should have done', 'كان ينبغي'],
  ['Needn’t have done', 'لم يكن بحاجة'], ['Would have done', 'كان سـ'], ['Probably', 'على الأرجح'], ['Maybe', 'ربما']
], [
  ['لا بد أنه نسي.', 'He must have forgotten.'],
  ['لا يمكن أن يكون قد قال ذلك.', 'He can’t have said that.'],
  ['ربما نسي.', 'He might have forgotten.'],
  ['ما كان يجب أن تنفق كل هذا.', 'You needn’t have spent all that.']
], [
  ['He ___ have forgotten.', ['must', 'can’t', 'should'], 'must', 'Must have = استنتاج قوي.'],
  ['He ___ have said that.', ['can’t', 'must', 'should'], 'can’t', 'Can’t have = استنتاج نفي.'],
  ['"needn’t have done" means:', ['لم يكن بحاجة (لكنه فعل)', 'لم يفعل', 'كان يجب'], 'لم يكن بحاجة (لكنه فعل)', 'لم يكن بحاجة.'],
  ['"might have done" means:', ['ربما فعل', 'لا بد أنه فعل', 'لا يمكن'], 'ربما فعل', 'احتمال.']
]),

L(12, 'الالتزام والنصيحة: متقدم', [
  ['Should', 'ينبغي'], ['Ought to', 'ينبغي'], ['Had better', 'من الأفضل'], ['Should have', 'كان ينبغي'],
  ['Ought to have', 'كان ينبغي'], ['Had better not', 'من الأفضل ألا'], ['Be supposed to', 'يُفترض أن'],
  ['Be meant to', 'المقصود أن'], ['Be expected to', 'يُتوقع أن'], ['Be required to', 'يُطلب منه']
], [
  ['كان ينبغي أن تدرس أكثر.', 'You should have studied more.'],
  ['من الأفضل أن ترى الطبيب.', 'You had better see a doctor.'],
  ['يُفترض أن تصل في التاسعة.', 'You are supposed to arrive at nine.'],
  ['يُتوقع أن تنجح.', 'You are expected to pass.']
], [
  ['You ___ have studied more.', ['should', 'would', 'could'], 'should', 'Should have + V3.'],
  ['You are ___ to arrive at 9.', ['supposed', 'should', 'ought'], 'supposed', 'Be supposed to.'],
  ['"had better" expresses:', ['strong advice', 'weak suggestion', 'permission'], 'strong advice', 'نصيحة قوية.'],
  ['"be expected to" means:', ['يُتوقع أن', 'يُطلب منه', 'يُمنع من'], 'يُتوقع أن', 'يُتوقع.']
]),

L(13, 'الأفعال الناقصة: القدرة والإمكانية المتقدمة', [
  ['Could', 'كان يستطيع'], ['Was able to', 'كان قادراً على (نجح)'], ['Managed to', 'تمكن من'], ['Could have', 'كان بإمكانه'],
  ['Might have', 'كان يمكن أن'], ['Can', 'يستطيع'], ['Be able to', 'يكون قادراً'], ['Capable of', 'قادر على'],
  ['Succeed in', 'ينجح في'], ['Achieve', 'يحقق']
], [
  ['تمكنت من الفوز بالمباراة.', 'I managed to win the match.'],
  ['كان بإمكانك الفوز.', 'You could have won.'],
  ['هو قادر على حل المشكلة.', 'He is capable of solving the problem.'],
  ['نجح في اجتياز الامتحان.', 'He succeeded in passing the exam.']
], [
  ['I ___ to win the match.', ['managed', 'could', 'was able'], 'managed', 'Managed to = تمكن من.'],
  ['You ___ have won.', ['could', 'must', 'should'], 'could', 'Could have = كان بإمكانك.'],
  ['"was able to" implies:', ['succeeded in doing', 'general ability', 'possibility'], 'succeeded in doing', 'نجح في فعل.'],
  ['"capable of" +', ['V-ing', 'to + V', 'V'], 'V-ing', 'Capable of + V-ing.']
]),

L(14, 'الجمل الوصلية: مختصرة', [
  ['Who is', 'الذي هو'], ['Which is', 'الذي هو'], ['Reduced', 'مختصرة'], ['Participle', 'اسم فاعل/مفعول'],
  ['The man standing', 'الرجل الواقف'], ['The book written', 'الكتاب المكتوب'], ['Who was', 'الذي كان'], ['Which was', 'الذي كان'],
  ['Being', 'كونه'], ['Having been', 'بعد أن كان']
], [
  ['الرجل الواقف هناك هو مديري.', 'The man standing there is my boss.'],
  ['الكتاب المكتوب بواسطة نجيب محفوظ مشهور.', 'The book written by Naguib Mahfouz is famous.'],
  ['الأشخاص الذين يعيشون هنا لطفاء.', 'The people living here are kind.'],
  ['بعد أن انتهى من العمل، ذهب إلى المنزل.', 'Having finished work, he went home.']
], [
  ['The man ___ there is my boss.', ['standing', 'who stand', 'stands'], 'standing', 'Reduced relative = V-ing.'],
  ['The book ___ by Naguib is famous.', ['written', 'writing', 'writes'], 'written', 'Reduced relative = V3.'],
  ['Reduced relative clause uses:', ['V-ing / V3', 'who / which', 'that'], 'V-ing / V3', 'اسم فاعل أو مفعول.'],
  ['"having finished" is a:', ['perfect participle', 'gerund', 'infinitive'], 'perfect participle', 'اسم فاعل تام.']
]),

L(15, 'الجمل الظرفية (Participle Clauses)', [
  ['Walking', 'بينما أمشي'], ['Having walked', 'بعد أن مشيت'], ['Having been', 'بعد أن كان'], ['Not knowing', 'لعدم معرفتي'],
  ['Feeling', 'بشعور'], ['Seeing', 'برؤية'], ['Being', 'كونه'], ['Tired', 'متعباً'],
  ['Although', 'رغم أن'], ['Because', 'لأن']
], [
  ['بينما كنت أمشي، رأيت صديقاً.', 'Walking down the street, I saw a friend.'],
  ['بعد أن أنهيت العمل، ذهبت للنوم.', 'Having finished work, I went to bed.'],
  ['لعدم معرفتي بالإجابة، سألت المعلم.', 'Not knowing the answer, I asked the teacher.'],
  ['لأنه كان متعباً، نام مبكراً.', 'Being tired, he went to bed early.']
], [
  ['___ down the street, I saw a friend.', ['Walking', 'Walked', 'Walk'], 'Walking', 'V-ing للحدث المتزامن.'],
  ['___ finished work, I went to bed.', ['Having', 'Have', 'Had'], 'Having', 'Perfect participle.'],
  ['Participle clauses can replace:', ['time / cause clauses', 'noun clauses', 'questions'], 'time / cause clauses', 'جمل الزمن أو السبب.'],
  ['Negative participle uses:', ['not + V-ing', 'no + V-ing', 'don’t + V-ing'], 'not + V-ing', 'Not + V-ing.']
]),

L(16, 'القلب (Inversion): متقدم', [
  ['Never', 'أبداً'], ['Rarely', 'نادراً'], ['Seldom', 'نادراً'], ['Hardly', 'بالكاد'],
  ['No sooner', 'ما إن'], ['Not only', 'ليس فقط'], ['Little', 'قليلاً'], ['Under no circumstances', 'تحت أي ظرف'],
  ['Only when', 'فقط عندما'], ['Such', 'مثل']
], [
  ['لم أرَ شيئاً كهذا من قبل.', 'Never have I seen such a thing.'],
  ['نادراً ما أذهب إلى هناك.', 'Rarely do I go there.'],
  ['ليس فقط هو ذكي، بل هو أيضاً مجتهد.', 'Not only is he smart, but he is also hardworking.'],
  ['فقط عندما وصلت، أدركت الحقيقة.', 'Only when I arrived did I realise the truth.']
], [
  ['Never ___ I seen such a thing.', ['have', 'did', 'was'], 'have', 'Inversion after never.'],
  ['Not only ___ he smart, but also hardworking.', ['is', 'does', 'has'], 'is', 'Inversion after not only.'],
  ['Inversion means:', ['auxiliary + subject', 'subject + auxiliary', 'no auxiliary'], 'auxiliary + subject', 'الفعل المساعد قبل الفاعل.'],
  ['"Only when" triggers:', ['inversion in main clause', 'no inversion', 'inversion in both'], 'inversion in main clause', 'القلب في الجملة الرئيسية.']
]),

L(17, 'الجمل المشقوقة والتأكيد', [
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
  ['"What I need is" is:', ['cleft structure', 'question', 'negative'], 'cleft structure', 'بنية مشقوقة.']
]),

L(18, 'الحذف والاستبدال', [
  ['Ellipsis', 'حذف'], ['Substitution', 'استبدال'], ['So do I', 'وأنا أيضاً'], ['Neither do I', 'وأنا أيضاً (نفي)'],
  ['One', 'واحد / بديل'], ['Ones', 'بدائل'], ['Do so', 'يفعل ذلك'], ['The same', 'نفس الشيء'],
  ['Not', 'ليس'], ['Too', 'أيضاً']
], [
  ['أحب القهوة. - وأنا أيضاً.', 'I like coffee. - So do I.'],
  ['لا أحب الشاي. - وأنا أيضاً.', 'I don’t like tea. - Neither do I.'],
  ['هل تريد الكتاب؟ - نعم، أريده.', 'Do you want the book? - Yes, I do.'],
  ['أحتاج قلماً جديداً. أعطني واحداً.', 'I need a new pen. Give me one.']
], [
  ['I like coffee. - ___ do I.', ['So', 'Neither', 'Either'], 'So', 'So do I للإثبات.'],
  ['I don’t like tea. - ___ do I.', ['Neither', 'So', 'Either'], 'Neither', 'Neither do I للنفي.'],
  ['"one" replaces:', ['countable noun', 'uncountable', 'verb'], 'countable noun', 'الاسم المعدود.'],
  ['Ellipsis means:', ['omitting words', 'repeating', 'adding'], 'omitting words', 'حذف الكلمات.']
]),

L(19, 'الجراند والإنفينيتيف: تغير المعنى', [
  ['Remember', 'يتذكر'], ['Forget', 'ينسى'], ['Stop', 'يتوقف'], ['Try', 'يحاول / يجرب'],
  ['Regret', 'يندم'], ['Mean', 'يعني'], ['Need', 'يحتاج'], ['Go on', 'يستمر'],
  ['Like', 'يحب'], ['Would like', 'يود']
], [
  ['تذكرت أن أغلق الباب (ثم أغلقته).', 'I remembered to lock the door.'],
  ['أتذكر إغلاق الباب (حدث ماضٍ).', 'I remember locking the door.'],
  ['توقف عن التدخين (أقلع).', 'He stopped smoking.'],
  ['توقف ليدخن سيجارة (لأجل التدخين).', 'He stopped to smoke.']
], [
  ['I remembered ___ the door.', ['to lock', 'locking', 'lock'], 'to lock', 'Remember to = تذكر ثم فعل.'],
  ['I remember ___ the door.', ['locking', 'to lock', 'lock'], 'locking', 'Remember V-ing = يتذكر حدثاً.'],
  ['"stop smoking" means:', ['quit smoking', 'pause to smoke', 'start smoking'], 'quit smoking', 'أقلع عن التدخين.'],
  ['"stop to smoke" means:', ['pause to smoke', 'quit smoking', 'refuse'], 'pause to smoke', 'توقف ليدخن.']
]),

L(20, 'أدوات التعريف: حالات خاصة', [
  ['The', 'أداة تعريف'], ['A / an', 'أداة تنكير'], ['Zero article', 'بدون أداة'], ['The rich', 'الأغنياء'],
  ['The young', 'الشباب'], ['The + adj', 'صفة كاسم جمع'], ['Go to school', 'يذهب للمدرسة'], ['Go to the school', 'يذهب إلى المدرسة (مبنى)'],
  ['In hospital', 'في المستشفى (مريض)'], ['In the hospital', 'في المستشفى (مبنى)']
], [
  ['الأغنياء يجب أن يساعدوا الفقراء.', 'The rich should help the poor.'],
  ['أذهب إلى المدرسة كل يوم.', 'I go to school every day.'],
  ['ذهبت إلى المدرسة لزيارة المعلم.', 'I went to the school to visit the teacher.'],
  ['هو في المستشفى.', 'He is in hospital.']
], [
  ['___ rich should help the poor.', ['The', 'A', 'Zero'], 'The', 'The + adj = جمع.'],
  ['I go to ___ school every day.', ['zero article', 'the', 'a'], 'zero article', 'Go to school = ذهاب للدراسة.'],
  ['"in hospital" means:', ['مريض', 'في المبنى', 'زيارة'], 'مريض', 'مريض.'],
  ['"in the hospital" means:', ['في المبنى', 'مريض', 'عمل'], 'في المبنى', 'في المبنى.']
])

);

/* ===== الدروس 21 - 30: قواعد متقدمة ===== */
window.LESSONS_B2.push(

L(21, 'المحددات الكمية: متقدم', [
  ['All', 'كل'], ['Both', 'كلا'], ['Neither', 'لا هذا ولا ذاك'], ['Either', 'أي من'],
  ['None', 'لا شيء'], ['Each', 'كل واحد'], ['Every', 'كل'], ['Whole', 'كل (الكامل)'],
  ['A great deal of', 'الكثير من (غير معدود)'], ['A number of', 'عدد من']
], [
  ['كل الطلاب نجحوا.', 'All the students passed.'],
  ['كلا الفريقين فاز.', 'Both teams won.'],
  ['لا أحد منهم جاء.', 'None of them came.'],
  ['كل طالب يجب أن يقرأ.', 'Each student must read.']
], [
  ['___ the students passed.', ['All', 'Both', 'Each'], 'All', 'All = كل.'],
  ['___ of them came.', ['None', 'Neither', 'Either'], 'None', 'None = لا أحد.'],
  ['"a great deal of" is used with:', ['uncountable', 'countable', 'both'], 'uncountable', 'غير المعدود.'],
  ['"a number of" is used with:', ['countable', 'uncountable', 'both'], 'countable', 'المعدود.']
]),

L(22, 'أدوات الربط النصية', [
  ['However', 'لكن'], ['Therefore', 'لذلك'], ['Furthermore', 'علاوة على ذلك'], ['Moreover', 'بالإضافة'],
  ['Nevertheless', 'ومع ذلك'], ['Consequently', 'وبالتالي'], ['In contrast', 'على النقيض'], ['Similarly', 'بالمثل'],
  ['In addition', 'بالإضافة'], ['Thus', 'وهكذا']
], [
  ['الجو بارد، لكنه خرج.', 'It is cold; however, he went out.'],
  ['كان متعباً، لذلك نام.', 'He was tired; therefore, he slept.'],
  ['علاوة على ذلك، هو ذكي.', 'Furthermore, he is smart.'],
  ['ومع ذلك، لم يستسلم.', 'Nevertheless, he didn’t give up.']
], [
  ['It is cold; ___, he went out.', ['however', 'therefore', 'furthermore'], 'however', 'However = لكن.'],
  ['He was tired; ___, he slept.', ['therefore', 'however', 'moreover'], 'therefore', 'Therefore = لذلك.'],
  ['"furthermore" means:', ['علاوة على ذلك', 'ومع ذلك', 'لذلك'], 'علاوة على ذلك', 'إضافة.'],
  ['"in contrast" means:', ['على النقيض', 'بالإضافة', 'بالمثل'], 'على النقيض', 'تناقض.']
]),

L(23, 'أدوات الربط: السبب والنتيجة والهدف', [
  ['Due to', 'بسبب'], ['Owing to', 'بسبب'], ['Because of', 'بسبب'], ['As a result', 'نتيجة لذلك'],
  ['Consequently', 'وبالتالي'], ['So that', 'كي'], ['In order to', 'لكي'], ['With the aim of', 'بهدف'],
  ['So as to', 'كي'], ['For this reason', 'لهذا السبب']
], [
  ['بسبب الطقس، ألغي الرحلة.', 'Due to the weather, the trip was cancelled.'],
  ['كنت متعباً، ونتيجة لذلك نمت.', 'I was tired; as a result, I slept.'],
  ['أدرس كي أنجح.', 'I study so that I can pass.'],
  ['أدرس لكي أنجح.', 'I study in order to pass.']
], [
  ['___ the weather, the trip was cancelled.', ['Due to', 'So that', 'In order to'], 'Due to', 'Due to + اسم.'],
  ['I study ___ that I can pass.', ['so', 'in order', 'as'], 'so', 'So that + جملة.'],
  ['"due to" is followed by:', ['noun', 'clause', 'verb'], 'noun', 'اسم.'],
  ['"in order to" +', ['V', 'V-ing', 'clause'], 'V', 'فعل أساسي.']
]),

L(24, 'الأفعال المركبة: متقدم', [
  ['Put up with', 'يتحمل'], ['Get away with', 'يفلت من العقاب'], ['Look forward to', 'يتطلع إلى'], ['Come up with', 'يبتكر'],
  ['Run out of', 'ينفد'], ['Turn out', 'يتبين'], ['Take over', 'يتولى'], ['Carry out', 'ينفذ'],
  ['Bring about', 'يسبب'], ['Set off', 'ينطلق']
], [
  ['لا أستطيع تحمل هذه الضوضاء.', 'I can’t put up with this noise.'],
  ['أفلت من العقاب.', 'He got away with it.'],
  ['أتطلع إلى رؤيتك.', 'I look forward to seeing you.'],
  ['ابتكر فكرة رائعة.', 'He came up with a great idea.']
], [
  ['I can’t ___ up with this noise.', ['put', 'get', 'look'], 'put', 'Put up with = يتحمل.'],
  ['I look forward to ___ you.', ['seeing', 'see', 'saw'], 'seeing', 'Look forward to + V-ing.'],
  ['"come up with" means:', ['يبتكر', 'يتحمل', 'يفلت'], 'يبتكر', 'يبتكر.'],
  ['"carry out" means:', ['ينفذ', 'ينطلق', 'يتولى'], 'ينفذ', 'ينفذ.']
]),

L(25, 'التلازمات اللفظية: متقدم', [
  ['Make a decision', 'يتخذ قراراً'], ['Take responsibility', 'يتحمل مسؤولية'], ['Have an impact', 'يؤثر'],
  ['Pay attention', 'ينتبه'], ['Give priority', 'يعطي أولوية'], ['Reach an agreement', 'يتوصل لاتفاق'],
  ['Raise awareness', 'يرفع الوعي'], ['Meet expectations', 'يلبي التوقعات'], ['Face a challenge', 'يواجه تحدياً'],
  ['Overcome difficulties', 'يتغلب على الصعوبات']
], [
  ['اتخذت قراراً صعباً.', 'I made a difficult decision.'],
  ['أتحمل المسؤولية.', 'I take responsibility.'],
  ['الأمر يؤثر عليّ.', 'It has an impact on me.'],
  ['يرفع الوعي.', 'It raises awareness.']
], [
  ['I ___ a decision.', ['made', 'took', 'had'], 'made', 'Make a decision.'],
  ['I ___ responsibility.', ['take', 'make', 'have'], 'take', 'Take responsibility.'],
  ['"have an impact" means:', ['يؤثر', 'يتخذ قراراً', 'ينتبه'], 'يؤثر', 'يؤثر.'],
  ['"reach an agreement" means:', ['يتوصل لاتفاق', 'يتخذ قراراً', 'يبتكر'], 'يتوصل لاتفاق', 'يتفق.']
]),

L(26, 'التعابير الاصطلاحية: متقدم', [
  ['Break the ice', 'يكسر الجليد'], ['Hit the nail on the head', 'يصيب كبد الحقيقة'], ['Bite the bullet', 'يتحمل المر'],
  ['Let the cat out of the bag', 'يفشي السر'], ['Under the weather', 'متعب'], ['On cloud nine', 'في قمة السعادة'],
  ['Cost an arm and a leg', 'غالٍ جداً'], ['Piece of cake', 'أمر سهل'], ['Once in a blue moon', 'نادراً'],
  ['Speak of the devil', 'عند ذكر الشخص يحضر']
], [
  ['هذا المطعم يكلف ذراعاً وساقاً.', 'This restaurant costs an arm and a leg.'],
  ['الامتحان كان قطعة كعكة.', 'The exam was a piece of cake.'],
  ['هو في قمة السعادة.', 'He is on cloud nine.'],
  ['أشعر بتعب اليوم.', 'I feel under the weather today.']
], [
  ['"Piece of cake" means:', ['easy', 'food', 'difficult'], 'easy', 'سهل.'],
  ['"Under the weather" means:', ['sick / tired', 'happy', 'angry'], 'sick / tired', 'متعب.'],
  ['"cost an arm and a leg" means:', ['very expensive', 'very cheap', 'free'], 'very expensive', 'غالٍ جداً.'],
  ['"once in a blue moon" means:', ['rarely', 'often', 'never'], 'rarely', 'نادراً.']
]),

L(27, 'تكوين الكلمات: سوابق ولاحقات', [
  ['Un-', 'غير (unhappy)'], ['In-', 'غير (incomplete)'], ['Dis-', 'عكس (disagree)'], ['Re-', 'إعادة (rewrite)'],
  ['Over-', 'مفرط (overwork)'], ['Under-', 'تحت (underestimate)'], ['Mis-', 'خطأ (misunderstand)'], ['Pre-', 'قبل (preview)'],
  ['-ness', 'اسم (happiness)'], ['-ment', 'اسم (movement)']
], [
  ['هو غير سعيد.', 'He is unhappy.'],
  ['لا أوافق.', 'I disagree.'],
  ['السعادة مهمة.', 'Happiness is important.'],
  ['أعد كتابة المقال.', 'Rewrite the essay.']
], [
  ['Opposite of happy:', ['unhappy', 'happy', 'happily'], 'unhappy', 'Un- نفي.'],
  ['"happiness" is:', ['noun', 'verb', 'adverb'], 'noun', 'اسم.'],
  ['"re-" means:', ['إعادة', 'قبل', 'خطأ'], 'إعادة', 'إعادة.'],
  ['"misunderstand" means:', ['يفهم خطأ', 'يفهم جيداً', 'يفهم'], 'يفهم خطأ', 'يفهم خطأ.']
]),

L(28, 'الأسماء المركبة والصفات المركبة', [
  ['Well-known', 'معروف'], ['Hard-working', 'مجتهد'], ['Up-to-date', 'حديث'], ['State-of-the-art', 'عصري'],
  ['Old-fashioned', 'قديم الطراز'], ['Easy-going', 'هادئ'], ['Narrow-minded', 'ضيق الأفق'], ['Open-minded', 'منفتح'],
  ['High-quality', 'عالي الجودة'], ['Low-cost', 'منخفض التكلفة']
], [
  ['هو فنان معروف.', 'He is a well-known artist.'],
  ['هي مجتهدة.', 'She is hard-working.'],
  ['هذا كمبيوتر حديث.', 'This is an up-to-date computer.'],
  ['هو منفتح.', 'He is open-minded.']
], [
  ['He is a ___ artist.', ['well-known', 'well known', 'wellknown'], 'well-known', 'صفة مركبة بشرطة.'],
  ['Despite a demanding schedule, she is consistently ___ and completes every task on time.', ['hard-working', 'hard working', 'hardworking'], 'hard-working', 'بشرطة.'],
  ['"narrow-minded" means:', ['ضيق الأفق', 'منفتح', 'هادئ'], 'ضيق الأفق', 'ضيق الأفق.'],
  ['"state-of-the-art" means:', ['عصري', 'قديم', 'حديث نسبياً'], 'عصري', 'عصري.']
]),

L(29, 'ترتيب الصفات', [
  ['Opinion', 'رأي'], ['Size', 'حجم'], ['Age', 'عمر'], ['Shape', 'شكل'],
  ['Colour', 'لون'], ['Origin', 'أصل'], ['Material', 'مادة'], ['Purpose', 'غرض'],
  ['Order', 'ترتيب'], ['Adjective', 'صفة']
], [
  ['سيارة سوداء كبيرة قديمة.', 'A big old black car.'],
  ['طاولة خشبية مستديرة صغيرة.', 'A small round wooden table.'],
  ['فتاة فرنسية جميلة.', 'A beautiful French girl.'],
  ['حقيبة جلدية بنية.', 'A brown leather bag.']
], [
  ['A ___ car (big, black, old).', ['big old black', 'old big black', 'black old big'], 'big old black', 'الترتيب: حجم-عمر-لون.'],
  ['A ___ bag (brown, leather).', ['brown leather', 'leather brown', 'brown leathers'], 'brown leather', 'اللون قبل المادة.'],
  ['Adjective order:', ['opinion-size-age-shape-colour-origin-material-purpose', 'colour-size-opinion', 'any order'], 'opinion-size-age-shape-colour-origin-material-purpose', 'الترتيب المعروف.'],
  ['"A beautiful French girl":', ['opinion + origin', 'origin + opinion', 'size + colour'], 'opinion + origin', 'رأي ثم أصل.']
]),

L(30, 'الظروف والتراكيب الظرفية', [
  ['Fortunately', 'لحسن الحظ'], ['Unfortunately', 'لسوء الحظ'], ['Obviously', 'من الواضح'], ['Apparently', 'ظاهرياً'],
  ['Basically', 'أساساً'], ['Actually', 'في الواقع'], ['In fact', 'في الحقيقة'], ['Of course', 'بالطبع'],
  ['By the way', 'بالمناسبة'], ['In other words', 'بعبارة أخرى']
], [
  ['لحسن الحظ، نجحنا.', 'Fortunately, we passed.'],
  ['في الواقع، أنا لا أوافق.', 'Actually, I don’t agree.'],
  ['بعبارة أخرى، هو مخطئ.', 'In other words, he is wrong.'],
  ['بالمناسبة، أين ذهبت؟', 'By the way, where did you go?']
], [
  ['___, we passed (luck).', ['Fortunately', 'Unfortunately', 'Obviously'], 'Fortunately', 'لحسن الحظ.'],
  ['___, he is wrong (rewording).', ['In other words', 'By the way', 'Of course'], 'In other words', 'بعبارة أخرى.'],
  ['"actually" means:', ['في الواقع', 'بالطبع', 'لحسن الحظ'], 'في الواقع', 'في الواقع.'],
  ['"apparently" means:', ['ظاهرياً', 'بالتأكيد', 'من الواضح'], 'ظاهرياً', 'ظاهرياً.']
])

);

/* ===== الدروس 31 - 70: مفردات موضوعية ===== */
window.LESSONS_B2.push(

L(31, 'مفردات: العمل والتوظيف', [
  ['Recruit', 'يوظف'], ['Applicant', 'متقدم'], ['Shortlist', 'قائمة مختصرة'], ['Headhunt', 'يستقطب'],
  ['Redundancy', 'تسريح'], ['Probation', 'فترة تجريبية'], ['Appraisal', 'تقييم'], ['Incentive', 'حافز'],
  ['Workload', 'عبء العمل'], ['Overtime', 'ساعات إضافية']
], [
  ['الشركة توظف مهندسين.', 'The company is recruiting engineers.'],
  ['لدي تقييم غداً.', 'I have an appraisal tomorrow.'],
  ['التسريح صعب.', 'Redundancy is difficult.'],
  ['أعمل ساعات إضافية.', 'I work overtime.']
], [
  ['The company is ___.', ['recruiting', 'redundancy', 'appraisal'], 'recruiting', 'توظف.'],
  ['I work ___.', ['overtime', 'workload', 'incentive'], 'overtime', 'ساعات إضافية.'],
  ['"probation" means:', ['فترة تجريبية', 'تقييم', 'تسريح'], 'فترة تجريبية', 'فترة تجريبية.'],
  ['"incentive" means:', ['حافز', 'عبء', 'تقييم'], 'حافز', 'حافز.']
]),

L(32, 'مفردات: ريادة الأعمال', [
  ['Entrepreneur', 'رائد أعمال'], ['Startup', 'شركة ناشئة'], ['Investor', 'مستثمر'], ['Funding', 'تمويل'],
  ['Pitch', 'عرض تقديمي'], ['Revenue', 'إيرادات'], ['Profit margin', 'هامش ربح'], ['Scalability', 'قابلية التوسع'],
  ['Pivot', 'تغيير اتجاه'], ['Break even', 'التعادل']
], [
  ['رائد الأعمال يبدأ شركة.', 'The entrepreneur starts a company.'],
  ['الشركة الناشئة تحتاج تمويلاً.', 'The startup needs funding.'],
  ['الإيرادات تزداد.', 'Revenue is increasing.'],
  ['وصلنا إلى التعادل.', 'We broke even.']
], [
  ['The ___ needs funding.', ['startup', 'revenue', 'profit'], 'startup', 'الشركة الناشئة.'],
  ['We broke ___.', ['even', 'profit', 'revenue'], 'even', 'Break even.'],
  ['"entrepreneur" means:', ['رائد أعمال', 'مستثمر', 'موظف'], 'رائد أعمال', 'رائد أعمال.'],
  ['"revenue" means:', ['إيرادات', 'أرباح', 'تكاليف'], 'إيرادات', 'إيرادات.']
]),

L(33, 'مفردات: الاقتصاد والأعمال', [
  ['Economy', 'اقتصاد'], ['Inflation', 'تضخم'], ['Recession', 'كساد'], ['GDP', 'الناتج المحلي'],
  ['Trade', 'تجارة'], ['Export', 'تصدير'], ['Import', 'استيراد'], ['Market', 'سوق'],
  ['Supply', 'عرض'], ['Demand', 'طلب']
], [
  ['الاقتصاد ينمو.', 'The economy is growing.'],
  ['التضخم مرتفع.', 'Inflation is high.'],
  ['نصدر النفط.', 'We export oil.'],
  ['العرض والطلب مهمان.', 'Supply and demand are important.']
], [
  ['When the cost of food and housing rises across the economy, ___ is high.', ['Inflation', 'Export', 'Supply'], 'Inflation', 'التضخم.'],
  ['We ___ oil.', ['export', 'import', 'demand'], 'export', 'نصدر.'],
  ['"recession" means:', ['كساد', 'نمو', 'تضخم'], 'كساد', 'كساد.'],
  ['"demand" means:', ['طلب', 'عرض', 'سوق'], 'طلب', 'طلب.']
]),

L(34, 'مفردات: المال والاستثمار', [
  ['Investment', 'استثمار'], ['Portfolio', 'محفظة'], ['Dividend', 'أرباح موزعة'], ['Stock', 'سهم'],
  ['Bond', 'سند'], ['Asset', 'أصل'], ['Liability', 'خصوم'], ['Interest rate', 'سعر فائدة'],
  ['Compound interest', 'فائدة مركبة'], ['Speculate', 'يضارب']
], [
  ['أستثمر في الأسهم.', 'I invest in stocks.'],
  ['سعر الفائدة مرتفع.', 'The interest rate is high.'],
  ['الفائدة المركبة تزيد الدخل.', 'Compound interest increases income.'],
  ['الأصول أكثر من الخصوم.', 'Assets are greater than liabilities.']
], [
  ['I invest in ___.', ['stocks', 'assets', 'portfolio'], 'stocks', 'الأسهم.'],
  ['___ interest increases income.', ['Compound', 'Stock', 'Bond'], 'Compound', 'مركبة.'],
  ['"portfolio" means:', ['محفظة', 'سهم', 'سند'], 'محفظة', 'محفظة.'],
  ['"asset" means:', ['أصل', 'خصم', 'دين'], 'أصل', 'أصل.']
]),

L(35, 'مفردات: القانون والقضاء', [
  ['Legislation', 'تشريع'], ['Verdict', 'حكم'], ['Appeal', 'استئناف'], ['Testimony', 'شهادة'],
  ['Evidence', 'دليل'], ['Prosecution', 'نيابة'], ['Defence', 'دفاع'], ['Sentence', 'عقوبة'],
  ['Acquit', 'تبرئة'], ['Convict', 'إدانة']
], [
  ['المحكمة أصدرت الحكم.', 'The court issued the verdict.'],
  ['النيابة قدمت الأدلة.', 'The prosecution presented evidence.'],
  ['تم تبرئته.', 'He was acquitted.'],
  ['تمت إدانته.', 'He was convicted.']
], [
  ['The court issued the ___.', ['verdict', 'appeal', 'defence'], 'verdict', 'الحكم.'],
  ['He was ___.', ['acquitted', 'convicted', 'appealed'], 'acquitted', 'تمت تبرئته.'],
  ['"testimony" means:', ['شهادة', 'دليل', 'استئناف'], 'شهادة', 'شهادة.'],
  ['"prosecution" means:', ['نيابة', 'دفاع', 'محكمة'], 'نيابة', 'نيابة.']
]),

L(36, 'مفردات: السياسة والحكم', [
  ['Legislation', 'تشريع'], ['Policy', 'سياسة'], ['Referendum', 'استفتاء'], ['Coalition', 'تحالف'],
  ['Opposition', 'معارضة'], ['Coup', 'انقلاب'], ['Sanction', 'عقوبة'], ['Diplomacy', 'دبلوماسية'],
  ['Treaty', 'معاهدة'], ['Summit', 'قمة']
], [
  ['الحكومة أصدرت تشريعاً.', 'The government passed legislation.'],
  ['التحالف فاز.', 'The coalition won.'],
  ['وقّعت الدول معاهدة.', 'The countries signed a treaty.'],
  ['قمة الأسبوع القادم.', 'The summit is next week.']
], [
  ['The government passed ___.', ['legislation', 'treaty', 'coup'], 'legislation', 'تشريع.'],
  ['The countries signed a ___.', ['treaty', 'summit', 'opposition'], 'treaty', 'معاهدة.'],
  ['"coalition" means:', ['تحالف', 'معارضة', 'انقلاب'], 'تحالف', 'تحالف.'],
  ['"referendum" means:', ['استفتاء', 'انتخابات', 'سياسة'], 'استفتاء', 'استفتاء.']
]),

L(37, 'مفردات: العلاقات الدولية', [
  ['Diplomacy', 'دبلوماسية'], ['Embassy', 'سفارة'], ['Sanction', 'عقوبة'], ['Alliance', 'تحالف'],
  ['Negotiation', 'مفاوضات'], ['Mediation', 'وساطة'], ['Conflict', 'صراع'], ['Resolution', 'قرار'],
  ['Bilateral', 'ثنائي'], ['Multilateral', 'متعدد الأطراف']
], [
  ['الدبلوماسية مهمة.', 'Diplomacy is important.'],
  ['الوساطة حلّت النزاع.', 'Mediation solved the conflict.'],
  ['المفاوضات مستمرة.', 'Negotiations are ongoing.'],
  ['العلاقات الثنائية قوية.', 'Bilateral relations are strong.']
], [
  ['The two governments used ___ to negotiate a peaceful settlement.', ['Diplomacy', 'Embassy', 'Sanction'], 'Diplomacy', 'الدبلوماسية.'],
  ['___ solved the conflict.', ['Mediation', 'Negotiation', 'Conflict'], 'Mediation', 'الوساطة.'],
  ['"sanction" means:', ['عقوبة', 'تحالف', 'معاهدة'], 'عقوبة', 'عقوبة.'],
  ['"alliance" means:', ['تحالف', 'صراع', 'وساطة'], 'تحالف', 'تحالف.']
]),

L(38, 'مفردات: الجريمة والأمن', [
  ['Fraud', 'احتيال'], ['Corruption', 'فساد'], ['Smuggling', 'تهريب'], ['Kidnapping', 'اختطاف'],
  ['Terrorism', 'إرهاب'], ['Cybercrime', 'جريمة إلكترونية'], ['Piracy', 'قرصنة'], ['Bribery', 'رشوة'],
  ['Money laundering', 'غسيل أموال'], ['Trafficking', 'اتجار']
], [
  ['الاحتيال جريمة.', 'Fraud is a crime.'],
  ['الفساد منتشر.', 'Corruption is widespread.'],
  ['الجرائم الإلكترونية تزداد.', 'Cybercrime is increasing.'],
  ['الرشوة ممنوعة.', 'Bribery is forbidden.']
], [
  ['___ is a crime.', ['Fraud', 'Bribery', 'Trafficking'], 'Fraud', 'احتيال.'],
  ['___ is widespread.', ['Corruption', 'Fraud', 'Piracy'], 'Corruption', 'فساد.'],
  ['"money laundering" means:', ['غسيل أموال', 'احتيال', 'رشوة'], 'غسيل أموال', 'غسيل أموال.'],
  ['"kidnapping" means:', ['اختطاف', 'تهريب', 'اتجار'], 'اختطاف', 'اختطاف.']
]),

L(39, 'مفردات: الصحة العامة', [
  ['Epidemic', 'وباء'], ['Pandemic', 'جائحة'], ['Vaccine', 'لقاح'], ['Immunity', 'مناعة'],
  ['Outbreak', 'تفشٍّ'], ['Quarantine', 'حجر صحي'], ['Symptom', 'عَرَض'], ['Diagnosis', 'تشخيص'],
  ['Treatment', 'علاج'], ['Prevention', 'وقاية']
], [
  ['الوباء انتشر.', 'The epidemic spread.'],
  ['اللقاح مهم.', 'The vaccine is important.'],
  ['الوقاية خير من العلاج.', 'Prevention is better than cure.'],
  ['التشخيص مبكر.', 'The diagnosis is early.']
], [
  ['The ___ spread.', ['epidemic', 'vaccine', 'treatment'], 'epidemic', 'الوباء.'],
  ['A ___ helps the immune system recognise a disease before exposure.', ['Vaccine', 'Epidemic', 'Outbreak'], 'Vaccine', 'اللقاح.'],
  ['"immunity" means:', ['مناعة', 'لقاح', 'وباء'], 'مناعة', 'مناعة.'],
  ['"quarantine" means:', ['حجر صحي', 'علاج', 'تشخيص'], 'حجر صحي', 'حجر صحي.']
]),

L(40, 'مفردات: الطب المتقدم', [
  ['Surgery', 'جراحة'], ['Transplant', 'زرع'], ['Diagnosis', 'تشخيص'], ['Prescription', 'وصفة'],
  ['Side effects', 'آثار جانبية'], ['Chronic', 'مزمن'], ['Acute', 'حاد'], ['Terminal', 'نهائي'],
  ['Recovery', 'تعافٍ'], ['Relapse', 'انتكاسة']
], [
  ['الجراحة ناجحة.', 'The surgery was successful.'],
  ['عملية الزرع نجحت.', 'The transplant was successful.'],
  ['لدي آثار جانبية.', 'I have side effects.'],
  ['المرض مزمن.', 'The disease is chronic.']
], [
  ['The ___ was successful.', ['surgery', 'side effects', 'recovery'], 'surgery', 'الجراحة.'],
  ['I have ___.', ['side effects', 'surgery', 'transplant'], 'side effects', 'آثار جانبية.'],
  ['"chronic" means:', ['مزمن', 'حاد', 'نهائي'], 'مزمن', 'مزمن.'],
  ['"relapse" means:', ['انتكاسة', 'تعافٍ', 'تشخيص'], 'انتكاسة', 'انتكاسة.']
]),

L(41, 'مفردات: التكنولوجيا المتقدمة', [
  ['Artificial intelligence', 'ذكاء اصطناعي'], ['Blockchain', 'بلوك تشين'], ['Cloud computing', 'حوسبة سحابية'],
  ['Encryption', 'تشفير'], ['Algorithm', 'خوارزمية'], ['Automation', 'أتمتة'], ['Virtual reality', 'واقع افتراضي'],
  ['Augmented reality', 'واقع معزز'], ['Data mining', 'تنقيب بيانات'], ['Machine learning', 'تعلم آلي']
], [
  ['الذكاء الاصطناعي يتطور.', 'AI is developing.'],
  ['التشفير مهم للأمان.', 'Encryption is important for security.'],
  ['الحوسبة السحابية شائعة.', 'Cloud computing is common.'],
  ['الواقع الافتراضي ممتع.', 'Virtual reality is fun.']
], [
  ['___ is developing.', ['AI', 'Encryption', 'Cloud'], 'AI', 'الذكاء الاصطناعي.'],
  ['Banks rely on ___ to keep digital transactions confidential.', ['Encryption', 'AI', 'Blockchain'], 'Encryption', 'التشفير.'],
  ['"blockchain" means:', ['بلوك تشين', 'تشفير', 'أتمتة'], 'بلوك تشين', 'بلوك تشين.'],
  ['"automation" means:', ['أتمتة', 'خوارزمية', 'تعلم آلي'], 'أتمتة', 'أتمتة.']
]),

L(42, 'مفردات: وسائل التواصل الاجتماعي', [
  ['Platform', 'منصة'], ['Algorithm', 'خوارزمية'], ['Viral', 'فيروسي'], ['Engagement', 'تفاعل'],
  ['Influencer', 'مؤثر'], ['Content creator', 'صانع محتوى'], ['Privacy', 'خصوصية'], ['Misinformation', 'معلومات مضللة'],
  ['Fake news', 'أخبار كاذبة'], ['Troll', 'متصيد']
], [
  ['الفيديو أصبح فيروسياً.', 'The video went viral.'],
  ['التفاعل عالٍ.', 'Engagement is high.'],
  ['المعلومات المضللة مشكلة.', 'Misinformation is a problem.'],
  ['الخصوصية مهمة.', 'Privacy is important.']
], [
  ['The video went ___.', ['viral', 'engagement', 'troll'], 'viral', 'فيروسي.'],
  ['The campaign\'s high ___ shows that users are commenting on and sharing its posts.', ['Engagement', 'Privacy', 'Viral'], 'Engagement', 'تفاعل.'],
  ['"misinformation" means:', ['معلومات مضللة', 'أخبار صحيحة', 'تفاعل'], 'معلومات مضللة', 'معلومات مضللة.'],
  ['"content creator" means:', ['صانع محتوى', 'مؤثر', 'متصيد'], 'صانع محتوى', 'صانع محتوى.']
]),

L(43, 'مفردات: الإعلام والصحافة', [
  ['Journalism', 'صحافة'], ['Headline', 'عنوان'], ['Editorial', 'مقال افتتاحي'], ['Bias', 'تحيز'],
  ['Objectivity', 'موضوعية'], ['Censorship', 'رقابة'], ['Propaganda', 'دعاية'], ['Source', 'مصدر'],
  ['Leak', 'تسريب'], ['Scoop', 'سبق صحفي']
], [
  ['الصحافة مهمة.', 'Journalism is important.'],
  ['العنوان مثير.', 'The headline is shocking.'],
  ['التحيز مشكلة.', 'Bias is a problem.'],
  ['الرقابة خطيرة.', 'Censorship is dangerous.']
], [
  ['Accurate ___ gives citizens reliable information about public affairs.', ['Journalism', 'Bias', 'Censorship'], 'Journalism', 'الصحافة.'],
  ['When a report presents only one side of a dispute, it may show ___.', ['Bias', 'Editorial', 'Source'], 'Bias', 'التحيز.'],
  ['"propaganda" means:', ['دعاية', 'صحافة', 'رقابة'], 'دعاية', 'دعاية.'],
  ['"leak" means:', ['تسريب', 'سبق', 'مصدر'], 'تسريب', 'تسريب.']
]),

L(44, 'مفردات: الفنون والثقافة', [
  ['Aesthetic', 'جمالي'], ['Contemporary', 'معاصر'], ['Abstract', 'تجريدي'], ['Realism', 'واقعية'],
  ['Cubism', 'تكعيبية'], ['Masterpiece', 'تحفة'], ['Exhibit', 'معرض'], ['Curator', 'قيّم'],
  ['Installation', 'تنصيب فني'], ['Performance', 'أداء']
], [
  ['الفن التجريدي جميل.', 'Abstract art is beautiful.'],
  ['المعرض مثير.', 'The exhibit is interesting.'],
  ['التحفة الفنية رائعة.', 'The masterpiece is amazing.'],
  ['الأداء مبهر.', 'The performance is stunning.']
], [
  ['___ art is beautiful.', ['Abstract', 'Realism', 'Cubism'], 'Abstract', 'تجريدي.'],
  ['Visitors gathered around the new ___ of contemporary photography at the museum.', ['exhibit', 'curator', 'performance'], 'exhibit', 'المعرض.'],
  ['"contemporary" means:', ['معاصر', 'قديم', 'تجريدي'], 'معاصر', 'معاصر.'],
  ['"curator" means:', ['قيّم', 'فنان', 'زائر'], 'قيّم', 'قيّم.']
]),

L(45, 'مفردات: الأدب', [
  ['Protagonist', 'بطل'], ['Antagonist', 'خصم'], ['Narrative', 'سرد'], ['Metaphor', 'استعارة'],
  ['Symbolism', 'رمزية'], ['Foreshadowing', 'تمهيد'], ['Irony', 'سخرية'], ['Satire', 'هجاء'],
  ['Genre', 'نوع أدبي'], ['Critique', 'نقد']
], [
  ['البطل شجاع.', 'The protagonist is brave.'],
  ['السرد جميل.', 'The narrative is beautiful.'],
  ['الاستعارة قوية.', 'The metaphor is strong.'],
  ['النوع الأدبي رائع.', 'The genre is great.']
], [
  ['The ___ faces the central conflict and drives the story forward.', ['protagonist', 'antagonist', 'critique'], 'protagonist', 'البطل.'],
  ['Calling time a thief is a ___ that compares two unlike things.', ['metaphor', 'genre', 'narrative'], 'metaphor', 'الاستعارة.'],
  ['"irony" means:', ['سخرية', 'نقد', 'رمزية'], 'سخرية', 'سخرية.'],
  ['"satire" means:', ['هجاء', 'سخرية', 'نقد'], 'هجاء', 'هجاء.']
]),

L(46, 'مفردات: الفلسفة والأخلاق', [
  ['Ethics', 'أخلاق'], ['Morality', 'أخلاقيات'], ['Dilemma', 'معضلة'], ['Principle', 'مبدأ'],
  ['Justice', 'عدالة'], ['Virtue', 'فضيلة'], ['Conscience', 'ضمير'], ['Utilitarianism', 'نفعية'],
  ['Existentialism', 'وجودية'], ['Rational', 'عقلاني']
], [
  ['الأخلاق مهمة.', 'Ethics is important.'],
  ['أواجه معضلة أخلاقية.', 'I face a moral dilemma.'],
  ['الضمير يرشدنا.', 'Conscience guides us.'],
  ['القرار عقلاني.', 'The decision is rational.']
], [
  ['Medical researchers must follow professional ___ when working with human participants.', ['Ethics', 'Morality', 'Virtue'], 'Ethics', 'الأخلاق.'],
  ['I face a moral ___.', ['dilemma', 'principle', 'conscience'], 'dilemma', 'معضلة.'],
  ['"virtue" means:', ['فضيلة', 'مبدأ', 'عدالة'], 'فضيلة', 'فضيلة.'],
  ['"rational" means:', ['عقلاني', 'عاطفي', 'أخلاقي'], 'عقلاني', 'عقلاني.']
]),

L(47, 'مفردات: علم النفس', [
  ['Behaviour', 'سلوك'], ['Cognition', 'إدراك'], ['Perception', 'إدراك حسي'], ['Emotion', 'عاطفة'],
  ['Personality', 'شخصية'], ['Motivation', 'دافع'], ['Trauma', 'صدمة'], ['Therapy', 'علاج نفسي'],
  ['Conditioning', 'تكييف'], ['Bias', 'تحيز']
], [
  ['سلوكه غريب.', 'His behaviour is strange.'],
  ['الإدراك مهم.', 'Perception is important.'],
  ['الدافع قوي.', 'Motivation is strong.'],
  ['العلاج النفسي مهم.', 'Therapy is important.']
], [
  ['His ___ is strange.', ['behaviour', 'cognition', 'trauma'], 'behaviour', 'سلوك.'],
  ['Clear goals and meaningful feedback can strengthen an employee\'s ___.', ['Motivation', 'Bias', 'Emotion'], 'Motivation', 'دافع.'],
  ['"trauma" means:', ['صدمة', 'علاج', 'دافع'], 'صدمة', 'صدمة.'],
  ['"cognition" means:', ['إدراك', 'سلوك', 'عاطفة'], 'إدراك', 'إدراك.']
]),

L(48, 'مفردات: علم الاجتماع', [
  ['Society', 'مجتمع'], ['Culture', 'ثقافة'], ['Inequality', 'عدم مساواة'], ['Stratification', 'طبقية'],
  ['Norms', 'معايير'], ['Values', 'قيم'], ['Institution', 'مؤسسة'], ['Globalisation', 'عولمة'],
  ['Urbanisation', 'تحضر'], ['Integration', 'اندماج']
], [
  ['المجتمع يتغير.', 'Society is changing.'],
  ['الطبقية مشكلة.', 'Stratification is a problem.'],
  ['القيم مهمة.', 'Values are important.'],
  ['العولمة تؤثر علينا.', 'Globalisation affects us.']
], [
  ['___ is changing.', ['Society', 'Norms', 'Integration'], 'Society', 'المجتمع.'],
  ['___ affects us.', ['Globalisation', 'Stratification', 'Culture'], 'Globalisation', 'العولمة.'],
  ['"norms" means:', ['معايير', 'قيم', 'مؤسسات'], 'معايير', 'معايير.'],
  ['"integration" means:', ['اندماج', 'عولمة', 'تحضر'], 'اندماج', 'اندماج.']
]),

L(49, 'مفردات: البيئة والاستدامة', [
  ['Sustainability', 'استدامة'], ['Carbon footprint', 'بصمة كربونية'], ['Renewable', 'متجدد'],
  ['Biodiversity', 'تنوع حيوي'], ['Ecosystem', 'نظام بيئي'], ['Emission', 'انبعاث'], ['Deforestation', 'إزالة الغابات'],
  ['Conservation', 'حفظ'], ['Pollution', 'تلوث'], ['Climate change', 'تغير المناخ']
], [
  ['الاستدامة مهمة.', 'Sustainability is important.'],
  ['البصمة الكربونية كبيرة.', 'The carbon footprint is big.'],
  ['حفظ البيئة ضروري.', 'Conservation is essential.'],
  ['تغير المناخ مشكلة.', 'Climate change is a problem.']
], [
  ['A business that reduces waste and protects resources is investing in environmental ___.', ['Sustainability', 'Emission', 'Pollution'], 'Sustainability', 'الاستدامة.'],
  ['Protecting endangered habitats requires long-term ___ efforts.', ['Conservation', 'Emission', 'Deforestation'], 'Conservation', 'حفظ.'],
  ['"biodiversity" means:', ['تنوع حيوي', 'تلوث', 'استدامة'], 'تنوع حيوي', 'تنوع حيوي.'],
  ['"ecosystem" means:', ['نظام بيئي', 'بيئة', 'تنوع'], 'نظام بيئي', 'نظام بيئي.']
]),

L(50, 'مفردات: الطاقة والموارد', [
  ['Fossil fuel', 'وقود أحفوري'], ['Renewable', 'متجدد'], ['Solar', 'شمسي'], ['Wind', 'رياح'],
  ['Nuclear', 'نووي'], ['Hydroelectric', 'مائي'], ['Geothermal', 'حراري أرضي'], ['Sustainable', 'مستدام'],
  ['Efficiency', 'كفاءة'], ['Consumption', 'استهلاك']
], [
  ['الوقود الأحفوري ملوث.', 'Fossil fuel is polluting.'],
  ['الطاقة الشمسية نظيفة.', 'Solar energy is clean.'],
  ['الكفاءة مهمة.', 'Efficiency is important.'],
  ['الاستهلاك يزداد.', 'Consumption is increasing.']
], [
  ['___ fuel is polluting.', ['Fossil', 'Solar', 'Wind'], 'Fossil', 'وقود أحفوري.'],
  ['___ energy is clean.', ['Solar', 'Nuclear', 'Fossil'], 'Solar', 'الشمسية.'],
  ['"efficiency" means:', ['كفاءة', 'استهلاك', 'طاقة'], 'كفاءة', 'كفاءة.'],
  ['"consumption" means:', ['استهلاك', 'كفاءة', 'موارد'], 'استهلاك', 'استهلاك.']
])

);

/* ===== الدروس 51 - 60: مفردات موضوعية ===== */
window.LESSONS_B2.push(

L(51, 'مفردات: العولمة', [
  ['Globalisation', 'عولمة'], ['Multinational', 'متعدد الجنسيات'], ['Outsourcing', 'استعانة بمصادر خارجية'],
  ['Offshoring', 'نقل الإنتاج'], ['Trade barrier', 'حاجز تجاري'], ['Free trade', 'تجارة حرة'],
  ['Emerging market', 'سوق ناشئ'], ['Supply chain', 'سلسلة التوريد'], ['Interdependence', 'ترابط'],
  ['Cultural exchange', 'تبادل ثقافي']
], [
  ['العولمة تؤثر على الاقتصاد.', 'Globalisation affects the economy.'],
  ['الشركات متعددة الجنسيات قوية.', 'Multinationals are powerful.'],
  ['التجارة الحرة مهمة.', 'Free trade is important.'],
  ['سلسلة التوريد معقدة.', 'The supply chain is complex.']
], [
  ['___ affects the economy.', ['Globalisation', 'Outsourcing', 'Offshoring'], 'Globalisation', 'العولمة.'],
  ['___ are powerful.', ['Multinationals', 'Barriers', 'Chains'], 'Multinationals', 'الشركات متعددة الجنسيات.'],
  ['"outsourcing" means:', ['استعانة بمصادر خارجية', 'نقل إنتاج', 'تجارة حرة'], 'استعانة بمصادر خارجية', 'الاستعانة بمصادر خارجية.'],
  ['"supply chain" means:', ['سلسلة توريد', 'سوق ناشئ', 'تجارة'], 'سلسلة توريد', 'سلسلة التوريد.']
]),

L(52, 'مفردات: الهجرة والتنوع', [
  ['Migration', 'هجرة'], ['Immigrant', 'مهاجر'], ['Refugee', 'لاجئ'], ['Asylum', 'لجوء'],
  ['Diversity', 'تنوع'], ['Integration', 'اندماج'], ['Assimilation', 'انصهار'], ['Discrimination', 'تمييز'],
  ['Tolerance', 'تسامح'], ['Multicultural', 'متعدد الثقافات']
], [
  ['الهجرة تزداد.', 'Migration is increasing.'],
  ['اللاجئون يحتاجون مساعدة.', 'Refugees need help.'],
  ['التنوع قوة.', 'Diversity is a strength.'],
  ['التسامح مهم.', 'Tolerance is important.']
], [
  ['Conflict and economic pressure can lead to increased ___ across borders.', ['Migration', 'Diversity', 'Tolerance'], 'Migration', 'الهجرة.'],
  ['___ need help.', ['Refugees', 'Immigrants', 'Assimilation'], 'Refugees', 'اللاجئون.'],
  ['"diversity" means:', ['تنوع', 'اندماج', 'لجوء'], 'تنوع', 'تنوع.'],
  ['"asylum" means:', ['لجوء', 'هجرة', 'تمييز'], 'لجوء', 'لجوء.']
]),

L(53, 'مفردات: التنمية والمساعدات', [
  ['Development', 'تنمية'], ['Aid', 'مساعدات'], ['Charity', 'عمل خيري'], ['Poverty', 'فقر'],
  ['Famine', 'مجاعة'], ['Infrastructure', 'بنية تحتية'], ['Sustainability', 'استدامة'], ['Empowerment', 'تمكين'],
  ['Literacy', 'معرفة القراءة'], ['Well-being', 'رفاهية']
], [
  ['التنمية مهمة.', 'Development is important.'],
  ['المساعدات تصل.', 'Aid is arriving.'],
  ['البنية التحتية تحتاج تحسيناً.', 'Infrastructure needs improvement.'],
  ['التمكين مهم.', 'Empowerment is important.']
], [
  ['Investment in infrastructure and education can support sustainable ___.', ['Development', 'Aid', 'Famine'], 'Development', 'التنمية.'],
  ['___ needs improvement.', ['Infrastructure', 'Aid', 'Empowerment'], 'Infrastructure', 'البنية التحتية.'],
  ['"famine" means:', ['مجاعة', 'فقر', 'مساعدات'], 'مجاعة', 'مجاعة.'],
  ['"literacy" means:', ['معرفة القراءة', 'رفاهية', 'تمكين'], 'معرفة القراءة', 'معرفة القراءة.']
]),

L(54, 'مفردات: المدينة والعمران', [
  ['Urbanisation', 'تحضر'], ['Infrastructure', 'بنية تحتية'], ['Transport', 'نقل'], ['Housing', 'إسكان'],
  ['Congestion', 'ازدحام'], ['Sustainability', 'استدامة'], ['Green space', 'مساحات خضراء'], ['Suburb', 'ضاحية'],
  ['Metropolis', 'مدينة كبرى'], ['Smart city', 'مدينة ذكية']
], [
  ['التحضر يزداد.', 'Urbanisation is increasing.'],
  ['الازدحام مشكلة.', 'Congestion is a problem.'],
  ['المساحات الخضراء مهمة.', 'Green spaces are important.'],
  ['المدينة الذكية مستقبل.', 'Smart cities are the future.']
], [
  ['As people move from rural areas into cities, ___ is increasing.', ['Urbanisation', 'Housing', 'Congestion'], 'Urbanisation', 'التحضر.'],
  ['Too many vehicles on the roads can cause severe traffic ___.', ['Congestion', 'Housing', 'Metropolis'], 'Congestion', 'الازدحام.'],
  ['"infrastructure" means:', ['بنية تحتية', 'إسكان', 'نقل'], 'بنية تحتية', 'بنية تحتية.'],
  ['"metropolis" means:', ['مدينة كبرى', 'ضاحية', 'مدينة ذكية'], 'مدينة كبرى', 'مدينة كبرى.']
]),

L(55, 'مفردات: السفر المتقدم', [
  ['Itinerary', 'خطة رحلة'], ['Destination', 'وجهة'], ['Accommodation', 'إقامة'], ['Excursion', 'رحلة قصيرة'],
  ['Backpacking', 'سفر بالحقيبة'], ['Package tour', 'رحلة منظمة'], ['Tour guide', 'مرشد سياحي'], ['Souvenir', 'تذكار'],
  ['Customs', 'جمارك'], ['Visa', 'تأشيرة']
], [
  ['أحتاج خطة رحلة.', 'I need an itinerary.'],
  ['الإقامة جيدة.', 'The accommodation is good.'],
  ['الرحلة القصيرة ممتعة.', 'The excursion is enjoyable.'],
  ['أحتاج تأشيرة.', 'I need a visa.']
], [
  ['I need an ___.', ['itinerary', 'souvenir', 'visa'], 'itinerary', 'خطة رحلة.'],
  ['I need a ___.', ['visa', 'customs', 'excursion'], 'visa', 'تأشيرة.'],
  ['"excursion" means:', ['رحلة قصيرة', 'وجهة', 'إقامة'], 'رحلة قصيرة', 'رحلة قصيرة.'],
  ['"customs" means:', ['جمارك', 'تأشيرة', 'تذكار'], 'جمارك', 'الجمارك.']
]),

L(56, 'مفردات: المطاعم والطعام المتقدم', [
  ['Cuisine', 'مطبخ'], ['Gourmet', 'ذواقة'], ['Specialty', 'تخصص'], ['Appetiser', 'مقبلات'],
  ['Main course', 'طبق رئيسي'], ['Dessert', 'حلوى'], ['Beverage', 'مشروب'], ['Seasoning', 'توابل'],
  ['Organic', 'عضوي'], ['Vegan', 'نباتي صرف']
], [
  ['المأكولات الإيطالية لذيذة.', 'Italian cuisine is delicious.'],
  ['أنا ذواقة.', 'I am a gourmet.'],
  ['الطبق الرئيسي لذيذ.', 'The main course is delicious.'],
  ['أنا نباتي.', 'I am vegan.']
], [
  ['Italian ___ is delicious.', ['cuisine', 'gourmet', 'dessert'], 'cuisine', 'المطبخ.'],
  ['The ___ course is delicious.', ['main', 'gourmet', 'vegan'], 'main', 'رئيسي.'],
  ['"gourmet" means:', ['ذواقة', 'نباتي', 'عضوي'], 'ذواقة', 'ذواقة.'],
  ['"organic" means:', ['عضوي', 'نباتي', 'توابل'], 'عضوي', 'عضوي.']
]),

L(57, 'مفردات: الرياضة والمنافسة', [
  ['Championship', 'بطولة'], ['Tournament', 'دورة'], ['Qualify', 'يتأهل'], ['Eliminate', 'يستبعد'],
  ['Referee', 'حكم'], ['Spectator', 'متفرج'], ['Sponsorship', 'رعاية'], ['Endorsement', 'تأييد'],
  ['Performance', 'أداء'], ['Achievement', 'إنجاز']
], [
  ['تأهل الفريق.', 'The team qualified.'],
  ['البطولة تبدأ غداً.', 'The championship starts tomorrow.'],
  ['الرعاية مهمة.', 'Sponsorship is important.'],
  ['إنجاز عظيم.', 'A great achievement.']
], [
  ['The team ___.', ['qualified', 'eliminated', 'refereed'], 'qualified', 'تأهل.'],
  ['The sports club secured corporate ___ to fund its youth programme.', ['Sponsorship', 'Referee', 'Spectator'], 'Sponsorship', 'الرعاية.'],
  ['"eliminate" means:', ['يستبعد', 'يتأهل', 'يفوز'], 'يستبعد', 'يستبعد.'],
  ['"endorsement" means:', ['تأييد', 'رعاية', 'أداء'], 'تأييد', 'تأييد.']
]),

L(58, 'مفردات: الفنون الأدائية', [
  ['Orchestra', 'أوركسترا'], ['Conductor', 'قائد'], ['Composer', 'ملحن'], ['Symphony', 'سيمفونية'],
  ['Choreography', 'رقص'], ['Audition', 'اختبار أداء'], ['Rehearsal', 'بروفة'], ['Stage', 'مسرح'],
  ['Backstage', 'خلف الكواليس'], ['Applause', 'تصفيق']
], [
  ['الأوركسترا تعزف.', 'The orchestra is playing.'],
  ['الملحن مشهور.', 'The composer is famous.'],
  ['البروفة غداً.', 'The rehearsal is tomorrow.'],
  ['تصفيق حاد.', 'Heavy applause.']
], [
  ['The ___ performed the symphony under the direction of a guest conductor.', ['orchestra', 'composer', 'stage'], 'orchestra', 'الأوركسترا.'],
  ['The cast has one final ___ tomorrow before opening night.', ['rehearsal', 'applause', 'stage'], 'rehearsal', 'البروفة.'],
  ['"composer" means:', ['ملحن', 'قائد', 'مؤلف'], 'ملحن', 'ملحن.'],
  ['"audition" means:', ['اختبار أداء', 'بروفة', 'تصفيق'], 'اختبار أداء', 'اختبار أداء.']
]),

L(59, 'مفردات: التعليم العالي', [
  ['Undergraduate', 'طالب بكالوريوس'], ['Postgraduate', 'طالب دراسات عليا'], ['Thesis', 'أطروحة'],
  ['Dissertation', 'رسالة'], ['Seminar', 'ندوة'], ['Lecture', 'محاضرة'], ['Faculty', 'كلية'],
  ['Alumni', 'خريجون'], ['Scholarship', 'منحة'], ['Curriculum', 'منهج']
], [
  ['أنا طالب دراسات عليا.', 'I am a postgraduate student.'],
  ['أكتب أطروحة.', 'I am writing a thesis.'],
  ['المنحة الدراسية مهمة.', 'The scholarship is important.'],
  ['الخريجون ناجحون.', 'Alumni are successful.']
], [
  ['I am a ___ student.', ['postgraduate', 'alumni', 'faculty'], 'postgraduate', 'دراسات عليا.'],
  ['I am writing a ___.', ['thesis', 'faculty', 'curriculum'], 'thesis', 'أطروحة.'],
  ['"dissertation" means:', ['رسالة', 'أطروحة', 'ندوة'], 'رسالة', 'رسالة.'],
  ['"curriculum" means:', ['منهج', 'محاضرة', 'كلية'], 'منهج', 'منهج.']
]),

L(60, 'مفردات: البحث العلمي', [
  ['Research', 'بحث'], ['Experiment', 'تجربة'], ['Hypothesis', 'فرضية'], ['Data', 'بيانات'],
  ['Methodology', 'منهجية'], ['Analysis', 'تحليل'], ['Peer review', 'مراجعة الأقران'], ['Citation', 'اقتباس'],
  ['Publication', 'نشر'], ['Findings', 'نتائج']
], [
  ['أجري بحثاً.', 'I am conducting research.'],
  ['المنهجية دقيقة.', 'The methodology is rigorous.'],
  ['التحليل مهم.', 'Analysis is important.'],
  ['النشر العلمي مهم.', 'Scientific publication is important.']
], [
  ['I am conducting ___.', ['research', 'analysis', 'data'], 'research', 'بحث.'],
  ['The paper explains its research ___ so that the study can be evaluated and repeated.', ['methodology', 'citation', 'data'], 'methodology', 'المنهجية.'],
  ['"hypothesis" means:', ['فرضية', 'تجربة', 'بيانات'], 'فرضية', 'فرضية.'],
  ['"citation" means:', ['اقتباس', 'نشر', 'تحليل'], 'اقتباس', 'اقتباس.']
])

);

/* ===== الدروس 61 - 70: مفردات موضوعية ===== */
window.LESSONS_B2.push(

L(61, 'مفردات: الإدارة والقيادة', [
  ['Leadership', 'قيادة'], ['Management', 'إدارة'], ['Strategy', 'استراتيجية'], ['Delegate', 'يفوض'],
  ['Motivate', 'يحفز'], ['Vision', 'رؤية'], ['Empower', 'يمكّن'], ['Accountability', 'مساءلة'],
  ['Transparency', 'شفافية'], ['Efficiency', 'كفاءة']
], [
  ['القيادة مهمة.', 'Leadership is important.'],
  ['الاستراتيجية واضحة.', 'The strategy is clear.'],
  ['الإدارة فعّالة.', 'Management is efficient.'],
  ['الشفافية ضرورية.', 'Transparency is essential.']
], [
  ['During a crisis, effective ___ helps a team make clear decisions.', ['Leadership', 'Strategy', 'Efficiency'], 'Leadership', 'القيادة.'],
  ['The company shared a clear growth ___ with employees and investors.', ['strategy', 'accountability', 'vision'], 'strategy', 'الاستراتيجية.'],
  ['"delegate" means:', ['يفوض', 'يقود', 'يحفز'], 'يفوض', 'يفوض.'],
  ['"accountability" means:', ['مساءلة', 'شفافية', 'كفاءة'], 'مساءلة', 'مساءلة.']
]),

L(62, 'مفردات: التفاوض والإقناع', [
  ['Negotiate', 'يتفاوض'], ['Compromise', 'حل وسط'], ['Concession', 'تنازل'], ['Leverage', 'نفوذ'],
  ['Persuade', 'يقنع'], ['Bargain', 'مساومة'], ['Consensus', 'توافق'], ['Deadlock', 'جمود'],
  ['Terms', 'شروط'], ['Deal', 'اتفاق']
], [
  ['نتفاوض على السعر.', 'We negotiate the price.'],
  ['نحتاج إلى حل وسط.', 'We need a compromise.'],
  ['أقنعته.', 'I persuaded him.'],
  ['وصلنا إلى اتفاق.', 'We reached a deal.']
], [
  ['We need a ___.', ['compromise', 'deadlock', 'leverage'], 'compromise', 'حل وسط.'],
  ['We reached a ___.', ['deal', 'concession', 'terms'], 'deal', 'اتفاق.'],
  ['"leverage" means:', ['نفوذ', 'تنازل', 'توافق'], 'نفوذ', 'نفوذ.'],
  ['"deadlock" means:', ['جمود', 'اتفاق', 'تنازل'], 'جمود', 'جمود.']
]),

L(63, 'مفردات: إدارة المشاريع', [
  ['Milestone', 'مرحلة'], ['Deliverable', 'مخرج'], ['Scope', 'نطاق'], ['Stakeholder', 'صاحب مصلحة'],
  ['Timeline', 'جدول زمني'], ['Risk', 'مخاطرة'], ['Resource', 'موارد'], ['Budget', 'ميزانية'],
  ['Kick-off', 'انطلاق'], ['Wrap up', 'إنهاء']
], [
  ['المشروع وصل إلى مرحلة مهمة.', 'The project reached a milestone.'],
  ['النطاق واضح.', 'The scope is clear.'],
  ['الميزانية محدودة.', 'The budget is limited.'],
  ['نحتاج إلى إنهاء المشروع.', 'We need to wrap up the project.']
], [
  ['The project reached a ___.', ['milestone', 'scope', 'budget'], 'milestone', 'مرحلة.'],
  ['The project cannot proceed because its approved ___ is limited.', ['budget', 'scope', 'risk'], 'budget', 'الميزانية.'],
  ['"stakeholder" means:', ['صاحب مصلحة', 'مدير', 'عميل'], 'صاحب مصلحة', 'صاحب مصلحة.'],
  ['"deliverable" means:', ['مخرج', 'جدول', 'موارد'], 'مخرج', 'مخرج.']
]),

L(64, 'مفردات: ريادة الأعمال الاجتماعية', [
  ['Social enterprise', 'مؤسسة اجتماعية'], ['Impact', 'أثر'], ['Mission', 'مهمة'], ['Sustainability', 'استدامة'],
  ['Innovation', 'ابتكار'], ['Non-profit', 'غير ربحي'], ['Funding', 'تمويل'], ['Volunteer', 'متطوع'],
  ['Community', 'مجتمع'], ['Empowerment', 'تمكين']
], [
  ['المؤسسة الاجتماعية تهدف للتغيير.', 'The social enterprise aims for change.'],
  ['الأثر الاجتماعي مهم.', 'Social impact is important.'],
  ['الاستدامة أساسية.', 'Sustainability is fundamental.'],
  ['التمكين المجتمعي ضروري.', 'Community empowerment is essential.']
], [
  ['The social enterprise aims for ___.', ['impact', 'profit', 'mission'], 'impact', 'أثر.'],
  ['___ is fundamental.', ['Sustainability', 'Mission', 'Funding'], 'Sustainability', 'الاستدامة.'],
  ['"social enterprise" means:', ['مؤسسة اجتماعية', 'شركة تجارية', 'منظمة حكومية'], 'مؤسسة اجتماعية', 'مؤسسة اجتماعية.'],
  ['"empowerment" means:', ['تمكين', 'تمويل', 'مهمة'], 'تمكين', 'تمكين.']
]),

L(65, 'مفردات: المسؤولية الاجتماعية للشركات', [
  ['CSR', 'مسؤولية اجتماعية للشركات'], ['Sustainability report', 'تقرير استدامة'], ['Philanthropy', 'عمل خيري'],
  ['Ethics', 'أخلاقيات'], ['Transparency', 'شفافية'], ['Fair trade', 'تجارة عادلة'], ['Community engagement', 'مشاركة مجتمعية'],
  ['Carbon neutral', 'محايد كربونياً'], ['Waste management', 'إدارة النفايات'], ['Ethical sourcing', 'توريد أخلاقي']
], [
  ['الشركة ملتزمة بالمسؤولية الاجتماعية.', 'The company is committed to CSR.'],
  ['الشفافية مهمة.', 'Transparency is important.'],
  ['التجارة العادلة تدعم المزارعين.', 'Fair trade supports farmers.'],
  ['الشركة محايدة كربونياً.', 'The company is carbon neutral.']
], [
  ['The company is committed to ___.', ['CSR', 'philanthropy', 'ethics'], 'CSR', 'المسؤولية الاجتماعية.'],
  ['___ supports farmers.', ['Fair trade', 'CSR', 'Ethics'], 'Fair trade', 'التجارة العادلة.'],
  ['"philanthropy" means:', ['عمل خيري', 'شفافية', 'أخلاقيات'], 'عمل خيري', 'عمل خيري.'],
  ['"carbon neutral" means:', ['محايد كربونياً', 'ملوث', 'مستدام'], 'محايد كربونياً', 'محايد كربونياً.']
]),

L(66, 'مفردات: التغيير والتحول', [
  ['Transformation', 'تحول'], ['Reform', 'إصلاح'], ['Innovation', 'ابتكار'], ['Evolution', 'تطور'],
  ['Revolution', 'ثورة'], ['Adapt', 'يتكيف'], ['Resilience', 'مرونة'], ['Paradigm shift', 'تحول جذري'],
  ['Disruption', 'إرباك / ابتكار مزعزع'], ['Progress', 'تقدم']
], [
  ['التحول الرقمي مهم.', 'Digital transformation is important.'],
  ['نحتاج إلى إصلاح.', 'We need reform.'],
  ['المرونة مفتاح النجاح.', 'Resilience is key to success.'],
  ['الابتكار المزعزع يغير الأسواق.', 'Disruptive innovation changes markets.']
], [
  ['Digital ___ is important.', ['transformation', 'reform', 'resilience'], 'transformation', 'تحول.'],
  ['___ is key to success.', ['Resilience', 'Innovation', 'Reform'], 'Resilience', 'مرونة.'],
  ['"paradigm shift" means:', ['تحول جذري', 'إصلاح', 'تقدم'], 'تحول جذري', 'تحول جذري.'],
  ['"disruption" means:', ['إرباك / ابتكار مزعزع', 'استقرار', 'تطور'], 'إرباك / ابتكار مزعزع', 'ابتكار مزعزع.']
]),

L(67, 'مفردات: الأزمات وإدارتها', [
  ['Crisis', 'أزمة'], ['Emergency', 'طارئ'], ['Contingency plan', 'خطة طوارئ'], ['Resilience', 'مرونة'],
  ['Mitigate', 'يخفف'], ['Risk assessment', 'تقييم المخاطر'], ['Response', 'استجابة'], ['Recovery', 'تعافٍ'],
  ['Preparedness', 'جاهزية'], ['Coordination', 'تنسيق']
], [
  ['نواجه أزمة.', 'We face a crisis.'],
  ['خطة الطوارئ جاهزة.', 'The contingency plan is ready.'],
  ['نحتاج إلى تخفيف المخاطر.', 'We need to mitigate risks.'],
  ['الجاهزية مهمة.', 'Preparedness is important.']
], [
  ['We face a ___.', ['crisis', 'recovery', 'response'], 'crisis', 'أزمة.'],
  ['We need to ___ risks.', ['mitigate', 'coordinate', 'recover'], 'mitigate', 'يخفف.'],
  ['"contingency plan" means:', ['خطة طوارئ', 'خطة عمل', 'استجابة'], 'خطة طوارئ', 'خطة طوارئ.'],
  ['"preparedness" means:', ['جاهزية', 'استجابة', 'تنسيق'], 'جاهزية', 'جاهزية.']
]),

L(68, 'مفردات: الاتصال الفعال', [
  ['Communication', 'اتصال'], ['Articulate', 'يعبر بوضوح'], ['Clarity', 'وضوح'], ['Concise', 'موجز'],
  ['Persuasive', 'مقنع'], ['Empathy', 'تعاطف'], ['Feedback', 'تغذية راجعة'], ['Active listening', 'إنصات فعّال'],
  ['Non-verbal', 'غير لفظي'], ['Assertive', 'حازم']
], [
  ['التواصل الفعّال مهم.', 'Effective communication is important.'],
  ['كن واضحاً وموجزاً.', 'Be clear and concise.'],
  ['الإنصات الفعّال مفتاح.', 'Active listening is key.'],
  ['كن حازماً دون عدوانية.', 'Be assertive, not aggressive.']
], [
  ['Effective ___ is important.', ['communication', 'feedback', 'clarity'], 'communication', 'تواصل.'],
  ['Be clear and ___.', ['concise', 'empathy', 'assertive'], 'concise', 'موجز.'],
  ['"empathy" means:', ['تعاطف', 'وضوح', 'حزم'], 'تعاطف', 'تعاطف.'],
  ['"assertive" means:', ['حازم', 'عدواني', 'سلبي'], 'حازم', 'حازم.']
]),

L(69, 'مفردات: الخطابة والعرض', [
  ['Public speaking', 'خطابة'], ['Audience', 'جمهور'], ['Pitch', 'عرض'], ['Slide', 'شريحة'],
  ['Body language', 'لغة الجسد'], ['Confidence', 'ثقة'], ['Engage', 'يجذب'], ['Persuade', 'يقنع'],
  ['Structure', 'هيكل'], ['Rehearse', 'يتدرب']
], [
  ['الخطابة مهارة.', 'Public speaking is a skill.'],
  ['الجمهور كبير.', 'The audience is large.'],
  ['لغة الجسد مهمة.', 'Body language is important.'],
  ['تدرب على العرض.', 'Rehearse the pitch.']
], [
  ['Public ___ is a skill.', ['speaking', 'audience', 'structure'], 'speaking', 'الخطابة.'],
  ['During an interview, open ___ can communicate confidence and attentiveness.', ['Body language', 'Slide', 'Rehearse'], 'Body language', 'لغة الجسد.'],
  ['"audience" means:', ['جمهور', 'خطابة', 'عرض'], 'جمهور', 'جمهور.'],
  ['"engage" means:', ['يجذب', 'يقنع', 'يتدرب'], 'يجذب', 'يجذب.']
]),

L(70, 'مفردات: الكتابة الأكاديمية', [
  ['Essay', 'مقال'], ['Thesis statement', 'جملة أطروحة'], ['Argument', 'حجة'], ['Evidence', 'دليل'],
  ['Counterargument', 'حجة مضادة'], ['Conclusion', 'خاتمة'], ['Introduction', 'مقدمة'], ['Citation', 'اقتباس'],
  ['Plagiarism', 'انتحال'], ['Paraphrase', 'إعادة صياغة']
], [
  ['أكتب مقالاً.', 'I am writing an essay.'],
  ['الحجة قوية.', 'The argument is strong.'],
  ['الدليل مهم.', 'Evidence is important.'],
  ['الاقتباس ضروري.', 'Citation is essential.']
], [
  ['I am writing an ___.', ['essay', 'argument', 'citation'], 'essay', 'مقال.'],
  ['The essay presents a well-supported ___ for reforming the policy.', ['argument', 'essay', 'citation'], 'argument', 'حجة.'],
  ['"plagiarism" means:', ['انتحال', 'اقتباس', 'إعادة صياغة'], 'انتحال', 'انتحال.'],
  ['"paraphrase" means:', ['إعادة صياغة', 'اقتباس', 'نقد'], 'إعادة صياغة', 'إعادة صياغة.']
])

);

/* ===== الدروس 71 - 90: مهارات وظيفية ===== */
window.LESSONS_B2.push(

L(71, 'التعبير عن الرأي: متقدم', [
  ['From my perspective', 'من وجهة نظري'], ['As far as I’m concerned', 'بقدر ما يخصني'], ['I would argue that', 'أود أن أقول إن'],
  ['It seems to me that', 'يبدو لي أن'], ['I’m inclined to think', 'أميل إلى التفكير'], ['I’m convinced that', 'أنا مقتنع أن'],
  ['There’s no doubt that', 'لا شك أن'], ['I take the view that', 'أتبنى الرأي أن'], ['In my view', 'في رأيي'],
  ['To my mind', 'في ذهني']
], [
  ['من وجهة نظري، القرار صحيح.', 'From my perspective, the decision is right.'],
  ['بقدر ما يخصني، لا مشكلة.', 'As far as I’m concerned, there is no problem.'],
  ['أنا مقتنع أنك على حق.', 'I’m convinced that you are right.'],
  ['لا شك أن هذا أفضل.', 'There’s no doubt that this is better.']
], [
  ['___ my perspective, this is right.', ['From', 'In', 'At'], 'From', 'From my perspective.'],
  ['I’m ___ that you are right.', ['convinced', 'convincing', 'convince'], 'convinced', 'مقتنع.'],
  ['"as far as I’m concerned" means:', ['بقدر ما يخصني', 'في رأيي', 'لا شك'], 'بقدر ما يخصني', 'بقدر ما يخصني.'],
  ['"there’s no doubt that" means:', ['لا شك أن', 'ربما', 'لا أعتقد'], 'لا شك أن', 'لا شك.']
]),

L(72, 'الاتفاق والاختلاف: متقدم', [
  ['I couldn’t agree more', 'أوافق تماماً'], ['I see your point, but', 'أرى وجهة نظرك لكن'], ['I take your point', 'أفهم وجهة نظرك'],
  ['That’s a fair point', 'هذه نقطة عادلة'], ['I beg to differ', 'أختلف معك'], ['On the contrary', 'على العكس'],
  ['That’s not entirely true', 'هذا ليس صحيحاً تماماً'], ['I’m afraid I disagree', 'أخشى أنني لا أوافق'],
  ['You have a point there', 'لديك نقطة هنا'], ['That’s exactly how I feel', 'هذا بالضبط شعوري']
], [
  ['أوافق تماماً.', 'I couldn’t agree more.'],
  ['أرى وجهة نظرك لكنني لا أوافق.', 'I see your point, but I disagree.'],
  ['أخشى أنني لا أوافق.', 'I’m afraid I disagree.'],
  ['هذه نقطة عادلة.', 'That’s a fair point.']
], [
  ['I couldn’t agree ___.', ['more', 'much', 'most'], 'more', 'I couldn’t agree more.'],
  ['___ the contrary.', ['On', 'In', 'At'], 'On', 'On the contrary.'],
  ['"I take your point" means:', ['أفهم وجهة نظرك', 'لا أوافق', 'أوافق'], 'أفهم وجهة نظرك', 'أفهم وجهة نظرك.'],
  ['"I beg to differ" means:', ['أختلف معك', 'أوافق', 'لا أعرف'], 'أختلف معك', 'أختلف معك.']
]),

L(73, 'التنظيم في الكلام', [
  ['Firstly', 'أولاً'], ['Secondly', 'ثانياً'], ['Finally', 'أخيراً'], ['To begin with', 'للبدء'],
  ['Moreover', 'بالإضافة'], ['Furthermore', 'علاوة على ذلك'], ['On top of that', 'فوق ذلك'], ['In addition', 'بالإضافة'],
  ['To sum up', 'خلاصة القول'], ['In conclusion', 'في الختام']
], [
  ['أولاً، دعني أشرح.', 'Firstly, let me explain.'],
  ['بالإضافة، هذا مهم.', 'Moreover, this is important.'],
  ['في الختام، النتيجة واضحة.', 'In conclusion, the result is clear.'],
  ['خلاصة القول، نجحنا.', 'To sum up, we succeeded.']
], [
  ['___, let me explain.', ['Firstly', 'Finally', 'Moreover'], 'Firstly', 'أولاً.'],
  ['___ conclusion, the result is clear.', ['In', 'On', 'At'], 'In', 'In conclusion.'],
  ['"moreover" means:', ['بالإضافة', 'أخيراً', 'أولاً'], 'بالإضافة', 'بالإضافة.'],
  ['"to sum up" means:', ['خلاصة القول', 'للبدء', 'أخيراً'], 'خلاصة القول', 'خلاصة القول.']
]),

L(74, 'التوضيح وإعادة الصياغة', [
  ['In other words', 'بعبارة أخرى'], ['That is to say', 'أي أن'], ['To put it differently', 'لأقولها بطريقة أخرى'],
  ['What I mean is', 'ما أعنيه هو'], ['To clarify', 'للتوضيح'], ['Let me explain', 'دعني أشرح'],
  ['Basically', 'أساساً'], ['Essentially', 'جوهرياً'], ['In simple terms', 'ببساطة'], ['To be more specific', 'لأكون أكثر تحديداً']
], [
  ['بعبارة أخرى، استنتاجه غير دقيق.', 'In other words, his conclusion is inaccurate.'],
  ['ما أعنيه هو أنني لا أوافق.', 'What I mean is that I disagree.'],
  ['للتوضيح، هذا مثال.', 'To clarify, here is an example.'],
  ['ببساطة، نحن بحاجة للمال.', 'In simple terms, we need money.']
], [
  ['___ other words, he is wrong.', ['In', 'On', 'At'], 'In', 'In other words.'],
  ['___ I mean is that I disagree.', ['What', 'That', 'It'], 'What', 'What I mean is.'],
  ['"to clarify" means:', ['للتوضيح', 'بعبارة أخرى', 'أساساً'], 'للتوضيح', 'للتوضيح.'],
  ['"essentially" means:', ['جوهرياً', 'ببساطة', 'للتوضيح'], 'جوهرياً', 'جوهرياً.']
]),

L(75, 'التحذير والنصيحة', [
  ['Be careful', 'كن حذراً'], ['Watch out', 'احترس'], ['Mind', 'انتبه'], ['Beware', 'احذر'],
  ['Make sure', 'تأكد'], ['Ensure', 'اضمن'], ['Avoid', 'تجنب'], ['I’d advise you to', 'أنصحك بـ'],
  ['You’d better', 'من الأفضل أن'], ['Don’t forget to', 'لا تنس أن']
], [
  ['كن حذراً على الطريق.', 'Be careful on the road.'],
  ['احترس من الكلب.', 'Watch out for the dog.'],
  ['تأكد من إغلاق الباب.', 'Make sure to lock the door.'],
  ['أنصحك بالراحة.', 'I’d advise you to rest.']
], [
  ['___ out for the dog.', ['Watch', 'Be', 'Mind'], 'Watch', 'Watch out.'],
  ['___ sure to lock the door.', ['Make', 'Do', 'Be'], 'Make', 'Make sure.'],
  ['"beware" means:', ['احذر', 'تأكد', 'تجنب'], 'احذر', 'احذر.'],
  ['"ensure" means:', ['اضمن', 'احذر', 'تجنب'], 'اضمن', 'اضمن.']
]),

L(76, 'التعامل مع الشكاوى', [
  ['Complain', 'يشتكي'], ['Complaint', 'شكوى'], ['Apologize', 'يعتذر'], ['Compensate', 'يعوض'],
  ['Resolve', 'يحل'], ['Investigate', 'يحقق'], ['Take action', 'يتخذ إجراء'], ['Deal with', 'يتعامل مع'],
  ['Address the issue', 'يعالج المشكلة'], ['Follow up', 'يتابع']
], [
  ['أريد تقديم شكوى.', 'I would like to make a complaint.'],
  ['أعتذر عن الإزعاج.', 'I apologize for the inconvenience.'],
  ['سنحقق في الأمر.', 'We will investigate the matter.'],
  ['سنحل المشكلة.', 'We will resolve the issue.']
], [
  ['I would like to make a ___.', ['complaint', 'apologize', 'resolve'], 'complaint', 'شكوى.'],
  ['We will ___ the matter.', ['investigate', 'complain', 'compensate'], 'investigate', 'يحقق.'],
  ['"compensate" means:', ['يعوض', 'يعتذر', 'يحل'], 'يعوض', 'يعوض.'],
  ['"follow up" means:', ['يتابع', 'يعالج', 'يشتكي'], 'يتابع', 'يتابع.']
]),

L(77, 'التفاوض في العمل', [
  ['Negotiate', 'يتفاوض'], ['Proposal', 'اقتراح'], ['Counter-offer', 'عرض مضاد'], ['Win-win', 'مربح للطرفين'],
  ['Trade-off', 'مقايضة'], ['Meet halfway', 'يلتقي في المنتصف'], ['Flexible', 'مرن'], ['Firm', 'حازم'],
  ['Compromise', 'حل وسط'], ['Concession', 'تنازل']
], [
  ['أريد التفاوض على الراتب.', 'I want to negotiate the salary.'],
  ['الاقتراح عادل.', 'The proposal is fair.'],
  ['نريد حلاً مربحاً للطرفين.', 'We want a win-win solution.'],
  ['أنا مرن بشأن الموعد.', 'I am flexible about the date.']
], [
  ['I want to ___ the salary.', ['negotiate', 'proposal', 'compromise'], 'negotiate', 'أتفاوض.'],
  ['We want a ___-win solution.', ['win', 'compromise', 'firm'], 'win', 'win-win.'],
  ['"trade-off" means:', ['مقايضة', 'تنازل', 'اقتراح'], 'مقايضة', 'مقايضة.'],
  ['"meet halfway" means:', ['يلتقي في المنتصف', 'يرفض', 'يوافق كلياً'], 'يلتقي في المنتصف', 'يلتقي في المنتصف.']
]),

L(78, 'المقابلات: أسئلة متقدمة', [
  ['Tell me about yourself', 'حدثني عن نفسك'], ['Strengths', 'نقاط قوة'], ['Weaknesses', 'نقاط ضعف'],
  ['Career goals', 'أهداف مهنية'], ['Why should we hire you', 'لماذا نوظفك'], ['Teamwork', 'عمل جماعي'],
  ['Leadership', 'قيادة'], ['Problem-solving', 'حل مشكلات'], ['Adaptability', 'تكيف'], ['Initiative', 'مبادرة']
], [
  ['حدثني عن نفسك.', 'Tell me about yourself.'],
  ['ما هي نقاط قوتك؟', 'What are your strengths?'],
  ['لماذا يجب أن نوظفك؟', 'Why should we hire you?'],
  ['لدي مبادرة.', 'I have initiative.']
], [
  ['Tell me about ___.', ['yourself', 'you', 'your'], 'yourself', 'نفسك.'],
  ['What are your ___?', ['strengths', 'weaknesses', 'goals'], 'strengths', 'نقاط قوتك.'],
  ['"initiative" means:', ['مبادرة', 'تكيف', 'قيادة'], 'مبادرة', 'مبادرة.'],
  ['"adaptability" means:', ['تكيف', 'مبادرة', 'حل مشكلات'], 'تكيف', 'تكيف.']
]),

L(79, 'البريد الإلكتروني الرسمي', [
  ['Dear Sir/Madam', 'عزيزي السيد/السيدة'], ['I am writing to', 'أكتب لأجل'], ['Regarding', 'بخصوص'],
  ['I would appreciate', 'سأكون ممتناً'], ['Looking forward to', 'أتطلع إلى'], ['Yours sincerely', 'مع خالص تحياتي'],
  ['Attached', 'مرفق'], ['Please find', 'تجد مرفقاً'], ['Best regards', 'أطيب التحيات'], ['Kind regards', 'تحياتي']
], [
  ['أكتب لأجل الاستفسار.', 'I am writing to enquire.'],
  ['بخصوص اجتماعنا.', 'Regarding our meeting.'],
  ['أتطلع إلى ردك.', 'Looking forward to your reply.'],
  ['تجد الملف مرفقاً.', 'Please find the file attached.']
], [
  ['I am writing ___ enquire.', ['to', 'for', 'at'], 'to', 'I am writing to.'],
  ['Looking forward to ___ from you.', ['hearing', 'hear', 'heard'], 'hearing', 'Looking forward to + V-ing.'],
  ['"regarding" means:', ['بخصوص', 'بعد', 'قبل'], 'بخصوص', 'بخصوص.'],
  ['"attached" means:', ['مرفق', 'مفقود', 'مكتوب'], 'مرفق', 'مرفق.']
]),

L(80, 'الكتابة الإبداعية', [
  ['Narrative', 'سرد'], ['Descriptive', 'وصفي'], ['Persuasive', 'إقناعي'], ['Expository', 'توضيحي'],
  ['Imagery', 'صور بلاغية'], ['Metaphor', 'استعارة'], ['Simile', 'تشبيه'], ['Personification', 'تجسيد'],
  ['Theme', 'موضوع'], ['Tone', 'نبرة']
], [
  ['السرد مهم.', 'Narrative is important.'],
  ['تعزز الصور البلاغية عزلة الراوي.', 'The imagery reinforces the narrator’s isolation.'],
  ['الموضوع عميق.', 'The theme is deep.'],
  ['نبرة القصة حزينة.', 'The tone of the story is sad.']
], [
  ['The writer uses a compelling ___ to connect the characters and events.', ['Narrative', 'Imagery', 'Tone'], 'Narrative', 'السرد.'],
  ['Although the novel explores several topics, its central ___ is forgiveness.', ['theme', 'metaphor', 'tone'], 'theme', 'الموضوع.'],
  ['"simile" means:', ['تشبيه', 'استعارة', 'تجسيد'], 'تشبيه', 'تشبيه.'],
  ['"personification" means:', ['تجسيد', 'تشبيه', 'صور'], 'تجسيد', 'تجسيد.']
])

);

/* ===== الدروس 81 - 90: مهارات وظيفية ===== */
window.LESSONS_B2.push(

L(81, 'التلخيص والكتابة المكثفة', [
  ['Summarize', 'يلخص'], ['Summary', 'ملخص'], ['Concise', 'موجز'], ['Main points', 'نقاط رئيسية'],
  ['Key ideas', 'أفكار رئيسية'], ['In short', 'باختصار'], ['To sum up', 'خلاصة القول'], ['Essentially', 'جوهرياً'],
  ['Abbreviated', 'مختصر'], ['Condense', 'يكثف']
], [
  ['لخص النص في فقرة.', 'Summarize the text in one paragraph.'],
  ['الملخص موجز.', 'The summary is concise.'],
  ['ما هي النقاط الرئيسية؟', 'What are the main points?'],
  ['باختصار، نجحنا.', 'In short, we succeeded.']
], [
  ['___ the text.', ['Summarize', 'Summary', 'Concise'], 'Summarize', 'فعل = يلخص.'],
  ['___ short, we succeeded.', ['In', 'At', 'On'], 'In', 'In short.'],
  ['"concise" means:', ['موجز', 'طويل', 'معقد'], 'موجز', 'موجز.'],
  ['"condense" means:', ['يكثف', 'يطول', 'ينسخ'], 'يكثف', 'يكثف.']
]),

L(82, 'التفكير الناقد', [
  ['Critical thinking', 'تفكير ناقد'], ['Analyse', 'يحلل'], ['Evaluate', 'يقيّم'], ['Assess', 'يقدر'],
  ['Evidence', 'دليل'], ['Assumption', 'افتراض'], ['Bias', 'تحيز'], ['Logic', 'منطق'],
  ['Conclusion', 'نتيجة'], ['Argument', 'حجة']
], [
  ['التفكير الناقد مهم.', 'Critical thinking is important.'],
  ['نحتاج إلى تحليل المشكلة.', 'We need to analyse the problem.'],
  ['تقييم الأدلة ضروري.', 'Evaluating evidence is essential.'],
  ['الافتراضات خطرة.', 'Assumptions are dangerous.']
], [
  ['___ thinking is important.', ['Critical', 'Assumption', 'Evidence'], 'Critical', 'ناقد.'],
  ['We need to ___ the problem.', ['analyse', 'evaluate', 'assess'], 'analyse', 'يحلل.'],
  ['"assumption" means:', ['افتراض', 'دليل', 'تحيز'], 'افتراض', 'افتراض.'],
  ['"bias" means:', ['تحيز', 'منطق', 'حجة'], 'تحيز', 'تحيز.']
]),

L(83, 'حل المشكلات', [
  ['Problem-solving', 'حل مشكلات'], ['Approach', 'نهج'], ['Strategy', 'استراتيجية'], ['Solution', 'حل'],
  ['Brainstorm', 'عصف ذهني'], ['Analyse', 'يحلل'], ['Evaluate', 'يقيّم'], ['Implement', 'ينفذ'],
  ['Feedback', 'تغذية راجعة'], ['Outcome', 'نتيجة']
], [
  ['نحتاج إلى نهج جديد.', 'We need a new approach.'],
  ['لنقم بعصف ذهني.', 'Let’s brainstorm.'],
  ['نفذنا الحل.', 'We implemented the solution.'],
  ['النتيجة إيجابية.', 'The outcome is positive.']
], [
  ['We need a new ___.', ['approach', 'solution', 'outcome'], 'approach', 'نهج.'],
  ['Let’s ___.', ['brainstorm', 'implement', 'evaluate'], 'brainstorm', 'عصف ذهني.'],
  ['"implement" means:', ['ينفذ', 'يحلل', 'يقيّم'], 'ينفذ', 'ينفذ.'],
  ['"outcome" means:', ['نتيجة', 'حل', 'استراتيجية'], 'نتيجة', 'نتيجة.']
]),

L(84, 'العمل الجماعي', [
  ['Teamwork', 'عمل جماعي'], ['Collaborate', 'يتعاون'], ['Coordinate', 'ينسق'], ['Contribute', 'يساهم'],
  ['Delegate', 'يفوض'], ['Support', 'دعم'], ['Synergy', 'تآزر'], ['Role', 'دور'],
  ['Responsibility', 'مسؤولية'], ['Consensus', 'توافق']
], [
  ['العمل الجماعي مهم.', 'Teamwork is important.'],
  ['نتعاون في المشروع.', 'We collaborate on the project.'],
  ['دوري في الفريق.', 'My role in the team.'],
  ['نحتاج إلى توافق.', 'We need a consensus.']
], [
  ['The complex project succeeded because of close ___ across departments.', ['Teamwork', 'Role', 'Consensus'], 'Teamwork', 'العمل الجماعي.'],
  ['We ___ on the project.', ['collaborate', 'contribute', 'delegate'], 'collaborate', 'نتعاون.'],
  ['"synergy" means:', ['تآزر', 'تعاون', 'تنسيق'], 'تآزر', 'تآزر.'],
  ['"consensus" means:', ['توافق', 'تعاون', 'تنسيق'], 'توافق', 'توافق.']
]),

L(85, 'إدارة الوقت', [
  ['Time management', 'إدارة الوقت'], ['Priority', 'أولوية'], ['Deadline', 'موعد نهائي'], ['Procrastinate', 'يؤجل'],
  ['Multitask', 'تعدد المهام'], ['Schedule', 'جدول'], ['Efficient', 'فعّال'], ['Productive', 'منتج'],
  ['Distraction', 'تشتت'], ['Focus', 'تركيز']
], [
  ['إدارة الوقت مهمة.', 'Time management is important.'],
  ['حدد أولوياتك.', 'Set your priorities.'],
  ['لا تؤجل.', 'Don’t procrastinate.'],
  ['التركيز ضروري.', 'Focus is essential.']
], [
  ['___ management is important.', ['Time', 'Priority', 'Schedule'], 'Time', 'الوقت.'],
  ['Don’t ___.', ['procrastinate', 'multitask', 'focus'], 'procrastinate', 'يؤجل.'],
  ['"multitask" means:', ['تعدد المهام', 'تركيز', 'تأجيل'], 'تعدد المهام', 'تعدد المهام.'],
  ['"distraction" means:', ['تشتت', 'تركيز', 'جدول'], 'تشتت', 'تشتت.']
]),

L(86, 'اتخاذ القرارات', [
  ['Decision-making', 'اتخاذ قرارات'], ['Weigh options', 'يوازن الخيارات'], ['Pros and cons', 'إيجابيات وسلبيات'],
  ['Consequence', 'نتيجة'], ['Rational', 'عقلاني'], ['Intuition', 'حدس'], ['Risk', 'مخاطرة'],
  ['Consider', 'يفكر في'], ['Evaluate', 'يقيّم'], ['Outcome', 'نتيجة']
], [
  ['اتخاذ القرارات صعب.', 'Decision-making is difficult.'],
  ['نزن الخيارات.', 'We weigh options.'],
  ['نفكر في الإيجابيات والسلبيات.', 'We consider the pros and cons.'],
  ['الحدس مهم أحياناً.', 'Intuition is sometimes important.']
], [
  ['Weigh ___.', ['options', 'consequence', 'risk'], 'options', 'الخيارات.'],
  ['We consider the pros and ___.', ['cons', 'options', 'risk'], 'cons', 'سلبيات.'],
  ['"intuition" means:', ['حدس', 'عقل', 'تفكير'], 'حدس', 'حدس.'],
  ['"consequence" means:', ['نتيجة', 'خيار', 'مخاطرة'], 'نتيجة', 'نتيجة.']
]),

L(87, 'الابتكار والإبداع', [
  ['Innovation', 'ابتكار'], ['Creativity', 'إبداع'], ['Idea generation', 'توليد أفكار'], ['Breakthrough', 'اختراق'],
  ['Brainstorm', 'عصف ذهني'], ['Prototype', 'نموذج أولي'], ['Iterate', 'يكرر التحسين'], ['Experiment', 'تجربة'],
  ['Original', 'أصلي'], ['Novel', 'جديد']
], [
  ['الابتكار مهم.', 'Innovation is important.'],
  ['نحتاج إلى الإبداع.', 'We need creativity.'],
  ['نطور نموذجاً أولياً.', 'We are developing a prototype.'],
  ['الفكرة أصلية.', 'The idea is original.']
], [
  ['The company invests in research to encourage ___ and develop new products.', ['Innovation', 'Prototype', 'Idea'], 'Innovation', 'الابتكار.'],
  ['We are developing a ___.', ['prototype', 'breakthrough', 'novel'], 'prototype', 'نموذج أولي.'],
  ['"breakthrough" means:', ['اختراق', 'ابتكار', 'إبداع'], 'اختراق', 'اختراق.'],
  ['"novel" means:', ['جديد', 'أصلي', 'قديم'], 'جديد', 'جديد.']
]),

L(88, 'التخطيط الاستراتيجي', [
  ['Strategy', 'استراتيجية'], ['Objective', 'هدف'], ['Vision', 'رؤية'], ['Mission', 'مهمة'],
  ['Goals', 'أهداف'], ['Action plan', 'خطة عمل'], ['Milestone', 'مرحلة'], ['KPI', 'مؤشر أداء'],
  ['Forecast', 'توقع'], ['Resource allocation', 'تخصيص الموارد']
], [
  ['لدينا استراتيجية.', 'We have a strategy.'],
  ['الرؤية واضحة.', 'The vision is clear.'],
  ['نحتاج إلى خطة عمل.', 'We need an action plan.'],
  ['التوقعات جيدة.', 'The forecast is good.']
], [
  ['We have a ___.', ['strategy', 'vision', 'milestone'], 'strategy', 'استراتيجية.'],
  ['We need an ___ plan.', ['action', 'objective', 'KPI'], 'action', 'عمل.'],
  ['"KPI" means:', ['مؤشر أداء', 'هدف', 'مرحلة'], 'مؤشر أداء', 'مؤشر أداء.'],
  ['"forecast" means:', ['توقع', 'مهمة', 'رؤية'], 'توقع', 'توقع.']
]),

L(89, 'تقييم الأداء', [
  ['Appraisal', 'تقييم'], ['Performance', 'أداء'], ['Feedback', 'تغذية راجعة'], ['Constructive', 'بنّاء'],
  ['Goal', 'هدف'], ['Achievement', 'إنجاز'], ['Strengths', 'نقاط قوة'], ['Areas for improvement', 'مجالات تحسين'],
  ['Review', 'مراجعة'], ['Evaluation', 'تقييم']
], [
  ['لدي تقييم أداء.', 'I have a performance appraisal.'],
  ['التغذية الراجعة مهمة.', 'Feedback is important.'],
  ['أحتاج إلى تغذية راجعة بناءة.', 'I need constructive feedback.'],
  ['ما مجالات التحسين؟', 'What are the areas for improvement?']
], [
  ['I have a performance ___.', ['appraisal', 'feedback', 'goal'], 'appraisal', 'تقييم.'],
  ['I need ___ feedback.', ['constructive', 'achievement', 'review'], 'constructive', 'بنّاء.'],
  ['"achievement" means:', ['إنجاز', 'هدف', 'تقييم'], 'إنجاز', 'إنجاز.'],
  ['"areas for improvement" means:', ['مجالات تحسين', 'نقاط قوة', 'أهداف'], 'مجالات تحسين', 'مجالات تحسين.']
]),

L(90, 'التطوير المهني', [
  ['Professional development', 'تطوير مهني'], ['Training', 'تدريب'], ['Certification', 'شهادة'], ['Skill', 'مهارة'],
  ['Mentor', 'موجه'], ['Networking', 'شبكات'], ['Continuous learning', 'تعلم مستمر'], ['Career path', 'مسار مهني'],
  ['Promotion', 'ترقية'], ['Expertise', 'خبرة']
], [
  ['التطوير المهني مهم.', 'Professional development is important.'],
  ['أحتاج إلى تدريب.', 'I need training.'],
  ['التعلم المستمر ضروري.', 'Continuous learning is essential.'],
  ['أريد ترقية.', 'I want a promotion.']
], [
  ['___ development is important.', ['Professional', 'Training', 'Skill'], 'Professional', 'مهني.'],
  ['I need ___.', ['training', 'mentor', 'expertise'], 'training', 'تدريب.'],
  ['"networking" means:', ['بناء شبكات', 'تدريب', 'توجيه'], 'بناء شبكات', 'بناء شبكات.'],
  ['"expertise" means:', ['خبرة', 'مهارة', 'شهادة'], 'خبرة', 'خبرة.']
])

);

/* ===== الدروس 91 - 100: مراجعة ومهارات متقدمة ===== */
window.LESSONS_B2.push(

L(91, 'المواقف الاجتماعية', [
  ['Etiquette', 'آداب'], ['Politeness', 'لباقة'], ['Culture shock', 'صدمة ثقافية'], ['Small talk', 'حديث جانبي'],
  ['Introduce', 'يعرّف'], ['Compliment', 'مجاملة'], ['Diplomatic', 'دبلوماسي'], ['Reserved', 'متحفظ'],
  ['Outgoing', 'اجتماعي'], ['Awkward', 'محرج']
], [
  ['آداب السلوك مهمة.', 'Etiquette is important.'],
  ['اللباقة مطلوبة.', 'Politeness is required.'],
  ['الحديث الجانبي مفيد.', 'Small talk is useful.'],
  ['الموقف كان محرجاً.', 'The situation was awkward.']
], [
  ['Professional ___ includes punctuality, respectful language and appropriate behaviour.', ['Etiquette', 'Politeness', 'Small talk'], 'Etiquette', 'آداب.'],
  ['The situation was ___.', ['awkward', 'reserved', 'diplomatic'], 'awkward', 'محرج.'],
  ['"culture shock" means:', ['صدمة ثقافية', 'آداب', 'لباقة'], 'صدمة ثقافية', 'صدمة ثقافية.'],
  ['"small talk" means:', ['حديث جانبي', 'محادثة رسمية', 'خطاب'], 'حديث جانبي', 'حديث جانبي.']
]),

L(92, 'التعامل مع الصعوبات', [
  ['Challenges', 'تحديات'], ['Obstacle', 'عائق'], ['Overcome', 'يتغلب'], ['Perseverance', 'مثابرة'],
  ['Resilience', 'مرونة'], ['Setback', 'انتكاسة'], ['Coping strategy', 'استراتيجية تعامل'], ['Perspective', 'منظور'],
  ['Support system', 'نظام دعم'], ['Mindset', 'عقلية']
], [
  ['نتغلب على العقبات.', 'We overcome obstacles.'],
  ['المثابرة مهمة.', 'Perseverance is important.'],
  ['المرونة تساعد.', 'Resilience helps.'],
  ['العقلية الإيجابية مهمة.', 'A positive mindset is important.']
], [
  ['We ___ obstacles.', ['overcome', 'challenge', 'setback'], 'overcome', 'يتغلب.'],
  ['___ helps.', ['Resilience', 'Setback', 'Obstacle'], 'Resilience', 'المرونة.'],
  ['"perseverance" means:', ['مثابرة', 'مرونة', 'انتكاسة'], 'مثابرة', 'مثابرة.'],
  ['"mindset" means:', ['عقلية', 'منظور', 'مرونة'], 'عقلية', 'عقلية.']
]),

L(93, 'التعبير عن التعاطف', [
  ['Empathy', 'تعاطف'], ['Sympathy', 'مواساة'], ['Compassion', 'رحمة'], ['Understanding', 'فهم'],
  ['I’m sorry to hear', 'آسف لسماع'], ['That’s terrible', 'هذا فظيع'], ['I know how you feel', 'أعرف شعورك'],
  ['You’re not alone', 'لست وحدك'], ['Take care', 'اعتن بنفسك'], ['My condolences', 'تعازيّ']
], [
  ['آسف لسماع ذلك.', 'I’m sorry to hear that.'],
  ['هذا فظيع.', 'That’s terrible.'],
  ['أعرف شعورك.', 'I know how you feel.'],
  ['لست وحدك.', 'You’re not alone.']
], [
  ['I’m sorry to ___ that.', ['hear', 'heard', 'hearing'], 'hear', 'I’m sorry to hear.'],
  ['I know how you ___.', ['feel', 'feels', 'felt'], 'feel', 'How you feel.'],
  ['In interpersonal communication, “empathy” means:', ['تعاطف', 'مواساة', 'رحمة'], 'تعاطف', 'تعاطف.'],
  ['"condolences" means:', ['تعازٍ', 'تهانٍ', 'تحيات'], 'تعازٍ', 'تعازٍ.']
]),

L(94, 'التحفيز والتشجيع', [
  ['Motivate', 'يحفز'], ['Encourage', 'يشجع'], ['Inspire', 'يلهم'], ['Support', 'يدعم'],
  ['Believe in', 'يؤمن بـ'], ['You can do it', 'تستطيع فعلها'], ['Keep going', 'استمر'], ['Well done', 'أحسنت'],
  ['Don’t give up', 'لا تستسلم'], ['You’re doing great', 'أنت رائع']
], [
  ['أشجعك.', 'I encourage you.'],
  ['أنت تستطيع فعلها.', 'You can do it.'],
  ['استمر.', 'Keep going.'],
  ['لا تستسلم.', 'Don’t give up.']
], [
  ['I ___ you.', ['encourage', 'inspire', 'motivate'], 'encourage', 'أشجع.'],
  ['Don’t give ___.', ['up', 'in', 'on'], 'up', 'Give up.'],
  ['"inspire" means:', ['يلهم', 'يشجع', 'يحفز'], 'يلهم', 'يلهم.'],
  ['"believe in" means:', ['يؤمن بـ', 'يشجع', 'يدعم'], 'يؤمن بـ', 'يؤمن بـ.']
]),

L(95, 'الوصف الأدبي', [
  ['Vivid', 'حيوي'], ['Detailed', 'مفصل'], ['Atmospheric', 'جوي'], ['Evocative', 'مثير للذكريات'],
  ['Descriptive', 'وصفي'], ['Imagery', 'صور'], ['Sensory', 'حسي'], ['Precise', 'دقيق'],
  ['Metaphor', 'استعارة'], ['Vivid imagery', 'صور حية']
], [
  ['الوصف حيوي.', 'The description is vivid.'],
  ['الوصف مفصل.', 'The description is detailed.'],
  ['الصور حية.', 'The imagery is vivid.'],
  ['الكتابة دقيقة.', 'The writing is precise.']
], [
  ['The description is ___.', ['vivid', 'precise', 'detailed'], 'vivid', 'حيوي.'],
  ['The poet uses vivid ___ to help readers picture the storm.', ['imagery', 'metaphor', 'atmospheric'], 'imagery', 'صور.'],
  ['"evocative" means:', ['مثير للذكريات', 'دقيق', 'حيوي'], 'مثير للذكريات', 'مثير للذكريات.'],
  ['"sensory" means:', ['حسي', 'دقيق', 'حيوي'], 'حسي', 'حسي.']
]),

L(96, 'النقد الأدبي', [
  ['Critique', 'نقد'], ['Analysis', 'تحليل'], ['Interpretation', 'تفسير'], ['Theme', 'موضوع'],
  ['Symbolism', 'رمزية'], ['Tone', 'نبرة'], ['Style', 'أسلوب'], ['Structure', 'هيكل'],
  ['Narrative voice', 'صوت سردي'], ['Context', 'سياق']
], [
  ['النقد مهم.', 'Critique is important.'],
  ['التحليل الأدبي مفيد.', 'Literary analysis is useful.'],
  ['التفسير شخصي.', 'Interpretation is subjective.'],
  ['السياق مهم.', 'Context is important.']
], [
  ['Literary ___ is useful.', ['analysis', 'interpretation', 'context'], 'analysis', 'تحليل.'],
  ['To interpret the speaker\'s remark accurately, readers must consider its historical ___.', ['Context', 'Critique', 'Tone'], 'Context', 'السياق.'],
  ['"interpretation" means:', ['تفسير', 'تحليل', 'نقد'], 'تفسير', 'تفسير.'],
  ['"narrative voice" means:', ['صوت سردي', 'أسلوب', 'نبرة'], 'صوت سردي', 'صوت سردي.']
]),

L(97, 'المراجعة: أزمنة متقدمة', [
  ['Present perfect continuous', 'المضارع التام المستمر'], ['Past perfect', 'الماضي التام'], ['Past perfect continuous', 'الماضي التام المستمر'],
  ['Future perfect', 'المستقبل التام'], ['Future continuous', 'المستقبل المستمر'], ['Mixed conditionals', 'شروط مختلطة'],
  ['Reported speech', 'كلام منقول'], ['Passive voice', 'مبني للمجهول'], ['Participle clauses', 'جمل ظرفية'],
  ['Inversion', 'قلب']
], [
  ['لقد كنت أعمل منذ الصباح.', 'I have been working since morning.'],
  ['كان قد أنهى العمل قبل وصولي.', 'He had finished the work before I arrived.'],
  ['بحلول الغد سأكون قد انتهيت.', 'By tomorrow, I will have finished.'],
  ['لو درست، لكنت نجحت.', 'If I had studied, I would have passed.']
], [
  ['I have been ___ since morning.', ['working', 'work', 'worked'], 'working', 'Perfect continuous.'],
  ['He had ___ the work.', ['finished', 'finish', 'finishing'], 'finished', 'Past perfect.'],
  ['If I had studied, I ___ have passed.', ['would', 'will', 'can'], 'would', 'Third conditional.'],
  ['By tomorrow, I ___ have finished.', ['will', 'would', 'am'], 'will', 'Future perfect.']
]),

L(98, 'المراجعة: مفردات متقدمة', [
  ['Sustainability', 'استدامة'], ['Innovation', 'ابتكار'], ['Resilience', 'مرونة'], ['Globalisation', 'عولمة'],
  ['Entrepreneurship', 'ريادة أعمال'], ['Accountability', 'مساءلة'], ['Transparency', 'شفافية'], ['Empowerment', 'تمكين'],
  ['Diversity', 'تنوع'], ['Inclusion', 'شمول']
], [
  ['تشكل كفاءة الموارد أساس النمو المستدام.', 'Resource efficiency underpins sustainable growth.'],
  ['الابتكار مفتاح النجاح.', 'Innovation is key to success.'],
  ['المرونة ضرورية.', 'Resilience is essential.'],
  ['الشمول مهم.', 'Inclusion is important.']
], [
  ['The final review asks which principle protects resources for future generations: ___.', ['Sustainability', 'Innovation', 'Inclusion'], 'Sustainability', 'الاستدامة.'],
  ['___ is key to success.', ['Innovation', 'Resilience', 'Diversity'], 'Innovation', 'الابتكار.'],
  ['"accountability" means:', ['مساءلة', 'شفافية', 'تمكين'], 'مساءلة', 'مساءلة.'],
  ['"inclusion" means:', ['شمول', 'تنوع', 'تمكين'], 'شمول', 'شمول.']
]),

L(99, 'المراجعة: مهارات التواصل', [
  ['Communication', 'اتصال'], ['Negotiation', 'تفاوض'], ['Persuasion', 'إقناع'], ['Empathy', 'تعاطف'],
  ['Clarity', 'وضوح'], ['Active listening', 'إنصات فعّال'], ['Feedback', 'تغذية راجعة'], ['Assertiveness', 'حزم'],
  ['Public speaking', 'خطابة'], ['Writing', 'كتابة']
], [
  ['تقلل الرسائل الواضحة الغموض التشغيلي.', 'Clear messaging reduces operational ambiguity.'],
  ['التفاوض مهارة.', 'Negotiation is a skill.'],
  ['الإقناع يتطلب وضوحاً.', 'Persuasion requires clarity.'],
  ['يساعد الإنصات المتأني على حل الخلاف.', 'Attentive listening helps resolve disagreement.']
], [
  ['Effective ___ is important.', ['communication', 'negotiation', 'persuasion'], 'communication', 'تواصل.'],
  ['___ is a skill.', ['Negotiation', 'Clarity', 'Feedback'], 'Negotiation', 'تفاوض.'],
  ['"assertiveness" means:', ['حزم', 'تعاطف', 'وضوح'], 'حزم', 'حزم.'],
  ['"active listening" means:', ['إنصات فعّال', 'خطابة', 'كتابة'], 'إنصات فعّال', 'إنصات فعّال.']
]),

L(100, 'مراجعة نهائية شاملة B2', [
  ['Fluency', 'طلاقة'], ['Accuracy', 'دقة'], ['Comprehension', 'فهم'], ['Vocabulary', 'مفردات'],
  ['Grammar', 'قواعد'], ['Pronunciation', 'نطق'], ['Confidence', 'ثقة'], ['Motivation', 'حافز'],
  ['Progress', 'تقدم'], ['Achievement', 'إنجاز']
], [
  ['أريد تحسين طلاقتي.', 'I want to improve my fluency.'],
  ['أتدرب على الدقة.', 'I practise accuracy.'],
  ['مفرداتي تتحسن.', 'My vocabulary is improving.'],
  ['تقدمي واضح.', 'My progress is clear.']
], [
  ['I want to improve my ___.', ['fluency', 'accuracy', 'vocabulary'], 'fluency', 'طلاقة.'],
  ['My ___ is clear.', ['progress', 'fluency', 'confidence'], 'progress', 'تقدم.'],
  ['"accuracy" means:', ['دقة', 'طلاقة', 'فهم'], 'دقة', 'دقة.'],
  ['"comprehension" means:', ['فهم', 'إنجاز', 'حافز'], 'فهم', 'فهم.']
])

);

/* ===== فحص السلامة ===== */
(function validateB2() {
  const lessons = window.LESSONS_B2;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'b2-' + String(index + 1).padStart(3, '0');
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
    console.error('B2 validation errors:', errors);
  } else {
    console.log('B2 loaded successfully: 100 lessons.');
  }
})();

})();