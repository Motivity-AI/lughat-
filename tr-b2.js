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
]),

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

L(21,"Bilimsel gelişmeler ve etik tartışmalar — التطورات العلمية والنقاشات الأخلاقية",[
["bilimsel gelişme","تطور علمي"],["etik ilke","مبدأ أخلاقي"],["araştırma etiği","أخلاقيات البحث"],["deney grubu","مجموعة تجريبية"],["gözlem yapmak","يجري ملاحظة"],["bulguları paylaşmak","يشارك النتائج"],["olası yan etki","أثر جانبي محتمل"],["bilgilendirilmiş onam","موافقة مستنيرة"]
],[
["يجب أن تراعي الأبحاث المبادئ الأخلاقية.","Araştırmalar etik ilkeleri dikkate almalı."],
["شارك الفريق النتائج بعد مراجعة البيانات.","Ekip, verileri inceledikten sonra bulguları paylaştı."],
["ينبغي الحصول على موافقة مستنيرة من المشاركين.","Katılımcılardan bilgilendirilmiş onam alınmalı."],
["أثار التطور العلمي نقاشاً عاماً حول المسؤولية.","Bilimsel gelişme, sorumluluk konusunda kamuoyunda tartışma başlattı."]
],[
["«Araştırma etiği» تعني…",["أخلاقيات البحث","خطة التسويق","نتائج التجربة"],"أخلاقيات البحث","تشير إلى القواعد الأخلاقية التي توجه إجراء البحث."],
["«Bilgilendirilmiş onam» تعني…",["موافقة مستنيرة","موافقة شفهية عابرة","تقرير نهائي"],"موافقة مستنيرة","تعني موافقة الشخص بعد فهم المعلومات ذات الصلة."],
["«Bulguları paylaşmak» تعني…",["يشارك النتائج","يخفي البيانات","يغير الفرضية"],"يشارك النتائج","Bulgu نتيجة أو اكتشاف وpaylaşmak المشاركة."],
["أي عنصر أساسي في البحث المسؤول؟",["حماية المشاركين والشفافية","إخفاء المنهج","تغيير النتائج لإرضاء الجمهور"],"حماية المشاركين والشفافية","أخلاقيات البحث تتطلب احترام المشاركين ونزاهة عرض النتائج."]
]),
L(22,"Finansal okuryazarlık ve ekonomik kararlar — الثقافة المالية والقرارات الاقتصادية",[
["bütçe açığı","عجز في الميزانية"],["tasarruf oranı","معدل الادخار"],["faiz yükü","عبء الفائدة"],["gelir dağılımı","توزيع الدخل"],["satın alma gücü","القوة الشرائية"],["risk değerlendirmesi","تقييم المخاطر"],["maliyet hesabı","حساب التكلفة"],["finansal istikrar","استقرار مالي"]
],[
["أدى ارتفاع الأسعار إلى تراجع القوة الشرائية.","Fiyat artışları satın alma gücünün azalmasına yol açtı."],
["ينبغي تقييم المخاطر قبل اتخاذ قرار مالي.","Finansal karar vermeden önce risk değerlendirmesi yapılmalı."],
["يساعد إعداد الميزانية على متابعة النفقات.","Bütçe hazırlamak harcamaları takip etmeye yardımcı olur."],
["ناقش التقرير أسباب العجز في الميزانية.","Rapor, bütçe açığının nedenlerini ele aldı."]
],[
["«Satın alma gücü» تعني…",["القوة الشرائية","قوة التفاوض","حجم الإنتاج"],"القوة الشرائية","تصف قدرة الدخل على شراء السلع والخدمات."],
["«Bütçe açığı» تعني…",["عجز في الميزانية","فائض تجاري","معدل الادخار"],"عجز في الميزانية","يحدث عندما تتجاوز النفقات الإيرادات."],
["«Tasarruf oranı» تعني…",["معدل الادخار","معدل التضخم","نسبة الضرائب"],"معدل الادخار","Tasarruf ادخار وoran نسبة."],
["أي قرار أكثر اتزاناً؟",["مقارنة التكاليف والمخاطر قبل الالتزام","الاعتماد على إعلان واحد","تجاهل المصروفات"],"مقارنة التكاليف والمخاطر قبل الالتزام","القرار الواعي يستند إلى معلومات ومقارنة المخاطر."]
]),
L(23,"Hukuki süreçler ve vatandaşlık hakları — الإجراءات القانونية وحقوق المواطنة",[
["yasal yükümlülük","التزام قانوني"],["itiraz dilekçesi","طلب اعتراض خطي"],["başvuru süresi","مهلة التقديم"],["hak ihlali","انتهاك حق"],["resmî kayıt","سجل رسمي"],["uzlaşma yolu","مسار التسوية"],["hukuki danışmanlık","استشارة قانونية"],["eşit muamele","معاملة متساوية"]
],[
["ينبغي تقديم الاعتراض ضمن المهلة المحددة.","İtiraz, belirlenen başvuru süresi içinde sunulmalı."],
["يضمن السجل الرسمي توثيق المعاملة.","Resmî kayıt işlemin belgelenmesini sağlar."],
["تتطلب الإجراءات معاملة متساوية للجميع.","Süreçler herkes için eşit muamele gerektirir."],
["طلب المواطن استشارة قانونية قبل اتخاذ القرار.","Vatandaş karar vermeden önce hukuki danışmanlık istedi."]
],[
["«Hak ihlali» تعني…",["انتهاك حق","منح ترخيص","تسوية مالية"],"انتهاك حق","Hak حق وihlal انتهاك."],
["«Başvuru süresi» تعني…",["مهلة التقديم","تاريخ الميلاد","مدة الاجتماع"],"مهلة التقديم","هي الفترة المحددة لتقديم الطلب."],
["«Eşit muamele» تعني…",["معاملة متساوية","معاملة تفضيلية","إجراء سري"],"معاملة متساوية","تدل على تطبيق المعايير دون تمييز."],
["ماذا ينبغي التحقق منه قبل تقديم اعتراض؟",["المهلة والإجراءات والوثائق المطلوبة","آراء غير موثقة فقط","عنوان الصحيفة"],"المهلة والإجراءات والوثائق المطلوبة","التحقق من المتطلبات الإجرائية يساعد على تقديم الطلب بصورة صحيحة."]
]),
L(24,"Dijital dönüşüm ve veri güvenliği — التحول الرقمي وأمن البيانات",[
["kişisel veri","بيانات شخصية"],["veri ihlali","اختراق بيانات"],["şifreleme yöntemi","طريقة تشفير"],["erişim yetkisi","صلاحية الوصول"],["dijital kimlik","هوية رقمية"],["güvenlik açığı","ثغرة أمنية"],["yedekleme yapmak","ينشئ نسخة احتياطية"],["veri gizliliği","خصوصية البيانات"]
],[
["ينبغي حماية البيانات الشخصية من الوصول غير المصرح به.","Kişisel veriler yetkisiz erişime karşı korunmalı."],
["تساعد النسخ الاحتياطية على تقليل خطر فقدان الملفات.","Yedekleme yapmak dosya kaybı riskini azaltmaya yardımcı olur."],
["اكتشف الفريق ثغرة أمنية في النظام.","Ekip sistemde bir güvenlik açığı tespit etti."],
["يجب توضيح صلاحيات الوصول لكل مستخدم.","Her kullanıcı için erişim yetkileri açıkça belirlenmeli."]
],[
["«Veri ihlali» تعني…",["اختراق بيانات","نسخ احتياطي","تحديث برنامج"],"اختراق بيانات","تشير إلى وصول أو كشف غير مصرح به للبيانات."],
["«Şifreleme» ترتبط بـ…",["التشفير","الطباعة","التصميم"],"التشفير","Şifreleme وسيلة لتحويل البيانات إلى صيغة محمية."],
["«Erişim yetkisi» تعني…",["صلاحية الوصول","سرعة الإنترنت","سعة التخزين"],"صلاحية الوصول","تحدد من يستطيع الاطلاع على مورد أو تعديله."],
["أي ممارسة تدعم أمن البيانات؟",["تحديث الأنظمة وتقييد الصلاحيات","مشاركة كلمات المرور","تعطيل النسخ الاحتياطي"],"تحديث الأنظمة وتقييد الصلاحيات","التحديث وإدارة الصلاحيات يقللان المخاطر الأمنية."]
]),
L(25,"Göç, kentleşme ve toplumsal uyum — الهجرة والتحضر والاندماج المجتمعي",[
["göç dalgası","موجة هجرة"],["barınma ihtiyacı","حاجة إلى السكن"],["toplumsal uyum","اندماج مجتمعي"],["kentsel altyapı","بنية تحتية حضرية"],["nüfus yoğunluğu","كثافة سكانية"],["sosyal hizmet","خدمة اجتماعية"],["kültürlerarası diyalog","حوار بين الثقافات"],["yerel yönetim","إدارة محلية"]
],[
["تؤثر الهجرة في احتياجات المدن إلى الخدمات.","Göç, kentlerin hizmet ihtiyaçlarını etkiliyor."],
["تتطلب الكثافة السكانية تخطيطاً للبنية التحتية.","Nüfus yoğunluğu altyapı planlaması gerektirir."],
["يساعد الحوار بين الثقافات على تعزيز التفاهم.","Kültürlerarası diyalog karşılıklı anlayışı güçlendirir."],
["تؤدي الإدارات المحلية دوراً مهماً في توفير الخدمات.","Yerel yönetimler hizmetlerin sunulmasında önemli rol oynar."]
],[
["«Toplumsal uyum» تعني…",["اندماج مجتمعي","تنافس اقتصادي","توسع صناعي"],"اندماج مجتمعي","تشير إلى مشاركة الأفراد في المجتمع وتفاعلهم فيه."],
["«Nüfus yoğunluğu» تعني…",["كثافة سكانية","معدل البطالة","مستوى الدخل"],"كثافة سكانية","تصف عدد السكان بالنسبة إلى مساحة معينة."],
["«Barınma ihtiyacı» تعني…",["حاجة إلى السكن","حاجة إلى الترفيه","حاجة إلى النقل"],"حاجة إلى السكن","Barınma تعني الإيواء أو السكن."],
["ما الذي يدعم التخطيط الحضري الشامل؟",["التشاور مع السكان وتحليل الاحتياجات","تجاهل الفئات المختلفة","الاعتماد على تقدير واحد"],"التشاور مع السكان وتحليل الاحتياجات","التخطيط الجيد يستند إلى احتياجات المجتمع وبياناته."]
]),
L(26,"Eğitim sistemleri ve yaşam boyu öğrenme — أنظمة التعليم والتعلم مدى الحياة",[
["öğrenme çıktısı","مخرج تعليمي"],["eleştirel düşünme","تفكير نقدي"],["öz değerlendirme","تقييم ذاتي"],["beceri kazanımı","اكتساب مهارة"],["öğretim yöntemi","طريقة تدريس"],["eğitim politikası","سياسة تعليمية"],["akademik danışman","مرشد أكاديمي"],["sürekli gelişim","تطور مستمر"]
],[
["ينبغي أن تعكس مخرجات التعلم المهارات المستهدفة.","Öğrenme çıktıları hedeflenen becerileri yansıtmalı."],
["يساعد التقييم الذاتي المتعلم على تحديد احتياجاته.","Öz değerlendirme, öğrenenin ihtiyaçlarını belirlemesine yardımcı olur."],
["يعزز التفكير النقدي القدرة على تحليل المعلومات.","Eleştirel düşünme bilgileri çözümleme becerisini geliştirir."],
["يتطلب التعلم مدى الحياة الفضول والانضباط.","Yaşam boyu öğrenme merak ve disiplin gerektirir."]
],[
["«Öğrenme çıktısı» تعني…",["مخرج تعليمي","رسوم دراسية","جدول امتحانات"],"مخرج تعليمي","يصف ما يتوقع أن يعرفه المتعلم أو يستطيع أداءه."],
["«Öz değerlendirme» تعني…",["تقييم ذاتي","تقييم خارجي","تقييم مالي"],"تقييم ذاتي","يقوم المتعلم بمراجعة أدائه وتقدمه بنفسه."],
["«Eleştirel düşünme» تعني…",["تفكير نقدي","حفظ آلي","تخمين سريع"],"تفكير نقدي","تعني فحص الأدلة وتحليل الأفكار قبل الحكم."],
["أي هدف يناسب التعلم مدى الحياة؟",["تطوير المهارات باستمرار","التوقف بعد شهادة واحدة","تجنب المعرفة الجديدة"],"تطوير المهارات باستمرار","التعلم المستمر يتكيف مع تغير المعرفة والعمل."]
]),
L(27,"İletişim psikolojisi ve çatışma çözümü — سيكولوجية التواصل وحل النزاعات",[
["aktif dinleme","استماع فعّال"],["duygusal zekâ","ذكاء عاطفي"],["çatışma çözümü","حل النزاع"],["empati kurmak","يتعاطف"],["yanlış anlaşılma","سوء فهم"],["sınır koymak","يضع حدوداً"],["ortak çözüm","حل مشترك"],["duyguları ifade etmek","يعبر عن المشاعر"]
],[
["يساعد الاستماع الفعال على تقليل سوء الفهم.","Aktif dinleme yanlış anlaşılmaları azaltmaya yardımcı olur."],
["ينبغي التعبير عن المشاعر باحترام ووضوح.","Duygular saygılı ve açık bir şekilde ifade edilmeli."],
["تتطلب التسوية فهم وجهات النظر المختلفة.","Uzlaşma, farklı bakış açılarını anlamayı gerektirir."],
["يمكن وضع حدود واضحة دون التقليل من شأن الآخرين.","Başkalarını küçümsemeden açık sınırlar koymak mümkündür."]
],[
["«Aktif dinleme» تعني…",["استماع فعّال","حديث متواصل","تجاهل"],"استماع فعّال","يتضمن الانتباه وإعادة الصياغة وطلب التوضيح."],
["«Empati kurmak» تعني…",["يتعاطف","يصدر حكماً","يقاطع"],"يتعاطف","يعني محاولة فهم مشاعر ووجهة نظر الطرف الآخر."],
["«Sınır koymak» تعني…",["يضع حدوداً","يغير الموضوع","يعتذر دائماً"],"يضع حدوداً","يشير إلى توضيح ما هو مقبول وما ليس كذلك."],
["ما الاستجابة الأفضل عند سوء الفهم؟",["طلب التوضيح والاستماع للطرف الآخر","افتراض النية السيئة فوراً","إنهاء الحوار دون تفسير"],"طلب التوضيح والاستماع للطرف الآخر","التوضيح والاستماع يساعدان على معالجة الخلاف."]
]),
L(28,"Proje yönetimi ve stratejik planlama — إدارة المشروعات والتخطيط الاستراتيجي",[
["kilometre taşı","مرحلة رئيسية"],["iş paketi","حزمة عمل"],["risk azaltma","تقليل المخاطر"],["kaynak tahsisi","تخصيص الموارد"],["zaman çizelgesi","جدول زمني"],["hedef kitle","جمهور مستهدف"],["başarı ölçütü","معيار نجاح"],["uygulama planı","خطة تنفيذ"]
],[
["حدد الفريق المراحل الرئيسية قبل بدء التنفيذ.","Ekip, uygulamaya başlamadan önce kilometre taşlarını belirledi."],
["يتطلب المشروع تخصيصاً فعالاً للموارد.","Proje, kaynakların etkili biçimde tahsis edilmesini gerektiriyor."],
["يساعد الجدول الزمني على متابعة التقدم.","Zaman çizelgesi ilerlemeyi takip etmeye yardımcı olur."],
["ينبغي تحديث خطة التنفيذ عند ظهور مخاطر جديدة.","Yeni riskler ortaya çıktığında uygulama planı güncellenmeli."]
],[
["«Kaynak tahsisi» تعني…",["تخصيص الموارد","جمع الآراء","إلغاء الميزانية"],"تخصيص الموارد","Tahsisi تعني التخصيص وkaynak الموارد."],
["«Kilometre taşı» في إدارة المشروعات تعني…",["مرحلة رئيسية","وسيلة نقل","تكلفة ثابتة"],"مرحلة رئيسية","تستخدم مجازياً لنقطة إنجاز مهمة في المشروع."],
["«Zaman çizelgesi» تعني…",["جدول زمني","قائمة مشتريات","تقرير مالي"],"جدول زمني","تحدد الأنشطة ومواعيد تنفيذها."],
["ما الذي يميز الخطة الاستراتيجية الجيدة؟",["أهداف قابلة للقياس ومراجعة دورية","أهداف غامضة بلا مسؤوليات","تجاهل المخاطر"],"أهداف قابلة للقياس ومراجعة دورية","القياس والمراجعة يتيحان متابعة التنفيذ وتصحيح المسار."]
]),
L(29,"Edebiyat, sanat ve yorumlama — الأدب والفن والتأويل",[
["anlatıcı bakış açısı","وجهة نظر الراوي"],["sembolik anlatım","تعبير رمزي"],["metafor","استعارة"],["karakter gelişimi","تطور الشخصية"],["sanatsal üslup","أسلوب فني"],["eleştirel yorum","قراءة نقدية"],["çok katmanlı anlam","معنى متعدد الطبقات"],["estetik değer","قيمة جمالية"]
],[
["يتغير فهم الرواية بحسب وجهة نظر الراوي.","Romanın yorumu anlatıcının bakış açısına göre değişir."],
["يستخدم الكاتب الرمز للتعبير عن أفكار معقدة.","Yazar, karmaşık düşünceleri ifade etmek için sembolik anlatımdan yararlanır."],
["تمنح الاستعارة النص معنى إضافياً.","Metafor, metne ek bir anlam katmanı kazandırır."],
["يعكس تطور الشخصية التحولات التي تمر بها.","Karakter gelişimi, kişinin yaşadığı dönüşümleri yansıtır."]
],[
["«Metafor» تعني…",["استعارة","سيرة ذاتية","حوار مباشر"],"استعارة","Metafor ينقل المعنى عبر تشبيه أو صورة غير حرفية."],
["«Anlatıcı bakış açısı» تعني…",["وجهة نظر الراوي","عنوان الكتاب","زمن النشر"],"وجهة نظر الراوي","تحدد المنظور الذي تُروى الأحداث من خلاله."],
["«Çok katmanlı anlam» تعني…",["معنى متعدد الطبقات","معنى حرفي واحد","غياب المعنى"],"معنى متعدد الطبقات","يشير إلى وجود مستويات مختلفة للتفسير."],
["ما الذي يدرسه النقد الأدبي؟",["البنية والأسلوب والدلالات","عدد صفحات الكتاب فقط","سعر الطباعة فقط"],"البنية والأسلوب والدلالات","القراءة النقدية تحلل كيفية بناء النص ومعانيه."]
]),
L(30,"B2 bütünleşik görev: politika önerisi ve savunma — مهمة B2 المتكاملة: مقترح سياسة والدفاع عنه",[
["politika önerisi","مقترح سياسة"],["etki analizi","تحليل الأثر"],["uygulama takvimi","جدول التنفيذ"],["paydaş görüşü","رأي صاحب مصلحة"],["gerekçeli karar","قرار معلل"],["izleme mekanizması","آلية متابعة"],["ölçülebilir hedef","هدف قابل للقياس"],["değerlendirme raporu","تقرير تقييم"]
],[
["يجب أن يستند مقترح السياسة إلى تحليل للأثر.","Politika önerisi bir etki analizine dayanmalı."],
["أدرج الفريق آراء أصحاب المصلحة في التقرير.","Ekip, paydaş görüşlerini rapora dahil etti."],
["تحتاج الخطة إلى أهداف قابلة للقياس وآلية متابعة.","Plan, ölçülebilir hedeflere ve bir izleme mekanizmasına ihtiyaç duyuyor."],
["دافع المتحدث عن القرار بأسباب وبيانات واضحة.","Konuşmacı kararı açık gerekçeler ve verilerle savundu."]
],[
["«Etki analizi» تعني…",["تحليل الأثر","تحليل الخطاب","تحليل التكلفة فقط"],"تحليل الأثر","يقيم النتائج المتوقعة لسياسة أو مشروع."],
["«Gerekçeli karar» تعني…",["قرار معلل","قرار عشوائي","قرار مؤجل"],"قرار معلل","Gerekçeli يعني مدعوماً بأسباب واضحة."],
["«İzleme mekanizması» تعني…",["آلية متابعة","خطة إلغاء","قائمة حضور"],"آلية متابعة","تحدد كيف تتم مراقبة التنفيذ والنتائج."],
["ما الذي يجعل عرض المقترح مقنعاً؟",["أدلة وأهداف واضحة وخطة قابلة للتنفيذ","شعارات بلا بيانات","تجاهل الاعتراضات"],"أدلة وأهداف واضحة وخطة قابلة للتنفيذ","العرض القوي يربط المشكلة بالأدلة والحل وآلية التقييم."]
]),

