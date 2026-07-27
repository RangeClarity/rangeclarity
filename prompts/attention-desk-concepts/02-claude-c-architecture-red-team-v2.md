# RangeClarity — Direction C Architecture Red Team v2

Runner: Claude Code
Mode: product architecture and interaction planning only
Implementation: FORBIDDEN
Visual mockup construction: FORBIDDEN
Current website changes: FORBIDDEN

## Mission

Perform an independent product-architecture red-team review of RangeClarity Attention Desk Direction C — Balanced Hybrid.

Direction C is selected only as the strongest architectural starting point. It is not founder-approved visually, and it is not approved for implementation.

The purpose of this pass is to identify why the current concept still feels basic, why the State is not yet a strong signature product moment, why the queue does not feel useful, why zero-CLEAR is semantically confusing, and how mobile can remain chart-first.

Do not defend the existing concept. Treat the founder feedback below as authoritative usability evidence.

## Repository lock

Expected root:

C:\Users\USER\Claude\Projects\RangeClarity

Expected branch:

landing-mobile-cta-polish

Run the normal read-only repository checks individually.

The worktree is heavily dirty. Treat every existing file as founder-owned.

Never reset, restore, clean, stash, stage, commit, push, merge, deploy, install packages, or modify an existing dirty file.

## Read-only sources

Read these before analysis:

1. docs/product-concept/attention-desk/RANGECLARITY_PREMIUM_CONCEPT_FREEZE_v1.md
2. docs/product-concept/attention-desk/RANGECLARITY_VISUAL_CONSTITUTION_v1.md
3. docs/product-concept/attention-desk/ATTENTION_DESK_CONCEPT_COMPETITION_BRIEF_v1.md
4. output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md
5. RC1_BETA_PRODUCT_CONTRACT.md
6. pine/rangeclarity_beta_demo.pine
7. reports/attention-desk-concepts-v1/DIRECTION_C_RATIONALE.md
8. reports/attention-desk-concepts-v1/COMPARISON_SCORECARD.md
9. reports/attention-desk-concepts-v1/FOUNDER_DECISION_SHEET.md
10. output/attention-desk-concepts-v1/direction-c-balanced-hybrid/index.html
11. output/attention-desk-concepts-v1/direction-c-balanced-hybrid/styles.css
12. output/attention-desk-concepts-v1/direction-c-balanced-hybrid/app.js
13. all four Direction C screenshots
14. output/attention-desk-concepts-v1/review-board.html

Source precedence:

1. Pine and Product Truth control implemented vocabulary.
2. Founder feedback in this prompt controls the next design iteration.
3. Premium Concept Freeze controls product architecture and scope boundaries.
4. Visual Constitution controls design doctrine.
5. Existing C concept is evidence to critique, not a source that must be preserved.

## Founder feedback

The founder currently believes Direction C is the strongest base, but made these observations:

1. The State is understandable, but it needs significantly more visual authority through color, boundary, geometry, typography, or a dedicated product treatment.
2. The chart and Evidence successfully feel like the primary surface.
3. The current Queue is not compelling. It should probably be collapsed by default and expanded through a chevron, drawer, sheet, or similarly deliberate progressive-disclosure pattern.
4. The zero-CLEAR screen was confusing. It was unclear whether zero CLEAR meant “no good structure,” whether it was a chart State, or what exactly had happened.
5. Mobile is acceptable but not premium. The layout does not yet keep the user’s eye strongly enough on the chart.
6. The current concept still feels basic and insufficiently resolved to qualify as a serious professional work product.
7. More critique, more iterations, and genuinely independent architectural thinking are required before implementation.

## Mandatory semantic correction

Chart-level State has exactly three values:

- SKIP
- WATCH
- CLEAR

Zero CLEAR is NOT a fourth chart-level State.

Zero CLEAR is a session-level result meaning that none of the charts in the bounded review earned CLEAR.

A zero-CLEAR session may still include WATCH charts and may include several different Missing Pieces.

Future architecture must visually distinguish:

