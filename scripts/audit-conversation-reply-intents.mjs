import fs from 'node:fs';
import assert from 'node:assert/strict';

const html=fs.readFileSync('index.html','utf8');
const getFunction=(name,nextName)=>{
 const start=html.indexOf('function '+name+'(');
 assert.ok(start>=0,'missing function '+name);
 const end=nextName?html.indexOf('function '+nextName+'(',start):html.indexOf('\nfunction ',start+10);
 assert.ok(end>start,'could not isolate '+name);
 return html.slice(start,end).trim();
};
const assessmentSource=getFunction('conversationReplyAssessment','conversationChoices');
const intentSource=getFunction('conversationIntentTurn','conversationBranchTurn');
const assess=new Function(assessmentSource+'; return conversationReplyAssessment;')();
const intentTurn=new Function(intentSource+'; return conversationIntentTurn;')();
const languages={
 en:{thanks:'Thank you for your help',question:'Where is the station?',request:'Could you help me?'},
 es:{thanks:'Muchas gracias por tu ayuda',question:'¿Dónde está la estación?',request:'¿Puede ayudarme?'},
 it:{thanks:'Grazie per il tuo aiuto',question:'Dove si trova la stazione?',request:'Potrebbe aiutarmi?'},
 fr:{thanks:'Merci beaucoup pour votre aide',question:'Où est la gare?',request:'Pouvez-vous m’aider?'},
 de:{thanks:'Danke schön für Ihre Hilfe',question:'Wo ist der Bahnhof?',request:'Können Sie mir helfen?'},
 ru:{thanks:'Спасибо за помощь',question:'Где вокзал?',request:'Можете мне помочь?'},
 tr:{thanks:'Çok teşekkürler',question:'Nerede istasyon?',request:'Lütfen bana yardım eder misiniz?'},
 ar:{thanks:'شكراً جزيلاً على مساعدتك',question:'أين المحطة؟',request:'من فضلك، هل يمكنك مساعدتي؟'},
 sw:{thanks:'Asante sana kwa msaada wako',question:'Kituo kiko wapi?',request:'Tafadhali unaweza kunisaidia?'}
};
for(const [lang,examples] of Object.entries(languages)){
 for(const [intent,reply] of Object.entries(examples)){
  const result=assess({id:'cafe'},reply);
  assert.equal(result.intent,intent,lang+' should detect '+intent+' intent');
 }
}
for(const intent of ['thanks','question','request','negative']){
 const turn=intentTurn(intent);
 assert.ok(turn,'missing localized reaction for '+intent);
 for(const lang of Object.keys(languages)){
  assert.ok(turn.ask[lang]&&turn.say[lang],'missing '+lang+' follow-up for '+intent);
 }
}
assert.match(html,/conversationBranchTurn\\(item,accepted,intent\\)/,'branch builder must accept learner intent');
assert.match(html,/conversationBranchTurn\\(item,conversation\\.branch,conversation\\.responseIntent\\)/,'conversation path must use detected intent');
assert.match(html,/conversation\\.responseIntent=result\\.intent/,'submitted response must persist its intent');
assert.match(html,/branchKind:'surprise'/,'intent reactions must remain in the surprise-follow-up path');
console.log('Adaptive reply-intent audit passed: 27 multilingual examples and 36 localized follow-up turns.');
