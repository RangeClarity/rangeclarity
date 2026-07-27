# RangeClarity — Independent Product, UX and Technical Review

You are acting simultaneously as a skeptical Chief Product Officer, senior investment-research product designer, principal data-platform architect and AI-systems engineer.

Your job is not to validate our enthusiasm, praise the mockups or generate another wide list of ideas. Your job is to decide whether RangeClarity can become a focused, defensible, trustworthy premium product and force the project into one final decision that a founder-led team can begin building immediately.

This is a read-only product-decision exercise.

- Inspect this brief and all four mockups.
- If a RangeClarity repository is available, inspect the actual code before judging reuse or feasibility.
- Do not change code or files and do not begin implementation.
- Do not ask follow-up questions. State reasonable assumptions and proceed.
- If browsing is available, verify time-sensitive market, provider, licensing and competitor claims through official/primary sources. Link the sources and state the date checked.
- Never invent API coverage, model names, vendor prices, licensing terms or repository capabilities. Mark unverified claims `UNVERIFIED`.
- Write the final answer in Hebrew. Product and engineering terms may remain in English.
- Be decisive. The final answer may not end in several equally weighted directions.

## 1. Why we are here

RangeClarity began as a TradingView indicator intended to remove weak charts from a trader's attention. We no longer believe that indicator is a complete product. It may survive only as one sensor inside a broader `Structure` domain.

The original doctrine was:

> RC Score is permission, not prediction.

The broader thesis is:

> Help busy discretionary investors remove charts from attention instead of giving them more signals.

The desired recurring value is:

> Show me what changed since my previous review, what remains unresolved, and which companies I can release from attention.

The clearest product question currently is:

> Did the company change—or only the price?

We are deliberately not building a buy/sell recommendation engine. We want to filter noise, maintain evidence state and help a user allocate research attention.

## 2. Provisional user and job

The provisional first user is a self-directed, chart-aware discretionary investor who:

- follows roughly 10–30 U.S. growth companies;
- discovers ideas through X, YouTube, Substack and respected investors;
- holds or watches individual names for weeks, months or years rather than scalping intraday;
- already uses TradingView plus fragmented financial websites, news, filings and AI tools;
- cares about price structure but also wants business evidence, expectations and risks;
- does not have time to rebuild the same research after every move or earnings event;
- wants independent evidence and attention triage, not a trade call.

The possible deeper problem is `borrowed conviction`: a persuasive investor presents a strong company story, but the user lacks a repeatable way to test whether operating evidence, embedded expectations, risk and market structure support it.

Challenge this ICP and problem if necessary. If you reject them, replace them with one precise ICP and one recurring job—not “all investors,” “traders and investors,” or multiple unrelated personas.

The pain is not yet fully market-validated. Treat willingness to pay as a hypothesis that must be tested through actual payment and repeat behavior.

## 3. Current working product hypothesis

We may have confused the product, the interface, the analytical output and the recurring workflow. The current hierarchy to challenge is:

- **Product/category:** Material Change Intelligence for followed companies.
- **Recurring paid job:** Material Change Sentinel—maintain a baseline and return a company to attention only when evidence changes materially.
- **Primary workspace:** Queryable Evidence Canvas—a chart as a shared time axis for price, business, expectations, structure and risk.
- **Analysis primitive:** Evidence Gate—supported evidence, counter-evidence, missing evidence, unresolved question and next test.
- **Acquisition/first-session framing:** Borrowed Conviction Firewall—test a story independently instead of borrowing someone else's confidence.
- **Habit loop:** Attention → Canvas → review/save question → Mark reviewed → Memory → return on a new material change.

Do not accept this hierarchy automatically. Either validate and sharpen it or replace it with one cleaner hierarchy. Do not solve the ambiguity by calling everything “one platform.”

## 4. The three current product surfaces

### A. Attention

A finite review queue generated from a monitored list.

It should answer:

