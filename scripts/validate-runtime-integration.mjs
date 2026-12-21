import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].at(-1)?.[1];
assert.ok(inline, 'application inline script must exist');
new vm.Script(inline, { filename: 'index.html:inline-script' });

for (const token of [
  "let ACTIVE_LANGUAGE='en'",
  'let LANGUAGE_RUNTIME=null',
  'LUGHAT_LANGUAGE_RUNTIME.create',
  'LUGHAT_COURSE_SESSION.create()',
  'window.LUGHAT_LEARNER_STORE?.write(ACTIVE_LANGUAGE,S)',
  "if(CLOUD&&ACTIVE_LANGUAGE==='en')",
  "if(ACTIVE_LANGUAGE!=='en')return;",
  "result.status==='superseded'",
  'installCourseSession(prepared)',
  "item.code===ACTIVE_LANGUAGE",
  'const nextWords=nextAll.flatMap',
  'const nextIpa=(()=>',
  'rootElement.lang=session.code',
  'seen=nextSeen;ALL=nextAll;WORDS=nextWords;IPA_MAP=nextIpa;ACTIVE_LANGUAGE=session.code',
  "try{speechSynthesis.cancel();pickVoice()}catch(error)"
]) {
  assert.ok(inline.includes(token), 'missing multilingual runtime invariant: ' + token);
}

const saveStart = inline.indexOf('const save=()=>');
const saveEnd = inline.indexOf('\n};', saveStart);
const saveBlock = inline.slice(saveStart, saveEnd);
assert.ok(saveBlock.includes("ACTIVE_LANGUAGE==='en'"), 'legacy localStorage key must remain English-only');
assert.ok(saveBlock.includes("write(ACTIVE_LANGUAGE,S)"), 'progress must be stored by language');
console.log('Multilingual runtime integration syntax and invariants passed.');
