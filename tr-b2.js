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

L(11,"İsim-fiiller ve soyut anlatım — المصادر والتعبير عن المفاهيم المجردة",[
["-ış / -iş","مصدر يدل على كيفية الفعل"],["-ma / -me","مصدر فعلي"],["sorumluluk almak","يتحمل المسؤولية"],["karar alma süreci","عملية اتخاذ القرار"],["uygulamaya koymak","يضع موضع التنفيذ"],["önem arz etmek","يشكل أهمية"],["farkındalık yaratmak","يخلق وعياً"],["katkıda bulunmak","يساهم"]
],[
["تتطلب عملية اتخاذ القرار تحليلاً دقيقاً.","Karar alma süreci dikkatli bir analiz gerektirir."],
["يساهم التعليم في زيادة الوعي المجتمعي.","Eğitim, toplumsal farkındalığın artmasına katkıda bulunur."],
["من المهم وضع الاقتراح موضع التنفيذ.","Öneriyi uygulamaya koymak önem arz ediyor."],
["يتطلب المشروع تحمل مسؤولية مشتركة.","Proje, ortak sorumluluk almayı gerektiriyor."]
],[
["«Katkıda bulunmak» تعني…",["يساهم","ينسحب","يعترض"],"يساهم","Katkı مساهمة وbulunmak هنا يفيد تقديمها."],
["«Karar alma süreci» تعني…",["عملية اتخاذ القرار","نتيجة التصويت","تأجيل الاجتماع"],"عملية اتخاذ القرار","تسمية مركبة تشير إلى المراحل المؤدية إلى القرار."],
["«Önem arz etmek» تعبير…",["رسمي يعني يشكل أهمية","عامي يعني يمازح","يعني يرفض"],"رسمي يعني يشكل أهمية","يشيع في اللغة الرسمية والأكاديمية."],
["اختر المصدر في الجملة: «Okumak ufkumu genişletti.»",["Okumak","ufkumu","genişletti"],"Okumak","Okumak مصدر الفعل ويعمل اسماً في الجملة."]
]),
L(12,"Karşıtlık ve taviz bildiren yapılar — تراكيب التنازل والتعارض",[
["her ne kadar","مهما / على الرغم من أن"],["-se de","حتى لو / وإن"],["rağmen","رغم"],["bile","حتى"],["aksine","على العكس"],["tersine","بعكس ذلك"],["buna karşın","على النقيض من ذلك"],["oysa ki","في حين أن"]
],[
["على الرغم من ضيق الوقت، أكملنا العمل.","Zamanımız kısıtlı olmasına rağmen işi tamamladık."],
["حتى لو اختلفنا، يمكننا مواصلة الحوار.","Farklı düşünsek de diyaloğu sürdürebiliriz."],
["لم يكن القرار سهلاً؛ على العكس، تطلب دراسة طويلة.","Karar kolay değildi; aksine uzun bir inceleme gerektirdi."],
["مهما كانت الظروف، ينبغي احترام الاتفاق.","Koşullar ne olursa olsun anlaşmaya saygı gösterilmeli."]
],[
["«Buna karşın» تعني…",["على النقيض من ذلك","لهذا السبب","قبل ذلك"],"على النقيض من ذلك","تقدم فكرة مخالفة لما سبق."],
["«-se de» تؤدي معنى…",["حتى لو / وإن","لأن","بعد أن"],"حتى لو / وإن","تربط شرطاً أو تنازلاً بنتيجة لا يمنعها."],
["اختر معنى «aksine».",["على العكس","بالتأكيد","بالتدريج"],"على العكس","Aksine تستخدم لتصحيح توقع أو بيان العكس."],
["أي جملة فيها تنازل؟",["Yorgun olsam da çalışacağım.","Yorgunum çünkü çalıştım.","Çalıştıktan sonra dinlendim."],"Yorgun olsam da çalışacağım.","-sam da تفيد: حتى إن كنت متعباً."]
]),
L(13,"Olasılık, çıkarım ve kesinlik dereceleri — الاحتمال والاستنتاج ودرجات اليقين",[
["kuvvetle muhtemel","مرجح جداً"],["olası görünmek","يبدو محتملاً"],["çıkarım yapmak","يستنتج"],["kanıtlanmış olmak","يكون مثبتاً"],["şüphe uyandırmak","يثير الشك"],["kesin olmamak","لا يكون مؤكداً"],["öngörüde bulunmak","يتنبأ"],["ihtimal dışı","مستبعد"]
],[
["من المرجح أن يتأخر الإعلان بسبب المراجعة.","Duyurunun inceleme nedeniyle gecikmesi kuvvetle muhtemel."],
["لا يمكن استخلاص نتيجة مؤكدة من هذه البيانات وحدها.","Yalnızca bu verilerden kesin bir sonuç çıkarılamaz."],
["يثير التناقض في التقرير بعض الشكوك.","Rapordaki çelişki bazı şüpheler uyandırıyor."],
["يبدو أن الطلب سيزداد في الأشهر المقبلة.","Önümüzdeki aylarda talebin artması olası görünüyor."]
],[
["«Çıkarım yapmak» تعني…",["يستنتج","يعلن","يؤجل"],"يستنتج","Çıkarım هو استنتاج مبني على معلومات."],
["«İhtimal dışı» تعني…",["مستبعد","مؤكد","ضروري"],"مستبعد","تصف أمراً يقع خارج نطاق الاحتمال المتوقع."],
["أي صيغة تعبر عن يقين أقل؟",["Olası görünüyor.","Kesin olarak kanıtlandı.","Hiç şüphe yok."],"Olası görünüyor.","Görünüyor تعبر عن تقدير أو انطباع لا عن يقين قطعي."],
["«Öngörüde bulunmak» تعني…",["يتنبأ","يتذكر","يعتذر"],"يتنبأ","Öngörü توقع مبني على تحليل."]
]),
L(14,"Eleştiri, değerlendirme ve yapıcı geri bildirim — النقد والتقييم والملاحظات البنّاءة",[
["yapıcı eleştiri","نقد بنّاء"],["ölçüt","معيار"],["eksik yön","جانب ناقص"],["güçlü taraf","نقطة قوة"],["iyileştirme alanı","مجال للتحسين"],["nesnel değerlendirme","تقييم موضوعي"],["geri bildirimi dikkate almak","يأخذ الملاحظات في الحسبان"],["öneri geliştirmek","يطور اقتراحاً"]
],[
["ينبغي أن يستند التقييم إلى معايير واضحة.","Değerlendirme açık ölçütlere dayanmalı."],
["ركزت الملاحظات على الجوانب التي يمكن تحسينها.","Geri bildirim, geliştirilebilecek yönlere odaklandı."],
["يساعد النقد البنّاء على تطوير الأداء.","Yapıcı eleştiri performansın gelişmesine yardımcı olur."],
["أخذ الفريق الملاحظات في الحسبان وعدّل خطته.","Ekip geri bildirimi dikkate alarak planını değiştirdi."]
],[
["«Ölçüt» تعني…",["معيار","انطباع","عقبة"],"معيار","Ölçüt هو أساس أو معيار التقييم."],
["«Yapıcı eleştiri» تعني…",["نقد بنّاء","هجوم شخصي","رفض مطلق"],"نقد بنّاء","هدفه تحسين العمل لا التقليل من الشخص."],
["أي عبارة تصف تقييماً موضوعياً؟",["Belirlenen ölçütlere göre değerlendirdik.","Hiç beğenmedim.","Bence herkes yanılıyor."],"Belirlenen ölçütlere göre değerlendirdik.","ربط التقييم بمعايير معلنة يجعله أكثر موضوعية."],
["«Güçlü taraf» تعني…",["نقطة قوة","جانب ناقص","مشكلة طارئة"],"نقطة قوة","Güçlü قوي وtaraf جانب."]
]),
L(15,"Müzakere ve uzlaşma stratejileri — استراتيجيات التفاوض والتوصل إلى اتفاق",[
["karşılıklı taviz","تنازل متبادل"],["uzlaşma zemini","أرضية للتوافق"],["müzakereci","مفاوض"],["çıkar çatışması","تضارب مصالح"],["anlaşma şartı","شرط الاتفاق"],["orta yol bulmak","يجد حلاً وسطاً"],["teklif sunmak","يقدم عرضاً"],["anlaşmazlığı gidermek","يعالج الخلاف"]
],[
["بحث الطرفان عن أرضية مشتركة للتوافق.","Taraflar uzlaşma zemini aradı."],
["ساعد التنازل المتبادل على إنهاء الخلاف.","Karşılıklı taviz, anlaşmazlığın sona ermesine yardımcı oldu."],
["ينبغي توضيح شروط الاتفاق قبل التوقيع.","İmzalamadan önce anlaşma şartları açıklığa kavuşturulmalı."],
["اقترح الوسيط حلاً وسطاً يراعي مصالح الطرفين.","Arabulucu, iki tarafın çıkarlarını gözeten bir orta yol önerdi."]
],[
["«Çıkar çatışması» تعني…",["تضارب مصالح","تعاون ناجح","تبادل خبرات"],"تضارب مصالح","Çıkar مصلحة وçatışma صراع."],
["«Orta yol bulmak» تعني…",["يجد حلاً وسطاً","يرفض كل الحلول","يؤجل القرار"],"يجد حلاً وسطاً","تعبير اصطلاحي عن الوصول إلى حل مقبول للطرفين."],
["«Karşılıklı» تعني…",["متبادل","فردي","نهائي"],"متبادل","تصف فعلاً أو علاقة بين طرفين أو أكثر."],
["ما المقصود بـ«uzlaşma zemini»؟",["أرضية للتوافق","سبب الخلاف","نتيجة التصويت"],"أرضية للتوافق","هي النقاط المشتركة التي تسمح ببدء التسوية."]
]),
L(16,"Medya dili ve eleştirel okuma — لغة الإعلام والقراءة النقدية",[
["manşet","عنوان رئيسي"],["editoryal çizgi","الخط التحريري"],["kaynak güvenilirliği","موثوقية المصدر"],["bağlamından koparmak","يخرج من سياقه"],["kamuoyu oluşturmak","يشكل الرأي العام"],["yanlı haber","خبر متحيز"],["iddianın doğrulanması","التحقق من الادعاء"],["algı yönetimi","إدارة التصورات"]
],[
["قد يؤدي إخراج التصريح من سياقه إلى سوء الفهم.","Açıklamayı bağlamından koparmak yanlış anlaşılmaya yol açabilir."],
["ينبغي التحقق من الادعاء قبل نشره.","İddia yayımlanmadan önce doğrulanmalı."],
["يمكن للعنوان الرئيسي أن يؤثر في تصور القارئ.","Manşet, okuyucunun algısını etkileyebilir."],
["تختلف موثوقية المصادر الإعلامية من مؤسسة إلى أخرى.","Medya kaynaklarının güvenilirliği kurumdan kuruma değişir."]
],[
["«Manşet» تعني…",["عنوان رئيسي","تعليق ختامي","مصدر مجهول"],"عنوان رئيسي","Manşet هو العنوان الأبرز في الخبر."],
["«Yanlı haber» تعني…",["خبر متحيز","خبر مؤكد","خبر قديم"],"خبر متحيز","Yanlı تعني منحازاً أو غير محايد."],
["«Bağlamından koparmak» تعني…",["يخرج من سياقه","يترجم حرفياً","يلخص بدقة"],"يخرج من سياقه","قد يغير المعنى عندما تفصل العبارة عن سياقها."],
["ما السؤال النقدي الأهم عند قراءة خبر؟",["هل يمكن التحقق من المصدر والادعاء؟","هل العنوان مثير فقط؟","هل يوافق رأيي؟"],"هل يمكن التحقق من المصدر والادعاء؟","القراءة النقدية تفحص المصدر والأدلة والسياق."]
]),
L(17,"Çevre politikaları ve sürdürülebilir kalkınma — السياسات البيئية والتنمية المستدامة",[
["karbon ayak izi","بصمة كربونية"],["yenilenebilir kaynak","مصدر متجدد"],["atık yönetimi","إدارة النفايات"],["doğal yaşam alanı","موطن طبيعي"],["kaynak verimliliği","كفاءة الموارد"],["iklim uyumu","التكيف المناخي"],["emisyon azaltımı","خفض الانبعاثات"],["sürdürülebilir kalkınma","تنمية مستدامة"]
],[
["تهدف السياسة إلى خفض الانبعاثات على المدى الطويل.","Politika, uzun vadede emisyonları azaltmayı hedefliyor."],
["تساعد كفاءة الموارد على تقليل الهدر.","Kaynak verimliliği israfı azaltmaya yardımcı olur."],
["تتطلب التنمية المستدامة توازناً بين الاقتصاد والبيئة.","Sürdürülebilir kalkınma, ekonomi ile çevre arasında denge gerektirir."],
["ينبغي حماية المواطن الطبيعية عند التخطيط للمشروعات.","Projeler planlanırken doğal yaşam alanları korunmalı."]
],[
["«Karbon ayak izi» تعني…",["بصمة كربونية","تلوث ضوضائي","ممر بيئي"],"بصمة كربونية","تقدر انبعاثات الغازات المرتبطة بنشاط أو جهة."],
["«Yenilenebilir kaynak» تعني…",["مصدر متجدد","مورد نادر","نفاية صناعية"],"مصدر متجدد","مصدر يمكن تجدد طاقته أو موارده طبيعياً."],
["«Kaynak verimliliği» تعني…",["كفاءة الموارد","زيادة الاستهلاك","تأجيل الصيانة"],"كفاءة الموارد","تعني تحقيق فائدة أكبر باستخدام موارد أقل."],
["أي تعبير يشير إلى خفض الانبعاثات؟",["Emisyon azaltımı","Atık birikimi","Doğal yaşam"],"Emisyon azaltımı","Azaltım تعني التخفيض."]
]),
L(18,"İş dünyasında liderlik ve kurumsal kültür — القيادة وثقافة المؤسسات",[
["yetki devretmek","يفوض الصلاحيات"],["hesap verebilirlik","المساءلة"],["kurumsal kültür","ثقافة مؤسسية"],["paydaş","صاحب مصلحة"],["stratejik hedef","هدف استراتيجي"],["şeffaf yönetim","إدارة شفافة"],["performans göstergesi","مؤشر أداء"],["ekip motivasyonu","تحفيز الفريق"]
],[
["يعزز تفويض الصلاحيات استقلالية الفريق.","Yetki devretmek ekibin bağımsızlığını güçlendirir."],
["تتطلب الإدارة الشفافة مساءلة واضحة.","Şeffaf yönetim açık bir hesap verebilirlik gerektirir."],
["ينبغي إشراك أصحاب المصلحة في التخطيط.","Paydaşlar planlama sürecine dahil edilmeli."],
["تؤثر الثقافة المؤسسية في طريقة التعاون.","Kurumsal kültür iş birliği biçimini etkiler."]
],[
["«Paydaş» تعني…",["صاحب مصلحة","منافس","عميل مؤقت"],"صاحب مصلحة","Paydaş هو طرف يتأثر بالمشروع أو يؤثر فيه."],
["«Yetki devretmek» تعني…",["يفوض الصلاحيات","يلغي المسؤولية","يرفض التعاون"],"يفوض الصلاحيات","Yetki صلاحية وdevretmek نقل أو تفويض."],
["«Hesap verebilirlik» تعني…",["المساءلة","السرية","المرونة"],"المساءلة","تشير إلى وجوب تفسير القرارات وتحمل نتائجها."],
["«Performans göstergesi» تعني…",["مؤشر أداء","خطة تسويق","سجل حضور"],"مؤشر أداء","Göstergesi تعني مؤشر أو مقياس."]
]),
L(19,"Kültürel miras ve toplumsal dönüşüm — التراث الثقافي والتحول المجتمعي",[
["kültürel miras","تراث ثقافي"],["kuşaklar arası aktarım","انتقال بين الأجيال"],["toplumsal dönüşüm","تحول مجتمعي"],["somut olmayan miras","تراث غير مادي"],["koruma altına almak","يضع تحت الحماية"],["yerel kimlik","هوية محلية"],["geleneksel zanaat","حرفة تقليدية"],["kültürel süreklilik","استمرارية ثقافية"]
],[
["ينبغي نقل التراث الثقافي إلى الأجيال القادمة.","Kültürel miras gelecek kuşaklara aktarılmalı."],
["تسهم الحرف التقليدية في الحفاظ على الهوية المحلية.","Geleneksel zanaatlar yerel kimliğin korunmasına katkı sağlar."],
["يتغير المجتمع مع الحفاظ على بعض عناصره الثقافية.","Toplum, bazı kültürel unsurlarını koruyarak dönüşür."],
["أُدرجت الممارسة ضمن التراث غير المادي.","Uygulama somut olmayan miras kapsamına alındı."]
],[
["«Somut olmayan miras» تعني…",["تراث غير مادي","مبنى تاريخي","قطعة أثرية"],"تراث غير مادي","يشمل الممارسات والمعارف والتقاليد غير الملموسة."],
["«Yerel kimlik» تعني…",["هوية محلية","لغة أجنبية","هوية رقمية"],"هوية محلية","تشير إلى السمات التي تميز مجتمعاً أو مكاناً."],
["«Kuşaklar arası aktarım» تعني…",["انتقال بين الأجيال","هجرة جماعية","تغير موسمي"],"انتقال بين الأجيال","Kuşak جيل وaktarım نقل."],
["«Koruma altına almak» تعني…",["يضع تحت الحماية","يترك دون رعاية","يستبدل"],"يضع تحت الحماية","تعبير يعني اتخاذ تدابير للحفاظ على شيء."]
]),
L(20,"B2 bütünleşik görev: analiz, tartışma ve raporlama — مهمة B2 المتكاملة: التحليل والنقاش وإعداد التقرير",[
["verileri yorumlamak","يفسر البيانات"],["ana sav","الحجة الرئيسية"],["karşı argüman","حجة مضادة"],["kanıta dayandırmak","يستند إلى دليل"],["rapor taslağı","مسودة تقرير"],["tutarlı sonuç","استنتاج متماسك"],["sözlü savunma","دفاع شفهي"],["kaynakça hazırlamak","يعد قائمة مراجع"]
],[
["فسر البيانات قبل صياغة الاستنتاج.","Sonucu oluşturmadan önce verileri yorumla."],
["ادعم حجتك الرئيسية بأدلة موثوقة.","Ana savını güvenilir kanıtlarla destekle."],
["تناول التقرير الحجة المضادة أيضاً.","Rapor, karşı argümanı da ele aldı."],
["قدم الفريق دفاعاً شفهياً عن توصياته.","Ekip önerilerini sözlü olarak savundu."]
],[
["«Karşı argüman» تعني…",["حجة مضادة","عنوان التقرير","مصدر أولي"],"حجة مضادة","Argüman حجة وkarşı مضاد."],
["«Kaynakça hazırlamak» تعني…",["يعد قائمة مراجع","يحذف المصادر","يترجم العنوان"],"يعد قائمة مراجع","Kaynakça هي قائمة المصادر والمراجع."],
["ما الذي يدعم الحجة الأكاديمية؟",["أدلة ومصادر موثوقة","التكرار وحده","الانطباع الشخصي فقط"],"أدلة ومصادر موثوقة","الحجة القوية تستند إلى أدلة قابلة للفحص."],
["أي ترتيب أنسب للتقرير؟",["سؤال ومنهج ونتائج واستنتاج","استنتاج ثم عنوان فقط","قائمة كلمات بلا سياق"],"سؤال ومنهج ونتائج واستنتاج","التقرير المنظم يعرض السؤال والمنهج والنتائج ثم الاستنتاج."]
]),
);
})();
