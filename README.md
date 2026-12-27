# لغات | LUGHAT GLOBAL

منصة تفاعلية لتعلّم اللغات للناطقين بالعربية، مع مناهج متعددة اللغات ومحرك موحّد للدروس والاختبارات وتتبع التقدم.

An interactive multilingual language-learning platform for Arabic speakers, with a shared course engine, assessments, and learner progress tracking.

## الوضع الحالي

- تطبيق ويب عربي RTL متوافق مع الهواتف.
- اللغات المعلنة في سجل التطبيق: الإنجليزية والإسبانية والإيطالية والفرنسية والألمانية، بمستويات A1 إلى C1.
- التركية: A1–C1 متاحة في إصدار تجريبي بعد فحوص البنية والتكامل؛ مراجعة متحدث تركي أصلي ما زالت موصى بها.
- العربية: ما زالت مساراً مخططاً.
- تمارين للمفردات والأمثلة والاختيار من متعدد، مع أدوات الاستماع والنطق والتدرب على التحدث بحسب دعم المتصفح.
- اختبار تحديد مستوى، مراجعة الأخطاء، مراجعة متباعدة للمفردات، ونقاط خبرة وسلسلة تعلم.
- حفظ التقدم محلياً مع فصل بيانات كل لغة.
- شهادات إتمام قابلة للطباعة، ووضع داكن، وتصميم متجاوب، ودعم PWA.

> حالة السجل والاختبارات الآلية لا تعني وحدها إثبات جودة تحريرية كاملة أو نجاح كل ميزات الصوت على كل جهاز. يلزم اختبار استخدام فعلي قبل إعلان الجاهزية النهائية.

## الملفات الأساسية

| الملف | الوظيفة |
|---|---|
| `index.html` | واجهة التطبيق ومحرك التعلم |
| `a1.js` – `c1.js` | محتوى مستويات اللغة الإنجليزية |
| `es-a1.js` – `es-c1.js` | محتوى مستويات الإسبانية |
| `it-a1.js` – `it-c1.js` | محتوى مستويات الإيطالية |
| `fr-a1.js` – `fr-c1.js` | محتوى مستويات الفرنسية |
| `de-a1.js` – `de-c1.js` | محتوى مستويات الألمانية |
| `languages.json` | سجل اللغات وحالة الإتاحة وخرائط ملفات المناهج |
| `course-registry.js` | التحقق من سجل اللغات وتحميل المناهج |
| `learner-store.js` | تخزين تقدم مستقل لكل لغة |
| `scripts/validate-courses.mjs` | اختبارات بنية المناهج والتكامل ومحركات التعلم |
| `scripts/validate-published-courses.mjs` | فحص مستقل للغات والمستويات المعلنة قبل النشر |

## حالة اللغات والإصدارات

- الإنجليزية: A1–C1 في سجل الإتاحة.
- الإسبانية: A1–C1 في سجل الإتاحة.
- الإيطالية: A1–C1 في سجل الإتاحة.
- الفرنسية: A1–C1 في سجل الإتاحة.
- الألمانية: A1–C1 في سجل الإتاحة (500 درس)، مع اختبارات تكامل وتحميل وصوت وتحديد مستوى.
- التركية: A1–C1 منشورة تجريبياً عبر سجل اللغات.
- العربية: ما زالت مخططة.

تحدد `languages.json` الملفات ومستويات كل لغة. لا يُعد وجود ملف درس وحده دليلاً على إتاحة اللغة؛ يجب أن تكون اللغة مسجلة كـ `available` وأن تجتاز فحوص النشر والتكامل.

## فحص الجودة

شغّل محلياً:

```bash
node scripts/validate-courses.mjs
```

يتحقق سير GitHub Actions من صياغة الملفات، وبنية الدروس، ومعرّفاتها، والمفردات والأمثلة والأسئلة والإجابات، وسجل اللغات، وعزل تقدم المتعلم، ومعايرة اختبار تحديد المستوى، وتكامل الصوت واختيار locale، ومناهج اللغات المعلنة. كما توجد فحوص تكرار للمحتوى.

