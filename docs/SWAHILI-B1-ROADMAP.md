# Kiswahili B1 — Curriculum Roadmap (Draft)

## B1 batch 041–050 validator follow-up

The latest CI attempt also exposed an over-escaped Arabic Unicode range in the same batch validator. Both the lesson-ID pattern and Arabic-script check have now been corrected. The source file's missing closing parenthesis is repaired. A complete CI run is still needed to verify all corrections and the remaining batches.

## Follow-up validator correction — 28 December 2026

After the missing closing parenthesis was repaired, the next CI attempt reached B1 batch 041–050 and exposed an over-escaped lesson-ID regular expression in that batch's validator. The validator pattern has now been corrected to match IDs such as `sw-b1-041`. No full post-fix CI success is confirmed yet.

## CI-discovered source syntax repair — 28 December 2026

The first GitHub Actions run from the stacked B2 draft PR executed the A1/A2 checks and B1 batches 001–040 successfully, then found a JavaScript syntax error in `sw-b1-draft-041-050.js`: the outer `LESSONS_B1.push(...)` call was missing its final closing `);`. The source file has been repaired, the combined B1 bundle rebuilt, and the hidden runtime B1 bundle refreshed. The full workflow has not yet completed successfully after this repair; the remaining B1 batch checks, combined bundle validation, progression audit and B2 batch check must still run.

## Final batch structural repair and A1–B1 progression audit — 28 December 2026

The latest cross-level audit exposed a malformed array boundary in the final B1 source batch. Lessons 091–100 have been rebuilt as clean lesson objects, each with 8 Kiswahili–Arabic vocabulary pairs, 4 Arabic–Kiswahili examples, and 4 explained checks. The combined `sw-b1-draft.js` bundle was regenerated from all ten batches. Validators for B1 batches 041–090 had an incorrectly escaped whitespace-normalization pattern; this has been corrected, and the final-batch validator's stale partial-draft message was replaced.

A fresh source audit confirms 100 lessons per level for A1, A2 and B1 (2,400 vocabulary pairs, 1,200 examples and 1,200 checks in total). It found no exact repeated Kiswahili example sentence across the three levels. Exact vocabulary recycling is reported for editorial review rather than automatically rejected, because a later level may reuse a high-frequency term in a more demanding collocation or context. The check is wired through `scripts/audit-swahili-level-progression.mjs`.

The audit is structural and exact-text based. It does not establish idiomaticity, grammatical correctness, semantic non-repetition, CEFR alignment or cultural suitability. Native-speaker review remains mandatory. B1 remains hidden and the overall Kiswahili language remains planned until A1–C1, integration, specialist review and real-device speech QA are complete.

## Whole-level example audit — 28 December 2026

A source-level audit across all ten B1 batches found one repeated Kiswahili sentence between the community-health and public-health lessons. The wording in the later batch was revised. The audit also found that the final batch's example arrays had inconsistent counts and repeated entries. Lessons 091–100 were normalized to exactly four Arabic–Kiswahili examples each, and the combined bundle was rebuilt.

After correction, the audit reports exactly 400 bilingual examples across 100 lessons, exactly four per lesson, and zero exact repeated Kiswahili example sentences across the level. The whole-level validator now treats an exact duplicate as a validation failure rather than a warning.

This audit checks exact textual repetition and array structure only. It does not detect paraphrased repetition, incorrect grammar, unnatural phrasing, translation nuance, CEFR suitability, or cultural issues. Qualified Kiswahili editorial review remains a release gate.

## Combined draft bundle and whole-level checks — 28 December 2026

All ten B1 lesson batches (001–100) have now been assembled into `sw-b1-draft.js`. The assembly is reproducible through `scripts/build-swahili-b1-draft.mjs`, which wraps each batch in an isolated scope to avoid top-level declaration collisions. `scripts/validate-swahili-b1-bundle.mjs` checks JavaScript syntax, all 100 sequential lesson IDs, 8 vocabulary pairs, 4 bilingual examples, and 4 explained checks per lesson, plus the whole-level totals (800 vocabulary items, 400 examples, 400 checks). Exact repeated Kiswahili examples across batches are reported for editorial review.

