# Kiswahili A1–A2 Editorial QA

Status: review aid for draft content only. This document is not evidence of native-speaker approval.

## Automated inventory

- A1: 100 lessons, 800 vocabulary entries, 400 example sentences, 400 checks.
- A2: 100 lessons, 800 vocabulary entries, 400 example sentences, 400 checks.
- A1 inventory scan found repeated vocabulary entries and 29 repeated example sentences.
- A2 inventory scan found repeated vocabulary entries and 2 repeated example sentences.
- The cross-level scan found 30 Kiswahili vocabulary forms appearing in both A1 and A2.

These are review flags, not automatic errors. Planned recycling may be pedagogically useful when the later lesson adds a new meaning, grammatical form, collocation, or communicative context. Identical examples repeated without a clear teaching purpose should normally be rewritten.

## Regression safeguards added

The A1 validator now fails if any exact Kiswahili example sentence is repeated within its 100-lesson draft, using case-insensitive comparison and whitespace normalization. The A2 validator's editorial scan whitespace normalization was corrected so repeated-space variants are compared consistently across A1 and A2. These checks catch exact-text regressions; they do not replace a human linguistic review.

## Vocabulary recycling audit — 28 December 2026

The successful course-validation workflow reported 198 repeated Kiswahili vocabulary terms within A1 and 283 repeated terms across the combined A1/A2 scan. These are **term-occurrence overlap signals**, not 198 or 283 erroneous lessons. The sample includes essential beginner expressions such as `hujambo`, `asante`, `karibu`, `tafadhali`, pronouns, numbers, and `mwalimu`, which can reasonably recur in greetings, introductions, classroom language, and spaced review.

Editorial decision:
- Do not mechanically delete repeated high-frequency words; that would weaken useful retrieval practice and create unnatural lesson vocabulary.
- Review each repeated term in context: confirm it is intentionally recycled, appears in a new communicative task or review cycle, and does not displace new level-appropriate vocabulary.
- Flag accidental same-lesson repetition separately; the structural validators already reject duplicate vocabulary within a lesson.
- Before publication, a Kiswahili editor should review frequency, level progression, natural collocations, and whether A2 adds new meaning/use rather than simply repeating A1.

The current validator reports aggregate overlap and a small sample. It does not yet classify intentional recycling, measure distribution across lessons, or assess semantic progression.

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

## Full-level exact-sentence scan — 28 December 2026

A complete scan was rerun against all ten source batches for each level after the second correction pass.

- A1: 100 lessons and 400 example sentences scanned; **zero exact duplicate Kiswahili example sentences**.
- A2: 100 lessons and 400 example sentences scanned; **zero exact duplicate Kiswahili example sentences**.
- Normalization: trimmed leading/trailing whitespace, collapsed repeated whitespace, and compared case-insensitively.
- This is an exact-text audit only. It does not establish that examples are idiomatic, grammatically correct, culturally appropriate, CEFR-aligned, or free of near-duplicates.
- The historical duplicate tables below document issues found before correction; they are not unresolved current findings.

The full audit used the actual ten batch files per level and inspected each lesson's four example sentences. Any later content edits must trigger this audit again.

## First editorial correction pass — 28 December 2026

Seven source batch files were initially edited to remove selected exact sentence repeats. These are draft editorial changes and have not been reviewed by a native speaker.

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


## Current A1–B1 progression audit — 28 December 2026

A fresh source audit after the latest content corrections confirms 100 lessons in each of A1, A2 and B1, with 8 vocabulary pairs, 4 bilingual examples and 4 checks per lesson (2,400 vocabulary pairs, 1,200 examples and 1,200 checks across the three levels). The audit found no exact repeated Kiswahili example sentence between A1/A2, A1/B1 or A2/B1. Exact vocabulary forms do recur across levels; this is a progression review item rather than an automatic failure, because useful recycling can be appropriate when later lessons add new collocations, grammar or communicative complexity.

A reproducible check is now wired into `scripts/audit-swahili-level-progression.mjs` and the validation workflow. It validates the three levels' lesson contracts, fails on exact cross-level example duplication, and reports cross-level vocabulary recycling for editorial disposition. This check does not detect paraphrased repetition, unnatural language, incorrect translations, or CEFR misalignment.

During this audit, the B1 final batch (091–100) was found to have malformed vocabulary/example array boundaries. The ten lessons were rebuilt with exactly 8 vocabulary pairs, 4 Arabic–Kiswahili examples and 4 explained checks each. The combined B1 bundle was regenerated from all ten source batches. The final-batch validator's whitespace normalization and completion message were corrected, and the same whitespace-regex defect was corrected in validators for batches 041–090.

These are source-level structural findings, not native-speaker approval. A qualified Kiswahili reviewer must still verify idiomaticity, grammar, spelling, regional usage and CEFR progression before activation.