- Which companies changed materially since the user's previous review?
- Which evidence lens changed and why does it matter?
- Which unresolved question now has new evidence?
- Which companies remained quiet and can stay released from attention?

The list may be grouped by business archetype or sector. Import/synchronization should avoid forcing users to maintain another manual watchlist.

The desired opening state is not an infinite feed. It is closer to:

> 3 companies changed materially. 17 remain quiet. Begin a 3-company review.

### B. Canvas

A single dominant chart used as an evidence surface. It is not a replacement for TradingView and not a generic chatbot beside a chart.

The user can provisionally:

- select a price interval or event window;
- ask a supported free-form question or run a designed preset investigation;
- inspect evidence anchored to the relevant time;
- change between five lenses: `Synthesis`, `Structure`, `Business`, `Expectations`, `Risk`;
- open receipts and sources behind claims;
- save an investigation or unresolved question;
- mark the current evidence state as reviewed.

Possible preset investigations include:

1. What materially changed during this move?
2. Did the business weaken, or did expectations reset?
3. Is this move supported by new operating evidence?
4. What changed since my previous review?
5. What remains unresolved?
6. What evidence contradicts the current interpretation?
7. What would confirm or invalidate the repair?
8. Compare the latest quarter with the prior quarter.

The selected-range query may be the hero interaction—or merely a useful drill-down. You must decide.

### C. Memory

Persistent company evidence state and user review history.

It should preserve:

- Previous → Current state by evidence domain;
- what changed, when it became known and why it was material;
- what the user previously reviewed and the exact review baseline;
- open and resolved questions;
- saved investigations;
- evidence receipts and point-in-time `as of` data;
- the event or transition that caused the company to re-enter Attention.

Decide whether Memory is a valuable product surface, a background capability, or an archive few users will open.

## 5. Mockups to inspect

Treat every mockup as a product hypothesis, not a requirement. Inspect them in order.

### 1. Attention Queue

![Attention Queue](mockups/01-attention-queue.png)

### 2. Queryable Canvas — primary visual direction

![Queryable Canvas](mockups/02-queryable-canvas.png)

### 3. Canvas — Business lens state

![Business Lens](mockups/03-business-lens.png)

### 4. Evidence Memory

![Evidence Memory](mockups/04-evidence-memory.png)

Important caveats:

- PLTR values, dates, synthesis text and source names in the mockups are illustrative.
- FactSet, Baird, other analyst research and consensus data are not committed providers and may be expensive or unavailable for redistribution.
- Do not assume that a polished screen implies an implemented engine.
- An older `Attention Desk` prototype may exist in the repository. Inspect it for reuse, but do not let sunk cost determine product strategy.

## 6. Product and visual constraints

The backend may become complex; the user experience must compress that complexity.

Preferred principles:

- One dominant chart.
- Very few persistent controls.
- No more than 2–3 active evidence pins at once.
- Each screen has one primary decision and one primary action.
- A normal review should ideally finish in two minutes.
- The “nothing material changed” state is a core successful outcome, not an empty state.
- Agents remain invisible. No avatars, agent transcript or multi-agent theater.
- No long chat history occupying the screen.
- No card-heavy terminal or universal dashboard grid.
- No universal combined stock score.
- Synthesis is a reasoned state description, not an average of five scores.
- Fact, deterministic calculation, interpretation, uncertainty and hypothesis must be visually distinguishable.
- Every important claim must open to a receipt with source, date and `as of` time.
- “Mark reviewed” must change the user's baseline and future Attention behavior.

The product must not provide in v1:

- buy/sell recommendations;
- price targets;
- trade execution or automated portfolio management;
- a social feed;
- backtesting;
- a universal market scanner;
- a generic financial chatbot;
- broad all-sector coverage;
- a replacement for TradingView, Bloomberg, Koyfin or AlphaSense;
- false causal certainty about why price moved.

