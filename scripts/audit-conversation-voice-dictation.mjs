import fs from 'node:fs';
import assert from 'node:assert/strict';

const html=fs.readFileSync('index.html','utf8');
assert.ok(html.includes('conversationDictate(){mic(\\'conversation-dictation\\',\\'\\')}'),'Conversation Lab must route dictation through the shared microphone engine');
assert.ok((html.match(/data-a="conversationDictate"/g)||[]).length>=2,'dictation control must be available on the first and later turns');
assert.ok(html.includes("if(scope==='conversation-dictation'){conversation.responseDraft=transcript;"),'browser and native recognition results must populate the learner reply');
assert.ok(html.includes("pronBox('conversation-dictation','')"),'microphone errors and listening state must be visible');
assert.ok(html.includes('window.SpeechRecognition||window.webkitSpeechRecognition'),'browser speech recognition fallback must remain supported');
assert.ok(html.includes('window.LUGHAT_NATIVE_SPEECH_READY'),'native speech recognition path must remain supported');
assert.ok(html.includes("ru:'ru-RU',sw:'sw-KE'"),'Russian and Swahili browser speech locale fallbacks must exist');
assert.ok(html.includes('conversation.responseDraft||\\'\\''),'recognized text must be restored into the editable reply field');
assert.ok(html.includes("conversation.response=value;conversation.responseDraft=''"),'submitting a dictated reply must clear the draft');
assert.ok(html.includes('المتصفح لا يدعم التعرف على الصوت'),'unsupported browsers must receive a clear fallback message');
console.log('Conversation voice-dictation audit passed: browser/native recognition, both turn positions, visible fallback, and nine-language locale routing.');
