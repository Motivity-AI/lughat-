# LUGHAT GLOBAL — Store listing and privacy review

This is a publication draft, not a declaration that the app has been approved by Google Play or Apple.

## Product identity

- App name: LUGHAT GLOBAL
- Android application ID / iOS bundle ID: `com.motivity.lughatglobal`
- Proposed release: `1.0.0`
- Category: Education
- Primary listing language: Arabic
- Secondary listing language: English
- Support website: https://motivity-ai.github.io/lughat-/support.html
- Privacy policy: https://motivity-ai.github.io/lughat-/privacy.html

## Google Play listing — Arabic

### Short description

تعلّم اللغات خطوة بخطوة، وتابع تقدمك وإنجازاتك في مكان واحد.

### Full description

افتح عالماً جديداً من اللغات مع LUGHAT GLOBAL — تجربة تعلّم تجمع الدروس والتدريب والمراجعة في تطبيق واحد.

**تعلّم بطريقتك**
- اختر اللغة التي تريد تعلمها من اللغات المتاحة.
- انتقل عبر مستويات CEFR من A1 إلى C1 بحسب المنهج المتاح لكل لغة.
- تدرب على المفردات والجمل والاستيعاب والأسئلة التفاعلية.
- راجع أخطاءك وعد إلى الكلمات والمهارات التي تحتاج إلى تدريب إضافي.
- شارك في محادثات واقعية متعددة الخطوات، واختر ردوداً أو اكتب إجاباتك الحرة لتتغير متابعة الحوار بحسب مقصدك.
- أمْلِ ردودك صوتياً على الأجهزة واللغات المدعومة، ثم راجع النص وعدّله قبل الإرسال.

**تابع رحلتك**
- احتفظ بتقدمك وإنجازاتك لكل لغة بصورة مستقلة على جهازك.
- تابع نقاط الخبرة وسلسلة التعلم ومراجعاتك.
- أنشئ نسخة احتياطية من تقدمك واستعدها عند تغيير الجهاز.

**تدرب على النطق**
- استخدم ميزات النطق والتعرف على الكلام عندما تكون مدعومة على جهازك ولغتك.
- لاستخدام الميكروفون، ابدأ تمرين النطق بنفسك وامنح الإذن عند الطلب.

تتضمن النسخة الحالية مناهج الإنجليزية والإسبانية والإيطالية والألمانية والفرنسية. كما تتوفر مناهج التركية والروسية والسواحلية بصفة تجريبية، مع استمرار المراجعة التحريرية وتحسين النطق.

ابدأ بخطوتك الأولى، واجعل كل درس تقدماً جديداً.

## Apple App Store listing — Arabic

- Subtitle: تعلّم اللغات بطريقتك
- Promotional text: لغات متعددة، دروس تفاعلية، ومتابعة لتقدمك في مكان واحد.
- Description: استخدم وصف Google Play أعلاه بعد مراجعته ليتوافق مع حدود الحقول ومتطلبات App Store Connect.
- Keywords (draft): لغات,تعلم,إنجليزية,إسبانية,إيطالية,فرنسية,ألمانية,روسية,تركية,مفردات,نطق

## English listing draft

### Short description

Learn languages step by step with interactive lessons, practice, and progress tracking.

### Full description

LUGHAT GLOBAL brings language lessons, interactive practice, review, and learning progress together in one app.

- Explore the languages currently available in the course catalogue.
- Follow CEFR learning paths from A1 to C1 where a course level is available.
- Practice vocabulary, sentences, comprehension, and interactive questions.
- Enter realistic multilingual conversations with response choices, free-form replies, and follow-up dialogue that adapts to the intent of your reply.
- Use optional speech-to-text dictation on supported devices and languages, then review and edit the transcript before submitting.
- Review mistakes and revisit material that needs more practice.
- Track progress independently for each language on your device.
- Export and restore a learner backup when moving to another device.
- Practice real-life conversations with contextual response choices and adaptive follow-up turns.
- Use speech practice and optional speech-to-text dictation on supported devices and languages.

Current course catalogue: English, Spanish, Italian, German, and French, with Turkish, Russian, and Swahili marked as beta courses while editorial and pronunciation review continues.

LUGHAT GLOBAL is designed to help learners build a consistent study habit, one lesson at a time.

## Privacy and data handling — implementation review required before declaration

The current app source inspected for this draft indicates:

- Learner progress is stored in browser/WebView local storage, separated by language.
- The learner may enter a display name; it is part of the learner state stored locally.
- The app provides an explicit backup export/import flow. A backup file can contain progress from multiple languages; the learner chooses where to save or share it. The app currently limits imported JSON backup files to 10 MB.
- The native speech-recognition bridge is invoked only when the learner starts a pronunciation exercise. The app requests speech-recognition permission at that point.
- The inspected app entry point, learner store, course registry, and native speech bridge did not show an analytics SDK or an account sign-in service. This is a scoped source inspection, not a complete legal or dependency audit.
- Speech recognition may be processed by the operating system's speech service. Confirm the current Apple/Google platform disclosures and the behaviour of supported devices before completing store privacy forms.

### Do not submit privacy declarations until these are verified

1. Review every dependency and native plugin, including its data collection and third-party processing disclosures.
2. Test Android and iOS permission prompts and confirm microphone access is never requested on app launch.
3. Verify backup export/import on both platforms and document that files are controlled by the learner.
4. Publish and review the public privacy policy at https://motivity-ai.github.io/lughat-/privacy.html; support contact: iaraby309@gmail.com.
5. Complete Google Play Data safety and Apple App Privacy disclosures based on the final release binary and SDK behaviour — do not infer answers from the absence of analytics code alone.

## Current policy gates — reviewed 31 December 2026

- Google Play requires new apps and app updates submitted from 31 August 2026 to target Android 16 (API level 36) or higher. Verify the generated Android release target before the first upload and again before every later update: https://support.google.com/googleplay/android-developer/answer/11926878
- Complete the Play Console Data safety form from the final dependency, native-plugin and release-binary audit. The microphone/speech-recognition flow and any system speech provider must be disclosed accurately; do not infer declarations only from source-code inspection: https://support.google.com/googleplay/android-developer/answer/10144311
- Keep the privacy policy accessible both from the store listing and inside the app. The app footer now links directly to the public policy and support page.
- Complete Apple App Privacy details from the final binary, SDK and speech-service behaviour; keep the answers aligned with the public policy: https://developer.apple.com/support/user-privacy-and-data-use/
- Complete age rating, target-audience and content declarations in each console. The general educational positioning does not replace the platform questionnaires.
- TestFlight distribution and App Store submission are separate steps; a simulator build is not an IPA and is not a TestFlight build: https://developer.apple.com/testflight/ and https://developer.apple.com/app-store/review/guidelines/

## Store assets still required

- Real Android phone screenshots at supported store dimensions.
- Real iPhone screenshots for the required display classes.
- Google Play feature graphic (1024 × 500).
- Final app icon exports generated from the approved brand artwork.
- Support URL: https://motivity-ai.github.io/lughat-/support.html; public privacy policy URL: https://motivity-ai.github.io/lughat-/privacy.html; support email: iaraby309@gmail.com.
- Store age/content rating and target audience declarations.
- Final review of all Arabic and English store text.

## Release gate

A debug APK and an iOS Simulator build are engineering QA artifacts only. Public store release requires signed production builds, real-device QA, store metadata, privacy declarations, and a deliberate submission/review process. Do not claim the app is live in either store until the store listing is approved and publicly available.
