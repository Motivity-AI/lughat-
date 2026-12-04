/* دروس المستوى A1 — 30 درساً بترتيب المسار. المعرّف id ثابت، لا تغيّره بعد النشر. */
(function(){
const L=(n,t,w,s,c)=>({id:'a1-'+String(n).padStart(2,'0'),t,w,s:[s],c:[c]});
window.LESSONS_A1=[
L(1,'التحيات',[['Hello','مرحباً'],['Goodbye','مع السلامة'],['Thanks','شكراً'],['Please','من فضلك']],['اسمي سارة','My name is Sara'],['She ___ a teacher.',['is','are','am'],'is','مع she نستخدم is']),
L(2,'الطعام',[['Water','ماء'],['Bread','خبز'],['Rice','أرز'],['Meat','لحم']],['أريد ماءً من فضلك','I want water please'],['I ___ bread every day.',['eat','eats','eating'],'eat','مع I نستخدم eat']),
L(3,'العائلة',[['Mother','أم'],['Father','أب'],['Brother','أخ'],['Sister','أخت']],['لدي أخ واحد','I have one brother'],['They ___ my parents.',['are','is','am'],'are','مع they نستخدم are']),
L(4,'الأرقام',[['One','واحد'],['Two','اثنان'],['Three','ثلاثة'],['Four','أربعة']],['لدي ثلاثة كتب','I have three books'],['I have two ___.',['books','book','a book'],'books','بعد two نستخدم الجمع']),
L(5,'الألوان',[['Red','أحمر'],['Blue','أزرق'],['Green','أخضر'],['Black','أسود']],['السيارة حمراء','The car is red'],['The sky is ___.',['blue','black','green'],'blue','لون السماء الأزرق']),
L(6,'الحيوانات',[['Cat','قطة'],['Dog','كلب'],['Bird','طائر'],['Fish','سمكة']],['عندي كلب','I have a dog'],['The cat ___ on the sofa.',['sits','sit','sitting'],'sits','مع المفرد الغائب نضيف s']),
L(7,'السفر',[['Ticket','تذكرة'],['Airport','مطار'],['Luggage','أمتعة'],['Passport','جواز سفر']],['أين المحطة؟','Where is the station?'],['I need my ___ at the airport.',['passport','apple','chair'],'passport','جواز السفر مطلوب في المطار']),
L(8,'الأيام والشهور',[['Monday','الاثنين'],['Friday','الجمعة'],['January','يناير'],['December','ديسمبر']],['اليوم هو الاثنين','Today is Monday'],['My birthday is ___ May.',['in','on','at'],'in','مع الشهور نستخدم in']),
L(9,'الوقت والساعة',[['Hour','ساعة'],['Minute','دقيقة'],['Morning','صباح'],['Night','ليل']],['الساعة الآن الثالثة','It is three o\'clock'],['The class starts ___ nine.',['at','in','on'],'at','مع الساعة نستخدم at']),
L(10,'في المطعم',[['Menu','قائمة الطعام'],['Waiter','نادل'],['Bill','الفاتورة'],['Table','طاولة']],['أريد الفاتورة من فضلك','I want the bill please'],['Can I ___ the menu?',['see','sees','seeing'],'see','بعد can نستخدم المصدر']),
L(11,'الملابس',[['Shirt','قميص'],['Shoes','حذاء'],['Hat','قبعة'],['Dress','فستان']],['أرتدي قميصاً أزرق','I wear a blue shirt'],['She ___ a red dress.',['wears','wear','wearing'],'wears','مع she نضيف s']),
L(12,'أجزاء الجسم',[['Head','رأس'],['Hand','يد'],['Eye','عين'],['Leg','ساق']],['يدي تؤلمني','My hand hurts'],['I see with my ___.',['eyes','hands','legs'],'eyes','نرى بالعيون']),
L(13,'الطقس',[['Sunny','مشمس'],['Rainy','ممطر'],['Cold','بارد'],['Hot','حار']],['الطقس حار اليوم','The weather is hot today'],['It is ___ today, take an umbrella.',['rainy','sunny','hot'],'rainy','المظلة للمطر']),
L(14,'الأماكن في المدينة',[['Bank','بنك'],['Hospital','مستشفى'],['Park','حديقة عامة'],['Market','سوق']],['أين المستشفى؟','Where is the hospital?'],['We play football in the ___.',['park','bank','hospital'],'park','نلعب في الحديقة']),
L(15,'المهن',[['Doctor','طبيب'],['Teacher','معلم'],['Driver','سائق'],['Engineer','مهندس']],['أبي مهندس','My father is an engineer'],['She is ___ engineer.',['an','a','two'],'an','an قبل صوت متحرك']),
L(16,'غرف البيت',[['Kitchen','مطبخ'],['Bedroom','غرفة نوم'],['Bathroom','حمام'],['Garden','حديقة المنزل']],['المطبخ كبير','The kitchen is big'],['I sleep in the ___.',['bedroom','kitchen','garden'],'bedroom','ننام في غرفة النوم']),
L(17,'الأثاث',[['Chair','كرسي'],['Desk','مكتب'],['Bed','سرير'],['Sofa','أريكة']],['الكتاب على الطاولة','The book is on the table'],['The cat is ___ the chair.',['under','of','but'],'under','under تعني تحت']),
L(18,'الأفعال اليومية',[['Wake up','يستيقظ'],['Eat','يأكل'],['Work','يعمل'],['Sleep','ينام']],['أستيقظ مبكراً','I wake up early'],['He ___ to work every day.',['goes','go','going'],'goes','مع he نستخدم goes']),
L(19,'الضمائر',[['I','أنا'],['You','أنت'],['He','هو'],['She','هي']],['هي طالبة','She is a student'],['___ am from Egypt.',['I','He','She'],'I','am تأتي مع I']),
L(20,'أفعال الكينونة',[['Am','أكون (مع I)'],['Is','يكون (مع he وshe وit)'],['Are','تكون (مع you وwe وthey)'],['Was','كان']],['نحن في المنزل','We are at home'],['You ___ my friend.',['are','is','am'],'are','مع you نستخدم are']),
L(21,'الجمع',[['Books','كتب'],['Children','أطفال'],['Men','رجال'],['Women','نساء']],['لدي كتب كثيرة','I have many books'],['The plural of child is ___.',['children','childs','childes'],'children','جمع شاذ']),
L(22,'الأسئلة الأساسية',[['What','ماذا'],['Where','أين'],['Who','من'],['Why','لماذا']],['ما اسمك؟','What is your name?'],['___ is your teacher?',['Who','Where','Why'],'Who','Who للسؤال عن شخص']),
L(23,'التعريف بالنفس',[['Name','اسم'],['Age','عمر'],['Country','بلد'],['Job','وظيفة']],['عمري عشرون سنة','I am twenty years old'],['My ___ is Ahmed.',['name','age','job'],'name','الاسم أحمد']),
L(24,'الدول والجنسيات',[['Egypt','مصر'],['Saudi Arabia','السعودية'],['Egyptian','مصري'],['Saudi','سعودي']],['أنا من مصر','I am from Egypt'],['He is from Egypt. He is ___.',['Egyptian','Egypt','Egyptians'],'Egyptian','الجنسية صفة']),
L(25,'الهاتف',[['Phone','هاتف'],['Call','اتصال'],['Message','رسالة'],['Number','رقم']],['هل يمكنني استخدام هاتفك؟','Can I use your phone?'],['Please ___ me tomorrow.',['call','calls','calling'],'call','أمر بصيغة المصدر']),
L(26,'الأرقام الكبيرة',[['Ten','عشرة'],['Hundred','مئة'],['Thousand','ألف'],['Million','مليون']],['لدي ألف كتاب','I have one thousand books'],['One hundred plus one hundred is two ___.',['hundred','hundreds','hundreded'],'hundred','بعد الرقم لا نضيف s']),
L(27,'الفواكه',[['Apple','تفاحة'],['Banana','موز'],['Orange','برتقال'],['Grapes','عنب']],['أحب الموز','I like bananas'],['She ___ apples.',['likes','like','liking'],'likes','مع she نضيف s']),
L(28,'الخضروات',[['Tomato','طماطم'],['Potato','بطاطس'],['Carrot','جزر'],['Onion','بصل']],['أريد طماطم','I want tomatoes'],['We need two ___.',['tomatoes','tomato','tomatos'],'tomatoes','جمع tomato']),
L(29,'المشروبات',[['Tea','شاي'],['Juice','عصير'],['Milk','حليب'],['Coffee','قهوة']],['أشرب الشاي كل صباح','I drink tea every morning'],['Would you like some ___?',['tea','shirt','hat'],'tea','نشرب الشاي']),
L(30,'المدرسة',[['School','مدرسة'],['Student','طالب'],['Book','كتاب'],['Pencil','قلم']],['أنا أذهب إلى المدرسة','I go to school'],['The students ___ in the classroom.',['are','is','am'],'are','الجمع مع are'])
];
/* دروس 31–100: صيغة مضغوطة  العنوان|كلمة=معنى;...|جملة عربية=English|سؤال;خيار;خيار;خيار|الإجابة|الشرح */
const D=`الأشكال|Circle=دائرة;Square=مربع;Triangle=مثلث;Line=خط|المثلث له ثلاثة أضلاع=A triangle has three sides|A ___ has three sides.;triangle;circle;line|triangle|المثلث ثلاثة أضلاع
الاتجاهات|Left=يسار;Right=يمين;Straight=مستقيم;Near=قريب|اذهب يميناً=Turn right|Turn ___ at the light.;left;near;big|left|left تعني يسار
حروف الجر|In=في;On=على;Under=تحت;Behind=خلف|الكتاب في الحقيبة=The book is in the bag|The book is inside the bag. The book is ___ the bag.;in;on;under|in|in للداخل
الصفات|Big=كبير;Small=صغير;Tall=طويل;Short=قصير|المنزل كبير=The house is big|The elephant is ___.;big;small;short|big|الفيل كبير
الصفات المعاكسة|Old=قديم;New=جديد;Young=شاب;Fast=سريع|سيارتي جديدة=My car is new|A rabbit is ___.;fast;slow;cold|fast|الأرنب سريع
المشاعر|Happy=سعيد;Sad=حزين;Angry=غاضب;Tired=متعب|أنا سعيد اليوم=I am happy today|I want to sleep. I am ___.;tired;fast;green|tired|متعب يريد النوم
أبواب ونوافذ|Door=باب;Window=نافذة;Key=مفتاح;Wall=جدار|افتح الباب=Open the door|I open the ___ with a key.;door;wall;sofa|door|نفتح الباب بالمفتاح
النظافة|Soap=صابون;Towel=منشفة;Shower=دش;Toothbrush=فرشاة أسنان|أغسل يدي بالصابون=I wash my hands with soap|I brush my teeth with a ___.;toothbrush;towel;soap|toothbrush|فرشاة الأسنان
أدوات المطبخ|Spoon=ملعقة;Fork=شوكة;Knife=سكين;Plate=صحن|أريد ملعقة=I want a spoon|We eat soup with a ___.;spoon;knife;plate|spoon|الحساء بالملعقة
وجبات اليوم|Breakfast=فطور;Lunch=غداء;Dinner=عشاء;Snack=وجبة خفيفة|أتناول الفطور في الصباح=I eat breakfast in the morning|We eat ___ at night.;dinner;breakfast;lunch|dinner|العشاء مساءً
الحلويات|Cake=كعكة;Chocolate=شوكولاتة;Ice cream=آيس كريم;Sugar=سكر|أحب الشوكولاتة=I love chocolate|Add some ___ to my tea.;sugar;chair;door|sugar|السكر للشاي
الأجبان والتوابل|Salt=ملح;Pepper=فلفل;Oil=زيت;Cheese=جبن|الحساء يحتاج ملحاً=The soup needs salt|Cheese is made from ___.;milk;rice;tea|milk|الجبن من الحليب
المال|Money=مال;Cash=نقد;Coin=عملة معدنية;Wallet=محفظة|أين محفظتي=Where is my wallet|I put money in my ___.;wallet;shoe;hat|wallet|المال في المحفظة
التسوق|Shop=متجر;Sale=تخفيضات;Cheap=رخيص;Expensive=غالٍ|هذا غالٍ جداً=This is very expensive|The shirt is only five dollars. It is ___.;cheap;expensive;tall|cheap|خمسة دولارات رخيص
ألوان أخرى|Yellow=أصفر;White=أبيض;Pink=وردي;Brown=بني|القطة بيضاء=The cat is white|Milk is ___.;white;black;green|white|الحليب أبيض
الطبيعة|Tree=شجرة;Flower=زهرة;River=نهر;Mountain=جبل|الجبل عالٍ=The mountain is high|A ___ has water.;river;mountain;flower|river|النهر فيه ماء
السماء|Sun=شمس;Moon=قمر;Star=نجمة;Cloud=سحابة|القمر جميل=The moon is beautiful|We see the sun during the ___.;day;night;moon|day|الشمس نهاراً
حيوانات المزرعة|Horse=حصان;Cow=بقرة;Sheep=خروف;Lion=أسد|الأسد قوي=The lion is strong|A cow gives us ___.;milk;wool;eggs|milk|البقرة تعطي الحليب
الطيور والحشرات|Duck=بطة;Chicken=دجاجة;Bee=نحلة;Butterfly=فراشة|النحلة تصنع العسل=The bee makes honey|A chicken gives us ___.;eggs;milk;wool|eggs|الدجاجة تعطي البيض
الرياضة|Football=كرة القدم;Swimming=سباحة;Running=ركض;Tennis=تنس|أحب كرة القدم=I like football|He ___ football every Friday.;plays;play;playing|plays|مع he نضيف s
الهوايات|Reading=قراءة;Music=موسيقى;Painting=رسم;Cooking=طبخ|هوايتي القراءة=My hobby is reading|I like ___ books.;reading;read;reads|reading|بعد like نستخدم ing
الترفيه|Game=لعبة;Movie=فيلم;Song=أغنية;Party=حفلة|نشاهد فيلماً الليلة=We watch a movie tonight|We ___ a movie tonight.;watch;watches;watching|watch|مع we نستخدم watch
وسائل النقل|Car=سيارة;Bus=حافلة;Train=قطار;Bicycle=دراجة|أذهب بالحافلة=I go by bus|I go to school ___ bus.;by;in;at|by|by bus بالحافلة
الشارع|Street=شارع;Bridge=جسر;Corner=زاوية;Traffic=مرور|هناك مرور كثير=There is a lot of traffic|Cross the ___ carefully.;street;moon;soup|street|نعبر الشارع
الفندق|Hotel=فندق;Room=غرفة;Reservation=حجز;Reception=استقبال|لدي حجز=I have a reservation|I have a ___ at the hotel.;reservation;spoon;cloud|reservation|حجز في الفندق
الصيدلية|Medicine=دواء;Pharmacy=صيدلية;Fever=حمى;Pain=ألم|أحتاج دواءً=I need medicine|I have a ___ and I feel hot.;fever;bridge;sofa|fever|الحمى حرارة
عند الطبيب|Appointment=موعد;Cough=سعال;Headache=صداع;Healthy=صحي|عندي صداع=I have a headache|I have a ___. I need a pill.;headache;bridge;cheap|headache|الصداع يحتاج دواء
المكتب|Office=مكتب عمل;Boss=مدير;Salary=راتب;Email=بريد إلكتروني|أرسل بريداً إلكترونياً=I send an email|He works in an ___.;office;river;song|office|يعمل في مكتب
القرطاسية|Pen=قلم حبر;Paper=ورق;Notebook=دفتر;Ruler=مسطرة|أحتاج قلماً=I need a pen|I write on ___.;paper;water;soup|paper|نكتب على الورق
الحاسوب|Computer=حاسوب;Screen=شاشة;Keyboard=لوحة مفاتيح;Internet=إنترنت|أستخدم الحاسوب=I use a computer|I type on the ___.;keyboard;mountain;cloud|keyboard|نكتب بلوحة المفاتيح
الأسرة الممتدة|Grandfather=جد;Grandmother=جدة;Uncle=عم;Aunt=عمة|جدي كبير في السن=My grandfather is old|My father's brother is my ___.;uncle;aunt;sister|uncle|أخو الأب عم
الأصدقاء والأطفال|Friend=صديق;Baby=طفل رضيع;Boy=ولد;Girl=بنت|هي صديقتي=She is my friend|A young female child is a ___.;girl;boy;baby|girl|girl بنت
المجاملات|Welcome=أهلاً بك;Sorry=آسف;Excuse me=عذراً;Congratulations=مبروك|آسف للتأخر=Sorry I am late|When you are wrong say ___.;sorry;welcome;goodbye|sorry|نعتذر عند الخطأ
الأوامر البسيطة|Open=افتح;Close=أغلق;Stand=قف;Sit=اجلس|اجلس من فضلك=Please sit down|___ the door, please. It is cold.;Close;Eat;Sit|Close|نغلق الباب في البرد
أفعال شائعة ١|Go=يذهب;Come=يأتي;Give=يعطي;Take=يأخذ|آخذ الكتاب=I take the book|Please ___ me the pen.;give;gives;giving|give|بعد please المصدر
أفعال شائعة ٢|Read=يقرأ;Write=يكتب;Listen=يستمع;Speak=يتحدث|أتحدث الإنجليزية=I speak English|We ___ to music.;listen;listens;listening|listen|مع we نستخدم listen
أفعال شائعة ٣|Buy=يشتري;Sell=يبيع;Cook=يطبخ;Clean=ينظف|أنظف غرفتي=I clean my room|She ___ dinner every day.;cooks;cook;cooking|cooks|مع she نضيف s
المضارع المستمر|Now=الآن;Today=اليوم;Always=دائماً;Often=غالباً|أنا آكل الآن=I am eating now|He is ___ a book now.;reading;reads;read|reading|is مع ing
الماضي البسيط|Yesterday=أمس;Ago=منذ;Last week=الأسبوع الماضي;Before=قبل|ذهبت إلى السوق أمس=I went to the market yesterday|I ___ to school yesterday.;went;go;going|went|ماضي go
المستقبل|Tomorrow=غداً;Soon=قريباً;Next week=الأسبوع القادم;Later=لاحقاً|سأسافر غداً=I will travel tomorrow|I ___ call you later.;will;did;was|will|will للمستقبل
النفي|No=لا;Not=ليس;Nothing=لا شيء;Nobody=لا أحد|أنا لا أحب القهوة=I do not like coffee|She ___ like tea.;does not;do not;is not|does not|مع she نستخدم does not
الملكية|My=لي;Your=لك;His=له;Her=لها|هذا كتابي=This is my book|She loves ___ cat.;her;his;my|her|her لها
أسماء الإشارة|This=هذا;That=ذلك;These=هؤلاء;Those=أولئك|هذا بيتي=This is my house|___ are my books. They are near me.;These;This;That|These|these للجمع القريب
الكميات|Some=بعض;Many=كثير للمعدود;Much=كثير لغير المعدود;Few=قليل|لدي بعض الأصدقاء=I have some friends|I do not have ___ money.;much;many;few|much|المال غير معدود
المقارنة|Bigger=أكبر;Smaller=أصغر;Better=أفضل;Worse=أسوأ|هذا أفضل من ذاك=This is better than that|My car is ___ than your car.;faster;fast;fastest|faster|مقارنة بين اثنين
أدوات السؤال|When=متى;Which=أي;How=كيف;How much=بكم|كم عمرك=How old are you|___ is the bus? At five.;When;Who;Where|When|السؤال عن الوقت
الطلبات|Invite=يدعو;Ask=يسأل;Want=يريد;Need=يحتاج|أحتاج مساعدة=I need help|Can you ___ me?;help;helps;helping|help|بعد can المصدر
المناسبات|Birthday=عيد ميلاد;Holiday=عطلة;Wedding=زفاف;Gift=هدية|عيد ميلاد سعيد=Happy birthday|I buy a ___ for my friend.;gift;river;door|gift|نشتري هدية
الأعياد|Eid=عيد;Ramadan=رمضان;Feast=وليمة;Celebrate=يحتفل|نحتفل بالعيد=We celebrate Eid|We ___ Eid with our family.;celebrate;celebrates;celebrating|celebrate|مع we المصدر
السوبرماركت|Basket=سلة;Bag=كيس;Cart=عربة;Cashier=أمين الصندوق|أحتاج كيساً=I need a bag|I put fruit in the ___.;basket;sky;mountain|basket|الفواكه في السلة
البنك والبريد|Account=حساب;Card=بطاقة;Letter=خطاب;Stamp=طابع|أريد فتح حساب=I want to open an account|I send a ___ by post.;letter;tree;moon|letter|نرسل خطاباً
الحيوانات الأليفة|Zoo=حديقة حيوان;Pet=حيوان أليف;Grass=عشب;Beach=شاطئ|نذهب إلى الشاطئ=We go to the beach|Many animals live in a ___.;zoo;kitchen;bank|zoo|الحيوانات في الحديقة
البحر|Sea=بحر;Sand=رمل;Wave=موجة;Boat=قارب|القارب في البحر=The boat is in the sea|A boat is on the ___.;sea;road;desk|sea|القارب في البحر
الفصول|Spring=ربيع;Summer=صيف;Autumn=خريف;Winter=شتاء|الصيف حار=Summer is hot|It snows in ___.;winter;summer;spring|winter|الثلج شتاءً
الرياح والعواصف|Wind=رياح;Storm=عاصفة;Snow=ثلج;Rain=مطر|يوجد رياح قوية=There is a strong wind|It is cold and there is ___.;snow;sand;sun|snow|برد وثلج
الصحة اليومية|Sleep=نوم;Exercise=تمرين;Rest=راحة;Diet=نظام غذائي|أحتاج إلى راحة=I need rest|You should ___ every day for health.;exercise;sleeps;bridge|exercise|التمرين للصحة
الدراسة|Lesson=درس;Homework=واجب;Exam=امتحان;Class=فصل دراسي|عندي امتحان غداً=I have an exam tomorrow|I do my ___ at home.;homework;mountain;moon|homework|الواجب في البيت
الجامعة|University=جامعة;Subject=مادة;Degree=شهادة;Library=مكتبة|أدرس في الجامعة=I study at university|I borrow books from the ___.;library;hotel;zoo|library|الكتب من المكتبة
المواد الدراسية|Math=رياضيات;Science=علوم;History=تاريخ;English=الإنجليزية|أحب الرياضيات=I like math|We learn about the past in ___.;history;math;science|history|التاريخ يدرس الماضي
اللغات|Arabic=العربية;French=الفرنسية;Language=لغة;Word=كلمة|أتعلم لغة جديدة=I learn a new language|Arabic is a ___.;language;color;fruit|language|العربية لغة
القياسات|Kilo=كيلو;Liter=لتر;Meter=متر;Half=نصف|أريد كيلو من الأرز=I want a kilo of rice|I drink a ___ of water.;liter;meter;mile|liter|الماء باللتر
الحواس|See=يرى;Hear=يسمع;Smell=يشم;Taste=يتذوق|أسمع الموسيقى=I hear the music|We ___ with our ears.;hear;see;taste|hear|نسمع بالأذن
روتين الصباح|Brush=ينظف بالفرشاة;Wash=يغسل;Dress=يلبس;Leave=يغادر|أغسل وجهي=I wash my face|I ___ my teeth every morning.;brush;brushes;brushing|brush|مع I المصدر
الإعلام|News=أخبار;Newspaper=صحيفة;Radio=راديو;Television=تلفاز|أشاهد التلفاز=I watch television|I read the ___ every morning.;newspaper;moon;door|newspaper|نقرأ الصحيفة
الأمان|Danger=خطر;Safe=آمن;Police=شرطة;Fire=حريق|اتصل بالشرطة=Call the police|Call the ___ if there is danger.;police;tailor;chef|police|نتصل بالشرطة
الطوارئ|Help=مساعدة;Emergency=طوارئ;Ambulance=إسعاف;Hurt=يؤذي|أحتاج مساعدة عاجلة=I need urgent help|Call an ___ now.;ambulance;pencil;carpet|ambulance|نتصل بالإسعاف
وصف الشخصية|Kind=لطيف;Funny=مضحك;Smart=ذكي;Shy=خجول|أخي ذكي=My brother is smart|She helps everyone. She is ___.;kind;late;blue|kind|تساعد الجميع لطيفة
الوصف الجسدي|Hair=شعر;Beard=لحية;Thin=نحيف;Strong=قوي|لديه شعر أسود=He has black hair|He lifts heavy boxes. He is ___.;strong;sad;late|strong|يرفع الأثقال قوي
الأرقام الترتيبية|First=الأول;Second=الثاني;Third=الثالث;Last=الأخير|هذا الدرس الأول=This is the first lesson|January is the ___ month.;first;one;two|first|الأول first
خاتمة المستوى|Learn=يتعلم;Practice=يتدرب;Remember=يتذكر;Finish=ينهي|أنهيت المستوى الأول=I finished the first level|I ___ English every day.;practice;practices;practicing|practice|مع I المصدر`;
D.trim().split('\n').forEach((ln,i)=>{
  const [t,w,s,c,a,x]=ln.split('|'),[sa,se]=s.split('='),[q,...o]=c.split(';');
  window.LESSONS_A1.push({id:'a1-'+String(31+i).padStart(2,'0'),t,w:w.split(';').map(p=>p.split('=')),s:[[sa,se]],c:[[q,o,a,x]]});
/*
 * LUGHAT — A1 CONTENT ENHANCEMENT
 * يوضع في نهاية ملف a1.js وقبل إغلاقه.
 * يحافظ على IDs الأصلية من a1-01 إلى a1-100.
 */

(function () {
  'use strict';

  const lessons = window.LESSONS_A1;

  if (!Array.isArray(lessons) || lessons.length !== 100) {
    console.error('LUGHAT A1: يجب تحميل الدروس المئة أولاً.');
    return;
  }

  /* =========================================
     1. تصحيح الأسئلة والإجابات
  ========================================= */

  const corrections = {
    'a1-13': {
      q: 'It is ___ today. Take an umbrella.',
      o: ['rainy', 'sunny', 'hot'],
      a: 'rainy',
      x: 'Rainy تعني ممطر. نستخدم المظلة عند المطر.'
    },

    'a1-17': {
      q: 'The book is ___ the table.',
      o: ['on', 'under', 'behind'],
      a: 'on',
      x: 'نستخدم on عندما يكون الشيء فوق سطح.'
    },

    'a1-32': {
      q: 'Turn ___ at the traffic light.',
      o: ['right', 'left', 'straight'],
      a: 'right',
      x: 'Right تعني يمين. Turn right تعني انعطف يميناً.'
    },

    'a1-8': {
      q: 'My birthday is ___ May.',
      o: ['in', 'on', 'at'],
      a: 'in',
      x: 'نستخدم in مع أسماء الشهور.'
    },

    'a1-9': {
      q: 'The class starts ___ nine o’clock.',
      o: ['at', 'in', 'on'],
      a: 'at',
      x: 'نستخدم at مع الساعة المحددة.'
    },

    'a1-15': {
      q: 'She is ___ engineer.',
      o: ['an', 'a', 'the'],
      a: 'an',
      x: 'نستخدم an قبل الكلمات التي تبدأ بصوت متحرك.'
    },

    'a1-18': {
      q: 'He ___ to work every day.',
      o: ['goes', 'go', 'going'],
      a: 'goes',
      x: 'مع he في المضارع البسيط نستخدم goes.'
    },

    'a1-21': {
      q: 'The plural of child is ___.',
      o: ['children', 'childs', 'childes'],
      a: 'children',
      x: 'Children هو الجمع الشاذ لكلمة child.'
    },

    'a1-26': {
      q: 'One hundred plus one hundred is two ___.',
      o: ['hundred', 'hundreds', 'hundreded'],
      a: 'hundred',
      x: 'بعد العدد two نستخدم hundred دون s في هذا التركيب.'
    },

    'a1-35': {
      q: 'We eat soup with a ___.',
      o: ['spoon', 'knife', 'plate'],
      a: 'spoon',
      x: 'Spoon تعني ملعقة.'
    },

    'a1-43': {
      q: 'I ___ to music.',
      o: ['listen', 'listens', 'listening'],
      a: 'listen',
      x: 'مع we نستخدم الفعل الأساسي listen.'
    },

    'a1-48': {
      q: 'I send a ___ by post.',
      o: ['letter', 'tree', 'moon'],
      a: 'letter',
      x: 'Letter تعني خطاباً أو رسالة.'
    },

    'a1-51': {
      q: 'A boat is on the ___.',
      o: ['sea', 'road', 'desk'],
      a: 'sea',
      x: 'Sea تعني البحر.'
    },

    'a1-56': {
      q: 'I do my ___ at home.',
      o: ['homework', 'mountain', 'moon'],
      a: 'homework',
      x: 'Homework تعني الواجب المنزلي.'
    },

    'a1-59': {
      q: 'We ___ with our ears.',
      o: ['hear', 'see', 'taste'],
      a: 'hear',
      x: 'Hear تعني يسمع.'
    },

    'a1-63': {
      q: 'January is the ___ month.',
      o: ['first', 'second', 'third'],
      a: 'first',
      x: 'January هو الشهر الأول.'
    }
  };

  lessons.forEach(function (lesson) {
    const fix = corrections[lesson.id];
    if (!fix) return;

    lesson.c = Array.isArray(lesson.c) ? lesson.c : [];

    lesson.c[0] = [
      fix.q,
      fix.o,
      fix.a,
      fix.x
    ];
  });

  /* =========================================
     2. تحسينات المفردات
  ========================================= */

  const vocabularyFixes = {
    'a1-7': [
      ['Ticket', 'تذكرة'],
      ['Airport', 'مطار'],
      ['Luggage', 'أمتعة'],
      ['Passport', 'جواز سفر']
    ],

    'a1-13': [
      ['Sunny', 'مشمس'],
      ['Rainy', 'ممطر'],
      ['Cloudy', 'غائم'],
      ['Windy', 'عاصف']
    ],

    'a1-19': [
      ['I', 'أنا'],
      ['You', 'أنت'],
      ['He', 'هو'],
      ['She', 'هي']
    ],

    'a1-20': [
      ['Am', 'تأتي مع I'],
      ['Is', 'تأتي مع he وshe وit'],
      ['Are', 'تأتي مع you وwe وthey'],
      ['Be', 'الفعل الأساسي']
    ],

    'a1-22': [
      ['What', 'ماذا'],
      ['Where', 'أين'],
      ['Who', 'من'],
      ['When', 'متى']
    ],

    'a1-24': [
      ['Egypt', 'مصر'],
      ['Sudan', 'السودان'],
      ['Egyptian', 'مصري'],
      ['Sudanese', 'سوداني']
    ]
  };

  lessons.forEach(function (lesson) {
    if (vocabularyFixes[lesson.id]) {
      lesson.w = vocabularyFixes[lesson.id];
    }
  });

  /* =========================================
     3. إثراء كل درس بتدريب استرجاع المفردات
  ========================================= */

  lessons.forEach(function (lesson) {
    if (!Array.isArray(lesson.w) || lesson.w.length < 4) return;

    lesson.c = Array.isArray(lesson.c) ? lesson.c : [];

    const words = lesson.w;
    const word = words[0];

    const marker = '__VOCAB_RECALL__';

    const exists = lesson.c.some(function (q) {
      return Array.isArray(q) && q[0].startsWith(marker);
    });

    if (exists) return;

    lesson.c.push([
      marker + ' What does "' + word[0] + '" mean?',
      [
        word[1],
        words[1][1],
        words[2][1]
      ],
      word[1],
      'تذكر معنى الكلمة الإنجليزية قبل النظر إلى الإجابة.'
    ]);
  });

  /* =========================================
     4. إضافة محادثة قصيرة لكل درس
  ========================================= */

  const conversations = {
    'a1-01': [
      ['Hello! How are you?', 'مرحباً! كيف حالك؟'],
      ['I am fine, thank you.', 'أنا بخير، شكراً لك.']
    ],

    'a1-02': [
      ['What would you like?', 'ماذا تريد؟'],
      ['I would like some water, please.', 'أريد بعض الماء من فضلك.']
    ],

    'a1-03': [
      ['Do you have brothers?', 'هل لديك إخوة؟'],
      ['Yes, I have one brother.', 'نعم، لدي أخ واحد.']
    ],

    'a1-07': [
      ['Where is your passport?', 'أين جواز سفرك؟'],
      ['It is in my bag.', 'إنه في حقيبتي.']
    ],

    'a1-10': [
      ['Can I see the menu, please?', 'هل يمكنني رؤية قائمة الطعام؟'],
      ['Of course. Here you are.', 'بالتأكيد، تفضل.']
    ],

    'a1-14': [
      ['Excuse me, where is the hospital?', 'عذراً، أين المستشفى؟'],
      ['It is near the bank.', 'إنه بالقرب من البنك.']
    ],

    'a1-23': [
      ['What is your name?', 'ما اسمك؟'],
      ['My name is Ahmed.', 'اسمي أحمد.'],
      ['Where are you from?', 'من أين أنت؟'],
      ['I am from Sudan.', 'أنا من السودان.']
    ],

    'a1-25': [
      ['Can I use your phone?', 'هل يمكنني استخدام هاتفك؟'],
      ['Yes, of course.', 'نعم، بالتأكيد.']
    ],

    'a1-29': [
      ['Would you like some tea?', 'هل تريد بعض الشاي؟'],
      ['Yes, please.', 'نعم، من فضلك.']
    ],

    'a1-30': [
      ['What is your favourite subject?', 'ما مادتك المفضلة؟'],
      ['My favourite subject is English.', 'مادتي المفضلة هي الإنجليزية.']
    ]
  };

  lessons.forEach(function (lesson) {
    lesson.dialogue = conversations[lesson.id] || [];
  });

  /* =========================================
     5. إضافة أهداف تعليمية لكل درس
  ========================================= */

  lessons.forEach(function (lesson, index) {
    lesson.level = 'A1';
    lesson.lessonNumber = index + 1;
    lesson.unit = Math.ceil((index + 1) / 10);

    lesson.objectives = [
      'تعلم مفردات الدرس واستخدامها في جملة.',
      'فهم الجملة الإنجليزية وترجمتها.',
      'الإجابة عن سؤال الدرس دون مساعدة.'
    ];

    lesson.skills = [
      'Vocabulary',
      'Reading',
      'Grammar',
      'Recall'
    ];
  });

  /* =========================================
     6. إضافة مراجعة تراكمية كل عشرة دروس
  ========================================= */

  window.LESSONS_A1_REVIEW = [];

  for (let start = 0; start < lessons.length; start += 10) {
    const group = lessons.slice(start, start + 10);

    const questions = [];

    group.forEach(function (lesson) {
      if (lesson.w && lesson.w.length) {
        const word = lesson.w[
          Math.floor(Math.random() * lesson.w.length)
        ];

        questions.push({
          question: 'What does "' + word[0] + '" mean?',
          options: lesson.w.map(function (w) {
            return w[1];
          }),
          answer: word[1],
          lessonId: lesson.id
        });
      }
    });

    window.LESSONS_A1_REVIEW.push({
      id: 'a1-review-' + (start + 10),
      title: 'مراجعة الدروس ' + (start + 1) + '–' + (start + 10),
      lessons: group.map(function (lesson) {
        return lesson.id;
      }),
      questions: questions
    });
  }

  /* =========================================
     7. معلومات وحدات المستوى
  ========================================= */

  window.A1_UNITS = [
    {
      id: 1,
      title: 'البداية والتواصل',
      range: [1, 10],
      description: 'التحيات، الطعام، العائلة، الأرقام، الوقت والتواصل اليومي.'
    },
    {
      id: 2,
      title: 'الإنسان والحياة',
      range: [11, 20],
      description: 'الملابس، الجسم، الطقس، المدينة، المهن والضمائر.'
    },
    {
      id: 3,
      title: 'الأساسيات اليومية',
      range: [21, 30],
      description: 'الجمع، الأسئلة، التعريف بالنفس، الهاتف والمدرسة.'
    },
    {
      id: 4,
      title: 'العالم من حولنا',
      range: [31, 40],
      description: 'الأشكال، الاتجاهات، المنزل، الطعام والتسوق.'
    },
    {
      id: 5,
      title: 'الطبيعة والحياة',
      range: [41, 50],
      description: 'الطبيعة، الحيوانات، الرياضة، الهوايات والعمل.'
    },
    {
      id: 6,
      title: 'السفر والخدمات',
      range: [51, 60],
      description: 'النقل، الفنادق، الصحة، الدراسة والجامعة.'
    },
    {
      id: 7,
      title: 'اللغة والتعبير',
      range: [61, 70],
      description: 'اللغات، القياسات، الحواس، الروتين والأمان.'
    },
    {
      id: 8,
      title: 'بناء الجمل',
      range: [71, 80],
      description: 'الأوصاف، الأفعال الشائعة والمضارع المستمر.'
    },
    {
      id: 9,
      title: 'التعبير عن الزمن',
      range: [81, 90],
      description: 'الماضي، المستقبل، النفي، الملكية والمقارنة.'
    },
    {
      id: 10,
      title: 'التواصل والاستقلال',
      range: [91, 100],
      description: 'الطلبات، المناسبات، التسوق، الدراسة والمراجعة النهائية.'
    }
  ];

  console.info(
    'LUGHAT A1: تم تحسين المحتوى بنجاح.',
    lessons.length,
    'درساً'
  );

})();