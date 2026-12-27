(function () {
'use strict';
/* LUGHAT GLOBAL — Kiswahili A1 draft lessons 011–020. Not yet published. */
window.LESSONS_A1 = window.LESSONS_A1 || [];
const L = (n,t,w,s,c) => ({id:'sw-a1-'+String(n).padStart(3,'0'),t,w,s,c});
window.LESSONS_A1.push(
L(11,'Usafiri na safari — المواصلات والسفر',[
['basi','حافلة'],['gari','سيارة'],['treni','قطار'],['ndege','طائرة'],['kituo','محطة'],['tiketi','تذكرة'],['safari','رحلة'],['kuondoka','المغادرة']
],[
['أذهب إلى السوق بالحافلة.','Ninaenda sokoni kwa basi.'],['أين محطة القطار؟','Kituo cha treni kiko wapi?'],['أريد تذكرة واحدة.','Ninataka tiketi moja.'],['تغادر الطائرة اليوم.','Ndege inaondoka leo.']
],[
['«Basi» تعني…',['حافلة','قطار','سيارة'],'حافلة','Basi هي الحافلة.'],
['«Tiketi» تعني…',['تذكرة','محطة','رحلة'],'تذكرة','Tiketi هي تذكرة السفر أو الدخول.'],
['كيف تسأل عن محطة القطار؟',['Kituo cha treni kiko wapi?','Ndege iko wapi?','Una jina gani?'],'Kituo cha treni kiko wapi?','Kiko wapi تعني أين يوجد، وkituo cha treni محطة القطار.'],
['«Kuondoka» تعني…',['المغادرة','الوصول','الجلوس'],'المغادرة','Kuondoka هو فعل المغادرة أو الانطلاق.']
]),
L(12,'Ununuzi na bei — التسوق والأسعار',[
['kununua','الشراء'],['kuuza','البيع'],['bei','سعر'],['pesa','مال'],['ghali','غالٍ'],['rahisi','رخيص / سهل بحسب السياق'],['duka','متجر'],['kiasi','كمية / مقدار']
],[
['كم سعر هذا؟','Hii ni bei gani?'],['هذا غالٍ جداً.','Hii ni ghali sana.'],['أريد شراء الخبز.','Ninataka kununua mkate.'],['لدي مال قليل.','Nina pesa kidogo.']
],[
['«Bei» تعني…',['سعر','متجر','مال'],'سعر','Bei هي السعر أو الثمن.'],
['«Kununua» تعني…',['الشراء','البيع','الدفع'],'الشراء','Kununua هو فعل الشراء.'],
['«Ghali sana» تعني…',['غالٍ جداً','رخيص جداً','قريب جداً'],'غالٍ جداً','Ghali تعني غالٍ وsana تعني جداً.'],
['أي عبارة تسأل عن السعر؟',['Hii ni bei gani?','Unatoka wapi?','Unaenda lini?'],'Hii ni bei gani?','Bei gani تعني أي سعر أو كم الثمن.']
]),
L(13,'Rangi na sifa — الألوان والصفات',[
['rangi','لون'],['nyekundu','أحمر'],['nyeupe','أبيض'],['nyeusi','أسود'],['kubwa','كبير'],['dogo','صغير'],['zuri','جميل (مؤنث/فئة توافقية)'],['safi','نظيف']
],[
['السيارة حمراء.','Gari ni jekundu.'],['الكتاب أبيض.','Kitabu ni cheupe.'],['المنزل كبير.','Nyumba ni kubwa.'],['الغرفة نظيفة.','Chumba ni safi.']
],[
['«Rangi» تعني…',['لون','حجم','سعر'],'لون','Rangi تعني اللون.'],
['ما معنى «nyeupe»؟',['أبيض','أسود','أحمر'],'أبيض','Nyeupe صفة اللون الأبيض، ويتغير شكل الصفة أحياناً حسب فئة الاسم.'],
['أي جملة تعني «المنزل كبير»؟',['Nyumba ni kubwa','Nyumba ni dogo','Gari ni jekundu'],'Nyumba ni kubwa','Kubwa تعني كبير، وتستخدم مع nyumba في هذا المثال.'],
['«Safi» تعني…',['نظيف','غالٍ','بعيد'],'نظيف','Safi تعني نظيف أو مرتب بحسب السياق.']
]),
L(14,'Hali ya hewa — الطقس',[
['hali ya hewa','الطقس'],['jua','شمس'],['mvua','مطر'],['upepo','رياح'],['baridi','برد'],['joto','حرارة'],['mawingu','غيوم'],['kunyesha','أن تمطر']
],[
['الطقس حار اليوم.','Hali ya hewa ni ya joto leo.'],['تمطر الآن.','Mvua inanyesha sasa.'],['الشمس مشرقة.','Jua linawaka.'],['الجو بارد في الصباح.','Hali ya hewa ni baridi asubuhi.']
],[
['«Mvua» تعني…',['مطر','شمس','رياح'],'مطر','Mvua هي المطر.'],
['«Baridi» تعني…',['بارد','حار','مشرق'],'بارد','Baridi تعني بارد أو البرودة.'],
['«Upepo» هو…',['الرياح','الغيوم','الشمس'],'الرياح','Upepo يعني الرياح.'],
['أي جملة تعني «تمطر الآن»؟',['Mvua inanyesha sasa','Jua linawaka','Ninaenda sokoni'],'Mvua inanyesha sasa','Inanyesha تعني تمطر، وsasa تعني الآن.']
]),
L(15,'Maswali na majibu — الأسئلة والإجابات والنفي',[
['nani','مَن'],['nini','ماذا'],['lini','متى'],['kwa nini','لماذا'],['ndiyo','نعم'],['hapana','لا'],['si','ليس / لا (نفي اسمي)'],['sielewi','لا أفهم']
],[
['من هذا؟','Huyu ni nani?'],['ماذا تريد؟','Unataka nini?'],['لا أفهم السؤال.','Sielewi swali.'],['هل أنت طالب؟ لا.','Je, wewe ni mwanafunzi? Hapana.']
],[
['«Nani» تسأل عن…',['شخص','مكان','وقت'],'شخص','Nani تعني مَن.'],
['«Lini» تعني…',['متى','ماذا','أين'],'متى','Lini تستخدم للسؤال عن الزمن.'],
['«Sielewi» تعني…',['لا أفهم','أنا أعرف','أنا أريد'],'لا أفهم','Sielewi تعني لا أفهم.'],
['«Hapana» تعني…',['لا','نعم','شكراً'],'لا','Hapana هي إجابة النفي أو الرفض.']
]),
L(16,'Watu na familia za maneno — أسماء الأشخاص وفئة M/WA',[
['mtu','شخص'],['watu','أشخاص'],['mtoto','طفل'],['watoto','أطفال'],['mwanafunzi','طالب / طالبة'],['wanafunzi','طلاب'],['mgeni','ضيف'],['wageni','ضيوف']
],[
['هذا الشخص معلم.','Mtu huyu ni mwalimu.'],['هؤلاء أشخاص طيبون.','Watu hawa ni wema.'],['الطفل يقرأ.','Mtoto anasoma.'],['الأطفال يلعبون.','Watoto wanacheza.']
],[
['ما جمع «mtu»؟',['watu','mitu','vitu'],'watu','Mtu من فئة M/WA وجمعه غير منتظم ظاهرياً: watu.'],
['«Wanafunzi» تعني…',['طلاب','طالب واحد','مدرسة'],'طلاب','Wanafunzi جمع mwanafunzi.'],
['أي بادئة فعل تظهر غالباً مع «watoto» في الحاضر؟',['wa-','ki-','u-'],'wa-','في الجملة Watoto wanacheza، تتوافق wa- مع الفاعل الجمع من فئة الأشخاص.'],
['«Mgeni» تعني…',['ضيف','طفل','معلم'],'ضيف','Mgeni هو ضيف أو زائر، وجمعه wageni.']
]),
L(17,'Miti na vitu vya asili — الأشجار والطبيعة وفئة M/MI',[
['mti','شجرة'],['miti','أشجار'],['mto','نهر'],['mito','أنهار'],['mlima','جبل'],['milima','جبال'],['mji','مدينة'],['miji','مدن']
],[
['الشجرة طويلة.','Mti ni mrefu.'],['الأشجار خضراء.','Miti ni mirefu.'],['النهر كبير.','Mto ni mkubwa.'],['هذه مدينة جميلة.','Huu ni mji mzuri.']
],[
['ما جمع «mti»؟',['miti','watu','miji'],'miti','Mti من فئة M/MI وجمعه miti.'],
['«Milima» تعني…',['جبال','أنهار','مدن'],'جبال','Milima جمع mlima.'],
['أي زوج ينتمي إلى فئة M/MI؟',['mto / mito','mtu / watu','kitabu / vitabu'],'mto / mito','Mto مفرد وmito جمع في فئة M/MI.'],
['«Miji» تعني…',['مدن','جبل واحد','شجرة واحدة'],'مدن','Miji هو جمع mji، أي مدن.']
]),
L(18,'Matunda na vitu vya kundi JI/MA — الفواكه وفئة JI/MA',[
['tunda','ثمرة'],['matunda','ثمار'],['jicho','عين'],['macho','عيون'],['jino','سن'],['meno','أسنان'],['yai','بيضة'],['mayai','بيض']
],[
['هذه ثمرة.','Hili ni tunda.'],['هذه ثمار طازجة.','Haya ni matunda mabichi.'],['عيني تؤلمني.','Jicho langu linauma.'],['البيض على الطاولة.','Mayai yako juu ya meza.']
],[
['ما جمع «tunda»؟',['matunda','vitunda','watunda'],'matunda','Tunda تجمع إلى matunda ضمن نمط JI/MA.'],
['«Macho» تعني…',['عيون','أسنان','ثمار'],'عيون','Macho هي جمع jicho، أي عين.'],
['ما جمع «jino»؟',['meno','majino','vijino'],'meno','Jino تجمع إلى meno.'],
['«Mayai» تعني…',['بيض','عين','فاكهة'],'بيض','Mayai هي جمع yai، أي بيض.']
]),
L(19,'Viti na vitu vya KI/VI — الأشياء وفئة KI/VI',[
['kiti','كرسي'],['viti','كراسٍ'],['kisu','سكين'],['visu','سكاكين'],['kiatu','حذاء'],['viatu','أحذية'],['kikombe','كوب'],['vikombe','أكواب']
],[
['هذا كرسي.','Hiki ni kiti.'],['هذه كراسٍ.','Hivi ni viti.'],['حذائي جديد.','Kiatu changu ni kipya.'],['الأكواب نظيفة.','Vikombe ni safi.']
],[
['ما جمع «kiti»؟',['viti','miti','watu'],'viti','Kiti من فئة KI/VI وجمعه viti.'],
['«Viatu» تعني…',['أحذية','كوب','سكين'],'أحذية','Viatu جمع kiatu.'],
['أي زوج صحيح لفئة KI/VI؟',['kikombe / vikombe','mtoto / watoto','jicho / macho'],'kikombe / vikombe','Kikombe مفرد وvikombe جمع في فئة KI/VI.'],
['«Kisu» تعني…',['سكين','كرسي','حذاء'],'سكين','Kisu تعني سكين، وجمعها visu.']
]),
L(20,'Upatanisho wa nomino — التوافق بين الاسم والصفة والإشارة',[
['huyu','هذا / هذه (شخص)'],['hawa','هؤلاء (أشخاص)'],['huu','هذا (بعض أسماء M/MI)'],['hii','هذا / هذه (بعض الفئات)'],['hiki','هذا (KI/VI مفرد)'],['hivi','هذه (KI/VI جمع)'],['hili','هذه (JI/MA مفرد)'],['haya','هذه (JI/MA جمع)']
],[
['هذا طفل.','Huyu ni mtoto.'],['هؤلاء أطفال.','Hawa ni watoto.'],['هذا كتاب.','Hiki ni kitabu.'],['هذه كتب.','Hivi ni vitabu.']
],[
['أي إشارة تناسب غالباً «mtoto» المفرد؟',['huyu','hawa','hivi'],'huyu','Huyu تستخدم للإشارة إلى شخص مفرد، ومنها mtoto.'],
['ما إشارة الجمع المناسبة للأشخاص؟',['hawa','huyu','hiki'],'hawa','Hawa تستخدم مع جمع الأشخاص مثل watoto.'],
['«Hiki ni kitabu» تعني…',['هذا كتاب','هذه كتب','هذا طفل'],'هذا كتاب','Hiki إشارة مفردة لفئة KI/VI، وkitabu اسم مفرد.'],
['ما الإشارة المستخدمة مع «vitabu» في المثال؟',['hivi','huyu','hili'],'hivi','Hivi هي صيغة الجمع المستخدمة هنا مع vitabu.']
])
);
})();