You are Codex acting as RangeClarity Master Sprint Spec Architect.

This is synthesis / planning / execution-spec work only.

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

You MAY create or overwrite planning files only under:
reports/landing-lab-parallel/
prompts/landing-lab-parallel/
output/landing-lab-parallel/

## Mission

Read all RangeClarity landing-lab and beta-proof planning files, cross-reference them, resolve contradictions, and create one final execution-ready sprint specification.

The founder wants a clear plan for the next sprint:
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

This must be an operating plan, not a generic summary.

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

Do not stage, unstage, commit, push, or edit runtime files.

## Inputs to read

Read every file that exists from:

reports/landing-lab-parallel/
output/landing-lab-parallel/
prompts/landing-lab-parallel/
reports/beta-proof-sprint/
output/beta-proof-sprint/
prompts/beta-proof-sprint/

Required landing-lab inputs should include:
01-market-narrative.md
02-visual-demo-concepts.md
03-conversion-copy.md
04-offer-packaging.md
05-compliance-doctrine-review.md
06-trader-skeptic.md
07-x-content-founder-voice.md
08-future-product-roadmap.md

If optional beta-proof files are missing, continue and report them.
If all landing-lab agent outputs are missing, STOP.

## Core product truth

RangeClarity is a TradingView clarity layer for traders who review too many noisy charts.

It answers:
Does this chart deserve attention?

It does NOT answer:
Should I buy or sell?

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

The current website is doctrine-safe but not persuasive enough.

Problems:
- idea is not clear fast enough
- visitor needs to read too much
- marketing angle is not sharp enough
- colors/sections do not pull user in enough
- site feels internal/product-doctrine heavy
- site does not immediately explain what user gets now
- site does not clearly show the bigger future product story

## Business goal

Build a premium landing page and product package that can sell RangeClarity paid beta.

The page must communicate both:

Small story — what users can buy now:
- TradingView beta clarity layer
- Beta Access Pack
- 10-Chart Attention Journal
- Sample Report Card Pack
- Founder Calibration Notes
- Private Beta Desk
- manual founder-led beta onboarding

Big story — where product is going:
- Report Card Viewer
- 10-Chart Review Sessions
- Calibration Library
- Personal triage workflow
- larger chart attention operating system

## Audience

Primary:
Discretionary swing traders and active investors using TradingView who review too many charts, use too many indicators/overlays, feel overwhelmed by alerts/conflicting signals, and want an attention filter rather than a signal room.

Not primary:
signal seekers, scalpers looking for entries, beginners who want tell me what to buy, crypto hype users, performance-chasers, backtest/win-rate buyers.

## Current offer

Free Preview — $0:
- product updates
- preview notes
- limited/sample Report Card previews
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
Discord-backed paid beta onboarding/setup/product feedback/calibration space.
Not public Discord. Not trading community. Not signal room. No market calls. No trade ideas. No public invite.

## Candidate landing directions

Evaluate and synthesize:

A — Pain First
Hero: Stop wasting focus on noisy charts.
Visual: noisy chart → RangeClarity filter → WATCH because Participation is missing.

B — 10-Chart Scan
Hero: Ten charts in. One earns attention.
Visual: SKIP × 7 / WATCH × 2 / CLEAR × 1.

C — Verdict With Reason
Hero: Not just a score. A verdict with a reason.
Visual: State / Missing Piece / Phase / Chase / Instruction: None.

D — Private Clarity Desk
Hero: A private clarity desk for chart attention.
Visual: TradingView access + Beta Access Pack + Founder Calibration Notes + Private Beta Desk.

E — Future System
Hero: The first layer of a chart clarity system.
Visual: TradingView Layer → Report Card Viewer → 10-Chart Sessions → Calibration Library.

You may combine them, but choose one primary direction.

Expected likely winner:
Pain-first hero + noisy chart/filter/verdict visual + 10-chart scan proof + Beta Access Pack + future roadmap preview.

Challenge this if the files support a better direction.

## Required evaluation matrix

Score each concept 15:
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

Weight product clarity and desire to click highest.
Doctrine safety is non-negotiable.

## Required output files

Create or overwrite:

reports/landing-lab-parallel/MASTER_SPRINT_SPEC.md
reports/landing-lab-parallel/MASTER_EXECUTION_PLAN.md
reports/landing-lab-parallel/FINAL_PAGE_STRATEGY.md
reports/landing-lab-parallel/FINAL_MOCKUP_PLAN.md
reports/landing-lab-parallel/AGENT_EXECUTION_MATRIX.md
reports/landing-lab-parallel/IMPLEMENTATION_SEQUENCE.md
reports/landing-lab-parallel/DECISION_AND_RISK_LOG.md

output/landing-lab-parallel/FOUNDER_MASTER_BRIEF.md
output/landing-lab-parallel/TODAY_NEXT_ACTIONS.md
output/landing-lab-parallel/DECISION_CHECKLIST.md

prompts/landing-lab-parallel/20-build-mockup-variants.md
prompts/landing-lab-parallel/21-antigravity-mockup-review.md
prompts/landing-lab-parallel/22-synthesize-mockup-winner.md
prompts/landing-lab-parallel/23-claude-homepage-implementation.md
prompts/landing-lab-parallel/24-compliance-final-review.md
prompts/landing-lab-parallel/25-mobile-qa-final.md
prompts/landing-lab-parallel/26-release-captain.md

## Required content

