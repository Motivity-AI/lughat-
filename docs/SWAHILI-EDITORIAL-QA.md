# Kiswahili A1–A2 Editorial QA

Status: review aid for draft content only. This document is not evidence of native-speaker approval.

## Automated inventory

- A1: 100 lessons, 800 vocabulary entries, 400 example sentences, 400 checks.
- A2: 100 lessons, 800 vocabulary entries, 400 example sentences, 400 checks.
- A1 inventory scan found repeated vocabulary entries and 29 repeated example sentences.
- A2 inventory scan found repeated vocabulary entries and 2 repeated example sentences.
- The cross-level scan found 30 Kiswahili vocabulary forms appearing in both A1 and A2.

These are review flags, not automatic errors. Planned recycling may be pedagogically useful when the later lesson adds a new meaning, grammatical form, collocation, or communicative context. Identical examples repeated without a clear teaching purpose should normally be rewritten.

## Native-speaker review required

For every lesson, a qualified Kiswahili reviewer should verify:

1. **Meaning:** Arabic glosses match the Kiswahili word or phrase in context.
2. **Grammar:** noun classes and agreement, subject/object markers, tense/aspect, negation, questions, and word order are correct.
3. **Naturalness:** examples sound natural in standard written Kiswahili, not merely understandable translations.
4. **Orthography:** spelling, capitalization, punctuation, and diacritics are consistent.
5. **Level:** A1 teaches concrete high-frequency language and basic sentence patterns; A2 extends these with more contexts and combinations rather than simply repeating A1.
6. **Assessment:** each question has one defensible answer; distractors are plausible but unambiguous; explanations teach the relevant point.
7. **Audio:** a native speaker checks pronunciation, stress, rhythm, and intelligibility on actual target devices.

## Recording review decisions

For each flagged duplicate, record one decision:

- Keep: intentional spaced recycling; state the learning purpose.
- Differentiate: retain the word but add a new sense, inflection, collocation, or context.
- Replace: accidental repetition; supply a distinct example or vocabulary item.
- Correct: linguistic or translation error; provide the corrected form and explanation.

## Release gate

Do not activate Kiswahili in the learner catalogue until A1 and A2 have:
- completed native-speaker review with recorded corrections;
- passed the automated structure and runtime validators;
- passed browser and mobile speech tests with actual installed voices and microphone permissions;
- passed lesson-flow, placement, progress-save, offline, and accessibility checks.

A successful code build does not establish linguistic correctness or device speech availability.

## Specific sentence-overlap flags from the current draft scan

The current scan identified these exact repeated Kiswahili example sentences in A1:

| Kiswahili sentence | Lesson IDs | Required editorial action |
|---|---|---|
| `samahani, kituo kiko wapi?` | A1-001, A1-040, A1-095 | Check whether each occurrence teaches a distinct speech act; otherwise rewrite later occurrences. |
| `watoto wanacheza.` | A1-016, A1-047, A1-089 | Replace duplicates unless the context explicitly teaches a new grammatical or discourse feature. |
| `ninaishi dubai.` | A1-002, A1-060 | Verify normalized source spelling and decide whether one example should use a different place/context. |
| `kitabu kiko juu ya meza.` | A1-006, A1-044 | Avoid repeating the same locative example without a new learning purpose. |
| `ninataka kununua mkate.` | A1-012, A1-034 | Rewrite one occurrence or document the intended contrast. |

The A2 scan identified these exact repeats:

| Kiswahili sentence | Lesson IDs | Required editorial action |
|---|---|---|
| `tunaweza kutokubaliana kwa heshima.` | A2-013, A2-057 | Check for a distinct pragmatic target; otherwise rewrite. |
| `tunahitaji nishati safi.` | A2-028, A2-071 | Check whether the later context adds a new communicative demand; otherwise rewrite. |

**Normalization note:** the sentence list above is a human-review sample, not a complete substitute for rerunning the audit. The source scan normalizes whitespace and case; editorial review must also check punctuation variants and near-duplicates.

## Post-correction exact-sentence scan

After the subsequent A1 correction pass, fresh normalized scans found:

- A1 lessons 001–050: no exact repeated example sentences within this half.
- A1 lessons 051–100: no exact repeated example sentences within this half.
- A2 lessons 001–100: no exact repeated example sentences across the full level.
- A combined cross-check between A1 lessons 001–050 and 051–100 remains outstanding; therefore do not report the entire A1 level as globally duplicate-free yet.
- These scans normalize case and whitespace. They do not detect near-duplicates, punctuation variants, or linguistic/semantic repetition.

The earlier sentence-overlap tables above describe the pre-correction baseline and are retained as historical examples of issues found; they are not a current list of unresolved duplicates.

## Second editorial correction pass — 28 December 2026

Further edits were made across eight A1 batch files (lessons 021–100) to remove the remaining exact repeats found within each 50-lesson half. Both halves now pass separate exact-sentence scans with no within-half duplicate examples. A2's full 100-lesson scan also remains clear of exact duplicate examples. The cross-half A1 comparison and all near-duplicate/linguistic reviews are still pending.

## First editorial correction pass — 28 December 2026

Seven source batch files were edited to remove selected exact sentence repeats. These are draft editorial changes and have not been reviewed by a native speaker.

| Original repeated example | Lesson changed | Replacement example |
|---|---|---|
| `Samahani, kituo kiko wapi?` | A1-040 | `Samahani, unaweza kunielekeza?` |
| `Samahani, kituo kiko wapi?` | A1-095 | `Samahani kwa kuchelewa.` |
| `Ninataka kununua mkate.` | A1-034 | `Ninataka kununua bidhaa hii.` |
| `Watoto wanacheza.` | A1-047 | `Ninapenda kuimba.` |
| `Watoto wanacheza.` | A1-089 | `Watu wanacheza pamoja.` |
| `Kitabu kiko juu ya meza.` | A1-044 | `Saa iko karibu na kioo.` |
| `Ninaishi Dubai.` | A1-060 | `Ninapenda kuzungumza Kiswahili.` |
| `Tunaweza kutokubaliana kwa heshima.` | A2-057 | `Ni muhimu kuheshimu maoni tofauti.` |
| `Tunahitaji nishati safi.` | A2-071 | `Matumizi ya nishati safi hupunguza uchafuzi.` |

The inventory totals and overlap counts above describe the earlier baseline scan. They must be regenerated after this correction pass; do not treat the old counts as current post-edit counts. All replacement sentences remain subject to native-speaker review for idiomatic usage and level suitability.

## Cross-level vocabulary requiring a progression check

The audit found 30 forms shared between A1 and A2, for example: `hali ya hewa`, `wageni`, `kuchelewa`, `ratiba`, `daktari`, `maumivu`, `kusafisha`, `wiki iliyopita`, `kujibu`, `mazoezi`, `kutuma`, `mtandao`, `baadaye`, `kufunga`, `huduma`, `msaada wa dharura`, `mapumziko`, `usalama`, `hatari`, `tahadhari`, `polepole`, `dawa`, `jirani`, `pasipoti`, `kumbuka`, `kwa sababu`, `miadi`, `sherehe`, and `suluhisho`.

For each shared form, confirm that A2 adds a more demanding use, collocation, grammatical pattern, or communicative context. Do not remove useful high-frequency recycling solely to make the overlap count zero.