آخر تشغيل ناجح بعد دمج الألمانية: [Validate LUGHAT GLOBAL](https://github.com/Motivity-AI/lughat-/actions/runs/51776988998)، وشمل فحص 500 درس ألماني وتكامل المناهج والصوت وتحديد المستوى. كما نجح نشر GitHub Pages في [Pages build and deployment](https://github.com/Motivity-AI/lughat-/actions/runs/51776987225). نجاح الاختبارات الآلية لا يغني عن اختبار الاستخدام الفعلي على أجهزة ومتصفحات متعددة.

## التشغيل المحلي

```bash
python3 -m http.server 8000
```

ثم افتح `http://localhost:8000`.

> ملاحظة: Service Worker يحتاج إلى HTTPS أو localhost. بعض ميزات الصوت والميكروفون تعتمد على دعم المتصفح وإذن المستخدم.

## النشر على GitHub Pages

1. افتح **Settings → Pages**.
2. اختر **Deploy from a branch**.
3. اختر الفرع `main` والمجلد `/(root)` بعد اعتماد التغييرات النهائية.
4. تحقق من الموقع المنشور، وجرّب اختيار كل لغة وفتح درس وحفظ التقدم وإعادة تحميل الصفحة.
5. اختبر الصوت والميكروفون على متصفحات وأجهزة مدعومة، ولا تعتبر نجاح نشر Pages دليلاً على نجاح هذه الوظائف.

## خارطة الطريق

- استكمال التدقيق التحريري والتربوي للمناهج المنشورة، لا الاكتفاء بفحوص البنية.
- إكمال اختبار قبول شامل لكل لغة ومستوى على الواجهة الفعلية.
- تحسين دقة تحديد المستوى بمعايير أدلة كافية لكل مستوى.
- توسيع المناهج إلى C2 بعد توفير محتوى واختبارات موثوقة.
- إضافة التركية والعربية بعد استيفاء عقد النشر والاختبارات.
- تطوير مدرس محادثة ذكي ومزامنة سحابية اختيارية وآمنة.

## الأمان والخصوصية

- لا تضع مفاتيح API أو أسرار الخوادم داخل ملفات الواجهة العامة.
- لا تُرسل بيانات المتعلم إلى خدمة خارجية دون توضيح الغرض والحصول على موافقته.
- أي مزامنة أو ميزات ذكاء اصطناعي مستقبلية يجب أن تستخدم خادماً وسيطاً آمناً.

## سياسة التطوير

يتم التطوير على فروع مستقلة ومراجعة التغييرات قبل دمجها في `main`. يجب الحفاظ على معرّفات الدروس وتوافق بيانات التقدم، واختبار الاستيراد والتصدير والتقدم المحفوظ عند كل تغيير يمس نموذج البيانات.

## تطبيقات Android وiOS

يُجهّز المشروع تطبيقات الهاتف باستخدام Capacitor 9 مع إبقاء واجهة الويب ومحرك الدروس وملفات المناهج مشتركة، وتُولّد أيقونات التطبيق وشاشات البداية من شعار LUGHAT الرسمي. يقوم `scripts/prepare-mobile.mjs` بقراءة سجل اللغات وتجهيز جميع ملفات الدروس المسجلة ومحرك التقدم وملفات الشهادات داخل `www/`.

### المتطلبات

- Node.js 24 أو أحدث.
- Android: Android Studio وAndroid SDK.
- iOS لاحقاً: جهاز Mac مع Xcode 27 أو أحدث متوافق مع Capacitor 9، وحساب Apple Developer للنشر. تم تجهيز محرك تعرّف صوتي أصلي مشترك لأندرويد وiOS، والطباعة عبر نافذة الطباعة الأصلية، مع إضافة أوصاف أذونات الكلام والميكروفون المطلوبة في Info.plist.

### تجهيز Android

```bash
npm install
npm run mobile:validate
npm run mobile:add:android
npx cap sync android
npx cap open android
```

يمكن تشغيل التطبيق على هاتف فعلي من Android Studio، ثم إنشاء Android App Bundle (AAB) موقّع للنشر على Google Play. سير GitHub Actions يبني APK تجريبياً غير موقّع للاختبار، وليس إصدار المتجر.

### تجهيز iOS لاحقاً

```bash
npm install
npm run mobile:validate
npm run mobile:add:ios
npx cap sync ios
npx cap open ios
```

يُبنى ويُوقّع إصدار iOS من Xcode على macOS، ثم يُختبر عبر TestFlight قبل App Store.

### الحفاظ على بيانات المتعلم

تظل ملفات المناهج ومحرك التعلم وبيانات كل لغة ضمن الحزمة. لكن تقدم المتعلم المحلي في المتصفح لا ينتقل تلقائياً إلى مساحة التطبيق الأصلية، لأن لكل منهما مخزناً منفصلاً. قبل الانتقال من الموقع إلى التطبيق، يجب تصدير نسخة احتياطية شاملة من داخل LUGHAT واستيرادها في التطبيق. جرى توسيع النسخة الاحتياطية لتشمل تقدم جميع اللغات المحفوظة، لا اللغة النشطة فقط، مع دعم المشاركة الأصلية للملف على الأجهزة المتوافقة. يجب اختبار التصدير والاستيراد على Android وiOS قبل الإصدار العام. تثبيت التطبيق لا يحذف بيانات الموقع.

### بوابة ما قبل النشر

لا يُعلن الإصدار جاهزاً حتى يجتاز اختباراً على أجهزة فعلية يشمل كل اللغات والمستويات، حفظ واستعادة التقدم، العمل دون اتصال، الصوت والنطق، الميكروفون، اختيار الملفات، الشهادات والطباعة/مشاركة PDF، وتحديث التطبيق دون فقد البيانات. APK التجريبي الآلي وحده لا يثبت اجتياز هذه الاختبارات ولا يمثل إصدار متجر موقّعاً.

### Signed iOS release

A signed App Store IPA can be built manually from Actions after adding these repository secrets: `IOS_DISTRIBUTION_CERTIFICATE_P12_BASE64`, `IOS_DISTRIBUTION_CERTIFICATE_PASSWORD`, `IOS_PROVISIONING_PROFILE_BASE64`, and `IOS_TEAM_ID`. The workflow imports signing material into a temporary runner keychain, exports an IPA artifact, and removes temporary signing files afterward. It does not automatically upload to App Store Connect; device QA and a deliberate TestFlight submission remain required.

### Signed Android release

A signed Play Store App Bundle can be built manually from Actions after adding these repository secrets: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, and `ANDROID_KEY_PASSWORD`. The workflow also asks for the next unused Play Console `versionCode` and a release version. It never stores the upload key or passwords in Git. The signed AAB is uploaded as a short-lived build artifact; Play Console submission remains a deliberate release action after device QA.

## أمان إصدار Android في Google Play

إصدار AAB الموقّع يُبنى يدوياً ولا يُنشر تلقائياً. يلزم إضافة أسرار GitHub Actions التالية: `ANDROID_KEYSTORE_BASE64` و`ANDROID_KEYSTORE_PASSWORD` و`ANDROID_KEY_ALIAS` و`ANDROID_KEY_PASSWORD`. أنشئ مفتاح الرفع مرة واحدة، واحتفظ بنسخة آمنة خارج GitHub، ولا ترفع ملف `.jks` إلى المستودع.

شغّل سير **Build signed LUGHAT Android App Bundle** يدوياً، وأدخل رقم الإصدار ورقم `versionCode` التالي غير المستخدم في Google Play Console. ينتج السير ملف AAB موقّعاً للمراجعة فقط؛ يتطلب النشر اختباراً على جهاز فعلي ورفعاً يدوياً إلى Play Console. لا ترسل كلمات مرور المفتاح أو ملفه في المحادثات.


## اختبارات الأجهزة الفعلية قبل النشر

راجع [قائمة اختبار Android وiPhone ونقل تقدم المتعلم](MOBILE_DEVICE_QA.md) قبل أي إصدار عام. نجاح CI أو وجود APK/محاكي لا يُعد بديلاً عن اختبار الجهاز الحقيقي واستعادة النسخة الاحتياطية متعددة اللغات.
