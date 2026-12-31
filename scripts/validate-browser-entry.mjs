import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const css = read('styles.css');
const sw = read('sw.js');

assert.match(html, /<!doctype html>/i, 'index.html must declare HTML5');
assert.match(html, /<html\b[^>]*lang="ar"[^>]*dir="rtl"/i, 'Arabic RTL document root is required');
assert.match(html, /<main\b[^>]*id="app"/i, 'application main landmark is required');
assert.match(html, /id="languageSearch" type="search"/, 'home language explorer must provide an accessible search field');
assert.match(html, /data-a="languageFilter"/, 'home language explorer must expose functional filter controls');
assert.match(html, /function applyLanguageFilters\(\)/, 'language explorer must implement client-side filtering');
assert.match(html, /data-language-stage=/, 'language cards must expose release stage for filtering');
assert.match(html, /const stable=languages\.filter\(item=>item\.status==='available'&&item\.releaseStage!=='beta'\)\.length/, 'language explorer must count stable courses separately from beta courses');
assert.match(html, /const beta=languages\.filter\(item=>item\.status==='available'&&item\.releaseStage==='beta'\)\.length/, 'language explorer must disclose beta course count separately');
assert.match(html, /مناهج معتمدة/, 'language explorer must label stable course count as approved');
assert.match(html, /مسارات تجريبية/, 'language explorer must label beta course count separately');
assert.match(html, /تجريبية · مراجعة مستمرة/, 'beta language cards must be clearly marked as under review');
assert.match(html, /معتمدة · ابدأ الآن/, 'stable language cards must be clearly marked as approved');
assert.match(html, /المناهج المعتمدة اجتازت فحوصات النشر الأساسية/, 'language explorer must explain the difference between release stages');
assert.match(html, /\['stable','معتمدة'\]/, 'stable filter must use an accurate approved label');

assert.match(html, /id="languageNoResults"/, 'language explorer must provide an empty-search state');
assert.match(html, /class="cefr-roadmap"/, 'learner dashboard must show the five-level CEFR roadmap');
assert.match(html, /function vHome\(\)[\s\S]*?const levelRoadmap=ORD\.map/, 'CEFR roadmap must derive each level from the active course data');
assert.match(html, /class="learner-profile" aria-label="ملف المتعلم"/, 'home dashboard must show the personal learner identity');
assert.match(html, /id="profileName"[^>]*maxlength="40"/, 'learner name must be editable with a safe length limit');
assert.match(html, /data-a="saveProfileName"/, 'learner profile must expose an explicit save action');
assert.match(html, /saveProfileName\(\)[\s\S]*?S\.name=name;save\(\)/, 'learner name must persist through the existing progress store');
assert.match(html, /اسم اختياري يُحفظ مع تقدمك الحالي/, 'learner identity must explain local-only optional storage');
assert.ok(html.includes("<details class=\"learner-settings\" ${S.name?'':'open'}>"), 'profile editor must stay compact for returning learners and open for unnamed learners');
assert.ok(html.includes('<summary><span>✏️ تخصيص اسمك</span><small>اختياري · يظهر على شهاداتك</small></summary>'), 'profile editor must have an accessible disclosure summary');
assert.match(css, /\.learner-settings>summary:focus-visible/, 'profile disclosure must expose a visible keyboard focus state');
assert.match(css, /\.learner-profile:after/, 'learner identity card must use the refined visual treatment');

