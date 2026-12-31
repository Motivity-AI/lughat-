import fs from 'node:fs';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const read = path => fs.readFileSync(new URL(path, root), 'utf8');
const html = read('index.html');
const catalogue = JSON.parse(read('languages.json'));
const sw = read('sw.js');
const mode = read('conversation-mode.js');

for (const [label, pattern] of [
  ['Arabic document language and direction', /<html lang="ar" dir="rtl">/],
  ['descriptive page title', /<title>[^<]*LUGHAT GLOBAL/],
  ['search description', /<meta name="description" content="[^"]{40,}">/],
  ['canonical URL', /<link rel="canonical" href="https:\/\/motivity-ai\.github\.io\/lughat-\/">/],
  ['Open Graph title and description', /<meta property="og:title"/],
  ['social preview URL', /<meta property="og:url" content="https:[/][/]motivity-ai[.]github[.]io[/]lughat-[/]">/],
  ['font preconnect', /<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>/],
  ['accessible skip link', /<a class="skip-link" href="#app">/],
  ['main landmark', /<main id="app" tabindex="-1" aria-label=/],
  ['no-script fallback', /<noscript>[\s\S]*?JavaScript[\s\S]*?<\/noscript>/]
]) assert.match(html, pattern, `Missing ${label}`);

for (const [label, pattern] of [
  ['first-visit welcome dialog', /setAttribute\('role','dialog'\)[\s\S]*?welcomeTitle/],
  ['iPhone installation instructions', /إضافة إلى الشاشة الرئيسية/],
  ['Android installation instructions', /Android/],
  ['reopenable welcome guide', /data-a="welcome"/],
  ['first-visit completion persistence', /WELCOME_KEY='lughat_welcome_seen_v1'/]
]) assert.match(html, pattern, `Missing ${label}`);

for (const [label, pattern] of [
  ['learner journey hero', /class="journey-hero"[^]*?journeyTitle/],
  ['resume learning action', /data-a="resume">▶ واصل رحلتك الآن/],
  ['first lesson action', /firstLesson\.id/],
  ['level placement action', /data-a="place"/],
  ['selected language and progress summary', /journey-meta[^]*?درس مكتمل[^]*?يوم متواصل/]
]) assert.match(html, pattern, `Missing ${label}`);


assert.ok(!catalogue.languages.some(item => item.code === 'ar' || item.name === 'Arabic'), 'Arabic must not be offered as a learning course');
assert.match(html, /function languagePicker\(\)[\s\S]*?filter\(item=>item\.code!=='ar'\)/, 'Arabic learning must be excluded from the language picker');
assert.match(html, /language-explorer-head[\s\S]*?language-levels[\s\S]*?language-card-cta/, 'Creative language cards must show identity, CEFR levels, and a clear action');


assert.match(html, /LUGHAT_LEARNER_STORE\.read\(item\.code\)/, 'Language cards must read independent saved progress for each language');
assert.match(html, /aria-valuenow="'\+percent\+'"/, 'Language cards must expose an accessible real progress value');
assert.match(html, /count>=100\?'level-done'/, 'Completed CEFR levels must be visibly distinguished');
assert.match(html, /التقدم محفوظ بصورة مستقلة لكل لغة/, 'Learners must be told that progress is stored independently per language');


assert.match(html, /const WEEKLY_GOAL=300/, 'Weekly XP goal must be defined');
assert.match(html, /function weeklyXP\(\)[\s\S]*?function badgeUnlocked/, 'Weekly XP must be calculated from the learner XP history');
assert.match(html, /s:7[\s\S]*?w:300/, 'Seven-day streak and weekly XP milestones must exist');
assert.match(html, /aria-valuenow="\$\{Math\.min\(WEEKLY_GOAL,weekTotal\)\}"/, 'Weekly goal progress must be accessible and capped');
assert.match(html, /const earnedCerts=ORD\.filter\(level=>S\.certs\[level\]\)/, 'Certificate shelf must only show certificates actually earned');
assert.match(html, /data-a="viewcert" data-v="'\+level\+'"/, 'Earned certificates must link to their level certificate');

assert.match(html, /function newCertificateId\(\)/, 'New certificates must receive unique identifiers');
assert.match(html, /id:newCertificateId\(\)/, 'Newly issued certificates must persist their identifier');
assert.match(html, /copycert\(v\)/, 'Learners must be able to copy a public verification link');
assert.match(html, /السجل العام/, 'Certificate UI must clearly disclose that public issuer registration is required');
assert.match(sw, /'\.\/verify\.html'/, 'Offline shell must include the public certificate verifier');
assert.match(sw, /'\.\/certificates\/registry\.json'/, 'Offline shell must include the certificate registry');
const verifier = read('verify.html');
assert.match(verifier, /certificates\/registry\.json/, 'Public verifier must consult the published certificate registry');
assert.match(verifier, /لم يتم العثور على شهادة مسجلة بهذا الرقم/, 'Unknown certificate IDs must never be marked as verified');
const registry = JSON.parse(read('certificates/registry.json'));
assert.ok(Array.isArray(registry.certificates), 'Public certificate registry must expose a certificates array');