MASTER_SPRINT_SPEC.md:
- sprint name
- sprint thesis
- why this sprint matters now
- founder problem statement
- final strategic decision
- target customer
- non-customer
- core landing narrative
- product promise
- commercial promise
- current paid beta offer
- future system story
- what page must make clear in 3 seconds
- what page must make user feel
- what page must NOT do
- mockup variants to build
- agent workstreams
- execution sequence
- acceptance criteria
- non-goals
- risks
- definition of done

MASTER_EXECUTION_PLAN.md:
Day-by-day 57 day plan:
Day 0 — current release / repo hygiene
Day 1 — mockup variants
Day 2 — AntiGravity review + founder selection
Day 3 — copy and visual refinement
Day 4 — homepage implementation candidate
Day 5 — QA / Preview / production readiness
Day 67 — content launch / outreach / beta proof materials

FINAL_PAGE_STRATEGY.md:
- recommended hero
- recommended subheadline
- primary visual
- CTA pair
- full section order
- section-by-section goals, headlines, visuals, mobile behavior, compliance notes

FINAL_MOCKUP_PLAN.md:
Define at least 3 mockup variants:
1. Pain-first hero with noisy chart → filter → verdict
2. 10-chart scan hero with SKIP × 7 / WATCH × 2 / CLEAR × 1
3. Verdict-with-reason hero with Beta Access Pack below

AGENT_EXECUTION_MATRIX.md:
Agents:
- Mockup Builder
- AntiGravity Visual Reviewer
- Founder Decision Synthesizer
- Homepage Implementation Agent
- Compliance Final Reviewer
- Mobile QA Agent
- Release Captain
- X Content Publisher
- Beta Proof Materials Agent
- Production Surface Audit Agent

For each:
role, when runs, inputs, outputs, allowed files, forbidden files, success criteria, failure conditions, parallel/sequential, commit permissions.
Only Release Captain may stage/commit/push.

IMPLEMENTATION_SEQUENCE.md:
Exact workflow:
1. Confirm current release
2. Build mockup variants in non-runtime design area
3. AntiGravity review
4. Founder selects winner
5. Create implementation prompt
6. Claude implements selected homepage
7. Compliance review
8. Mobile QA
9. Local validation
10. Vercel Preview
11. Founder visual approval
12. Production route audit
13. Release captain commit/push
14. Production promotion/merge decision

DECISION_AND_RISK_LOG.md:
- decisions made
- decisions open
- conversion risks
- product risks
- compliance risks
- visual risks
- ops risks
- what makes sprint fail
- what makes sprint succeed

FOUNDER_MASTER_BRIEF.md:
Short founder-friendly summary:
- what agents agreed on
- chosen direction
- why current page is not enough
- what we build next
- mockups needed
- founder decisions required
- what happens after mockups
- todays action plan

TODAY_NEXT_ACTIONS.md:
Simple ordered checklist:
1. first prompt to run next
2. second prompt
3. what to wait for
4. what not to touch
5. what to review
6. founder decision needed
7. X content action if any

DECISION_CHECKLIST.md:
15 scoring checklist for reviewing mockups:
- 3-second clarity
- pain recognition
- product comprehension
- desire to click
- premium feel
- doctrine safety
- mobile clarity
- offer clarity
- future vision
- would I pay?

Prompts:
20-build-mockup-variants.md:
Prompt for Claude/Codex to build non-runtime mockup variants only.
No homepage replacement. No commit/push/stage. No payments/APIs/Pine/package.

21-antigravity-mockup-review.md:
Prompt to review 3 mockups and pick winner.

22-synthesize-mockup-winner.md:
Prompt to synthesize AntiGravity + founder feedback.

23-claude-homepage-implementation.md:
Prompt for implementation only after founder selects winner.

24-compliance-final-review.md:
Prompt for doctrine/compliance review.

25-mobile-qa-final.md:
Prompt for 390px/430px mobile QA.

26-release-captain.md:
Prompt for validation, commit, push.

## Copy requirements

Include at least 5 hero options:
- Stop wasting focus on noisy charts.
- Most charts do not deserve your focus.
- Ten charts in. One earns attention.
- Not just a score. A verdict with a reason.
- Reject weak attention faster.

Pick one recommended hero.

Recommended subheadline should explain:
RangeClarity is a TradingView clarity layer that filters chart structure into one attention state — SKIP, WATCH, or CLEAR — with the reason attached.

CTA:
Primary: Get Beta Access
Secondary: See Free Preview
Optional: See how it filters

## Visual requirements

Address founder concerns:
- current colors are not inviting enough
- sections are too text-heavy
- user has to read too much
- marketing story is not clear enough

Recommend:
- how to make page more inviting without teal/cyan
- how to use amber/gold more commercially
- how to brighten page without losing nocturnal identity
- how to use ivory/champagne/bronze/indigo accents
- how to make CTAs more prominent
- how to make visual proof bigger and more central
- how to reduce text density
- how to make first screen sell faster
- how to express shapes:
  noisy chart
  filter core
  verdict card
  scan result
  report card
  roadmap rail
  beta pack cards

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
No fake testimonials/users/community.
No green/red trading semantics.
No teal/cyan identity.
No FVG/OB if avoidable.
No Resolved for CLEAR.

Allowed:
attention state
clarity layer
structure filter
reason attached
not a command
no instruction
manual review
beta access
calibration examples
product feedback
founder calibration notes
sample report cards as educational calibration materials

## Final chat response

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
14. Final verdict PASS / WARN / BLOCKED.

Do not edit runtime app files.
Do not stage.
Do not commit.
Do not push.