- Chart State
- Selected-chart reasoning
- Session Result
- Queue distribution

Never use the same label, location, scale, or component anatomy for chart State and session result.

Recommended session language:

SESSION RESULT
0 of 10 charts earned CLEAR
8 SKIP · 2 WATCH · 0 CLEAR
Most repeated constraint: Needs cleaner regime

The selected chart below or beside this summary must retain its own independent State.

## Required independent critique lenses

Produce separate analysis from each of these perspectives before synthesizing:

1. Product information architect
2. Interaction designer
3. Information-visualization and chart-focus specialist
4. Mobile-first product designer
5. Professional financial-workspace credibility reviewer
6. Skeptical first-time RangeClarity user
7. RangeClarity doctrine and false-confidence red-team reviewer
8. Accessibility and focus-management reviewer

Do not merge the voices prematurely.

For each reviewer provide:

- top five failures;
- what must remain;
- what must be removed;
- one architectural principle for v2;
- one measurable acceptance test.

## Core architecture questions

Answer explicitly:

1. What should the eye see first?
2. Where should the chart-level State live?
3. How should State attach visually and semantically to the chart?
4. How can State feel strong without becoming an action prompt?
5. How should Missing Piece remain immediately attached to State?
6. How should the Queue remain discoverable while staying subordinate?
7. Should the Queue open as a right drawer, bottom drawer, modal sheet, dedicated view, or optional pinned rail?
8. What is the default Queue state on desktop?
9. What is the default Queue state on mobile?
10. How should chart selection update the State, chart, reason, and inspector?
11. How is zero CLEAR communicated as a completed session result rather than failure or a chart State?
12. Which information is visible by default and which uses progressive disclosure?
13. What makes this feel like a serious daily work product rather than a polished concept page?
14. What can be removed from C without losing value?
15. What is the minimum architecture that proves the Attention Desk adds value beyond TradingView?

## State Gate specification

Design the semantic specification for a reusable signature component called the State Gate.

It must include:

- State label;
- SKIP / WATCH / CLEAR value;
- one-sentence meaning;
- Missing Piece;
- “Why not higher?” relationship;
- Phase and Chase as subordinate context;
- Instruction: None or an equivalent non-action boundary;
- semantic color;
- non-color state distinction;
- desktop anatomy;
- mobile anatomy;
- transition behavior when another chart is selected;
- accessibility behavior;
- reduced-motion behavior.

State cannot be only a badge.

Do not use:

- green/red;
- pulse;
- celebratory CLEAR;
- large glow;
- gauge;
- progress ring;
- action CTA;
- signal language.

## Queue progressive-disclosure specification

Create a full interaction specification for a bounded ten-chart Queue.

Default collapsed example:

REVIEW SET · 10 CHARTS
8 SKIP · 2 WATCH · 0 CLEAR
[chevron]

Required behavior:

- collapsed by default unless strong evidence supports otherwise;
- clearly discoverable;
- selected-chart identity remains visible while closed;
- opens without permanently shrinking the chart;
- desktop and mobile may use different containers;
- one selected chart at a time;
- row contains chart label, timeframe, State, and short Missing Piece;
- keyboard navigation;
- clear close behavior;
- focus returns to the affected chart;
- no infinite-scroller or market screener behavior;
- no carousel ambiguity.

Evaluate at least:

- right drawer;
- bottom drawer;
- dedicated queue view;
- optional pinned mode.

Recommend one default and explain why.

## Mobile chart-first specification

Define a mobile reading order that keeps the chart central.

Test at:

- 430 × 932
- 390 × 844
- 360 × 800

Requirements:

- no desktop shrink;
- no three-column compression;
- no tiny metadata;
- minimum 44px touch targets;
- State and Missing Piece visible before deep scrolling;
- the chart begins within the first primary viewport or immediately after a compact State Gate;
- Queue opens as a deliberate sheet or dedicated view;
- session result does not push the chart out of focus;
- inspector information uses progressive disclosure;
- no horizontal overflow.

## Serious-work-product criteria