assert.match(verifier, /item.status==='valid'/, 'Revoked certificates must not be presented as valid');
const issuerWorkflow = read('.github/workflows/register-certificate.yml');
assert.match(issuerWorkflow, /workflow_dispatch:/, 'Certificate registration must be manually triggered by an authorized issuer');
assert.match(issuerWorkflow, /permissions:\s+contents: write/, 'Issuer workflow must have only the repository content write permission');
assert.match(issuerWorkflow, /github.ref == 'refs\/heads\/main'/, 'Issuer workflow must only update the official main branch');
assert.match(issuerWorkflow, /CERTIFICATE_ID:/, 'Issuer workflow must pass the certificate identifier');
assert.match(issuerWorkflow, /git push origin HEAD:main/, 'Issuer registry changes must be committed to the public main branch');

assert.match(html, /if\(scoped\)\{[\s\S]*?write\('en',migrated\)/, 'Migrated certificate IDs must be persisted to the language learner store');
assert.match(html, /localStorage\.setItem\(KEY,JSON\.stringify\(migrated\)\)/, 'Migrated certificate IDs must persist in local storage too');

assert.match(html, /<script src="adaptive-weekly\.js"><\/script>/, 'Weekly practice goal module must be loaded');
assert.match(html, /<script src="adaptive-session-plan\.js"><\/script>/, 'Goal-aware adaptive session planner must be loaded');
assert.match(html, /<script src="conversation-coach\.js"><\/script>/, 'Contextual Conversation Lab coach must be loaded');
assert.match(html, /<script src="conversation-session\.js"><\/script>/, 'Session continuity module must be loaded');
assert.match(html, /<script src="conversation-review\.js"><\/script>/, 'Conversation debrief module must be loaded');
assert.match(html, /<script src="conversation-mode\.js"><\/script>/, 'Conversation roleplay module must be loaded');
assert.match(html, /data-a="conversationPersona"/, 'Conversation persona selector must be available');
assert.match(html, /data-a="conversationDifficulty"/, 'Conversation difficulty selector must be available');
assert.match(html, /LUGHAT_CONVERSATION_MODE\.coachingNote/, 'Persona and difficulty must shape coaching');
assert.match(html, /conversation-mission/, 'Roleplay mission must be displayed during an active scenario');
assert.ok(html.includes('<script src="conversation-flow.js"></script>'), 'Adaptive scenario flow module must be loaded');
assert.ok(html.includes('<script src="conversation-outcomes.js"></script>'), 'Conversation mission outcome module must be loaded');
assert.ok(html.includes('LUGHAT_CONVERSATION_OUTCOMES.evaluateMission'), 'Completed scenarios must evaluate practical mission indicators');
assert.ok(html.includes('<script src="conversation-practice.js"></script>'), 'Targeted conversation practice module must be loaded');
assert.ok(html.includes('LUGHAT_CONVERSATION_PRACTICE.buildDrills'), 'Unmet mission goals must produce targeted practice drills');
assert.ok(html.includes('data-a="conversationPractice"'), 'Learners must be able to submit a targeted practice attempt');
assert.ok(html.includes('conversation-reflection-'), 'Targeted practice must include a learner self-reflection choice');
assert.ok(html.includes('practiceReflection'), 'Learner self-reflection must remain in the active debrief session only');
assert.ok(html.includes('LUGHAT_CONVERSATION_FLOW.resolve'), 'Conversation replies must select a contextual next path');
assert.match(mode, /missionTitle:/, 'Each persona must define a roleplay mission');
assert.match(mode, /function mission\(/, 'Roleplay mission must adapt to selected difficulty');
assert.match(html, /mode\.dialogue\(conversationSettings\.persona,ACTIVE_LANGUAGE\)/, 'Persona must shape the spoken conversation partner introduction');
assert.match(html, /persona-intro/, 'Conversation partner introduction must be rendered');

const appShell = sw.match(/const APP_SHELL = \[([\s\S]*?)\];/)?.[1];
assert.ok(appShell, 'Service worker app shell must be declared');
const cached = new Set([...appShell.matchAll(/'\.\/([^']+)'/g)].map(match => match[1]));
assert.match(sw, /const CACHE_NAME = 'lughat-app-v\d+';/, 'Cache version must be explicit');
for (const shared of ['index.html', 'languages.json', 'speech-engine.js', 'locale-core.js', 'course-registry.js', 'learner-store.js', 'backup-integrity.js', 'course-session.js', 'language-runtime.js', 'placement-engine.js', 'adaptive-trends.js', 'adaptive-weekly.js', 'adaptive-session-plan.js', 'conversation-coach.js', 'conversation-session.js', 'conversation-review.js', 'conversation-mode.js', 'conversation-flow.js', 'conversation-outcomes.js', 'conversation-practice.js', 'manifest.webmanifest', 'icon.svg']) {
  assert.ok(cached.has(shared), `Offline shell is missing shared asset: ${shared}`);
}
for (const language of catalogue.languages.filter(item => item.status === 'available')) {
  for (const file of Object.values(language.courseFiles || {})) {
    assert.ok(cached.has(file), `Offline shell is missing published course file: ${file}`);
    assert.ok(fs.existsSync(new URL(file, root)), `Published course file does not exist: ${file}`);
  }
}
assert.ok(cached.has('es-a1.js') && cached.has('es-c1.js'), 'All Spanish course levels must be pre-cached');
assert.ok(cached.has('fr-a1.js') && cached.has('fr-c1.js'), 'All French course levels must be pre-cached');
console.log(`App shell validated: ${cached.size} assets, ${catalogue.languages.filter(item => item.status === 'available').length} published languages.`);