assert.match(html, /class="cefr-step"[\s\S]*?aria-pressed=/, 'CEFR roadmap level controls must expose their selected state');
assert.match(html, /cefr-step-track"[\s\S]*?role="progressbar"/, 'CEFR roadmap progress must be accessible to assistive technology');
assert.match(html, /data-a="lv" data-v="\$\{level\}"/, 'CEFR roadmap must reuse the existing level navigation action');


// First-run onboarding: explain the product, installation, and next steps without
// overwriting learner progress or interrupting returning learners.
assert.match(html, /const WELCOME_KEY='lughat_welcome_seen_v1'/, 'welcome dismissal must have a stable first-run key');
assert.match(html, /function showWelcome\(\)[\s\S]*?hasLearnerHistory[\s\S]*?S\.xp[\s\S]*?S\.done[\s\S]*?localStorage\.setItem\(WELCOME_KEY,'1'\)/, 'returning learners with saved progress must not be interrupted by first-run onboarding');
assert.match(html, /لغات منصة تفاعلية تساعدك على تعلّم لغات العالم/, 'welcome must explain what LUGHAT is');
assert.match(html, /على iPhone \/ iPad:[\s\S]*?Safari[\s\S]*?إضافة إلى الشاشة الرئيسية/, 'welcome must explain iOS home-screen installation');
assert.match(html, /على Android:[\s\S]*?Chrome[\s\S]*?إضافة إلى الشاشة الرئيسية/, 'welcome must explain Android installation');
assert.match(html, /على الكمبيوتر:[\s\S]*?تثبيت LUGHAT[\s\S]*?Chrome أو Edge/, 'welcome must explain desktop installation');
assert.match(html, /guide-actions[\s\S]*?data-a="\$\{final\?'dismissWelcome':'guideNext'\}"[\s\S]*?ابدأ رحلتي/, 'welcome must provide a clear start action');
assert.match(html, /data-a="installWelcome"/, 'welcome must expose native installation when the browser offers it');
assert.match(css, /guide-actions \.go/, 'welcome guide must move keyboard focus to its primary action');

assert.match(html, /function vResult\(\)[\s\S]*?const lessonMisses=steps\.filter/, 'lesson results must derive unresolved mistakes from the current lesson');
assert.match(html, /lesson-review-list[\s\S]*?راجع أخطاء هذا الدرس/, 'lesson results must show a focused list and a targeted retry action');
assert.match(html, /reviewLesson\(\)[\s\S]*?id:'review-lesson-'/, 'learners must be able to retry only mistakes from the completed lesson');
assert.match(html, /dueMissed[\s\S]*?المراجعة المتباعدة/, 'missed vocabulary must be visibly connected to spaced repetition');
assert.match(html, /S\.srs\[s\.word\]\.due<=today\(\)/, 'missed vocabulary due dates must be respected');

assert.match(html, /const stepNames=\{vocab:'المفردات',mcq:'اختر الإجابة',read:'فهم المقروء',listen:'الاستماع',type:'التدريب الكتابي',build:'تركيب الجملة'\}/, 'lesson screen must identify the current exercise type');
assert.ok(html.includes('const progressLabel=`السؤال ${idx+1} من ${steps.length}`;'), 'lesson screen must show the current question count');
assert.match(html, /role="progressbar" aria-label="تقدم الدرس" aria-valuemin="0" aria-valuemax="100" aria-valuenow=/, 'lesson progress must expose accessible progressbar semantics');
assert.match(html, /class="fb" role="status" aria-live="polite"/, 'lesson feedback must be announced to assistive technology');
assert.match(html, /متابعة الدرس ←|إنهاء الدرس 🎓/, 'lesson continuation action must be explicit');

assert.match(html, /function activeLanguageName\(\)/, 'lesson translation prompts must resolve the active course native name');
assert.match(html, /ru:'Здравствуйте! Как дела\? Я изучаю русский язык\.'/ , 'Russian speech settings must preview a real Russian phrase instead of the English fallback');

assert.match(html, /prompt:'اكتب الترجمة باللغة '\+activeLanguageName\(\)/, 'lesson writing prompt must name the selected target language rather than assume English');
assert.match(html, /id="ty" dir="\$\{s\.arTarget\?'rtl':'ltr'\}" aria-label=/, 'typed answers must expose the correct writing direction and accessible language label');


assert.match(html, /document\.addEventListener\(['"]input['"],e=>\{[\s\S]*?e\.target\.id==='languageSearch'/, 'language search must respond to input without reloading the page');
assert.match(html, /نسخة تجريبية/, 'beta language courses must be visibly identified');
assert.match(html, /arabicNames=\{[^}]*ru:'الروسية'/, 'language search must include Arabic language-name aliases');
assert.match(html, /property="og:url" content="https:\/\/motivity-ai\.github\.io\/lughat-\/"/, 'social share URL must match the canonical Pages URL');
assert.match(html, /addEventListener\(['"]error['"],function\(e\)\{[\s\S]*?target\.tagName===['"]SCRIPT['"][\s\S]*?\},true\)/, 'startup diagnostics must capture non-bubbling script resource errors');
assert.match(html, /<\/body>\s*<\/html>\s*$/i, 'index.html must close body and html explicitly');
assert.match(html, /<link\s+rel="manifest"\s+href="\.\/manifest\.webmanifest"/i, 'PWA manifest link is required');
assert.match(html, /navigator\.serviceWorker\.register\(['"]\.\/sw\.js['"]/i, 'service worker registration must point to sw.js');

const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
assert.ok(scriptTags.length > 0, 'index.html must contain application scripts');
let externalCount = 0;
let inlineCount = 0;
for (const [index, match] of scriptTags.entries()) {
  const attrs = match[1];
  const source = attrs.match(/\bsrc=["']([^"']+)["']/i)?.[1];
  if (source) {
    assert.ok(!/^(?:https?:)?\/\//i.test(source), 'unexpected remote executable script: ' + source);
    const file = source.split(/[?#]/, 1)[0].replace(/^\.\//, '');
    assert.ok(file && fs.existsSync(path.join(root, file)), 'missing script referenced by index.html: ' + source);
    const js = read(file);
    new vm.Script(js, { filename: file });
    externalCount++;
  } else if (match[2].trim()) {
    new vm.Script(match[2], { filename: 'index.html:inline-' + (inlineCount + 1) });
    inlineCount++;
  }
}
assert.ok(externalCount >= 1, 'external runtime scripts must be loaded');
assert.ok(inlineCount >= 1, 'application bootstrap script must exist');

const manifest = JSON.parse(read('manifest.webmanifest'));
assert.ok(manifest.name && manifest.start_url && manifest.icons?.length, 'PWA manifest is incomplete');
new vm.Script(sw, { filename: 'sw.js' });
assert.match(sw, /const CACHE_NAME = 'lughat-app-v\d+';/, 'service worker cache version must be explicit');
const appShell = sw.match(/const APP_SHELL = \[([\s\S]*?)\];/)?.[1];
assert.ok(appShell, 'service worker app shell must be declared');
const cached = new Set([...appShell.matchAll(/'\.\/([^']+)'/g)].map(item => item[1]));
for (const file of ['index.html', 'languages.json', 'manifest.webmanifest', 'icon.svg', 'speech-engine.js', 'course-registry.js', 'learner-store.js', 'backup-integrity.js', 'course-session.js', 'language-runtime.js', 'placement-engine.js']) {
  assert.ok(cached.has(file), 'service worker app shell missing ' + file);
  assert.ok(fs.existsSync(path.join(root, file)), 'app shell asset does not exist: ' + file);
}
for (const match of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
  const file = match[1].split(/[?#]/, 1)[0].replace(/^\.\//, '');
  assert.ok(cached.has(file), 'service worker does not precache runtime script: ' + file);
}
console.log('Browser entry validated: ' + externalCount + ' external scripts, ' + inlineCount + ' inline scripts, ' + cached.size + ' offline assets.');

assert.match(html, /function vSrs\(\)/, 'smart review center must be present');
assert.match(html, /مركز المراجعة الذكية/, 'smart review center must have a clear title');
assert.match(html, /aria-valuenow="'\+pct\+'"/, 'review mastery progress must be accessible');
assert.match(html, /srsStart\(\)/, 'due review must have a dedicated start action');
assert.match(html, /Number\(a\[1\]\.due\)-Number\(b\[1\]\.due\)\|\|Number\(a\[1\]\.box\|\|0\)-Number\(b\[1\]\.box\|\|0\)/, 'spaced repetition must prioritize earliest due and least mastered words');

assert.ok(html.includes('data-a="srs">🧠 مركز المراجعة (${due})</button>'), 'review center must remain accessible even when no words are due today');

assert.match(html, /const responseMs=Math\.max\(0,Math\.min\(120000,Date\.now\(\)-stepStartedAt\)\)/, 'answer response time must be measured safely');
assert.match(html, /stats\.recentMs=recent\.slice\(-5\)/, 'adaptive review must use a bounded recent response-time window');
assert.match(html, /stats\.correct=Math\.max\(0,Number\(stats\.correct\)\|\|0\)\+\(right\?1:0\)/, 'adaptive review must track correct answers');
assert.match(html, /stats\.wrong=Math\.max\(0,Number\(stats\.wrong\)\|\|0\)\+\(right\?0:1\)/, 'adaptive review must track mistakes');
assert.match(html, /confidenceFactor=right&&stats\.attempts>=3&&accuracy>=\.85&&averageMs<=6000\?1\.25/, 'fast consistent recall may modestly extend review interval');
assert.ok(html.includes('averageMs>=18000)?0.75:1'), 'slow recall gently shortens the interval without marking a correct answer wrong');
assert.match(html, /const accuracyOf=r=>/, 'review center must calculate learner accuracy per word');
assert.match(html, /استدعاء سريع/, 'review center must communicate recall-speed insight');

assert.match(html, /function nextBadgeProgress\(\)/, 'achievement roadmap must calculate the next unearned milestone');
assert.match(html, /14 يوماً متتالياً[\s\S]*?600 XP أسبوعياً/, 'achievement catalogue must include longer-term milestones');
assert.match(html, /class="next-achievement"/, 'home dashboard must highlight the next achievement');
assert.match(html, /aria-label="التقدم نحو الإنجاز التالي"/, 'next achievement progress must be accessible');
assert.match(html, /أتممت جميع الإنجازات المتاحة/, 'achievement roadmap must provide a completion state');

assert.match(html, /class="home-insights"/, "home dashboard must show quick progress insights");
assert.match(html, /aria-label="ملخص تقدمك السريع"/, "quick insights must have an accessible section label");
assert.match(html, /مراجعات مستحقة/, "quick insights must surface due spaced-repetition reviews");
assert.match(html, /insight-action[^]*data-a="srs"/, "due review insight must open the review center");
