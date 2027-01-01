import fs from 'node:fs';
import assert from 'node:assert/strict';

const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.match(html,/data-a="shareFriend"/,'Home screen must expose the invite action');
assert.match(html,/async shareFriend\(\)/,'Invite action handler must exist');
assert.match(html,/navigator\.share\(/,'Use the native share sheet when available');
assert.match(html,/navigator\.clipboard\.writeText\(message\)/,'Use clipboard as a secure-context fallback');
assert.match(html,/window\.prompt\(/,'Provide a manual copy fallback');
assert.match(html,/window\.location\.origin\+window\.location\.pathname/,'Share the deployed LUGHAT path, not a Motivity URL');
assert.doesNotMatch(html,/referralId|inviteTracking|shareFriendCount/,'Do not add referral tracking or personal data collection');
console.log('LUGHAT invite-a-friend sharing checks passed.');