The workflow now rebuilds the bundle from the ten source batches and validates the combined result. This is an automated structural check, not proof of linguistic accuracy, CEFR alignment, cultural suitability, or device speech quality. The bundle remains a draft and has not been added to the active learner catalogue.

## Tenth batch progress — 28 December 2026

The tenth and final authored batch, `sw-b1-draft-091-100.js`, adds lessons on regional cooperation, emergency planning, public-service quality, communication during organizational change, energy use, information management, intercultural communication, policy evaluation, accountable leadership, and consolidating learning into next steps.

Across batches 001–100, the B1 draft now contains 100 lessons, 800 vocabulary items, 400 bilingual examples, and 400 explained checks. A dedicated validator for lessons 091–100 has been added and wired into `.github/workflows/validate.yml`.

Completion of the 100 lesson drafts is not a release approval. The level remains hidden from learners and requires full linguistic, pedagogical, cultural, and runtime review. No successful CI run has yet been confirmed for the latest branch head.

## Ninth batch progress — 28 December 2026

The ninth batch, `sw-b1-draft-081-090.js`, adds lessons on workers' rights, financial services, time management, public transport, heritage preservation, road safety, accessible services for people with disabilities, research methods and evidence, digital commerce, and community development evaluation.

Across batches 001–090, the draft now contains 90 lessons, 720 vocabulary items, 360 bilingual examples, and 360 explained checks. A dedicated validator for lessons 081–090 has been added and wired into `.github/workflows/validate.yml`.

This batch is authored and validator-wired; no successful CI run has yet been confirmed for the latest branch head. The complete B1 level remains partial, hidden from learners, and pending qualified Kiswahili editorial review.

## Eighth batch progress — 28 December 2026

The eighth batch, `sw-b1-draft-071-080.js`, adds lessons on community health services, service contracts, online safety, effective meetings, customer complaints, equality and inclusion, climate change, project management, reading culture, and professional communication.

Across batches 001–080, the draft now contains 80 lessons, 640 vocabulary items, 320 bilingual examples, and 320 explained checks. A dedicated validator for lessons 071–080 has been added and wired into `.github/workflows/validate.yml`. The Arabic wording in lesson 071 was corrected before closing this batch.

This batch is authored and validator-wired; no successful CI run has yet been confirmed for the latest branch head. The complete B1 level remains partial, hidden from learners, and pending qualified Kiswahili editorial review.

## Seventh batch progress — 28 December 2026

The seventh batch, `sw-b1-draft-061-070.js`, adds lessons on education quality, job interviews, small entrepreneurship, sustainable agriculture, water conservation, urban planning, waste management, responsible tourism, workplace conflict resolution, and evidence-based decisions.

Across batches 001–070, the draft now contains 70 lessons, 560 vocabulary items, 280 bilingual examples, and 280 explained checks. A dedicated validator for lessons 061–070 has been added and wired into `.github/workflows/validate.yml`. It checks syntax, lesson IDs, per-lesson counts, bilingual pair shape and language order, within-lesson vocabulary duplicates, exact repeated examples within the batch, and quiz answer consistency.

No GitHub Actions run has yet been confirmed for the latest branch head. This batch is recorded as authored and validator-wired, not CI-passed. The complete B1 level remains partial, hidden from learners, and pending qualified Kiswahili editorial review.

## Sixth batch progress — 28 December 2026

The sixth batch, `sw-b1-draft-051-060.js`, adds lessons on community health services, road safety, financial services, consumer rights, customer service quality, time management, everyday technology, healthy workplaces, public transport, and project evaluation.

Across batches 001–060, the draft now contains 60 lessons, 480 vocabulary items, 240 bilingual examples, and 240 explained checks. A dedicated validator for lessons 051–060 has been added and wired into `.github/workflows/validate.yml`. It checks syntax, IDs, lesson counts, bilingual pair shape and language order, within-lesson vocabulary duplicates, exact repeated examples within the batch, and quiz answer consistency.

No GitHub Actions run has yet been confirmed for the latest branch head. This batch is recorded as authored and validator-wired, not CI-passed. The complete B1 level remains partial, hidden from learners, and pending qualified Kiswahili editorial review.

## Fifth batch progress — 28 December 2026

