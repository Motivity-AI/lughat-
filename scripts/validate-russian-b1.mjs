import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../ru-b1.js',import.meta.url),'utf8');
new vm.Script(source,{filename:'ru-b1.js'});
const sandbox={window:{}};vm.runInNewContext(source,sandbox,{timeout:3000});
const lessons=sandbox.window.LESSONS_B1;
assert.ok(Array.isArray(lessons),'Russian B1 must register LESSONS_B1');
assert.equal(lessons.length,100,'Russian B1 batch must contain exactly 100 lessons');
const ids=new Set();
for(const [i,lesson] of lessons.entries()){
 assert.equal(lesson.id,'ru-b1-'+String(i+1).padStart(3,'0'));assert.ok(!ids.has(lesson.id));ids.add(lesson.id);
 assert.ok(lesson.t&&lesson.t.trim());assert.equal(lesson.w.length,8);assert.equal(lesson.s.length,4);assert.equal(lesson.c.length,4);
 const words=lesson.w.map(x=>x[0].normalize('NFKC').toLocaleLowerCase('ru-RU'));assert.equal(new Set(words).size,words.length);
 for(const pair of lesson.s)assert.ok(/[؀-ۿ]/.test(pair[0])&&/[Ѐ-ӿ]/.test(pair[1]),'Examples must be Arabic-first and Russian-second');
 for(const q of lesson.c){assert.ok(q[0]&&q[0].trim());assert.equal(q[1].length,3);assert.equal(new Set(q[1].map(x=>x.normalize('NFKC').trim().toLocaleLowerCase('ru-RU'))).size,3);assert.ok(q[1].includes(q[2]));assert.ok(q[3]&&q[3].trim());}
}

const negotiationLesson = lessons.find(item => item.id === "ru-b1-003");
assert.ok(negotiationLesson, "Russian B1 negotiation lesson must exist");
assert.ok(
 negotiationLesson.s.some(pair => pair[0] === "يمكننا التنازل عن هذا الشرط." && pair[1] === "Мы можем пойти на уступку по этому пункту."),
 "B1 negotiation example must use a natural Russian collocation while preserving the Arabic meaning"
);
assert.ok(
 !negotiationLesson.s.some(pair => pair[1] === "Мы можем уступить в этом условии."),
 "B1 negotiation example must not regress to the unnatural collocation"
);

const reviewedExamples = [
  ["ru-b1-042", "В чрезвычайной ситуации мне нужно действовать быстро."],
  ["ru-b1-044", "Мне нужно расставить приоритеты, чтобы выполнить эту задачу."],
  ["ru-b1-046", "Мне нужно защищать культурное наследие."],
  ["ru-b1-048", "Мне нужно продолжать учиться и развивать свои навыки."],
  ["ru-b1-050", "Мне нужно перерабатывать отходы, чтобы помогать защищать окружающую среду."],
  ["ru-b1-052", "Мне нужно подготовиться к собеседованию."],
  ["ru-b1-054", "Мне нужно обновить своё резюме перед подачей заявки на вакансию."],
  ["ru-b1-056", "Мне нужно кратко изложить этот текст."],
  ["ru-b1-058", "Мне нужно оценить вероятность того, что это произойдёт."],
  ["ru-b1-060", "Мне нужно сопоставить варианты, прежде чем принять решение."]
];
for (const [id, expected] of reviewedExamples) {
 const lesson = lessons.find(item => item.id === id);
 assert.ok(lesson, id + ': reviewed lesson must exist');
 assert.ok(lesson.s.some(pair => pair[1] === expected), id + ': natural Russian example must remain in the curriculum');
}
assert.ok(!lessons.some(lesson => lesson.s.some(pair => /Мне нужно (?:чрезвычайная ситуация|приоритет|наследие|обучение|переработка|собеседование|резюме|краткое изложение|вероятность)/i.test(pair[1]))), 'B1 must not regress to the reviewed gender-agreement errors');
const forbiddenPhrases = [
 "Мне нужно чрезвычайная ситуация, чтобы выполнить эту задачу.",
 "Мне нужно приоритет, чтобы выполнить эту задачу.",
 "Мне нужно наследие, чтобы выполнить эту задачу.",
 "Мне нужно обучение, чтобы выполнить эту задачу.",
 "Мне нужно переработка, чтобы выполнить эту задачу.",
 "Мне нужно собеседование, чтобы выполнить эту задачу.",
 "Мне нужно резюме, чтобы выполнить эту задачу.",
 "Мне нужно краткое изложение, чтобы выполнить эту задачу.",
 "Мне нужно вероятность, чтобы выполнить эту задачу.",
 "Мне нужно сопоставлять, чтобы выполнить эту задачу."
];
for (const lesson of lessons) {
 const quizText = lesson.c.flat().filter(value => typeof value === "string").join(" ");
 for (const phrase of forbiddenPhrases) {
  assert.ok(!quizText.includes(phrase), lesson.id + ': incorrect Russian phrase must not appear in quiz content');
 }
}
for (const [id, expected] of reviewedExamples) {
 const lesson = lessons.find(item => item.id === id);
 assert.ok(lesson.c.some(question => question[1].includes(expected) && question[2] === expected), id + ': corrected Russian example must also be the valid quiz answer');
}



const contextualQualityLessons = lessons.filter(item => {
 const number = Number(item.id.slice(-3));
 return number >= 41 && number <= 60;
});
assert.equal(contextualQualityLessons.length, 20, "The reviewed B1 block must contain 20 lessons");
for (const lesson of contextualQualityLessons) {
 for (const pair of lesson.s) {
  assert.ok(/^[А-ЯЁ]/u.test(pair[1]), lesson.id + ": Russian examples must begin with a capital letter");
  assert.ok(!/(?:помогает улучшить результат|может помочь решить проблему|Я проверяю [а-яё ]+ перед принятием решения|Важно понимать [а-яё ]+ в этом контексте|Я всегда сохраняю копию [а-яё ]+|Я уточню [а-яё ]+ в следующем отчёте)/u.test(pair[1]), lesson.id + ": templated or grammatically incomplete example must not return");
 }
}
const contextualRegressionExamples = [
 ["ru-b1-041", "Перед тем как поставить подпись, я проверяю все условия договора."],
 ["ru-b1-043", "Развитая инфраструктура облегчает доступ к школам и больницам."],
 ["ru-b1-047", "Инфляция влияет на покупательную способность семей."],
 ["ru-b1-049", "Перед поездкой я проверяю продолжительность пересадки."],
 ["ru-b1-052", "Работодатель объяснил кандидату условия труда."],
 ["ru-b1-055", "Если темп речи слишком быстрый, слушателю трудно распознать отдельные слова."],
 ["ru-b1-057", "Обоснованный вывод должен опираться на достоверные доказательства."],
 ["ru-b1-059", "Несмотря на задержку, поезд прибыл почти вовремя."],
 ["ru-b1-060", "В конце доклада я обобщаю основные выводы."]
];
for (const [id, expected] of contextualRegressionExamples) {
 const lesson = lessons.find(item => item.id === id);
 assert.ok(lesson && lesson.s.some(pair => pair[1] === expected), id + ": reviewed contextual example must remain");
}

console.log('PASS — Russian B1 batch: 100 lessons, 800 vocabulary items, 400 bilingual examples, 400 explained questions.');
console.log('DRAFT — This is a 100/100 lesson foundation batch; native-speaker review and runtime integration remain required.');