Define what “serious professional work product” means for RangeClarity in observable interface terms.

Cover:

- information hierarchy;
- alignment;
- interaction continuity;
- selected and non-selected states;
- chart-to-reason relationship;
- density;
- typography;
- component discipline;
- system feedback;
- loading or updating behavior at concept level;
- empty versus complete session behavior;
- keyboard and focus behavior;
- responsive intermediate widths;
- restraint versus under-design.

Do not solve seriousness by adding more cards, metrics, widgets, colors, or fake live-market chrome.

## Three C-derived architecture briefs

Create exactly three materially distinct C-derived architectures.

They must share RangeClarity doctrine but differ structurally.

Suggested problem frames, not mandatory names:

A. State-anchor-first
- State Gate is the main entry point.
- Chart and reason are visibly bound.
- Queue is a secondary drawer.

B. Chart-lens-first
- Chart receives maximum visual authority.
- State Gate is integrated into the evidence frame.
- Inspector and Queue use progressive disclosure.

C. Workbench-first
- A precise professional workspace.
- Strong selected-object continuity.
- Serious reasoning panel.
- Queue stays collapsed until requested.

For each architecture define:

- desktop layout;
- mobile layout;
- eye path;
- State Gate placement;
- Queue model;
- session-result placement;
- chart size and dominance;
- inspector behavior;
- Thesis vs Evidence treatment;
- strongest product moment;
- primary risk;
- why it is not merely a restyle of the existing C;
- exact screens Codex should build next.

Do not select a winner merely because it is closest to the existing C.

## Required outputs

Create only new files under:

reports/attention-desk-architecture-v2/

Required files:

1. FOUNDER_FEEDBACK_NORMALIZED.md
2. SEMANTIC_MODEL_CHART_VS_SESSION.md
3. EIGHT_LENS_ARCHITECTURE_REVIEW.md
4. STATE_GATE_COMPONENT_SPEC.md
5. QUEUE_PROGRESSIVE_DISCLOSURE_SPEC.md
6. MOBILE_CHART_FIRST_SPEC.md
7. SERIOUS_WORK_PRODUCT_CRITERIA.md
8. THREE_C_DERIVED_ARCHITECTURES.md
9. CODEX_BUILD_BRIEF_V2.md
10. ARCHITECTURE_DECISION_MATRIX.md
11. CLAUDE_ARCHITECTURE_RECOMMENDATION.md

Do not modify v1 files.

Do not produce production code.

Do not edit HTML, CSS, JavaScript, React, Pine, tests, app routes, payments, APIs, configuration, or package files.

## Architecture decision matrix

Score the three proposed architectures from 1–5 on:

1. Five-second State comprehension
2. Missing Piece comprehension
3. Chart dominance
4. Session-result clarity
5. Queue usefulness
6. Queue non-interference
7. Serious-system credibility
8. Desktop usefulness
9. Mobile usefulness
10. One-handed mobile behavior
11. Progressive-disclosure quality
12. RangeClarity doctrine safety
13. Distinctiveness
14. Implementation feasibility
15. Resistance to generic-dashboard drift

A recommendation is allowed, but label it:

CLAUDE ARCHITECTURE RECOMMENDATION — FOUNDER AND CROSS-MODEL REVIEW REQUIRED

## Acceptance gates

The pass fails if:

- zero CLEAR is treated as a chart State;
- State is specified as a colored badge only;
- Queue remains permanently dominant without a tested reason;
- mobile is a compressed desktop;
- “serious” is interpreted as more density or more widgets;
- chart/evidence loses visual dominance;
- Missing Piece is detached from State;
- WATCH looks urgent;
- CLEAR looks actionable;
- SKIP looks broken;
- the proposed architectures are cosmetic variants;
- implementation is authorized;
- any existing file is edited.

End with:

ARCHITECTURE_REVIEW: PASS / FAIL
READY_FOR_CODEX_V2_CONCEPT_BUILD: YES / NO
READY_FOR_IMPLEMENTATION: NO