L(31,"Kriz yönetimi ve kurumsal dayanıklılık — إدارة الأزمات والمرونة المؤسسية",[
["kriz yönetimi","إدارة الأزمات"],["acil durum planı","خطة طوارئ"],["risk senaryosu","سيناريو مخاطر"],["iş sürekliliği","استمرارية الأعمال"],["kriz iletişimi","التواصل وقت الأزمة"],["önleyici tedbir","إجراء وقائي"],["kaynakları seferber etmek","يحشد الموارد"],["durum değerlendirmesi","تقييم الوضع"]
],[
["ينبغي اختبار خطة الطوارئ بانتظام.","Acil durum planı düzenli olarak test edilmeli."],
["التواصل الواضح يقلل الالتباس أثناء الأزمة.","Açık iletişim kriz sırasında belirsizliği azaltır."],
["أجرى الفريق تقييماً للوضع قبل توزيع المهام.","Ekip görevleri dağıtmadan önce durum değerlendirmesi yaptı."],
["تساعد استمرارية الأعمال على الحد من آثار الانقطاع.","İş sürekliliği, kesintinin etkilerini sınırlamaya yardımcı olur."]
],[
["«İş sürekliliği» تعني…",["استمرارية الأعمال","تغيير الوظائف","تأجيل المشروع"],"استمرارية الأعمال","تشير إلى قدرة المؤسسة على مواصلة أعمالها الأساسية."],
["«Önleyici tedbir» تعني…",["إجراء وقائي","نتيجة نهائية","طلب تعويض"],"إجراء وقائي","Önleyici وقائي وtedbir إجراء."],
["«Kriz iletişimi» تعني…",["التواصل وقت الأزمة","التسويق الموسمي","المراسلات الشخصية"],"التواصل وقت الأزمة","هو تنظيم الرسائل والمعلومات خلال الأزمة."],
["ما الخطوة الأنسب عند ظهور أزمة؟",["تقييم الوضع وتفعيل خطة الطوارئ","نشر معلومات غير مؤكدة","إخفاء المخاطر عن الفريق"],"تقييم الوضع وتفعيل خطة الطوارئ","الاستجابة الفعالة تبدأ بالمعلومات الموثوقة وخطة واضحة."]
]),
L(32,"Akademik yazım ve kaynak gösterme — الكتابة الأكاديمية والتوثيق",[
["alıntı yapmak","يقتبس"],["atıf vermek","يوثق مرجعاً"],["özgün katkı","إسهام أصيل"],["literatür taraması","مراجعة الأدبيات"],["dipnot","حاشية سفلية"],["kaynakça","قائمة المراجع"],["intihal","انتحال علمي"],["araştırma sorusu","سؤال بحثي"]
],[
["يجب توثيق الاقتباسات وفق أسلوب موحد.","Alıntılar tutarlı bir biçimde kaynak gösterilerek kullanılmalı."],
["تساعد مراجعة الأدبيات على تحديد الفجوة البحثية.","Literatür taraması araştırma boşluğunu belirlemeye yardımcı olur."],
["ينبغي أن يعكس النص إسهام الباحث الأصيل.","Metin araştırmacının özgün katkısını yansıtmalı."],
["يعد الانتحال مخالفة للنزاهة الأكاديمية.","İntihal akademik dürüstlüğe aykırı bir davranıştır."]
],[
["«İntihal» تعني…",["انتحال علمي","مراجعة لغوية","ملخص تنفيذي"],"انتحال علمي","تعني تقديم عمل أو أفكار الغير على أنها ملكك دون توثيق."],
["«Atıf vermek» تعني…",["يوثق مرجعاً","يحذف فقرة","يغير العنوان"],"يوثق مرجعاً","Atıf إحالة مرجعية وvermek تقديمها."],
["«Literatür taraması» تعني…",["مراجعة الأدبيات","تجربة مخبرية","استبيان ميداني"],"مراجعة الأدبيات","تستعرض الدراسات السابقة المرتبطة بموضوع البحث."],
["ما الذي يمنع الانتحال؟",["توثيق الأفكار والاقتباسات بوضوح","إخفاء أسماء المؤلفين","نسخ النص دون إشارة"],"توثيق الأفكار والاقتباسات بوضوح","التوثيق يميز بين أفكار الباحث ومصادره."]
]),
L(33,"İş hukuku ve profesyonel etik — قانون العمل والأخلاقيات المهنية",[
["iş sözleşmesi","عقد عمل"],["çalışma koşulları","ظروف العمل"],["mesleki etik","أخلاقيات مهنية"],["çıkar beyanı","إفصاح عن المصالح"],["gizlilik yükümlülüğü","التزام السرية"],["eşit fırsat","تكافؤ الفرص"],["iş güvencesi","الأمان الوظيفي"],["etik ihlal","مخالفة أخلاقية"]
],[
["يجب أن تكون شروط العمل واضحة للطرفين.","Çalışma koşulları her iki taraf için açık olmalı."],
["يتطلب الدور المهني احترام التزام السرية.","Mesleki rol, gizlilik yükümlülüğüne saygı göstermeyi gerektirir."],
["يساعد الإفصاح عن المصالح على تعزيز الشفافية.","Çıkar beyanı şeffaflığı güçlendirmeye yardımcı olur."],
["ينبغي توفير فرص متكافئة لجميع المتقدمين.","Tüm başvuru sahiplerine eşit fırsat sağlanmalı."]
],[
["«Gizlilik yükümlülüğü» تعني…",["التزام السرية","ساعات إضافية","إجازة سنوية"],"التزام السرية","Gizlilik سرية وyükümlülük التزام."],
["«Eşit fırsat» تعني…",["تكافؤ الفرص","توزيع الأرباح","تغيير المسمى"],"تكافؤ الفرص","تعني إتاحة فرص عادلة دون تمييز."],
["«Çıkar beyanı» تعني…",["إفصاح عن المصالح","طلب إجازة","تقرير مبيعات"],"إفصاح عن المصالح","يعلن الشخص المصالح التي قد تؤثر في حياده."],
["أي سلوك يعكس أخلاقيات العمل؟",["الإفصاح عن تضارب المصالح","استغلال معلومات سرية","تمييز المتقدمين"],"الإفصاح عن تضارب المصالح","الشفافية وتجنب تضارب المصالح من مبادئ السلوك المهني."]
]),
L(34,"Pazarlama, tüketici davranışı ve marka konumlandırma — التسويق وسلوك المستهلك وتموضع العلامة",[
["pazar araştırması","بحث السوق"],["tüketici eğilimi","توجه المستهلك"],["marka konumlandırma","تموضع العلامة التجارية"],["değer önerisi","عرض القيمة"],["müşteri sadakati","ولاء العملاء"],["hedef segment","الشريحة المستهدفة"],["rekabet avantajı","ميزة تنافسية"],["talep tahmini","توقع الطلب"]
],[
["تساعد أبحاث السوق على فهم توجهات المستهلكين.","Pazar araştırması tüketici eğilimlerini anlamaya yardımcı olur."],
["يجب أن يوضح عرض القيمة فائدة المنتج.","Değer önerisi ürünün faydasını açıkça ortaya koymalı."],
["تعزز الخدمة الجيدة ولاء العملاء.","İyi hizmet müşteri sadakatini artırır."],
["تستند توقعات الطلب إلى بيانات السوق.","Talep tahmini pazar verilerine dayanır."]
],[
["«Marka konumlandırma» تعني…",["تموضع العلامة التجارية","تصميم العبوة","تخفيض السعر"],"تموضع العلامة التجارية","تصف الصورة والمكانة التي تريد العلامة ترسيخها في ذهن الجمهور."],
["«Müşteri sadakati» تعني…",["ولاء العملاء","تردد العملاء","شكاوى العملاء"],"ولاء العملاء","Sadakat تعني الولاء والاستمرار في التعامل."],
["«Değer önerisi» تعني…",["عرض القيمة","تكلفة الإنتاج","خطة التوزيع"],"عرض القيمة","توضح سبب اختيار العميل للمنتج أو الخدمة."],
["ما الذي يساعد على تحديد الشريحة المستهدفة؟",["تحليل احتياجات وسلوك العملاء","اختيار الجمهور عشوائياً","تجاهل بيانات السوق"],"تحليل احتياجات وسلوك العملاء","تقسيم السوق يعتمد على خصائص واحتياجات قابلة للتحليل."]
]),
L(35,"Enerji dönüşümü ve yeşil ekonomi — تحول الطاقة والاقتصاد الأخضر",[
["enerji dönüşümü","تحول الطاقة"],["temiz teknoloji","تقنية نظيفة"],["enerji depolama","تخزين الطاقة"],["şebeke kapasitesi","سعة الشبكة"],["yeşil yatırım","استثمار أخضر"],["enerji verimliliği","كفاءة الطاقة"],["düşük karbonlu üretim","إنتاج منخفض الكربون"],["teşvik mekanizması","آلية تحفيز"]
],[
["يتطلب تحول الطاقة استثمارات طويلة الأجل.","Enerji dönüşümü uzun vadeli yatırımlar gerektirir."],
["تساعد تقنيات التخزين على موازنة إمدادات الكهرباء.","Depolama teknolojileri elektrik arzını dengelemeye yardımcı olur."],
["تقلل كفاءة الطاقة من الاستهلاك غير الضروري.","Enerji verimliliği gereksiz tüketimi azaltır."],
["يمكن لآليات التحفيز دعم الابتكار النظيف.","Teşvik mekanizmaları temiz yeniliği destekleyebilir."]
],[
["«Enerji depolama» تعني…",["تخزين الطاقة","إنتاج الوقود","توزيع المياه"],"تخزين الطاقة","Depolama تعني التخزين."],
["«Düşük karbonlu üretim» تعني…",["إنتاج منخفض الكربون","إنتاج مرتفع التكلفة","إنتاج موسمي"],"إنتاج منخفض الكربون","تشير إلى عمليات إنتاج بانبعاثات كربونية أقل."],
["«Yeşil yatırım» تعني…",["استثمار أخضر","استثمار قصير الأجل فقط","استثمار عقاري حصراً"],"استثمار أخضر","يرتبط بمشروعات تدعم الاستدامة البيئية."],
["ما الذي يميز الاقتصاد الأخضر؟",["كفاءة الموارد وخفض الأثر البيئي","زيادة الهدر","تجاهل الانبعاثات"],"كفاءة الموارد وخفض الأثر البيئي","يسعى إلى الجمع بين النشاط الاقتصادي والاستدامة."]
]),
L(36,"Küresel ticaret ve tedarik zinciri — التجارة العالمية وسلسلة الإمداد",[
["tedarik zinciri","سلسلة الإمداد"],["gümrük işlemi","إجراء جمركي"],["lojistik maliyeti","تكلفة لوجستية"],["ithalat kotası","حصة استيراد"],["ihracat pazarı","سوق تصدير"],["stok yönetimi","إدارة المخزون"],["teslim süresi","مدة التسليم"],["ticaret anlaşması","اتفاقية تجارية"]
],[
["قد تؤثر التأخيرات في سلسلة الإمداد على الإنتاج.","Tedarik zincirindeki gecikmeler üretimi etkileyebilir."],
["تختلف الإجراءات الجمركية باختلاف نوع البضائع.","Gümrük işlemleri malların türüne göre değişir."],
["تساعد إدارة المخزون على تجنب النقص والفائض.","Stok yönetimi eksikliği ve fazlalığı önlemeye yardımcı olur."],
["تحدد الاتفاقية التجارية شروط التبادل بين الأطراف.","Ticaret anlaşması taraflar arasındaki değişim koşullarını belirler."]
],[
["«Tedarik zinciri» تعني…",["سلسلة الإمداد","سلسلة الإنتاج الفني","قائمة العملاء"],"سلسلة الإمداد","تصف مراحل توفير المواد والمنتجات حتى وصولها."],
["«Teslim süresi» تعني…",["مدة التسليم","مدة الضمان","فترة الإعلان"],"مدة التسليم","تشير إلى الوقت اللازم لتسليم الطلب."],
["«Stok yönetimi» تعني…",["إدارة المخزون","إدارة الموظفين","إدارة العقود"],"إدارة المخزون","تنظم مستويات المخزون وحركته."],
["ما الذي يقلل اضطراب الإمداد؟",["تنويع الموردين ومتابعة المخاطر","الاعتماد على مصدر واحد دائماً","إهمال مواعيد الشحن"],"تنويع الموردين ومتابعة المخاطر","تنويع المصادر والاستعداد للمخاطر يعززان مرونة الإمداد."]
]),
L(37,"İstatistik, veri görselleştirme ve yorum — الإحصاء وتمثيل البيانات وتفسيرها",[
["örneklem büyüklüğü","حجم العينة"],["ortalama değer","القيمة المتوسطة"],["medyan","الوسيط"],["dağılım","التوزيع"],["eğilim çizgisi","خط الاتجاه"],["istatistiksel anlamlılık","دلالة إحصائية"],["veri görselleştirme","تصوير البيانات"],["yanıltıcı grafik","رسم بياني مضلل"]
],[
["قد تتأثر النتائج بحجم العينة.","Sonuçlar örneklem büyüklüğünden etkilenebilir."],
["لا يوضح المتوسط وحده شكل توزيع البيانات.","Ortalama değer tek başına veri dağılımını açıklamaz."],
["قد يؤدي الرسم المضلل إلى استنتاج خاطئ.","Yanıltıcı grafik yanlış bir çıkarıma yol açabilir."],
["ينبغي تفسير الدلالة الإحصائية ضمن سياق الدراسة.","İstatistiksel anlamlılık araştırmanın bağlamı içinde yorumlanmalı."]
],[
["«Medyan» تعني…",["الوسيط","المتوسط الحسابي","المدى"],"الوسيط","هو القيمة التي تقع في منتصف البيانات المرتبة."],
["«Örneklem büyüklüğü» تعني…",["حجم العينة","عدد المتغيرات","معدل الخطأ"],"حجم العينة","تصف عدد العناصر المشاركة في العينة."],
["«Yanıltıcı grafik» تعني…",["رسم بياني مضلل","رسم توضيحي دقيق","جدول زمني"],"رسم بياني مضلل","قد يعرض المحاور أو المقاييس بطريقة تؤثر في فهم البيانات."],
["ما الممارسة الأفضل عند عرض البيانات؟",["توضيح المحاور ومصدر البيانات والسياق","حذف الوحدات","اختيار مقياس يخفي الفروق"],"توضيح المحاور ومصدر البيانات والسياق","الشفافية تساعد الجمهور على تفسير الرسم بصورة صحيحة."]
]),
L(38,"Diplomasi ve uluslararası ilişkiler — الدبلوماسية والعلاقات الدولية",[
["ikili ilişkiler","علاقات ثنائية"],["diplomatik temsil","تمثيل دبلوماسي"],["ortak bildiri","بيان مشترك"],["müzakere masası","طاولة المفاوضات"],["insani yardım","مساعدات إنسانية"],["uluslararası hukuk","قانون دولي"],["güven artırıcı önlem","إجراء لبناء الثقة"],["anlaşmazlığın çözümü","حل الخلاف"]
],[
["أكد البيان المشترك أهمية الحوار.","Ortak bildiri diyaloğun önemini vurguladı."],
["تتطلب العلاقات الثنائية تواصلاً مستمراً.","İkili ilişkiler sürekli iletişim gerektirir."],
["قد تسهم إجراءات بناء الثقة في خفض التوتر.","Güven artırıcı önlemler gerilimi azaltmaya katkıda bulunabilir."],
["ينبغي تنسيق المساعدات الإنسانية وفق الاحتياجات.","İnsani yardım ihtiyaçlara göre koordine edilmeli."]
],[
["«İkili ilişkiler» تعني…",["علاقات ثنائية","علاقات تجارية داخلية","علاقات أسرية"],"علاقات ثنائية","İkili تعني ثنائياً أو بين طرفين."],
["«Ortak bildiri» تعني…",["بيان مشترك","تقرير فردي","محضر سري"],"بيان مشترك","Ortak مشترك وbildiri بيان."],
["«Güven artırıcı önlem» تعني…",["إجراء لبناء الثقة","إجراء عقابي","تأجيل رسمي"],"إجراء لبناء الثقة","يهدف إلى تقليل الشكوك وتعزيز الثقة بين الأطراف."],
["ما الدور الأساسي للتفاوض الدبلوماسي؟",["البحث عن حلول مقبولة عبر الحوار","فرض تفسير واحد دون نقاش","قطع قنوات الاتصال"],"البحث عن حلول مقبولة عبر الحوار","التفاوض يتيح معالجة المصالح والخلافات بوسائل سلمية."]
]),
L(39,"Toplumsal cinsiyet eşitliği ve kapsayıcılık — المساواة والشمول المجتمعي",[
["fırsat eşitliği","تكافؤ الفرص"],["kapsayıcı yaklaşım","نهج شامل"],["erişilebilirlik","إمكانية الوصول"],["temsilde denge","توازن التمثيل"],["ayrımcılıkla mücadele","مكافحة التمييز"],["eşit katılım","مشاركة متساوية"],["kurumsal politika","سياسة مؤسسية"],["engelleri kaldırmak","يزيل العوائق"]
],[
["ينبغي تصميم الخدمات مع مراعاة إمكانية الوصول.","Hizmetler erişilebilirlik dikkate alınarak tasarlanmalı."],
["يساعد النهج الشامل على توسيع المشاركة.","Kapsayıcı yaklaşım katılımı genişletmeye yardımcı olur."],
["تحتاج مكافحة التمييز إلى سياسات واضحة.","Ayrımcılıkla mücadele açık politikalar gerektirir."],
["يمكن إزالة العوائق من خلال مراجعة الإجراءات.","Engeller, süreçler gözden geçirilerek kaldırılabilir."]
],[
["«Erişilebilirlik» تعني…",["إمكانية الوصول","الخصوصية","السرعة"],"إمكانية الوصول","تشير إلى إمكانية استخدام الخدمات والمرافق من قبل الجميع."],
["«Kapsayıcı yaklaşım» تعني…",["نهج شامل","نهج إقصائي","نهج مؤقت"],"نهج شامل","يراعي اختلاف الاحتياجات ويتيح المشاركة."],
["«Ayrımcılıkla mücadele» تعني…",["مكافحة التمييز","زيادة المنافسة","إدارة الوقت"],"مكافحة التمييز","مكافحة الممارسات التي تعامل الأشخاص بصورة غير عادلة."],
["ما الذي يعزز المشاركة المتساوية؟",["إزالة العوائق وتوفير ترتيبات مناسبة","فرض شروط لا تراعي الاختلاف","حجب المعلومات"],"إزالة العوائق وتوفير ترتيبات مناسبة","تتطلب المشاركة العادلة معالجة الحواجز العملية والتنظيمية."]
]),
L(40,"B2 bütünleşik görev: çok kaynaklı analiz ve sunum — مهمة B2 المتكاملة: تحليل متعدد المصادر وعرض النتائج",[
["çok kaynaklı analiz","تحليل متعدد المصادر"],["bulguları karşılaştırmak","يقارن النتائج"],["öncelik belirlemek","يحدد الأولويات"],["kanıt zinciri","سلسلة الأدلة"],["sunum akışı","تسلسل العرض"],["soru-cevap bölümü","فقرة الأسئلة والأجوبة"],["sınırlılıkları açıklamak","يوضح القيود"],["sonuçları gerekçelendirmek","يبرر النتائج"]
],[
["قارن النتائج قبل الوصول إلى استنتاج نهائي.","Nihai bir sonuca varmadan önce bulguları karşılaştır."],
["يجب توضيح حدود الدراسة في العرض.","Sunumda araştırmanın sınırlılıkları açıklanmalı."],
["رتب المتحدث الأفكار وفق تسلسل منطقي.","Konuşmacı fikirleri mantıklı bir sunum akışına göre sıraladı."],
["استندت التوصيات إلى سلسلة واضحة من الأدلة.","Öneriler açık bir kanıt zincirine dayandı."]
],[
["«Sınırlılıkları açıklamak» تعني…",["يوضح القيود","يخفي النتائج","يغير الأولويات"],"يوضح القيود","Sınırlılık قيد أو محدودية."],
["«Öncelik belirlemek» تعني…",["يحدد الأولويات","يؤجل العرض","يجمع التوقيعات"],"يحدد الأولويات","Öncelik أولوية وbelirlemek تحديد."],
["«Kanıt zinciri» تعني…",["سلسلة الأدلة","جدول الحضور","خطة السفر"],"سلسلة الأدلة","تعبر عن ترابط الأدلة التي تدعم الاستنتاج."],
["ما البنية الأنسب لعرض B2 تحليلي؟",["مشكلة ومصادر وتحليل ونتيجة وتوصية","نتائج بلا مصادر","رأي شخصي دون تبرير"],"مشكلة ومصادر وتحليل ونتيجة وتوصية","العرض المتماسك يبين المسار من السؤال إلى الدليل ثم الاستنتاج."]
]),

