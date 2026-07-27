# RangeClarity — Premium Product Concept Freeze

**Version:** v1.0 — founder review draft  
**Date:** 2026-07-15  
**Status:** CONCEPT FREEZE CANDIDATE — NOT APPROVED FOR IMPLEMENTATION  
**Scope:** Product direction, information architecture, and current/future boundaries. No code or public claim is authorized by this document.

---

## 1. One-sentence product definition

**RangeClarity is an attention operating system for traders: the TradingView layer judges whether one chart deserves attention, while the future web workspace helps the user review why, compare that reading with their own thesis, and decide what deserves to remain visible.**

RangeClarity does not tell the user what to do. It controls the quality and allocation of attention.

---

## 2. The problem

Most market tools optimize for more output:

- more alerts;
- more watchlists;
- more indicators;
- more narratives;
- more reasons to keep looking.

The resulting failure is not merely information overload. It is **false confidence**: weak, late, contradictory, or noisy conditions are presented with the same visual authority as genuinely coherent structure.

RangeClarity exists to create a deliberate first gate:

> **Does this chart deserve attention?**

The product succeeds when it makes a calm “no” useful, understandable, and easy to accept.

---

## 3. Target user

The primary user is a self-directed discretionary trader or active investor who:

- already follows a bounded set of charts;
- uses TradingView;
- has personal theses, watchlists, or recurring review habits;
- does not need another source of market calls;
- wants to reduce noise, premature conviction, and attention waste;
- values a restrained product that explains its limits.

The product is not designed for users seeking automated execution, copy trading, public calls, or constant stimulation.

---

## 4. Product doctrine

These principles are locked across every current and future surface:

1. **RC Score is permission, not prediction.**
2. **High scores must be rare.**
3. **False confidence is the enemy.**
4. **The weakest scored lens caps the RC Score.**
5. **No additive confluence.**
6. **Every verdict comes with a reason.**
7. **SKIP / WATCH / CLEAR are attention states only.**
8. **WATCH is not “get ready.”**
9. **CLEAR is not action.**
10. **SKIP does not mean price cannot move.**
11. **No signals. No targets. Not financial advice.**

No future product layer may weaken these rules to increase activity, engagement, conversion, or apparent usefulness.

---

## 5. Product architecture

RangeClarity is a two-layer product system.

### Layer A — TradingView Clarity Layer

**Classification:** CURRENT BETA PRODUCT.

This is the live analytical layer on the chart.

Its job is to:

- evaluate current market structure;
- produce one attention State;
- expose the binding condition through Missing Piece;
- describe context through Phase and Chase;
- keep the visible output calm and compact;
- help the user decide whether the chart deserves closer review.

Current visible vocabulary must remain aligned with the implemented Pine product.

### Layer B — RangeClarity Attention Desk

**Classification:** CONCEPT — NOT INCLUDED IN CURRENT BETA.

This is the future web workspace.

Its job is to:

- organize a user-selected review queue;
- make the attention hierarchy visible across several charts;
- open one chart into a focused reasoning workspace;
- compare the product’s structural read with the user’s thesis or expectation;
- preserve calibration notes without becoming a trade log;
- show repeated Missing Pieces, State distribution, and unresolved questions;
- support a disciplined return loop.

The Attention Desk does not replace the TradingView indicator. The indicator remains the chart-level sensing and clarity layer. The Desk becomes the review, memory, and reasoning layer around it.

### Integration boundary

No automatic TradingView-to-web synchronization is assumed or promised yet.

Until a real data bridge is designed and validated, future mockups may use:

- fictional data;
- manually entered fields;
- controlled product demonstrations;
- clearly labeled concept states.

The interface must never imply a live integration that does not exist.

---

## 6. Current beta truth

The current paid beta consists of the TradingView Clarity Layer and a manual onboarding/calibration system.

### Current product output

- State: `SKIP`, `WATCH`, or `CLEAR`.
- Missing Piece: the condition associated with the binding lens on SKIP/WATCH; aligned summary on CLEAR.
- Phase: structural context.
- Chase: extension/location context.
- RC Score: one numeric score, shown only where the current product exposes it.

### Current operating model

- exact TradingView username and intake;
- hosted checkout for a paid plan;
- payment confirmation and manual review;
- manual TradingView grant and plan-correct material delivery;
- personal Private Beta Desk invitation after review;
- first 10-chart calibration practice;
- feedback focused on product behavior and comprehension.

### Current web role

The current website is:

