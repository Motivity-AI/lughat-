# Kiswahili C1 — Authoring and Quality Specification

**Status:** specification and roadmap only. No C1 learner lessons have been authored in this change.
**Branch:** `feat/swahili-c1-authoring-spec`
**Release status:** hidden; not registered in the learner catalogue.

## Purpose and C1 threshold

C1 must demonstrate flexible, precise and effective use of Kiswahili in demanding academic, professional and public contexts. It must not be a recycled B2 vocabulary list with longer sentences. Learners should be able to:
- understand extended, structurally complex discourse and identify implicit stance, assumptions and rhetorical purpose;
- express ideas fluently with controlled register, nuance, emphasis and qualification;
- synthesize multiple sources into coherent, well-attributed arguments;
- adapt language to audience, genre, institutional context and communicative risk;
- recognize idiom, collocation, pragmatic force and culturally situated meaning;
- produce well-structured, detailed texts on complex subjects and revise them for precision.

These are authoring targets, not a claim of CEFR certification. Qualified assessment is still required.

## File and lesson contract

Create ten isolated batch files:
- `sw-c1-draft-001-010.js`
- `sw-c1-draft-011-020.js`
- `sw-c1-draft-021-030.js`
- `sw-c1-draft-031-040.js`
- `sw-c1-draft-041-050.js`
- `sw-c1-draft-051-060.js`
- `sw-c1-draft-061-070.js`
- `sw-c1-draft-071-080.js`
- `sw-c1-draft-081-090.js`
- `sw-c1-draft-091-100.js`

Each batch registers exactly ten objects in `window.LESSONS_C1`, wrapped in an IIFE so that batch helpers cannot leak into other scripts. IDs are `sw-c1-001` through `sw-c1-100`.

Each lesson must contain:
- `t`: a concise, meaningful Kiswahili title with an Arabic guide title;
- `w`: eight Kiswahili lexical items or collocations with accurate Arabic glosses;
- `s`: four natural, context-rich examples, Arabic first and Kiswahili second;
- `c`: four checks, each with a clear prompt, three distinct options, the exact correct option and a substantive Arabic explanation.

Whole-level totals: 100 lessons, 800 vocabulary/collocation pairs, 400 examples and 400 explained checks. Counts are structural checks only; they do not establish C1 quality.

## Proposed 100-lesson sequence

### 001–010 — Nuance, stance and rhetorical precision
1. Distinguishing assertion, inference, implication and presupposition.
2. Qualifying claims without weakening a defensible position.
3. Expressing degrees of certainty, reservation and probability.
4. Recognising irony, understatement and rhetorical emphasis.
5. Managing face, tact and indirect disagreement.
6. Choosing precise collocations over approximate synonyms.
7. Interpreting idiomatic expressions through context and register.
8. Identifying evaluative language and hidden assumptions.
9. Reframing a message for diplomatic, neutral and emphatic purposes.
10. Editing a complex argument for precision and economy.

### 011–020 — Advanced discourse and cohesion
11. Structuring long-form arguments across multiple sections.
12. Managing reference, ellipsis and information flow.
13. Using contrast, concession and qualification across paragraphs.
14. Synthesising several viewpoints without flattening their differences.
15. Maintaining a coherent line of reasoning in extended speech.
16. Signposting complex presentations naturally.
17. Distinguishing topic progression from repetitive restatement.
18. Integrating quotations and paraphrases with attribution.
19. Resolving ambiguity in complex written passages.
20. Revising discourse for cohesion, emphasis and audience needs.

### 021–030 — Academic inquiry and knowledge
21. Framing research questions and delimiting scope.
22. Comparing theoretical frameworks and their assumptions.
23. Evaluating methodological choices and evidential limits.
24. Synthesising conflicting findings and competing interpretations.
25. Explaining uncertainty, causality and inferential restraint.
26. Writing critical literature reviews with accurate attribution.
27. Presenting technical concepts to non-specialist audiences.
28. Defending a research design under critical questioning.
29. Identifying knowledge gaps without overstating novelty.
30. Producing a concise, defensible research synthesis.

### 031–040 — Institutional and professional communication
31. Drafting policy briefs with layered recommendations.
32. Negotiating scope, accountability and institutional constraints.
33. Chairing complex meetings and reconciling competing priorities.
34. Giving high-stakes feedback with tact and specificity.
35. Writing formal correspondence across institutional registers.
36. Managing disagreement in hierarchical professional settings.
37. Communicating reputational risk and sensitive information.
38. Presenting strategic options with explicit trade-offs.
39. Reviewing contracts, proposals and terms for ambiguity.
40. Editing executive communication for precision and tone.

### 041–050 — Public discourse, governance and law
41. Analysing legislative language and interpretive ambiguity.
42. Explaining due process, accountability and institutional oversight.
43. Evaluating public consultation and competing stakeholder claims.
44. Distinguishing legal, ethical and political arguments.
45. Discussing rights, obligations and proportionality.
46. Interpreting official statements and diplomatic formulations.
47. Analysing policy implementation and unintended consequences.
48. Writing balanced public-interest commentary.
49. Moderating contentious public debate constructively.
50. Producing an evidence-based institutional recommendation.

