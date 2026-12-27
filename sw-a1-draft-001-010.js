(function () {
'use strict';

/* LUGHAT GLOBAL — Kiswahili A1
   Foundation draft 001–010. Arabic support language.
   Not connected to the learner catalogue until the complete A1–C1 release gates pass. */
window.LESSONS_A1 = [];

const L = (n, t, w, s, c) => ({
  id: 'sw-a1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

window.LESSONS_A1.push(
L(1, 'Salamu na adabu — التحيات والعبارات المهذبة', [
  ['habari','مرحباً / ما الأخبار؟'], ['hujambo','كيف حالك؟ (مفرد)'], ['sijambo','أنا بخير'], ['asante','شكراً'], ['karibu','أهلاً وسهلاً / تفضل'], ['tafadhali','من فضلك'], ['kwaheri','إلى اللقاء'], ['samahani','عذراً / المعذرة']
], [
  ['مرحباً، كيف حالك؟','Habari, hujambo?'], ['أنا بخير، شكراً.','Sijambo, asante.'], ['أهلاً بك في دارنا.','Karibu nyumbani kwetu.'], ['عذراً، أين المحطة؟','Samahani, kituo kiko wapi?']
], [
  ['ما الرد الشائع على «Hujambo»؟',['Sijambo','Kwaheri','Asante'],'Sijambo','Sijambo تعني أنني بخير، وهي إجابة شائعة على Hujambo.'],
  ['«Tafadhali» تعني…',['من فضلك','إلى اللقاء','صباح الخير'],'من فضلك','Tafadhali تُستخدم لجعل الطلب مهذباً.'],
  ['أي عبارة تعني «شكراً»؟',['asante','samahani','habari'],'asante','Asante هي كلمة الشكر الأساسية.'],
  ['«Karibu» يمكن أن تعني…',['أهلاً وسهلاً','أنا جائع','غداً'],'أهلاً وسهلاً','Karibu تُقال للترحيب، وقد تُستخدم أيضاً بمعنى تفضل.']
]),
L(2, 'Kujitambulisha — التعارف وتقديم النفس', [
  ['jina','اسم'], ['naitwa','اسمي / أُدعى'], ['mimi','أنا'], ['wewe','أنت'], ['yeye','هو / هي'], ['ninatoka','أنا من'], ['ninaishi','أنا أسكن'], ['nchi','بلد']
], [
  ['اسمي أمينة.','Naitwa Amina.'], ['أنا من السودان.','Mimi ninatoka Sudan.'], ['أسكن في دبي.','Ninaishi Dubai.'], ['ما اسمك؟','Jina lako nani?']
], [
  ['«Naitwa Amina» تعني…',['اسمي أمينة','أنا من أمينة','أين أمينة؟'],'اسمي أمينة','Naitwa يتبعها الاسم، ومعناها أُدعى.'],
  ['كيف تقول «أنا من السودان»؟',['Mimi ninatoka Sudan','Mimi nina maji','Wewe unatoka Sudan'],'Mimi ninatoka Sudan','Ninatoka تعني أنا قادم من أو أنا من.'],
  ['«Wewe» تعني…',['أنت','أنا','هم'],'أنت','Wewe ضمير المخاطب المفرد.'],
  ['أي سؤال يطلب اسم الشخص؟',['Jina lako nani?','Unaishi wapi?','Habari za asubuhi?'],'Jina lako nani?','Jina lako nani? سؤال شائع عن الاسم، أي ما اسمك؟']
]),
L(3, 'Viwakilishi na sentensi rahisi — الضمائر والجمل البسيطة', [
  ['mimi','أنا'], ['wewe','أنت'], ['yeye','هو / هي'], ['sisi','نحن'], ['ninyi','أنتم'], ['wao','هم'], ['ni','أكون / هو (للتعريف)'], ['mwalimu','معلم / معلمة']
], [
  ['أنا طالب.','Mimi ni mwanafunzi.'], ['هي معلمة.','Yeye ni mwalimu.'], ['نحن أصدقاء.','Sisi ni marafiki.'], ['هم هنا.','Wao wako hapa.']
], [
  ['ما معنى «sisi»؟',['نحن','أنتم','هم'],'نحن','Sisi هو ضمير المتكلم الجمع.'],
  ['أكمل: Mimi ___ mwanafunzi.',['ni','uko','wao'],'ni','Ni تُستخدم هنا لربط الضمير بالاسم أو التعريف.'],
  ['«Wao» تعني…',['هم','هي','أنت'],'هم','Wao ضمير الغائب الجمع.'],
  ['أي جملة تعني «نحن أصدقاء»؟',['Sisi ni marafiki','Wao ni marafiki','Mimi ni rafiki'],'Sisi ni marafiki','Sisi تعني نحن وmarafiki تعني أصدقاء.']
]),
L(4, 'Namba na umri — الأرقام والعمر', [
  ['sifuri','صفر'], ['moja','واحد'], ['mbili','اثنان'], ['tatu','ثلاثة'], ['nne','أربعة'], ['tano','خمسة'], ['kumi','عشرة'], ['umri','العمر']
], [
  ['لدي كتابان.','Nina vitabu viwili.'], ['عمري عشرون سنة.','Nina miaka ishirini.'], ['أريد ثلاثة أقلام.','Ninataka kalamu tatu.'], ['رقم هاتفي يبدأ بواحد.','Nambari yangu ya simu inaanza na moja.']
], [
  ['«Tano» تعني…',['خمسة','أربعة','عشرة'],'خمسة','Tano هو العدد خمسة.'],
  ['«Kumi» تعني…',['عشرة','اثنان','صفر'],'عشرة','Kumi هو العدد عشرة.'],
  ['كيف يُعبّر عادة عن العمر؟',['Nina miaka…','Nina jina…','Ninatoka miaka…'],'Nina miaka…','Nina miaka متبوعاً بعدد السنوات تعني عمري… سنة.'],
  ['«Mbili» تعني…',['اثنان','ثلاثة','واحد'],'اثنان','Mbili هو العدد اثنان.']
]),
L(5, 'Familia na watu — الأسرة والأشخاص', [
  ['familia','أسرة'], ['mama','أم'], ['baba','أب'], ['ndugu','قريب / أخ أو أخت بحسب السياق'], ['mtoto','طفل'], ['watoto','أطفال'], ['rafiki','صديق'], ['marafiki','أصدقاء']
], [
  ['هذه أسرتي.','Hii ni familia yangu.'], ['أمي في المنزل.','Mama yangu yuko nyumbani.'], ['لدي طفلان.','Nina watoto wawili.'], ['صديقي يدرس اللغة السواحلية.','Rafiki yangu anasoma Kiswahili.']
], [
  ['«Mama» تعني…',['أم','أب','طفل'],'أم','Mama هي الأم.'],
  ['«Watoto» تعني…',['أطفال','صديق','والدان'],'أطفال','Watoto جمع mtoto، أي أطفال.'],
  ['«Rafiki yangu» تعني…',['صديقي','أمي','أطفالي'],'صديقي','Yangu تعني الخاص بي، وrafiki تعني صديق.'],
  ['ما معنى «familia»؟',['أسرة','مدرسة','مدينة'],'أسرة','Familia تعني الأسرة أو العائلة.']
]),
L(6, 'Nyumba na vitu — المنزل والأشياء', [
  ['nyumba','منزل'], ['chumba','غرفة'], ['mlango','باب'], ['dirisha','نافذة'], ['meza','طاولة'], ['kiti','كرسي'], ['kitabu','كتاب'], ['vitabu','كتب']
], [
  ['الكتاب على الطاولة.','Kitabu kiko juu ya meza.'], ['الغرفة كبيرة.','Chumba ni kikubwa.'], ['افتح الباب من فضلك.','Fungua mlango tafadhali.'], ['النافذة مفتوحة.','Dirisha liko wazi.']
], [
  ['«Nyumba» تعني…',['منزل','نافذة','كرسي'],'منزل','Nyumba هي كلمة المنزل أو البيت.'],
  ['ما جمع «kitabu»؟',['vitabu','watoto','viti'],'vitabu','في فئة KI/VI تتحول بادئة KI إلى VI في الجمع: kitabu/vitabu.'],
  ['«Meza» تعني…',['طاولة','باب','غرفة'],'طاولة','Meza تعني طاولة.'],
  ['أي عبارة تعني «افتح الباب»؟',['Fungua mlango','Funga dirisha','Kaa chini'],'Fungua mlango','Fungua تعني افتح، وmlango تعني الباب.']
]),
L(7, 'Chakula na vinywaji — الطعام والمشروبات', [
  ['chakula','طعام'], ['maji','ماء'], ['wali','أرز مطبوخ'], ['mkate','خبز'], ['nyama','لحم'], ['samaki','سمك'], ['chai','شاي'], ['kahawa','قهوة']
], [
  ['أشرب الماء.','Ninakunywa maji.'], ['أحب الأرز.','Ninapenda wali.'], ['أريد كوباً من الشاي.','Ninataka kikombe cha chai.'], ['السمك طازج.','Samaki ni safi.']
], [
  ['«Maji» تعني…',['ماء','حليب','قهوة'],'ماء','Maji هي كلمة الماء.'],
  ['«Ninakunywa» تعني…',['أنا أشرب','أنا أكتب','أنا أنام'],'أنا أشرب','Ni- علامة المتكلم، و-na- للحاضر، وkunywa للشرب.'],
  ['«Wali» هو…',['أرز مطبوخ','خبز','لحم'],'أرز مطبوخ','Wali هو الأرز المطبوخ، ويُعد طعاماً أساسياً في مناطق كثيرة.'],
  ['كيف تقول «أنا أحب الشاي»؟',['Ninapenda chai','Ninakunywa nyumba','Ninatoka chai'],'Ninapenda chai','Ninapenda تعني أنا أحب، وchai تعني الشاي.']
]),
L(8, 'Mahali na maelekezo — الأماكن والاتجاهات', [
  ['wapi','أين'], ['hapa','هنا'], ['pale','هناك'], ['karibu na','بالقرب من'], ['mbali na','بعيد عن'], ['shule','مدرسة'], ['hospitali','مستشفى'], ['soko','سوق']
], [
  ['أين المدرسة؟','Shule iko wapi?'], ['المستشفى قريب من السوق.','Hospitali iko karibu na soko.'], ['أنا هنا.','Mimi niko hapa.'], ['المنزل بعيد عن المحطة.','Nyumba iko mbali na kituo.']
], [
  ['«Wapi» تُستخدم للسؤال عن…',['المكان','الوقت','السعر'],'المكان','Wapi تعني أين.'],
  ['«Hapa» تعني…',['هنا','هناك','غداً'],'هنا','Hapa تشير إلى المكان القريب من المتحدث.'],
  ['«Soko» تعني…',['سوق','مدرسة','مستشفى'],'سوق','Soko هي السوق.'],
  ['«Karibu na» تعني…',['بالقرب من','بعيد عن','داخل'],'بالقرب من','Karibu na تعبر عن القرب المكاني.']
]),
L(9, 'Wakati na siku — الوقت وأيام الأسبوع', [
  ['leo','اليوم'], ['kesho','غداً'], ['jana','أمس'], ['sasa','الآن'], ['asubuhi','الصباح'], ['jioni','المساء'], ['Jumatatu','الاثنين'], ['Jumapili','الأحد']
], [
  ['سأدرس غداً.','Nitasoma kesho.'], ['أنا أعمل اليوم.','Ninafanya kazi leo.'], ['نلتقي في المساء.','Tunakutana jioni.'], ['الأحد يوم راحة.','Jumapili ni siku ya mapumziko.']
], [
  ['«Kesho» تعني…',['غداً','أمس','اليوم'],'غداً','Kesho تعني اليوم التالي، أي غداً.'],
  ['«Jana» تعني…',['أمس','الآن','الأسبوع القادم'],'أمس','Jana تشير إلى اليوم السابق.'],
  ['«Asubuhi» تعني…',['الصباح','المساء','منتصف الليل'],'الصباح','Asubuhi هو الصباح.'],
  ['أي يوم يعني «Jumapili»؟',['الأحد','الاثنين','الجمعة'],'الأحد','Jumapili تعني الأحد.']
]),
L(10, 'Shughuli za kila siku — الأنشطة اليومية', [
  ['kuamka','الاستيقاظ'], ['kuenda','الذهاب'], ['kula','الأكل'], ['kunywa','الشرب'], ['kusoma','الدراسة / القراءة'], ['kufanya kazi','العمل'], ['kulala','النوم'], ['kila siku','كل يوم']
], [
  ['أستيقظ في الصباح.','Ninaamka asubuhi.'], ['أذهب إلى العمل.','Ninaenda kazini.'], ['أدرس السواحلية كل يوم.','Ninasoma Kiswahili kila siku.'], ['أنام في الليل.','Ninalala usiku.']
], [
  ['«Kulala» تعني…',['النوم','الأكل','الذهاب'],'النوم','Kulala هو المصدر الذي يعني النوم.'],
  ['«Kila siku» تعني…',['كل يوم','كل أسبوع','كل شهر'],'كل يوم','Kila siku تعني يومياً أو كل يوم.'],
  ['«Ninaenda kazini» تعني…',['أذهب إلى العمل','أعود من المدرسة','أشرب الماء'],'أذهب إلى العمل','Ninaenda تعني أنا أذهب، وkazini تعني إلى العمل.'],
  ['أي فعل يعني «الدراسة / القراءة»؟',['kusoma','kunywa','kuamka'],'kusoma','Kusoma تعني القراءة أو الدراسة بحسب السياق.']
])
);

})();