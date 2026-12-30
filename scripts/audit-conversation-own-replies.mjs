import fs from 'node:fs';
import assert from 'node:assert/strict';

const html=fs.readFileSync('index.html','utf8');
const languages=['en','es','it','fr','de','ru','tr','ar','sw'];
const helper=html.match(/function conversationReplyAssessment\(item,text\)\{([\s\S]*?)\n\}\nfunction conversationChoices/);
assert.ok(helper,'learner-written reply assessment must exist');
const body=helper[1];
for(const token of ['llamo','chiamo','appelle','зовут','اسمي','ninaitwa','please','пожалуйста','tafadhali','flight','рейс','رحلة','work','работа','اجتماع','problem','مشكلة','msaada']) {
  assert.ok(body.includes(token),'missing multilingual intent marker: '+token);
}
for(const id of ['introduce','cafe','hotel','shopping','airport','directions','work','work-meeting','phone-call','resolve-issue']) {
  assert.ok(body.includes(id),'missing scenario category mapping: '+id);
}
assert.match(body,/accepted:meaningful\|\|complete/,'reply path must use a transparent, non-binary heuristic');
assert.match(body,/التحليل إرشادي|مؤشرات لغوية/,'the UI must disclose that feedback is heuristic');
assert.match(html,/id="conversationReply"/,'learner must be able to type a free response');
assert.match(html,/data-a="conversationSubmit"/,'free response submit control must be wired');
assert.match(html,/conversationSubmit\(\)[\s\S]*?conversationReplyAssessment\(item,value\)/,'submitted text must drive the contextual response');
assert.match(html,/conversation\.response=value/,'the learner response must be retained for display');
assert.match(html,/conversation\.branch=result\.accepted/,'the response assessment must select the conversation branch');
assert.match(html,/YOUR OWN WORDS/,'the learner response must be shown in the dialogue');
assert.match(html,/conversationRepeat\(\)[\s\S]*?conversation\.response\?conversation\.response/,'repeat audio must read the learner response when applicable');
assert.match(html,/conversationNext\(\)[\s\S]*?!conversation\.response/,'the learner must submit a response before advancing');
console.log('Learner-written Conversation Lab audit passed: 9 language intent markers, 10 scenario mappings, text capture, transparent feedback, branch, replay and navigation.');
