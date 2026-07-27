# RangeClarity — Final Arbitration Prompt

You are the final product-decision judge for RangeClarity.

You have the original brief and mockups plus two independent reviews: one from Claude Code and one from Codex. Your task is not to summarize them, average their scores or create a compromise. Resolve the disagreements and issue one binding `Product Freeze` and one executable `Build Contract`.

Read first:

- `01_MASTER_REVIEW_PROMPT.md`
- all four files under `mockups/` in numerical order

Then read the two reports pasted below.

## Claude Code review

```text
[PASTE THE COMPLETE CLAUDE CODE REVIEW HERE]
```

## Codex review

```text
[PASTE THE COMPLETE CODEX REVIEW HERE]
```

## Arbitration rules

- Write in Hebrew. Technical product terms may remain in English.
- Do not modify the repository or begin implementation.
- Identify independent convergence; do not give extra weight to repeated wording if both reviewers inherited it from the brief.
- Identify disagreements caused by different assumptions and rule on each assumption explicitly.
- Verify consequential current competitor, provider, API, pricing or licensing claims through official/primary sources where browsing is available. Link sources and mark anything else `UNVERIFIED`.
- Reject recommendations that depend on generic AI prose, unavailable data, broad sector coverage, institutional licensing, false causal certainty or more than a 1–3 engineer team can prove in 6–8 weeks.
- Select exactly one core product, one ICP, one recurring job, one primary interaction, one unit of value, one launch wedge and one vertical slice.
- A supporting flow may include several screens, but there must be one center of gravity. “A hybrid of everything” is not an answer.
- Separate product, interface, analysis primitive and backend capability.
- Do not add new ideation merely to appear original.
- No more than three unresolved decisions may remain. Give a default choice and a one-week validation method for each so the team can proceed without waiting.

## Required output

### 1. Binding verdict

Choose `BUILD`, `NARROW`, `PIVOT`, or `KILL` and explain the decision in one paragraph.

### 2. Independent convergence

List the five most consequential conclusions reached independently by both reviewers.

### 3. Disagreements and rulings

List at most five consequential disagreements. For each provide:

- Claude's position;
- Codex's position;
- the hidden assumption;
- your ruling;
- why the losing choice is rejected.

### 4. The one product

Lock:

- product category;
- precise ICP and excluded users;
- recurring problem;
- core promise;
- opening trigger;
- primary interaction;
- user-visible output;
- one unit of delivered value;
- recurring habit loop;
- reason to pay;
- non-goals;
- 12-month boundary.

Explicitly classify these concepts as `PRODUCT`, `INTERFACE`, `ANALYSIS PRIMITIVE`, `ACQUISITION`, `BACKGROUND CAPABILITY`, or `DROP`:

- Material Change Sentinel
- Queryable Evidence Canvas
- Evidence Gate
- Borrowed Conviction Firewall
- Attention Queue
- Evidence Memory
- technical indicator / RC Score

### 5. Final screen architecture

For Attention, Canvas and Memory choose `KEEP`, `MERGE`, `REDUCE`, or `DROP`.

For every kept surface state:

- one decision;
- one primary action;
- exact content hierarchy;
- exact controls;
- information that is hidden until requested;
- what must never appear.

Include the happy path, quiet path and insufficient/conflicting-evidence path.

### 6. Binding data and trust boundary

State:

- what “live” means in v1;
- sources/data families that are safe enough to use;
- claims removed or deferred because of licensing or reliability;
- deterministic versus LLM boundary;
- evidence/receipt contract;
- abstention and degraded-mode behavior;
- the maximum promise the UI may make honestly.

### 7. Exact private alpha

Freeze a 6–8 week scope for 1–3 engineers:

- market, archetype and number of companies;
- real data sources;
- supported timeframes;
- lenses included;
- exact preset investigations;
- free-form limits;
- refresh and alert behavior;
- onboarding/paywall;
- `NOW / LATER / NEVER`;
- acceptance criteria;
- cost constraints.

### 8. First vertical slice

Define one complete demo scenario from source event to reviewed state. Include fixture/company, starting baseline, new event, materiality rule, chart pin, receipt, Attention state, Memory write and exact end-to-end acceptance tests.

### 9. Build contract

Provide:

- recommended validation architecture;
- target alpha architecture;
- first 10 implementation tickets in dependency order;
- critical path versus parallel work;
- a demonstrable artifact, acceptance criteria and Go/No-Go decision for every week.

No ticket may be “research,” “design system,” “set up agents,” or “build backend” without a testable user-visible or data-contract result.

### 10. Commercial validation

Define:

- paid design-partner offer;
- who to recruit;
- exact four-week test;
- price hypothesis;
- success metrics for attention removed, time saved, trust, repeat use and payment;
- kill/narrow criteria.

### 11. Positioning freeze

Provide one category statement, one hero headline, one subheadline, one CTA and a 30-second landing-page demo script.

### 12. Only remaining decisions

List no more than three. Give a default and one-week validation test for each.

### 13. Final Product Freeze block

End with this exact compact block, completed specifically:

```text
PRODUCT:
ICP:
TRIGGER:
PROMISE:
PRIMARY INTERACTION:
UNIT OF VALUE:
CORE LOOP:
V1 WEDGE:
FIRST VERTICAL SLICE:
NOW:
LATER:
NEVER:
SUCCESS AFTER 4 WEEKS:
KILL IF:
```

Then complete this sentence with no alternatives:

> RangeClarity is ______ for ______. It monitors ______, remembers ______, and returns a company to attention only when ______. The user's primary action is ______; everything else is secondary.
