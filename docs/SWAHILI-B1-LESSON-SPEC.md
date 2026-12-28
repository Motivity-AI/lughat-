# Kiswahili B1 — Lesson Authoring Specification

**Status:** authoring contract only; no B1 learner content is included here.

This specification is aligned with the current LUGHAT lesson object used by the Kiswahili A1/A2 draft batches. It is intended to prevent a B1 course from being declared complete merely because files exist.

## File and registration contract

Create ten files, each containing ten lessons:

- `sw-b1-draft-001-010.js`
- `sw-b1-draft-011-020.js`
- `sw-b1-draft-021-030.js`
- `sw-b1-draft-031-040.js`
- `sw-b1-draft-041-050.js`
- `sw-b1-draft-051-060.js`
- `sw-b1-draft-061-070.js`
- `sw-b1-draft-071-080.js`
- `sw-b1-draft-081-090.js`
- `sw-b1-draft-091-100.js`

Each batch must be isolated in its own IIFE when assembled into a combined runtime bundle. This avoids top-level helper collisions and accidental replacement of global lesson registries.

The expected lesson object shape is:

```js
{
  id: 'sw-b1-001',
  t: 'Kichwa cha somo — عنوان عربي موجز',
  w: [['Kiswahili term', 'المعنى العربي']],
  s: [['جملة عربية طبيعية', 'Sentensi ya Kiswahili ya kawaida.']],
  c: [['سؤال واضح؟', ['خيار أ', 'خيار ب', 'خيار ج'], 'الإجابة الصحيحة', 'تفسير الإجابة بالعربية.']]
}
```

## Minimum structural requirements

Every lesson must contain:

- One unique ID in the range `sw-b1-001` through `sw-b1-100`.
- A meaningful bilingual title.
- Eight vocabulary pairs, each with a Kiswahili expression and accurate Arabic meaning.
- Four bilingual example pairs, Arabic first and natural Kiswahili second.
- Four comprehension/use checks, each with exactly three distinct options, one exact correct option, and a useful Arabic explanation.

The totals across the complete level must be exactly 100 lessons, 800 vocabulary pairs, 400 examples, and 400 checks. These counts are structural minimums, not a measure of B1 quality.

## B1-specific content requirements

Each lesson must move beyond A2 word substitution. It should include at least one observable B1 communicative demand, such as:

- connecting events and explaining causes or consequences;
- summarising the main point of a short, authentic-style text;
- comparing alternatives and supporting a preference with reasons;
- expressing and qualifying an opinion politely;
- describing an experience with relevant detail;
- handling an unexpected everyday situation and requesting a workable solution;
- writing or understanding connected multi-sentence discourse.

Grammar should be described through Kiswahili forms and usage, not mechanically mapped from English grammar labels. A lesson's target must be demonstrated in its examples and tested by its exercises.

## Automated validation requirements

The future B1 validator must fail on:

- missing batch files, invalid JavaScript, missing registries, or batch sizes other than ten;
- missing or duplicate lesson IDs;
- missing titles or malformed vocabulary/example/check arrays;
- wrong per-lesson or whole-level counts;
- repeated vocabulary within one lesson;
- duplicate options or an answer not present among the options;
- missing Arabic or Kiswahili script in the appropriate fields;
- examples or explanations that are empty.

It should additionally report, without automatically failing:

- repeated vocabulary across lessons and levels;
- exact repeated Kiswahili example sentences;
- suspiciously similar lesson titles or exercise prompts;
- A2-to-B1 recycling that does not add a more demanding communicative use.

Automated checks cannot reliably judge idiomatic Kiswahili, register, pragmatic appropriateness, or CEFR alignment. Those require documented human review.

## Human review record

For each batch, record:

- reviewer identity/qualification and review date;
- dialect/register assumptions where relevant;
- corrections to vocabulary, grammar, spelling, and Arabic glosses;
- decisions on every exact repeated example sentence;
- approval or rejection of B1-level communicative demand.

Do not write “native-speaker reviewed” unless the reviewer actually meets that description and has reviewed the material.

## Release gate

B1 must remain hidden and marked planned until all ten batches pass automated validation, all editorial flags are resolved, a qualified Kiswahili reviewer has approved the content, runtime integration passes, and real-device language/audio behavior has been checked. A successful CI run is necessary but not sufficient.