L(41,"Kent planlaması ve sürdürülebilir ulaşım — التخطيط الحضري والنقل المستدام",[
["toplu taşıma ağı","شبكة النقل العام"],["kentsel hareketlilik","التنقل الحضري"],["bisiklet yolu","مسار للدراجات"],["trafik yoğunluğu","كثافة المرور"],["ulaşım altyapısı","بنية النقل التحتية"],["erişilebilir güzergâh","مسار ميسّر"],["karbon ayak izi","بصمة كربونية"],["ulaşım politikası","سياسة النقل"]
],[
["تقلل شبكة النقل العام المتكاملة الاعتماد على السيارات.","Bütünleşik toplu taşıma ağı otomobil bağımlılığını azaltır."],
["تحتاج المدن إلى مسارات آمنة للدراجات والمشاة.","Kentlerin güvenli bisiklet ve yaya yollarına ihtiyacı var."],
["تؤثر كثافة المرور في جودة الحياة الحضرية.","Trafik yoğunluğu kentsel yaşam kalitesini etkiler."],
["ينبغي أن تراعي سياسة النقل احتياجات ذوي الإعاقة.","Ulaşım politikası engelli bireylerin ihtiyaçlarını dikkate almalı."]
],[
["«Kentsel hareketlilik» تعني…",["التنقل الحضري","النمو الصناعي","التخطيط المالي"],"التنقل الحضري","تصف حركة الأشخاص داخل المدن ووسائل انتقالهم."],
["«Bisiklet yolu» تعني…",["مسار للدراجات","موقف حافلات","نفق للمركبات"],"مسار للدراجات","مسار مخصص لاستخدام الدراجات."],
["«Karbon ayak izi» تعني…",["بصمة كربونية","كفاءة مائية","كثافة سكانية"],"بصمة كربونية","تقدر إجمالي انبعاثات الغازات المرتبطة بنشاط ما."],
["ما الذي يجعل النقل الحضري أكثر استدامة؟",["تكامل النقل العام والمشي والدراجات","زيادة الاعتماد على المركبات الفردية","إلغاء الأرصفة"],"تكامل النقل العام والمشي والدراجات","تنوع وسائل التنقل يقلل الازدحام والأثر البيئي."]
]),
L(42,"Medya okuryazarlığı ve dezenformasyon — الثقافة الإعلامية والمعلومات المضللة",[
["medya okuryazarlığı","الثقافة الإعلامية"],["dezenformasyon","معلومات مضللة متعمدة"],["yanlış bilgi","معلومة خاطئة"],["kaynak doğrulama","التحقق من المصدر"],["bağlam dışı paylaşım","مشاركة خارج السياق"],["editoryal bağımsızlık","استقلالية تحريرية"],["görsel manipülasyon","تلاعب بصري"],["haber teyidi","التحقق من الخبر"]
],[
["ينبغي التحقق من مصدر الخبر قبل مشاركته.","Haberi paylaşmadan önce kaynağını doğrulamak gerekir."],
["قد يؤدي إخراج الصورة من سياقها إلى تضليل الجمهور.","Görselin bağlamından koparılması kamuoyunu yanıltabilir."],
["تتطلب الثقافة الإعلامية مقارنة مصادر متعددة.","Medya okuryazarlığı birden fazla kaynağı karşılaştırmayı gerektirir."],
["تحافظ الاستقلالية التحريرية على مصداقية المؤسسة الإعلامية.","Editoryal bağımsızlık medya kuruluşunun güvenilirliğini korur."]
],[
["«Dezenformasyon» تعني…",["معلومات مضللة متعمدة","خطأ مطبعياً","معلومة موثقة"],"معلومات مضللة متعمدة","تشير إلى نشر معلومات خاطئة بقصد التضليل."],
["«Kaynak doğrulama» تعني…",["التحقق من المصدر","إخفاء المصدر","تغيير العنوان"],"التحقق من المصدر","تساعد مراجعة المصدر في تقييم موثوقية الادعاء."],
["«Bağlam dışı paylaşım» تعني…",["مشاركة خارج السياق","نشر تقرير كامل","تصحيح معلومة"],"مشاركة خارج السياق","قد يغير حذف السياق المعنى الأصلي للمادة."],
["ما أفضل طريقة لفحص ادعاء منتشر؟",["مقارنة مصادر مستقلة والرجوع إلى الأصل","الاعتماد على عدد المشاركات","إعادة نشره فوراً"],"مقارنة مصادر مستقلة والرجوع إلى الأصل","التحقق المتعدد يقلل احتمال تداول معلومات مضللة."]
]),
L(43,"Bilimsel yöntem ve araştırma tasarımı — المنهج العلمي وتصميم البحث",[
["araştırma tasarımı","تصميم البحث"],["hipotez kurmak","يصوغ فرضية"],["bağımsız değişken","متغير مستقل"],["bağımlı değişken","متغير تابع"],["kontrol grubu","مجموعة ضابطة"],["veri toplama yöntemi","طريقة جمع البيانات"],["örnekleme yanlılığı","تحيز المعاينة"],["tekrarlanabilirlik","قابلية التكرار"]
],[
["يجب صياغة الفرضية بطريقة قابلة للاختبار.","Hipotez test edilebilir biçimde kurulmalı."],
["يساعد وجود مجموعة ضابطة على تفسير النتائج.","Kontrol grubu sonuçların yorumlanmasına yardımcı olur."],
["قد يؤدي تحيز المعاينة إلى نتائج غير ممثلة.","Örnekleme yanlılığı temsil gücü düşük sonuçlara yol açabilir."],
["تدعم قابلية التكرار موثوقية النتائج العلمية.","Tekrarlanabilirlik bilimsel sonuçların güvenilirliğini destekler."]
],[
["«Bağımsız değişken» تعني…",["متغير مستقل","متغير تابع","مجموعة ضابطة"],"متغير مستقل","هو العامل الذي يغيره الباحث أو يدرسه بوصفه مؤثراً."],
["«Tekrarlanabilirlik» تعني…",["قابلية التكرار","سرعة النشر","حجم العينة"],"قابلية التكرار","إمكانية إعادة الإجراء والوصول إلى نتائج متسقة."],
["«Örnekleme yanlılığı» تعني…",["تحيز المعاينة","خطأ حسابي","تأخر زمني"],"تحيز المعاينة","يحدث عندما لا تمثل العينة المجتمع المستهدف تمثيلاً مناسباً."],
["ما الذي يجعل الفرضية علمية؟",["أن تكون واضحة وقابلة للاختبار","أن يستحيل فحصها","أن تعتمد على الانطباع وحده"],"أن تكون واضحة وقابلة للاختبار","الفرضية العلمية يجب أن تسمح بفحصها باستخدام أدلة."]
]),
L(44,"Yapay zekâ ve iş gücünün dönüşümü — الذكاء الاصطناعي وتحول سوق العمل",[
["otomasyon","الأتمتة"],["iş gücü piyasası","سوق العمل"],["yeniden beceri kazanımı","إعادة اكتساب المهارات"],["insan-makine iş birliği","التعاون بين الإنسان والآلة"],["algoritmik önyargı","تحيز خوارزمي"],["veri gizliliği","خصوصية البيانات"],["meslek dönüşümü","تحول المهن"],["yaşam boyu uyum","التكيف مدى الحياة"]
],[
["قد تغير الأتمتة طبيعة بعض الوظائف.","Otomasyon bazı işlerin niteliğini değiştirebilir."],
["تتطلب المهن الجديدة اكتساب مهارات متجددة.","Yeni meslekler sürekli yeni beceriler kazanmayı gerektirir."],
["ينبغي تقييم التحيز الخوارزمي قبل استخدام الأنظمة.","Algoritmik önyargı sistemler kullanılmadan önce değerlendirilmelidir."],
["يمكن للتعاون بين الإنسان والآلة تحسين الإنتاجية.","İnsan-makine iş birliği verimliliği artırabilir."]
],[
["«Yeniden beceri kazanımı» تعني…",["إعادة اكتساب المهارات","إلغاء التدريب","تغيير مكان العمل"],"إعادة اكتساب المهارات","تعني تعلم مهارات جديدة لمتطلبات مهنية متغيرة."],
["«Algoritmik önyargı» تعني…",["تحيز خوارزمي","سرعة معالجة","تخزين سحابي"],"تحيز خوارزمي","يشير إلى نتائج غير عادلة ناتجة عن بيانات أو تصميم متحيز."],
["«Veri gizliliği» تعني…",["خصوصية البيانات","تحليل الأرباح","سرعة الإنترنت"],"خصوصية البيانات","تتعلق بحماية المعلومات الشخصية والتحكم في استخدامها."],
["ما الاستجابة الأفضل لتحول الوظائف؟",["التعلم المستمر وتطوير المهارات","رفض اكتساب أي مهارة جديدة","الاعتماد على التوقعات وحدها"],"التعلم المستمر وتطوير المهارات","التكيف المهني يتطلب تحديث المعرفة ومهارات قابلة للنقل."]
]),
L(45,"Kültürel miras ve koruma politikaları — التراث الثقافي وسياسات الحماية",[
["somut miras","تراث مادي"],["somut olmayan miras","تراث غير مادي"],["koruma planı","خطة حماية"],["restorasyon ilkesi","مبدأ الترميم"],["yerel zanaat","حرفة محلية"],["kültürel aktarım","نقل ثقافي"],["tarihi doku","نسيج تاريخي"],["toplum katılımı","مشاركة المجتمع"]
],[
["ينبغي إشراك المجتمع المحلي في خطط الحماية.","Koruma planlarına yerel toplum dahil edilmeli."],
["تشمل الحرف التقليدية جوانب من التراث غير المادي.","Geleneksel zanaatlar somut olmayan mirasın unsurlarını içerir."],
["يجب أن يحترم الترميم الطابع التاريخي للمبنى.","Restorasyon binanın tarihi dokusuna saygı göstermeli."],
["يساعد النقل الثقافي على استمرار الممارسات بين الأجيال.","Kültürel aktarım uygulamaların kuşaklar arasında sürmesini sağlar."]
],[
["«Somut olmayan miras» تعني…",["تراث غير مادي","مبنى تاريخي","قطعة أثرية"],"تراث غير مادي","يشمل الممارسات والمعارف والتقاليد المتوارثة."],
["«Restorasyon ilkesi» تعني…",["مبدأ الترميم","قانون التجارة","خطة التسويق"],"مبدأ الترميم","يوجه كيفية صيانة المباني أو العناصر التاريخية."],
["«Tarihi doku» تعني…",["نسيج تاريخي","مادة صناعية","مخطط حديث"],"نسيج تاريخي","تصف السمات والعلاقات العمرانية ذات القيمة التاريخية."],
["ما النهج الأكثر استدامة لحماية التراث؟",["الجمع بين الخبرة ومشاركة المجتمع","إزالة الاستخدامات المحلية دون دراسة","تجاهل التوثيق"],"الجمع بين الخبرة ومشاركة المجتمع","تنجح الحماية عندما تستند إلى المعرفة وتراعي المجتمع."]
]),
L(46,"Sağlık iletişimi ve toplum sağlığı — التواصل الصحي والصحة المجتمعية",[
["koruyucu sağlık","الرعاية الصحية الوقائية"],["sağlık okuryazarlığı","الثقافة الصحية"],["risk iletişimi","التواصل بشأن المخاطر"],["tarama programı","برنامج فحص"],["aşı tereddüdü","التردد بشأن اللقاحات"],["toplum temelli hizmet","خدمة مجتمعية"],["sağlık eşitsizliği","عدم مساواة صحية"],["güvenilir bilgilendirme","توعية موثوقة"]
],[
["تساعد الثقافة الصحية الأفراد على فهم المعلومات الطبية.","Sağlık okuryazarlığı bireylerin sağlık bilgilerini anlamasına yardımcı olur."],
["ينبغي أن يكون التواصل بشأن المخاطر واضحاً ومناسباً للجمهور.","Risk iletişimi açık ve hedef kitleye uygun olmalı."],
["يمكن لبرامج الفحص دعم الكشف المبكر وفق الإرشادات المعتمدة.","Tarama programları onaylı kılavuzlara göre erken tanıyı destekleyebilir."],
["تسهم الخدمات المجتمعية في تحسين الوصول إلى الرعاية.","Toplum temelli hizmetler sağlık hizmetlerine erişimi geliştirebilir."]
],[
["«Koruyucu sağlık» تعني…",["الرعاية الصحية الوقائية","العلاج الطارئ","التأمين التجاري"],"الرعاية الصحية الوقائية","تركز على الوقاية وتقليل عوامل الخطر."],
["«Sağlık okuryazarlığı» تعني…",["الثقافة الصحية","السجل المالي","الإدارة المدرسية"],"الثقافة الصحية","تعني القدرة على الوصول للمعلومات الصحية وفهمها واستخدامها."],
["«Sağlık eşitsizliği» تعني…",["عدم مساواة صحية","تحسن الخدمات","توازن الميزانية"],"عدم مساواة صحية","تشير إلى فروق غير عادلة في فرص الصحة ونتائجها."],
["ما المبدأ الأفضل في التوعية الصحية؟",["تقديم معلومات موثوقة وواضحة مع توضيح حدودها","تقديم وعود علاجية مؤكدة","نشر ادعاءات بلا مصادر"],"تقديم معلومات موثوقة وواضحة مع توضيح حدودها","التواصل المسؤول يستند إلى مصادر موثوقة ويتجنب المبالغة."]
]),
L(47,"Tüketici hakları ve dijital platformlar — حقوق المستهلك والمنصات الرقمية",[
["tüketici hakkı","حق المستهلك"],["mesafeli satış","البيع عن بُعد"],["kişisel veri","بيانات شخصية"],["iade koşulu","شرط الإرجاع"],["şeffaf fiyatlandırma","تسعير شفاف"],["çevrim içi itibar","سمعة إلكترونية"],["kullanıcı sözleşmesi","اتفاقية المستخدم"],["şikâyet mekanizması","آلية الشكاوى"]
],[
["يجب عرض شروط الإرجاع بصورة واضحة.","İade koşulları açık biçimde sunulmalı."],
["تعزز الأسعار الشفافة ثقة المستهلك.","Şeffaf fiyatlandırma tüketici güvenini artırır."],
["ينبغي حماية البيانات الشخصية وفق القواعد المعمول بها.","Kişisel veriler yürürlükteki kurallara göre korunmalı."],
["تتيح آلية الشكاوى معالجة المشكلات بصورة منظمة.","Şikâyet mekanizması sorunların düzenli biçimde ele alınmasını sağlar."]
],[
["«Mesafeli satış» تعني…",["البيع عن بُعد","البيع بالمزاد","البيع بالجملة"],"البيع عن بُعد","يشمل عمليات البيع التي تتم دون حضور مادي متزامن."],
["«Şeffaf fiyatlandırma» تعني…",["تسعير شفاف","تسعير سري","سعر متغير بلا توضيح"],"تسعير شفاف","يعني توضيح السعر والرسوم والشروط للمستهلك."],
["«Kullanıcı sözleşmesi» تعني…",["اتفاقية المستخدم","تقرير المخزون","إعلان تجاري"],"اتفاقية المستخدم","تحدد شروط استخدام المنصة وحقوق الأطراف."],
["ما الذي يحمي المستهلك رقمياً؟",["وضوح الشروط وحماية البيانات وقنوات الشكاوى","إخفاء الرسوم","جمع البيانات دون توضيح"],"وضوح الشروط وحماية البيانات وقنوات الشكاوى","تساعد الشفافية والحماية وإمكانية الاعتراض في صون حقوق المستخدم."]
]),
L(48,"Girişimcilik ve yenilik ekosistemi — ريادة الأعمال ومنظومة الابتكار",[
["iş modeli","نموذج عمل"],["değer yaratmak","يخلق قيمة"],["başlangıç sermayesi","رأس مال تأسيسي"],["yatırımcı sunumu","عرض للمستثمرين"],["ölçeklenebilirlik","قابلية التوسع"],["pazar doğrulaması","التحقق من السوق"],["yenilik ekosistemi","منظومة الابتكار"],["gelir akışı","تدفق الإيرادات"]
],[
["يجب اختبار نموذج العمل مع العملاء المحتملين.","İş modeli potansiyel müşterilerle test edilmeli."],
["يساعد التحقق من السوق على تقليل عدم اليقين.","Pazar doğrulaması belirsizliği azaltmaya yardımcı olur."],
["تحتاج الشركات الناشئة إلى تدفقات إيرادات مستدامة.","Girişimlerin sürdürülebilir gelir akışlarına ihtiyacı vardır."],
["تتيح قابلية التوسع النمو دون زيادة متناسبة في التكاليف.","Ölçeklenebilirlik maliyetler orantılı artmadan büyümeyi mümkün kılar."]
],[
["«Pazar doğrulaması» تعني…",["التحقق من السوق","إغلاق الشركة","تحديد الرواتب"],"التحقق من السوق","تختبر ما إذا كانت هناك حاجة فعلية للحل المقترح."],
["«Ölçeklenebilirlik» تعني…",["قابلية التوسع","قابلية الإلغاء","سرعة التوظيف"],"قابلية التوسع","تشير إلى إمكانية النمو مع الحفاظ على كفاءة النموذج."],
["«Gelir akışı» تعني…",["تدفق الإيرادات","تدفق الموظفين","خطة التسويق"],"تدفق الإيرادات","تصف مصادر الإيرادات واستمرار دخولها."],
["ما الخطوة المناسبة قبل توسيع مشروع ناشئ؟",["اختبار الطلب واستدامة نموذج العمل","زيادة النفقات دون بيانات","تجاهل ملاحظات العملاء"],"اختبار الطلب واستدامة نموذج العمل","التحقق المبكر يقلل مخاطر التوسع غير المدروس."]
]),
L(49,"Müzakere teknikleri ve ikna edici iletişim — مهارات التفاوض والتواصل الإقناعي",[
["müzakere stratejisi","استراتيجية تفاوض"],["ortak çıkar","مصلحة مشتركة"],["taviz vermek","يقدم تنازلاً"],["alternatif çözüm","حل بديل"],["ikna edici argüman","حجة مقنعة"],["aktif soru","سؤال استكشافي"],["uzlaşma zemini","أرضية توافق"],["müzakere tutanağı","محضر تفاوض"]
],[
["ينبغي تحديد المصالح قبل اقتراح الحلول.","Çözüm önermeden önce çıkarlar belirlenmeli."],
["قد يفتح السؤال الاستكشافي مجالاً لفهم أعمق.","Açık uçlu soru daha derin bir anlayış sağlayabilir."],
["توثق محاضر التفاوض النقاط المتفق عليها.","Müzakere tutanakları üzerinde anlaşılan noktaları kaydeder."],
["يمكن للحلول البديلة أن تساعد عند تعثر النقاش.","Alternatif çözümler görüşmeler tıkandığında yardımcı olabilir."]
],[
["«Ortak çıkar» تعني…",["مصلحة مشتركة","خسارة مؤكدة","شرط منفرد"],"مصلحة مشتركة","تشير إلى منفعة أو هدف يتقاسمه الطرفان."],
["«Uzlaşma zemini» تعني…",["أرضية توافق","موعد نهائي","خلاف قانوني"],"أرضية توافق","هي النقاط التي يمكن أن يبني عليها الأطراف اتفاقاً."],
["«Taviz vermek» تعني…",["يقدم تنازلاً","يرفض الحوار","يغير الموضوع"],"يقدم تنازلاً","يعني قبول تعديل موقف للوصول إلى اتفاق."],
["ما السلوك الأكثر فاعلية في التفاوض؟",["الاستماع وتوضيح المصالح وبحث البدائل","مقاطعة الطرف الآخر","إخفاء كل المعلومات ذات الصلة"],"الاستماع وتوضيح المصالح وبحث البدائل","التفاوض البناء يركز على المصالح والحلول الممكنة."]
]),
L(50,"B2 bütünleşik görev: rapor yazımı ve sözlü savunma — مهمة B2 المتكاملة: كتابة تقرير والدفاع عنه شفهياً",[
["yönetici özeti","ملخص تنفيذي"],["kanıta dayalı öneri","توصية قائمة على الأدلة"],["karşılaştırmalı değerlendirme","تقييم مقارن"],["uygulama riski","مخاطر التنفيذ"],["önceliklendirme ölçütü","معيار ترتيب الأولويات"],["sözlü savunma","دفاع شفهي"],["geri bildirim döngüsü","حلقة تغذية راجعة"],["nihai rapor","تقرير نهائي"]
],[
["يلخص الملخص التنفيذي النتائج والتوصيات الأساسية.","Yönetici özeti temel bulguları ve önerileri özetler."],
["يجب أن تربط التوصية الأدلة بخطة تنفيذ واضحة.","Öneri, kanıtları açık bir uygulama planıyla ilişkilendirmeli."],
["قارن الفريق البدائل وفق معايير معلنة.","Ekip seçenekleri açıklanmış ölçütlere göre karşılaştırdı."],
["أجاب الباحث عن الأسئلة مستنداً إلى بيانات التقرير.","Araştırmacı soruları rapordaki verilere dayanarak yanıtladı."]
],[
["«Yönetici özeti» تعني…",["ملخص تنفيذي","سيرة ذاتية","محضر اجتماع"],"ملخص تنفيذي","يعرض بإيجاز أهم النتائج والقرارات المقترحة."],
["«Karşılaştırmalı değerlendirme» تعني…",["تقييم مقارن","تقييم عشوائي","تقييم ذاتي فقط"],"تقييم مقارن","يقارن الخيارات باستخدام معايير محددة."],
["«Geri bildirim döngüsü» تعني…",["حلقة تغذية راجعة","جدول دوام","خطة مشتريات"],"حلقة تغذية راجعة","تربط جمع الملاحظات بتحسين مستمر."],
["ما الذي يجعل الدفاع الشفهي قوياً؟",["تسلسل منطقي وأدلة وإجابة دقيقة عن الاعتراضات","تكرار العناوين دون شرح","تجنب الأسئلة"],"تسلسل منطقي وأدلة وإجابة دقيقة عن الاعتراضات","الإقناع يتطلب أدلة وتنظيماً واستجابة مباشرة للأسئلة."]
]),

