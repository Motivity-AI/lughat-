# LUGHAT — Course authoring and editorial standard

## Product and learner principles
- LUGHAT is a multilingual learning platform with Arabic as its current interface and support language.
- English is the default course, not the only published course.
- Preserve every existing lesson ID: learner progress, review history and saved references depend on stable IDs.
- Teach communicative competence through meaningful tasks, not vocabulary lists or grammar-only drills.
- Course content must be authored and reviewed for the target language and CEFR level. Translation is a support, not the learning objective.
- Do not claim native-speaker approval unless a named, qualified reviewer has actually reviewed the material.

## Current catalogue and release stages
`languages.json` is the source of truth. At this revision, the catalogue exposes English, Spanish, Italian, German, French, Turkish, Russian and Kiswahili across A1–C1, with 100 lessons per level.
- English, Spanish, Italian, German and French are listed as available.
- Turkish, Russian and Kiswahili are listed as beta and retain explicit editorial-review caveats.
- “Available” means the course is loadable and passes the repository's structural/runtime gates. It does not, by itself, mean independently certified or fully native-speaker reviewed.
- Speech synthesis quality depends on the operating system, browser and installed voices. Speech recognition availability and accuracy also vary by device and language.

## Lesson data contract
The current compatibility format is:
```js
{
  id: "es-a1-001",
  t: "Presentarse",
  w: [["hola", "مرحباً"], ["mucho gusto", "تشرفت بلقائك"]],
  s: [["اسمي لورا.", "Me llamo Laura."]],
  c: [["¿Cómo ___ llamas?", ["te", "se", "me"], "te", "The reflexive pronoun agrees with the subject."]]
}
```
- `w`: target-language word or phrase and Arabic support meaning.
- `s`: Arabic support sentence and target-language sentence after session normalization. Source files may vary; never assume raw pair order without checking.
- `c`: question, options, correct answer and explanation.
- Keep target-language content natural, idiomatic and appropriate to the level.
- Distractors must be plausible but unambiguously wrong in context.
- Explain why an answer is correct; avoid explanations that merely translate the answer.
- Do not test untaught material or use one language's grammar assumptions for another.
- Preserve punctuation, diacritics, capitalization and orthography appropriate to each language.

## Editorial quality gates
Structural validation is necessary but insufficient. Each course and level must be evaluated separately for:
1. Linguistic accuracy: morphology, syntax, spelling, punctuation and accepted variants.
2. Naturalness and pragmatics: idiomatic wording, register, politeness and realistic contexts.
3. CEFR fit: vocabulary load, grammatical complexity, text length, inference demand and independence.
4. Skill balance: reading, listening, speaking and writing evidence, not just multiple-choice checks.
5. Instructional design: clear outcomes, scaffolded examples, retrieval, meaningful production and actionable feedback.
6. Assessment validity: one defensible key, plausible distractors, no accidental clues, no untaught content.
7. Progression and recycling: planned spaced retrieval without accidental duplicate lessons or premature complexity.
8. Accessibility and runtime: keyboard, screen readers, mobile, offline use, speech locale and learner-data isolation.

## Release gates
- Exactly 100 structurally valid lessons for each level advertised as complete.
- Stable unique IDs, valid translations and complete exercises.
- Automated checks pass for all published language-level bundles.
- Editorial review status is visible and truthful; beta courses must not be described as fully reviewed.
- Placement results must disclose which skills were actually measured.
- Existing progress, SRS, certificates and backups remain compatible.
- Human review by qualified target-language editors is required before claiming full editorial approval.
