import fs from 'node:fs';
import assert from 'node:assert/strict';

const html=fs.readFileSync('index.html','utf8');
const languages=['en','es','it','fr','de','ru','tr','ar','sw'];
const helper=html.match(/function conversationBranchTurn\(item,accepted,intent\)\{([\s\S]*?)\n\}\nfunction conversationPath/);
assert.ok(helper,'scenario-aware branch-turn helper must exist');
const body=helper[1];
const groups=['social','service','travel','work','support'];
for(const group of groups){
  const section=body.match(new RegExp(group+':\\s*\\{([\\s\\S]*?)\\n  \\}'));
  assert.ok(section,'missing contextual surprise group: '+group);
  const ask=section[1].match(/ask:\{([\s\S]*?)\},\n\s*say:/);
  const say=section[1].match(/say:\{([\s\S]*?)\}/);
  assert.ok(ask,'missing surprise question for '+group);
  assert.ok(say,'missing suggested learner reply for '+group);
  for(const language of languages){
    assert.ok(ask[1].includes(language+':'),'missing '+language+' surprise question in '+group);
    assert.ok(say[1].includes(language+':'),'missing '+language+' suggested reply in '+group);
  }
}
assert.match(body,/item\.id==='introduce'/,'social scenario mapping must exist');
assert.match(body,/\['cafe','hotel','shopping'\]/,'service scenarios must map to a contextual twist');
assert.match(body,/\['airport','directions'\]/,'travel scenarios must map to a contextual twist');
assert.match(body,/\['work','work-meeting','phone-call'\]/,'work scenarios must map to a contextual twist');
assert.match(body,/branchKind:'surprise'/,'successful response path must be marked as a surprise');
assert.match(body,/branchKind:'recovery'/,'recovery path must be marked');
assert.match(html,/A SURPRISE FOLLOW-UP/,'surprise state must be visible in the dialogue UI');
assert.match(html,/function conversationPath\(item\)[\s\S]*?conversationBranchTurn\(item,conversation\.branch,conversation\.branchIntent\)/);
assert.match(html,/const turns=conversationPath\(chosen\)/,'Conversation Lab must render the active branch path');
assert.match(html,/conversation\.branch=!!options\[choice\]\.correct/,'the selected response must determine the branch');
assert.match(html,/conversationRetry\(\)\{const item=CONVERSATION_SCENARIOS\.find\(x=>x\.id===conversation\.scenario\);const activeTurn=item&&conversationPath\(item\)\[conversation\.index\];const sourceIndex=item&&item\.turns\.indexOf\(activeTurn\);if\(sourceIndex>0&&conversation\.reactions\)delete conversation\.reactions\[sourceIndex\];(?:conversation\.history=window\.LUGHAT_CONVERSATION_SESSION\.cleanHistory\(conversation\.history\)\.filter\(entry=>entry\.turn!==conversation\.index\);)?conversation\.choice=null;conversation\.response='';[\s\S]*?if\(conversation\.index===0\)\{conversation\.branch=null;conversation\.branchIntent='statement'\}/,'retry must clear the reply, remove its generated follow-up, and reset only the first-turn branch and intent');
assert.match(html,/conversationRepeat\(\)[\s\S]*?conversationPath\(item\)\[conversation\.index\]/,'repeat audio must use the active branch');
assert.match(html,/conversationNext\(\)[\s\S]*?const turns=conversationPath\(item\)/,'next-step navigation must follow the active branch');
console.log('Contextual conversation audit passed: 5 scenario groups × 9 languages, plus response paths, UI, audio, retry and navigation.');