L(51,"Göç, demografi ve toplumsal uyum — الهجرة والديموغرافيا والاندماج المجتمعي",[
["demografik değişim","تغير ديموغرافي"],["göç dalgası","موجة هجرة"],["nüfus piramidi","هرم سكاني"],["yaşlanan nüfus","شيخوخة السكان"],["toplumsal uyum","اندماج مجتمعي"],["kültürlerarası diyalog","حوار بين الثقافات"],["beyin göçü","هجرة العقول"],["yerinden edilme","النزوح"]
],[
["قد تؤثر التغيرات الديموغرافية في تخطيط الخدمات العامة.","Demografik değişimler kamu hizmetlerinin planlanmasını etkileyebilir."],
["يتطلب الاندماج المجتمعي فرصاً متكافئة للمشاركة.","Toplumsal uyum eşit katılım fırsatları gerektirir."],
["يمكن أن يؤدي نزوح السكان إلى ضغوط على البنية التحتية.","Nüfusun yerinden edilmesi altyapı üzerinde baskı oluşturabilir."],
["يساعد الحوار بين الثقافات على بناء الثقة المتبادلة.","Kültürlerarası diyalog karşılıklı güven oluşturmaya yardımcı olur."]
],[
["«Yaşlanan nüfus» تعني…",["شيخوخة السكان","زيادة المواليد","هجرة موسمية"],"شيخوخة السكان","تشير إلى ارتفاع نسبة كبار السن في المجتمع."],
["«Beyin göçü» تعني…",["هجرة العقول","تبادل الطلاب","التدريب المهني"],"هجرة العقول","تعني انتقال أصحاب المهارات والكفاءات إلى أماكن أخرى."],
["«Toplumsal uyum» تعني…",["اندماج مجتمعي","تنافس تجاري","توسع عمراني"],"اندماج مجتمعي","يرتبط بالمشاركة والتفاعل بين مكونات المجتمع."],
["ما الذي يدعم اندماج المهاجرين؟",["إتاحة التعليم والعمل والحوار","عزلهم عن الخدمات","نشر الصور النمطية"],"إتاحة التعليم والعمل والحوار","تساعد الفرص العادلة والتواصل على تعزيز المشاركة."]
]),
L(52,"Kurumsal yönetişim ve hesap verebilirlik — الحوكمة المؤسسية والمساءلة",[
["kurumsal yönetişim","حوكمة مؤسسية"],["hesap verebilirlik","مساءلة"],["şeffaflık ilkesi","مبدأ الشفافية"],["denetim mekanizması","آلية رقابة"],["yönetim kurulu","مجلس إدارة"],["risk iştahı","شهية المخاطر"],["uyum politikası","سياسة امتثال"],["çıkar çatışması","تضارب مصالح"]
],[
["تعزز الشفافية ثقة أصحاب المصلحة.","Şeffaflık paydaşların güvenini güçlendirir."],
["تحدد آلية الرقابة المسؤوليات ومسارات الإبلاغ.","Denetim mekanizması sorumlulukları ve raporlama yollarını belirler."],
["ينبغي الإفصاح عن تضارب المصالح المحتمل.","Olası çıkar çatışmaları açıklanmalı."],
["تساعد المساءلة على تقييم القرارات المؤسسية.","Hesap verebilirlik kurumsal kararların değerlendirilmesine yardımcı olur."]
],[
["«Hesap verebilirlik» تعني…",["مساءلة","تسويق","تفويض"],"مساءلة","تعني تحمل المسؤولية وتقديم تفسير للقرارات والنتائج."],
["«Çıkar çatışması» تعني…",["تضارب مصالح","توزيع أرباح","تغيير إداري"],"تضارب مصالح","ينشأ عندما تتعارض المصلحة الشخصية مع الواجب المهني."],
["«Uyum politikası» تعني…",["سياسة امتثال","سياسة توظيف","خطة مبيعات"],"سياسة امتثال","تحدد قواعد الالتزام بالأنظمة والمعايير."],
["ما الممارسة التي تعزز الحوكمة؟",["تحديد الصلاحيات والإفصاح والرقابة","اتخاذ قرارات بلا توثيق","إخفاء المخاطر"],"تحديد الصلاحيات والإفصاح والرقابة","تقوم الحوكمة الرشيدة على وضوح المسؤوليات والشفافية."]
]),
L(53,"Finansal okuryazarlık ve yatırım değerlendirmesi — الثقافة المالية وتقييم الاستثمار",[
["bileşik faiz","فائدة مركبة"],["nakit akışı","تدفق نقدي"],["risk-getiri dengesi","توازن المخاطر والعائد"],["enflasyon beklentisi","توقعات التضخم"],["yatırım portföyü","محفظة استثمارية"],["likidite ihtiyacı","احتياج السيولة"],["sermaye maliyeti","تكلفة رأس المال"],["finansal sürdürülebilirlik","استدامة مالية"]
],[
["تؤثر الفائدة المركبة في نمو المدخرات بمرور الوقت.","Bileşik faiz zaman içinde birikimlerin büyümesini etkiler."],
["ينبغي مقارنة العائد المتوقع بمستوى المخاطر.","Beklenen getiri risk düzeyiyle karşılaştırılmalı."],
["يساعد تخطيط التدفق النقدي على الوفاء بالالتزامات.","Nakit akışı planlaması yükümlülüklerin karşılanmasına yardımcı olur."],
["قد تقلل السيولة المحدودة القدرة على مواجهة النفقات المفاجئة.","Sınırlı likidite beklenmedik giderleri karşılama kapasitesini azaltabilir."]
],[
["«Bileşik faiz» تعني…",["فائدة مركبة","سعر صرف","رسم جمركي"],"فائدة مركبة","تُحسب على المبلغ الأصلي والفوائد المتراكمة."],
["«Nakit akışı» تعني…",["تدفق نقدي","تضخم سنوي","رأس مال بشري"],"تدفق نقدي","يسجل حركة الأموال الداخلة والخارجة."],
["«Likidite ihtiyacı» تعني…",["احتياج السيولة","حاجة تسويقية","تكلفة تدريب"],"احتياج السيولة","يشير إلى توفر أموال يمكن استخدامها عند الحاجة."],
["ما الأساس السليم لتقييم استثمار؟",["دراسة المخاطر والتكاليف والأفق الزمني","الاعتماد على عائد مضمون مزعوم","تجاهل القدرة على تحمل الخسارة"],"دراسة المخاطر والتكاليف والأفق الزمني","التقييم المتوازن يدرس العوامل والقيود ولا يفترض ضمان النتائج."]
]),
L(54,"Tasarım düşüncesi ve kullanıcı deneyimi — التفكير التصميمي وتجربة المستخدم",[
["tasarım düşüncesi","تفكير تصميمي"],["kullanıcı yolculuğu","رحلة المستخدم"],["ihtiyaç analizi","تحليل الاحتياجات"],["prototip geliştirmek","يطور نموذجاً أولياً"],["kullanılabilirlik testi","اختبار سهولة الاستخدام"],["erişilebilir tasarım","تصميم ميسّر"],["geri bildirim toplamak","يجمع الملاحظات"],["yinelemeli iyileştirme","تحسين تكراري"]
],[
["يبدأ التفكير التصميمي بفهم احتياجات المستخدم.","Tasarım düşüncesi kullanıcının ihtiyaçlarını anlamakla başlar."],
["يساعد النموذج الأولي على اختبار الأفكار مبكراً.","Prototip fikirlerin erken aşamada test edilmesini sağlar."],
["يكشف اختبار سهولة الاستخدام عن نقاط التعثر.","Kullanılabilirlik testi kullanıcıların zorlandığı noktaları ortaya çıkarır."],
["يعتمد التحسين التكراري على الملاحظات المتتابعة.","Yinelemeli iyileştirme düzenli geri bildirimlere dayanır."]
],[
["«Kullanıcı yolculuğu» تعني…",["رحلة المستخدم","خطة الإنتاج","مسار الشحن"],"رحلة المستخدم","تصف مراحل تفاعل الشخص مع خدمة أو منتج."],
["«Prototip geliştirmek» تعني…",["يطور نموذجاً أولياً","ينشر النسخة النهائية","يلغي الاختبار"],"يطور نموذجاً أولياً","النموذج الأولي وسيلة مبكرة لفحص الفكرة."],
["«Kullanılabilirlik testi» تعني…",["اختبار سهولة الاستخدام","اختبار التحمل المالي","اختبار سرعة الشبكة"],"اختبار سهولة الاستخدام","يراقب قدرة المستخدمين على إنجاز المهام بوضوح."],
["ما التسلسل الأنسب للتصميم المرتكز على المستخدم؟",["فهم الاحتياج ثم النموذج والاختبار والتحسين","إطلاق المنتج دون اختبار","اختيار الحل قبل فهم المشكلة"],"فهم الاحتياج ثم النموذج والاختبار والتحسين","التصميم الجيد يتطور عبر الاختبار والتعلم المتكرر."]
]),
L(55,"Tarımsal dönüşüm ve gıda güvenliği — التحول الزراعي والأمن الغذائي",[
["gıda güvenliği","الأمن الغذائي"],["tarımsal verimlilik","إنتاجية زراعية"],["akıllı sulama","ري ذكي"],["ürün rotasyonu","تناوب المحاصيل"],["soğuk zincir","سلسلة تبريد"],["toprak verimliliği","خصوبة التربة"],["hasat kaybı","فاقد الحصاد"],["izlenebilirlik sistemi","نظام تتبع"]
],[
["يمكن للري الذكي تقليل هدر المياه.","Akıllı sulama su israfını azaltabilir."],
["يساعد تناوب المحاصيل على المحافظة على خصوبة التربة.","Ürün rotasyonu toprak verimliliğinin korunmasına yardımcı olur."],
["تحد سلسلة التبريد من تلف الأغذية أثناء النقل.","Soğuk zincir taşıma sırasında gıdaların bozulmasını sınırlar."],
["تسهل أنظمة التتبع معرفة مصدر المنتجات.","İzlenebilirlik sistemleri ürünlerin kaynağını belirlemeyi kolaylaştırır."]
],[
["«Gıda güvenliği» تعني…",["الأمن الغذائي","سلامة المرور","التأمين الصحي"],"الأمن الغذائي","يرتبط بتوفر الغذاء وإمكانية الحصول عليه واستقراره."],
["«Soğuk zincir» تعني…",["سلسلة تبريد","سلسلة توريد نقدية","سلسلة إنتاج معدني"],"سلسلة تبريد","تحافظ على درجات حرارة مناسبة خلال التخزين والنقل."],
["«Ürün rotasyonu» تعني…",["تناوب المحاصيل","تعبئة المنتجات","تصدير المحاصيل"],"تناوب المحاصيل","يعني تغيير أنواع المحاصيل المزروعة في الحقول عبر المواسم."],
["ما الذي يحسن استدامة الإنتاج الزراعي؟",["إدارة المياه والتربة وتقليل الفاقد","زيادة استخدام الموارد دون قياس","إهمال التخزين"],"إدارة المياه والتربة وتقليل الفاقد","تدعم إدارة الموارد وتقليل الفاقد الأمن الغذائي."]
]),
L(56,"Eğitimde ölçme ve değerlendirme — القياس والتقويم في التعليم",[
["ölçme aracı","أداة قياس"],["biçimlendirici değerlendirme","تقويم تكويني"],["sonuç odaklı değerlendirme","تقويم ختامي"],["öğrenme kazanımı","ناتج تعلم"],["puanlama anahtarı","سلم تقدير"],["geçerlik","صدق القياس"],["güvenirlik","ثبات القياس"],["geri bildirim niteliği","جودة التغذية الراجعة"]
],[
["يقدم التقويم التكويني معلومات لتحسين التعلم أثناء تقدمه.","Biçimlendirici değerlendirme öğrenme sürecinde gelişim bilgisi sunar."],
["ينبغي أن تتوافق أداة القياس مع ناتج التعلم.","Ölçme aracı öğrenme kazanımıyla uyumlu olmalı."],
["يساعد سلم التقدير على توحيد معايير التصحيح.","Puanlama anahtarı değerlendirme ölçütlerini standartlaştırmaya yardımcı olur."],
["يتطلب القياس الجيد صدقاً وثباتاً مناسبين.","Nitelikli ölçme uygun geçerlik ve güvenirlik gerektirir."]
],[
["«Biçimlendirici değerlendirme» تعني…",["تقويم تكويني","تقويم ختامي","تقييم مالي"],"تقويم تكويني","يستخدم لمتابعة التعلم وتقديم ملاحظات أثناء العملية التعليمية."],
["«Geçerlik» تعني…",["صدق القياس","سرعة التصحيح","عدد الأسئلة"],"صدق القياس","يشير إلى مدى قياس الأداة لما صممت لقياسه."],
["«Güvenirlik» تعني…",["ثبات القياس","تنوع المنهج","صعوبة الاختبار"],"ثبات القياس","يعبر عن اتساق نتائج الأداة في ظروف متقاربة."],
["ما الأداة الأنسب لتقييم مهارة عملية؟",["مهمة أداء بمعايير واضحة","سؤال حفظ منفرد فقط","تخمين غير موثق"],"مهمة أداء بمعايير واضحة","تتيح مهمة الأداء ملاحظة المهارة الفعلية وفق معايير معلنة."]
]),
L(57,"Dijital güvenlik ve mahremiyet — الأمن الرقمي والخصوصية",[
["çok faktörlü kimlik doğrulama","مصادقة متعددة العوامل"],["şifreleme","تشفير"],["kimlik avı","تصيد احتيالي"],["güvenlik açığı","ثغرة أمنية"],["erişim yetkisi","صلاحية وصول"],["veri ihlali","خرق بيانات"],["yedekleme politikası","سياسة نسخ احتياطي"],["olay müdahalesi","الاستجابة للحوادث"]
],[
["تقلل المصادقة متعددة العوامل مخاطر الوصول غير المصرح به.","Çok faktörlü kimlik doğrulama yetkisiz erişim riskini azaltır."],
["يحمي التشفير البيانات أثناء التخزين والنقل.","Şifreleme verileri depolama ve aktarım sırasında korur."],
["ينبغي الإبلاغ عن خرق البيانات وفق الإجراءات المعتمدة.","Veri ihlali belirlenmiş prosedürlere göre bildirilmelidir."],
["تحدد صلاحيات الوصول من يمكنه الاطلاع على المعلومات.","Erişim yetkileri bilgilere kimlerin ulaşabileceğini belirler."]
],[
["«Kimlik avı» تعني…",["تصيد احتيالي","نسخ احتياطي","تحديث نظام"],"تصيد احتيالي","محاولة خداع المستخدم للحصول على بياناته أو بيانات الدخول."],
["«Şifreleme» تعني…",["تشفير","ضغط ملفات","حذف بيانات"],"تشفير","تحويل البيانات إلى صيغة لا تقرأ دون مفتاح مناسب."],
["«Veri ihlali» تعني…",["خرق بيانات","تحليل بيانات","نقل بيانات مصرح"],"خرق بيانات","وصول أو كشف أو استخدام غير مصرح به للبيانات."],
["ما الإجراء المناسب عند الاشتباه برسالة تصيد؟",["عدم فتح الروابط والتحقق عبر قناة موثوقة","إرسال كلمة المرور للمرسل","إعادة توجيهها للجميع"],"عدم فتح الروابط والتحقق عبر قناة موثوقة","التحقق المستقل يمنع الاستجابة لرسائل احتيالية."]
]),
L(58,"Sanat yönetimi ve kültür ekonomisi — إدارة الفنون واقتصاد الثقافة",[
["kültür ekonomisi","اقتصاد الثقافة"],["sanat fonu","صندوق فني"],["küratörlük","تنسيق المعارض"],["izleyici geliştirme","تنمية الجمهور"],["kültürel etkinlik","فعالية ثقافية"],["telif hakkı","حق المؤلف"],["yaratıcı endüstri","صناعة إبداعية"],["sponsorluk anlaşması","اتفاقية رعاية"]
],[
["تسهم الصناعات الإبداعية في تنويع الاقتصاد.","Yaratıcı endüstriler ekonominin çeşitlenmesine katkıda bulunur."],
["تحتاج الفعاليات الثقافية إلى تخطيط مالي وتشغيلي.","Kültürel etkinlikler mali ve operasyonel planlama gerektirir."],
["ينبغي احترام حقوق المؤلف عند استخدام الأعمال الفنية.","Sanat eserleri kullanılırken telif haklarına saygı gösterilmeli."],
["تساعد تنمية الجمهور على توسيع المشاركة الثقافية.","İzleyici geliştirme kültürel katılımı genişletmeye yardımcı olur."]
],[
["«Kültür ekonomisi» تعني…",["اقتصاد الثقافة","الاقتصاد الزراعي","الإدارة الصحية"],"اقتصاد الثقافة","يدرس الأنشطة والمنتجات والخدمات ذات الصلة بالثقافة."],
["«Küratörlük» تعني…",["تنسيق المعارض","إدارة المخزون","التحليل المالي"],"تنسيق المعارض","تشمل اختيار الأعمال وتنظيم عرضها وسياقها."],
["«Telif hakkı» تعني…",["حق المؤلف","حق الاستيراد","حق التصويت"],"حق المؤلف","يحمي حقوق المبدعين في أعمالهم وفق القوانين."],
["ما الذي يدعم استدامة مؤسسة ثقافية؟",["تنويع التمويل وبناء الجمهور والتخطيط","الاعتماد على مصدر دخل واحد بلا خطة","تجاهل حقوق المبدعين"],"تنويع التمويل وبناء الجمهور والتخطيط","تتطلب الاستدامة موارد متنوعة وإدارة مسؤولة."]
]),
L(59,"Kamu politikası ve etki değerlendirmesi — السياسات العامة وتقييم الأثر",[
["kamu politikası","سياسة عامة"],["paydaş analizi","تحليل أصحاب المصلحة"],["etki değerlendirmesi","تقييم الأثر"],["maliyet-fayda analizi","تحليل التكلفة والمنفعة"],["politika seçeneği","خيار سياساتي"],["uygulama göstergesi","مؤشر تنفيذ"],["istenmeyen sonuç","نتيجة غير مقصودة"],["politika revizyonu","مراجعة السياسة"]
],[
["يبدأ تحليل أصحاب المصلحة بتحديد الأطراف المتأثرة.","Paydaş analizi etkilenen tarafların belirlenmesiyle başlar."],
["يقارن تحليل التكلفة والمنفعة بين الموارد والنتائج المتوقعة.","Maliyet-fayda analizi kaynaklarla beklenen sonuçları karşılaştırır."],
["قد تظهر نتائج غير مقصودة بعد تنفيذ السياسة.","Politika uygulandıktan sonra istenmeyen sonuçlar ortaya çıkabilir."],
["ينبغي تعديل السياسة عندما تشير الأدلة إلى الحاجة لذلك.","Kanıtlar gerektirdiğinde politika gözden geçirilmeli."]
],[
["«Etki değerlendirmesi» تعني…",["تقييم الأثر","توزيع الميزانية","إدارة الموظفين"],"تقييم الأثر","يفحص التغيرات المرتبطة بتدخل أو سياسة."],
["«Paydaş analizi» تعني…",["تحليل أصحاب المصلحة","تحليل النصوص","تحليل المخزون"],"تحليل أصحاب المصلحة","يحدد الأطراف ذات الصلة ومصالحها وتأثيرها."],
["«İstenmeyen sonuç» تعني…",["نتيجة غير مقصودة","هدف معلن","نتيجة متوقعة حتماً"],"نتيجة غير مقصودة","هي أثر لم يكن ضمن النتائج المستهدفة."],
["ما الذي يجعل تقييم السياسة موثوقاً؟",["مؤشرات واضحة وبيانات ومقارنة مناسبة","الاعتماد على الانطباعات فقط","إخفاء النتائج السلبية"],"مؤشرات واضحة وبيانات ومقارنة مناسبة","تحتاج عملية التقييم إلى أدلة قابلة للفحص ومؤشرات محددة."]
]),
L(60,"B2 bütünleşik görev: kanıt temelli karar ve müzakere — مهمة B2 المتكاملة: قرار قائم على الأدلة وتفاوض",[
["kanıt temelli karar","قرار قائم على الأدلة"],["seçenekleri tartmak","يوازن بين الخيارات"],["belirsizlik payı","هامش عدم اليقين"],["uzlaşma önerisi","مقترح تسوية"],["karar gerekçesi","مبررات القرار"],["uygulama sorumlusu","مسؤول التنفيذ"],["başarı göstergesi","مؤشر نجاح"],["izleme takvimi","جدول المتابعة"]
],[
["وازن الفريق بين الخيارات قبل اعتماد القرار.","Ekip kararı onaylamadan önce seçenekleri tarttı."],
["أوضح التقرير هامش عدم اليقين في التقديرات.","Rapor tahminlerdeki belirsizlik payını açıkladı."],
["تضمن المقترح مسؤولاً عن التنفيذ ومؤشرات للنجاح.","Öneri bir uygulama sorumlusu ve başarı göstergeleri içerdi."],
["توصل الطرفان إلى مقترح تسوية بعد مناقشة الأدلة.","Taraflar kanıtları görüştükten sonra bir uzlaşma önerisine ulaştı."]
],[
["«Kanıt temelli karar» تعني…",["قرار قائم على الأدلة","قرار عشوائي","قرار مؤجل"],"قرار قائم على الأدلة","يعتمد على بيانات وأدلة قابلة للتقييم."],
["«Belirsizlik payı» تعني…",["هامش عدم اليقين","هامش الربح","فترة التنفيذ"],"هامش عدم اليقين","يوضح حدود الثقة أو التفاوت الممكن في التقديرات."],
["«Uygulama sorumlusu» تعني…",["مسؤول التنفيذ","مراجع لغوي","مستفيد نهائي"],"مسؤول التنفيذ","هو الشخص أو الجهة المكلفة بمتابعة تنفيذ القرار."],
["ما المخرج الأفضل لمهمة B2 متقدمة؟",["قرار مبرر وخطة تنفيذ ومؤشرات متابعة","رأي بلا مصادر أو مسؤوليات","قائمة مصطلحات دون استنتاج"],"قرار مبرر وخطة تنفيذ ومؤشرات متابعة","تجمع المهمة المتكاملة بين التحليل والتواصل والتنفيذ القابل للمتابعة."]
]),