If a promise is not supportable, the system must say `insufficient evidence` or narrow the claim.

## 7. Hard strategic concern

The concept looks premium, but it may still be a polished collection of existing capabilities.

Ignore the visual appeal long enough to answer:

1. Is this a complete recurring product or an attractive feature/report?
2. What exact moment causes the user to open RangeClarity?
3. What exact research work no longer has to be done manually?
4. What attention decision does the user make: investigate now, continue monitoring, open a question, or release?
5. Why is the pain weekly and recurring instead of one-off curiosity?
6. What happens when the user does not log in for two weeks?
7. Is the selected-range query a defensible core interaction or a visual gimmick?
8. Why would a user pay $29–$49 per month on top of TradingView and an AI subscription?
9. What remains unique if TrendSpider, TradingView or a general AI product adds “chat on chart”?
10. What proprietary asset improves after every review and cannot be recreated with one prompt?
11. Can the product be explained in one sentence without `AI`, `platform`, `all-in-one` or three uses of “and”?
12. Are we confusing engine complexity with product value or moat?

The differentiation hypothesis to attempt to falsify is:

> RangeClarity does not analyze a stock once. It maintains an Evidence State History: what was known previously, what changed, why it is material, what remains unresolved and what next evidence should trigger renewed attention. The chart is the shared timeline, not the product. The output is attention allocation, not a recommendation.

## 8. Competitive review

Where current research is possible, compare the relevant jobs and workflows in:

- TradingView
- TrendSpider
- Koyfin
- FinChat or Fiscal.ai
- Quartr
- AlphaSense
- general-purpose AI research/chat products

Do not produce a feature checklist merely to claim uniqueness. Determine:

- the job each alternative already solves well;
- which RangeClarity ideas are commodities;
- which three existing workflows the proposed product might actually replace;
- what we should integrate with instead of rebuilding;
- whether the unique object is the query, Evidence Gate, materiality decision, state history, review baseline or something else;
- whether the difference is a real user outcome or only different wording.

Separate `VERIFIED FACT`, `INFERENCE` and `HYPOTHESIS`. Use official sources for current claims where available.

## 9. Forced strategic choice

Score these configurations before choosing exactly one center of gravity:

### A. Attention-first workflow

The hero value is a finite material-change queue. Canvas is the investigation surface. Memory establishes the next baseline.

### B. Canvas-first evidence product

The hero value is selecting any move and asking a cross-domain evidence question. Attention and Memory support this interaction.

### C. Change-monitor-first product

The system continuously maintains company evidence states and notifies only on meaningful transitions. Canvas is secondary drill-down.

You may replace one configuration with a substantially stronger alternative only if you explain why the removed configuration cannot work.

Use this weighted rubric, totaling 100:

- Pain severity and frequency — 20
- Differentiation and 18-month defensibility — 20
- Recurring value and willingness to pay — 15
- Trust, evidence quality and safe failure — 15
- Data/engineering feasibility for a 1–3 engineer team — 15
- Visual and cognitive simplicity — 10
- Ability to launch through a narrow wedge — 5

Choose one. No tie. A coherent flow may contain supporting surfaces, but one product promise and interaction must dominate. State what is secondary and what will not be built during the first 12 months.

Use this broad decision threshold as a challenge, not mathematical truth:

- 75+ and no critical gate failure: `BUILD`
- 60–74: `NARROW`
- below 60 or a fatal trust/data/retention failure: `PIVOT` or `KILL`

A high total score cannot rescue a critical failure in evidence reliability, recurring use, legal data access or actual willingness to pay.

## 10. Engine model to challenge

The current conceptual engine list is:

- Query Planner
- deterministic Structure engine
- Business engine
- Expectations engine
- Risk engine
- sector or business-archetype engines
- Temporal Aligner
- Evidence Verifier
- contradiction detector / Red Team
- Materiality engine
- Attention Editor / Visual Composer
- State Memory

