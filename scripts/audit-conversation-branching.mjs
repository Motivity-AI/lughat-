import fs from 'node:fs';
import assert from 'node:assert/strict';

const html=fs.readFileSync('index.html','utf8');
const languages=['en','es','it','fr','de','ru','tr','ar','sw'];
const helper=html.match(/function conversationBranchTurn\(accepted\)\{([\s\S]*?)\n\}\nfunction conversationPath/);
assert.ok(helper,'branch-turn helper must exist');
const body=helper[1];
const ask=body.match(/const ask=accepted[\s\S]*?const say=accepted/);
const say=body.match(/const say=accepted[\s\S]*?return \{ask,say,ar:say\.ar\}/);
assert.ok(ask,'both learner-response paths must define a follow-up question');
assert.ok(say,'both learner-response paths must define a follow-up response');
for(const language of languages){
  assert.ok(new RegExp('\\b'+language+':').test(ask[0]),'missing question translation: '+language);
  assert.ok(new RegExp('\\b'+language+':').test(say[0]),'missing response translation: '+language);
}
assert.match(html,/function conversationPath\(item\)[\s\S]*?conversationBranchTurn\(conversation\.branch\)/);
assert.match(html,/const turns=conversationPath\(chosen\)/,'Conversation Lab must render the active branch path');
assert.match(html,/conversation\.branch=!!options\[choice\]\.correct/,'the selected response must determine the branch');
assert.match(html,/conversationRetry\(\)\{conversation\.choice=null;conversation\.branch=null;/,'retry must clear the previous branch');
assert.match(html,/conversationRepeat\(\)[\s\S]*?conversationPath\(item\)\[conversation\.index\]/,'repeat audio must use the active branch');
assert.match(html,/conversationNext\(\)[\s\S]*?const turns=conversationPath\(item\)/,'next-step navigation must follow the active branch');
console.log('Conversation branching audit passed: 2 response paths × 9 languages; render, audio, retry and navigation are wired.');