L(61,"İklim değişikliği ve uyum stratejileri — تغير المناخ واستراتيجيات التكيف",[
["iklim değişikliği","تغير المناخ"],["uyum stratejisi","استراتيجية تكيف"],["azaltım politikası","سياسة تخفيف"],["aşırı hava olayı","ظاهرة جوية متطرفة"],["iklim dayanıklılığı","المرونة المناخية"],["emisyon azaltımı","خفض الانبعاثات"],["su stresi","إجهاد مائي"],["iklim finansmanı","تمويل مناخي"]
],[
["تحتاج المدن إلى استراتيجيات للتكيف مع موجات الحر.","Kentlerin sıcak hava dalgalarına uyum stratejilerine ihtiyacı var."],
["يساعد خفض الانبعاثات على الحد من أسباب تغير المناخ.","Emisyonların azaltılması iklim değişikliğinin nedenlerini sınırlamaya yardımcı olur."],
["قد تؤثر الظواهر الجوية المتطرفة في الأمن الغذائي.","Aşırı hava olayları gıda güvenliğini etkileyebilir."],
["يتطلب بناء المرونة المناخية تخطيطاً طويل الأجل.","İklim dayanıklılığı oluşturmak uzun vadeli planlama gerektirir."]
],[
["«Uyum stratejisi» تعني…",["استراتيجية تكيف","خطة تسويق","سياسة ضريبية"],"استراتيجية تكيف","تشير إلى إجراءات الاستعداد للآثار المناخية والتعامل معها."],
["«Emisyon azaltımı» تعني…",["خفض الانبعاثات","زيادة الاستهلاك","إدارة النفايات الطبية"],"خفض الانبعاثات","تعني تقليل الغازات المنبعثة إلى الغلاف الجوي."],
["«Su stresi» تعني…",["إجهاد مائي","فيضانات ساحلية","تلوث ضوضائي"],"إجهاد مائي","يصف حالة الضغط على موارد المياه مقارنة بالطلب."],
["ما الفرق بين التكيف والتخفيف؟",["التكيف يتعامل مع الآثار والتخفيف يقلل أسبابها","المصطلحان يعنيان الشيء نفسه","التخفيف يقتصر على التوعية"],"التكيف يتعامل مع الآثار والتخفيف يقلل أسبابها","يميز هذا الفرق بين الاستعداد للآثار وتقليل مسببات تغير المناخ."]
]),
L(62,"Enerji piyasaları ve enerji güvenliği — أسواق الطاقة وأمن الإمدادات",[
["enerji arzı","إمدادات الطاقة"],["arz güvenliği","أمن الإمدادات"],["enerji talebi","الطلب على الطاقة"],["fiyat oynaklığı","تقلب الأسعار"],["stratejik rezerv","احتياطي استراتيجي"],["şebeke esnekliği","مرونة الشبكة"],["enerji çeşitliliği","تنوع مصادر الطاقة"],["talep yönetimi","إدارة الطلب"]
],[
["يمكن أن تؤثر تقلبات الأسعار في تكاليف الإنتاج.","Fiyat oynaklığı üretim maliyetlerini etkileyebilir."],
["يعزز تنوع مصادر الطاقة أمن الإمدادات.","Enerji kaynaklarının çeşitlendirilmesi arz güvenliğini güçlendirir."],
["تساعد إدارة الطلب على موازنة الاستهلاك والإنتاج.","Talep yönetimi tüketim ile üretimi dengelemeye yardımcı olur."],
["تحتاج الشبكة المرنة إلى استثمارات وتخطيط مناسبين.","Esnek bir şebeke uygun yatırımlar ve planlama gerektirir."]
],[
["«Arz güvenliği» تعني…",["أمن الإمدادات","سعر البيع","كفاءة الإعلان"],"أمن الإمدادات","تعني ضمان توفر الطاقة بصورة مستقرة وموثوقة."],
["«Fiyat oynaklığı» تعني…",["تقلب الأسعار","ثبات الأسعار","تخفيض الضرائب"],"تقلب الأسعار","تصف التغيرات المتكررة أو الحادة في الأسعار."],
["«Talep yönetimi» تعني…",["إدارة الطلب","إدارة الموارد البشرية","إدارة المخزون فقط"],"إدارة الطلب","تستخدم إجراءات لتوجيه الاستهلاك وتحسين التوازن."],
["ما الذي يدعم أمن الطاقة؟",["تنويع المصادر وتحسين الشبكات والاستعداد للمخاطر","الاعتماد على مصدر وحيد","إهمال صيانة البنية التحتية"],"تنويع المصادر وتحسين الشبكات والاستعداد للمخاطر","تقلل المرونة والتنوع من التعرض للانقطاعات."]
]),
L(63,"Uluslararası kalkınma ve insani yardım — التنمية الدولية والمساعدات الإنسانية",[
["kalkınma iş birliği","تعاون إنمائي"],["insani erişim","وصول إنساني"],["acil yardım","مساعدة طارئة"],["kırılgan topluluk","مجتمع هش"],["ihtiyaç değerlendirmesi","تقييم الاحتياجات"],["yardım koordinasyonu","تنسيق المساعدات"],["yerel kapasite","قدرة محلية"],["hesap verebilir yardım","مساعدة خاضعة للمساءلة"]
],[
["يجب أن يستند توزيع المساعدات إلى تقييم الاحتياجات.","Yardımların dağıtımı ihtiyaç değerlendirmesine dayanmalı."],
["يتطلب الوصول الإنساني تنسيقاً آمناً وفعالاً.","İnsani erişim güvenli ve etkili koordinasyon gerektirir."],
["يساعد بناء القدرات المحلية على استدامة البرامج.","Yerel kapasitenin geliştirilmesi programların sürdürülebilirliğine yardımcı olur."],
["ينبغي إشراك المجتمعات المتأثرة في تصميم الاستجابة.","Etkilenen topluluklar müdahalenin tasarımına dahil edilmeli."]
],[
["«İhtiyaç değerlendirmesi» تعني…",["تقييم الاحتياجات","تقييم الأرباح","تقييم الأداء الرياضي"],"تقييم الاحتياجات","يحدد الاحتياجات والأولويات قبل تصميم التدخل."],
["«Yerel kapasite» تعني…",["قدرة محلية","ميزانية دولية","خطة إعلامية"],"قدرة محلية","تشير إلى المهارات والموارد المتاحة داخل المجتمع."],
["«Yardım koordinasyonu» تعني…",["تنسيق المساعدات","إلغاء البرامج","تسعير الخدمات"],"تنسيق المساعدات","يساعد على تقليل التكرار وسد الفجوات في الاستجابة."],
["ما المبدأ الأهم في الاستجابة الإنسانية؟",["الاستناد إلى الاحتياجات والكرامة والمساءلة","فرض المساعدة دون استشارة","تجاهل الأولويات المحلية"],"الاستناد إلى الاحتياجات والكرامة والمساءلة","تضع الاستجابة المسؤولة الأشخاص المتأثرين واحتياجاتهم في المركز."]
]),
L(64,"Hukukta yorumlama ve sözleşme analizi — التفسير القانوني وتحليل العقود",[
["sözleşme hükmü","بند تعاقدي"],["yükümlülük","التزام"],["fesih koşulu","شرط إنهاء"],["uyuşmazlık çözümü","حل النزاعات"],["hukuki yorum","تفسير قانوني"],["mücbir sebep","قوة قاهرة"],["yetki alanı","اختصاص قضائي"],["sözleşme ihlali","إخلال بالعقد"]
],[
["يجب قراءة بنود العقد ضمن سياق الاتفاق الكامل.","Sözleşme hükümleri anlaşmanın bütünü içinde okunmalı."],
["تحدد شروط الإنهاء الحالات والإجراءات ذات الصلة.","Fesih koşulları ilgili durumları ve süreçleri belirler."],
["قد ينشأ النزاع عند عدم الوفاء بالالتزام.","Yükümlülüğün yerine getirilmemesi uyuşmazlığa yol açabilir."],
["ينبغي توضيح آلية حل النزاعات في العقد.","Uyuşmazlık çözümü mekanizması sözleşmede açıkça belirtilmeli."]
],[
["«Sözleşme ihlali» تعني…",["إخلال بالعقد","تجديد العقد","توقيع العقد"],"إخلال بالعقد","يحدث عند مخالفة التزام تعاقدي."],
["«Mücbir sebep» تعني…",["قوة قاهرة","شرط دفع","ضمان تجاري"],"قوة قاهرة","تشير إلى ظرف استثنائي خارج السيطرة وفق التعريف القانوني المنطبق."],
["«Fesih koşulu» تعني…",["شرط إنهاء","شرط توظيف","شرط تسويق"],"شرط إنهاء","يحدد متى وكيف يمكن إنهاء الاتفاق."],
["ما الممارسة الأفضل قبل اعتماد عقد؟",["فهم الالتزامات والمخاطر وآلية النزاع","تجاهل البنود التفصيلية","الاعتماد على عنوان العقد فقط"],"فهم الالتزامات والمخاطر وآلية النزاع","تتطلب مراجعة العقد فهم آثاره وشروطه لا الاكتفاء بعنوانه."]
]),
L(65,"Bilgi yönetimi ve kurumsal öğrenme — إدارة المعرفة والتعلم المؤسسي",[
["kurumsal hafıza","ذاكرة مؤسسية"],["örtük bilgi","معرفة ضمنية"],["açık bilgi","معرفة صريحة"],["bilgi paylaşımı","مشاركة المعرفة"],["öğrenen organizasyon","مؤسسة متعلمة"],["süreç belgeleme","توثيق العمليات"],["iyi uygulama","ممارسة جيدة"],["bilgi kaybı","فقدان المعرفة"]
],[
["يساعد توثيق العمليات على حفظ المعرفة المؤسسية.","Süreçlerin belgelenmesi kurumsal bilginin korunmasına yardımcı olur."],
["تسهل مشاركة المعرفة نقل الخبرات بين الفرق.","Bilgi paylaşımı deneyimlerin ekipler arasında aktarılmasını kolaylaştırır."],
["تحتاج المؤسسة المتعلمة إلى مراجعة مستمرة للممارسات.","Öğrenen organizasyon uygulamalarını sürekli gözden geçirmelidir."],
["قد يؤدي دوران الموظفين إلى فقدان معرفة مهمة.","Personel devri önemli bilgi kaybına yol açabilir."]
],[
["«Örtük bilgi» تعني…",["معرفة ضمنية","معرفة منشورة","معلومات عامة"],"معرفة ضمنية","هي معرفة مكتسبة بالخبرة يصعب أحياناً تدوينها."],
["«Kurumsal hafıza» تعني…",["ذاكرة مؤسسية","ذاكرة فردية","خطة مالية"],"ذاكرة مؤسسية","تشمل الخبرات والسجلات والمعرفة المتراكمة داخل المؤسسة."],
["«Süreç belgeleme» تعني…",["توثيق العمليات","إلغاء الإجراءات","تسريع المبيعات"],"توثيق العمليات","يسجل خطوات العمل والمسؤوليات والمعايير."],
["ما الذي يقلل فقدان المعرفة عند مغادرة موظف؟",["التوثيق ونقل الخبرة والتدريب المتبادل","حصر المعلومات لدى فرد واحد","إهمال إجراءات التسليم"],"التوثيق ونقل الخبرة والتدريب المتبادل","تساعد الممارسات المنظمة على حفظ المعرفة واستمرار العمل."]
]),
L(66,"Liderlik, değişim ve ekip performansı — القيادة وإدارة التغيير وأداء الفرق",[
["değişim yönetimi","إدارة التغيير"],["paylaşılan liderlik","قيادة تشاركية"],["ekip uyumu","انسجام الفريق"],["performans göstergesi","مؤشر أداء"],["yetki devri","تفويض الصلاحيات"],["direnç yönetimi","إدارة مقاومة التغيير"],["ortak vizyon","رؤية مشتركة"],["koçluk yaklaşımı","نهج التوجيه"]
],[
["تحتاج إدارة التغيير إلى تواصل متواصل وواضح.","Değişim yönetimi sürekli ve açık iletişim gerektirir."],
["يعزز تفويض الصلاحيات مسؤولية أعضاء الفريق.","Yetki devri ekip üyelerinin sorumluluğunu güçlendirir."],
["تساعد الرؤية المشتركة على توحيد الجهود.","Ortak vizyon çabaların ortak bir hedefe yönelmesini sağlar."],
["ينبغي استخدام مؤشرات الأداء لفهم التقدم لا للعقاب فقط.","Performans göstergeleri yalnızca cezalandırmak için değil ilerlemeyi anlamak için kullanılmalı."]
],[
["«Yetki devri» تعني…",["تفويض الصلاحيات","إلغاء المسؤولية","تغيير الرواتب"],"تفويض الصلاحيات","تعني نقل صلاحية اتخاذ قرارات محددة إلى أشخاص آخرين."],
["«Direnç yönetimi» تعني…",["إدارة مقاومة التغيير","إدارة المخزون","إدارة المخاطر المالية"],"إدارة مقاومة التغيير","تتناول فهم أسباب المقاومة والتعامل معها."],
["«Ortak vizyon» تعني…",["رؤية مشتركة","خطة فردية","تقرير دوري"],"رؤية مشتركة","توحد تصور الفريق للهدف والاتجاه المستقبلي."],
["ما السلوك القيادي الفعال أثناء التغيير؟",["شرح الأسباب والاستماع للمخاوف وتوفير الدعم","فرض التغيير دون تفسير","إخفاء المعلومات المتاحة"],"شرح الأسباب والاستماع للمخاوف وتوفير الدعم","تزيد المشاركة والوضوح فرص تبني التغيير."]
]),
L(67,"Dilbilim, çok dillilik ve çeviri stratejileri — اللسانيات والتعدد اللغوي واستراتيجيات الترجمة",[
["dil edinimi","اكتساب اللغة"],["iki dillilik","ثنائية اللغة"],["çok dillilik","تعدد اللغات"],["anlam eşdeğerliği","تكافؤ المعنى"],["bağlamsal çeviri","ترجمة سياقية"],["yerelleştirme","توطين لغوي"],["dil kayması","تحول لغوي"],["terim tutarlılığı","اتساق المصطلحات"]
],[
["لا تقتصر الترجمة الجيدة على استبدال الكلمات.","Nitelikli çeviri yalnızca kelimeleri değiştirmekten ibaret değildir."],
["يتطلب التوطين مراعاة السياق الثقافي والجمهور.","Yerelleştirme kültürel bağlamı ve hedef kitleyi dikkate almayı gerektirir."],
["يساعد اتساق المصطلحات على وضوح النصوص المتخصصة.","Terim tutarlılığı uzmanlık metinlerinin açıklığını artırır."],
["قد يختلف تكافؤ المعنى عن التشابه الحرفي.","Anlam eşdeğerliği kelimesi kelimesine benzerlikten farklı olabilir."]
],[
["«Yerelleştirme» تعني…",["توطين لغوي","اختصار النص","نسخ حرفي"],"توطين لغوي","تكييف المحتوى ليتناسب مع لغة وثقافة الجمهور المستهدف."],
["«Anlam eşdeğerliği» تعني…",["تكافؤ المعنى","تشابه الأصوات","ترتيب الكلمات"],"تكافؤ المعنى","الحفاظ على المعنى المقصود رغم اختلاف البنية اللغوية."],
["«Dil edinimi» تعني…",["اكتساب اللغة","فقدان الذاكرة","تحرير النص"],"اكتساب اللغة","العملية التي يكتسب بها الإنسان القدرة على استخدام لغة."],
["ما الاستراتيجية الأفضل لترجمة تعبير اصطلاحي؟",["نقل المعنى بوصفه تعبيراً طبيعياً في اللغة الهدف","ترجمة كل كلمة حرفياً دائماً","حذف التعبير دون مبرر"],"نقل المعنى بوصفه تعبيراً طبيعياً في اللغة الهدف","الترجمة السياقية تحفظ الوظيفة والمعنى بصورة طبيعية."]
]),
L(68,"Mimarlık, kamusal alan ve erişilebilir şehirler — العمارة والفضاء العام والمدن الميسرة",[
["kamusal alan","فضاء عام"],["evrensel tasarım","تصميم شامل"],["yaya önceliği","أولوية المشاة"],["karma kullanımlı alan","منطقة متعددة الاستخدامات"],["kentsel yoğunluk","كثافة حضرية"],["kamusal donatı","مرفق عام"],["mekânsal adalet","عدالة مكانية"],["yapılı çevre","بيئة مبنية"]
],[
["يعزز التصميم الشامل استخدام الفضاء العام من قبل الجميع.","Evrensel tasarım kamusal alanın herkes tarafından kullanılmasını destekler."],
["تسهم أولوية المشاة في تحسين السلامة الحضرية.","Yaya önceliği kentsel güvenliğin iyileştirilmesine katkıda bulunur."],
["تحتاج المناطق متعددة الاستخدامات إلى تخطيط متوازن.","Karma kullanımlı alanlar dengeli planlama gerektirir."],
["ترتبط العدالة المكانية بتوزيع الخدمات والفرص.","Mekânsal adalet hizmetlerin ve fırsatların dağılımıyla ilişkilidir."]
],[
["«Evrensel tasarım» تعني…",["تصميم شامل","تصميم صناعي","تصميم مؤقت"],"تصميم شامل","يراعي اختلاف قدرات واحتياجات المستخدمين منذ البداية."],
["«Kamusal alan» تعني…",["فضاء عام","مكتب خاص","مستودع تجاري"],"فضاء عام","مكان متاح للاستخدام العام وفق القواعد المنظمة."],
["«Mekânsal adalet» تعني…",["عدالة مكانية","كفاءة الطاقة","إدارة زمنية"],"عدالة مكانية","تتعلق بعدالة توزيع الخدمات والموارد عبر المناطق."],
["ما الذي يجعل المدينة أكثر شمولاً؟",["إتاحة الوصول للخدمات والفضاءات لمختلف السكان","حصر المرافق في مناطق محدودة","تجاهل احتياجات الحركة"],"إتاحة الوصول للخدمات والفضاءات لمختلف السكان","الشمول الحضري يتطلب توزيعاً عادلاً وإمكانية وصول فعلية."]
]),
L(69,"Kurumsal iletişim ve itibar yönetimi — الاتصال المؤسسي وإدارة السمعة",[
["kurumsal iletişim","اتصال مؤسسي"],["itibar riski","مخاطر السمعة"],["kriz mesajı","رسالة أزمة"],["hedef kitle analizi","تحليل الجمهور المستهدف"],["paydaş iletişimi","التواصل مع أصحاب المصلحة"],["tutarlı mesaj","رسالة متسقة"],["medya ilişkileri","علاقات إعلامية"],["güven onarımı","استعادة الثقة"]
],[
["تحتاج الرسالة المؤسسية إلى وضوح واتساق.","Kurumsal mesaj açıklık ve tutarlılık gerektirir."],
["ينبغي تحديد الجمهور قبل اختيار قناة التواصل.","İletişim kanalı seçilmeden önce hedef kitle belirlenmeli."],
["تتطلب إدارة الأزمة الاعتراف بالمعلومات المؤكدة وتحديثها.","Kriz yönetimi doğrulanmış bilgilerin kabul edilmesini ve güncellenmesini gerektirir."],
["تساعد الشفافية على استعادة الثقة بعد الخطأ.","Şeffaflık bir hatadan sonra güvenin yeniden kurulmasına yardımcı olur."]
],[
["«İtibar riski» تعني…",["مخاطر السمعة","مخاطر المخزون","مخاطر النقل"],"مخاطر السمعة","تشير إلى احتمال تضرر ثقة الجمهور بالمؤسسة."],
["«Paydaş iletişimi» تعني…",["التواصل مع أصحاب المصلحة","التواصل الداخلي فقط","إعلان تجاري"],"التواصل مع أصحاب المصلحة","يشمل تبادل المعلومات مع الأطراف المعنية."],
["«Güven onarımı» تعني…",["استعادة الثقة","توسيع السوق","تغيير الشعار"],"استعادة الثقة","تتطلب معالجة أسباب فقدان الثقة وتقديم معلومات صادقة."],
["ما الاستجابة الاتصالية الأنسب عند وقوع خطأ؟",["توضيح الحقائق والإجراءات التصحيحية بصدق","إنكار كل شيء دون تحقق","إلقاء اللوم دون دليل"],"توضيح الحقائق والإجراءات التصحيحية بصدق","الشفافية والمسؤولية تدعمان المصداقية."]
]),
L(70,"B2 bütünleşik görev: karmaşık bir soruna çözüm sunma — مهمة B2 المتكاملة: تقديم حل لمشكلة معقدة",[
["sorun tanımı","تعريف المشكلة"],["kök neden analizi","تحليل السبب الجذري"],["alternatif senaryo","سيناريو بديل"],["kanıt hiyerarşisi","تراتب الأدلة"],["uygulanabilir çözüm","حل قابل للتطبيق"],["olası yan etki","أثر جانبي محتمل"],["başarı ölçümü","قياس النجاح"],["savunulabilir sonuç","استنتاج يمكن الدفاع عنه"]
],[
["حدد الفريق السبب الجذري قبل اقتراح التدخل.","Ekip müdahale önermeden önce kök nedeni belirledi."],
["قارن التقرير بين السيناريوهات البديلة وآثارها.","Rapor alternatif senaryoları ve etkilerini karşılaştırdı."],
["يجب أن يكون الحل قابلاً للتطبيق والقياس.","Çözüm uygulanabilir ve ölçülebilir olmalı."],
["دعم المتحدث استنتاجه بأدلة متدرجة القوة.","Konuşmacı sonucunu farklı güçteki kanıtlarla destekledi."]
],[
["«Kök neden analizi» تعني…",["تحليل السبب الجذري","تحليل الجمهور","تحليل الأرباح"],"تحليل السبب الجذري","يبحث عن الأسباب الأساسية بدلاً من معالجة الأعراض فقط."],
["«Uygulanabilir çözüm» تعني…",["حل قابل للتطبيق","حل نظري مستحيل","حل مؤقت بلا هدف"],"حل قابل للتطبيق","يراعي الموارد والوقت والقيود العملية."],
["«Savunulabilir sonuç» تعني…",["استنتاج يمكن الدفاع عنه","استنتاج بلا دليل","نتيجة غير مرتبطة بالسؤال"],"استنتاج يمكن الدفاع عنه","يستند إلى منطق وأدلة يمكن شرحها ومناقشتها."],
["ما البنية المناسبة لمعالجة مشكلة معقدة؟",["تعريف المشكلة وتحليل أسبابها ومقارنة الحلول وتقييمها","اختيار حل قبل جمع المعلومات","عرض نتيجة دون تبرير"],"تعريف المشكلة وتحليل أسبابها ومقارنة الحلول وتقييمها","تجمع هذه البنية بين التفكير التحليلي والتوصية القابلة للدفاع."]
]),