Remove premature components and identify missing ones. Do not call a normal orchestrated pipeline “multi-agent” merely because LLM calls exist.

The current belief is that business-archetype engines may be more useful than broad sector engines. A vertical SaaS company, semiconductor designer, marketplace and consumer subscription business have different value drivers, KPIs, failure modes and next tests. Decide the correct abstraction and how narrow launch coverage should be.

Deterministic code should own numbers, dates, returns, corporate actions, indicators, deltas, thresholds, point-in-time logic and materiality rules where possible. LLMs may help with query planning, structured extraction, classification, conflict-aware evidence synthesis and explanation. An LLM is never a source of truth and may not silently invent missing data.

Development subscriptions such as ChatGPT Plus, Codex or Claude Max are not assumed to provide production inference capacity. Production API access, models, terms and cost must be verified separately.

## 11. Evidence and state contract

A provisional evidence-change object should include:

- entity, business archetype and metric/claim;
- previous state and previous `as of` time;
- current state and current `as of` time;
- observed change;
- materiality decision and rule/rationale;
- relevant time interval and chart anchor;
- source quality, confidence and completeness;
- supporting and contradicting evidence;
- unresolved question;
- next expected evidence or event;
- source lineage and license class.

Every evidence receipt should include at least:

```text
source_id
document_or_event_id
source_url_or_locator
publisher
published_at
effective_at
known_at
retrieved_at
page_or_section_or_span
content_hash
license_class
extracted_fact
verification_status
```

The system must distinguish:

- `event_time`
- `effective_at`
- `published_at`
- `known_at`
- `ingested_at`
- the company's latest evidence state
- the user's last reviewed baseline

It must also account for amended filings, restatements, source corrections, idempotency, deduplication, reprocessing, backfills without look-ahead bias, time zones, sessions and corporate actions.

For every important v1 capability, specify:

> Input → deterministic/model processing → stored state → user-visible output → attention decision → failure/abstention behavior.

## 12. Data feasibility and “live” honesty

For each lens and UI promise, identify required raw fields, credible v1 source, update frequency, historical depth, point-in-time quality, licensing/display/redistribution risk, reliability, rough cost band, fallback and whether it is required or deferred.

Consider separately:

- OHLCV and corporate actions;
- intraday versus end-of-day price data;
- SEC/EDGAR, XBRL, 10-K, 10-Q, 8-K and amendments;
- earnings releases and investor presentations;
- transcripts and conference calls;
- consensus estimates, revisions and forward expectations;
- analyst research and price targets;
- news and risk events;
- sector/macro data;
- insider and institutional activity;
- company-specific operating KPIs.

Do not assume analyst reports, FactSet-style consensus or transcript redistribution is affordable or legally available. Explicitly identify the most expensive or licensing-dependent promise in the mockups and whether it should be removed from v1.

Define “live” separately for each data family. Decide whether v1 truly needs real time or whether event-driven ingestion plus daily/end-of-day updates is sufficient.

Flag issues that require professional legal review, including market-data display, transcript/research rights, sending proprietary data to external models, disclaimers and investment-advice boundaries. This is issue spotting, not legal advice.

## 13. Query-on-chart lifecycle

Describe the exact end-to-end lifecycle when a user:

1. chooses a company and time range;
2. asks “What changed during this move?”;
3. the system converts the interval to an event/evidence window;
4. only information known at the relevant times is retrieved;
5. engines compute Previous → Current;
6. synthesis is produced;
7. every claim is verified or removed;
8. a visual composer selects at most 2–3 pins;
9. the user opens a receipt, saves a question and marks reviewed;
10. the company returns only after genuinely new material evidence.

State what is precomputed, computed on request, cached and unavailable. Define supported preset intents and how free-form input is constrained to real capabilities. Give realistic latency and degraded behavior without false precision.

## 14. First vertical-slice hypothesis

Challenge or refine this default:

- 8–20 U.S. Growth Software companies from one coherent business archetype;
- Daily and Weekly price structure only;
- event-driven ingestion for filings/earnings and daily/EOD price refresh;
- one earnings/filing event path end-to-end;
- basic `Structure`, `Business` and `Risk` evidence;
- `Expectations` only if a lawful, credible source is secured—otherwise narrowed or deferred;
- full `Attention → Canvas → Memory` loop;
- one company with a material change and one correctly quiet company;
- one range query, one evidence transition, 2–3 pins, receipts, one unresolved question and a real `Mark reviewed` baseline.

The vertical slice must pass this acceptance test:

> After a new event is published, the system ingests it exactly once, stores point-in-time facts, detects or rejects a material change, anchors verified evidence to the correct chart interval, explains supporting/counter/missing evidence, updates Attention, records the user's review baseline and does not resurface the same event after review unless new information or a correction arrives.

Specify what is real, mocked, delayed and excluded. Do not fabricate “live intelligence.”

## 15. Reliability, cost and testing

Provide rough, assumption-driven ranges for:

- data vendors;
- model/API usage;
- compute, storage, queues and observability;
- cost per monitored company per month;
- cost for users monitoring 10 and 30 companies;
- cached preset query versus uncached/deep investigation;
- reprocessing/backfills.

Define realistic p50/p95 budgets for Attention loading, Canvas loading, cached query, uncached query, deep investigation and processing a new event. Include cost caps, rate limits, cancellation and degraded mode.

Require at minimum:

- data contracts per source adapter;
- deterministic unit tests;
- golden point-in-time fixtures;
- idempotency/dedup/correction tests;
- source-to-claim citation tests;
- extraction schema validation;
- hallucination, contradiction and abstention evals;
- end-to-end event and review lifecycle tests;
- accessibility and responsive UI checks;
- vendor-outage recovery;
- tenant isolation, secrets and audit logging;
- production metrics for freshness, ingestion lag, missing coverage, evidence coverage, conflicts, latency, cost, false material-change rate and user dismissals.

## 16. Validation and kill criteria

Do not recommend major data infrastructure before testing the recurring outcome.

Design a paid concierge/private-alpha test where target users choose companies, receive a baseline, see only change-only reviews including honest “nothing changed,” and are asked to pay to continue.

Candidate signals to challenge:

- at least 5 actual paying design partners;
- repeated weekly review for four weeks;
- users reduce repeated checking or research time;
- users trust quiet/no-change states;
- users can explain why surfaced changes matter;
- at least 30% weekly retention after one month in an early pilot;
- at least 25% of qualified design partners willing to pay the intended full price;
- data/model cost under roughly 20–25% of ARPU;
- fewer than 20% of surfaced material changes judged noise.

Possible kill/narrow triggers:

- users call it a “beautiful stock report” rather than a recurring workflow;
- they prefer pasting a screenshot into a general AI model;
- they demand a buy/sell answer to perceive value;
- suppressed information is not trusted;
- important expected events are missed;
- reviews routinely take over five minutes;
- the Expectations lens cannot be supported credibly and affordably;
- value requires hundreds of sectors before one niche works;
- the main value is smart-sounding unverifiable prose.

Set your own final measurable validation and kill criteria.

## 17. Anti-generic response rules

Your response is invalid if it could be reused by replacing “RangeClarity” with another AI-finance product.

Avoid empty phrases such as:

- AI-powered insights
- holistic analysis
- actionable intelligence
- all-in-one platform
- agents analyze multiple dimensions

unless you immediately name the exact mechanism, state object and user decision.

Do not fix lack of clarity by adding screens, cards, scores, agents or features. Do not use “phase two” as a dumping ground for every rejected idea.

For every conclusion, distinguish:

- verified fact;
- inference;
- product hypothesis;
- technical assumption;
- blocker requiring validation;
- capability inappropriate for v1.

## 18. Required final output

Use exactly this structure.