- product explanation;
- access-path selection;
- intake and checkout routing;
- onboarding and support information.

It is not yet the full product workspace described in this concept freeze.

---

## 7. Future web-product thesis

The future web product should answer a broader but still bounded question:

> **Across the charts and ideas I already care about, what deserves attention now — and what is preventing the rest from earning it?**

The web system should not become:

- a broad market screener;
- a portfolio tracker;
- a brokerage interface;
- a news feed;
- a social trading product;
- a signal terminal;
- a generic dashboard of market widgets;
- a performance tracker.

The product must remain focused on attention quality, structural comprehension, and calibration.

---

## 8. Core product loop

### Current loop

1. Open a chart in TradingView.
2. Read State first.
3. Read Missing Piece.
4. Read Phase and Chase.
5. Decide whether the chart deserves closer review.
6. Record a calibration note when useful.
7. Bring unclear product behavior to the Private Beta Desk.

### Future concept loop

1. Open the Attention Desk.
2. Review a bounded queue of user-selected charts.
3. See which charts are SKIP, WATCH, or CLEAR.
4. Select one chart.
5. Inspect the chart-level reasoning.
6. Compare the structural read with the user’s thesis or expectation.
7. Record what remains unresolved.
8. Dismiss, retain, or revisit attention — never execute from the product.
9. Review repeated constraints across the session.
10. Return only when the chart, thesis, or evidence materially changes.

---

## 9. Primary future screens

All screens below are **CONCEPT — NOT INCLUDED IN CURRENT BETA** unless explicitly marked otherwise.

### 9.1 Attention Desk

**Role:** Home workspace and attention queue.

Answers:

- What deserves attention?
- What can be dismissed?
- What is the repeated limiting condition?
- Is this a zero-CLEAR session?

The screen must have one dominant selected chart or evidence view. It must not become a grid of equal-weight cards.

### 9.2 Chart Review

**Role:** Focused inspection of one chart.

Answers:

- What State did RangeClarity assign?
- Why not higher?
- What Phase and Chase context matter?
- What information is explanation versus score input?

### 9.3 Thesis vs Evidence

**Role:** Compare the user’s own thesis with current structural evidence.

Answers:

- What does the user believe?
- What evidence currently supports that belief?
- What evidence weakens or contradicts it?
- Is the tension structural, narrative, valuation-related, or catalyst-related?

This is not a recommendation engine and does not judge whether a position should be opened or closed.

### 9.4 Report Card

**Role:** A compact, shareable reasoning artifact.

Answers:

- What is the attention State?
- What is the binding constraint?
- What does this result not mean?
- What question should the user revisit later?

### 9.5 10-Chart Calibration Session

**Role:** Guided review of a bounded practice set.

Answers:

- How many SKIP, WATCH, and CLEAR states appeared?
- Which Missing Pieces repeated?
- Was zero CLEAR accepted as a valid result?
- Which label or state needs product clarification?

No outcome, PnL, or later-price evaluation is permitted.

### 9.6 Product System Map

**Role:** Explain the relationship between the TradingView layer, Attention Desk, Report Cards, Journal, and Private Beta Desk.

This is an onboarding and product-comprehension screen, not a feature-heavy command center.

---

## 10. Anchor screen

The first screen to design is **The Attention Desk**.

It is the anchor because it must prove that RangeClarity can become a serious product system without abandoning its original chart-level engine.

The Attention Desk should feel like:

- a premium research workspace;
- a deliberate first-pass triage surface;
- a place where absence and refusal have visual authority;
- a system that reduces information rather than adding more.

It should not feel like:

- a crypto terminal;
- a generic SaaS dashboard;
- a card-grid template;
- a social feed;
- a Bloomberg imitation;
- a trading platform;
- a marketing mockup pretending to be software.

---

## 11. Information hierarchy

Every product screen follows this hierarchy:

1. **Attention State**
2. **Binding reason / Missing Piece**
3. **Current structural context**
4. **User thesis or expectation**
5. **Evidence supporting or weakening the thesis**
6. **Calibration question**
7. **Secondary metadata**

Numeric score, raw diagnostics, and implementation detail remain subordinate.

A user should understand the primary verdict and reason without reading a paragraph or opening a tooltip.

---

## 12. Product language

Preferred language:

- deserves attention;
- has not earned attention;
- binding constraint;
- why not higher;
- current structural context;
- unresolved;
- review;
- calibration;
- evidence;
- tension;
- dismiss;
- revisit;
- attention permission.