L(71,"Bilimsel gazetecilik ve kaynak doğrulama — الصحافة العلمية والتحقق من المصادر",[
["kaynak doğrulama","التحقق من المصدر"],["hakemli yayın","منشور محكّم"],["kanıt düzeyi","مستوى الدليل"],["yanıltıcı başlık","عنوان مضلل"],["uzman görüşü","رأي خبير"],["veri gazeteciliği","صحافة البيانات"],["çıkar çatışması","تضارب المصالح"],["editoryal bağımsızlık","استقلالية التحرير"]
],[
["يجب التحقق من المصدر قبل نشر الادعاء العلمي.","Bilimsel iddia yayımlanmadan önce kaynak doğrulanmalı."],
["لا يعني المنشور المحكّم أن نتائجه غير قابلة للنقد.","Hakemli bir yayın, sonuçlarının eleştirilemeyeceği anlamına gelmez."],
["قد يخفي العنوان المضلل حدود الدراسة وقيودها.","Yanıltıcı başlık, araştırmanın sınırlarını ve kısıtlarını gizleyebilir."],
["ينبغي الإفصاح عن تضارب المصالح بوضوح.","Çıkar çatışması açıkça beyan edilmeli."]
],[
["«Kaynak doğrulama» تعني…",["التحقق من المصدر","تلخيص المقال","ترجمة العنوان"],"التحقق من المصدر","تتطلب مراجعة أصل المعلومة وسياقها وصحتها."],
["«Hakemli yayın» تعني…",["منشور محكّم","إعلان مدفوع","منشور مجهول"],"منشور محكّم","خضع لتقييم متخصصين قبل النشر."],
["«Çıkar çatışması» تعني…",["تضارب المصالح","اتفاق تجاري","استقلالية التحرير"],"تضارب المصالح","قد تؤثر المصالح الشخصية أو المالية في الحكم المهني."],
["كيف تُعرض نتيجة علمية بمسؤولية؟",["ذكر الدليل والقيود والسياق","تضخيم النتيجة لجذب الانتباه","إخفاء عدم اليقين"],"ذكر الدليل والقيود والسياق","العرض المتوازن يميز بين ما تثبته الدراسة وما لا تثبته."]
]),
L(72,"Psikolojik güvenlik ve iş yeri refahı — الأمان النفسي والرفاه في بيئة العمل",[
["psikolojik güvenlik","أمان نفسي"],["iş yükü","عبء العمل"],["tükenmişlik","احتراق وظيفي"],["duygusal emek","جهد عاطفي"],["aidiyet duygusu","شعور بالانتماء"],["geri bildirim kültürü","ثقافة التغذية الراجعة"],["iş-yaşam dengesi","توازن العمل والحياة"],["çatışma çözümü","حل النزاعات"]
],[
["يساعد الأمان النفسي الموظفين على طرح الأسئلة دون خوف.","Psikolojik güvenlik çalışanların korkmadan soru sormasını sağlar."],
["قد يؤدي عبء العمل المستمر إلى الاحتراق الوظيفي.","Sürekli iş yükü tükenmişliğe yol açabilir."],
["تعزز ثقافة التغذية الراجعة التعلم داخل الفريق.","Geri bildirim kültürü ekip içindeki öğrenmeyi destekler."],
["يتطلب حل النزاعات الاستماع إلى وجهات النظر المختلفة.","Çatışma çözümü farklı bakış açılarının dinlenmesini gerektirir."]
],[
["«Tükenmişlik» تعني…",["احتراق وظيفي","ترقية مهنية","تدريب عملي"],"احتراق وظيفي","يرتبط بالإجهاد المزمن في العمل واستنزاف الطاقة."],
["«Aidiyet duygusu» تعني…",["شعور بالانتماء","شعور بالمنافسة","عبء إداري"],"شعور بالانتماء","يعبر عن إحساس الفرد بأنه مقبول وعضو في المجموعة."],
["«İş-yaşam dengesi» تعني…",["توازن العمل والحياة","توزيع الأرباح","تقييم الأداء"],"توازن العمل والحياة","يشير إلى تنظيم المسؤوليات المهنية والشخصية."],
["ما الإجراء الذي يدعم الرفاه المؤسسي؟",["مراجعة عبء العمل وتشجيع الحوار والدعم","تمجيد العمل الإضافي الدائم","معاقبة من يطلب المساعدة"],"مراجعة عبء العمل وتشجيع الحوار والدعم","تحتاج بيئة العمل الصحية إلى سياسات واقعية وثقافة داعمة."]
]),
L(73,"Su yönetimi ve doğal kaynaklar — إدارة المياه والموارد الطبيعية",[
["havza yönetimi","إدارة حوض مائي"],["yeraltı suyu","مياه جوفية"],["su verimliliği","كفاءة استخدام المياه"],["kuraklık riski","مخاطر الجفاف"],["ekosistem hizmeti","خدمة النظام البيئي"],["kaynak tahsisi","تخصيص الموارد"],["arıtılmış atık su","مياه صرف معالجة"],["ortak kullanım","استخدام مشترك"]
],[
["تتطلب إدارة الأحواض المائية تعاون المناطق المتجاورة.","Havza yönetimi komşu bölgelerin iş birliğini gerektirir."],
["قد يؤدي الضخ المفرط إلى انخفاض المياه الجوفية.","Aşırı pompalama yeraltı suyu seviyesinin düşmesine neden olabilir."],
["تقلل كفاءة استخدام المياه الضغط على الموارد.","Su verimliliği kaynaklar üzerindeki baskıyı azaltır."],
["ينبغي أن يستند تخصيص الموارد إلى احتياجات موثقة.","Kaynak tahsisi belgelenmiş ihtiyaçlara dayanmalı."]
],[
["«Yeraltı suyu» تعني…",["مياه جوفية","مياه أمطار","مياه بحر"],"مياه جوفية","هي المياه الموجودة تحت سطح الأرض."],
["«Kuraklık riski» تعني…",["مخاطر الجفاف","مخاطر الفيضانات","تلوث الهواء"],"مخاطر الجفاف","تشير إلى احتمال حدوث نقص طويل نسبياً في المياه."],
["«Arıtılmış atık su» تعني…",["مياه صرف معالجة","مياه معدنية","مياه غير مستخدمة"],"مياه صرف معالجة","هي مياه خضعت لعمليات معالجة قبل إعادة استخدامها أو تصريفها."],
["ما السياسة الأكثر استدامة للمياه؟",["إدارة الطلب وحماية الأحواض ومراقبة السحب","زيادة الضخ دون قياس","تجاهل جودة المياه"],"إدارة الطلب وحماية الأحواض ومراقبة السحب","توازن السياسة المستدامة بين الاستخدام والحماية والتجدد."]
]),
L(74,"Döngüsel ekonomi ve atık azaltımı — الاقتصاد الدائري وتقليل النفايات",[
["döngüsel ekonomi","اقتصاد دائري"],["ürün ömrü","عمر المنتج"],["yeniden kullanım","إعادة الاستخدام"],["onarım hakkı","حق الإصلاح"],["malzeme geri kazanımı","استرداد المواد"],["atık hiyerarşisi","هرمية النفايات"],["tasarım aşaması","مرحلة التصميم"],["üretici sorumluluğu","مسؤولية المنتج"]
],[
["يبدأ تقليل النفايات من مرحلة تصميم المنتج.","Atık azaltımı ürünün tasarım aşamasında başlar."],
["تطيل إمكانية الإصلاح عمر الأجهزة والمنتجات.","Onarılabilirlik cihazların ve ürünlerin ömrünü uzatır."],
["يعيد الاقتصاد الدائري المواد إلى دورة الإنتاج.","Döngüsel ekonomi malzemeleri üretim döngüsüne geri kazandırır."],
["تقع على المنتج مسؤولية إدارة نهاية عمر السلعة وفق القواعد.","Üretici, mevzuata göre ürünün kullanım ömrü sonrasındaki yönetiminden sorumludur."]
],[
["«Yeniden kullanım» تعني…",["إعادة الاستخدام","الحرق","التخلص النهائي"],"إعادة الاستخدام","تعني استخدام المنتج مرة أخرى بدلاً من التخلص منه."],
["«Malzeme geri kazanımı» تعني…",["استرداد المواد","زيادة التغليف","استهلاك الموارد"],"استرداد المواد","تهدف إلى استعادة المواد القابلة للاستخدام من المنتجات أو المخلفات."],
["«Atık hiyerarşisi» تعني…",["هرمية النفايات","سلسلة التوريد","خطة التسويق"],"هرمية النفايات","ترتب خيارات الوقاية وإعادة الاستخدام والتدوير والمعالجة والتخلص."],
["أي خيار ينسجم أكثر مع الاقتصاد الدائري؟",["تصميم منتج قابل للإصلاح وإعادة الاستخدام","تقليل جودة المنتج لتقصير عمره","زيادة المواد أحادية الاستخدام"],"تصميم منتج قابل للإصلاح وإعادة الاستخدام","يركز الاقتصاد الدائري على إطالة عمر المواد وتقليل الهدر."]
]),
L(75,"Araştırma etiği ve açık bilim — أخلاقيات البحث والعلم المفتوح",[
["aydınlatılmış onam","موافقة مستنيرة"],["etik kurul","لجنة أخلاقيات"],["veri anonimleştirme","إخفاء هوية البيانات"],["tekrarlanabilirlik","قابلية التكرار"],["açık erişim","وصول مفتوح"],["araştırma bütünlüğü","نزاهة البحث"],["seçici raporlama","إبلاغ انتقائي"],["veri paylaşım protokolü","بروتوكول مشاركة البيانات"]
],[
["يجب أن تكون موافقة المشاركين مستنيرة وطوعية.","Katılımcıların onamı bilgilendirilmiş ve gönüllü olmalı."],
["تقلل إزالة الهوية مخاطر كشف بيانات المشاركين.","Verilerin anonimleştirilmesi katılımcı bilgilerinin açığa çıkma riskini azaltır."],
["تعزز قابلية التكرار الثقة في النتائج العلمية.","Tekrarlanabilirlik bilimsel sonuçlara duyulan güveni artırır."],
["ينبغي توثيق إجراءات مشاركة البيانات مسبقاً.","Veri paylaşım süreçleri önceden belgelenmeli."]
],[
["«Aydınlatılmış onam» تعني…",["موافقة مستنيرة","موافقة شفهية غير موثقة","إذن نشر تجاري"],"موافقة مستنيرة","تقوم على شرح الغرض والمخاطر والحقوق قبل الموافقة."],
["«Araştırma bütünlüğü» تعني…",["نزاهة البحث","سرعة النشر","تسويق النتائج"],"نزاهة البحث","تشمل الصدق والشفافية والمسؤولية في جميع مراحل البحث."],
["«Açık erişim» تعني…",["وصول مفتوح","اشتراك حصري","حظر البيانات"],"وصول مفتوح","يتيح الاطلاع على المخرجات العلمية وفق شروط الترخيص."],
["ما الممارسة التي تهدد نزاهة البحث؟",["حذف النتائج المخالفة دون تبرير","توضيح القيود والمنهجية","حفظ سجل التحليل"],"حذف النتائج المخالفة دون تبرير","الإبلاغ الانتقائي يشوه الصورة الكاملة للأدلة."]
]),
L(76,"Akıllı kentler ve altyapı dayanıklılığı — المدن الذكية ومرونة البنية التحتية",[
["akıllı ulaşım","نقل ذكي"],["altyapı dayanıklılığı","مرونة البنية التحتية"],["sensör ağı","شبكة مستشعرات"],["veri birlikte çalışabilirliği","قابلية التشغيل البيني للبيانات"],["siber-fiziksel sistem","نظام سيبراني مادي"],["bakım planı","خطة صيانة"],["erişim eşitsizliği","عدم مساواة في الوصول"],["afet hazırlığı","الاستعداد للكوارث"]
],[
["تساعد المستشعرات على رصد حالة البنية التحتية.","Sensörler altyapının durumunu izlemeye yardımcı olur."],
["تحتاج الأنظمة الذكية إلى حماية سيبرانية قوية.","Akıllı sistemler güçlü siber güvenliğe ihtiyaç duyar."],
["تسهل قابلية التشغيل البيني تبادل البيانات بين الجهات.","Veri birlikte çalışabilirliği kurumlar arasında veri paylaşımını kolaylaştırır."],
["يجب ألا تزيد الخدمات الرقمية عدم المساواة في الوصول.","Dijital hizmetler erişim eşitsizliğini artırmamalı."]
],[
["«Sensör ağı» تعني…",["شبكة مستشعرات","شبكة طرق","شبكة مالية"],"شبكة مستشعرات","تربط أجهزة القياس لجمع البيانات ونقلها."],
["«Afet hazırlığı» تعني…",["الاستعداد للكوارث","إدارة الفعاليات","تخطيط الإعلانات"],"الاستعداد للكوارث","يشمل التخطيط والتدريب والموارد اللازمة قبل وقوع الكارثة."],
["«Bakım planı» تعني…",["خطة صيانة","خطة توظيف","خطة تسعير"],"خطة صيانة","تحدد أعمال الصيانة الدورية والمسؤوليات ومواعيدها."],
["ما معيار المدينة الذكية الناجحة؟",["خدمات موثوقة وآمنة ومتاحة لجميع السكان","جمع بيانات بلا غرض واضح","الاعتماد على التقنية دون صيانة"],"خدمات موثوقة وآمنة ومتاحة لجميع السكان","القيمة العامة والعدالة والأمان أهم من استخدام التقنية وحده."]
]),
L(77,"Sosyal etki yatırımı ve finansal planlama — الاستثمار ذو الأثر الاجتماعي والتخطيط المالي",[
["sosyal etki","أثر اجتماعي"],["etki yatırımı","استثمار ذو أثر"],["mali sürdürülebilirlik","استدامة مالية"],["sonuç göstergesi","مؤشر نتائج"],["etki ölçümü","قياس الأثر"],["hibe bağımlılığı","الاعتماد على المنح"],["karma finansman","تمويل مختلط"],["paydaş getirisi","عائد أصحاب المصلحة"]
],[
["ينبغي قياس الأثر الاجتماعي إلى جانب الأداء المالي.","Sosyal etki finansal performansın yanı sıra ölçülmeli."],
["يساعد التخطيط المالي على استمرار المبادرات المجتمعية.","Finansal planlama toplumsal girişimlerin devamlılığını destekler."],
["قد يقلل التمويل المختلط الاعتماد على مصدر واحد.","Karma finansman tek bir kaynağa bağımlılığı azaltabilir."],
["يجب ربط مؤشرات النتائج بأهداف واضحة.","Sonuç göstergeleri açık hedeflerle ilişkilendirilmeli."]
],[
["«Etki ölçümü» تعني…",["قياس الأثر","قياس الحضور","قياس المخزون"],"قياس الأثر","يقيس التغيرات المرتبطة بالتدخل ومدى تحقق أهدافه."],
["«Mali sürdürülebilirlik» تعني…",["استدامة مالية","زيادة الإنفاق","تأجيل الحسابات"],"استدامة مالية","تعني قدرة المشروع على الوفاء بالتزاماته والاستمرار مالياً."],
["«Karma finansman» تعني…",["تمويل مختلط","تمويل نقدي فقط","تمويل قصير الأجل فقط"],"تمويل مختلط","يجمع بين أنواع أو مصادر تمويل مختلفة."],
["كيف تُقيّم مبادرة اجتماعية بصورة متوازنة؟",["مقارنة النتائج بالأهداف والتكاليف والآثار غير المقصودة","الاكتفاء بعدد الأنشطة","تجاهل الاستدامة المالية"],"مقارنة النتائج بالأهداف والتكاليف والآثار غير المقصودة","يحتاج التقييم إلى نتائج قابلة للقياس وسياق مالي واجتماعي."]
]),
L(78,"Kültürel miras ve sürdürülebilir turizm — التراث الثقافي والسياحة المستدامة",[
["somut miras","تراث مادي"],["somut olmayan miras","تراث غير مادي"],["koruma planı","خطة صون"],["taşıma kapasitesi","القدرة الاستيعابية"],["yerel katılım","مشاركة محلية"],["kültürel peyzaj","مشهد ثقافي"],["sorumlu turizm","سياحة مسؤولة"],["ziyaretçi yönetimi","إدارة الزوار"]
],[
["يتطلب صون التراث مشاركة المجتمعات المحلية.","Mirasın korunması yerel toplulukların katılımını gerektirir."],
["قد يؤدي تجاوز القدرة الاستيعابية إلى تدهور الموقع.","Taşıma kapasitesinin aşılması alanın bozulmasına yol açabilir."],
["تشمل السياحة المسؤولة احترام العادات والموارد.","Sorumlu turizm geleneklere ve kaynaklara saygı göstermeyi kapsar."],
["تساعد إدارة الزوار على حماية المواقع الحساسة.","Ziyaretçi yönetimi hassas alanların korunmasına yardımcı olur."]
],[
["«Somut olmayan miras» تعني…",["تراث غير مادي","مبنى تاريخي","قطعة أثرية"],"تراث غير مادي","يشمل الممارسات والتقاليد والمعارف المتوارثة."],
["«Taşıma kapasitesi» تعني…",["القدرة الاستيعابية","تكلفة النقل","سعة التخزين"],"القدرة الاستيعابية","تحدد مستوى الاستخدام الذي يمكن تحمله دون تدهور غير مقبول."],
["«Yerel katılım» تعني…",["مشاركة محلية","إدارة مركزية","تسويق دولي"],"مشاركة محلية","تعني إشراك السكان في القرارات التي تؤثر في تراثهم."],
["ما النهج الأنسب للسياحة المستدامة؟",["حماية الموارد وإشراك السكان وتنظيم أعداد الزوار","تعظيم الأعداد مهما كانت الآثار","استبعاد المجتمع المحلي"],"حماية الموارد وإشراك السكان وتنظيم أعداد الزوار","يوازن النهج المستدام بين الحماية والمنافع المحلية وتجربة الزائر."]
]),
L(79,"Tedarik zinciri riskleri ve etik satın alma — مخاطر سلاسل الإمداد والشراء الأخلاقي",[
["tedarik zinciri","سلسلة إمداد"],["tedarikçi denetimi","تدقيق الموردين"],["izlenebilirlik","قابلية التتبع"],["etik satın alma","شراء أخلاقي"],["iş gücü standardı","معيار العمل"],["teslimat kesintisi","انقطاع التسليم"],["çoklu kaynak","تعدد المصادر"],["risk azaltma planı","خطة تخفيف المخاطر"]
],[
["تساعد قابلية التتبع على معرفة مصدر المواد.","İzlenebilirlik malzemelerin kaynağını belirlemeye yardımcı olur."],
["ينبغي أن يشمل تدقيق الموردين معايير العمل والسلامة.","Tedarikçi denetimi çalışma ve güvenlik standartlarını kapsamalı."],
["قد يقلل تعدد المصادر أثر انقطاع التسليم.","Çoklu kaynak kullanımı teslimat kesintisinin etkisini azaltabilir."],
["يتطلب الشراء الأخلاقي معايير واضحة ومتابعة مستمرة.","Etik satın alma açık standartlar ve sürekli izleme gerektirir."]
],[
["«İzlenebilirlik» تعني…",["قابلية التتبع","سرعة التسليم","خفض السعر"],"قابلية التتبع","تتيح تتبع المنتج أو المادة عبر مراحل سلسلة الإمداد."],
["«Tedarikçi denetimi» تعني…",["تدقيق الموردين","توظيف الموردين","تسويق الموردين"],"تدقيق الموردين","يراجع الالتزام بالمعايير والمتطلبات المتفق عليها."],
["«Çoklu kaynak» تعني…",["تعدد المصادر","مصدر وحيد","مخزون فائض"],"تعدد المصادر","يوزع الاعتماد بين أكثر من مورد أو قناة."],
["ما الإجراء الذي يحسن مرونة سلسلة الإمداد؟",["تقييم المخاطر وتنويع الموردين ومتابعة الأداء","الاعتماد على مورد واحد دون خطة بديلة","إهمال معايير العمل"],"تقييم المخاطر وتنويع الموردين ومتابعة الأداء","يجمع النهج المرن بين الاستعداد والمراقبة والمسؤولية."]
]),
L(80,"B2 bütünleşik görev: kanıta dayalı politika önerisi — مهمة B2 المتكاملة: توصية سياسية قائمة على الأدلة",[
["politika önerisi","توصية سياسية"],["etki değerlendirmesi","تقييم الأثر"],["kanıta dayalı karar","قرار قائم على الأدلة"],["uygulama takvimi","جدول التنفيذ"],["bütçe tahmini","تقدير الميزانية"],["risk senaryosu","سيناريو مخاطر"],["izleme mekanizması","آلية متابعة"],["düzeltici önlem","إجراء تصحيحي"]
],[
["بدأت المذكرة بتحديد المشكلة والفئات المتأثرة.","Not, sorunu ve etkilenen grupları tanımlayarak başladı."],
["قارنت التوصية بين التكلفة والأثر المتوقع لكل بديل.","Öneri her seçeneğin maliyetini ve beklenen etkisini karşılaştırdı."],
["حدد جدول التنفيذ المسؤوليات والمراحل الرئيسية.","Uygulama takvimi sorumlulukları ve temel aşamaları belirledi."],
["تسمح آلية المتابعة بتعديل السياسة عند ظهور أدلة جديدة.","İzleme mekanizması yeni kanıtlar ortaya çıktığında politikanın değiştirilmesine olanak tanır."]
],[
["«Kanıta dayalı karar» تعني…",["قرار قائم على الأدلة","قرار عشوائي","قرار مؤجل"],"قرار قائم على الأدلة","يربط القرار بالمعلومات الموثوقة والتحليل."],
["«Etki değerlendirmesi» تعني…",["تقييم الأثر","تقييم الحضور","تقييم الإعلان"],"تقييم الأثر","يفحص النتائج المتوقعة أو الفعلية للتدخل."],
["«Düzeltici önlem» تعني…",["إجراء تصحيحي","إجراء احتفالي","إجراء شكلي"],"إجراء تصحيحي","يعالج خللاً تم رصده ويحسن التنفيذ."],
["ما العناصر الضرورية لتوصية عامة قابلة للتنفيذ؟",["أدلة وبدائل وميزانية ومسؤوليات ومتابعة","شعار جذاب فقط","وعد بنتائج دون مؤشرات"],"أدلة وبدائل وميزانية ومسؤوليات ومتابعة","تربط التوصية الجيدة بين التحليل والموارد والتنفيذ والتقييم."]
]),

