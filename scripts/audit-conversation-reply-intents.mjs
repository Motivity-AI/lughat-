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
 en:{thanks:'Thank you for your help',question:'Where is the station?',request:'Could you help me?',negative:'No, I cannot come today'},
 es:{thanks:'Muchas gracias por tu ayuda',question:'¿Dónde está la estación?',request:'¿Puede ayudarme?',negative:'No puedo ir hoy'},
 it:{thanks:'Grazie per il tuo aiuto',question:'Dove si trova la stazione?',request:'Potrebbe aiutarmi?',negative:'Non posso venire oggi'},
 fr:{thanks:'Merci beaucoup pour votre aide',question:'Où est la gare?',request:'Pouvez-vous m’aider?',negative:'Non, je ne peux pas venir'},
 de:{thanks:'Danke schön für Ihre Hilfe',question:'Wo ist der Bahnhof?',request:'Können Sie mir helfen?',negative:'Nein, heute kann ich nicht'},
 ru:{thanks:'Спасибо за помощь',question:'Где вокзал?',request:'Можете мне помочь?',negative:'Нет, сегодня не могу'},
 tr:{thanks:'Çok teşekkürler',question:'Nerede istasyon?',request:'Lütfen bana yardım eder misiniz?',negative:'Hayır, bugün gelemem'},
 ar:{thanks:'شكراً جزيلاً على مساعدتك',question:'أين المحطة؟',request:'من فضلك، هل يمكنك مساعدتي؟',negative:'لا أستطيع اليوم'},
 sw:{thanks:'Asante sana kwa msaada wako',question:'Kituo kiko wapi?',request:'Tafadhali unaweza kunisaidia?',negative:'Hapana, siwezi leo'}
};
for(const [lang,examples] of Object.entries(languages)){
 for(const [intent,reply] of Object.entries(examples)){
  const result=assess({id:'cafe'},reply);
  assert.equal(result.intent,intent,lang+' should detect '+intent+' intent');
 }
}
const plain=assess({id:'cafe'},'I am happy to be here');
assert.equal(plain.intent,'statement','ordinary statements must not be misclassified as a special intent');
assert.equal(plain.accepted,true,'complete ordinary statements should still be accepted');
const fragment=assess({id:'cafe'},'Okay');
assert.equal(fragment.accepted,false,'a one-word unrelated fragment should request clarification');
for(const intent of ['thanks','question','request','negative']){
 const turn=intentTurn(intent);
 assert.ok(turn,'missing localized reaction for '+intent);
 for(const lang of Object.keys(languages)){
  assert.ok(turn.ask[lang]&&turn.say[lang],'missing '+lang+' follow-up for '+intent);
 }
}
assert.ok(html.includes('function conversationBranchTurn(item,accepted,intent)'),'branch builder must accept learner intent');
assert.ok(html.includes('conversationBranchTurn(item,conversation.branch,conversation.branchIntent)'),'conversation path must use the stable first-turn intent');
assert.ok(html.includes('conversation.responseIntent=result.intent'),'submitted response must persist its current intent');
assert.ok(html.includes('conversation.branchIntent=result.intent'),'the first reply intent must remain fixed for its follow-up turn');
assert.ok(html.includes("branchKind:'surprise'"),'intent reactions must remain in the surprise-follow-up path');
console.log('Adaptive reply-intent audit passed: 36 multilingual examples, 36 localized follow-up turns, statement and short-reply fallbacks.');
