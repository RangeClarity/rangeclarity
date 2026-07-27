cd C:\Users\USER\Claude\Projects\RangeClarity

@'
You are Codex acting as RangeClarity Master Sprint Spec Architect.

This is a synthesis / planning / execution-spec task only.

Do not edit runtime app code.
Do not touch app/** except reading if needed.
Do not touch Pine.
Do not touch payments.
Do not touch APIs.
Do not touch package files.
Do not run build.
Do not run Playwright.
Do not stage.
Do not commit.
Do not push.
Do not promote production.

You MAY create or overwrite planning files only under:

reports/landing-lab-parallel/
prompts/landing-lab-parallel/
output/landing-lab-parallel/

## Mission

Take every planning file, agent output, synthesis file, and prompt created for the RangeClarity landing/business sprint and turn it into one complete, execution-ready sprint specification.

The founder wants to move from scattered agent outputs into a clear plan:

- what we are building next
- why it matters
- what mockups we need
- what the page should communicate
- what agents should do next
- what should be implemented first
- how to package RangeClarity as a premium paid beta product
- how to make the landing page more persuasive
- how to show both the small story and the big story
- how to avoid overbuilding
- how to maintain doctrine/compliance safety

This is not a generic summary.
This must be the operating plan for the next sprint.

## Repo lock

Run first and report:

pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -5 --oneline

Expected repo:
C:\Users\USER\Claude\Projects\RangeClarity

Expected branch:
landing-mobile-cta-polish

If repo or branch is wrong, STOP.

Do not change staged files if any exist.
Do not unstage anything.
Do not stage anything.

## Required input files to read

Read every file that exists from the following locations.

### Landing Lab Parallel

reports/landing-lab-parallel/01-market-narrative.md
reports/landing-lab-parallel/02-visual-demo-concepts.md
reports/landing-lab-parallel/03-conversion-copy.md
reports/landing-lab-parallel/04-offer-packaging.md
reports/landing-lab-parallel/05-compliance-doctrine-review.md
reports/landing-lab-parallel/06-trader-skeptic.md
reports/landing-lab-parallel/07-x-content-founder-voice.md
reports/landing-lab-parallel/08-future-product-roadmap.md

reports/landing-lab-parallel/SYNTHESIS.md
reports/landing-lab-parallel/FINAL_LANDING_DIRECTION.md
reports/landing-lab-parallel/DECISION_SCORECARD.md
reports/landing-lab-parallel/FULL_PAGE_WIREFRAME.md
reports/landing-lab-parallel/VISUAL_SYSTEM.md
reports/landing-lab-parallel/LANDING_COPY_DECK.md
reports/landing-lab-parallel/MOCKUP_VARIANTS.md
reports/landing-lab-parallel/OFFER_AND_PRICING_SPEC.md
reports/landing-lab-parallel/ROADMAP_PREVIEW_SPEC.md
reports/landing-lab-parallel/COMPLIANCE_GUARDRAILS.md
reports/landing-lab-parallel/SPRINT_PLAN.md

output/landing-lab-parallel/NEXT_ACTIONS.md
output/landing-lab-parallel/FOUNDER_DECISION_BRIEF.md

### Beta Proof Sprint, if present

reports/beta-proof-sprint/SPRINT_SPEC.md
reports/beta-proof-sprint/MULTI_AGENT_DEBATE.md
reports/beta-proof-sprint/OFFER_PACKAGING.md
reports/beta-proof-sprint/USER_JOURNEY.md
reports/beta-proof-sprint/DELIVERABLES.md
reports/beta-proof-sprint/QA_AND_LAUNCH_CHECKLIST.md
reports/beta-proof-sprint/RISKS_AND_NON_GOALS.md

output/beta-proof-sprint/FOUNDER_SUMMARY.md
output/beta-proof-sprint/NEXT_ACTIONS.md
output/beta-proof-sprint/POSTIZ_READY_X_DRAFTS.md

### Prompt files, if present

prompts/landing-lab-parallel/*.md
prompts/beta-proof-sprint/*.md

If some optional beta-proof files are missing, do not stop. Report missing optional files and continue.

If all landing-lab agent files 01–08 are missing, STOP.

## Core product truth

RangeClarity is a TradingView clarity layer for traders who review too many noisy charts.

It answers:

“Does this chart deserve attention?”

It does NOT answer:

“Should I buy or sell?”

Doctrine:

- RC Score is permission, not prediction.
- CLEAR is rare by design.
- False confidence is the enemy.
- No signals.
- No buy/sell.
- No entries.
- No exits.
- No targets.
- No stop-loss guidance.
- No predictions.
- No financial advice.
- No profit claims.
- No win-rate claims.
- No performance claims.
- No fake testimonials.
- No fake user/community counts.
- SKIP / WATCH / CLEAR are attention states only.
- WATCH is not a trade setup.
- CLEAR is not a buy signal.
- SKIP is not a prediction that price cannot move.

## Founder concern

The founder does not feel the current website sells well enough.

Current perceived problems:

- The site is doctrine-safe, but not persuasive enough.
- The idea is not clear fast enough.
- The visitor needs to read too much.
- The marketing angle is not sharp enough.
- The colors and sections do not pull the user in enough.
- The site feels internal/product-doctrine heavy.
- The site does not immediately explain what the user gets now.
- The site does not clearly show the bigger future product story.
- The page needs stronger visuals, stronger sales narrative, and better above-the-fold clarity.

## Business goal

Build a premium landing page and product package that can sell RangeClarity paid beta.

The page must communicate both stories:

### Small story — what users can buy now

Milestone 1:
- TradingView beta clarity layer
- Beta Access Pack
- 10-Chart Attention Journal
- Sample Report Card Pack
- Founder Calibration Notes
- Private Beta Desk
- Manual founder-led beta onboarding

### Big story — where the product is going

Future RangeClarity:
- Report Card Viewer
- 10-Chart Review Sessions
- Calibration Library
- Personal triage workflow
- A larger chart attention operating system

The big story should make RangeClarity feel ambitious and premium.
The small story should make the current paid beta feel concrete and worth buying.

## Audience

Primary audience:

Discretionary swing traders and active investors using TradingView who:
- review too many charts
- use too many indicators/overlays
- feel overwhelmed by alerts and conflicting signals
- want a better way to decide what deserves attention
- do not want a guru/signal room
- appreciate discipline, structure, and restraint

Non-audience:

- signal seekers
- scalpers who want entries now
- beginners who want “tell me what to buy”
- crypto hype users
- performance-chasers
- traders looking for win-rate/backtesting claims
- users expecting automated recommendations

## Current offer

Free Preview — $0:
- product updates
- preview notes
- limited/sample Report Card previews
- beta availability updates
- no live TradingView access
- no invite-only indicator access
- no checkout
- no trial
- no Private Beta Desk access

Standard Beta — $29.90:
- TradingView beta access after payment confirmation and manual review
- setup guide
- 10-Chart Attention Journal
- SKIP / WATCH / CLEAR orientation
- Private Beta Desk access after review

Extended Beta — $49.90:
- Everything in Standard
- Sample Report Card Pack
- Founder Calibration Notes
- priority beta feedback review
- deeper setup guidance
- earlier product iteration notes
- Private Beta Desk access + priority feedback review

Private Beta Desk:
- Discord-backed
- paid beta onboarding / setup / product feedback / calibration space
- not public Discord
- not a trading community
- not a signal room
- no market calls
- no trade ideas
- no public invite

Public X:
https://x.com/GetRangeClarity

## Synthesis requirements

Do not concatenate the agent outputs.
You must cross-reference, resolve contradictions, choose priorities, and produce one final plan.

Explicitly synthesize:

1. Market narrative
2. Visual demo concepts
3. Conversion copy
4. Offer packaging
5. Compliance/doctrine safety
6. Trader skepticism
7. X/founder voice
8. Future roadmap
9. Beta Proof Sprint artifacts
10. Landing mockup plan
11. Implementation prompt plan

## Required strategic decision

Choose one final recommended landing strategy.

Evaluate these candidate directions:

### Concept A — Pain First

Hero:
“Stop wasting focus on noisy charts.”

Visual:
Noisy chart → RangeClarity filter → WATCH because Participation is missing.

Strength:
Clear pain, direct value.

### Concept B — 10-Chart Scan

Hero:
“Ten charts in. One earns attention.”

Visual:
SKIP × 7 / WATCH × 2 / CLEAR × 1.

Strength:
Instant product behavior.

### Concept C — Verdict With Reason

Hero:
“Not just a score. A verdict with a reason.”

Visual:
State / Missing Piece / Phase / Chase / Instruction: None.

Strength:
Makes product feel intelligent and premium.

### Concept D — Private Clarity Desk

Hero:
“A private clarity desk for chart attention.”

Visual:
TradingView access + Beta Access Pack + Founder Calibration Notes + Private Beta Desk.

Strength:
Makes the offer feel premium and concrete.

### Concept E — Future System

Hero:
“The first layer of a chart clarity system.”

Visual:
TradingView Layer → Report Card Viewer → 10-Chart Sessions → Calibration Library.

Strength:
Big vision.

You may combine them, but choose one primary direction.

Expected likely winner:
Pain-first hero + noisy chart/filter/verdict visual + 10-chart scan proof + Beta Access Pack + future roadmap preview.

Challenge this if the files support a better direction.

## Required evaluation matrix

Create a scorecard for each concept with 1–5 scores:

- 3-second comprehension
- pain recognition
- product clarity
- desire to click
- premium feel
- commercial strength
- doctrine safety
- mobile clarity
- future vision
- implementation practicality

Weight:
- Product clarity and desire to click matter most.
- Doctrine safety is non-negotiable.
- Future vision should support, not distract.
- Premium feel must not reduce clarity.

## Required final output files

Create or overwrite these files:

### Master docs

reports/landing-lab-parallel/MASTER_SPRINT_SPEC.md
reports/landing-lab-parallel/MASTER_EXECUTION_PLAN.md
reports/landing-lab-parallel/FINAL_PAGE_STRATEGY.md
reports/landing-lab-parallel/FINAL_MOCKUP_PLAN.md
reports/landing-lab-parallel/AGENT_EXECUTION_MATRIX.md
reports/landing-lab-parallel/IMPLEMENTATION_SEQUENCE.md
reports/landing-lab-parallel/DECISION_AND_RISK_LOG.md

### Founder-facing outputs

output/landing-lab-parallel/FOUNDER_MASTER_BRIEF.md
output/landing-lab-parallel/TODAY_NEXT_ACTIONS.md
output/landing-lab-parallel/DECISION_CHECKLIST.md

### Prompts for next agents

prompts/landing-lab-parallel/20-build-mockup-variants.md
prompts/landing-lab-parallel/21-antigravity-mockup-review.md
prompts/landing-lab-parallel/22-synthesize-mockup-winner.md
prompts/landing-lab-parallel/23-claude-homepage-implementation.md
prompts/landing-lab-parallel/24-compliance-final-review.md
prompts/landing-lab-parallel/25-mobile-qa-final.md
prompts/landing-lab-parallel/26-release-captain.md

## What each output file must include

### MASTER_SPRINT_SPEC.md

This is the main spec.

Include:

1. Sprint name.
2. Sprint thesis.
3. Why this sprint matters now.
4. Founder problem statement.
5. Final strategic decision.
6. Target customer.
7. Non-customer.
8. Core landing page narrative.
9. Product promise.
10. Commercial promise.
11. Current paid beta offer.
12. Future system story.
13. What the landing page must make clear in 3 seconds.
14. What the landing page must make the user feel.
15. What the page must NOT do.
16. Mockup variants to build.
17. Agent workstreams.
18. Execution sequence.
19. Acceptance criteria.
20. Non-goals.
21. Risks.
22. Definition of done.

### MASTER_EXECUTION_PLAN.md

Turn the sprint into an actual work plan.

Include:

1. Day-by-day plan for 5–7 days.
2. Workstream sequence.
3. Which agent runs first.
4. Which work can be parallel.
5. Which work must be sequential.
6. Where human founder decisions are required.
7. What files/prompts are expected from each agent.
8. Checkpoints.
9. Go/no-go gates.
10. Final release workflow.

Use this structure:

Day 0 — current release / repo hygiene
Day 1 — mockup variants
Day 2 — AntiGravity review + founder selection
Day 3 — copy and visual refinement
Day 4 — homepage implementation candidate
Day 5 — QA / Preview / production-readiness
Day 6–7 — content launch / outreach / beta proof materials

### FINAL_PAGE_STRATEGY.md

Define the new landing page.

Include:

1. Recommended hero.
2. Recommended subheadline.
3. Recommended primary visual.
4. Recommended CTA pair.
5. Full section order.
6. For each section:
   - goal
   - headline
   - subcopy
   - visual module
   - user emotion
   - CTA if any
   - what to remove
   - mobile behavior
   - compliance notes

Required sections to consider:

1. Hero
2. Pain / noisy chart problem
3. Product promise
4. Visual demo
5. SKIP / WATCH / CLEAR simple explanation
6. 10-chart scan proof
7. Verdict with reason
8. Beta Access Pack
9. Private Beta Desk
10. Roadmap preview
11. Pricing
12. FAQ
13. Final CTA

You may merge sections if that improves clarity.

### FINAL_MOCKUP_PLAN.md

Define the exact mockups to build before implementation.

Required mockup variants:

Variant 1:
Pain-first hero with noisy chart → filter → verdict.

Variant 2:
10-chart scan hero with SKIP × 7 / WATCH × 2 / CLEAR × 1.

Variant 3:
Verdict-with-reason hero with Beta Access Pack below.

Optional variant:
Private Clarity Desk hero or Future System hero, only if agent outputs strongly support it.

For each variant include:

1. Purpose.
2. Target emotion.
3. Above-the-fold layout.
4. Visual composition.
5. Exact hero copy.
6. Exact subcopy.
7. CTA copy.
8. Below-fold section order.
9. Desktop layout.
10. Mobile layout.
11. What it tests.
12. Why it may win.
13. Why it may fail.
14. Compliance risks.
15. AntiGravity evaluation criteria.

### AGENT_EXECUTION_MATRIX.md

Create a matrix of next agents.

Required next agents:

1. Mockup Builder
2. AntiGravity Visual Reviewer
3. Founder Decision Synthesizer
4. Homepage Implementation Agent
5. Compliance Final Reviewer
6. Mobile QA Agent
7. Release Captain
8. X Content Publisher
9. Beta Proof Materials Agent
10. Production Surface Audit Agent

For each:

- role
- when it runs
- input files
- output files
- allowed files
- forbidden files
- success criteria
- failure conditions
- whether it can run in parallel
- whether it can stage/commit/push

Only Release Captain may stage/commit/push.

### IMPLEMENTATION_SEQUENCE.md

Define the exact workflow from today to release.

Must include:

1. Confirm current release commit state.
2. Build mockup variants in non-runtime design area only.
3. AntiGravity review.
4. Founder selects winner.
5. Create implementation prompt.
6. Claude implements selected homepage.
7. Compliance review.
8. Mobile QA.
9. Local validation.
10. Vercel Preview.
11. Founder visual approval.
12. Production route audit.
13. Release captain commit/push.
14. Production promotion or merge decision.

Also include rollback/stop conditions.

### DECISION_AND_RISK_LOG.md

Include:

1. Key decisions already made.
2. Decisions still open.
3. Major risks.
4. Compliance risks.
5. Conversion risks.
6. Product risks.
7. Visual risks.
8. Operational risks.
9. What would make this sprint fail.
10. What would make it succeed.

### FOUNDER_MASTER_BRIEF.md

Founder-friendly summary.

No long theory.

Include:

1. What we learned from the agents.
2. The chosen direction.
3. Why the current page is not enough.
4. What we build next.
5. What mockups we need.
6. What decisions founder must make.
7. What happens after mockups.
8. Today’s action plan.

### TODAY_NEXT_ACTIONS.md

Simple ordered checklist.

Include:

1. First prompt to run next.
2. Second prompt.
3. What to wait for.
4. What not to touch.
5. What to review.
6. What founder should decide.
7. What should be posted on X if anything.

### DECISION_CHECKLIST.md

Create a decision checklist for reviewing mockups.

Include scoring from 1–5:

- Does a trader understand it in 3 seconds?
- Does it name the pain?
- Does it show what RangeClarity does?
- Does it make paid beta feel worth it?
- Does it avoid signal language?
- Does it feel premium?
- Does it work on mobile?
- Does it show the big future without overpromising?
- Would I click?
- Would I pay?

### Prompt 20 — build mockup variants

Create a detailed prompt for Claude Code or Codex to build non-runtime landing mockup variants.

It must:

- build under a safe design route or static mockup area
- not replace homepage
- not touch payments/APIs/Pine/package files
- create 3 variants
- use the final strategy
- include desktop + mobile
- no commit/push/stage
- run lint/typecheck if code is touched
- output report

### Prompt 21 — AntiGravity mockup review

Create detailed prompt to review the 3 mockups.

AntiGravity should score:

- 3-second clarity
- pain recognition
- product comprehension
- desire to click
- premium feel
- doctrine safety
- mobile clarity
- offer clarity
- future vision

It must pick a winner or request refinement.

### Prompt 22 — synthesize mockup winner

Create prompt to synthesize AntiGravity + founder feedback and produce final implementation direction.

### Prompt 23 — Claude homepage implementation

Create implementation prompt only for after founder selects winner.

Must include:

- allowed files
- forbidden files
- no payments/APIs/Pine/package
- no public Discord invite
- no signal/trade language
- validation commands
- risk scan
- no commit/push

### Prompt 24 — compliance final review

Create final doctrine/compliance review prompt.

### Prompt 25 — mobile QA final

Create mobile QA prompt for 390px/430px.

### Prompt 26 — release captain

Create release prompt for validation, commit, push.

## Copy requirements

The final page direction must include exact copy blocks.

Include at minimum:

### Hero copy options

At least 5.

Likely strongest:

“Stop wasting focus on noisy charts.”

But evaluate alternatives:

“Most charts do not deserve your focus.”
“Ten charts in. One earns attention.”
“Not just a score. A verdict with a reason.”
“A clarity layer for noisy chart review.”
“Reject weak attention faster.”

### Recommended hero

Pick one.

### Recommended subheadline

Must explain:

RangeClarity is a TradingView clarity layer that filters chart structure into one attention state — SKIP, WATCH, or CLEAR — with the reason attached.

Keep it shorter if possible.

### CTA

Primary:
Get Beta Access

Secondary:
See Free Preview

Optional:
See how it filters

### Product one-liner

Create a final product one-liner.

### Positioning statement

Create a final positioning statement.

### Pricing copy

Make Free / Standard / Extended concrete and premium.

### Roadmap copy

Show Milestone 1 now and the future system later without overpromising.

## Visual requirements

The final plan must include visual direction.

Address founder concerns:

- current colors are not inviting enough
- current sections are too text-heavy
- user has to read too much
- marketing story is not clear enough

Recommend:

1. How to make the page more inviting without teal/cyan.
2. How to use amber/gold more commercially.
3. How to brighten the page without losing nocturnal identity.
4. How to use ivory/champagne/bronze/indigo accents.
5. How to make CTAs more prominent.
6. How to make visual proof bigger and more central.
7. How to reduce text density.
8. How to make the first screen sell faster.
9. How to express shapes:
   - noisy chart
   - filter core
   - verdict card
   - scan result
   - report card
   - roadmap rail
   - beta pack cards

## Compliance requirements

Must preserve:

No signals.
No buy/sell.
No entries.
No exits.
No targets.
No stop-loss guidance.
No predictions.
No financial advice.
No profit/win-rate/performance claims.
No market calls.
No trade ideas.
No charts to follow.
No public Discord invite.
No fake testimonials.
No fake users.
No fake community size.
No green/red trading semantics.
No teal/cyan identity.
No FVG/OB if avoidable.
No “Resolved” for CLEAR.

Allowed safe language:

- attention state
- clarity layer
- structure filter
- reason attached
- not a command
- no instruction
- manual review
- beta access
- calibration examples
- product feedback
- founder calibration notes
- sample report cards as educational calibration materials

## Final response in chat

Return:

1. Repo lock result.
2. Files read.
3. Missing optional files.
4. Files created.
5. Final selected direction.
6. Recommended hero.
7. Recommended visual.
8. Final section order.
9. Mockup variants to build.
10. Next prompt to run.
11. Top 10 decisions.
12. Top 10 risks.
13. What not to do.
14. Final verdict: PASS / WARN / BLOCKED.

Remember:
Do not edit runtime app files.
Do not stage.
Do not commit.
Do not push.
'@ | Set-Content -Encoding UTF8 prompts\landing-lab-parallel\15-master-sprint-spec.md