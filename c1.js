(function () {
'use strict';

window.LESSONS_C1 = [];

const L = (n, t, w, s, c) => ({
  id: 'c1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10: قواعد متقدمة ===== */
window.LESSONS_C1.push(

L(1, 'صيغة الشرط (Subjunctive): Mandative', [
  ['Insist that', 'يصر على أن'], ['Demand that', 'يطالب بأن'], ['Suggest that', 'يقترح أن'], ['Recommend that', 'يوصي بأن'],
  ['Require that', 'يشترط أن'], ['Propose that', 'يقترح أن'], ['Be', 'يكون (بصيغة أساسية)'], ['Essential', 'ضروري'],
  ['Vital', 'حيوي'], ['Imperative', 'حتمي']
], [
  ['أصرّ على أن يكون حاضراً.', 'He insisted that he be present.'],
  ['أوصي بأن تدرس بجد.', 'I recommend that she study hard.'],
  ['من الضروري أن يكون الجميع هنا.', 'It is essential that everyone be here.'],
  ['طالبوا بأن يستقيل.', 'They demanded that he resign.']
], [
  ['He insisted that she ___ present.', ['be', 'is', 'was'], 'be', 'Mandative subjunctive: base form.'],
  ['I recommend that he ___ hard.', ['study', 'studies', 'studied'], 'study', 'Base form after recommend that.'],
  ['Subjunctive is used after verbs of:', ['demand / suggestion', 'time', 'place'], 'demand / suggestion', 'بعد أفعال الطلب والاقتراح.'],
  ['"It is essential that" triggers:', ['subjunctive', 'indicative', 'infinitive'], 'subjunctive', 'يستدعي صيغة الشرط.']
]),

L(2, 'صيغة الشرط: Formulaic Subjunctive', [
  ['Long live', 'ليعش'], ['God bless', 'بارك الله'], ['Heaven forbid', 'حاشا لله'], ['Come what may', 'مهما حدث'],
  ['Be that as it may', 'ومهما كان الأمر'], ['Suffice it to say', 'يكفي القول'], ['If need be', 'إن لزم الأمر'],
  ['So be it', 'فليكن'], ['God save', 'حفظ الله'], ['May you', 'أتمنى لك']
], [
  ['ليعش الملك.', 'Long live the King.'],
  ['بارك الله فيك.', 'God bless you.'],
  ['مهما حدث، سأستمر.', 'Come what may, I will continue.'],
  ['يكفي القول إنه نجح.', 'Suffice it to say that he succeeded.']
], [
  ['___ live the Queen.', ['Long', 'Lives', 'Living'], 'Long', 'Long live = صيغة ثابتة.'],
  ['God ___ you.', ['bless', 'blesses', 'blessed'], 'bless', 'God bless = صيغة ثابتة.'],
  ['"Come what may" means:', ['مهما حدث', 'ربما', 'لأن'], 'مهما حدث', 'مهما حدث.'],
  ['Formulaic subjunctive appears in:', ['fixed expressions', 'questions', 'negations'], 'fixed expressions', 'تعبيرات ثابتة.']
]),

L(3, 'القلب مع الظروف النافية', [
  ['Never', 'أبداً'], ['Rarely', 'نادراً'], ['Seldom', 'نادراً'], ['Hardly ever', 'بالكاد'],
  ['No sooner', 'ما إن'], ['Not until', 'ليس حتى'], ['Little', 'قليلاً'], ['At no time', 'في أي وقت'],
  ['Under no circumstances', 'تحت أي ظرف'], ['Nowhere', 'لا مكان']
], [
  ['لم أرَ مثل هذا من قبل.', 'Never have I seen such a thing.'],
  ['نادراً ما يكون متأخراً.', 'Rarely is he late.'],
  ['ما إن وصل حتى بدأ.', 'No sooner had he arrived than it began.'],
  ['تحت أي ظرف لا تفتح الباب.', 'Under no circumstances should you open the door.']
], [
  ['Never ___ I seen such a thing.', ['have', 'did', 'was'], 'have', 'Inversion with perfect.'],
  ['No sooner ___ he arrived than it began.', ['had', 'has', 'did'], 'had', 'No sooner had + subject + V3.'],
  ['Inversion moves:', ['auxiliary before subject', 'verb before subject', 'object before subject'], 'auxiliary before subject', 'الفعل المساعد قبل الفاعل.'],
  ['"Not until" triggers:', ['inversion in main clause', 'no inversion', 'inversion in both'], 'inversion in main clause', 'القلب في الجملة الرئيسية.']
]),

L(4, 'القلب في الجمل الشرطية', [
  ['Were I', 'لو كنت'], ['Had I', 'لو كنت قد'], ['Should you', 'إن كنت'], ['Were it not for', 'لولا'],
  ['Had it not been for', 'لولا'], ['Should anyone', 'إن كان أي شخص'], ['Were he', 'لو كان'], ['Had we', 'لو كنا'],
  ['Should they', 'إن كانوا'], ['Without', 'بدون']
], [
  ['لو كنت مكانك، لاعتذرت.', 'Were I you, I would apologize.'],
  ['لو عرفت، لكنت ساعدت.', 'Had I known, I would have helped.'],
  ['إن احتجت مساعدة، أخبرني.', 'Should you need help, let me know.'],
  ['لولا مساعدتك، لما نجحت.', 'Were it not for your help, I wouldn’t have succeeded.']
], [
  ['___ I known, I would have helped.', ['Had', 'Have', 'Has'], 'Had', 'Had + subject + V3.'],
  ['___ you need help, call me.', ['Should', 'Would', 'Could'], 'Should', 'Should + subject + V.'],
  ['"Were I you" means:', ['لو كنت مكانك', 'أنا أنت', 'كنت أنت'], 'لو كنت مكانك', 'صيغة شرطية مقلوبة.'],
  ['Inverted conditionals omit:', ['if', 'should', 'had'], 'if', 'يحذف if.']
]),

L(5, 'It-Cleft Sentences', [
  ['It was...that', 'كان...هو الذي'], ['It is...who', 'هو...الذي'], ['It was only when', 'كان فقط عندما'],
  ['It is not until', 'ليس حتى'], ['It was in', 'كان في'], ['It was because', 'كان بسبب'], ['It was not until', 'لم يكن حتى'],
  ['All that', 'كل ما'], ['The thing that', 'الشيء الذي'], ['What...is', 'ما...هو']
], [
  ['كان أحمد هو من اتصل.', 'It was Ahmed who called.'],
  ['كان ذلك في عام 1990.', 'It was in 1990 that it happened.'],
  ['لم يكن حتى وصلت أن أدركت.', 'It was not until I arrived that I realised.'],
  ['كل ما أريده هو السلام.', 'All I want is peace.']
], [
  ['It was Ahmed ___ called.', ['who', 'which', 'that'], 'who', 'Who للأشخاص.'],
  ['It was in 1990 ___ it happened.', ['that', 'which', 'who'], 'that', 'That للأشياء والأزمنة.'],
  ['It-clefts emphasise:', ['a specific element', 'the whole sentence', 'the verb'], 'a specific element', 'عنصراً محدداً.'],
  ['"It was not until...that" emphasises:', ['time', 'place', 'person'], 'time', 'الوقت.']
]),

L(6, 'Wh-Cleft Sentences', [
  ['What I need', 'ما أحتاجه'], ['What he wants', 'ما يريده'], ['What we did', 'ما فعلناه'], ['What matters', 'ما يهم'],
  ['The reason why', 'السبب الذي'], ['The place where', 'المكان الذي'], ['The thing that', 'الشيء الذي'],
  ['All (that)', 'كل ما'], ['What surprised me', 'ما فاجأني'], ['What happened', 'ما حدث']
], [
  ['ما أحتاجه هو المال.', 'What I need is money.'],
  ['ما يهم هو النتيجة.', 'What matters is the result.'],
  ['السبب في مجيئي هو مساعدتك.', 'The reason why I came is to help you.'],
  ['ما فاجأني هو رده.', 'What surprised me was his answer.']
], [
  ['___ I need is money.', ['What', 'That', 'It'], 'What', 'Wh-cleft.'],
  ['The reason ___ I came is to help.', ['why', 'that', 'which'], 'why', 'The reason why.'],
  ['Wh-clefts place the focus:', ['at the end', 'at the beginning', 'in the middle'], 'at the end', 'التركيز في النهاية.'],
  ['"What matters" means:', ['ما يهم', 'ما حدث', 'ما يريده'], 'ما يهم', 'ما يهم.']
]),

L(7, 'التقديم (Fronting) والتأكيد', [
  ['Fronting', 'تقديم'], ['Emphasis', 'تأكيد'], ['Rarely do', 'نادراً ما'], ['Never before', 'لم يسبق'],
  ['Only then', 'فقط حينها'], ['Only after', 'فقط بعد'], ['On no account', 'لأي سبب'], ['So...that', 'لدرجة أن'],
  ['Such was', 'كان مثل'], ['Little did', 'قليلاً ما']
], [
  ['نادراً ما رأيت شيئاً كهذا.', 'Rarely have I seen such a thing.'],
  ['فقط بعد وصولي بدأ الاجتماع.', 'Only after my arrival did the meeting begin.'],
  ['كانت الصدمة كبيرة لدرجة أننا صمتنا.', 'Such was the shock that we were silent.'],
  ['لم أكن أعلم بذلك.', 'Little did I know.']
], [
  ['Only after my arrival ___ the meeting begin.', ['did', 'had', 'was'], 'did', 'Inversion after only after.'],
  ['Such ___ the shock that we were silent.', ['was', 'were', 'is'], 'was', 'Such was + noun + that.'],
  ['Fronting moves a phrase:', ['to the front', 'to the end', 'to the middle'], 'to the front', 'إلى البداية.'],
  ['"Little did I know" means:', ['لم أكن أعلم', 'قليلاً أعرف', 'كثيراً أعرف'], 'لم أكن أعلم', 'لم أكن أعلم.']
]),

L(8, 'الحذف (Ellipsis): متقدم', [
  ['Ellipsis', 'حذف'], ['Gapping', 'حذف متزامن'], ['Verbless clause', 'جملة بلا فعل'], ['Elliptical', 'محذوف'],
  ['Omission', 'إغفال'], ['Reduce', 'يختصر'], ['Avoid repetition', 'تجنب التكرار'], ['Contracted', 'مقلّص'],
  ['Implied', 'مضمر'], ['Understood', 'مفهوم']
], [
  ['أنا أحب القهوة، وهي الشاي.', 'I like coffee, and she (likes) tea.'],
  ['هو ذكي، وهي أيضاً.', 'He is clever, and so is she.'],
  ['أراد أن يذهب، لكنه لم يستطع.', 'He wanted to go, but he couldn’t (go).'],
  ['متى ستذهب؟ - قريباً.', 'When will you go? - Soon.']
], [
  ['I like coffee and she ___ tea.', ['likes', 'like', 'liking'], 'likes', 'Gapping replaces verb.'],
  ['He wanted to go, but he couldn’t ___.', ['(nothing)', 'go', 'went'], 'go', 'Ellipsis of repeated verb.'],
  ['Ellipsis reduces:', ['repetition', 'clarity', 'meaning'], 'repetition', 'يقلل التكرار.'],
  ['"she tea" implies:', ['she likes tea', 'she is tea', 'she has tea'], 'she likes tea', 'الفعل محذوف ومفهوم.']
]),

L(9, 'الاستبدال (Substitution)', [
  ['One / ones', 'واحد/بدائل'], ['So do I', 'وأنا أيضاً'], ['Neither do I', 'وأنا أيضاً (نفي)'], ['Not', 'ليس'],
  ['The same', 'نفس الشيء'], ['Do so', 'يفعل ذلك'], ['Such', 'مثل هذا'], ['The former', 'الأول'],
  ['The latter', 'الأخير'], ['The reverse', 'العكس']
], [
  ['أحتاج قلماً جديداً، أعطني واحداً.', 'I need a new pen. Give me one.'],
  ['أحب القهوة. - وأنا أيضاً.', 'I like coffee. - So do I.'],
  ['يعتقد أنه سينجح، وأنا كذلك.', 'He thinks he will win, and I think so too.'],
  ['من بين الخيارين، أفضل الأول.', 'Of the two options, I prefer the former.']
], [
  ['I need a pen. Give me ___.', ['one', 'it', 'this'], 'one', 'One = بديل لمعدود.'],
  ['I like coffee. - ___ do I.', ['So', 'Neither', 'Either'], 'So', 'So do I.'],
  ['"the former" refers to:', ['الأول', 'الأخير', 'الثاني'], 'الأول', 'الأول من اثنين.'],
  ['"the latter" refers to:', ['الأخير', 'الأول', 'البديل'], 'الأخير', 'الأخير من اثنين.']
]),

L(10, 'الاسمية (Nominalisation)', [
  ['Nominalisation', 'اسمية'], ['Transform', 'يحول'], ['Abstract', 'مجرد'], ['Formal', 'رسمي'],
  ['Density', 'كثافة'], ['Precision', 'دقة'], ['Clarity', 'وضوح'], ['Complexity', 'تعقيد'],
  ['Academic', 'أكاديمي'], ['Concise', 'موجز']
], [
  ['قررت الشركة سحب المنتج.', 'The company decided to withdraw the product. / The company’s decision to withdraw the product.'],
  ['أدى ارتفاع الأسعار إلى احتجاجات.', 'The rise in prices led to protests.'],
  ['تتطلب الدراسة مزيداً من التحليل.', 'The study requires further analysis.'],
  ['أثر التغيير على الاقتصاد.', 'The change had an effect on the economy.']
], [
  ['"decide" → noun:', ['decision', 'deciding', 'decided'], 'decision', 'اسم من الفعل.'],
  ['"analyse" → noun:', ['analysis', 'analysing', 'analysed'], 'analysis', 'اسم من الفعل.'],
  ['Nominalisation makes writing more:', ['formal', 'informal', 'spoken'], 'formal', 'أكثر رسمية.'],
  ['Nominalisation reduces:', ['clauses', 'nouns', 'adjectives'], 'clauses', 'يقلل عدد الجمل.']
])

);

/* ===== الدروس 11 - 20: قواعد متقدمة ===== */
window.LESSONS_C1.push(

L(11, 'المبني للمجهول: متقدم', [
  ['It is said that', 'يقال إن'], ['He is said to', 'يقال إنه'], ['Is believed to have', 'يعتقد أنه'], ['Passive infinitives', 'مصادر مبنية للمجهول'],
  ['Passive gerunds', 'أسماء مبنية للمجهول'], ['Impersonal passive', 'مبني للمجهول غير شخصي'], ['Reported passive', 'مبني للمجهول المنقول'],
  ['Agent', 'الفاعل'], ['Omit', 'يحذف'], ['Unknown agent', 'فاعل غير معروف']
], [
  ['يقال إنه غادر.', 'He is said to have left.'],
  ['يعتقد أن القرار كان خطأ.', 'The decision is believed to have been a mistake.'],
  ['تجنب أن يقال لك ذلك.', 'Avoid being told that.'],
  ['يُبلَّغ عن زيادة الجريمة.', 'Crime is reported to be increasing.']
], [
  ['He is said ___ left.', ['to have', 'to', 'having'], 'to have', 'Passive + perfect infinitive.'],
  ['Avoid ___ told that.', ['being', 'be', 'been'], 'being', 'Passive gerund.'],
  ['Impersonal passive is common in:', ['formal / news writing', 'informal chat', 'poetry'], 'formal / news writing', 'الكتابة الرسمية.'],
  ['"the decision is believed" is:', ['impersonal passive', 'active', 'subjunctive'], 'impersonal passive', 'مبني للمجهول غير شخصي.']
]),

L(12, 'الأفعال الناقصة: ظلال المعنى', [
  ['Must', 'يجب'], ['Have to', 'يجب'], ['Should', 'ينبغي'], ['Ought to', 'ينبغي'],
  ['Might', 'قد'], ['May', 'قد'], ['Could', 'قد / يستطيع'], ['Would', 'سـ'],
  ['Need', 'يحتاج'], ['Dare', 'يجرؤ']
], [
  ['يجب أن تذهب.', 'You must go. (obligation)'],
  ['قد تذهب.', 'You might go. (weak possibility)'],
  ['قد تذهب.', 'You could go. (possibility / permission)'],
  ['ينبغي أن تذهب.', 'You should go. (advice)']
], [
  ['"must" expresses:', ['strong obligation', 'weak possibility', 'permission'], 'strong obligation', 'إلزام قوي.'],
  ['"might" expresses:', ['weak possibility', 'strong obligation', 'advice'], 'weak possibility', 'احتمال ضعيف.'],
  ['"should" expresses:', ['advice', 'obligation', 'permission'], 'advice', 'نصيحة.'],
  ['"could" for permission is:', ['formal', 'informal', 'incorrect'], 'formal', 'أكثر رسمية.']
]),

L(13, 'التخفيف والتقوية (Hedging / Boosting)', [
  ['Hedge', 'يخفف'], ['Boost', 'يقوي'], ['Perhaps', 'ربما'], ['Possibly', 'ممكن'],
  ['It seems', 'يبدو'], ['It appears', 'يظهر'], ['Tend to', 'يميل إلى'], ['May well', 'قد جيداً'],
  ['Clearly', 'بوضوح'], ['Undoubtedly', 'بلا شك']
], [
  ['ربما يكون صحيحاً.', 'It may be true.'],
  ['يبدو أن القرار صحيح.', 'It seems that the decision is right.'],
  ['من الواضح أنه نجح.', 'Clearly, he succeeded.'],
  ['بلا شك هذا أفضل.', 'Undoubtedly, this is better.']
], [
  ['"it seems" is used for:', ['hedging', 'boosting', 'inversion'], 'hedging', 'تخفيف.'],
  ['"clearly" is used for:', ['boosting', 'hedging', 'emphasis'], 'boosting', 'تقوية.'],
  ['Hedging makes claims:', ['more cautious', 'stronger', 'more emotional'], 'more cautious', 'أكثر حذراً.'],
  ['"undoubtedly" means:', ['بلا شك', 'ربما', 'ممكن'], 'بلا شك', 'بلا شك.']
]),

L(14, 'أدوات الخطاب (Discourse Markers)', [
  ['Furthermore', 'علاوة على ذلك'], ['Nevertheless', 'ومع ذلك'], ['Consequently', 'وبالتالي'], ['Conversely', 'وعلى العكس'],
  ['Moreover', 'بالإضافة'], ['Thus', 'وهكذا'], ['In contrast', 'على النقيض'], ['By contrast', 'بالمقابل'],
  ['Accordingly', 'وبناءً عليه'], ['Similarly', 'بالمثل']
], [
  ['علاوة على ذلك، هو ذكي.', 'Furthermore, he is smart.'],
  ['ومع ذلك، لم يستسلم.', 'Nevertheless, he didn’t give up.'],
  ['وبالتالي، ألغيت الرحلة.', 'Consequently, the trip was cancelled.'],
  ['وعلى العكس، النتائج إيجابية.', 'Conversely, the results are positive.']
], [
  ['___ he is smart, he is hardworking.', ['Furthermore', 'Nevertheless', 'Conversely'], 'Furthermore', 'علاوة على ذلك.'],
  ['___ he didn’t give up.', ['Nevertheless', 'Furthermore', 'Thus'], 'Nevertheless', 'ومع ذلك.'],
  ['"consequently" means:', ['وبالتالي', 'بالإضافة', 'بالمثل'], 'وبالتالي', 'نتيجة.'],
  ['"conversely" means:', ['وعلى العكس', 'بالمناسبة', 'بالمثل'], 'وعلى العكس', 'عكس.']
]),

L(15, 'الشروط: بدائل متقدمة', [
  ['Unless', 'ما لم'], ['Provided that', 'بشرط أن'], ['As long as', 'طالما'], ['In the event of', 'في حال'],
  ['On condition that', 'بشرط أن'], ['Assuming that', 'بافتراض أن'], ['Suppose', 'لنفترض'], ['Otherwise', 'وإلا'],
  ['Or else', 'وإلا'], ['Even if', 'حتى لو']
], [
  ['سأذهب بشرط أن تأتي.', 'I will go provided that you come.'],
  ['في حال الطوارئ، اتصل.', 'In the event of an emergency, call.'],
  ['بافتراض أنك محق، ماذا بعد؟', 'Assuming that you are right, what next?'],
  ['حتى لو أمطرت، سأذهب.', 'Even if it rains, I will go.']
], [
  ['I will go ___ that you come.', ['provided', 'unless', 'even if'], 'provided', 'Provided that.'],
  ['___ the event of an emergency, call.', ['In', 'On', 'At'], 'In', 'In the event of.'],
  ['"assuming that" means:', ['بافتراض أن', 'بشرط', 'طالما'], 'بافتراض أن', 'افتراض.'],
  ['"even if" means:', ['حتى لو', 'إذا', 'لأن'], 'حتى لو', 'حتى لو.']
]),

L(16, 'الشروط المختلطة: متقدم', [
  ['Would have', 'كان سـ'], ['Had', 'كان قد'], ['Were', 'كان'], ['Mixed', 'مختلط'],
  ['Past → present', 'ماضٍ → حاضر'], ['Present → past', 'حاضر → ماضٍ'], ['Now', 'الآن'], ['Then', 'حينها'],
  ['Consequence', 'نتيجة'], ['Imagine', 'يتخيل']
], [
  ['لو درست بجد، لكنت الآن في الجامعة.', 'If I had studied hard, I would be at university now.'],
  ['لو كنت غنياً، لسافرت العام الماضي.', 'If I were rich, I would have travelled last year.'],
  ['لو لم تمطر أمس، لكنا ذهبنا.', 'If it hadn’t rained yesterday, we would have gone.'],
  ['لو كنت مكانك، لما فعلت ذلك.', 'If I were you, I wouldn’t have done that.']
], [
  ['If I had studied, I ___ be at university now.', ['would', 'will', 'am'], 'would', 'Mixed: past → present.'],
  ['If I were rich, I ___ have travelled.', ['would', 'will', 'am'], 'would', 'Mixed: present → past.'],
  ['Mixed conditional 1: past cause, present result uses:', ['would + V', 'would have + V3', 'will + V'], 'would + V', 'نتيجة حاضرة.'],
  ['Mixed conditional 2: present cause, past result uses:', ['would have + V3', 'would + V', 'will + V'], 'would have + V3', 'نتيجة ماضية.']
]),

L(17, 'الجمل الظرفية (Participle Clauses): متقدم', [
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
  ['Participle clauses replace:', ['time / cause clauses', 'noun clauses', 'questions'], 'time / cause clauses', 'جمل الزمن أو السبب.'],
  ['Negative participle:', ['not + V-ing', 'no + V-ing', 'don’t + V-ing'], 'not + V-ing', 'Not + V-ing.']
]),

L(18, 'الجمل الوصلية المختصرة', [
  ['Reduced relative', 'وصلية مختصرة'], ['Participle', 'اسم فاعل'], ['The man standing', 'الرجل الواقف'], ['The book written', 'الكتاب المكتوب'],
  ['Who is', 'الذي هو'], ['Which is', 'الذي هو'], ['Being', 'كونه'], ['Having been', 'بعد أن كان'],
  ['Appositive', 'بدل'], ['Non-restrictive', 'غير تحديدية']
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

L(19, 'الكلام المنقول: متقدم', [
  ['Admitted', 'اعترف'], ['Denied', 'أنكر'], ['Suggested', 'اقترح'], ['Insisted', 'أصر'],
  ['Complained', 'اشتكى'], ['Warned', 'حذر'], ['Threatened', 'هدد'], ['Refused', 'رفض'],
  ['Offered', 'عرض'], ['Promised', 'وعد']
], [
  ['اعترف بأنه ارتكب الخطأ.', 'He admitted making a mistake.'],
  ['أنكر أنه سرق المال.', 'He denied stealing the money.'],
  ['اقترح الذهاب إلى السينما.', 'He suggested going to the cinema.'],
  ['حذرني من الاقتراب.', 'He warned me not to go near.']
], [
  ['He admitted ___ a mistake.', ['making', 'make', 'to make'], 'making', 'Admit + V-ing.'],
  ['He denied ___ the money.', ['stealing', 'steal', 'to steal'], 'stealing', 'Deny + V-ing.'],
  ['"suggest" + V-ing means:', ['اقترح', 'رفض', 'أنكر'], 'اقترح', 'اقترح.'],
  ['"warned me not to go" means:', ['حذرني من الذهاب', 'طلب مني الذهاب', 'منعني'], 'حذرني من الذهاب', 'حذرني.']
]),

L(20, 'السجل والأسلوب (Register)', [
  ['Formal', 'رسمي'], ['Informal', 'غير رسمي'], ['Academic', 'أكاديمي'], ['Colloquial', 'عامي'],
  ['Neutral', 'محايد'], ['Register', 'سجل لغوي'], ['Appropriate', 'مناسب'], ['Context', 'سياق'],
  ['Tone', 'نبرة'], ['Style', 'أسلوب']
], [
  ['الكتابة الأكاديمية تتطلب أسلوباً رسمياً.', 'Academic writing requires a formal register.'],
  ['اللغة العامية غير مناسبة في المقال الأكاديمي.', 'Colloquial language is inappropriate in an academic essay.'],
  ['النبرة الرسمية مهمة في المراسلات.', 'A formal tone is important in correspondence.'],
  ['السياق يحدد السجل.', 'Context determines register.']
], [
  ['Academic writing requires a ___ register.', ['formal', 'informal', 'colloquial'], 'formal', 'رسمي.'],
  ['___ language is inappropriate in essays.', ['Colloquial', 'Formal', 'Neutral'], 'Colloquial', 'عامي.'],
  ['Register is determined by:', ['context', 'grammar', 'spelling'], 'context', 'السياق.'],
  ['"neutral" register is:', ['محايد', 'رسمي', 'عامي'], 'محايد', 'محايد.']
])

);

/* ===== الدروس 21 - 70: مفردات متقدمة ===== */
window.LESSONS_C1.push(

L(21, 'السياسة والحكم', [
  ['Governance', 'حكم'], ['Legislature', 'سلطة تشريعية'], ['Executive', 'سلطة تنفيذية'], ['Judiciary', 'سلطة قضائية'],
  ['Constituency', 'دائرة انتخابية'], ['Mandate', 'تفويض'], ['Coalition', 'تحالف'], ['Opposition', 'معارضة'],
  ['Accountability', 'مساءلة'], ['Transparency', 'شفافية']
], [
  ['الحكم الرشيد أساسي.', 'Good governance is essential.'],
  ['السلطة التشريعية تسن القوانين.', 'The legislature enacts laws.'],
  ['المعارضة تطالب بالشفافية.', 'The opposition demands transparency.'],
  ['التفويض الانتخابي واضح.', 'The electoral mandate is clear.']
], [
  ['Good ___ is essential.', ['governance', 'legislature', 'mandate'], 'governance', 'حكم.'],
  ['The ___ enacts laws.', ['legislature', 'executive', 'judiciary'], 'legislature', 'تشريعية.'],
  ['"accountability" means:', ['مساءلة', 'شفافية', 'تفويض'], 'مساءلة', 'مساءلة.'],
  ['"coalition" means:', ['تحالف', 'معارضة', 'تفويض'], 'تحالف', 'تحالف.']
]),

L(22, 'الديمقراطية والمجتمع المدني', [
  ['Democracy', 'ديمقراطية'], ['Civil society', 'مجتمع مدني'], ['Pluralism', 'تعددية'], ['Civic', 'مدني'],
  ['Participation', 'مشاركة'], ['Advocacy', 'مناصرة'], ['Grassroots', 'قاعدي'], ['Activism', 'نشاط'],
  ['Empowerment', 'تمكين'], ['Inclusion', 'شمول']
], [
  ['المجتمع المدني أساس الديمقراطية.', 'Civil society is the foundation of democracy.'],
  ['المشاركة المدنية مهمة.', 'Civic participation is important.'],
  ['المناصرة تدعم الحقوق.', 'Advocacy supports rights.'],
  ['حركات القاعدة تعبر عن المطالب.', 'Grassroots movements express demands.']
], [
  ['___ is the foundation of democracy.', ['Civil society', 'Pluralism', 'Activism'], 'Civil society', 'المجتمع المدني.'],
  ['___ supports rights.', ['Advocacy', 'Participation', 'Civic'], 'Advocacy', 'المناصرة.'],
  ['"grassroots" means:', ['قاعدي', 'مدني', 'رسمي'], 'قاعدي', 'قاعدي.'],
  ['"inclusion" means:', ['شمول', 'تعددية', 'تمكين'], 'شمول', 'شمول.']
]),

L(23, 'العلاقات الدولية', [
  ['Diplomacy', 'دبلوماسية'], ['Sovereignty', 'سيادة'], ['Multilateralism', 'تعددية الأطراف'], ['Bilateral', 'ثنائي'],
  ['Treaty', 'معاهدة'], ['Sanction', 'عقوبة'], ['Alliance', 'تحالف'], ['Mediation', 'وساطة'],
  ['Negotiation', 'مفاوضات'], ['Summit', 'قمة']
], [
  ['الدبلوماسية ضرورية.', 'Diplomacy is essential.'],
  ['السيادة مبدأ أساسي.', 'Sovereignty is a fundamental principle.'],
  ['الوساطة حلّت النزاع.', 'Mediation resolved the conflict.'],
  ['القمة انعقدت أمس.', 'The summit was held yesterday.']
], [
  ['When two states resolve a dispute through dialogue rather than force, they rely on ___.', ['Diplomacy', 'Sovereignty', 'Summit'], 'Diplomacy', 'دبلوماسية.'],
  ['___ is a fundamental principle.', ['Sovereignty', 'Treaty', 'Alliance'], 'Sovereignty', 'سيادة.'],
  ['"multilateralism" means:', ['تعددية الأطراف', 'ثنائي', 'تحالف'], 'تعددية الأطراف', 'تعددية الأطراف.'],
  ['"sanction" means:', ['عقوبة', 'معاهدة', 'قمة'], 'عقوبة', 'عقوبة.']
]),

L(24, 'الصراع والحرب', [
  ['Conflict', 'صراع'], ['Ceasefire', 'وقف إطلاق النار'], ['Negotiation', 'مفاوضات'], ['Escalation', 'تصعيد'],
  ['Humanitarian', 'إنساني'], ['Refugee', 'لاجئ'], ['Casualty', 'إصابة/وفاة'], ['Displacement', 'نزوح'],
  ['Reconciliation', 'مصالحة'], ['Peacekeeping', 'حفظ السلام']
], [
  ['أعلن وقف إطلاق النار.', 'A ceasefire was declared.'],
  ['التصعيد خطير.', 'Escalation is dangerous.'],
  ['الأزمة الإنسانية حادة.', 'The humanitarian crisis is severe.'],
  ['المصالحة صعبة.', 'Reconciliation is difficult.']
], [
  ['A ___ was declared.', ['ceasefire', 'conflict', 'escalation'], 'ceasefire', 'وقف إطلاق النار.'],
  ['The ___ crisis is severe.', ['humanitarian', 'ceasefire', 'reconciliation'], 'humanitarian', 'إنساني.'],
  ['"displacement" means:', ['نزوح', 'تصعيد', 'مصالحة'], 'نزوح', 'نزوح.'],
  ['"peacekeeping" means:', ['حفظ السلام', 'صراع', 'تصعيد'], 'حفظ السلام', 'حفظ السلام.']
]),

L(25, 'القانون والعدالة', [
  ['Legislation', 'تشريع'], ['Jurisdiction', 'اختصاص قضائي'], ['Verdict', 'حكم'], ['Appeal', 'استئناف'],
  ['Testimony', 'شهادة'], ['Prosecution', 'نيابة'], ['Defence', 'دفاع'], ['Acquittal', 'تبرئة'],
  ['Conviction', 'إدانة'], ['Sentencing', 'إصدار حكم']
], [
  ['التشريع الجديد صارم.', 'The new legislation is strict.'],
  ['الحكم كان بالإدانة.', 'The verdict was a conviction.'],
  ['النيابة قدمت الأدلة.', 'The prosecution presented evidence.'],
  ['استأنف الحكم.', 'He appealed the verdict.']
], [
  ['The new ___ is strict.', ['legislation', 'verdict', 'appeal'], 'legislation', 'تشريع.'],
  ['The ___ presented evidence.', ['prosecution', 'defence', 'acquittal'], 'prosecution', 'نيابة.'],
  ['"acquittal" means:', ['تبرئة', 'إدانة', 'استئناف'], 'تبرئة', 'تبرئة.'],
  ['"jurisdiction" means:', ['اختصاص قضائي', 'حكم', 'شهادة'], 'اختصاص قضائي', 'اختصاص.']
]),

L(26, 'حقوق الإنسان', [
  ['Universal', 'عالمي'], ['Inalienable', 'غير قابل للتصرف'], ['Dignity', 'كرامة'], ['Equality', 'مساواة'],
  ['Discrimination', 'تمييز'], ['Persecution', 'اضطهاد'], ['Asylum', 'لجوء'], ['Advocacy', 'مناصرة'],
  ['Accountability', 'مساءلة'], ['Ratification', 'تصديق']
], [
  ['الحقوق عالمية.', 'Rights are universal.'],
  ['الكرامة حق أساسي.', 'Dignity is a fundamental right.'],
  ['التمييز غير مقبول.', 'Discrimination is unacceptable.'],
  ['اللجوء حق قانوني.', 'Asylum is a legal right.']
], [
  ['Rights are ___.', ['universal', 'local', 'temporary'], 'universal', 'عالمي.'],
  ['___ is a fundamental right.', ['Dignity', 'Persecution', 'Discrimination'], 'Dignity', 'كرامة.'],
  ['"inalienable" means:', ['غير قابل للتصرف', 'عالمي', 'قانوني'], 'غير قابل للتصرف', 'غير قابل للتصرف.'],
  ['"ratification" means:', ['تصديق', 'مناصرة', 'مساءلة'], 'تصديق', 'تصديق.']
]),

L(27, 'الأخلاق والقيم', [
  ['Ethics', 'أخلاق'], ['Morality', 'أخلاقيات'], ['Integrity', 'استقامة'], ['Virtue', 'فضيلة'],
  ['Principle', 'مبدأ'], ['Dilemma', 'معضلة'], ['Conscience', 'ضمير'], ['Accountability', 'مساءلة'],
  ['Honesty', 'أمانة'], ['Justice', 'عدالة']
], [
  ['النزاهة مهمة.', 'Integrity is important.'],
  ['أواجه معضلة أخلاقية.', 'I face a moral dilemma.'],
  ['الضمير يرشدنا.', 'Conscience guides us.'],
  ['العدالة أساس.', 'Justice is fundamental.']
], [
  ['A public official who refuses bribes and acts consistently with ethical principles demonstrates ___.', ['Integrity', 'Dilemma', 'Conscience'], 'Integrity', 'نزاهة.'],
  ['I face a moral ___.', ['dilemma', 'principle', 'justice'], 'dilemma', 'معضلة.'],
  ['"virtue" means:', ['فضيلة', 'عدالة', 'مبدأ'], 'فضيلة', 'فضيلة.'],
  ['"conscience" means:', ['ضمير', 'نزاهة', 'عدالة'], 'ضمير', 'ضمير.']
]),

L(28, 'الفلسفة', [
  ['Epistemology', 'نظرية المعرفة'], ['Ontology', 'الوجودية'], ['Ethics', 'أخلاق'], ['Logic', 'منطق'],
  ['Metaphysics', 'ميتافيزيقا'], ['Rationalism', 'عقلانية'], ['Empiricism', 'تجريبية'], ['Existentialism', 'وجودية'],
  ['Phenomenology', 'ظاهراتية'], ['Dialectic', 'جدلية']
], [
  ['نظرية المعرفة تدرس المعرفة.', 'Epistemology studies knowledge.'],
  ['المنطق أساس التفكير.', 'Logic is the basis of reasoning.'],
  ['الجدلية طريقة فلسفية.', 'Dialectic is a philosophical method.'],
  ['الوجودية تؤكد الحرية.', 'Existentialism emphasises freedom.']
], [
  ['___ studies knowledge.', ['Epistemology', 'Logic', 'Ethics'], 'Epistemology', 'نظرية المعرفة.'],
  ['___ is the basis of reasoning.', ['Logic', 'Ontology', 'Ethics'], 'Logic', 'منطق.'],
  ['"empiricism" means:', ['تجريبية', 'عقلانية', 'جدلية'], 'تجريبية', 'تجريبية.'],
  ['"dialectic" means:', ['جدلية', 'منطق', 'ميتافيزيقا'], 'جدلية', 'جدلية.']
]),

L(29, 'الدين والمعتقد', [
  ['Theology', 'لاهوت'], ['Doctrine', 'عقيدة'], ['Ritual', 'طقس'], ['Secular', 'علماني'],
  ['Spirituality', 'روحانية'], ['Faith', 'إيمان'], ['Sacred', 'مقدس'], ['Profane', 'دنيوي'],
  ['Pilgrimage', 'حج'], ['Denomination', 'طائفة']
], [
  ['اللاهوت يدرس الدين.', 'Theology studies religion.'],
  ['الروحانية مهمة.', 'Spirituality is important.'],
  ['الإيمان شخصي.', 'Faith is personal.'],
  ['الحج طقس ديني.', 'Pilgrimage is a religious ritual.']
], [
  ['___ studies religion.', ['Theology', 'Doctrine', 'Ritual'], 'Theology', 'لاهوت.'],
  ['___ is personal.', ['Faith', 'Ritual', 'Sacred'], 'Faith', 'إيمان.'],
  ['"secular" means:', ['علماني', 'مقدس', 'ديني'], 'علماني', 'علماني.'],
  ['"sacred" means:', ['مقدس', 'دنيوي', 'طقس'], 'مقدس', 'مقدس.']
]),

L(30, 'الاقتصاد', [
  ['Macroeconomics', 'اقتصاد كلي'], ['Microeconomics', 'اقتصاد جزئي'], ['Inflation', 'تضخم'], ['Recession', 'كساد'],
  ['GDP', 'ناتج محلي'], ['Fiscal', 'مالي'], ['Monetary', 'نقدي'], ['Deficit', 'عجز'],
  ['Subsidy', 'دعم'], ['Tariff', 'رسوم جمركية']
], [
  ['التضخم مرتفع.', 'Inflation is high.'],
  ['الاقتصاد في كساد.', 'The economy is in recession.'],
  ['السياسة المالية مهمة.', 'Fiscal policy is important.'],
  ['العجز يتزايد.', 'The deficit is increasing.']
], [
  ['If consumer prices rise sharply across the economy, the rate of ___ may be high.', ['Inflation', 'Deficit', 'Subsidy'], 'Inflation', 'تضخم.'],
  ['___ policy is important.', ['Fiscal', 'Monetary', 'Subsidy'], 'Fiscal', 'مالي.'],
  ['"recession" means:', ['كساد', 'تضخم', 'عجز'], 'كساد', 'كساد.'],
  ['"tariff" means:', ['رسوم جمركية', 'دعم', 'عجز'], 'رسوم جمركية', 'رسوم.']
]),

L(31, 'المال والاستثمار', [
  ['Portfolio', 'محفظة'], ['Asset', 'أصل'], ['Liability', 'خصم'], ['Dividend', 'أرباح'],
  ['Bond', 'سند'], ['Equity', 'حقوق ملكية'], ['Liquidity', 'سيولة'], ['Volatility', 'تقلب'],
  ['Diversification', 'تنويع'], ['Speculation', 'مضاربة']
], [
  ['المحفظة متنوعة.', 'The portfolio is diversified.'],
  ['السيولة مهمة.', 'Liquidity is important.'],
  ['التقلب مرتفع.', 'Volatility is high.'],
  ['التنويع يقلل المخاطر.', 'Diversification reduces risk.']
], [
  ['An investor who holds shares, bonds and property owns a diversified ___.', ['portfolio', 'bond', 'dividend'], 'portfolio', 'محفظة.'],
  ['___ reduces risk.', ['Diversification', 'Speculation', 'Volatility'], 'Diversification', 'تنويع.'],
  ['"liquidity" means:', ['سيولة', 'تقلب', 'أصل'], 'سيولة', 'سيولة.'],
  ['"equity" means:', ['حقوق ملكية', 'سند', 'أرباح'], 'حقوق ملكية', 'حقوق ملكية.']
]),

L(32, 'استراتيجية الأعمال', [
  ['Competitive advantage', 'ميزة تنافسية'], ['Market share', 'حصة سوقية'], ['Stakeholder', 'صاحب مصلحة'],
  ['Synergy', 'تآزر'], ['Benchmark', 'معيار مرجعي'], ['Outsource', 'يستعين بمصادر خارجية'],
  ['Diversify', 'ينوع'], ['Scalability', 'قابلية التوسع'], ['Sustainability', 'استدامة'], ['Innovation', 'ابتكار']
], [
  ['الميزة التنافسية أساسية.', 'Competitive advantage is essential.'],
  ['الحصة السوقية تزداد.', 'Market share is increasing.'],
  ['التآزر يخلق قيمة.', 'Synergy creates value.'],
  ['الاستدامة أولوية.', 'Sustainability is a priority.']
], [
  ['___ advantage is essential.', ['Competitive', 'Market', 'Stakeholder'], 'Competitive', 'تنافسية.'],
  ['After winning new customers, the firm gains a larger ___ of total industry sales.', ['Market share', 'Benchmark', 'Scalability'], 'Market share', 'حصة سوقية.'],
  ['"synergy" means:', ['تآزر', 'تنويع', 'ابتكار'], 'تآزر', 'تآزر.'],
  ['"scalability" means:', ['قابلية التوسع', 'استدامة', 'تنويع'], 'قابلية التوسع', 'قابلية التوسع.']
]),

L(33, 'ريادة الأعمال', [
  ['Entrepreneur', 'رائد أعمال'], ['Venture', 'مشروع'], ['Pitch', 'عرض'], ['Funding', 'تمويل'],
  ['Incubator', 'حاضنة'], ['Accelerator', 'مسرع'], ['Scalability', 'قابلية التوسع'], ['Pivot', 'تحول'],
  ['Valuation', 'تقييم'], ['Exit', 'خروج']
], [
  ['رائد الأعمال يبدأ مشروعاً.', 'The entrepreneur starts a venture.'],
  ['الحاضنة تدعم الشركات الناشئة.', 'The incubator supports startups.'],
  ['التقييم مرتفع.', 'The valuation is high.'],
  ['الخروج الاستراتيجي مهم.', 'Strategic exit is important.']
], [
  ['The ___ starts a venture.', ['entrepreneur', 'incubator', 'exit'], 'entrepreneur', 'رائد أعمال.'],
  ['The ___ supports startups.', ['incubator', 'pitch', 'exit'], 'incubator', 'حاضنة.'],
  ['"pivot" means:', ['تحول', 'تقييم', 'خروج'], 'تحول', 'تحول.'],
  ['"valuation" means:', ['تقييم', 'تمويل', 'خروج'], 'تقييم', 'تقييم.']
]),

L(34, 'التسويق والعلامة التجارية', [
  ['Brand equity', 'قيمة العلامة'], ['Positioning', 'تموضع'], ['Segmentation', 'تجزئة'], ['Targeting', 'استهداف'],
  ['Campaign', 'حملة'], ['Outreach', 'تواصل'], ['Engagement', 'تفاعل'], ['Loyalty', 'ولاء'],
  ['Differentiation', 'تمييز'], ['Perception', 'إدراك']
], [
  ['قيمة العلامة مرتفعة.', 'Brand equity is high.'],
  ['التموضع واضح.', 'Positioning is clear.'],
  ['الحملة ناجحة.', 'The campaign is successful.'],
  ['الولاء مهم.', 'Loyalty is important.']
], [
  ['___ equity is high.', ['Brand', 'Campaign', 'Outreach'], 'Brand', 'العلامة.'],
  ['___ is clear.', ['Positioning', 'Loyalty', 'Engagement'], 'Positioning', 'تموضع.'],
  ['"segmentation" means:', ['تجزئة', 'استهداف', 'تفاعل'], 'تجزئة', 'تجزئة.'],
  ['"differentiation" means:', ['تمييز', 'تفاعل', 'ولاء'], 'تمييز', 'تمييز.']
]),

L(35, 'الاستهلاكية', [
  ['Consumerism', 'استهلاكية'], ['Materialism', 'مادية'], ['Disposable', 'قابل للتخلص'], ['Sustainability', 'استدامة'],
  ['Ethical', 'أخلاقي'], ['Fair trade', 'تجارة عادلة'], ['Overconsumption', 'استهلاك مفرط'], ['Minimalism', 'بساطة'],
  ['Frugality', 'اقتصاد'], ['Wasteful', 'مهدر']
], [
  ['الاستهلاكية تزداد.', 'Consumerism is increasing.'],
  ['المادية مشكلة.', 'Materialism is a problem.'],
  ['الاستهلاك المفرط مضر.', 'Overconsumption is harmful.'],
  ['البساطة نمط حياة.', 'Minimalism is a lifestyle.']
], [
  ['The belief that buying more goods brings personal fulfilment is known as ___.', ['Consumerism', 'Minimalism', 'Frugality'], 'Consumerism', 'استهلاكية.'],
  ['___ is harmful.', ['Overconsumption', 'Sustainability', 'Fair trade'], 'Overconsumption', 'استهلاك مفرط.'],
  ['"frugality" means:', ['اقتصاد', 'بساطة', 'مادية'], 'اقتصاد', 'اقتصاد.'],
  ['"disposable" means:', ['قابل للتخلص', 'مستدام', 'أخلاقي'], 'قابل للتخلص', 'قابل للتخلص.']
]),

L(36, 'العمل والعمالة', [
  ['Labour', 'عمل'], ['Workforce', 'قوى عاملة'], ['Employment', 'توظيف'], ['Unemployment', 'بطالة'],
  ['Wage', 'أجر'], ['Salary', 'راتب'], ['Benefits', 'مزايا'], ['Union', 'نقابة'],
  ['Collective bargaining', 'تفاوض جماعي'], ['Productivity', 'إنتاجية']
], [
  ['القوى العاملة ماهرة.', 'The workforce is skilled.'],
  ['البطالة تزداد.', 'Unemployment is rising.'],
  ['النقابة تفاوض.', 'The union negotiates.'],
  ['الإنتاجية ترتفع.', 'Productivity is increasing.']
], [
  ['Employers invest in training to ensure that their ___ has the skills the industry needs.', ['workforce', 'wage', 'union'], 'workforce', 'قوى عاملة.'],
  ['___ is rising.', ['Unemployment', 'Productivity', 'Wage'], 'Unemployment', 'بطالة.'],
  ['"collective bargaining" means:', ['تفاوض جماعي', 'إنتاجية', 'نقابة'], 'تفاوض جماعي', 'تفاوض جماعي.'],
  ['"productivity" means:', ['إنتاجية', 'أجر', 'مزايا'], 'إنتاجية', 'إنتاجية.']
]),

L(37, 'التطوير المهني', [
  ['Career path', 'مسار مهني'], ['Mentorship', 'توجيه'], ['Networking', 'شبكات'], ['Upskilling', 'رفع المهارات'],
  ['Reskilling', 'إعادة تدريب'], ['Continuing education', 'تعليم مستمر'], ['Certification', 'شهادة'], ['Expertise', 'خبرة'],
  ['Competence', 'كفاءة'], ['Proficiency', 'إتقان']
], [
  ['المسار المهني واضح.', 'The career path is clear.'],
  ['الإرشاد مهم.', 'Mentorship is important.'],
  ['التعليم المستمر ضروري.', 'Continuing education is essential.'],
  ['الإتقان يأتي بالممارسة.', 'Proficiency comes with practice.']
], [
  ['The ___ path is clear.', ['career', 'networking', 'certification'], 'career', 'مهني.'],
  ['A junior employee receives guidance from an experienced colleague through ___.', ['Mentorship', 'Certification', 'Expertise'], 'Mentorship', 'إرشاد.'],
  ['"upskilling" means:', ['رفع المهارات', 'إعادة تدريب', 'شهادة'], 'رفع المهارات', 'رفع المهارات.'],
  ['"proficiency" means:', ['إتقان', 'كفاءة', 'خبرة'], 'إتقان', 'إتقان.']
]),

L(38, 'الأنظمة التعليمية', [
  ['Curriculum', 'منهج'], ['Pedagogy', 'تربية'], ['Assessment', 'تقييم'], ['Literacy', 'معرفة القراءة'],
  ['Numeracy', 'معرفة الحساب'], ['Inclusion', 'شمول'], ['Equity', 'إنصاف'], ['Accountability', 'مساءلة'],
  ['Standardised', 'موحد'], ['Outcome', 'نتيجة']
], [
  ['المنهج محدث.', 'The curriculum is updated.'],
  ['التربية مهمة.', 'Pedagogy is important.'],
  ['الشمول أولوية.', 'Inclusion is a priority.'],
  ['الإنصاف هدف.', 'Equity is a goal.']
], [
  ['The school redesigned its ___ to include digital literacy and critical thinking.', ['curriculum', 'pedagogy', 'outcome'], 'curriculum', 'منهج.'],
  ['___ is a priority.', ['Inclusion', 'Equity', 'Literacy'], 'Inclusion', 'شمول.'],
  ['"pedagogy" means:', ['تربية', 'منهج', 'تقييم'], 'تربية', 'تربية.'],
  ['"numeracy" means:', ['معرفة الحساب', 'القراءة', 'الكتابة'], 'معرفة الحساب', 'الحساب.']
]),

L(39, 'التعلم والتعليم', [
  ['Acquisition', 'اكتساب'], ['Retention', 'استرجاع'], ['Metacognition', 'ما وراء المعرفة'], ['Scaffolding', 'سقالات تعليمية'],
  ['Differentiation', 'تفريد'], ['Formative', 'تكويني'], ['Summative', 'ختامي'], ['Engagement', 'تفاعل'],
  ['Motivation', 'دافع'], ['Autonomy', 'استقلالية']
], [
  ['اكتساب اللغة مهم.', 'Language acquisition is important.'],
  ['الاسترجاع يعتمد على الممارسة.', 'Retention depends on practice.'],
  ['الاستقلالية هدف تربوي.', 'Autonomy is an educational goal.'],
  ['الدافع أساسي.', 'Motivation is essential.']
], [
  ['Language ___ is important.', ['acquisition', 'retention', 'autonomy'], 'acquisition', 'اكتساب.'],
  ['Learners often make faster progress when their intrinsic ___ is supported.', ['Motivation', 'Scaffolding', 'Differentiation'], 'Motivation', 'دافع.'],
  ['"metacognition" means:', ['ما وراء المعرفة', 'اكتساب', 'تفاعل'], 'ما وراء المعرفة', 'ما وراء المعرفة.'],
  ['"autonomy" means:', ['استقلالية', 'تفاعل', 'دافع'], 'استقلالية', 'استقلالية.']
]),

L(40, 'البحث العلمي', [
  ['Hypothesis', 'فرضية'], ['Methodology', 'منهجية'], ['Empirical', 'تجريبي'], ['Peer review', 'مراجعة الأقران'],
  ['Replication', 'تكرار'], ['Validity', 'صلاحية'], ['Reliability', 'موثوقية'], ['Bias', 'تحيز'],
  ['Significance', 'دلالة'], ['Generalisation', 'تعميم']
], [
  ['الفرضية قابلة للاختبار.', 'The hypothesis is testable.'],
  ['المنهجية دقيقة.', 'The methodology is rigorous.'],
  ['الصلاحية مهمة.', 'Validity is important.'],
  ['الموثوقية أساسية.', 'Reliability is essential.']
], [
  ['Researchers formulate a ___ that can be tested through observation or experiment.', ['hypothesis', 'replication', 'bias'], 'hypothesis', 'فرضية.'],
  ['The study\'s conclusions are trustworthy only if the measures have sufficient ___.', ['Validity', 'Replication', 'Significance'], 'Validity', 'صلاحية.'],
  ['"empirical" means:', ['تجريبي', 'نظري', 'منهجي'], 'تجريبي', 'تجريبي.'],
  ['"bias" means:', ['تحيز', 'دلالة', 'تعميم'], 'تحيز', 'تحيز.']
]),

L(41, 'العلوم والاكتشاف', [
  ['Discovery', 'اكتشاف'], ['Innovation', 'ابتكار'], ['Breakthrough', 'اختراق'], ['Paradigm', 'نموذج'],
  ['Hypothesis', 'فرضية'], ['Theory', 'نظرية'], ['Law', 'قانون'], ['Empirical', 'تجريبي'],
  ['Experiment', 'تجربة'], ['Observation', 'ملاحظة']
], [
  ['الاكتشاف مذهل.', 'The discovery is amazing.'],
  ['الاختراق العلمي مهم.', 'The scientific breakthrough is significant.'],
  ['النظرية مثبتة.', 'The theory is proven.'],
  ['التجربة ناجحة.', 'The experiment is successful.']
], [
  ['The laboratory\'s unexpected ___ challenged an established scientific assumption.', ['discovery', 'paradigm', 'observation'], 'discovery', 'اكتشاف.'],
  ['The team repeated the ___ under controlled conditions to check the result.', ['experiment', 'theory', 'law'], 'experiment', 'تجربة.'],
  ['"paradigm" means:', ['نموذج', 'نظرية', 'قانون'], 'نموذج', 'نموذج.'],
  ['In a laboratory report, "empirical" refers to:', ['تجريبي', 'نظري', 'ملاحظة'], 'تجريبي', 'تجريبي.']
]),

L(42, 'التكنولوجيا والابتكار', [
  ['Innovation', 'ابتكار'], ['Disruption', 'إرباك'], ['Automation', 'أتمتة'], ['Algorithm', 'خوارزمية'],
  ['Scalability', 'قابلية التوسع'], ['Interoperability', 'قابلية التشغيل'], ['Cybersecurity', 'أمن سيبراني'],
  ['Encryption', 'تشفير'], ['Prototype', 'نموذج'], ['Iteration', 'تكرار تحسين']
], [
  ['الابتكار يعطل الأسواق.', 'Innovation disrupts markets.'],
  ['الأتمتة توفر الوقت.', 'Automation saves time.'],
  ['التشفير مهم.', 'Encryption is important.'],
  ['التكرار يحسن المنتج.', 'Iteration improves the product.']
], [
  ['___ disrupts markets.', ['Innovation', 'Iteration', 'Prototype'], 'Innovation', 'ابتكار.'],
  ['Sensitive messages remain unreadable to outsiders when strong ___ is applied.', ['Encryption', 'Disruption', 'Automation'], 'Encryption', 'تشفير.'],
  ['"interoperability" means:', ['قابلية التشغيل', 'أتمتة', 'تشفير'], 'قابلية التشغيل', 'قابلية التشغيل.'],
  ['"disruption" means:', ['إرباك', 'ابتكار', 'تكرار'], 'إرباك', 'إرباك.']
]),

L(43, 'الذكاء الاصطناعي وأخلاقياته', [
  ['Artificial intelligence', 'ذكاء اصطناعي'], ['Machine learning', 'تعلم آلي'], ['Algorithmic bias', 'تحيز خوارزمي'],
  ['Transparency', 'شفافية'], ['Accountability', 'مساءلة'], ['Autonomy', 'استقلالية'], ['Surveillance', 'مراقبة'],
  ['Privacy', 'خصوصية'], ['Ethics', 'أخلاق'], ['Regulation', 'تنظيم']
], [
  ['الذكاء الاصطناعي يتطور.', 'AI is developing.'],
  ['التحيز الخوارزمي مشكلة.', 'Algorithmic bias is a problem.'],
  ['الشفافية ضرورية.', 'Transparency is essential.'],
  ['التنظيم مطلوب.', 'Regulation is required.']
], [
  ['A hiring system that disadvantages applicants from one group may reflect ___.', ['Algorithmic bias', 'Transparency', 'Autonomy'], 'Algorithmic bias', 'تحيز خوارزمي.'],
  ['___ is required.', ['Regulation', 'Surveillance', 'Privacy'], 'Regulation', 'تنظيم.'],
  ['In public governance, “accountability” means:', ['مساءلة', 'شفافية', 'تنظيم'], 'مساءلة', 'مساءلة.'],
  ['"surveillance" means:', ['مراقبة', 'خصوصية', 'أخلاق'], 'مراقبة', 'مراقبة.']
]),

L(44, 'البيانات والخصوصية', [
  ['Data', 'بيانات'], ['Privacy', 'خصوصية'], ['Consent', 'موافقة'], ['Anonymity', 'إخفاء هوية'],
  ['Surveillance', 'مراقبة'], ['Encryption', 'تشفير'], ['Breach', 'اختراق'], ['Regulation', 'تنظيم'],
  ['Transparency', 'شفافية'], ['Accountability', 'مساءلة']
], [
  ['الخصوصية مهمة.', 'Privacy is important.'],
  ['الموافقة ضرورية.', 'Consent is essential.'],
  ['الاختراق خطير.', 'The breach is serious.'],
  ['الرقابة المستقلة مطلوبة.', 'Independent oversight is required.']
], [
  ['The platform collects location data, raising concerns about personal ___.', ['Privacy', 'Consent', 'Surveillance'], 'Privacy', 'خصوصية.'],
  ['A researcher must obtain informed ___ before collecting participants\' personal data.', ['Consent', 'Data', 'Breach'], 'Consent', 'موافقة.'],
  ['"anonymity" means:', ['إخفاء هوية', 'خصوصية', 'اختراق'], 'إخفاء هوية', 'إخفاء هوية.'],
  ['"breach" means:', ['اختراق', 'تشفير', 'تنظيم'], 'اختراق', 'اختراق.']
]),

L(45, 'الأمن السيبراني', [
  ['Cybersecurity', 'أمن سيبراني'], ['Firewall', 'جدار حماية'], ['Encryption', 'تشفير'], ['Malware', 'برمجيات خبيثة'],
  ['Phishing', 'تصيد'], ['Breach', 'اختراق'], ['Vulnerability', 'ثغرة'], ['Authentication', 'مصادقة'],
  ['Threat', 'تهديد'], ['Resilience', 'مرونة']
], [
  ['الأمن السيبراني أولوية.', 'Cybersecurity is a priority.'],
  ['التشفير ضروري.', 'Encryption is essential.'],
  ['الثغرة خطيرة.', 'The vulnerability is serious.'],
  ['التهديدات تتزايد.', 'Threats are increasing.']
], [
  ['In an inclusive school, ___ is a priority.', ['Cybersecurity', 'Malware', 'Phishing'], 'Cybersecurity', 'أمن سيبراني.'],
  ['Banks use end-to-end ___ to protect confidential customer transactions.', ['Encryption', 'Phishing', 'Threat'], 'Encryption', 'تشفير.'],
  ['"vulnerability" means:', ['ثغرة', 'تهديد', 'اختراق'], 'ثغرة', 'ثغرة.'],
  ['"phishing" means:', ['تصيد', 'تشفير', 'مصادقة'], 'تصيد', 'تصيد.']
]),

L(46, 'الإعلام والصحافة', [
  ['Journalism', 'صحافة'], ['Objectivity', 'موضوعية'], ['Bias', 'تحيز'], ['Censorship', 'رقابة'],
  ['Propaganda', 'دعاية'], ['Editorial', 'مقال افتتاحي'], ['Headline', 'عنوان'], ['Source', 'مصدر'],
  ['Verification', 'تحقق'], ['Credibility', 'مصداقية']
], [
  ['الصحافة مهمة.', 'Journalism is important.'],
  ['الموضوعية أساسية.', 'Objectivity is essential.'],
  ['الرقابة خطيرة.', 'Censorship is dangerous.'],
  ['المصداقية مهمة.', 'Credibility is important.']
], [
  ['Independent ___ helps the public understand events and hold institutions accountable.', ['Journalism', 'Bias', 'Censorship'], 'Journalism', 'صحافة.'],
  ['A reporter checks multiple sources to maintain ___ in a contested story.', ['Objectivity', 'Propaganda', 'Headline'], 'Objectivity', 'موضوعية.'],
  ['"verification" means:', ['تحقق', 'مصداقية', 'مصدر'], 'تحقق', 'تحقق.'],
  ['"credibility" means:', ['مصداقية', 'موضوعية', 'رقابة'], 'مصداقية', 'مصداقية.']
]),

L(47, 'الإعلام المضلل', [
  ['Disinformation', 'تضليل'], ['Misinformation', 'معلومات خاطئة'], ['Propaganda', 'دعاية'], ['Fake news', 'أخبار كاذبة'],
  ['Manipulation', 'تلاعب'], ['Bias', 'تحيز'], ['Echo chamber', 'غرفة صدى'], ['Filter bubble', 'فقاعة فلترة'],
  ['Fact-checking', 'تحقق'], ['Media literacy', 'معرفة إعلامية']
], [
  ['التضليل مشكلة.', 'Disinformation is a problem.'],
  ['الدعاية خطيرة.', 'Propaganda is dangerous.'],
  ['التلاعب يزعزع الثقة.', 'Manipulation undermines trust.'],
  ['التحقق مهم.', 'Fact-checking is important.']
], [
  ['Fabricated content deliberately spread to mislead the public is called ___.', ['Disinformation', 'Bias', 'Echo chamber'], 'Disinformation', 'تضليل.'],
  ['Before sharing a viral claim, readers should practise ___ by checking reliable sources.', ['Fact-checking', 'Propaganda', 'Manipulation'], 'Fact-checking', 'تحقق.'],
  ['"misinformation" means:', ['معلومات خاطئة', 'تضليل متعمد', 'دعاية'], 'معلومات خاطئة', 'معلومات خاطئة.'],
  ['"filter bubble" means:', ['فقاعة فلترة', 'غرفة صدى', 'دعاية'], 'فقاعة فلترة', 'فقاعة فلترة.']
]),

L(48, 'وسائل التواصل الاجتماعي', [
  ['Platform', 'منصة'], ['Engagement', 'تفاعل'], ['Viral', 'فيروسي'], ['Influencer', 'مؤثر'],
  ['Echo chamber', 'غرفة صدى'], ['Filter bubble', 'فقاعة فلترة'], ['Anonymity', 'إخفاء هوية'], ['Trolling', 'تصيد'],
  ['Content moderation', 'إدارة محتوى'], ['Algorithm', 'خوارزمية']
], [
  ['التفاعل عالٍ.', 'Engagement is high.'],
  ['الفيديو أصبح فيروسيًا.', 'The video went viral.'],
  ['غرف الصدى مشكلة.', 'Echo chambers are a problem.'],
  ['إدارة المحتوى ضرورية.', 'Content moderation is essential.']
], [
  ['The video went ___.', ['viral', 'engagement', 'trolling'], 'viral', 'فيروسي.'],
  ['Platforms use ___ to remove harmful material while applying transparent rules.', ['Content moderation', 'Anonymity', 'Engagement'], 'Content moderation', 'إدارة محتوى.'],
  ['"trolling" means:', ['تصيد', 'تفاعل', 'فيروسي'], 'تصيد', 'تصيد.'],
  ['"echo chamber" means:', ['غرفة صدى', 'فقاعة فلترة', 'منصة'], 'غرفة صدى', 'غرفة صدى.']
]),

L(49, 'السينما والتلفزيون', [
  ['Cinematography', 'تصوير سينمائي'], ['Narrative', 'سرد'], ['Protagonist', 'بطل'], ['Antagonist', 'خصم'],
  ['Montage', 'مونتاج'], ['Mise-en-scène', 'إخراج مشهدي'], ['Soundtrack', 'موسيقى تصويرية'], ['Screenplay', 'سيناريو'],
  ['Documentary', 'وثائقي'], ['Critique', 'نقد']
], [
  ['التصوير السينمائي مذهل.', 'The cinematography is stunning.'],
  ['السرد متماسك.', 'The narrative is coherent.'],
  ['البطل معقد.', 'The protagonist is complex.'],
  ['النقد إيجابي.', 'The critique is positive.']
], [
  ['The film\'s lighting, camera movement and framing demonstrate sophisticated ___.', ['cinematography', 'narrative', 'critique'], 'cinematography', 'تصوير.'],
  ['The film\'s events were arranged into a coherent ___ with a clear turning point.', ['narrative', 'montage', 'screenplay'], 'narrative', 'سرد.'],
  ['"protagonist" means:', ['بطل', 'خصم', 'ناقد'], 'بطل', 'بطل.'],
  ['"antagonist" means:', ['خصم', 'بطل', 'منتج'], 'خصم', 'خصم.']
]),

L(50, 'الأدب والنقد', [
  ['Literary', 'أدبي'], ['Canon', 'قائمة أدبية'], ['Narrative', 'سرد'], ['Metaphor', 'استعارة'],
  ['Symbolism', 'رمزية'], ['Irony', 'سخرية'], ['Satire', 'هجاء'], ['Genre', 'نوع أدبي'],
  ['Critique', 'نقد'], ['Interpretation', 'تفسير']
], [
  ['النقد الأدبي مهم.', 'Literary criticism is important.'],
  ['الاستعارة قوية.', 'The metaphor is strong.'],
  ['الرمزية عميقة.', 'The symbolism is deep.'],
  ['التفسير شخصي.', 'Interpretation is subjective.']
], [
  ['___ criticism is important.', ['Literary', 'Canon', 'Genre'], 'Literary', 'أدبي.'],
  ['Describing a difficult decision as a crossroads uses a ___ to make the idea vivid.', ['metaphor', 'genre', 'irony'], 'metaphor', 'استعارة.'],
  ['"satire" means:', ['هجاء', 'سخرية', 'رمزية'], 'هجاء', 'هجاء.'],
  ['"canon" means:', ['قائمة أدبية', 'نوع', 'نقد'], 'قائمة أدبية', 'قائمة أدبية.']
]),

L(51, 'الشعر والنثر', [
  ['Poetry', 'شعر'], ['Prose', 'نثر'], ['Verse', 'بيت'], ['Stanza', 'مقطع'],
  ['Metre', 'وزن'], ['Rhyme', 'قافية'], ['Imagery', 'صور'], ['Alliteration', 'جناس'],
  ['Enjambment', 'تدفق'], ['Metaphor', 'استعارة']
], [
  ['الشعر فن.', 'Poetry is an art.'],
  ['النثر سردي.', 'Prose is narrative.'],
  ['القافية مهمة.', 'Rhyme is important.'],
  ['الصور حية.', 'The imagery is vivid.']
], [
  ['___ is an art.', ['Poetry', 'Prose', 'Metre'], 'Poetry', 'شعر.'],
  ['___ is narrative.', ['Prose', 'Verse', 'Rhyme'], 'Prose', 'نثر.'],
  ['"alliteration" means:', ['جناس', 'قافية', 'وزن'], 'جناس', 'جناس.'],
  ['"stanza" means:', ['مقطع', 'بيت', 'قافية'], 'مقطع', 'مقطع.']
]),

L(52, 'الفن والجماليات', [
  ['Aesthetic', 'جمالي'], ['Contemporary', 'معاصر'], ['Abstract', 'تجريدي'], ['Realism', 'واقعية'],
  ['Cubism', 'تكعيبية'], ['Surrealism', 'سريالية'], ['Installation', 'تنصيب'], ['Masterpiece', 'تحفة'],
  ['Exhibition', 'معرض'], ['Curator', 'قيّم']
], [
  ['الفن التجريدي جميل.', 'Abstract art is beautiful.'],
  ['المعرض مثير.', 'The exhibition is interesting.'],
  ['التحفة الفنية رائعة.', 'The masterpiece is amazing.'],
  ['الفن المعاصر مهم.', 'Contemporary art is important.']
], [
  ['___ art is beautiful.', ['Abstract', 'Cubism', 'Surrealism'], 'Abstract', 'تجريدي.'],
  ['The gallery\'s most celebrated ___ attracted visitors from around the world.', ['masterpiece', 'curator', 'installation'], 'masterpiece', 'تحفة.'],
  ['"surrealism" means:', ['سريالية', 'تكعيبية', 'واقعية'], 'سريالية', 'سريالية.'],
  ['"curator" means:', ['قيّم', 'فنان', 'زائر'], 'قيّم', 'قيّم.']
]),

L(53, 'الموسيقى والأداء', [
  ['Orchestra', 'أوركسترا'], ['Composer', 'ملحن'], ['Conductor', 'قائد'], ['Symphony', 'سيمفونية'],
  ['Improvisation', 'ارتجال'], ['Harmony', 'تناغم'], ['Melody', 'لحن'], ['Rhythm', 'إيقاع'],
  ['Acoustics', 'صوتيات'], ['Performance', 'أداء']
], [
  ['الأوركسترا تعزف.', 'The orchestra is playing.'],
  ['الملحن مشهور.', 'The composer is famous.'],
  ['الارتجال مهم في الجاز.', 'Improvisation is key in jazz.'],
  ['الأداء رائع.', 'The performance is stunning.']
], [
  ['The conductor raised the baton and the ___ began the opening movement.', ['orchestra', 'composer', 'harmony'], 'orchestra', 'أوركسترا.'],
  ['___ is key in jazz.', ['Improvisation', 'Acoustics', 'Symphony'], 'Improvisation', 'ارتجال.'],
  ['"harmony" means:', ['تناغم', 'لحن', 'إيقاع'], 'تناغم', 'تناغم.'],
  ['"acoustics" means:', ['صوتيات', 'أداء', 'لحن'], 'صوتيات', 'صوتيات.']
]),

L(54, 'العمارة والتصميم', [
  ['Architecture', 'عمارة'], ['Aesthetic', 'جمالي'], ['Functionality', 'وظيفية'], ['Sustainability', 'استدامة'],
  ['Urban planning', 'تخطيط عمراني'], ['Infrastructure', 'بنية تحتية'], ['Facade', 'واجهة'], ['Structural', 'إنشائي'],
  ['Renovation', 'تجديد'], ['Preservation', 'حفظ']
], [
  ['العمارة الحديثة مهمة.', 'Modern architecture is important.'],
  ['الوظيفية أساس.', 'Functionality is essential.'],
  ['المرونة طويلة الأمد أولوية استراتيجية.', 'Long-term resilience is a strategic priority.'],
  ['الحفظ ضروري.', 'Preservation is essential.']
], [
  ['Modern ___ is important.', ['architecture', 'facade', 'renovation'], 'architecture', 'عمارة.'],
  ['A well-designed public building balances visual appeal with everyday ___.', ['Functionality', 'Facade', 'Infrastructure'], 'Functionality', 'وظيفية.'],
  ['"facade" means:', ['واجهة', 'عمارة', 'تجديد'], 'واجهة', 'واجهة.'],
  ['"preservation" means:', ['حفظ', 'تجديد', 'تخطيط'], 'حفظ', 'حفظ.']
]),

L(55, 'البيئة والمناخ', [
  ['Sustainability', 'استدامة'], ['Biodiversity', 'تنوع حيوي'], ['Ecosystem', 'نظام بيئي'], ['Emission', 'انبعاث'],
  ['Carbon footprint', 'بصمة كربونية'], ['Renewable', 'متجدد'], ['Conservation', 'حفظ'], ['Climate', 'مناخ'],
  ['Mitigation', 'تخفيف'], ['Adaptation', 'تكيف']
], [
  ['الاستدامة مهمة.', 'Sustainability is important.'],
  ['التنوع الحيوي في خطر.', 'Biodiversity is at risk.'],
  ['الانبعاثات تتزايد.', 'Emissions are increasing.'],
  ['التخفيف ضروري.', 'Mitigation is essential.']
], [
  ['Long-term economic planning must protect natural resources through ___.', ['Sustainability', 'Emission', 'Biodiversity'], 'Sustainability', 'استدامة.'],
  ['___ is at risk.', ['Biodiversity', 'Climate', 'Adaptation'], 'Biodiversity', 'تنوع حيوي.'],
  ['"mitigation" means:', ['تخفيف', 'تكيف', 'استدامة'], 'تخفيف', 'تخفيف.'],
  ['"adaptation" means:', ['تكيف', 'تخفيف', 'حفظ'], 'تكيف', 'تكيف.']
]),

L(56, 'الطاقة والتحول', [
  ['Renewable', 'متجدد'], ['Fossil fuel', 'وقود أحفوري'], ['Emissions', 'انبعاثات'], ['Sustainability', 'استدامة'],
  ['Grid', 'شبكة'], ['Efficiency', 'كفاءة'], ['Transition', 'تحول'], ['Decarbonisation', 'إزالة الكربون'],
  ['Solar', 'شمسي'], ['Wind', 'رياح']
], [
  ['الطاقة المتجددة تنمو.', 'Renewable energy is growing.'],
  ['الانبعاثات مشكلة.', 'Emissions are a problem.'],
  ['التحول الطاقي ضروري.', 'Energy transition is essential.'],
  ['الكفاءة مهمة.', 'Efficiency is important.']
], [
  ['___ energy is growing.', ['Renewable', 'Fossil', 'Grid'], 'Renewable', 'متجددة.'],
  ['Energy ___ is essential.', ['transition', 'efficiency', 'grid'], 'transition', 'تحول.'],
  ['"decarbonisation" means:', ['إزالة الكربون', 'انبعاثات', 'كفاءة'], 'إزالة الكربون', 'إزالة الكربون.'],
  ['"grid" means:', ['شبكة', 'كفاءة', 'تحول'], 'شبكة', 'شبكة.']
]),

L(57, 'الاستدامة', [
  ['Sustainability', 'استدامة'], ['Resilience', 'مرونة'], ['Circular economy', 'اقتصاد دائري'], ['Renewable', 'متجدد'],
  ['Conservation', 'حفظ'], ['Stewardship', 'رعاية'], ['Footprint', 'بصمة'], ['Equity', 'إنصاف'],
  ['Governance', 'حكم'], ['Transparency', 'شفافية']
], [
  ['الاستدامة أساس.', 'Sustainability is fundamental.'],
  ['الاقتصاد الدائري بديل.', 'The circular economy is an alternative.'],
  ['المرونة مطلوبة.', 'Resilience is required.'],
  ['يظل الوصول العادل هدفاً محورياً.', 'Fair access remains a central objective.']
], [
  ['___ is fundamental.', ['Sustainability', 'Footprint', 'Governance'], 'Sustainability', 'استدامة.'],
  ['The ___ economy is an alternative.', ['circular', 'renewable', 'equitable'], 'circular', 'دائري.'],
  ['"stewardship" means:', ['رعاية', 'استدامة', 'حفظ'], 'رعاية', 'رعاية.'],
  ['In sustainability policy, what does "equity" refer to:', ['إنصاف', 'استدامة', 'شفافية'], 'إنصاف', 'إنصاف.']
]),

L(58, 'الصحة العامة', [
  ['Epidemiology', 'علم الأوبئة'], ['Pandemic', 'جائحة'], ['Vaccination', 'تطعيم'], ['Immunity', 'مناعة'],
  ['Prevalence', 'انتشار'], ['Incidence', 'حدوث'], ['Mortality', 'وفيات'], ['Morbidity', 'مراضة'],
  ['Prevention', 'وقاية'], ['Screening', 'فحص']
], [
  ['علم الأوبئة مهم.', 'Epidemiology is important.'],
  ['التطعيم ضروري.', 'Vaccination is essential.'],
  ['الوقاية أساس.', 'Prevention is fundamental.'],
  ['الفحص المبكر مهم.', 'Early screening is important.']
], [
  ['Public-health teams use ___ to track how diseases spread through populations.', ['Epidemiology', 'Mortality', 'Prevalence'], 'Epidemiology', 'علم الأوبئة.'],
  ['A high rate of ___ can reduce the spread of preventable infectious diseases.', ['Vaccination', 'Mortality', 'Prevalence'], 'Vaccination', 'تطعيم.'],
  ['"mortality" means:', ['وفيات', 'مراضة', 'انتشار'], 'وفيات', 'وفيات.'],
  ['"screening" means:', ['فحص', 'وقاية', 'مناعة'], 'فحص', 'فحص.']
]),

L(59, 'الطب وأخلاقياته', [
  ['Bioethics', 'أخلاقيات طبية'], ['Consent', 'موافقة'], ['Autonomy', 'استقلالية'], ['Beneficence', 'إحسان'],
  ['Non-maleficence', 'عدم الإضرار'], ['Justice', 'عدالة'], ['Palliative', 'تلطيفي'], ['Terminal', 'نهائي'],
  ['Transplant', 'زرع'], ['Euthanasia', 'قتل رحيم']
], [
  ['أخلاقيات الطب مهمة.', 'Medical ethics is important.'],
  ['الموافقة المستنيرة لا غنى عنها.', 'Informed consent is indispensable.'],
  ['الاستقلالية حق.', 'Autonomy is a right.'],
  ['الرعاية التلطيفية إنسانية.', 'Palliative care is humane.']
], [
  ['Medical ___ is important.', ['ethics', 'consent', 'autonomy'], 'ethics', 'أخلاقيات.'],
  ['Before treatment begins, patients should give informed ___ after risks are explained.', ['Consent', 'Beneficence', 'Justice'], 'Consent', 'موافقة.'],
  ['"palliative" means:', ['تلطيفي', 'نهائي', 'زرع'], 'تلطيفي', 'تلطيفي.'],
  ['"euthanasia" means:', ['قتل رحيم', 'زرع', 'رعاية'], 'قتل رحيم', 'قتل رحيم.']
]),

L(60, 'الصحة النفسية', [
  ['Wellbeing', 'رفاهية'], ['Resilience', 'مرونة'], ['Anxiety', 'قلق'], ['Depression', 'اكتئاب'],
  ['Therapy', 'علاج'], ['Stigma', 'وصمة'], ['Awareness', 'وعي'], ['Support', 'دعم'],
  ['Mindfulness', 'يقظة ذهنية'], ['Coping', 'تعامل']
], [
  ['الصحة النفسية مهمة.', 'Mental health is important.'],
  ['الوعي يزداد.', 'Awareness is increasing.'],
  ['الوصمة مشكلة.', 'Stigma is a problem.'],
  ['العلاج فعال.', 'Therapy is effective.']
], [
  ['Mental ___ is important.', ['health', 'stigma', 'coping'], 'health', 'صحة.'],
  ['Fear of judgement can create ___ that prevents people from seeking mental-health support.', ['Stigma', 'Therapy', 'Mindfulness'], 'Stigma', 'وصمة.'],
  ['"resilience" means:', ['مرونة', 'قلق', 'اكتئاب'], 'مرونة', 'مرونة.'],
  ['"mindfulness" means:', ['يقظة ذهنية', 'وصمة', 'تعامل'], 'يقظة ذهنية', 'يقظة ذهنية.']
]),

L(61, 'الهجرة', [
  ['Migration', 'هجرة'], ['Immigrant', 'مهاجر'], ['Refugee', 'لاجئ'], ['Asylum', 'لجوء'],
  ['Integration', 'اندماج'], ['Assimilation', 'انصهار'], ['Diaspora', 'شتات'], ['Xenophobia', 'رهاب الأجانب'],
  ['Multiculturalism', 'تعدد ثقافي'], ['Citizenship', 'مواطنة']
], [
  ['الهجرة ظاهرة عالمية.', 'Migration is a global phenomenon.'],
  ['اللاجئون يحتاجون حماية.', 'Refugees need protection.'],
  ['الاندماج مهم.', 'Integration is important.'],
  ['المواطنة حق.', 'Citizenship is a right.']
], [
  ['___ is a global phenomenon.', ['Migration', 'Asylum', 'Integration'], 'Migration', 'هجرة.'],
  ['___ need protection.', ['Refugees', 'Immigrants', 'Diaspora'], 'Refugees', 'لاجئون.'],
  ['"diaspora" means:', ['شتات', 'اندماج', 'هجرة'], 'شتات', 'شتات.'],
  ['"xenophobia" means:', ['رهاب الأجانب', 'تعدد ثقافي', 'انصهار'], 'رهاب الأجانب', 'رهاب الأجانب.']
]),

L(62, 'العولمة والتنمية', [
  ['Globalisation', 'عولمة'], ['Development', 'تنمية'], ['Inequality', 'عدم مساواة'], ['Sustainability', 'استدامة'],
  ['Emerging market', 'سوق ناشئ'], ['Supply chain', 'سلسلة توريد'], ['Outsourcing', 'استعانة'],
  ['Interdependence', 'ترابط'], ['Fair trade', 'تجارة عادلة'], ['Aid', 'مساعدات']
], [
  ['العولمة تؤثر على الاقتصاد.', 'Globalisation affects the economy.'],
  ['التنمية المستدامة هدف.', 'Sustainable development is a goal.'],
  ['عدم المساواة مشكلة.', 'Inequality is a problem.'],
  ['سلسلة التوريد معقدة.', 'The supply chain is complex.']
], [
  ['___ affects the economy.', ['Globalisation', 'Aid', 'Fair trade'], 'Globalisation', 'عولمة.'],
  ['Unequal access to education and employment can deepen economic ___.', ['Inequality', 'Development', 'Aid'], 'Inequality', 'عدم مساواة.'],
  ['"interdependence" means:', ['ترابط', 'استعانة', 'تنمية'], 'ترابط', 'ترابط.'],
  ['"outsourcing" means:', ['استعانة بمصادر خارجية', 'عولمة', 'تجارة'], 'استعانة بمصادر خارجية', 'استعانة.']
]),

L(63, 'عدم المساواة', [
  ['Inequality', 'عدم مساواة'], ['Disparity', 'تفاوت'], ['Wealth gap', 'فجوة ثروة'], ['Marginalisation', 'تهميش'],
  ['Privilege', 'امتياز'], ['Discrimination', 'تمييز'], ['Inclusion', 'شمول'], ['Equity', 'إنصاف'],
  ['Mobility', 'حراك'], ['Poverty', 'فقر']
], [
  ['عدم المساواة يزداد.', 'Inequality is increasing.'],
  ['الفجوة واسعة.', 'The gap is wide.'],
  ['الشمول مهم.', 'Inclusion is important.'],
  ['الحراك الاجتماعي صعب.', 'Social mobility is difficult.']
], [
  ['The widening gap between high and low incomes is a form of rising ___.', ['Inequality', 'Inclusion', 'Mobility'], 'Inequality', 'عدم مساواة.'],
  ['Social ___ is difficult.', ['mobility', 'equity', 'disparity'], 'mobility', 'حراك.'],
  ['"disparity" means:', ['تفاوت', 'شمول', 'امتياز'], 'تفاوت', 'تفاوت.'],
  ['"marginalisation" means:', ['تهميش', 'تمييز', 'فقر'], 'تهميش', 'تهميش.']
]),

L(64, 'التحضر', [
  ['Urbanisation', 'تحضر'], ['Infrastructure', 'بنية تحتية'], ['Congestion', 'ازدحام'], ['Sustainability', 'استدامة'],
  ['Metropolis', 'مدينة كبرى'], ['Smart city', 'مدينة ذكية'], ['Public transport', 'نقل عام'], ['Housing', 'إسكان'],
  ['Green space', 'مساحات خضراء'], ['Gentrification', 'تجديد حضري']
], [
  ['التحضر يزداد.', 'Urbanisation is increasing.'],
  ['الازدحام مشكلة.', 'Congestion is a problem.'],
  ['المساحات الخضراء مهمة.', 'Green spaces are important.'],
  ['الإسكان تحدي.', 'Housing is a challenge.']
], [
  ['Rapid ___ can transform rural settlements into densely populated urban areas.', ['Urbanisation', 'Congestion', 'Housing'], 'Urbanisation', 'تحضر.'],
  ['City planners introduced a congestion charge to reduce traffic ___.', ['Congestion', 'Housing', 'Green space'], 'Congestion', 'ازدحام.'],
  ['"gentrification" means:', ['تجديد حضري', 'تحضر', 'ازدحام'], 'تجديد حضري', 'تجديد حضري.'],
  ['"infrastructure" means:', ['بنية تحتية', 'إسكان', 'نقل'], 'بنية تحتية', 'بنية تحتية.']
]),

L(65, 'الثقافة والهوية', [
  ['Identity', 'هوية'], ['Culture', 'ثقافة'], ['Heritage', 'تراث'], ['Diversity', 'تنوع'],
  ['Multiculturalism', 'تعدد ثقافي'], ['Assimilation', 'انصهار'], ['Belonging', 'انتماء'], ['Tradition', 'تقليد'],
  ['Globalisation', 'عولمة'], ['Hybridity', 'تهجين']
], [
  ['الهوية مهمة.', 'Identity is important.'],
  ['التراث يجب حمايته.', 'Heritage must be protected.'],
  ['التنوع قوة.', 'Diversity is a strength.'],
  ['الانتماء أساسي.', 'Belonging is essential.']
], [
  ['Language, memory and shared customs all contribute to cultural ___.', ['Identity', 'Tradition', 'Hybridity'], 'Identity', 'هوية.'],
  ['___ must be protected.', ['Heritage', 'Diversity', 'Belonging'], 'Heritage', 'تراث.'],
  ['"belonging" means:', ['انتماء', 'تراث', 'هوية'], 'انتماء', 'انتماء.'],
  ['"hybridity" means:', ['تهجين', 'تعدد', 'انصهار'], 'تهجين', 'تهجين.']
]),

L(66, 'اللغة والتواصل', [
  ['Linguistics', 'لسانيات'], ['Semantics', 'دلالات'], ['Pragmatics', 'تداوليات'], ['Syntax', 'نحو'],
  ['Phonology', 'صوتيات'], ['Discourse', 'خطاب'], ['Register', 'سجل'], ['Nuance', 'دقة'],
  ['Connotation', 'دلالة ضمنية'], ['Denotation', 'دلالة صريحة']
], [
  ['اللسانيات تدرس اللغة.', 'Linguistics studies language.'],
  ['الدلالات مهمة.', 'Semantics is important.'],
  ['التداوليات تدرس الاستخدام.', 'Pragmatics studies use.'],
  ['الخطاب يحدد المعنى.', 'Discourse determines meaning.']
], [
  ['___ studies language.', ['Linguistics', 'Semantics', 'Syntax'], 'Linguistics', 'لسانيات.'],
  ['___ studies use.', ['Pragmatics', 'Phonology', 'Register'], 'Pragmatics', 'تداوليات.'],
  ['"connotation" means:', ['دلالة ضمنية', 'دلالة صريحة', 'سجل'], 'دلالة ضمنية', 'دلالة ضمنية.'],
  ['"register" means:', ['سجل', 'خطاب', 'نحو'], 'سجل', 'سجل.']
]),

L(67, 'السفر والاستكشاف', [
  ['Expedition', 'بعثة'], ['Itinerary', 'خطة رحلة'], ['Voyage', 'رحلة بحرية'], ['Pilgrimage', 'حج'],
  ['Exploration', 'استكشاف'], ['Backpacking', 'سفر بالحقيبة'], ['Souvenir', 'تذكار'], ['Destination', 'وجهة'],
  ['Hospitality', 'ضيافة'], ['Immersion', 'انغماس']
], [
  ['البعثة انطلقت.', 'The expedition set off.'],
  ['الرحلة البحرية طويلة.', 'The voyage is long.'],
  ['الضيافة رائعة.', 'The hospitality is wonderful.'],
  ['الانغماس الثقافي مفيد.', 'Cultural immersion is beneficial.']
], [
  ['The ___ set off.', ['expedition', 'voyage', 'souvenir'], 'expedition', 'بعثة.'],
  ['The research vessel completed a six-month ___ across the Indian Ocean.', ['voyage', 'destination', 'hospitality'], 'voyage', 'رحلة بحرية.'],
  ['"pilgrimage" means:', ['حج', 'رحلة', 'بعثة'], 'حج', 'حج.'],
  ['"immersion" means:', ['انغماس', 'ضيافة', 'وجهة'], 'انغماس', 'انغماس.']
]),

L(68, 'الرياضة والمنافسة', [
  ['Championship', 'بطولة'], ['Tournament', 'دورة'], ['Qualification', 'تأهل'], ['Elimination', 'استبعاد'],
  ['Referee', 'حكم'], ['Sponsorship', 'رعاية'], ['Endorsement', 'تأييد'], ['Performance', 'أداء'],
  ['Achievement', 'إنجاز'], ['Sportsmanship', 'روح رياضية']
], [
  ['البطولة تبدأ غداً.', 'The championship starts tomorrow.'],
  ['التأهل صعب.', 'Qualification is difficult.'],
  ['الرعاية مهمة.', 'Sponsorship is important.'],
  ['الروح الرياضية أساسية.', 'Sportsmanship is essential.']
], [
  ['The ___ starts tomorrow.', ['championship', 'endorsement', 'referee'], 'championship', 'بطولة.'],
  ['Respecting opponents and following fair rules are central to good ___.', ['Sportsmanship', 'Sponsorship', 'Performance'], 'Sportsmanship', 'روح رياضية.'],
  ['"elimination" means:', ['استبعاد', 'تأهل', 'بطولة'], 'استبعاد', 'استبعاد.'],
  ['"endorsement" means:', ['تأييد', 'رعاية', 'أداء'], 'تأييد', 'تأييد.']
]),

L(69, 'العمل التطوعي', [
  ['Volunteering', 'تطوع'], ['Charity', 'عمل خيري'], ['Philanthropy', 'عمل خيري'], ['Advocacy', 'مناصرة'],
  ['Activism', 'نشاط'], ['Community service', 'خدمة مجتمعية'], ['Fundraising', 'جمع تبرعات'], ['Outreach', 'تواصل'],
  ['Impact', 'أثر'], ['Sustainability', 'استدامة']
], [
  ['التطوع مهم.', 'Volunteering is important.'],
  ['العمل الخيري يحدث أثراً.', 'Philanthropy makes an impact.'],
  ['يمكن للحملات العامة تعزيز تكافؤ الوصول.', 'Public campaigns can advance equal access.'],
  ['الاستدامة أساسية.', 'Sustainability is essential.']
], [
  ['The charity expanded its ___ programme to connect skilled residents with local projects.', ['Volunteering', 'Impact', 'Outreach'], 'Volunteering', 'تطوع.'],
  ['In a civil society campaign, ___ supports rights.', ['Advocacy', 'Impact', 'Fundraising'], 'Advocacy', 'مناصرة.'],
  ['"philanthropy" means:', ['عمل خيري', 'تطوع', 'مناصرة'], 'عمل خيري', 'عمل خيري.'],
  ['"outreach" means:', ['تواصل', 'أثر', 'تطوع'], 'تواصل', 'تواصل.']
]),

L(70, 'التنوع والشمول', [
  ['Diversity', 'تنوع'], ['Inclusion', 'شمول'], ['Equity', 'إنصاف'], ['Belonging', 'انتماء'],
  ['Representation', 'تمثيل'], ['Marginalisation', 'تهميش'], ['Bias', 'تحيز'], ['Privilege', 'امتياز'],
  ['Accessibility', 'إمكانية الوصول'], ['Accommodation', 'تكييف']
], [
  ['يثري التعدد الثقافي النقاش العام.', 'Cultural plurality enriches public debate.'],
  ['الشمول أساسي.', 'Inclusion is essential.'],
  ['تظل الفرص المتكافئة هدفاً أساسياً.', 'Equal opportunities remain a key objective.'],
  ['التمثيل مهم.', 'Representation is important.']
], [
  ['___ is a strength.', ['Diversity', 'Bias', 'Privilege'], 'Diversity', 'تنوع.'],
  ['Accessible hiring practices help promote workplace ___ across different backgrounds.', ['Inclusion', 'Bias', 'Marginalisation'], 'Inclusion', 'شمول.'],
  ['In a finance context, “equity” means:', ['إنصاف', 'تنوع', 'شمول'], 'إنصاف', 'إنصاف.'],
  ['"accessibility" means:', ['إمكانية الوصول', 'تمثيل', 'تكييف'], 'إمكانية الوصول', 'إمكانية الوصول.']
])

);

/* ===== الدروس 71 - 90: مهارات متقدمة ===== */
window.LESSONS_C1.push(

L(71, 'الكتابة الأكاديمية: البنية', [
  ['Thesis', 'أطروحة'], ['Introduction', 'مقدمة'], ['Body', 'متن'], ['Conclusion', 'خاتمة'],
  ['Argument', 'حجة'], ['Evidence', 'دليل'], ['Coherence', 'تماسك'], ['Cohesion', 'ترابط'],
  ['Structure', 'هيكل'], ['Framework', 'إطار']
], [
  ['المقدمة تحدد الأطروحة.', 'The introduction states the thesis.'],
  ['الحجة تحتاج دليلاً.', 'The argument needs evidence.'],
  ['التماسك مهم.', 'Coherence is important.'],
  ['الخاتمة تلخص.', 'The conclusion summarises.']
], [
  ['The introduction states the ___.', ['thesis', 'evidence', 'conclusion'], 'thesis', 'أطروحة.'],
  ['The argument needs ___.', ['evidence', 'cohesion', 'body'], 'evidence', 'دليل.'],
  ['"coherence" means:', ['تماسك', 'ترابط', 'هيكل'], 'تماسك', 'تماسك.'],
  ['"framework" means:', ['إطار', 'بنية', 'حجة'], 'إطار', 'إطار.']
]),

L(72, 'الحجة والاستدلال', [
  ['Argument', 'حجة'], ['Premise', 'مقدمة'], ['Conclusion', 'نتيجة'], ['Inference', 'استنتاج'],
  ['Logic', 'منطق'], ['Validity', 'صلاحية'], ['Soundness', 'سلامة'], ['Fallacy', 'مغالطة'],
  ['Evidence', 'دليل'], ['Reasoning', 'استدلال']
], [
  ['الحجة صحيحة.', 'The argument is valid.'],
  ['الاستنتاج منطقي.', 'The inference is logical.'],
  ['المغالطة خطأ.', 'The fallacy is an error.'],
  ['الدليل يدعم الحجة.', 'Evidence supports the argument.']
], [
  ['The argument is ___.', ['valid', 'evidence', 'logic'], 'valid', 'صحيحة.'],
  ['Attacking a person instead of addressing their evidence is an example of a logical ___.', ['fallacy', 'premise', 'inference'], 'fallacy', 'مغالطة.'],
  ['"premise" means:', ['مقدمة', 'نتيجة', 'دليل'], 'مقدمة', 'مقدمة.'],
  ['"soundness" means:', ['سلامة', 'صلاحية', 'مغالطة'], 'سلامة', 'سلامة.']
]),

L(73, 'الحجة المضادة', [
  ['Counter-argument', 'حجة مضادة'], ['Rebuttal', 'دحض'], ['Refute', 'يدحض'], ['Concede', 'يعترف'],
  ['Acknowledge', 'يعترف'], ['Alternative', 'بديل'], ['Perspective', 'منظور'], ['Nuance', 'دقة'],
  ['Compromise', 'حل وسط'], ['Weakness', 'ضعف']
], [
  ['الحجة المضادة قوية.', 'The counter-argument is strong.'],
  ['الدحض مقنع.', 'The rebuttal is convincing.'],
  ['أعترف بالنقطة.', 'I concede the point.'],
  ['المنظور مختلف.', 'The perspective is different.']
], [
  ['The writer acknowledged an opposing view before presenting a detailed ___.', ['counter-argument', 'rebuttal', 'nuance'], 'counter-argument', 'حجة مضادة.'],
  ['The speaker answered the criticism with a concise and evidence-based ___.', ['rebuttal', 'weakness', 'alternative'], 'rebuttal', 'دحض.'],
  ['"concede" means:', ['يعترف', 'يدحض', 'يقدم'], 'يعترف', 'يعترف.'],
  ['"refute" means:', ['يدحض', 'يعترف', 'يقدم'], 'يدحض', 'يدحض.']
]),

L(74, 'الاستشهاد والأدلة', [
  ['Citation', 'استشهاد'], ['Reference', 'مرجع'], ['Evidence', 'دليل'], ['Source', 'مصدر'],
  ['Plagiarism', 'انتحال'], ['Paraphrase', 'إعادة صياغة'], ['Quote', 'اقتباس'], ['Bibliography', 'قائمة مراجع'],
  ['Primary source', 'مصدر أولي'], ['Secondary source', 'مصدر ثانوي']
], [
  ['الاستشهاد ضروري.', 'Citation is essential.'],
  ['المصدر موثوق.', 'The source is reliable.'],
  ['الانتحال ممنوع.', 'Plagiarism is forbidden.'],
  ['إعادة الصياغة مهارة.', 'Paraphrasing is a skill.']
], [
  ['Every borrowed idea in an academic paper requires an accurate ___.', ['Citation', 'Plagiarism', 'Quote'], 'Citation', 'استشهاد.'],
  ['___ is forbidden.', ['Plagiarism', 'Citation', 'Reference'], 'Plagiarism', 'انتحال.'],
  ['"bibliography" means:', ['قائمة مراجع', 'استشهاد', 'اقتباس'], 'قائمة مراجع', 'قائمة مراجع.'],
  ['"paraphrase" means:', ['إعادة صياغة', 'اقتباس', 'استشهاد'], 'إعادة صياغة', 'إعادة صياغة.']
]),

L(75, 'التلخيص وإعادة الصياغة', [
  ['Summarise', 'يلخص'], ['Paraphrase', 'يعيد الصياغة'], ['Condense', 'يكثف'], ['Synopsis', 'ملخص'],
  ['Abstract', 'مستخلص'], ['Gist', 'جوهر'], ['Key points', 'نقاط رئيسية'], ['Concision', 'إيجاز'],
  ['Fidelity', 'أمانة'], ['Attribution', 'نسبة']
], [
  ['لخص النص.', 'Summarise the text.'],
  ['أعد صياغة الفكرة.', 'Paraphrase the idea.'],
  ['الملخص موجز.', 'The synopsis is concise.'],
  ['النسبة للمصدر مهمة.', 'Attribution is important.']
], [
  ['___ the text.', ['Summarise', 'Paraphrase', 'Condense'], 'Summarise', 'لخص.'],
  ['The article included clear ___ to the original researchers whose work it discussed.', ['Attribution', 'Synopsis', 'Gist'], 'Attribution', 'نسبة.'],
  ['"synopsis" means:', ['ملخص', 'مستخلص', 'جوهر'], 'ملخص', 'ملخص.'],
  ['"concision" means:', ['إيجاز', 'أمانة', 'نسبة'], 'إيجاز', 'إيجاز.']
]),

L(76, 'التحليل النقدي', [
  ['Critical', 'ناقد'], ['Analyse', 'يحلل'], ['Evaluate', 'يقيّم'], ['Synthesise', 'يركب'],
  ['Assumption', 'افتراض'], ['Bias', 'تحيز'], ['Evidence', 'دليل'], ['Interpretation', 'تفسير'],
  ['Framework', 'إطار'], ['Perspective', 'منظور']
], [
  ['التحليل النقدي مهم.', 'Critical analysis is important.'],
  ['نحتاج إلى تقييم الأدلة.', 'We need to evaluate evidence.'],
  ['الافتراضات يجب فحصها.', 'Assumptions must be examined.'],
  ['التفسير مهم.', 'Interpretation is important.']
], [
  ['___ analysis is important.', ['Critical', 'Bias', 'Framework'], 'Critical', 'ناقد.'],
  ['We need to ___ evidence.', ['evaluate', 'analyse', 'synthesise'], 'evaluate', 'يقيّم.'],
  ['"assumption" means:', ['افتراض', 'تحيز', 'دليل'], 'افتراض', 'افتراض.'],
  ['"synthesise" means:', ['يركب', 'يحلل', 'يقيّم'], 'يركب', 'يركب.']
]),

L(77, 'التركيب والدمج', [
  ['Synthesis', 'تركيب'], ['Integration', 'دمج'], ['Cohesion', 'ترابط'], ['Coherence', 'تماسك'],
  ['Interdisciplinary', 'متعدد التخصصات'], ['Cross-disciplinary', 'بين التخصصات'], ['Framework', 'إطار'],
  ['Model', 'نموذج'], ['Paradigm', 'نموذج'], ['Concept', 'مفهوم']
], [
  ['التركيب مهم.', 'Synthesis is important.'],
  ['الدمج يخلق قيمة.', 'Integration creates value.'],
  ['الترابط أساسي.', 'Cohesion is essential.'],
  ['الإطار متعدد التخصصات.', 'The framework is interdisciplinary.']
], [
  ['The essay brought several studies together to produce a new interpretation through ___.', ['Synthesis', 'Cohesion', 'Concept'], 'Synthesis', 'تركيب.'],
  ['___ creates value.', ['Integration', 'Model', 'Paradigm'], 'Integration', 'دمج.'],
  ['"interdisciplinary" means:', ['متعدد التخصصات', 'بين التخصصات', 'نموذج'], 'متعدد التخصصات', 'متعدد التخصصات.'],
  ['In scientific discussion, “paradigm” means:', ['نموذج', 'إطار', 'مفهوم'], 'نموذج', 'نموذج.']
]),

L(78, 'الرسائل الرسمية', [
  ['Dear Sir/Madam', 'عزيزي السيد/السيدة'], ['I am writing to', 'أكتب لأجل'], ['Regarding', 'بخصوص'],
  ['I would appreciate', 'سأكون ممتناً'], ['Yours sincerely', 'مع خالص تحياتي'], ['Yours faithfully', 'مع تحياتي'],
  ['Enclosure', 'مرفق'], ['Reference', 'مرجع'], ['Attached', 'مرفق'], ['Kind regards', 'تحياتي']
], [
  ['أكتب لأجل الاستفسار.', 'I am writing to enquire.'],
  ['بخصوص اجتماعنا.', 'Regarding our meeting.'],
  ['سأكون ممتناً لردكم.', 'I would appreciate your reply.'],
  ['تجد المرفقات.', 'Please find the enclosures.']
], [
  ['I am writing ___ enquire.', ['to', 'for', 'at'], 'to', 'I am writing to.'],
  ['___ our meeting.', ['Regarding', 'Attached', 'Yours'], 'Regarding', 'بخصوص.'],
  ['"enclosure" means:', ['مرفق', 'مرجع', 'تحيات'], 'مرفق', 'مرفق.'],
  ['"Yours faithfully" is used with:', ['Dear Sir/Madam', 'Dear John', 'Hi'], 'Dear Sir/Madam', 'مع المجهول.']
]),

L(79, 'التقارير والمقترحات', [
  ['Report', 'تقرير'], ['Proposal', 'مقترح'], ['Executive summary', 'ملخص تنفيذي'], ['Findings', 'نتائج'],
  ['Recommendation', 'توصية'], ['Methodology', 'منهجية'], ['Appendix', 'ملحق'], ['Conclusion', 'خاتمة'],
  ['Introduction', 'مقدمة'], ['Objective', 'هدف']
], [
  ['التقرير شامل.', 'The report is comprehensive.'],
  ['المقترح مقنع.', 'The proposal is persuasive.'],
  ['التوصية واضحة.', 'The recommendation is clear.'],
  ['الملخص التنفيذي مهم.', 'The executive summary is important.']
], [
  ['The committee requested a comprehensive ___ outlining the findings and recommendations.', ['report', 'appendix', 'objective'], 'report', 'تقرير.'],
  ['The organisation submitted a funding ___ with a clear budget and implementation plan.', ['proposal', 'finding', 'methodology'], 'proposal', 'مقترح.'],
  ['"recommendation" means:', ['توصية', 'نتيجة', 'هدف'], 'توصية', 'توصية.'],
  ['"appendix" means:', ['ملحق', 'مقدمة', 'خاتمة'], 'ملحق', 'ملحق.']
]),

L(80, 'المراجعات', [
  ['Review', 'مراجعة'], ['Critique', 'نقد'], ['Evaluate', 'يقيّم'], ['Assess', 'يقيّم'],
  ['Praise', 'مدح'], ['Criticise', 'ينتقد'], ['Balanced', 'متوازن'], ['Insightful', 'عميق'],
  ['Perspective', 'منظور'], ['Recommendation', 'توصية']
], [
  ['المراجعة متوازنة.', 'The review is balanced.'],
  ['النقد عميق.', 'The critique is insightful.'],
  ['المدح مستحق.', 'The praise is deserved.'],
  ['التوصية إيجابية.', 'The recommendation is positive.']
], [
  ['The review is ___.', ['balanced', 'insightful', 'perspective'], 'balanced', 'متوازن.'],
  ['The critique is ___.', ['insightful', 'praise', 'review'], 'insightful', 'عميق.'],
  ['"criticise" means:', ['ينتقد', 'يمدح', 'يقيّم'], 'ينتقد', 'ينتقد.'],
  ['"balanced" means:', ['متوازن', 'عميق', 'إيجابي'], 'متوازن', 'متوازن.']
]),

L(81, 'العروض التقديمية', [
  ['Presentation', 'عرض'], ['Audience', 'جمهور'], ['Slide', 'شريحة'], ['Visual aid', 'وسيلة بصرية'],
  ['Engage', 'يجذب'], ['Structure', 'هيكل'], ['Signpost', 'توجيه'], ['Recap', 'تلخيص'],
  ['Q&A', 'أسئلة وأجوبة'], ['Delivery', 'إلقاء']
], [
  ['العرض واضح.', 'The presentation is clear.'],
  ['الجمهور متفاعل.', 'The audience is engaged.'],
  ['الهيكل منطقي.', 'The structure is logical.'],
  ['الإلقاء واثق.', 'The delivery is confident.']
], [
  ['The speaker used a clear structure and relevant evidence throughout the ___.', ['presentation', 'audience', 'slide'], 'presentation', 'عرض.'],
  ['The presenter adjusted the pace after noticing that the ___ had lost interest.', ['audience', 'structure', 'delivery'], 'audience', 'جمهور.'],
  ['"signpost" means:', ['توجيه', 'تلخيص', 'إلقاء'], 'توجيه', 'توجيه.'],
  ['"recap" means:', ['تلخيص', 'توجيه', 'عرض'], 'تلخيص', 'تلخيص.']
]),

L(82, 'المناظرات', [
  ['Debate', 'مناظرة'], ['Argument', 'حجة'], ['Rebuttal', 'دحض'], ['Motion', 'مقترح'],
  ['Proposition', 'طرف مؤيد'], ['Opposition', 'طرف معارض'], ['Refute', 'يدحض'], ['Concede', 'يعترف'],
  ['Persuade', 'يقنع'], ['Rhetoric', 'بلاغة']
], [
  ['المناظرة حامية.', 'The debate is heated.'],
  ['الحجة قوية.', 'The argument is strong.'],
  ['تصمد الحجة المضادة أمام التدقيق.', 'The counterargument withstands scrutiny.'],
  ['البلاغة مهمة.', 'Rhetoric is important.']
], [
  ['The televised ___ became heated when candidates disagreed over the proposed reform.', ['debate', 'rebuttal', 'motion'], 'debate', 'مناظرة.'],
  ['A convincing ___ directly addresses the weaknesses in the opposing claim.', ['rebuttal', 'argument', 'rhetoric'], 'rebuttal', 'دحض.'],
  ['"proposition" means:', ['طرف مؤيد', 'طرف معارض', 'دحض'], 'طرف مؤيد', 'مؤيد.'],
  ['"motion" means:', ['مقترح', 'حجة', 'بلاغة'], 'مقترح', 'مقترح.']
]),

L(83, 'التفاوض المتقدم', [
  ['Negotiation', 'تفاوض'], ['Leverage', 'نفوذ'], ['Concession', 'تنازل'], ['Compromise', 'حل وسط'],
  ['Win-win', 'مربح للطرفين'], ['BATNA', 'بديل أفضل'], ['Trade-off', 'مقايضة'], ['Stalemate', 'جمود'],
  ['Mediation', 'وساطة'], ['Consensus', 'توافق']
], [
  ['التفاوض ناجح.', 'The negotiation is successful.'],
  ['التنازل ضروري.', 'Concession is necessary.'],
  ['حل الوسط ممكن.', 'Compromise is possible.'],
  ['التوافق هدف.', 'Consensus is the goal.']
], [
  ['The two companies reached a successful ___ after several rounds of discussion.', ['negotiation', 'concession', 'consensus'], 'negotiation', 'تفاوض.'],
  ['___ is necessary.', ['Concession', 'Leverage', 'Stalemate'], 'Concession', 'تنازل.'],
  ['"stalemate" means:', ['جمود', 'توافق', 'وساطة'], 'جمود', 'جمود.'],
  ['"leverage" means:', ['نفوذ', 'تنازل', 'توافق'], 'نفوذ', 'نفوذ.']
]),

L(84, 'الوساطة وحل النزاعات', [
  ['Mediation', 'وساطة'], ['Arbitration', 'تحكيم'], ['Negotiation', 'تفاوض'], ['Conciliation', 'مصالحة'],
  ['Facilitation', 'تيسير'], ['Conflict', 'صراع'], ['Resolution', 'حل'], ['Reconciliation', 'مصالحة'],
  ['Consensus', 'توافق'], ['Neutrality', 'حياد']
], [
  ['الوساطة مفيدة.', 'Mediation is useful.'],
  ['التحكيم ملزم.', 'Arbitration is binding.'],
  ['المصالحة ممكنة.', 'Reconciliation is possible.'],
  ['الحياد ضروري.', 'Neutrality is essential.']
], [
  ['___ is useful.', ['Mediation', 'Arbitration', 'Conflict'], 'Mediation', 'وساطة.'],
  ['A mediator must maintain ___ and avoid favouring either party.', ['Neutrality', 'Conflict', 'Consensus'], 'Neutrality', 'حياد.'],
  ['"arbitration" means:', ['تحكيم', 'وساطة', 'تيسير'], 'تحكيم', 'تحكيم.'],
  ['"reconciliation" means:', ['مصالحة', 'حل', 'توافق'], 'مصالحة', 'مصالحة.']
]),

L(85, 'البلاغة والتأثير', [
  ['Rhetoric', 'بلاغة'], ['Ethos', 'مصداقية'], ['Pathos', 'عاطفة'], ['Logos', 'منطق'],
  ['Persuasion', 'إقناع'], ['Argumentation', 'حجاج'], ['Anaphora', 'تكرار'], ['Irony', 'سخرية'],
  ['Metaphor', 'استعارة'], ['Understatement', 'تهوين']
], [
  ['البلاغة فن الإقناع.', 'Rhetoric is the art of persuasion.'],
  ['المصداقية أساس.', 'Ethos is fundamental.'],
  ['المنطق يدعم الحجة.', 'Logos supports the argument.'],
  ['العاطفة تؤثر.', 'Pathos influences.']
], [
  ['___ is the art of persuasion.', ['Rhetoric', 'Ethos', 'Logos'], 'Rhetoric', 'بلاغة.'],
  ['In classical rhetoric, ___ establishes a speaker’s credibility:', ['Ethos', 'Pathos', 'Irony'], 'Ethos', 'مصداقية.'],
  ['"pathos" means:', ['عاطفة', 'منطق', 'مصداقية'], 'عاطفة', 'عاطفة.'],
  ['"understatement" means:', ['تهوين', 'سخرية', 'تكرار'], 'تهوين', 'تهوين.']
]),

L(86, 'الكتابة الإقناعية', [
  ['Persuasive', 'إقناعي'], ['Argument', 'حجة'], ['Evidence', 'دليل'], ['Counter-argument', 'حجة مضادة'],
  ['Rebuttal', 'دحض'], ['Claim', 'ادعاء'], ['Warrant', 'مبرر'], ['Appeal', 'مناشدة'],
  ['Audience', 'جمهور'], ['Call to action', 'دعوة للعمل']
], [
  ['الحجة مقنعة.', 'The argument is persuasive.'],
  ['الدليل يدعم الادعاء.', 'Evidence supports the claim.'],
  ['الدحض مهم.', 'The rebuttal is important.'],
  ['الدعوة للعمل واضحة.', 'The call to action is clear.']
], [
  ['A logically well-supported argument is ___.', ['persuasive', 'claim', 'warrant'], 'persuasive', 'مقنعة.'],
  ['Evidence supports the ___.', ['claim', 'appeal', 'rebuttal'], 'claim', 'ادعاء.'],
  ['"warrant" means:', ['مبرر', 'ادعاء', 'دليل'], 'مبرر', 'مبرر.'],
  ['"appeal" means:', ['مناشدة', 'دليل', 'حجة'], 'مناشدة', 'مناشدة.']
]),

L(87, 'الحذر والتخفيف', [
  ['Hedging', 'تخفيف'], ['Perhaps', 'ربما'], ['Possibly', 'ممكن'], ['It seems', 'يبدو'],
  ['Tend to', 'يميل إلى'], ['May well', 'قد جيداً'], ['Broadly', 'بشكل عام'], ['Generally', 'عموماً'],
  ['To some extent', 'إلى حد ما'], ['Arguably', 'قد يقال']
], [
  ['الأدلة قد تكون غير مكتملة.', 'The evidence may be incomplete.'],
  ['يبدو أن السياسة تحتاج إلى مراجعة.', 'It appears that the policy needs revision.'],
  ['بشكل عام، النتائج إيجابية.', 'Broadly speaking, the results are positive.'],
  ['إلى حد ما، أنا أوافق.', 'To some extent, I agree.']
], [
  ['In cautious academic writing, “it seems” is used for:', ['hedging', 'boosting', 'inversion'], 'hedging', 'تخفيف.'],
  ['"broadly" means:', ['بشكل عام', 'بدقة', 'فقط'], 'بشكل عام', 'بشكل عام.'],
  ['When writers use hedging devices, they make claims:', ['more cautious', 'stronger', 'emotional'], 'more cautious', 'أكثر حذراً.'],
  ['"arguably" means:', ['قد يقال', 'بالتأكيد', 'بلا شك'], 'قد يقال', 'قد يقال.']
]),

L(88, 'التماسك والترابط', [
  ['Cohesion', 'ترابط'], ['Coherence', 'تماسك'], ['Reference', 'إحالة'], ['Substitution', 'استبدال'],
  ['Ellipsis', 'حذف'], ['Conjunction', 'ربط'], ['Lexical chain', 'سلسلة معجمية'], ['Topic sentence', 'جملة موضوع'],
  ['Paragraph', 'فقرة'], ['Transition', 'انتقال']
], [
  ['الترابط مهم.', 'Cohesion is important.'],
  ['التماسك أساسي.', 'Coherence is essential.'],
  ['الروابط اللغوية ضرورية.', 'Conjunctions are essential.'],
  ['الانتقال سلس.', 'The transition is smooth.']
], [
  ['Pronouns and linking expressions create textual ___ by connecting ideas across sentences.', ['Cohesion', 'Ellipsis', 'Reference'], 'Cohesion', 'ترابط.'],
  ['A paragraph has ___ when its ideas form a logical and understandable whole.', ['Coherence', 'Substitution', 'Paragraph'], 'Coherence', 'تماسك.'],
  ['"lexical chain" means:', ['سلسلة معجمية', 'ربط', 'انتقال'], 'سلسلة معجمية', 'سلسلة معجمية.'],
  ['"transition" means:', ['انتقال', 'ربط', 'فقرة'], 'انتقال', 'انتقال.']
]),

L(89, 'تنويع السجل', [
  ['Formal', 'رسمي'], ['Informal', 'غير رسمي'], ['Academic', 'أكاديمي'], ['Colloquial', 'عامي'],
  ['Neutral', 'محايد'], ['Register', 'سجل'], ['Appropriate', 'مناسب'], ['Context', 'سياق'],
  ['Audience', 'جمهور'], ['Purpose', 'غرض']
], [
  ['الكتابة الأكاديمية رسمية.', 'Academic writing is formal.'],
  ['اللغة العامة غير مناسبة.', 'Colloquial language is inappropriate.'],
  ['تشكل توقعات الجمهور السجل اللغوي المناسب.', 'Audience expectations shape the appropriate register.'],
  ['الجمهور والغرض مهمان.', 'Audience and purpose are important.']
], [
  ['Academic writing is ___.', ['formal', 'informal', 'colloquial'], 'formal', 'رسمي.'],
  ['Context determines ___.', ['register', 'audience', 'purpose'], 'register', 'سجل.'],
  ['"colloquial" means:', ['عامي', 'رسمي', 'أكاديمي'], 'عامي', 'عامي.'],
  ['"appropriate" means:', ['مناسب', 'رسمي', 'عامي'], 'مناسب', 'مناسب.']
]),

L(90, 'الطلاقة الاصطلاحية', [
  ['Idiom', 'تعبير اصطلاحي'], ['Collocation', 'تلازم'], ['Phrasal verb', 'فعل مركب'], ['Proverb', 'مثل'],
  ['Fixed expression', 'تعبير ثابت'], ['Nuance', 'دقة'], ['Natural', 'طبيعي'], ['Appropriate', 'مناسب'],
  ['Figurative', 'مجازي'], ['Literal', 'حرفي']
], [
  ['التعبيرات الاصطلاحية مهمة.', 'Idioms are important.'],
  ['التلازمات طبيعية.', 'Collocations are natural.'],
  ['الأفعال المركبة شائعة.', 'Phrasal verbs are common.'],
  ['المعنى المجازي يختلف.', 'Figurative meaning differs.']
], [
  ['___ are important.', ['Idioms', 'Collocations', 'Proverbs'], 'Idioms', 'تعبيرات اصطلاحية.'],
  ['___ are natural.', ['Collocations', 'Idioms', 'Proverbs'], 'Collocations', 'تلازمات.'],
  ['"figurative" means:', ['مجازي', 'حرفي', 'ثابت'], 'مجازي', 'مجازي.'],
  ['"literal" means:', ['حرفي', 'مجازي', 'اصطلاحي'], 'حرفي', 'حرفي.']
])

);

/* ===== الدروس 91 - 100: متقدم + مراجعة ===== */
window.LESSONS_C1.push(

L(91, 'التلازمات المتقدمة', [
  ['Make a concession', 'يقدم تنازلاً'], ['Take precedence', 'يأخذ أولوية'], ['Draw a conclusion', 'يستنتج'],
  ['Reach a consensus', 'يتوصل لتوافق'], ['Raise concerns', 'يثير مخاوف'], ['Address an issue', 'يعالج قضية'],
  ['Gain insight', 'يكتسب بصيرة'], ['Pose a threat', 'يشكل تهديداً'], ['Meet expectations', 'يلبي توقعات'],
  ['Face criticism', 'يواجه انتقاداً']
], [
  ['التنازل ضروري.', 'Making a concession is necessary.'],
  ['السلامة تأخذ أولوية.', 'Safety takes precedence.'],
  ['نستنتج أن القرار صحيح.', 'We draw the conclusion that the decision is right.'],
  ['أثار مخاوف.', 'He raised concerns.']
], [
  ['Safety ___ precedence.', ['takes', 'makes', 'draws'], 'takes', 'Take precedence.'],
  ['He ___ concerns.', ['raised', 'drew', 'met'], 'raised', 'Raise concerns.'],
  ['"address an issue" means:', ['يعالج قضية', 'يثير قضية', 'يتجاهل'], 'يعالج قضية', 'يعالج.'],
  ['"pose a threat" means:', ['يشكل تهديداً', 'يزيل تهديداً', 'يتجاهل'], 'يشكل تهديداً', 'يشكل تهديداً.']
]),

L(92, 'الأفعال المركبة المتقدمة', [
  ['Put up with', 'يتحمل'], ['Get away with', 'يفلت'], ['Look forward to', 'يتطلع'], ['Come up with', 'يبتكر'],
  ['Run out of', 'ينفد'], ['Turn out', 'يتبين'], ['Take over', 'يتولى'], ['Carry out', 'ينفذ'],
  ['Bring about', 'يسبب'], ['Set off', 'ينطلق']
], [
  ['لا أستطيع التحمل.', 'I can’t put up with it.'],
  ['أفلت من العقاب.', 'He got away with it.'],
  ['أتطلع إلى رؤيتك.', 'I look forward to seeing you.'],
  ['ابتكر فكرة.', 'He came up with an idea.']
], [
  ['I can’t ___ up with it.', ['put', 'get', 'look'], 'put', 'Put up with.'],
  ['I look forward to ___ you.', ['seeing', 'see', 'saw'], 'seeing', 'Look forward to + V-ing.'],
  ['"turn out" means:', ['يتبين', 'يبتكر', 'يتولى'], 'يتبين', 'يتبين.'],
  ['"carry out" means:', ['ينفذ', 'ينطلق', 'يسبب'], 'ينفذ', 'ينفذ.']
]),

L(93, 'تكوين الكلمات: متقدم', [
  ['Prefix', 'سابقة'], ['Suffix', 'لاحقة'], ['Derivation', 'اشتقاق'], ['Compound', 'مركب'],
  ['Conversion', 'تحويل'], ['Back-formation', 'اشتقاق عكسي'], ['Neologism', 'لفظة جديدة'], ['Loanword', 'كلمة دخيلة'],
  ['Morphology', 'صرف'], ['Root', 'جذر']
], [
  ['الاشتقاق يوسع المفردات.', 'Derivation expands vocabulary.'],
  ['الكلمات المركبة شائعة.', 'Compounds are common.'],
  ['المورفولوجيا تدرس البنية.', 'Morphology studies structure.'],
  ['الجذر أساس المعنى.', 'The root is the basis of meaning.']
], [
  ['___ expands vocabulary.', ['Derivation', 'Conversion', 'Morphology'], 'Derivation', 'اشتقاق.'],
  ['___ studies structure.', ['Morphology', 'Compound', 'Root'], 'Morphology', 'صرف.'],
  ['"neologism" means:', ['لفظة جديدة', 'كلمة دخيلة', 'جذر'], 'لفظة جديدة', 'لفظة جديدة.'],
  ['"loanword" means:', ['كلمة دخيلة', 'لفظة جديدة', 'سابقة'], 'كلمة دخيلة', 'كلمة دخيلة.']
]),

L(94, 'الدلالة والظلال', [
  ['Connotation', 'دلالة ضمنية'], ['Denotation', 'دلالة صريحة'], ['Nuance', 'ظل'], ['Register', 'سجل'],
  ['Tone', 'نبرة'], ['Implication', 'تضمين'], ['Inference', 'استنتاج'], ['Ambiguity', 'غموض'],
  ['Euphemism', 'تلطف'], ['Dysphemism', 'تخشين']
], [
  ['الدلالة الضمنية مهمة.', 'Connotation is important.'],
  ['الظل يغير المعنى.', 'Nuance changes meaning.'],
  ['الغموض مشكلة.', 'Ambiguity is a problem.'],
  ['التلطف شائع.', 'Euphemism is common.']
], [
  ['The word home carries emotional ___ beyond its literal definition of a place to live.', ['Connotation', 'Denotation', 'Ambiguity'], 'Connotation', 'دلالة ضمنية.'],
  ['___ changes meaning.', ['Nuance', 'Tone', 'Register'], 'Nuance', 'ظل.'],
  ['"euphemism" means:', ['تلطف', 'تخشين', 'غموض'], 'تلطف', 'تلطف.'],
  ['"dysphemism" means:', ['تخشين', 'تلطف', 'تضمين'], 'تخشين', 'تخشين.']
]),

L(95, 'الدقة اللغوية', [
  ['Precision', 'دقة'], ['Clarity', 'وضوح'], ['Concision', 'إيجاز'], ['Accuracy', 'صحة'],
  ['Appropriacy', 'ملاءمة'], ['Register', 'سجل'], ['Nuance', 'ظل'], ['Ambiguity', 'غموض'],
  ['Vagueness', 'ضبابية'], ['Consistency', 'اتساق']
], [
  ['الدقة مهمة.', 'Precision is important.'],
  ['الوضوح أساسي.', 'Clarity is essential.'],
  ['الإيجاز مطلوب.', 'Concision is required.'],
  ['الاتساق ضروري.', 'Consistency is essential.']
], [
  ['Technical writing requires ___ so that readers can interpret each claim correctly.', ['Precision', 'Ambiguity', 'Vagueness'], 'Precision', 'دقة.'],
  ['The editor improved the instructions by removing ambiguity and strengthening ___.', ['Clarity', 'Vagueness', 'Consistency'], 'Clarity', 'وضوح.'],
  ['In academic editing, “concision” means:', ['إيجاز', 'دقة', 'وضوح'], 'إيجاز', 'إيجاز.'],
  ['"consistency" means:', ['اتساق', 'ملاءمة', 'صحة'], 'اتساق', 'اتساق.']
]),

L(96, 'المفردات الأكاديمية', [
  ['Hypothesis', 'فرضية'], ['Analysis', 'تحليل'], ['Synthesis', 'تركيب'], ['Methodology', 'منهجية'],
  ['Empirical', 'تجريبي'], ['Paradigm', 'نموذج'], ['Framework', 'إطار'], ['Significance', 'دلالة'],
  ['Implication', 'تضمين'], ['Limitation', 'قيد']
], [
  ['يمكن اختبار الفرضية تجريبياً.', 'The hypothesis can be tested empirically.'],
  ['التحليل شامل.', 'The analysis is comprehensive.'],
  ['تصميم البحث متين من الناحية المنهجية.', 'The research design is methodologically robust.'],
  ['الدلالة واضحة.', 'The significance is clear.']
], [
  ['A strong academic ___ states a claim that evidence can support or challenge.', ['hypothesis', 'analysis', 'framework'], 'hypothesis', 'فرضية.'],
  ['The research team documented its ___ so that other scholars could evaluate the process.', ['methodology', 'synthesis', 'limitation'], 'methodology', 'منهجية.'],
  ['In research methodology, “empirical” means:', ['تجريبي', 'نظري', 'منهجي'], 'تجريبي', 'تجريبي.'],
  ['"limitation" means:', ['قيد', 'دلالة', 'تضمين'], 'قيد', 'قيد.']
]),

L(97, 'الاستماع للاستنتاج', [
  ['Inference', 'استنتاج'], ['Implication', 'تضمين'], ['Subtext', 'نص ضمني'], ['Tone', 'نبرة'],
  ['Intonation', 'تنغيم'], ['Emphasis', 'تأكيد'], ['Hesitation', 'تردد'], ['Filler', 'حشو'],
  ['Register', 'سجل'], ['Context', 'سياق']
], [
  ['الاستنتاج من السياق مهم.', 'Inference from context is important.'],
  ['النبرة تكشف المشاعر.', 'Tone reveals feelings.'],
  ['التنغيم يغير المعنى.', 'Intonation changes meaning.'],
  ['السياق يحدد التضمين.', 'Context determines implication.']
], [
  ['___ from context is important.', ['Inference', 'Tone', 'Subtext'], 'Inference', 'استنتاج.'],
  ['___ reveals feelings.', ['Tone', 'Filler', 'Register'], 'Tone', 'نبرة.'],
  ['"subtext" means:', ['نص ضمني', 'استنتاج', 'تضمين'], 'نص ضمني', 'نص ضمني.'],
  ['"hesitation" means:', ['تردد', 'تأكيد', 'حشو'], 'تردد', 'تردد.']
]),

L(98, 'القراءة بين السطور', [
  ['Inference', 'استنتاج'], ['Implication', 'تضمين'], ['Subtext', 'نص ضمني'], ['Assumption', 'افتراض'],
  ['Bias', 'تحيز'], ['Irony', 'سخرية'], ['Satire', 'هجاء'], ['Allusion', 'تلميح'],
  ['Symbolism', 'رمزية'], ['Context', 'سياق']
], [
  ['الاستنتاج مهارة.', 'Inference is a skill.'],
  ['التحيز يؤثر.', 'Bias influences.'],
  ['السخرية واضحة.', 'Irony is clear.'],
  ['السياق يحدد المعنى.', 'Context determines meaning.']
], [
  ['___ is a skill.', ['Inference', 'Bias', 'Allusion'], 'Inference', 'استنتاج.'],
  ['___ influences.', ['Bias', 'Irony', 'Symbolism'], 'Bias', 'تحيز.'],
  ['"allusion" means:', ['تلميح', 'سخرية', 'هجاء'], 'تلميح', 'تلميح.'],
  ['"symbolism" means:', ['رمزية', 'تلميح', 'سياق'], 'رمزية', 'رمزية.']
]),

L(99, 'التفكير الناقد المتقدم', [
  ['Critical', 'ناقد'], ['Evaluate', 'يقيّم'], ['Analyse', 'يحلل'], ['Synthesise', 'يركب'],
  ['Assumption', 'افتراض'], ['Bias', 'تحيز'], ['Evidence', 'دليل'], ['Fallacy', 'مغالطة'],
  ['Logical', 'منطقي'], ['Sound', 'سليم']
], [
  ['التفكير الناقد مهم.', 'Critical thinking is important.'],
  ['ينبغي لنا موازنة الأدلة المتاحة.', 'We must weigh the available evidence.'],
  ['الافتراضات خطرة.', 'Assumptions are dangerous.'],
  ['الاستدلال المنطقي أساسي.', 'Logical reasoning is essential.']
], [
  ['___ thinking is important.', ['Critical', 'Logical', 'Sound'], 'Critical', 'ناقد.'],
  ['Before drawing a conclusion, researchers need to ___ evidence.', ['evaluate', 'analyse', 'synthesise'], 'evaluate', 'يقيّم.'],
  ['"fallacy" means:', ['مغالطة', 'افتراض', 'تحيز'], 'مغالطة', 'مغالطة.'],
  ['"sound" means:', ['سليم', 'منطقي', 'ناقد'], 'سليم', 'سليم.']
]),

L(100, 'مراجعة نهائية شاملة C1', [
  ['Fluency', 'طلاقة'], ['Accuracy', 'دقة'], ['Sophistication', 'رقي'], ['Register', 'سجل'],
  ['Nuance', 'ظل'], ['Idiomatic', 'اصطلاحي'], ['Coherence', 'تماسك'], ['Precision', 'دقة'],
  ['Complexity', 'تعقيد'], ['Proficiency', 'إتقان']
], [
  ['الطلاقة مهمة.', 'Fluency is important.'],
  ['الدقة أساسية.', 'Accuracy is essential.'],
  ['الرقي اللغوي مطلوب.', 'Linguistic sophistication is required.'],
  ['الإتقان هدف.', 'Proficiency is the goal.']
], [
  ['At advanced levels, ___ allows speakers to communicate smoothly without excessive hesitation.', ['Fluency', 'Accuracy', 'Register'], 'Fluency', 'طلاقة.'],
  ['Academic writing requires ___ as well as sophisticated vocabulary and complex structures.', ['Accuracy', 'Complexity', 'Nuance'], 'Accuracy', 'دقة.'],
  ['"sophistication" means:', ['رقي', 'تعقيد', 'إتقان'], 'رقي', 'رقي.'],
  ['"proficiency" means:', ['إتقان', 'طلاقة', 'دقة'], 'إتقان', 'إتقان.']
])

);

/* ===== فحص السلامة ===== */
(function validateC1() {
  const lessons = window.LESSONS_C1;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'c1-' + String(index + 1).padStart(3, '0');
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
    console.error('C1 validation errors:', errors);
  } else {
    console.log('C1 loaded successfully: 100 lessons.');
  }
})();

})();