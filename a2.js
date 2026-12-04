/* دروس المستوى A2 — 100 درس بترتيب المسار. المعرّف id ثابت، لا تغيّره بعد النشر.
   صيغة السطر: العنوان|كلمة=معنى;...|جملة عربية=English|سؤال;خيار;خيار;خيار|الإجابة|الشرح */
(function(){
const D=`الروتين اليومي|Usually=عادةً;Sometimes=أحياناً;Early=مبكراً;Late=متأخراً|أستيقظ مبكراً في أيام العمل=I usually wake up early on workdays|She ___ coffee every morning.;drinks;drink;drinking|drinks|مع she نضيف s
الماضي المستمر|While=بينما;Suddenly=فجأة;Meanwhile=في الأثناء;Moment=لحظة|كنت أقرأ عندما اتصلت=I was reading when you called|They ___ football when it started to rain.;were playing;was playing;play|were playing|مع they نستخدم were + ing
المستقبل مع going to|Plan=خطة;Intend=ينوي;Decide=يقرر;Prepare=يستعد|سأسافر إلى جدة الأسبوع القادم=I am going to travel to Jeddah next week|He ___ visit his uncle tomorrow.;is going to;are going to;going to|is going to|مع he نستخدم is
المستقبل مع will|Promise=يعد;Offer=يعرض;Probably=على الأرجح;Maybe=ربما|سأساعدك غداً=I will help you tomorrow|Do not worry, I ___ carry your bag.;will;did;was|will|عرض مساعدة فوري
التفضيل|Better=أفضل;Best=الأفضل;Worse=أسوأ;Worst=الأسوأ|هذا الفندق أفضل من ذاك=This hotel is better than that one|This is the ___ book in the store.;cheapest;cheaper;cheap|cheapest|الأعلى مع the
المقارنة بـ as|Same=نفس;Different=مختلف;Similar=مشابه;Equal=متساوٍ|هذه الحقيبة بنفس ثقل تلك=This bag is as heavy as that one|My car is not as ___ as yours.;fast;faster;fastest|fast|as + صفة + as
حروف جر المكان|Opposite=مقابل;Beside=بجانب;Between=بين;Behind=خلف|البنك مقابل المحطة=The bank is opposite the station|The pharmacy is ___ the bank and the post office.;between;under;through|between|بين اثنين
حروف جر الزمان|Since=منذ;During=أثناء;Until=حتى;Within=خلال|بقينا في البيت أثناء العاصفة=We stayed home during the storm|We stayed home ___ the storm.;during;since;until|during|أثناء فترة
المعدود وغير المعدود|Advice=نصيحة;Information=معلومات;Furniture=أثاث;Equipment=معدات|أحتاج بعض المعلومات=I need some information|How ___ water do you drink daily?;much;many;few|much|الماء غير معدود
الكميات|Enough=كافٍ;Plenty=وفرة;Several=عدة;Hardly=بالكاد|يوجد القليل من التفاح=There are a few apples|There are ___ apples in the basket.;a few;a little;much|a few|التفاح معدود
النصيحة|Should=ينبغي;Shouldn't=لا ينبغي;Advise=ينصح;Recommend=يوصي|يجب أن تنام ثماني ساعات=You should sleep eight hours|You ___ eat so much sugar.;shouldn't;should;must|shouldn't|نصيحة سلبية
الإلزام والمنع|Must=يجب;Mustn't=يُمنع;Allowed=مسموح;Forbidden=محظور|يجب أن يتوقف السائقون=Drivers must stop|You ___ park here. It is forbidden.;mustn't;must;should|mustn't|للمنع
الطلب المؤدب|Could=هل يمكن;Would=هل تود;Polite=مهذب;Favor=معروف|هل يمكنك فتح النافذة=Could you open the window please|___ you pass me the salt, please?;Could;Must;Should|Could|طلب مهذب
الاحتمال|Might=ربما;Possible=ممكن;Impossible=مستحيل;Certain=مؤكد|قد تمطر اليوم=It might rain today|Take an umbrella. It ___ rain later.;might;must;did|might|احتمال
الأفعال الشاذة ١|Bought=اشترى;Sold=باع;Taught=علّم;Brought=أحضر|اشتريت هاتفاً جديداً=I bought a new phone|She ___ a gift for her mother yesterday.;bought;buyed;buying|bought|ماضي buy
الأفعال الشاذة ٢|Spoke=تحدث;Wrote=كتب;Drank=شرب;Ate=أكل|كتبت رسالة قصيرة=I wrote a short letter|He ___ two cups of tea this morning.;drank;drinked;drinking|drank|ماضي drink
الأفعال الشاذة ٣|Found=وجد;Lost=فقد;Met=قابل;Sent=أرسل|فقدت مفاتيحي في السوق=I lost my keys in the market|We ___ our old friend at the station.;met;meet;meeting|met|ماضي meet
الأفعال الشاذة ٤|Took=أخذ;Gave=أعطى;Made=صنع;Told=أخبر|أعطاني هدية جميلة=He gave me a nice gift|She ___ me a funny story.;told;tell;telling|told|ماضي tell
الضمائر المنعكسة|Myself=نفسي;Yourself=نفسك;Himself=نفسه;Herself=نفسها|أصلحت الجهاز بنفسي=I fixed the device myself|She cooked the whole meal by ___.;herself;himself;myself|herself|she تقابلها herself
ضمائر الوصل|Whom=الذي مفعولاً;Whose=الذي ملكه;Whoever=أي شخص;Whichever=أي شيء|هذا هو الطبيب الذي عالجني=This is the doctor who treated me|The book ___ I bought is interesting.;which;who;whose|which|الكتاب غير عاقل
السبب والنتيجة|Because=لأن;So=لذلك;Therefore=بالتالي;Reason=سبب|تأخرت لأن الحافلة تعطلت=I was late because the bus broke down|It was raining heavily, so we stayed inside. It was raining heavily, ___ we stayed inside.;so;because;although|so|so للنتيجة
التناقض|Although=على الرغم من;However=ومع ذلك;Despite=بالرغم من;Whereas=بينما|خرجت رغم البرد=I went out although it was cold|___ he studied hard, he failed the test.;Although;Because;So|Although|للتناقض
الأسئلة الذيلية|Isn't it=أليس كذلك;Don't you=ألا تفعل;Didn't he=ألم يفعل;Aren't they=أليسوا كذلك|الجو جميل اليوم أليس كذلك=The weather is nice today, isn't it|You speak English, ___?;don't you;do you;aren't you|don't you|مثبت يتبعه منفي
المضارع التام|Already=بالفعل;Yet=بعد;Ever=في أي وقت;Never=أبداً|أنهيت واجبي بالفعل=I have already finished my homework|Have you finished your work ___?;yet;already;since|yet|yet في السؤال
since و for|Since=منذ;For=لمدة;Recently=مؤخراً;Lately=في الآونة الأخيرة|يعمل هنا منذ ٢٠٢٠=He has worked here since 2020|She has lived in London ___ five years.;for;since;ago|for|للمدة
التام والماضي|Experience=تجربة;Visited=زار;Finished=أنهى;Ago=منذ|زرت المتحف الأسبوع الماضي=I visited the museum last week|I ___ that movie two days ago.;saw;have seen;seeing|saw|مع ago ماضٍ بسيط
الحجز في الفندق|Check-in=تسجيل الدخول;Check-out=تسجيل المغادرة;Single room=غرفة مفردة;Double room=غرفة مزدوجة|أريد غرفة مزدوجة لليلتين=I would like a double room for two nights|We must do ___ before noon.;check-out;menu;ticket|check-out|المغادرة
المطار|Boarding pass=بطاقة الصعود;Gate=بوابة;Flight=رحلة جوية;Delay=تأخير|رحلتي متأخرة ساعة=My flight is delayed by one hour|Please show your ___ at the gate.;boarding pass;receipt;spoon|boarding pass|للطائرة
داخل الطائرة|Seatbelt=حزام الأمان;Crew=الطاقم;Landing=الهبوط;Takeoff=الإقلاع|اربط حزام الأمان من فضلك=Please fasten your seatbelt|Please fasten your ___ before takeoff.;seatbelt;pillow;wallet|seatbelt|للأمان
استئجار سيارة|Rent=يستأجر;License=رخصة;Insurance=تأمين;Fuel=وقود|أريد استئجار سيارة صغيرة=I want to rent a small car|You need a driving ___ to rent a car.;license;ticket;menu|license|رخصة
صيانة السيارة|Petrol=بنزين;Tire=إطار;Engine=محرك;Mechanic=ميكانيكي|السيارة تحتاج وقوداً=The car needs fuel|The mechanic checked the car ___.;engine;umbrella;pillow|engine|المحرك
محطة القطار|Platform=رصيف;Departure=مغادرة;Arrival=وصول;Timetable=جدول المواعيد|من أي رصيف يغادر القطار=Which platform does the train leave from|The train is on ___ three.;platform;kitchen;garden|platform|الرصيف
المرور|Crosswalk=ممر المشاة;Roundabout=دوار;Junction=تقاطع;Pavement=رصيف المشاة|اعبر من ممر المشاة=Use the crosswalk|Stop when the traffic ___ is red.;light;door;cup|light|إشارة
البنك|Exchange=يصرّف;Currency=عملة;Withdraw=يسحب;Deposit=يودع|أريد صرف بعض الدولارات=I want to exchange some dollars|I need to ___ cash from the ATM.;withdraw;cook;paint|withdraw|سحب
الفواتير|Receipt=إيصال;Discount=خصم;Total=المجموع;Invoice=فاتورة رسمية|هل أحصل على إيصال=Can I have a receipt|There is a twenty percent ___ today.;discount;cloud;river|discount|خصم
المقاسات|Size=مقاس;Fit=يناسب;Refund=استرداد;Replace=يستبدل|هذا القميص يناسبني=This shirt fits me well|This jacket is too small. It does not ___.;fit;cook;fly|fit|يناسب
الطلب في المطعم|Order=يطلب;Dish=طبق;Delicious=لذيذ;Spicy=حار|هل يمكنني أخذ طلبك=Can I take your order|The food here is really ___.;delicious;angry;heavy|delicious|لذيذ
المذاق|Sweet=حلو;Sour=حامض;Bitter=مرّ;Ingredient=مكوّن|هذا العصير حلو جداً=This juice is very sweet|A lemon usually tastes ___.;sour;sweet;salty|sour|حامض
العيادة|Symptom=عَرَض;Prescription=وصفة طبية;Allergy=حساسية;Recover=يتعافى|لدي حساسية من الغبار=I have an allergy to dust|The doctor wrote a ___ for the medicine.;prescription;ticket;map|prescription|وصفة
الصيدلية|Tablet=قرص;Syrup=شراب دوائي;Bandage=ضمادة;Dose=جرعة|خذ قرصاً بعد الطعام=Take one tablet after food|Put a ___ on the small cut.;bandage;plate;key|bandage|ضمادة
اللياقة|Workout=تمرين;Stamina=قدرة تحمل;Stretch=يتمدد;Hydrated=مرطّب|أتمرن ثلاث مرات أسبوعياً=I work out three times a week|Drink water to stay ___ during exercise.;hydrated;tired;noisy|hydrated|ترطيب
الوظائف|Colleague=زميل عمل;Interview=مقابلة عمل;Resume=سيرة ذاتية;Shift=وردية|لدي مقابلة عمل غداً=I have a job interview tomorrow|She is a helpful ___ in our team.;colleague;passenger;tourist|colleague|زميل
الاجتماعات|Meeting=اجتماع;Agenda=جدول أعمال;Deadline=موعد نهائي;Report=تقرير|الموعد النهائي يوم الخميس=The deadline is on Thursday|Please send the weekly ___ before noon.;report;sandwich;pillow|report|تقرير
البريد الإلكتروني|Attachment=مرفق;Topic=الموضوع;Recipient=المستلم;Reply=يرد|أرسلت الملف مرفقاً=I sent the file as an attachment|Please ___ to my email today.;reply;sleep;swim|reply|الرد
الدورات|Course=دورة;Lecture=محاضرة;Assignment=مهمة دراسية;Grade=درجة|المحاضرة تبدأ في العاشرة=The lecture starts at ten|I submitted my ___ on time.;assignment;ticket;sofa|assignment|مهمة
المذاكرة|Revise=يراجع;Mistake=خطأ;Pass=ينجح;Fail=يرسب|أراجع دروسي كل مساء=I revise my lessons every evening|Study well so you can ___ the exam.;pass;lose;hide|pass|النجاح
الهاتف الذكي|Charger=شاحن;Battery=بطارية;Application=تطبيق;Notification=إشعار|بطارية هاتفي منخفضة=My phone battery is low|Plug in the ___ to charge the phone.;charger;spoon;blanket|charger|شاحن
الإنترنت|Password=كلمة مرور;Connection=اتصال;Upload=يرفع;Download=ينزّل|الاتصال بطيء اليوم=The connection is slow today|Do not share your ___ with anyone.;password;pillow;ticket|password|كلمة المرور
الأعمال المنزلية|Laundry=غسيل الملابس;Vacuum=يكنس بالمكنسة;Dust=غبار;Tidy=يرتّب|أرتب غرفتي كل صباح=I tidy my room every morning|She is doing the ___ this afternoon.;laundry;football;concert|laundry|غسيل
الحديقة|Branch=غصن;Root=جذر;Soil=تربة;Bloom=يزهر|الأزهار تتفتح في الربيع=Flowers bloom in spring|Plant the seeds in rich ___.;soil;glass;paper|soil|تربة
نشرة الطقس|Forecast=توقعات الطقس;Humidity=رطوبة;Breeze=نسيم;Climate=مناخ|النشرة تتوقع مطراً غداً=The forecast says it will rain tomorrow|A cool ___ is blowing from the sea.;breeze;engine;receipt|breeze|نسيم
البيئة|Habitat=موطن طبيعي;Wildlife=حياة برية;Protect=يحمي;Species=نوع|يجب أن نحمي الحياة البرية=We must protect wildlife|The forest is the natural ___ of many birds.;habitat;airport;kitchen|habitat|موطن
الأنشطة|Gardening=بستنة;Photography=تصوير;Camping=تخييم;Volunteering=تطوع|أحب التخييم في الصحراء=I like camping in the desert|Photography is my favorite ___.;hobby;bill;medicine|hobby|هواية
البطولات|Team=فريق;Match=مباراة;Score=نتيجة المباراة;Coach=مدرب|فريقنا فاز في المباراة الأخيرة=Our team won the last match|The ___ gives instructions to the players.;coach;waiter;tailor|coach|مدرب
الفن والموسيقى|Instrument=آلة موسيقية;Concert=حفلة موسيقية;Exhibition=معرض;Gallery=معرض فني|أعزف البيانو منذ سنوات=I have played the piano for years|We visited an art ___ yesterday.;gallery;pharmacy;garage|gallery|معرض فني
الأفلام|Subtitle=ترجمة نصية;Genre=نوع فني;Episode=حلقة;Trailer=إعلان تشويقي|أشاهد الأفلام مع ترجمة=I watch movies with subtitles|The new ___ of the show starts tonight.;episode;receipt;toothbrush|episode|حلقة
السياحة|Sightseeing=مشاهدة المعالم;Guide=مرشد;Souvenir=تذكار;Itinerary=برنامج الرحلة|اشتريت تذكاراً لأختي=I bought a souvenir for my sister|The tour ___ explained the history of the city.;guide;mechanic;baker|guide|مرشد
العادات|Tradition=تقليد;Custom=عادة;Ceremony=مراسم;Hospitality=ضيافة|الضيافة جزء من ثقافتنا=Hospitality is part of our culture|Shaking hands is a common ___ here.;custom;recipe;battery|custom|عادة
الاحتفالات|Celebration=احتفال;Guest=ضيف;Decoration=زينة;Fireworks=ألعاب نارية|نستقبل الضيوف في العيد=We welcome guests on Eid|Colorful ___ lit up the sky at night.;fireworks;receipts;towels|fireworks|ألعاب نارية
الاعتذار والسماح|Apologize=يعتذر;Forgive=يسامح;Pledge=تعهّد;Trust=يثق|وعدني أن يصل مبكراً=He promised to arrive early|I want to ___ for being late.;apologize;celebrate;paint|apologize|اعتذار
المشاعر ٢|Surprised=متفاجئ;Worried=قلق;Proud=فخور;Disappointed=محبط|أنا فخور بإنجازك=I am proud of your achievement|She was ___ when she heard the good news.;surprised;hungry;heavy|surprised|متفاجئة
الطباع|Generous=كريم;Patient=صبور;Honest=صادق;Polite=مهذب|المعلم صبور مع الطلاب=The teacher is patient with students|An ___ person always tells the truth.;honest;lazy;noisy|honest|صادق
الجدولة|Schedule=جدول;Appointment=موعد;Postpone=يؤجل;Punctual=منضبط|اضطررنا لتأجيل الاجتماع=We had to postpone the meeting|Please arrive ___ for the morning session.;punctual;hungry;cloudy|punctual|منضبط
المال|Budget=ميزانية;Save=يدّخر;Spend=ينفق;Debt=دين|أحاول ادخار جزء من راتبي=I try to save part of my salary|We should plan a monthly ___.;budget;recipe;ticket|budget|ميزانية
الخدمات العامة|Library=مكتبة;Post office=مكتب بريد;Police station=مركز شرطة;Embassy=سفارة|أرسلت الطرد من مكتب البريد=I sent the parcel from the post office|You can borrow books from the public ___.;library;airport;stadium|library|مكتبة
الحرف|Carpenter=نجار;Plumber=سباك;Electrician=كهربائي;Accountant=محاسب|السباك أصلح التسرب=The plumber fixed the leak|The ___ checks the financial records.;accountant;pilot;chef|accountant|محاسب
المواد|Wood=خشب;Glass=زجاج;Metal=معدن;Cotton=قطن|هذا القميص من القطن=This shirt is made of cotton|Windows are usually made of ___.;glass;butter;salt|glass|زجاج
القياس|Length=طول;Width=عرض;Height=ارتفاع;Weight=وزن|ما وزن هذه الحقيبة=What is the weight of this bag|Measure the ___ and width of the room.;length;weather;price|length|طول
الجهات|North=شمال;South=جنوب;East=شرق;West=غرب|تشرق الشمس من الشرق=The sun rises in the east|The city is in the ___ of the country.;north;sweet;loud|north|شمال
المباني|Elevator=مصعد;Stairs=درج;Entrance=مدخل;Exit=مخرج|المصعد معطل اليوم=The elevator is out of order today|Take the ___ to the third floor.;elevator;spoon;blanket|elevator|مصعد
الأجهزة المنزلية|Blender=خلاط;Microwave=ميكروويف;Iron=مكواة;Kettle=غلاية|سخّنت الطعام في الميكروويف=I heated the food in the microwave|Use the ___ to make a smoothie.;blender;hammer;helmet|blender|خلاط
الأدوات|Hammer=مطرقة;Screwdriver=مفك;Nail=مسمار;Drill=مثقاب|أحتاج مطرقة ومسماراً=I need a hammer and a nail|Turn the screw with a ___.;screwdriver;pillow;teapot|screwdriver|مفك
الإكسسوارات|Belt=حزام;Gloves=قفازات;Scarf=وشاح;Sunglasses=نظارة شمسية|أرتدي وشاحاً في الشتاء=I wear a scarf in winter|Wear ___ to protect your eyes from the sun.;sunglasses;gloves;socks|sunglasses|نظارة
الأحذية|Sneakers=حذاء رياضي;Boots=حذاء طويل;Polish=يلمّع;Shoelaces=أربطة الحذاء|أرتدي حذاءً رياضياً للمشي=I wear sneakers for walking|Tie your ___ before you run.;shoelaces;sleeves;buttons|shoelaces|أربطة
الدعوات|Invitation=دعوة;Congratulate=يهنئ;Gather=يجتمع;Attend=يحضر|تلقيت دعوة لحفل زفاف=I received an invitation to a wedding|Let us ___ our friend on his graduation.;congratulate;borrow;hide|congratulate|تهنئة
التسوق الإلكتروني|Cart=عربة;Delivery=توصيل;Checkout=إتمام الطلب;Customer=عميل|التوصيل يستغرق يومين=Delivery takes two days|Add the item to your shopping ___.;cart;closet;garden|cart|عربة
الشكاوى|Complaint=شكوى;Issue=مشكلة;Resolve=يحل;Support=دعم فني|تواصلت مع الدعم لحل المشكلة=I contacted support to resolve the issue|The manager listened to the customer's ___.;complaint;recipe;ticket|complaint|شكوى
التعليمات|Instruction=تعليمات;Warning=تحذير;Step=خطوة;Follow=يتّبع|اتبع التعليمات بعناية=Follow the instructions carefully|Read the safety ___ before using the tool.;warning;menu;song|warning|تحذير
الأرقام والبيانات|Average=متوسط;Increase=زيادة;Decrease=انخفاض;Percentage=نسبة مئوية|ارتفعت المبيعات هذا الشهر=Sales increased this month|Find the ___ of these four numbers.;average;weather;color|average|متوسط
الأهداف|Result=نتيجة;Goal=هدف;Progress=تقدم;Cause=سبب|نحقق تقدماً جيداً=We are making good progress|What is the main ___ of the delay?;cause;ticket;pillow|cause|سبب
النقاش|Agree=يوافق;Disagree=يعارض;Suggest=يقترح;Explain=يشرح|اقترح خطة جديدة=He suggested a new plan|Could you ___ that rule again, please?;explain;sleep;cook|explain|شرح
الحجوزات|Reserve=يحجز;Cancel=يلغي;Confirm=يؤكد;Available=متاح|أريد تأكيد الحجز=I want to confirm the reservation|Please tell me if a table is ___.;available;hungry;heavy|available|متاح
الرحلات البرية|Map=خريطة;Route=مسار;Distance=مسافة;Destination=وجهة|المسافة ليست بعيدة=The distance is not far|Check the ___ before choosing the route.;map;menu;toothbrush|map|خريطة
الشواطئ|Coast=ساحل;Tide=مد وجزر;Dive=يغوص;Lifeguard=منقذ|نتمشى على الساحل مساءً=We walk along the coast in the evening|The ___ watches the swimmers.;lifeguard;baker;tailor|lifeguard|منقذ
الريف|Valley=وادٍ;Hill=تل;Cottage=كوخ;Trail=مسار مشي|المسار الجبلي جميل=The mountain trail is beautiful|There is a small village in the ___.;valley;airport;garage|valley|وادٍ
الأحياء|Neighborhood=حي;Suburb=ضاحية;Plaza=ميدان;Landmark=معلم بارز|نعيش في حي هادئ=We live in a quiet neighborhood|That tower is a famous ___ in the city.;landmark;spoon;pillow|landmark|معلم
المؤتمرات|Conference=مؤتمر;Speaker=متحدث;Audience=جمهور;Hall=قاعة|حضر المؤتمر مئات الزوار=Hundreds of visitors attended the conference|The ___ welcomed the main speaker.;audience;recipe;battery|audience|جمهور
الكتب والصحف|Article=مقال;Author=مؤلف;Chapter=فصل;Headline=عنوان رئيسي|قرأت مقالاً مفيداً=I read a useful article|Who is the ___ of this novel?;author;driver;waiter|author|مؤلف
المفردات|Synonym=مرادف;Antonym=ضد;Meaning=معنى;Pronounce=ينطق|كيف تنطق هذه الكلمة=How do you pronounce this word|What is the ___ of this word in Arabic?;meaning;ticket;weather|meaning|معنى
الاستنتاج|Clue=دليل;Evidence=إثبات;Guess=يخمّن;Prove=يثبت|يمكنك تخمين المعنى من السياق=You can guess the meaning from context|The detective found an important ___.;clue;sandwich;blanket|clue|دليل
التخطيط|Aim=غاية;Achieve=يحقق;Organize=ينظّم;Present=يعرض|نستعد للعرض الأسبوع القادم=We are preparing for next week's presentation|Hard work helps you ___ your goals.;achieve;lose;hide|achieve|يحقق
الاستعارة|Borrow=يستعير;Lend=يقرض;Return=يعيد;Share=يشارك|هل يمكنني استعارة كتابك=Can I borrow your book|Please ___ the book to the library on time.;return;paint;cook|return|يعيد
التغيير|Improve=يتحسن;Change=يتغير;Grow=ينمو;Develop=يتطور|تحسنت مهاراتي كثيراً=My skills have improved a lot|Children ___ quickly in their early years.;grow;sleep;hide|grow|ينمون
القرارات|Choice=خيار;Option=بديل;Prefer=يفضّل;Decision=قرار|اتخذنا قراراً مشتركاً=We made a joint decision|I ___ tea to coffee in the morning.;prefer;build;wash|prefer|تفضيل
الآراء|Opinion=رأي;Doubt=يشك;Believe=يؤمن;Argue=يجادل|ما رأيك في الاقتراح=What is your opinion about the suggestion|I ___ that practice makes perfect.;believe;borrow;cook|believe|اعتقاد
المسؤولية|Duty=واجب;Responsibility=مسؤولية;Task=مهمة;Complete=يكمل|أنهيت كل المهام اليوم=I completed all the tasks today|Taking care of pets is a big ___.;responsibility;weather;ticket|responsibility|مسؤولية
المدة|Duration=مدة;Period=فترة;Interval=فاصل زمني;Temporary=مؤقت|استمر الاجتماع ساعتين=The meeting lasted two hours|We will rest for a short ___ now.;period;market;glove|period|فترة
الظروف|Quickly=بسرعة;Carefully=بعناية;Quietly=بهدوء;Easily=بسهولة|اقرأ السؤال بعناية=Read the question carefully|Please speak ___ inside the library.;quietly;loudly;angrily|quietly|بهدوء
الوصول والمغادرة|Arrive=يصل;Leave=يغادر;Reach=يبلغ;Depart=يغادر رسمياً|وصلنا الفندق مساءً=We arrived at the hotel in the evening|What time does the bus ___ the station?;reach;cook;draw|reach|يبلغ
المراجعة|Summary=ملخص;Revision=مراجعة;Master=يتقن;Retain=يحتفظ|لخصت النقاط الرئيسية=I summarized the key points|Regular ___ helps you keep what you learned.;revision;ticket;pillow|revision|مراجعة`;
window.LESSONS_A2=D.trim().split('\n').map((ln,i)=>{
  const [t,w,s,c,a,x]=ln.split('|'),[sa,se]=s.split('='),[q,...o]=c.split(';');
  return {id:'a2-'+String(i+1).padStart(3,'0'),t,w:w.split(';').map(p=>p.split('=')),s:[[sa,se]],c:[[q,o,a,x]]};
});
})();