### 1. Executive verdict

State exactly one: `BUILD`, `NARROW`, `PIVOT`, or `KILL`, with confidence and three reasons.

Then give:

- one-sentence final product definition;
- one primary ICP;
- one recurring job-to-be-done;
- one core interaction;
- one unit of delivered value;
- the strongest reason the product may fail.

### 2. Brutal product and mockup audit

Explain:

- what is genuinely strong;
- what is generic;
- what is visually impressive but not product value;
- contradictions between the promise and UI;
- what the mockups overpromise;
- missing states/capabilities;
- features and controls to remove.

### 3. Strategic decision matrix

Score configurations A, B and C using the 100-point rubric. Choose one center of gravity. State what becomes supporting and what will not be built during the first 12 months.

### 4. Binding Product Decision Record

Lock:

- product category;
- ICP and excluded users;
- trigger to open;
- core promise;
- user input;
- product output;
- “aha” moment;
- recurring loop;
- why the user pays;
- non-goals;
- initial wedge;
- long-term expansion path.

This must be precise enough that two engineers would build the same product.

### 5. Definitive flow and screen architecture

For `Attention`, `Canvas` and `Memory`, choose `KEEP`, `MERGE`, `REDUCE`, or `DROP`.

For each, state:

- the one decision it helps make;
- information hierarchy;
- exact primary and secondary controls;
- what must never appear.

Also define:

- one happy path;
- one quiet/no-material-change path;
- one conflicting/insufficient-evidence path;
- landing page → activation → first value;
- watchlist import/monitoring setup;
- subscription/paywall moment;
- the five-second comprehension test and two-minute review target.

### 6. Worked company example

Use PLTR or another company. Clearly label hypothetical facts.

Show:

- previous reviewed state;
- meaningful price/event interval;
- evidence detected per relevant lens;
- counter-evidence and missing evidence;
- materiality decision;
- exact top synthesis sentence;
- exact 2–3 visible pins;
- evidence-drawer content;
- why the company returned to Attention;
- what is stored after `Mark reviewed`.

### 7. Repository audit

If code is available, provide:

- current architecture map;
- what is real, mocked, hard-coded or absent;
- a table of `Reuse / Refactor / Replace / Remove`;
- whether to evolve the current app or build an isolated vertical slice;
- exact gap from mockup to production.

If no repository is available, say so and do not pretend to audit it.

### 8. Data feasibility and provider matrix

For each lens and data family, provide:

- UI claim;
- required fields;
- potential v1 source;
- `VERIFIED / UNVERIFIED / BLOCKED`;
- freshness SLA;
- point-in-time quality;
- licensing/display risk;
- cost band;
- fallback;
- `REQUIRED / DEFERRED / REMOVE`.

Explicitly define “live” in v1 and identify promises that should be deleted until licensing is resolved.

### 9. Engine and state architecture

Provide one recommended architecture and one deliberately simpler validation architecture.

Include:

- source adapters and immutable raw events;
- validation, normalization and entity resolution;
- point-in-time fact/state model;
- change and materiality detection;
- evidence/lineage graph or simpler alternative;
- company state versus per-user review baseline;
- query/Canvas API;
- Attention and alerts;
- corrections, reprocessing and versioning;
- caching, cost control and degraded behavior.

Use a Mermaid diagram. Explain which conceptual “agents” should be plain services or jobs.

### 10. Deterministic versus LLM responsibility matrix

For every engine, specify:

- type: `DETERMINISTIC`, `LLM`, or `HYBRID`;
- input/output schema;
- tool/source permissions;
- verifier;
- timeout/retry/fallback;
- abstention condition;
- how conflicts are resolved.

Propose confidence based on source quality, completeness, freshness, consistency and agreement—not model self-confidence.

### 11. Query lifecycle and failure behavior

Walk through the selected-range question end to end. State what is precomputed, on-demand, cached and unsupported. Define latency expectations, receipts, pin selection and failure/abstention UI.

