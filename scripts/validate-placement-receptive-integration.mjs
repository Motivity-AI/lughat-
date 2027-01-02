import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const engine = fs.readFileSync(new URL('../placement-receptive-assessment.js', import.meta.url), 'utf8');
const evidence = fs.readFileSync(new URL('../placement-skill-evidence.js', import.meta.url), 'utf8');

assert.match(html, /placement-receptive-assessment\.js/, 'receptive engine must load in the app shell');
assert.match(html, /place\.phase==='receptive'/, 'placement must render a separate receptive phase');
assert.match(html, /data-a="preplay"/, 'listening tasks must provide an explicit replay control');
assert.match(html, /preplay\(\).*speak\(task\.targetText\)/, 'replay must speak the target sentence through the active language voice');
assert.match(html, /LUGHAT_RECEPTIVE_ASSESSMENT\.grade\(place\.receptiveTasks,place\.receptiveAnswers\)/, 'learner answers must be graded by the receptive engine');
assert.match(html, /LUGHAT_SKILL_EVIDENCE\.summarize\(records\)/, 'receptive evidence must use the CEFR skill aggregator');
assert.match(html, /place\.phase='receptive'/, 'legacy placement must transition into receptive assessment');
assert.match(html, /addXP\(place\.score\*6\)/, 'legacy placement XP award must remain intact');
assert.equal((html.match(/addXP\(place\.score\*6\)/g) || []).length, 1, 'placement must not award legacy XP twice');
assert.match(html, /هذا قياس أولي لفهم الجمل، وليس اختباراً كاملاً/, 'learner-facing limitations must be explicit');
assert.match(html, /الكتابة والمحادثة لم تُقاسا بمراجعة بشرية/, 'writing and speaking must remain explicitly unassessed');
assert.match(engine, /TASKS_PER_SKILL_LEVEL = 4/, 'receptive assessment must keep the documented two tasks per skill and level');
assert.match(html, /بأربع مهام لكل مستوى ولكل مهارة/, 'learner-facing report must match the actual two-task-per-skill sample');
assert.match(html, /ثماني مهام إجمالاً بين القراءة والاستماع لكل مستوى/, 'learner-facing report must distinguish total tasks across the two receptive skills');
assert.match(engine, /استمع إلى الجملة ثم اختر معناها/, 'listening prompt must not reveal the target sentence');
assert.match(evidence, /Productive skills require human-reviewed evidence/, 'productive skills must not be inferred from automated scoring');

console.log('Learner-facing receptive placement integration passed: reading/listening phase, replay, objective evidence aggregation, explicit limitations, and legacy XP preservation.');
