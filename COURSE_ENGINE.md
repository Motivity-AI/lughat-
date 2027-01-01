# LUGHAT — Multilingual course engine

## Runtime contract
`languages.json` is the source of truth for language availability. A language is selectable only when its status is `available`, it declares CEFR levels, and each declared level maps to a local course file.

The registry exposes `window.LUGHAT_COURSE_REGISTRY`:
- `loadCatalogue({ refresh?, fetch? })`
- `language(catalogue, code)`
- `available(catalogue)`
- `resolve(catalogue, code, level)`
- `loadCourse(code, level, options?)`

The registry validates language codes, directions, level lists, file names and course mappings. A course file's presence alone does not publish a language.

## Current catalogue
The current catalogue includes eight selectable languages — English, Spanish, Italian, German, French, Turkish, Russian and Kiswahili — across A1, A2, B1, B2 and C1, with 100 lessons per level. Turkish, Russian and Kiswahili carry beta/editorial caveats in `languages.json`. Catalogue availability and editorial approval are separate concepts.

## Course data compatibility
- `w`: [target-language word or phrase, Arabic support translation] pairs.
- `s`: bilingual sentence pairs. Source order is not guaranteed; use the declared `sentencePairOrder` and `course-session.js` normalization before learner-facing practice.
- `c`: [question, options, answer, explanation] tuples.

The current content model is Arabic-supported. Do not imply that it is already support-language agnostic. Future support languages require explicit metadata and language-aware normalization.

## Publishing and quality
Before adding a language or level:
1. Author 100 level-appropriate lessons with stable IDs.
2. Validate structure, translations, answer keys, duplicate content and runtime loading.
3. Review linguistic accuracy, naturalness, register and CEFR progression with qualified target-language editors.
4. Verify speech locale behavior on supported devices; voice availability is platform-dependent.
5. Verify placement evidence, course-isolated progress, review, certificates and backup/restore.
6. Complete accessibility, mobile and offline regression checks.

Automated validation is not a substitute for human linguistic review. A language marked available is technically selectable; it must not be advertised as fully native-reviewed unless that review is documented.