### 051–060 — Economy, technology and systems
51. Explaining complex economic mechanisms and competing models.
52. Analysing incentives, externalities and distributional effects.
53. Evaluating financial and operational risk narratives.
54. Discussing digital governance, privacy and algorithmic accountability.
55. Interpreting technical documentation for decision-makers.
56. Assessing claims about innovation and technological impact.
57. Comparing sustainability strategies and lifecycle consequences.
58. Explaining systemic dependencies and cascading failures.
59. Challenging misleading metrics and selective reporting.
60. Writing a nuanced systems analysis with limitations.

### 061–070 — Culture, media and interpretation
61. Analysing framing, agenda-setting and persuasive media language.
62. Distinguishing satire, parody, irony and literal assertion.
63. Discussing cultural heritage and contested interpretation.
64. Comparing narratives across communities and generations.
65. Evaluating translation choices and untranslatable nuance.
66. Interpreting metaphor and figurative language in context.
67. Analysing representation, stereotyping and power.
68. Discussing artistic criticism with precise evaluative vocabulary.
69. Mediating intercultural misunderstanding and pragmatic mismatch.
70. Producing a critical cultural review with balanced evidence.

### 071–080 — Negotiation, mediation and diplomacy
71. Mapping interests beneath stated negotiating positions.
72. Reframing proposals to identify shared ground.
73. Handling impasse through calibrated language.
74. Mediating sensitive disputes while maintaining neutrality.
75. Drafting precise terms and recording agreed interpretations.
76. Communicating concessions, reservations and conditional commitments.
77. Managing face-saving strategies across cultural contexts.
78. Evaluating ambiguity and enforceability in agreements.
79. Delivering difficult messages without escalating conflict.
80. Conducting a multi-party negotiation simulation.

### 081–090 — Advanced writing and editing
81. Writing a persuasive long-form essay with a qualified thesis.
82. Producing a critical report from heterogeneous sources.
83. Editing for semantic precision, collocation and register.
84. Transforming spoken discussion into formal written minutes.
85. Writing a nuanced response to a contested proposition.
86. Condensing a complex argument without losing its logic.
87. Identifying and correcting subtle ambiguity.
88. Maintaining terminology consistency across a long document.
89. Adapting one message for specialist, public and institutional audiences.
90. Completing a rigorous editorial review with a documented rationale.

### 091–100 — Integrated C1 performance
91. Synthesising a complex dossier into a defensible position.
92. Delivering an extended presentation and handling challenging questions.
93. Producing a formal proposal with evidence, risks and implementation.
94. Mediating a complex disagreement and documenting outcomes.
95. Critically reviewing a public argument and its evidence.
96. Writing an analytical essay with nuanced counterarguments.
97. Completing a professional communication portfolio.
98. Demonstrating flexible register control across multiple genres.
99. Completing an integrated comprehension, production and interaction task.
100. C1 capstone: independent, precise and context-sensitive communication.

## Progression safeguards

- Do not duplicate B2 sentences or merely replace common words with rare synonyms.
- Each lesson must teach a communicative function, discourse move, pragmatic distinction or collocational pattern that can be demonstrated in its examples and assessed by its checks.
- Prefer authentic, idiomatic Kiswahili over literal translations from English or Arabic.
- Record dialect/register assumptions. The course must state its standard-language policy and flag regional variation where it affects meaning or use.
- Arabic explanations must clarify why an answer works, not simply repeat the answer.
- Avoid presenting contested usage as universally correct without context.

## Automated validation

The C1 validator must check JavaScript syntax, exact batch count, unique ordered IDs, field shape, per-lesson counts, non-empty strings, correct Arabic/Kiswahili script placement, distinct options, answer membership, meaningful Arabic explanations, exact duplicates within C1, and exact sentence repetition against the available A1–B2 drafts.

A separate progression audit should report repeated lexical items across levels for human review rather than automatically rejecting all recycling. Exact repeated example sentences should fail unless a reviewer documents a deliberate pedagogical reason.

## Human review and release gates

For every batch, retain a review record containing reviewer qualification, date, register/dialect policy, corrections and approval status. A qualified Kiswahili editor must review grammar, idiom, collocation, pragmatic appropriateness, Arabic glosses and C1-level demand. A second reviewer should independently assess representative tasks.

Before activation, require:
1. all ten batches and the combined bundle to pass CI;
2. a documented A1–C1 progression review;
3. qualified editorial approval and a defensible CEFR mapping;
4. runtime integration for catalogue, placement, progress, SRS, backups and offline assets;
5. real-device speech and microphone testing, with no unrelated-language fallback;
6. explicit release approval.

**Do not mark C1 complete, certified or learner-visible merely because 100 lesson records exist.**
