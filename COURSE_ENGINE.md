# LUGHAT GLOBAL course engine

## Runtime contract

`languages.json` is the source of truth for language availability. A language is selectable only when its status is `available`, it has at least one CEFR level, and every declared level maps to a local JavaScript course file.

Load `course-registry.js` after the platform locale utilities. It exposes `window.LUGHAT_COURSE_REGISTRY`:

- `loadCatalogue({ refresh? , fetch? })`: load and validate the catalogue.
- `language(catalogue, code)`: retrieve a registered language by BCP-47 base code.
- `available(catalogue)`: return a safe display list of published languages.
- `resolve(catalogue, code, level)`: return a course filename only for an available language and declared level.
- `loadCourse(code, level, options?)`: load a declared course file and return its `LESSONS_<LEVEL>` array.

The registry rejects duplicate/invalid language codes, unsupported directions, malformed level lists, unsafe file names, and planned languages that expose course files. It does not treat a language as available merely because a course file happens to exist.

## Publishing a language

A language must not be switched to `available` until all of the following are complete:

1. At least 100 authored lessons for every published CEFR level, with stable unique IDs.
2. Native-speaker-reviewed vocabulary, sentence pairs, grammar explanations, and answer keys.
3. A language-specific placement test and proficiency progression.
4. Correct speech synthesis and speech recognition locale handling, with graceful fallback when browser voices are unavailable.
5. Progress, review, certificates, and backup/restore tested without changing another language's learner data.
6. Accessibility, mobile layout, offline loading, and regression checks pass.

## Course file shape

The current application adapter accepts the legacy tuple format:

- `w`: pairs of [target-language word, support-language translation].
- `s`: pairs of [support-language sentence, target-language sentence].
- `c`: [question, options, correct answer, explanation] tuples.

The first published course is English for Arabic-speaking learners. Future courses should declare the support language explicitly rather than assuming Arabic forever. Keep target-language text separate from UI translations and never reuse English-specific scoring or normalization rules for other writing systems without a language-aware implementation.

## Current release boundary

English A1–C1 is published. Spanish, Italian, German, French, Turkish, and Arabic remain planned and cannot be loaded by the registry. The runtime registry is an enabling layer; it does not claim that the user interface or learner progress is already fully multilingual.
