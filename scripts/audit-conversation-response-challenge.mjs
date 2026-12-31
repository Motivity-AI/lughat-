import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const match = html.match(/const\s+CONVERSATION_SCENARIOS\s*=\s*(\[[\s\S]*?\n\]);\s*function\s+conversationText/u);
assert.ok(match, 'Conversation Lab scenario array was not found');

const sandbox = {};
vm.runInNewContext('globalThis.__scenarios = ' + match[1] + ';', sandbox, { timeout: 5000 });
const scenarios = sandbox.__scenarios;
const languages = ['en', 'es', 'it', 'fr', 'de', 'ru', 'tr', 'ar', 'sw'];
assert.ok(scenarios.length >= 10, 'Expected the complete practical scenario set');

for (const scenario of scenarios) {
  assert.ok(scenario.turns?.length >= 2, scenario.id + ': missing dialogue turns');
  const correct = scenario.turns[0].say;
  for (const language of languages) {
    assert.ok(typeof correct[language] === 'string' && correct[language].trim(), scenario.id + ': missing correct reply in ' + language);
    const distractors = [];
    for (let offset = 1; offset < scenarios.length && distractors.length < 2; offset++) {
      const other = scenarios[(scenarios.indexOf(scenario) + offset) % scenarios.length];
      const candidate = other.turns[0]?.say;
      if (candidate && !distractors.includes(candidate[language]) && candidate[language] !== correct[language]) distractors.push(candidate[language]);
    }
    assert.equal(distractors.length, 2, scenario.id + ': expected two distinct distractors in ' + language);
  }
}

for (const marker of [
  'function conversationChoices(chosen)',
  'function vConversation()',
  'data-a="conversationChoose"',
  'conversationChoose(v)',
  'conversationRetry()',
  'conversation.choice===null',
  'pronBox(\'conv\',conversationText(turn.say))',
  'conversation.choice===null',
  "pronBox('conv',conversationText(turn.say))"
]) assert.ok(html.includes(marker), 'Missing response challenge feature: ' + marker);

for (const marker of [
  '.conversation-choice-btn',
  '.conversation-choice.is-correct',
  '.conversation-choice.is-correction'
]) assert.ok(css.includes(marker), 'Missing response challenge style: ' + marker);

console.log('Conversation response challenge audit passed');
console.log(JSON.stringify({ scenarios: scenarios.length, languages: languages.length, responseChoicesPerScenario: 3, validatedDistractors: scenarios.length * languages.length * 2 }, null, 2));
