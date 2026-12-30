import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const match = html.match(/const\\s+WELCOME_GUIDE\\s*=\\s*(\\[[\\s\\S]*?\\n\\]);\\s*function\\s+showWelcome/u);
assert.ok(match, 'Detailed first-run guide data was not found');
const sandbox = {};
vm.runInNewContext('globalThis.__guide = ' + match[1] + ';', sandbox, {
  timeout: 5000,
  filename: 'welcome-guide.js'
});
const guide = sandbox.__guide;
assert.ok(Array.isArray(guide) && guide.length >= 8, 'Expected at least eight guided tutorial steps');

for (const [index, step] of guide.entries()) {
  assert.ok(step.icon && step.title && step.lead, 'Step ' + (index + 1) + ': missing heading or explanation');
  assert.ok(Array.isArray(step.points) && step.points.length >= 3, 'Step ' + (index + 1) + ': expected at least three learning points');
  for (const [pointIndex, point] of step.points.entries()) {
    assert.ok(Array.isArray(point) && point.length === 3 && point.every(value => typeof value === 'string' && value.trim()),
      'Step ' + (index + 1) + ', point ' + (pointIndex + 1) + ': incomplete explanation');
  }
}
assert.equal(guide.at(-1).install, true, 'Final step must include device installation guidance');
for (const action of ['guideNext(){', 'guidePrev(){', 'guideGo(v){', 'dismissWelcome(){']) {
  assert.ok(html.includes(action), 'Missing guide navigation action: ' + action);
}
assert.ok(html.includes("localStorage.setItem(WELCOME_KEY,'1')"), 'Skip/close must persist the seen state');
assert.ok(html.includes('📘 دليل الاستخدام'), 'Returning learners need a persistent Tools entry');
assert.ok(html.includes('hasLearnerHistory'), 'Existing learners must not be interrupted by first-run onboarding');
console.log('First-run guide audit passed');
console.log(JSON.stringify({steps:guide.length, explanatoryPoints:guide.reduce((n,step)=>n+step.points.length,0), skippable:true, reopenable:true}, null, 2));