The fifth batch, `sw-b1-draft-041-050.js`, adds lessons on cultural traditions, community events, intercultural differences, local heritage, civic participation, generational change, inclusion, media responsibility, community mediation, and evaluating social change.

Across batches 001–050, the draft now contains 50 lessons, 400 vocabulary items, 200 bilingual examples, and 200 explained checks. A dedicated validator for lessons 041–050 has been added and wired into `.github/workflows/validate.yml`. The new validator checks syntax, lesson IDs, per-lesson counts, bilingual pair shape and language order, duplicate vocabulary within each lesson, exact repeated examples within the batch, and quiz answer consistency.

The latest pull-request head is the workflow commit, but no GitHub Actions run is currently returned for that exact head. Therefore this is recorded as authored and validator-wired, not CI-passed. The complete B1 level remains partial, hidden from learners, and pending qualified Kiswahili editorial review.

## Fourth batch progress — 28 December 2026

The fourth batch, `sw-b1-draft-031-040.js`, adds lessons on weather and climate, energy use, contracts, product quality, confidential information, education challenges, sustainable tourism, business growth, relocation, and evidence-based decisions.

Across batches 001–040, the draft now contains 40 lessons, 320 vocabulary items, 160 bilingual examples, and 160 explained checks. A direct combined inspection of all four batches checked lesson counts, unique vocabulary within each lesson, Arabic-first/Kiswahili-second example order, quiz structure and answer membership, and exact repeated Kiswahili example sentences. No structural issues, within-lesson repeated vocabulary, or exact repeated example sentences were found in that inspection.

A fourth batch-specific validator has been added to the repository validation workflow. This is a direct source inspection, not yet a fresh GitHub Actions pass on the latest branch head. The level remains incomplete, hidden from learners, and pending qualified Kiswahili editorial review.

## Third batch progress — 28 December 2026

The third batch, `sw-b1-draft-021-030.js`, adds ten lessons on household budgeting, public transport, workplace disagreement, cultural events, public services, nutrition vocabulary, emergency communication, job interviews, volunteering, and evaluating progress.

Across batches 001–030, the draft now contains 30 lessons, 240 vocabulary items, 120 bilingual examples, and 120 explained checks. A direct inspection loaded all three batches together and checked lesson IDs, per-lesson content counts, unique vocabulary within each lesson, Arabic-first/Kiswahili-second example order, quiz answer consistency, and exact duplicate Kiswahili example sentences. No structural issues or exact repeated example sentences were found in that inspection.

A third batch-specific validator has been added to the repository workflow. The latest branch head still needs a fresh GitHub Actions run; the direct inspection is not a substitute for CI or qualified Kiswahili editorial review. B1 remains a partial, hidden draft.

## Second batch progress — 28 December 2026

The second draft batch, `sw-b1-draft-011-020.js`, has been added. It covers travel changes, housing and neighbourhood life, environmental care, work and time management, technology troubleshooting, independent learning, customer service, community participation, evaluating news sources, and future plans.

This adds another 10 lessons, 80 vocabulary items, 40 bilingual examples, and 40 explained checks. Both B1 batches were loaded and inspected directly: lesson IDs and per-lesson counts are correct, Arabic-first/Kiswahili-second example ordering is correct, and no exact duplicate Kiswahili example sentences were found across lessons 001–020.

A separate structural validator for lessons 011–020 is now included in the GitHub validation workflow. The workflow still needs to run on the latest branch head before this batch can be described as CI-verified. B1 remains incomplete and hidden; qualified Kiswahili editorial review is still outstanding.

## Implementation progress — 28 December 2026

The first authoring batch now exists as `sw-b1-draft-001-010.js` with ten draft lessons covering opinion and justification, causes and outcomes, event sequencing, comparing options, problem-solving dialogue, describing experience, summarising information, meetings, respectful disagreement, and work email.

Current batch totals: 10 lessons, 80 vocabulary items, 40 bilingual examples, and 40 explained checks. A dedicated structural validator is wired into the repository validation workflow. The batch was syntax-checked and its lesson counts, IDs, vocabulary uniqueness, bilingual examples, and quiz-answer contracts were inspected directly; the most recent GitHub Actions validation run predates this B1 addition, so a fresh CI pass is still pending.