L(81,"Dijital platformlar ve rekabet politikası — المنصات الرقمية وسياسات المنافسة",[
["pazar yoğunlaşması","تركز السوق"],["ağ etkisi","تأثير الشبكة"],["veri taşınabilirliği","قابلية نقل البيانات"],["platform tarafsızlığı","حياد المنصة"],["rekabet hukuku","قانون المنافسة"],["piyasa erişimi","الوصول إلى السوق"],["hakim durum","وضع مهيمن"],["düzenleyici denetim","رقابة تنظيمية"]
],[
["قد تؤدي تأثيرات الشبكة إلى زيادة تركز السوق.","Ağ etkileri pazar yoğunlaşmasını artırabilir."],
["تسهل قابلية نقل البيانات انتقال المستخدمين بين الخدمات.","Veri taşınabilirliği kullanıcıların hizmetler arasında geçişini kolaylaştırır."],
["تتناول سياسات المنافسة السلوكيات التي تقيد السوق.","Rekabet politikaları piyasayı kısıtlayan davranışları ele alır."],
["ينبغي أن تكون الرقابة التنظيمية متناسبة وشفافة.","Düzenleyici denetim orantılı ve şeffaf olmalı."]
],[
["«Ağ etkisi» تعني…",["تأثير الشبكة","تأثير الإعلان","تأثير التضخم"],"تأثير الشبكة","تزداد قيمة الخدمة أحياناً مع زيادة عدد مستخدميها."],
["«Veri taşınabilirliği» تعني…",["قابلية نقل البيانات","حذف البيانات","تشفير الملفات"],"قابلية نقل البيانات","تتيح للمستخدم نقل بياناته بين الخدمات وفق الضوابط."],
["«Pazar yoğunlaşması» تعني…",["تركز السوق","توسع الجمهور","تنوع المنتجات"],"تركز السوق","يعبر عن تركز الحصة السوقية لدى عدد محدود من الجهات."],
["ما الهدف من سياسة المنافسة؟",["حماية المنافسة العادلة ومنع إساءة استغلال القوة السوقية","حماية الاحتكار","منع دخول منافسين جدد دون مبرر"],"حماية المنافسة العادلة ومنع إساءة استغلال القوة السوقية","تسعى السياسة إلى أسواق أكثر انفتاحاً وكفاءة."]
]),
L(82,"Göç, uyum ve toplumsal bütünleşme — الهجرة والاندماج والتماسك المجتمعي",[
["toplumsal uyum","اندماج مجتمعي"],["göçmen hakları","حقوق المهاجرين"],["dil desteği","دعم لغوي"],["kültürlerarası diyalog","حوار بين الثقافات"],["hizmete erişim","الوصول إلى الخدمات"],["ayrımcılıkla mücadele","مكافحة التمييز"],["sosyal ağ","شبكة اجتماعية"],["uyum politikası","سياسة اندماج"]
],[
["يساعد الدعم اللغوي على الوصول إلى الخدمات العامة.","Dil desteği kamu hizmetlerine erişimi kolaylaştırır."],
["يعزز الحوار بين الثقافات الثقة المتبادلة.","Kültürlerarası diyalog karşılıklı güveni güçlendirir."],
["تحتاج سياسات الاندماج إلى مشاركة المهاجرين والمجتمعات المضيفة.","Uyum politikaları göçmenlerin ve ev sahibi toplulukların katılımını gerektirir."],
["ينبغي أن تستند مكافحة التمييز إلى تطبيق منصف للقواعد.","Ayrımcılıkla mücadele kuralların adil uygulanmasına dayanmalı."]
],[
["«Toplumsal uyum» تعني…",["اندماج مجتمعي","نمو اقتصادي","إدارة حضرية"],"اندماج مجتمعي","يشير إلى المشاركة والعلاقات المتبادلة داخل المجتمع."],
["«Hizmete erişim» تعني…",["الوصول إلى الخدمات","تقديم شكوى","إدارة خدمة"],"الوصول إلى الخدمات","يتعلق بإمكانية الاستفادة الفعلية من الخدمات."],
["«Kültürlerarası diyalog» تعني…",["حوار بين الثقافات","ترجمة حرفية","تبادل تجاري"],"حوار بين الثقافات","يساعد على التفاهم واحترام الاختلاف."],
["ما النهج الأكثر فاعلية للاندماج؟",["تيسير المشاركة واللغة والخدمات ومكافحة التمييز","عزل المجموعات عن بعضها","تحميل فئة واحدة مسؤولية الاندماج"],"تيسير المشاركة واللغة والخدمات ومكافحة التمييز","الاندماج مسؤولية مشتركة تتطلب فرصاً عادلة ومشاركة متبادلة."]
]),
L(83,"Kurumsal risk ve iş sürekliliği — المخاطر المؤسسية واستمرارية الأعمال",[
["iş sürekliliği","استمرارية الأعمال"],["risk iştahı","شهية المخاطر"],["kritik süreç","عملية حرجة"],["etki analizi","تحليل الأثر"],["yedekleme planı","خطة نسخ احتياطي"],["kurtarma süresi","زمن الاستعادة"],["kriz senaryosu","سيناريو أزمة"],["operasyonel dayanıklılık","مرونة تشغيلية"]
],[
["تحدد خطة الاستمرارية العمليات التي يجب استعادتها أولاً.","Süreklilik planı önce kurtarılması gereken süreçleri belirler."],
["يساعد تحليل الأثر على ترتيب الأولويات.","Etki analizi önceliklerin belirlenmesine yardımcı olur."],
["ينبغي اختبار خطط النسخ والاستعادة بانتظام.","Yedekleme ve kurtarma planları düzenli olarak test edilmeli."],
["تقلل السيناريوهات المتنوعة المفاجآت أثناء الأزمات.","Farklı senaryolar krizler sırasında beklenmedik durumları azaltır."]
],[
["«İş sürekliliği» تعني…",["استمرارية الأعمال","توسع الأعمال","تسويق الأعمال"],"استمرارية الأعمال","تعني استمرار الخدمات الأساسية أو استعادتها عند التعطل."],
["«Kritik süreç» تعني…",["عملية حرجة","عملية اختيارية","عملية تسويقية"],"عملية حرجة","هي عملية يؤثر توقفها بشدة في المؤسسة."],
["«Kurtarma süresi» تعني…",["زمن الاستعادة","مدة التدريب","فترة الضمان"],"زمن الاستعادة","يشير إلى الوقت المستهدف لاستعادة الخدمة أو العملية."],
["ما الذي يجعل خطة الاستمرارية قابلة للاعتماد؟",["تحديد المسؤوليات والبدائل واختبارها دورياً","حفظ الخطة دون تدريب","افتراض عدم وقوع الأعطال"],"تحديد المسؤوليات والبدائل واختبارها دورياً","الخطة الفعالة مجربة ومفهومة ومحدثة."]
]),
L(84,"Sağlık sistemleri ve halk sağlığı politikası — النظم الصحية وسياسات الصحة العامة",[
["birinci basamak","رعاية أولية"],["koruyucu sağlık","صحة وقائية"],["sağlık eşitsizliği","عدم مساواة صحية"],["hastalık yükü","عبء المرض"],["sağlık okuryazarlığı","الثقافة الصحية"],["erken tanı","تشخيص مبكر"],["kaynak tahsisi","تخصيص الموارد"],["hizmet sürekliliği","استمرارية الرعاية"]
],[
["تسهم الرعاية الأولية في تنسيق الخدمات الصحية.","Birinci basamak sağlık hizmetlerinin koordinasyonuna katkıda bulunur."],
["تساعد الثقافة الصحية الأفراد على فهم المعلومات الطبية.","Sağlık okuryazarlığı bireylerin tıbbi bilgileri anlamasına yardımcı olur."],
["قد تؤثر الفوارق الاجتماعية في فرص الحصول على الرعاية.","Toplumsal eşitsizlikler sağlık hizmetlerine erişim fırsatlarını etkileyebilir."],
["تحتاج سياسة الصحة العامة إلى بيانات موثوقة وتقييم مستمر.","Halk sağlığı politikası güvenilir veriler ve sürekli değerlendirme gerektirir."]
],[
["«Koruyucu sağlık» تعني…",["صحة وقائية","علاج تخصصي","إدارة المستشفى"],"صحة وقائية","تركز على الوقاية وتقليل عوامل الخطر."],
["«Sağlık okuryazarlığı» تعني…",["الثقافة الصحية","القراءة الأدبية","السجل الطبي"],"الثقافة الصحية","هي القدرة على الوصول للمعلومات الصحية وفهمها واستخدامها."],
["«Hastalık yükü» تعني…",["عبء المرض","تكلفة الدواء فقط","عدد المستشفيات"],"عبء المرض","يعبر عن الأثر الصحي والاجتماعي والاقتصادي للأمراض."],
["ما أساس توزيع الموارد الصحية بعدالة؟",["تقييم الاحتياجات والفجوات والنتائج","توزيع متساوٍ دون النظر للاحتياجات","تفضيل المناطق الأعلى دخلاً فقط"],"تقييم الاحتياجات والفجوات والنتائج","يساعد التقييم على توجيه الموارد إلى الاحتياجات الفعلية."]
]),
L(85,"Finansal piyasalar ve para politikası — الأسواق المالية والسياسة النقدية",[
["para politikası","سياسة نقدية"],["faiz oranı","سعر فائدة"],["enflasyon beklentisi","توقعات التضخم"],["likidite koşulları","ظروف السيولة"],["döviz kuru","سعر الصرف"],["merkez bankası","بنك مركزي"],["finansal istikrar","استقرار مالي"],["kredi kanalı","قناة الائتمان"]
],[
["تؤثر السياسة النقدية في ظروف التمويل والطلب.","Para politikası finansman koşullarını ve talebi etkiler."],
["قد تتغير توقعات التضخم مع تطور البيانات الاقتصادية.","Enflasyon beklentileri ekonomik veriler geliştikçe değişebilir."],
["تؤثر أسعار الفائدة في تكلفة الاقتراض والادخار.","Faiz oranları borçlanma ve tasarruf maliyetini etkiler."],
["يتطلب الاستقرار المالي مراقبة المخاطر النظامية.","Finansal istikrar sistemik risklerin izlenmesini gerektirir."]
],[
["«Likidite koşulları» تعني…",["ظروف السيولة","معدل البطالة","حجم الصادرات"],"ظروف السيولة","تصف سهولة توفر النقد والتمويل في النظام المالي."],
["«Döviz kuru» تعني…",["سعر الصرف","سعر الفائدة","معدل التضخم"],"سعر الصرف","هو سعر عملة مقابل عملة أخرى."],
["«Finansal istikrar» تعني…",["استقرار مالي","نمو سكاني","استقرار وظيفي"],"استقرار مالي","يعني قدرة النظام المالي على أداء وظائفه رغم الصدمات."],
["لماذا تراقب البنوك المركزية توقعات التضخم؟",["لأنها تؤثر في قرارات الأسعار والأجور والإنفاق","لأنها تحدد الطقس","لأنها تلغي الحاجة للبيانات"],"لأنها تؤثر في قرارات الأسعار والأجور والإنفاق","تؤثر التوقعات في السلوك الاقتصادي وقد تؤثر في مسار الأسعار."]
]),
L(86,"Eğitimde kapsayıcılık ve öğrenme analitiği — الشمول في التعليم وتحليلات التعلم",[
["kapsayıcı eğitim","تعليم شامل"],["öğrenme çıktısı","مخرج تعلم"],["biçimlendirici değerlendirme","تقويم تكويني"],["öğrenme analitiği","تحليلات التعلم"],["erişilebilir içerik","محتوى ميسر"],["bireysel farklılık","فروق فردية"],["veri mahremiyeti","خصوصية البيانات"],["öğretim uyarlaması","تكييف التدريس"]
],[
["يراعي التعليم الشامل اختلاف احتياجات المتعلمين.","Kapsayıcı eğitim öğrenenlerin farklı ihtiyaçlarını dikkate alır."],
["يوفر التقويم التكويني معلومات لتحسين التعلم أثناء تقدمه.","Biçimlendirici değerlendirme öğrenme sürecini geliştirmek için bilgi sağlar."],
["ينبغي استخدام تحليلات التعلم مع حماية الخصوصية.","Öğrenme analitiği mahremiyet korunarak kullanılmalı."],
["يساعد المحتوى الميسر على توسيع فرص المشاركة.","Erişilebilir içerik katılım fırsatlarını genişletmeye yardımcı olur."]
],[
["«Öğrenme çıktısı» تعني…",["مخرج تعلم","جدول دراسي","رسوم تعليمية"],"مخرج تعلم","يصف ما يتوقع أن يعرفه المتعلم أو يستطيع أداءه."],
["«Biçimlendirici değerlendirme» تعني…",["تقويم تكويني","امتحان نهائي فقط","تصنيف إداري"],"تقويم تكويني","يقدم تغذية راجعة أثناء التعلم لتوجيه التحسين."],
["«Veri mahremiyeti» تعني…",["خصوصية البيانات","سرعة البيانات","تنسيق البيانات"],"خصوصية البيانات","تتعلق بحماية المعلومات والتحكم في استخدامها."],
["ما الاستخدام المسؤول لتحليلات التعلم؟",["دعم التدريس مع الشفافية وحماية البيانات","مراقبة المتعلم دون علمه","الحكم على القدرات من مؤشر واحد"],"دعم التدريس مع الشفافية وحماية البيانات","تدعم التحليلات القرارات التعليمية ولا تستبدل التقييم المتوازن."]
]),
L(87,"Yapay zekâ yönetişimi ve algoritmik hesap verebilirlik — حوكمة الذكاء الاصطناعي والمساءلة الخوارزمية",[
["algoritmik önyargı","تحيز خوارزمي"],["açıklanabilirlik","قابلية التفسير"],["model denetimi","تدقيق النموذج"],["insan gözetimi","إشراف بشري"],["veri kalitesi","جودة البيانات"],["risk sınıflandırması","تصنيف المخاطر"],["hesap verebilirlik","المساءلة"],["etki testi","اختبار الأثر"]
],[
["قد تعكس الخوارزمية تحيزات موجودة في بيانات التدريب.","Algoritma eğitim verilerindeki önyargıları yansıtabilir."],
["تساعد قابلية التفسير على فهم أسباب المخرجات.","Açıklanabilirlik çıktıların nedenlerini anlamaya yardımcı olur."],
["ينبغي أن يحدد تدقيق النموذج حدوده ومخاطره.","Model denetimi modelin sınırlarını ve risklerini belirlemeli."],
["يظل الإشراف البشري مهماً في القرارات عالية الأثر.","Yüksek etkili kararlarda insan gözetimi önemini korur."]
],[
["«Algoritmik önyargı» تعني…",["تحيز خوارزمي","خطأ مطبعي","تشفير البيانات"],"تحيز خوارزمي","قد تنتج عنه معاملة غير منصفة لفئات مختلفة."],
["«Açıklanabilirlik» تعني…",["قابلية التفسير","سرعة المعالجة","حجم النموذج"],"قابلية التفسير","تساعد على شرح كيفية الوصول إلى نتيجة أو توصية."],
["«İnsan gözetimi» تعني…",["إشراف بشري","تحديث تلقائي","تخزين سحابي"],"إشراف بشري","يضمن وجود مراجعة بشرية مناسبة للقرارات الحساسة."],
["ما النهج المسؤول لنشر نظام ذكاء اصطناعي؟",["اختبار المخاطر ومراقبة الأداء وإتاحة الاعتراض والمراجعة","إطلاقه دون اختبار","اعتبار كل مخرجاته صحيحة"],"اختبار المخاطر ومراقبة الأداء وإتاحة الاعتراض والمراجعة","تتطلب الحوكمة رقابة مستمرة ومساءلة واضحة."]
]),
L(88,"Arabuluculuk ve müzakere teknikleri — الوساطة وتقنيات التفاوض",[
["arabuluculuk","وساطة"],["müzakere alanı","مجال التفاوض"],["ortak çıkar","مصلحة مشتركة"],["çekince","تحفظ"],["uzlaşma metni","وثيقة تسوية"],["aktif dinleme","استماع نشط"],["güven inşası","بناء الثقة"],["tarafsız kolaylaştırıcı","ميسر محايد"]
],[
["يساعد الاستماع النشط على كشف المصالح الأساسية.","Aktif dinleme temel çıkarların ortaya çıkmasına yardımcı olur."],
["ينبغي للميسر المحايد ألا يفرض حلاً على الأطراف.","Tarafsız kolaylaştırıcı taraflara çözüm dayatmamalı."],
["توضح وثيقة التسوية الالتزامات المتفق عليها.","Uzlaşma metni üzerinde anlaşılan yükümlülükleri açıklar."],
["يمكن توسيع مجال التفاوض بالبحث عن مصالح مشتركة.","Ortak çıkarlar aranarak müzakere alanı genişletilebilir."]
],[
["«Arabuluculuk» تعني…",["وساطة","تحكيم رياضي","إعلان"],"وساطة","عملية يساعد فيها طرف محايد الأطراف على التوصل إلى اتفاق."],
["«Aktif dinleme» تعني…",["استماع نشط","مقاطعة الحديث","تكرار الكلمات آلياً"],"استماع نشط","يتطلب الانتباه والتوضيح وإظهار فهم وجهة النظر."],
["«Uzlaşma metni» تعني…",["وثيقة تسوية","تقرير مبيعات","خطة تدريب"],"وثيقة تسوية","توثق ما وافقت عليه الأطراف من شروط."],
["ما الذي يزيد فرص نجاح التفاوض؟",["فهم المصالح وتوضيح الخيارات وصياغة التزامات قابلة للتحقق","التهديد المستمر","إخفاء كل المعلومات ذات الصلة"],"فهم المصالح وتوضيح الخيارات وصياغة التزامات قابلة للتحقق","يستند التفاوض البناء إلى المصالح والوضوح وإمكان التنفيذ."]
]),
L(89,"İklim adaleti ve sürdürülebilir kalkınma — العدالة المناخية والتنمية المستدامة",[
["iklim adaleti","عدالة مناخية"],["kayıp ve zarar","خسائر وأضرار"],["adil geçiş","انتقال عادل"],["kuşaklar arası eşitlik","إنصاف بين الأجيال"],["iklim kırılganlığı","هشاشة مناخية"],["uyum finansmanı","تمويل التكيف"],["karbon yoğunluğu","كثافة كربونية"],["sürdürülebilir geçim","سبل عيش مستدامة"]
],[
["تبحث العدالة المناخية في توزيع الأعباء والمنافع.","İklim adaleti yüklerin ve faydaların dağılımını inceler."],
["يجب أن يراعي الانتقال العادل العمال والمجتمعات المتأثرة.","Adil geçiş çalışanları ve etkilenen toplulukları dikkate almalı."],
["قد تكون المجتمعات الأقل مساهمة أكثر تعرضاً للمخاطر.","Daha az katkıda bulunan topluluklar risklere daha fazla maruz kalabilir."],
["يدعم تمويل التكيف قدرة المجتمعات على الاستعداد.","Uyum finansmanı toplulukların hazırlık kapasitesini destekler."]
],[
["«Adil geçiş» تعني…",["انتقال عادل","انتقال جغرافي","انتقال رقمي"],"انتقال عادل","يراعي الآثار الاجتماعية والاقتصادية للتحول إلى اقتصاد منخفض الانبعاثات."],
["«Kuşaklar arası eşitlik» تعني…",["إنصاف بين الأجيال","مساواة الشركات","توازن السوق"],"إنصاف بين الأجيال","يراعي حقوق واحتياجات الأجيال الحالية والمستقبلية."],
["«Karbon yoğunluğu» تعني…",["كثافة كربونية","جودة الهواء","درجة الحرارة"],"كثافة كربونية","تقيس الانبعاثات نسبة إلى وحدة نشاط أو إنتاج."],
["ما المبدأ الذي يعكس العدالة المناخية؟",["توزيع المسؤوليات والدعم مع مراعاة القدرة والتعرض","تحميل الفئات الأضعف كل التكاليف","تجاهل الآثار الاجتماعية"],"توزيع المسؤوليات والدعم مع مراعاة القدرة والتعرض","تربط العدالة بين المسؤولية والقدرة والاحتياج."]
]),
L(90,"B2 bütünleşik görev: çok paydaşlı müzakere ve uzlaşma — مهمة B2 المتكاملة: تفاوض وتسوية متعددة الأطراف",[
["çok paydaşlı süreç","عملية متعددة الأطراف"],["müzakere gündemi","جدول أعمال التفاوض"],["ortak zemin","أرضية مشتركة"],["öncelik sıralaması","ترتيب الأولويات"],["uzlaşma seçeneği","خيار تسوية"],["uygulama taahhüdü","التزام بالتنفيذ"],["anlaşmazlık noktası","نقطة خلاف"],["izleme ölçütü","معيار متابعة"]
],[
["بدأ الاجتماع بتحديد نقاط الاتفاق والخلاف.","Toplantı uzlaşılan ve ayrışılan noktaların belirlenmesiyle başladı."],
["رتبت الأطراف أولوياتها قبل مناقشة البدائل.","Taraflar seçenekleri tartışmadan önce önceliklerini sıraladı."],
["تضمنت التسوية التزامات محددة ومواعيد واضحة.","Uzlaşma belirli taahhütler ve açık tarihler içerdi."],
["تساعد معايير المتابعة على قياس تنفيذ الاتفاق.","İzleme ölçütleri anlaşmanın uygulanmasını ölçmeye yardımcı olur."]
],[
["«Ortak zemin» تعني…",["أرضية مشتركة","خلاف نهائي","شرط جزائي"],"أرضية مشتركة","تشير إلى نقاط يمكن للأطراف البناء عليها."],
["«Anlaşmazlık noktası» تعني…",["نقطة خلاف","نقطة اتصال","نقطة بيع"],"نقطة خلاف","هي مسألة تختلف الأطراف حولها."],
["«Uygulama taahhüdü» تعني…",["التزام بالتنفيذ","إعلان نوايا فقط","تقرير ختامي"],"التزام بالتنفيذ","يحدد ما وافق الطرف على القيام به عملياً."],
["ما المخرج الأفضل لمفاوضات متعددة الأطراف؟",["اتفاق واضح بالمسؤوليات والمواعيد وآلية المتابعة","بيان عام دون التزامات","تجاهل نقاط الخلاف"],"اتفاق واضح بالمسؤوليات والمواعيد وآلية المتابعة","يحول الاتفاق القابل للقياس التفاهم إلى خطوات عملية."]
]),

