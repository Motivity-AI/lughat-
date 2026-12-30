import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const match = html.match(/const\s+CONVERSATION_SCENARIOS\s*=\s*(\[[\s\S]*?\n\]);\s*function\s+conversationText/u);
assert.ok(match, 'Conversation Lab scenario array was not found');

const sandbox = {};
vm.runInNewContext('globalThis.__scenarios = ' + match[1] + ';', sandbox, {
  timeout: 5000,
  filename: 'conversation-scenarios.js'
});
const scenarios = sandbox.__scenarios;
const languages = ['en', 'es', 'it', 'fr', 'de', 'ru', 'tr', 'ar', 'sw'];
const ids = new Set();

assert.ok(Array.isArray(scenarios) && scenarios.length > 0, 'No conversation scenarios found');

let turnCount = 0;
for (const scenario of scenarios) {
  assert.ok(scenario.id && !ids.has(scenario.id), 'Missing or duplicate scenario id: ' + scenario.id);
  ids.add(scenario.id);
  assert.ok(typeof scenario.title === 'string' && scenario.title.trim(), scenario.id + ': missing title');
  assert.ok(typeof scenario.desc === 'string' && scenario.desc.trim(), scenario.id + ': missing description');
  assert.ok(Array.isArray(scenario.turns) && scenario.turns.length >= 2, scenario.id + ': expected at least two dialogue turns');

  for (const [index, turn] of scenario.turns.entries()) {
    for (const side of ['ask', 'say']) {
      assert.ok(turn[side] && typeof turn[side] === 'object', scenario.id + ' turn ' + (index + 1) + ': missing ' + side);
      for (const language of languages) {
        assert.ok(typeof turn[side][language] === 'string' && turn[side][language].trim().length >= 2,
          scenario.id + ' turn ' + (index + 1) + ': missing ' + side + '.' + language);
      }
    }
    assert.ok(typeof turn.ar === 'string' && turn.ar.trim(), scenario.id + ' turn ' + (index + 1) + ': missing Arabic guide');
    turnCount++;
  }
}

for (const required of ['phone-call', 'resolve-issue']) {
  assert.ok(ids.has(required), 'Expected new practical scenario: ' + required);
}

console.log('Conversation Lab audit passed');
console.log(JSON.stringify({
  scenarios: scenarios.length,
  turns: turnCount,
  languagesPerSide: languages.length,
  validatedDialogueLines: turnCount * languages.length * 2
}, null, 2));