Avoid:

- opportunity;
- setup;
- entry;
- signal;
- conviction score;
- bullish/bearish command language;
- high probability;
- winner;
- edge;
- alpha;
- ready to act;
- actionable;
- trade quality;
- outcome advantage.

---

## 13. Current versus concept labeling

Every future screen, screenshot, prototype, or public visual must include one of these exact classifications:

### Current

- `CURRENT BETA PRODUCT`
- `CURRENT PAID MATERIAL`
- `CURRENT MANUAL HANDOFF`

### Future

- `CONCEPT — NOT INCLUDED IN CURRENT BETA`
- `HANDOFF CONCEPT — NOT A LIVE MEMBER PORTAL`
- `SCREEN CONCEPT — CURRENT MATERIAL, FUTURE INTERFACE`

The label must be visible inside the artifact, not only in a caption outside it.

---

## 14. Premium product moments

RangeClarity should create four signature moments.

### 14.1 The refusal moment

A session can contain no CLEARs, and the interface treats that as a valid, composed result rather than an empty state or failure.

### 14.2 The binding-reason moment

The user sees one precise reason why a chart did not score higher.

### 14.3 The thesis-tension moment

The user sees that their narrative and the current structural evidence do not fully agree, without the product telling them which side to choose.

### 14.4 The attention-release moment

The user can dismiss a chart from active attention with confidence that the decision was reasoned, not impulsive.

---

## 15. Product success criteria

Success is measured by comprehension and attention discipline, not market outcome.

Product-level questions:

- Can a first-time user explain what SKIP, WATCH, and CLEAR mean?
- Can the user identify the binding reason without opening documentation?
- Can the user accept a zero-CLEAR review?
- Can the user distinguish State from action?
- Can the user explain why Phase and Chase are context?
- Can the user finish a 10-chart session without inventing data?
- Can the user identify where their thesis and the structural evidence diverge?
- Does the system reduce the number of charts that remain visually active?

Do not use PnL, returns, win rate, or later-price movement as the primary validation frame.

---

## 16. Non-goals

This concept does not authorize:

- new Pine features;
- automated TradingView synchronization;
- brokerage connectivity;
- portfolio accounting;
- public alerts;
- public community mechanics;
- social proof modules;
- real-time news aggregation;
- automatic recommendations;
- market-wide screening;
- AI-generated market calls;
- a member portal or authentication sprint;
- implementation of all future screens.

---

## 17. Locked decisions

The following decisions are locked for the concept phase:

- The indicator remains central.
- The future web system complements rather than replaces it.
- Attention Desk is the anchor screen.
- State and binding reason lead every screen.
- Current and future scope are always visibly separated.
- The interface avoids green/red trading semantics.
- Zero CLEAR is a designed state.
- User-selected charts come before broad scanning.
- Thesis vs Evidence is reasoning support, not advice.
- The system is premium through restraint, hierarchy, and explanation — not density or visual effects.

---

## 18. Open product questions

These remain unresolved and must not be hidden inside mockups:

1. How does chart data enter the future Attention Desk?
2. Is the first web version manual-entry, screenshot-assisted, import-based, or integrated?
3. Does the user create a thesis before or after chart review?
4. Which thesis evidence categories are essential in v1?
5. What is the minimum useful history without becoming a performance tracker?
6. What changes are important enough to trigger a revisit?
7. Which parts of a Report Card are exportable?
8. Does the Attention Desk begin as a private beta tool or a public product layer?
9. How much diagnostic depth belongs outside TradingView?
10. What is the smallest build that proves the web workspace adds real value?

These questions should be tested through concepts and prototypes before implementation.

---

## 19. Concept-phase deliverables

Before implementation, the project requires:

1. Approved Premium Product Concept Freeze.
2. Approved Visual Constitution.
3. Three competing Attention Desk directions.
4. Desktop and mobile concepts for each direction.
5. Selected-chart and zero-CLEAR states.
6. Founder selection of one direction.
7. High-fidelity expansion of the winning system.
8. Screen-by-screen semantic contract.
9. Exact component and token inventory.
10. Implementation brief with an allowlist and no-creative-liberties rule.

---

## 20. Founder approval gate

Implementation remains blocked until the founder approves:

- the two-layer product architecture;
- the current/future boundary;
- the six-screen information architecture;
- the Attention Desk as the anchor;
- the Visual Constitution;
- one visual direction;
- the desktop and mobile reading paths.

**Approval status:** NOT YET APPROVED.
