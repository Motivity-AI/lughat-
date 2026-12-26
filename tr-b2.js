(function () {
'use strict';
/* LUGHAT GLOBAL — Türkçe B2 editorial foundation, lessons 001–010. */
window.LESSONS_B2 = [];
const L = (n,t,w,s,c) => ({id:'tr-b2-'+String(n).padStart(3,'0'),t,w,s,c});
window.LESSONS_B2.push(
L(1,"İleri düzey koşul yapıları — تراكيب الشرط المتقدمة",[
["varsayalım ki","لنفترض أن"],["aksi hâlde","وإلا"],["koşuluyla","بشرط أن"],["-miş olsaydı","لو كان قد"],["farz etmek","يفترض"],["gerçekleşme olasılığı","احتمال الحدوث"],["ön koşul","شرط مسبق"],["koşullu ifade","تعبير شرطي"]
],[
["لو كنت أعلم بذلك، لأخبرتك.","Bunu bilseydim sana haber verirdim."],
["يمكننا تأجيل الاجتماع بشرط أن نبلغ الجميع.","Herkese haber vermek koşuluyla toplantıyı erteleyebiliriz."],
["لنفترض أن الخطة لم تنجح؛ ماذا سنفعل؟","Varsayalım ki plan işe yaramadı; ne yapacağız?"],
["لو اتخذنا إجراءً مبكراً، لكانت الخسائر أقل.","Daha erken önlem almış olsaydık kayıplar daha az olurdu."]
],[
["«Koşuluyla» تعني…",["بشرط أن","رغم أن","بعد أن"],"بشرط أن","Koşuluyla يحدد الشرط اللازم لحدوث الفعل."],
["أي جملة تعبّر عن افتراض غير متحقق في الماضي؟",["Bunu bilseydim arardım.","Bunu biliyorum.","Bunu yarın öğreneceğim."],"Bunu bilseydim arardım.","-seydim مع صيغة النتيجة يعبّر عن شرط افتراضي في الماضي أو الحاضر بحسب السياق."],
["«Aksi hâlde» تستخدم بمعنى…",["وإلا","على سبيل المثال","في الوقت نفسه"],"وإلا","تقدم نتيجة بديلة إذا لم يتحقق ما سبق."],
["اختر الجملة التي تعرض فرضية للنقاش.",["Varsayalım ki herkes kabul etti.","Herkes kabul etti.","Herkes kabul ediyor."],"Varsayalım ki herkes kabul etti.","Varsayalım ki أداة لطرح افتراض."]
]),
L(2,"Dolaylı anlatım ve aktarma incelikleri — دقة نقل الكلام والرواية غير المباشرة",[
["iddiasına göre","وفقاً لادعائه"],["aktarıldığı üzere","كما نُقل"],["öne sürmek","يطرح ادعاءً"],["itiraf etmek","يعترف"],["vurgulamak","يشدد"],["kaynak göstermek","يذكر مصدراً"],["alıntı yapmak","يقتبس"],["bağlam","سياق"]
],[
["أكدت المتحدثة أن النتائج ستُنشر قريباً.","Sözcü, sonuçların yakında yayımlanacağını vurguladı."],
["وفقاً للتقرير، انخفضت نسبة المشاركة.","Rapora göre katılım oranı düştü."],
["اعترف بأنه لم يقرأ الوثيقة كاملة.","Belgenin tamamını okumadığını itiraf etti."],
["نُقل عن الباحث أن البيانات تحتاج إلى مراجعة.","Araştırmacının, verilerin gözden geçirilmesi gerektiğini söylediği aktarıldı."]
],[
["«Vurgulamak» تعني…",["يشدد","ينكر","يؤجل"],"يشدد","Vurgulamak يعني إبراز نقطة والتأكيد على أهميتها."],
["«Bağlam» تعني…",["سياق","نتيجة","عنوان"],"سياق","Bağlam هو الظروف والنص المحيطان بالعبارة."],
["اختر صيغة النقل الصحيحة: «Yarın döneceğim.»",["Yarın döneceğini söyledi.","Dün döndüğünü söyledi.","Şimdi döndüğünü söyledi."],"Yarın döneceğini söyledi.","يتغير ضمير المتكلم إلى صيغة الغائب في الكلام المنقول."],
["«İddiasına göre» تعني…",["وفقاً لادعائه","بسبب قراره","رغم اعتراضه"],"وفقاً لادعائه","تستخدم لنسبة الرأي أو الادعاء إلى صاحبه."]
]),
L(3,"Bağlaçlar ve tutarlı metin oluşturma — أدوات الربط وبناء نص متماسك",[
["bununla birlikte","ومع ذلك"],["nitekim","والدليل على ذلك"],["oysa","في حين أن"],["dolayısıyla","وبالتالي"],["üstelik","فضلاً عن ذلك"],["ne var ki","غير أن"],["buna karşılık","في المقابل"],["sonuç itibarıyla","خلاصة القول"]
],[
["ارتفعت التكاليف، ومع ذلك لم تتغير جودة الخدمة.","Maliyetler arttı; bununla birlikte hizmetin kalitesi değişmedi."],
["كان الاقتراح عملياً، غير أن تطبيقه مكلف.","Öneri uygulanabilirdi; ne var ki hayata geçirilmesi pahalıydı."],
["لم يكتفِ الفريق بالبحث، بل أجرى مقابلات أيضاً.","Ekip yalnızca araştırma yapmakla kalmadı, üstelik görüşmeler de yaptı."],
["كان الحل سريعاً؛ في المقابل، لم يكن مستداماً.","Çözüm hızlıydı; buna karşılık sürdürülebilir değildi."]
],[
["«Oysa» تستخدم غالباً للتعبير عن…",["التباين","الترتيب الزمني","الغاية"],"التباين","Oysa تقدم حقيقة متعارضة مع التوقع أو العبارة السابقة."],
["أي رابط يضيف معلومة؟",["Üstelik","Oysa","Buna karşılık"],"Üstelik","Üstelik تضيف معلومة أو حجة أخرى."],
["«Sonuç itibarıyla» تعني…",["خلاصة القول","في بداية الأمر","بالتزامن"],"خلاصة القول","تستخدم لتقديم خلاصة أو استنتاج."],
["اختر رابطاً مناسباً: Plan iyiydi, ___ bütçe yetersizdi.",["ancak","örneğin","öncelikle"],"ancak","Ancak يربط بين فكرتين متعارضتين."]
]),
L(4,"Eylemsiler ve yan cümleler — الأسماء والأوصاف الفعلية والجمل التابعة",[
["-miş gibi","كما لو أنه"],["-mesine rağmen","على الرغم من أن"],["-dikçe","كلما"],["-meden önce","قبل أن"],["-dikten sonra","بعد أن"],["-mek üzere","على وشك / بغرض"],["-diği sürece","ما دام"],["yan cümle","جملة تابعة"]
],[
["على الرغم من هطول المطر، أُقيمت الفعالية في موعدها.","Yağmur yağmasına rağmen etkinlik zamanında yapıldı."],
["كلما قرأت أكثر، اتسعت مفرداتي.","Daha çok okudukça kelime dağarcığım genişliyor."],
["قبل أن تتخذ قراراً، استمع إلى الآراء المختلفة.","Karar vermeden önce farklı görüşleri dinle."],
["تصرف كما لو أنه يعرف الإجابة مسبقاً.","Cevabı önceden biliyormuş gibi davrandı."]
],[
["«-dikçe» تدل على…",["كلما / مع ازدياد الفعل","قبل الفعل","بعد اكتمال الفعل"],"كلما / مع ازدياد الفعل","تربط تغيراً بتكرار أو ازدياد فعل آخر."],
["«-mesine rağmen» تعني…",["على الرغم من أن","بهدف أن","حالما"],"على الرغم من أن","تستخدم للتنازل أو بيان التعارض."],
["اختر التعبير الصحيح: «قبل أن أغادر».",["Ayrılmadan önce","Ayrıldıktan sonra","Ayrılmak üzere"],"Ayrılmadan önce","-meden önce تعني قبل القيام بالفعل."],
["«Yan cümle» تعني…",["جملة تابعة","عنوان رئيسي","فعل أمر"],"جملة تابعة","هي جملة تؤدي وظيفة داخل جملة أكبر."]
]),
L(5,"Edilgen ve ettirgen yapılar — المبني للمجهول وصيغ التسبب",[
["yaptırmak","يجعل شخصاً ينفذ"],["onaylatmak","يحصل على اعتماد"],["tamir ettirmek","يجعل شيئاً يُصلح"],["edilgen çatı","صيغة المبني للمجهول"],["ettirgen çatı","صيغة التسبب"],["denetlemek","يراقب / يفتش"],["uygulanmak","يُطبّق"],["sorumluluk üstlenmek","يتحمل المسؤولية"]
],[
["جعلت الشركة النظام يُحدّث من قبل فريق متخصص.","Şirket sistemi uzman bir ekibe güncelletirdi."],
["تم اعتماد المشروع بعد مراجعة مفصلة.","Proje ayrıntılı bir incelemeden sonra onaylandı."],
["سأجعل السيارة تُصلح الأسبوع المقبل.","Arabayı gelecek hafta tamir ettireceğim."],
["تُطبّق القواعد نفسها على جميع المشاركين.","Aynı kurallar bütün katılımcılara uygulanıyor."]
],[
["«Tamir ettirmek» تعني…",["يجعل شيئاً يُصلح","يصلح بنفسه","يؤجل الإصلاح"],"يجعل شيئاً يُصلح","Ettirmek يجعل الفعل يقع بواسطة شخص آخر."],
["«Edilgen çatı» تعني…",["المبني للمجهول","المعلوم","صيغة الأمر"],"المبني للمجهول","تُبرز الحدث أو المتأثر به دون التركيز على الفاعل."],
["أي جملة تتضمن صيغة التسبب؟",["Arabayı yıkattım.","Arabayı yıkadım.","Araba yıkandı."],"Arabayı yıkattım.","Yıkattım تعني جعلت شخصاً آخر يغسل السيارة."],
["«Uygulanmak» تعني…",["يُطبّق","يُلغى","يُقترح"],"يُطبّق","Uygulanmak صيغة مبنية للمجهول من uygulamak."]
]),
L(6,"Deyimler ve mecaz anlam — التعابير الاصطلاحية والمعنى المجازي",[
["göz ardı etmek","يتجاهل"],["kulak vermek","يصغي باهتمام"],["ipleri eline almak","يمسك بزمام الأمور"],["göz önünde bulundurmak","يأخذ في الحسبان"],["işin içinden çıkmak","يجد مخرجاً من أمر معقد"],["ağzından kaçırmak","يفلت منه الكلام"],["kafa yormak","يفكر بعمق"],["taşın altına elini koymak","يتحمل المسؤولية"]
],[
["لا ينبغي تجاهل التحذيرات المبكرة.","İlk uyarılar göz ardı edilmemeli."],
["أصغينا إلى اقتراحات السكان.","Mahalle sakinlerinin önerilerine kulak verdik."],
["تولى المدير زمام الأمور أثناء الأزمة.","Müdür kriz sırasında ipleri eline aldı."],
["فكرنا طويلاً في حل مستدام.","Kalıcı bir çözüm bulmak için kafa yorduk."]
],[
["«Göz ardı etmek» تعني…",["يتجاهل","يلاحظ","يشرح"],"يتجاهل","التعبير يعني عدم إعطاء أمر ما الاهتمام اللازم."],
["«Kulak vermek» تعني…",["يصغي باهتمام","يرفض الاستماع","يتحدث بصوت مرتفع"],"يصغي باهتمام","التعبير المجازي يعني الاستماع بعناية."],
["«Taşın altına elini koymak» تدل على…",["تحمل المسؤولية","الانسحاب","تغيير الموضوع"],"تحمل المسؤولية","تستخدم لوصف الاستعداد لتحمل العبء والمخاطرة."],
["«Ağzından kaçırmak» تعني…",["يفلت منه الكلام","يتحدث بطلاقة","يطلب الإذن"],"يفلت منه الكلام","تقال عندما يكشف شخص معلومة دون قصد."]
]),
L(7,"Akademik dil ve kanıta dayalı tartışma — اللغة الأكاديمية والنقاش القائم على الأدلة",[
["bulgu","نتيجة بحثية"],["varsayım","افتراض"],["kanıtlamak","يثبت"],["çelişmek","يتعارض"],["örneklem","عينة الدراسة"],["veri seti","مجموعة بيانات"],["yöntem","منهج"],["sınırlılık","قيد / محدودية"]
],[
["تشير النتائج إلى وجود علاقة بين المتغيرين.","Bulgular, iki değişken arasında bir ilişki bulunduğuna işaret ediyor."],
["لا تدعم البيانات هذا الافتراض بشكل كافٍ.","Veriler bu varsayımı yeterince desteklemiyor."],
["ينبغي توضيح حدود المنهج المستخدم.","Kullanılan yöntemin sınırlılıkları açıklanmalı."],
["تتعارض هذه النتيجة مع الدراسة السابقة.","Bu bulgu önceki araştırmayla çelişiyor."]
],[
["«Örneklem» تعني…",["عينة الدراسة","خلاصة التقرير","فرضية عامة"],"عينة الدراسة","Örneklem هي المجموعة المختارة للتحليل."],
["«Sınırlılık» تعني…",["محدودية","نتيجة مؤكدة","مكافأة"],"محدودية","تصف ما يحد من نطاق الدراسة أو تفسيرها."],
["أي عبارة أكثر حذراً أكاديمياً؟",["Bulgular ... işaret ediyor.","Bu kesinlikle kanıtlar.","Herkes böyle düşünüyor."],"Bulgular ... işaret ediyor.","İşaret etmek يقدم استنتاجاً حذراً لا يدعي القطع."],
["«Çelişmek» تعني…",["يتعارض","يتطابق","يتكرر"],"يتعارض","Çelişmek يعني أن فكرتين لا تنسجمان."]
]),
L(8,"Resmî yazışma ve diplomatik üslup — المراسلات الرسمية والأسلوب الدبلوماسي",[
["gereğini bilgilerinize sunarım","أضع الأمر بين أيديكم لاتخاذ اللازم"],["değerlendirmeye almak","يدرس / ينظر في"],["talepte bulunmak","يتقدم بطلب"],["ivedilikle","على وجه السرعة"],["bilgilerinize arz etmek","أحيطكم علماً"],["uygun görülmek","يُرى أنه مناسب"],["ek'te sunmak","يرفق"],["geri dönüş yapmak","يرد"]
],[
["نرجو دراسة الطلب وإفادتنا بالنتيجة.","Talebin değerlendirmeye alınmasını ve sonucunun tarafımıza bildirilmesini rica ederiz."],
["أرفقنا الوثائق المطلوبة مع هذه الرسالة.","Gerekli belgeleri yazımızın ekinde sunuyoruz."],
["يرجى الرد في أقرب وقت ممكن.","En kısa sürede geri dönüş yapmanızı rica ederiz."],
["أحيطكم علماً بأن الموعد قد تغير.","Tarihin değiştiğini bilgilerinize sunarım."]
],[
["«İvedilikle» تعني…",["على وجه السرعة","دون أهمية","في وقت لاحق"],"على وجه السرعة","İvedilikle تعبير رسمي يعني بسرعة وبأولوية."],
["«Talepte bulunmak» تعني…",["يتقدم بطلب","يرفض عرضاً","يؤكد استلاماً"],"يتقدم بطلب","Talep طلب وbulunmak صيغة رسمية لتقديمه."],
["أي صيغة أكثر رسمية؟",["Geri dönüş yapmanızı rica ederiz.","Bana hemen yaz.","Ne haber?"],"Geri dönüş yapmanızı rica ederiz.","Rica ederiz صيغة مهذبة مناسبة للمراسلات."],
["«Ek'te sunmak» تعني…",["يرفق","يلغي","يترجم"],"يرفق","Ek مرفق وsunmak تقديم."]
]),
L(9,"Soyut kavramlar ve nüanslı anlam — المفاهيم المجردة والفروق الدلالية الدقيقة",[
["çelişki","تناقض"],["ikilem","معضلة بين خيارين"],["öncelik","أولوية"],["eğilim","اتجاه / ميل"],["algı","تصور / إدراك"],["tutarlılık","اتساق"],["kaçınılmaz","حتمي"],["muğlak","غامض / ملتبس"]
],[
["يقع الفريق أمام معضلة أخلاقية صعبة.","Ekip zor bir ahlaki ikilemle karşı karşıya."],
["ينبغي أن تكون المعايير واضحة ومتسقة.","Kriterler açık ve tutarlı olmalı."],
["أصبح معنى العبارة غامضاً بسبب نقص السياق.","Bağlam eksikliği nedeniyle ifadenin anlamı muğlaklaştı."],
["من الطبيعي أن تتغير الأولويات بمرور الوقت.","Önceliklerin zamanla değişmesi doğaldır."]
],[
["«Muğlak» تعني…",["غامض / ملتبس","واضح تماماً","مؤكد"],"غامض / ملتبس","Muğlak تصف ما يحتمل أكثر من تفسير بسبب عدم الوضوح."],
["«Tutarlılık» تعني…",["اتساق","سرعة","مبالغة"],"اتساق","Tutarlılık هي الانسجام وعدم التناقض."],
["«İkilem» تشير إلى…",["معضلة بين خيارين","حل سهل","فرصة مضمونة"],"معضلة بين خيارين","İkilem موقف يتطلب الاختيار بين بديلين صعبين."],
["«Kaçınılmaz» تعني…",["حتمي","اختياري","نادر"],"حتمي","Kaçınılmaz تعني ما لا يمكن تجنبه."]
]),
L(10,"B2 bütünleşik görev: müzakere ve sunum — مهمة B2 المتكاملة: التفاوض والعرض",[
["müzakere yürütmek","يدير مفاوضات"],["uzlaşmaya varmak","يتوصل إلى تسوية"],["itirazı gerekçelendirmek","يبرر الاعتراض"],["alternatif önermek","يقترح بديلاً"],["ortak payda","قاسم مشترك"],["ikna edici sunum","عرض مقنع"],["öncelikleri sıralamak","يرتب الأولويات"],["sonuç bildirgesi","بيان ختامي"]
],[
["توصل الطرفان إلى تسوية بعد نقاش مطول.","Taraflar uzun bir görüşmenin ardından uzlaşmaya vardı."],
["قدم الفريق بديلاً يراعي أولويات الجميع.","Ekip herkesin önceliklerini dikkate alan bir alternatif önerdi."],
["برر اعتراضه بأمثلة وبيانات واضحة.","İtirazını açık örnekler ve verilerle gerekçelendirdi."],
["اختتمت المفاوضات ببيان مشترك.","Müzakereler ortak bir sonuç bildirgesiyle sona erdi."]
],[
["«Uzlaşmaya varmak» تعني…",["يتوصل إلى تسوية","يرفض التفاوض","يؤجل الاجتماع"],"يتوصل إلى تسوية","Uzlaşma اتفاق أو تسوية وvarmak الوصول."],
["«Ortak payda» تعني…",["قاسم مشترك","خلاف أساسي","قرار مؤقت"],"قاسم مشترك","تستخدم مجازياً للنقطة التي يلتقي عندها الطرفان."],
["أي فعل يعني تبرير الاعتراض؟",["İtirazı gerekçelendirmek","Alternatif önermek","Öncelikleri sıralamak"],"İtirazı gerekçelendirmek","Gerekçe سبب أو مبرر، وgerekçelendirmek تقديم المبررات."],
["ما المهارة التي تقيسها المهمة المتكاملة؟",["التفاوض وبناء عرض مدعوم","حفظ قائمة كلمات فقط","ترجمة كلمات منفصلة"],"التفاوض وبناء عرض مدعوم","مستوى B2 يتطلب عرض الحجج والتفاعل والتوصل إلى حلول."]
])
);
})();