L(91,"Ticaret politikası ve küresel değer zincirleri — السياسة التجارية وسلاسل القيمة العالمية",[
["ticaret politikası","سياسة تجارية"],["gümrük tarifesi","تعرفة جمركية"],["menşe kuralı","قاعدة المنشأ"],["ticaret engeli","حاجز تجاري"],["değer zinciri","سلسلة قيمة"],["ihracat teşviki","حافز تصدير"],["pazar çeşitlendirmesi","تنويع الأسواق"],["ticaret dengesi","ميزان تجاري"]
],[
["قد تؤثر التعرفة الجمركية في تكلفة السلع المستوردة.","Gümrük tarifesi ithal malların maliyetini etkileyebilir."],
["تحدد قواعد المنشأ البلد الذي تُنسب إليه السلعة.","Menşe kuralları bir ürünün hangi ülkeye ait sayılacağını belirler."],
["يساعد تنويع الأسواق على تقليل الاعتماد على وجهة واحدة.","Pazar çeşitlendirmesi tek bir pazara bağımlılığı azaltmaya yardımcı olur."],
["تربط سلاسل القيمة مراحل الإنتاج في بلدان مختلفة.","Değer zincirleri farklı ülkelerdeki üretim aşamalarını birbirine bağlar."]
],[
["«Gümrük tarifesi» تعني…",["تعرفة جمركية","ضريبة دخل","رسوم تعليمية"],"تعرفة جمركية","هي رسم يفرض على سلع تعبر الحدود وفق القواعد المعمول بها."],
["«Menşe kuralı» تعني…",["قاعدة المنشأ","قاعدة التسعير","قاعدة التوظيف"],"قاعدة المنشأ","تحدد المعايير التي يُحدد على أساسها منشأ المنتج."],
["«Ticaret dengesi» تعني…",["ميزان تجاري","ميزان مدفوعات شخصي","ميزان إنتاج"],"ميزان تجاري","يقارن قيمة الصادرات والواردات خلال فترة محددة."],
["لماذا تنوع الشركات أسواق التصدير؟",["لتقليل مخاطر الاعتماد على سوق واحد","لإلغاء الحاجة إلى الجودة","لزيادة الحواجز التجارية"],"لتقليل مخاطر الاعتماد على سوق واحد","يساعد التنويع على توزيع المخاطر التجارية."]
]),
L(92,"Demografik dönüşüm ve yaşlanan toplumlar — التحول الديموغرافي والمجتمعات المتقدمة في العمر",[
["demografik dönüşüm","تحول ديموغرافي"],["yaş bağımlılık oranı","معدل الإعالة العمرية"],["doğurganlık oranı","معدل الخصوبة"],["yaşam beklentisi","متوسط العمر المتوقع"],["aktif yaşlanma","الشيخوخة النشطة"],["bakım ekonomisi","اقتصاد الرعاية"],["kuşaklar arası dayanışma","التضامن بين الأجيال"],["nüfus projeksiyonu","إسقاط سكاني"]
],[
["قد يغير انخفاض الخصوبة هيكل القوى العاملة مستقبلاً.","Doğurganlığın azalması gelecekte iş gücünün yapısını değiştirebilir."],
["يتطلب ارتفاع متوسط العمر المتوقع تطوير خدمات الرعاية.","Yaşam beklentisinin artması bakım hizmetlerinin geliştirilmesini gerektirir."],
["تدعم الشيخوخة النشطة مشاركة كبار السن في المجتمع.","Aktif yaşlanma yaşlıların toplumsal katılımını destekler."],
["تساعد الإسقاطات السكانية على التخطيط للخدمات العامة.","Nüfus projeksiyonları kamu hizmetlerinin planlanmasına yardımcı olur."]
],[
["«Yaşam beklentisi» تعني…",["متوسط العمر المتوقع","معدل التوظيف","العمر المدرسي"],"متوسط العمر المتوقع","هو تقدير لمتوسط السنوات التي يُتوقع أن يعيشها الفرد."],
["«Bakım ekonomisi» تعني…",["اقتصاد الرعاية","اقتصاد التصدير","اقتصاد السياحة"],"اقتصاد الرعاية","يشمل الأنشطة والخدمات المرتبطة بتقديم الرعاية."],
["«Aktif yaşlanma» تعني…",["الشيخوخة النشطة","التقاعد المبكر","النمو السكاني"],"الشيخوخة النشطة","تشجع المشاركة والصحة والأمان مع التقدم في العمر."],
["ما الاستجابة المناسبة للتحول الديموغرافي؟",["تخطيط خدمات الرعاية والعمل والحماية الاجتماعية","تجاهل تغير التركيبة السكانية","الاعتماد على توقع واحد غير محدث"],"تخطيط خدمات الرعاية والعمل والحماية الاجتماعية","تحتاج السياسات إلى بيانات محدثة واستجابة متعددة القطاعات."]
]),
L(93,"Gıda sistemleri ve beslenme güvenliği — النظم الغذائية والأمن التغذوي",[
["beslenme güvenliği","أمن تغذوي"],["gıda sistemi","نظام غذائي"],["mikro besin","مغذٍ دقيق"],["gıda erişilebilirliği","إمكانية الحصول على الغذاء"],["tedarik şoku","صدمة إمداد"],["beslenme çeşitliliği","تنوع غذائي"],["gıda kaybı","فقد غذائي"],["dayanıklı tarım","زراعة مرنة"]
],[
["يتطلب الأمن التغذوي غذاءً كافياً ومتنوعاً وآمناً.","Beslenme güvenliği yeterli, çeşitli ve güvenli gıda gerektirir."],
["قد تؤثر صدمات الإمداد في أسعار الغذاء وتوفره.","Tedarik şokları gıda fiyatlarını ve bulunabilirliğini etkileyebilir."],
["يساعد تقليل الفقد الغذائي على تحسين كفاءة النظام.","Gıda kaybının azaltılması sistemin verimliliğini artırmaya yardımcı olur."],
["تدعم الزراعة المرنة قدرة المنتجين على مواجهة الصدمات.","Dayanıklı tarım üreticilerin şoklarla başa çıkma kapasitesini destekler."]
],[
["«Beslenme güvenliği» تعني…",["أمن تغذوي","أمن صناعي","أمن معلوماتي"],"أمن تغذوي","يرتبط بالحصول المستمر على غذاء كافٍ ومغذٍ وآمن."],
["«Mikro besin» تعني…",["مغذٍ دقيق","مادة حافظة","مكوّن صناعي"],"مغذٍ دقيق","يشمل الفيتامينات والمعادن اللازمة بكميات صغيرة."],
["«Gıda kaybı» تعني…",["فقد غذائي","زيادة إنتاج","تخزين آمن"],"فقد غذائي","يشير إلى انخفاض كمية الغذاء أو جودته خلال مراحل السلسلة."],
["ما التدخل الذي يعزز مرونة النظام الغذائي؟",["تنويع الإنتاج وتحسين التخزين وسلاسل الإمداد","الاعتماد على محصول واحد","إهمال الفاقد بعد الحصاد"],"تنويع الإنتاج وتحسين التخزين وسلاسل الإمداد","تقلل هذه التدخلات التعرض للصدمات وتحسن توفر الغذاء."]
]),
L(94,"Kamu bütçesi ve mali hesap verebilirlik — الموازنة العامة والمساءلة المالية",[
["kamu bütçesi","موازنة عامة"],["bütçe açığı","عجز الموازنة"],["kamu harcaması","إنفاق عام"],["mali disiplin","انضباط مالي"],["performans bütçelemesi","موازنة قائمة على الأداء"],["denetim raporu","تقرير تدقيق"],["şeffaf ihale","مناقصة شفافة"],["mali risk","مخاطر مالية"]
],[
["ينبغي ربط الإنفاق العام بأهداف قابلة للقياس.","Kamu harcamaları ölçülebilir hedeflerle ilişkilendirilmeli."],
["قد يتطلب عجز الموازنة مراجعة الإيرادات والنفقات.","Bütçe açığı gelirlerin ve giderlerin gözden geçirilmesini gerektirebilir."],
["تعزز المناقصات الشفافة الثقة في إدارة الأموال العامة.","Şeffaf ihaleler kamu kaynaklarının yönetimine duyulan güveni artırır."],
["يساعد تقرير التدقيق على تحديد أوجه القصور.","Denetim raporu eksikliklerin belirlenmesine yardımcı olur."]
],[
["«Bütçe açığı» تعني…",["عجز الموازنة","فائض تجاري","زيادة الرواتب"],"عجز الموازنة","يحدث عندما تتجاوز النفقات الإيرادات خلال فترة محددة."],
["«Mali disiplin» تعني…",["انضباط مالي","نمو سكاني","تخطيط حضري"],"انضباط مالي","يعني إدارة الموارد والالتزامات ضمن إطار مالي مسؤول."],
["«Performans bütçelemesi» تعني…",["موازنة قائمة على الأداء","موازنة عشوائية","موازنة نقدية فقط"],"موازنة قائمة على الأداء","تربط الموارد بالنتائج والأهداف المحددة."],
["كيف تتحقق المساءلة المالية؟",["نشر المعلومات والتدقيق وربط الإنفاق بالنتائج","إخفاء العقود","غياب مؤشرات الأداء"],"نشر المعلومات والتدقيق وربط الإنفاق بالنتائج","تتطلب المساءلة شفافية ورقابة وبيانات قابلة للفحص."]
]),
L(95,"Telif hakları ve yaratıcı endüstriler — حقوق النشر والصناعات الإبداعية",[
["telif hakkı","حق نشر"],["lisans sözleşmesi","اتفاقية ترخيص"],["fikri mülkiyet","ملكية فكرية"],["adil kullanım","استخدام عادل"],["eser sahibi","صاحب العمل الإبداعي"],["telif geliri","دخل حقوق النشر"],["atıf yükümlülüğü","واجب الإسناد"],["yaratıcı ekonomi","اقتصاد إبداعي"]
],[
["يحمي حق النشر المصالح القانونية لصاحب العمل وفق القانون.","Telif hakkı eser sahibinin hukuki menfaatlerini mevzuata göre korur."],
["تحدد اتفاقية الترخيص نطاق الاستخدام المسموح.","Lisans sözleşmesi izin verilen kullanımın kapsamını belirler."],
["ينبغي إسناد العمل إلى صاحبه عند الاقتضاء.","Gerektiğinde eser sahibine atıf yapılmalı."],
["تسهم الصناعات الإبداعية في تنويع الاقتصاد.","Yaratıcı endüstriler ekonominin çeşitlenmesine katkıda bulunur."]
],[
["«Fikri mülkiyet» تعني…",["ملكية فكرية","ملكية عقارية","ملكية نقدية"],"ملكية فكرية","تشمل الحقوق المرتبطة بالإبداعات والابتكارات."],
["«Lisans sözleşmesi» تعني…",["اتفاقية ترخيص","اتفاقية توظيف","اتفاقية توريد"],"اتفاقية ترخيص","تحدد الشروط التي يسمح بموجبها باستخدام عمل أو حق."],
["«Atıf yükümlülüğü» تعني…",["واجب الإسناد","واجب الدفع النقدي دائماً","واجب الحذف"],"واجب الإسناد","يعني ذكر المصدر أو صاحب العمل وفق المتطلبات ذات الصلة."],
["ما التصرف المسؤول عند استخدام عمل محمي؟",["التحقق من الترخيص وشروط الاستخدام والإسناد","افتراض أن كل محتوى متاح مجاناً","حذف اسم صاحبه"],"التحقق من الترخيص وشروط الاستخدام والإسناد","يختلف الاستخدام المسموح حسب القانون والترخيص والسياق."]
]),
L(96,"Veri analizi ve istatistiksel çıkarım — تحليل البيانات والاستدلال الإحصائي",[
["örneklem yanlılığı","تحيز العينة"],["güven aralığı","فترة ثقة"],["istatistiksel anlamlılık","دلالة إحصائية"],["nedensellik","علاقة سببية"],["korelasyon","ارتباط"],["uç değer","قيمة متطرفة"],["hipotez testi","اختبار فرضية"],["belirsizlik ölçümü","قياس عدم اليقين"]
],[
["لا يثبت الارتباط وحده وجود علاقة سببية.","Korelasyon tek başına nedenselliği kanıtlamaz."],
["قد تؤدي عينة متحيزة إلى استنتاجات غير ممثلة.","Yanlı bir örneklem temsil gücü düşük sonuçlara yol açabilir."],
["تعبر فترة الثقة عن عدم اليقين في التقدير وفق المنهج المستخدم.","Güven aralığı kullanılan yönteme göre tahmindeki belirsizliği ifade eder."],
["ينبغي تفسير الدلالة الإحصائية ضمن أهمية النتيجة العملية.","İstatistiksel anlamlılık pratik önemle birlikte yorumlanmalı."]
],[
["«Korelasyon» تعني…",["ارتباط","سببية مؤكدة","متوسط حسابي"],"ارتباط","يقيس علاقة إحصائية بين متغيرات دون إثبات السبب."],
["«Örneklem yanlılığı» تعني…",["تحيز العينة","خطأ مطبعي","توزيع طبيعي"],"تحيز العينة","ينشأ عندما لا تمثل العينة المجتمع المستهدف بصورة مناسبة."],
["«Uç değer» تعني…",["قيمة متطرفة","قيمة وسطية","قيمة مفقودة"],"قيمة متطرفة","هي قيمة تختلف بوضوح عن بقية المشاهدات."],
["ما الممارسة الصحيحة عند عرض نتيجة إحصائية؟",["ذكر المنهج والقيود وحجم الأثر وعدم اليقين","اعتبار الارتباط دليلاً قاطعاً على السببية","إخفاء حجم العينة"],"ذكر المنهج والقيود وحجم الأثر وعدم اليقين","التفسير المسؤول لا يبالغ في قوة ما تدعمه البيانات."]
]),
L(97,"İş hukuku ve çalışma ilişkileri — قانون العمل وعلاقات العمل",[
["iş sözleşmesi","عقد عمل"],["toplu pazarlık","مفاوضة جماعية"],["çalışma koşulu","ظروف العمل"],["iş sağlığı ve güvenliği","الصحة والسلامة المهنية"],["eşit muamele","معاملة متساوية"],["sendikal temsil","تمثيل نقابي"],["ücret şeffaflığı","شفافية الأجور"],["uyuşmazlık prosedürü","إجراء تسوية النزاع"]
],[
["ينبغي أن تكون شروط العمل واضحة ومفهومة للطرفين.","Çalışma koşulları her iki taraf için açık ve anlaşılır olmalı."],
["تتيح المفاوضة الجماعية مناقشة المصالح المشتركة.","Toplu pazarlık ortak çıkarların görüşülmesini sağlar."],
["تتطلب السلامة المهنية تقييم المخاطر والوقاية منها.","İş sağlığı ve güvenliği risklerin değerlendirilmesini ve önlenmesini gerektirir."],
["يجب معالجة النزاعات وفق الإجراءات والقواعد المنطبقة.","Uyuşmazlıklar geçerli usul ve kurallara göre ele alınmalı."]
],[
["«Toplu pazarlık» تعني…",["مفاوضة جماعية","تفاوض فردي","تقييم أداء"],"مفاوضة جماعية","تتم بين ممثلي العمال وأصحاب العمل حول شروط العمل."],
["«Eşit muamele» تعني…",["معاملة متساوية","معاملة تفضيلية","إجراء تأديبي"],"معاملة متساوية","تعني تطبيق المعايير بعدالة دون تمييز غير مشروع."],
["«İş sağlığı ve güvenliği» تعني…",["الصحة والسلامة المهنية","التأمين الصحي الخاص","الإدارة المالية"],"الصحة والسلامة المهنية","تهدف إلى الوقاية من المخاطر والإصابات في مكان العمل."],
["ما الممارسة الجيدة في علاقات العمل؟",["وضوح الشروط وقنوات الحوار وإجراءات عادلة","تغيير الشروط دون إبلاغ","تجاهل مخاطر السلامة"],"وضوح الشروط وقنوات الحوار وإجراءات عادلة","تدعم الشفافية والإجراءات المنصفة علاقات عمل مستقرة."]
]),
L(98,"Kamu politikası tasarımı ve uygulama değerlendirmesi — تصميم السياسات العامة وتقييم التنفيذ",[
["politika tasarımı","تصميم السياسات"],["uygulama açığı","فجوة التنفيذ"],["hedef grup","الفئة المستهدفة"],["mantıksal çerçeve","إطار منطقي"],["çıktı göstergesi","مؤشر مخرجات"],["sonuç göstergesi","مؤشر نتائج"],["politika uyarlaması","تكييف السياسة"],["bağımsız değerlendirme","تقييم مستقل"]
],[
["ينبغي أن يحدد تصميم السياسة المشكلة والفئة المستهدفة بوضوح.","Politika tasarımı sorunu ve hedef grubu açıkça belirlemeli."],
["قد تنشأ فجوة التنفيذ بسبب نقص الموارد أو التنسيق.","Uygulama açığı kaynak veya koordinasyon eksikliğinden doğabilir."],
["يميز الإطار المنطقي بين الأنشطة والمخرجات والنتائج.","Mantıksal çerçeve faaliyetleri, çıktıları ve sonuçları birbirinden ayırır."],
["يساعد التقييم المستقل على مراجعة الافتراضات والأثر.","Bağımsız değerlendirme varsayımların ve etkinin gözden geçirilmesine yardımcı olur."]
],[
["«Uygulama açığı» تعني…",["فجوة التنفيذ","فجوة سعرية","فجوة معرفية فردية"],"فجوة التنفيذ","هي الفرق بين التصميم وما تحقق فعلياً على أرض الواقع."],
["«Hedef grup» تعني…",["الفئة المستهدفة","فريق الإدارة","الموردون"],"الفئة المستهدفة","هي المجموعة التي صممت السياسة أو الخدمة من أجلها."],
["«Bağımsız değerlendirme» تعني…",["تقييم مستقل","تقييم ذاتي فقط","تقييم تسويقي"],"تقييم مستقل","يقلل تضارب المصالح ويضيف منظوراً خارجياً."],
["كيف تُحسن سياسة عامة أثناء التنفيذ؟",["متابعة المؤشرات وجمع الملاحظات وتعديل التدخل بناءً على الأدلة","التمسك بالخطة رغم ظهور نتائج سلبية","قياس الأنشطة فقط"],"متابعة المؤشرات وجمع الملاحظات وتعديل التدخل بناءً على الأدلة","تسمح المتابعة بالتعلم والتصحيح بدلاً من افتراض نجاح التصميم."]
]),
L(99,"Akademik ve mesleki sunum: ikna edici argüman kurma — العرض الأكاديمي والمهني وبناء حجة مقنعة",[
["ana sav","أطروحة رئيسية"],["karşı sav","حجة مضادة"],["kanıt zinciri","سلسلة أدلة"],["geçiş ifadesi","عبارة انتقالية"],["dinleyici profili","ملف الجمهور"],["görsel hiyerarşi","تسلسل بصري"],["soru-cevap oturumu","جلسة أسئلة وأجوبة"],["ikna edici anlatım","عرض إقناعي"]
],[
["تبدأ الحجة المقنعة بأطروحة محددة وأدلة ذات صلة.","İkna edici bir argüman açık bir ana sav ve ilgili kanıtlarla başlar."],
["ينبغي عرض الحجة المضادة والرد عليها بإنصاف.","Karşı sav adil biçimde sunulmalı ve yanıtlanmalı."],
["تساعد العبارات الانتقالية على ترابط العرض.","Geçiş ifadeleri sunumun tutarlılığını artırır."],
["يجب تكييف مستوى التفاصيل مع ملف الجمهور.","Ayrıntı düzeyi dinleyici profiline göre uyarlanmalı."]
],[
["«Ana sav» تعني…",["أطروحة رئيسية","مثال جانبي","عنوان فرعي"],"أطروحة رئيسية","هي الفكرة المركزية التي يسعى المتحدث إلى دعمها."],
["«Karşı sav» تعني…",["حجة مضادة","نتيجة نهائية","مقدمة عامة"],"حجة مضادة","تعرض وجهة نظر مختلفة ينبغي التعامل معها بالحجة."],
["«Görsel hiyerarşi» تعني…",["تسلسل بصري","ترتيب زمني","تحليل مالي"],"تسلسل بصري","ينظم العناصر المرئية بحسب أهميتها لتسهيل الفهم."],
["ما البنية الأقوى لعرض إقناعي؟",["أطروحة وأدلة وحجة مضادة ورد وخلاصة","شرائح كثيرة بلا تسلسل","نتائج بلا مصادر"],"أطروحة وأدلة وحجة مضادة ورد وخلاصة","تجعل البنية الواضحة الحجة قابلة للفهم والنقاش."]
]),
L(100,"B2 bitirme görevi: bütünleşik analiz ve savunma — المهمة الختامية B2: تحليل متكامل والدفاع عن الرأي",[
["bütünleşik değerlendirme","تقييم متكامل"],["kaynak sentezi","تركيب المصادر"],["eleştirel tutum","موقف نقدي"],["tutarlı gerekçe","مبرر متسق"],["karşılaştırmalı analiz","تحليل مقارن"],["sınırlılık beyanı","بيان القيود"],["sonuç bildirimi","عرض الاستنتاجات"],["öz değerlendirme","تقييم ذاتي"]
],[
["جمع التقرير مصادر متعددة وقارن مدى موثوقيتها.","Rapor farklı kaynakları bir araya getirdi ve güvenilirliklerini karşılaştırdı."],
["عرضت الباحثة القيود قبل صياغة الاستنتاج النهائي.","Araştırmacı nihai sonucu oluşturmadan önce sınırlılıkları açıkladı."],
["دافع المتحدث عن موقفه بمبررات متسقة وأدلة مناسبة.","Konuşmacı görüşünü tutarlı gerekçeler ve uygun kanıtlarla savundu."],
["ساعد التقييم الذاتي على تحديد أهداف التعلم التالية.","Öz değerlendirme sonraki öğrenme hedeflerinin belirlenmesine yardımcı oldu."]
],[
["«Kaynak sentezi» تعني…",["تركيب المصادر","نسخ المصادر","حذف المراجع"],"تركيب المصادر","يجمع الأفكار من مصادر متعددة في تحليل مترابط."],
["«Sınırlılık beyanı» تعني…",["بيان القيود","إعلان النتيجة","طلب التمويل"],"بيان القيود","يوضح ما لا تستطيع الدراسة أو الحجة إثباته."],
["«Karşılaştırmalı analiz» تعني…",["تحليل مقارن","تحليل لغوي فقط","تقرير وصفي"],"تحليل مقارن","يقارن بين حالات أو بدائل وفق معايير واضحة."],
["ما الذي يميز أداء B2 المتكامل؟",["تحليل مصادر متعددة وبناء حجة مترابطة ومناقشة القيود","استخدام مفردات منفصلة دون سياق","تكرار الرأي دون أدلة"],"تحليل مصادر متعددة وبناء حجة مترابطة ومناقشة القيود","يجمع المستوى بين الفهم والتحليل والتعبير المستقل والدفاع عن الرأي."]
]),
);
})();