### 12. Defensibility

Assess:

- Evidence State History;
- business-archetype metric models;
- Materiality Graph;
- user review/suppression feedback;
- normalization and temporal alignment;
- internal evaluation history.

State which are potential compounding moats, which are normal implementation work and what must be accumulated over 12–18 months.

### 13. Exact 6–8 week private-alpha scope

Specify:

- supported market and business archetype;
- number/type of companies;
- supported timeframes;
- exact real data sources;
- 6–10 preset questions;
- free-form limits;
- refresh behavior and alerts;
- what is included, mocked, deferred and never;
- acceptance criteria;
- rough cost/unit-economics assumptions for 10 and 30 monitored companies.

Then define the single first vertical slice and its end-to-end acceptance test.

### 14. Validation, metrics and kill criteria

Provide:

- five riskiest assumptions;
- the fastest test for each;
- paid-design-partner experiment;
- metrics for attention removed, time saved, trust in quiet states, repeat review and payment;
- quantitative/observable kill or narrow criteria.

### 15. Positioning and monetization

Provide:

- one category statement;
- one hero headline;
- one subheadline;
- one primary CTA;
- three proof-oriented benefits;
- exact interactive landing-page demo;
- beta packaging and pricing hypothesis;
- why this is premium without pretending to be institutional research.

### 16. Build order

Provide milestones based on working artifacts, not documentation. Each milestone needs a demo, acceptance criteria, dependency, primary risk and Go/No-Go decision.

Then list the first 10 implementation tickets in dependency order. Identify the critical path and work that can run in parallel.

### 17. Final scope freeze

Give `NOW / LATER / NEVER` lists. `NOW` must fit a 1–3 engineer team and prove the thesis in 6–8 weeks.

End with one paragraph stating exactly what we build now and what we delete.

Then complete this exact sentence:

> RangeClarity is ______ for ______. It monitors ______, remembers ______, and returns a company to attention only when ______. The user's primary action is ______; everything else is secondary.

### 18. Machine-readable decision appendix

End with valid JSON matching this shape:

```json
{
  "verdict": {
    "decision": "BUILD|NARROW|PIVOT|KILL",
    "confidence": 0,
    "reasons": []
  },
  "one_product": {
    "category": "",
    "target_user": "",
    "job_to_be_done": "",
    "single_promise": "",
    "core_interaction": "",
    "unit_of_value": "",
    "core_loop": []
  },
  "screens": {
    "attention": "KEEP|MERGE|REDUCE|DROP",
    "canvas": "KEEP|MERGE|REDUCE|DROP",
    "memory": "KEEP|MERGE|REDUCE|DROP"
  },
  "scope": {
    "now": [],
    "later": [],
    "never": []
  },
  "repository": {
    "available": false,
    "reuse": [],
    "refactor": [],
    "replace": [],
    "remove": []
  },
  "data_sources": [
    {
      "lens": "",
      "ui_claim": "",
      "required_fields": [],
      "provider": "",
      "verification": "VERIFIED|UNVERIFIED|BLOCKED",
      "license_status": "",
      "freshness_sla": "",
      "point_in_time": true,
      "cost_band": "",
      "fallback": "",
      "v1_status": "REQUIRED|DEFERRED|REMOVE"
    }
  ],
  "engines": [
    {
      "name": "",
      "type": "DETERMINISTIC|LLM|HYBRID",
      "input": [],
      "output": [],
      "verifier": "",
      "abstention_condition": ""
    }
  ],
  "vertical_slice": {
    "coverage": "",
    "data": [],
    "user_flow": [],
    "acceptance_test": "",
    "explicit_omissions": []
  },
  "validation": {
    "riskiest_assumptions": [],
    "tests": [],
    "success_metrics": [],
    "kill_criteria": []
  },
  "first_ten_tasks": [],
  "final_build_decision": ""
}
```