**This is only 10% of the planned B1 level.** Batches 011–100 do not yet exist. The batch is not registered in the learner catalogue and must remain hidden. Its Kiswahili phrasing still needs qualified editorial review; structural validation is not linguistic approval.


**Status:** planning only. This document does not publish, activate, or certify a B1 course.

## Release principles

- Keep B1 hidden until the full course is authored, independently validated, reviewed by a proficient Kiswahili editor, and tested in the app.
- Use CEFR B1 as the outcome target: learners can understand the main points of clear standard input on familiar matters, manage common situations, produce connected text, and briefly explain opinions and plans.
- Do not treat lesson count, vocabulary count, or passing a schema validator as proof of CEFR alignment.
- Recycle A1/A2 language deliberately in richer contexts; do not repeat identical example sentences or reuse a lower-level lesson with only a new title.
- Do not claim native-speaker review unless a named, qualified reviewer has actually completed it.

## Proposed structure

Plan 100 lessons in ten reviewable batches of ten. Each lesson should have one communicative outcome, a short contextual dialogue or reading, vocabulary in context, one focused grammar/pragmatics target, comprehension or production practice, and an explained answer key.

| Batch | Communicative focus | Language development |
|---|---|---|
| 001–010 | Personal experiences, life changes, biographies | Past-event narration; time sequencing; present perfect-like meanings expressed idiomatically |
| 011–020 | Work, study, and goals | Giving reasons; plans and intentions; polite requests and workplace interaction |
| 021–030 | Travel, services, and unexpected problems | Asking for clarification; reporting problems; conditional meaning in natural Kiswahili |
| 031–040 | Health, wellbeing, and advice | Describing symptoms; recommendations; obligation and possibility |
| 041–050 | Community, culture, and social events | Comparing practices; expressing agreement/disagreement tactfully |
| 051–060 | News, media, and information | Summarising key points; reported information; distinguishing fact from opinion |
| 061–070 | Environment and public issues | Cause and effect; proposals; supporting an argument with examples |
| 071–080 | Stories, memories, and descriptions | Narrative cohesion; relative clauses and descriptive precision |
| 081–090 | Consumer choices, money, and technology | Evaluating options; negotiating; explaining advantages and disadvantages |
| 091–100 | Integrated B1 tasks and review | Longer connected speech/writing; functional review; CEFR-style integrated tasks |

The grammar labels above are planning prompts, not permission to force English grammatical categories onto Kiswahili. Final targets and terminology must be checked against authentic Kiswahili usage.

## Lesson quality gate

Every lesson must:

1. State a measurable learner-facing communicative outcome.
2. Use natural, idiomatic Kiswahili, with consistent spelling and register.
3. Include vocabulary that is useful in context, with accurate Arabic glosses.
4. Provide examples that demonstrate the target naturally and are not copied verbatim from other lessons.
5. Include exercises that test meaning and use, not only word recognition.
6. Explain why the correct answer is correct; distractors must be plausible but unambiguous.
7. Avoid cultural stereotypes and include context where a phrase is regionally or socially marked.
8. Distinguish learner production tasks from automatically gradable questions.

## Editorial and technical validation

Before a batch can be considered review-ready:

- Run the schema and runtime validators.
- Check duplicate lesson IDs, within-lesson duplicate vocabulary, cross-lesson vocabulary recycling, and exact repeated sentences.
- Review A2-to-B1 overlap to confirm that recycled terms gain new communicative depth.
- Check Arabic translations and punctuation direction in the RTL interface.
- Verify that audio controls never silently substitute an unrelated language voice. A correct locale tag is not proof that a device has an installed Kiswahili voice.
- Test lesson loading, progress, review scheduling, offline access, and backup/restore in the app.

## Publication gate

B1 remains **planned/hidden** until:
- all 100 lessons are complete and validators pass;
- a proficient Kiswahili reviewer has documented review and corrections;
- editorial overlap flags have been dispositioned;
- app integration and regression tests pass;
- audio and pronunciation behavior has been checked on supported real devices;
- the project owner explicitly approves activation.

No placeholder lesson batches, synthetic review claims, or successful CI run alone can satisfy this gate.
