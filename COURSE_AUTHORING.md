# LUGHAT GLOBAL — Course authoring standard

## Product principles
- English remains the default course and the existing English progress format must remain compatible.
- A language is not advertised as available until its lessons, speech recognition, speech synthesis, placement assessment, and progress tracking work end-to-end.
- Never replace or regenerate existing lesson IDs. They are persistent references used by saved progress.
- Course content must be written and reviewed by language level, not produced by repeating a small vocabulary template.

## Locale metadata
The canonical language catalogue is `languages.json`. Each locale defines:
- BCP-47 speech locale (for example, `es-ES`, `it-IT`, `de-DE`, `fr-FR`).
- Text direction.
- Availability status and completed CEFR levels.

## Lesson data contract
Legacy-compatible lesson shape:
```js
{
  id: "es-a1-001",
  t: "Presentarse",
  w: [["hola", "مرحباً"], ["mucho gusto", "تشرفت بلقائك"]],
  s: [["اسمي لورا.", "Me llamo Laura."]],
  c: [["¿Cómo ___ llamas?", ["te", "se", "me"], "te", "The reflexive pronoun agrees with the subject."]]
}
```

- `w`: target-language word or phrase and support-language meaning.
- `s`: support-language sentence followed by target-language sentence.
- `c`: question, options, correct answer, and a concise explanation.
- Keep examples natural, culturally neutral, and appropriate to the CEFR level.
- Avoid ambiguous questions; distractors must be plausible but clearly incorrect.
- Use stable IDs with language and level prefixes.

## Release gates
1. Exactly 100 reviewed lessons for every level advertised as complete.
2. Valid lesson structure and unique IDs.
3. No missing translations, empty exercises, or duplicate lesson IDs.
4. Speech synthesis and recognition use the selected locale.
5. Placement test maps to the correct CEFR level.
6. Progress, mistakes, SRS, certificates, and backups remain separated by course language.
7. Existing English progress and lesson IDs pass regression checks.
8. Keyboard, screen-reader, reduced-motion, and mobile layouts are tested.

## Current verified scope
The repository currently contains the English A1–C1 course files. The other locales in `languages.json` are roadmap entries, not yet selectable courses. This distinction must be preserved in the product UI.
