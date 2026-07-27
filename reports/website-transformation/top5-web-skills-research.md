# RangeClarity Top 5 Web Skills Research

Mode: read-only research plus project-local skill pack creation.

## Repo Lock

- Repo: `C:\Users\USER\Claude\Projects\RangeClarity`
- Branch: `landing-mobile-cta-polish`
- HEAD observed: `7ca7815 web: add beta desk and polish clarity gate storytelling`

The repo and branch matched the requested lock.

## Current UX Diagnosis

The current Clarity Gate website is strong and release-safe, but the next improvement loop should focus on conversion feel and mobile comprehension rather than new product features.

Key findings:

- Mobile radar / 10-chart scan is too tall and fragmented. The desktop idea becomes many small stacked labels and loses the immediate `7 SKIP / 2 WATCH / 1 CLEAR` proof.
- Typography is often too small for meaning-bearing copy. Mono labels preserve the terminal feel, but too many core ideas live at UI-label scale.
- Noise vs Triage lacks visual force. On mobile it stacks into panels that feel similar instead of showing a strong compression/filter moment.
- Section rhythm is still monotone. Many sections repeat near-black panels, thin borders, small labels, and card grids.
- The site needs more memorable premium personality, but must stay clinical, disciplined, and non-signal.

## Candidate Skill Scoring

Scale: 0-3 for each criterion.

Criteria:

- Current problem relevance
- Product fit
- Fable guidance value
- Regression prevention
- Marketing readiness

| Candidate skill | Problem | Fit | Fable | Guard | Marketing | Total | Decision |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Mobile-First UX + Readability | 3 | 3 | 3 | 3 | 3 | 15 | Select |
| Premium Visual Hierarchy + Rhythm | 3 | 3 | 3 | 3 | 3 | 15 | Select |
| Product Proof Patterns | 3 | 3 | 3 | 3 | 3 | 15 | Select, merged with Social Moments |
| Social Screenshot Moments | 3 | 3 | 3 | 2 | 3 | 14 | Select, merged with Product Proof |
| Paid Beta Funnel + Access Truth | 3 | 3 | 3 | 3 | 3 | 15 | Select |
| No-Signal Compliance Copy + Trust | 3 | 3 | 3 | 3 | 3 | 15 | Select |
| Section Rhythm / Anti-Monotony | 3 | 3 | 3 | 2 | 3 | 14 | Merge into Premium Hierarchy |
| Trader Trust Psychology | 2 | 3 | 2 | 3 | 2 | 12 | Merge into No-Signal Trust |
| Accessibility / Dark UI Readability | 2 | 3 | 2 | 3 | 2 | 12 | Merge into Mobile + Hierarchy |
| Release Gate / QA | 2 | 3 | 2 | 3 | 2 | 12 | Defer to QA prompt |
| Conversion Path | 2 | 3 | 2 | 3 | 3 | 13 | Merge into Paid Beta Funnel |
| Brand / Fox Premium Identity | 2 | 3 | 2 | 2 | 3 | 12 | Merge into Premium Hierarchy |

## Selected Top 5 Skills

1. `MOBILE_FIRST_UX_AND_READABILITY.md`

Reason: This directly targets the biggest remaining practical issue: the site is impressive on desktop but dense on mobile. It gives Fable concrete mobile gates for the 10-chart scan, Report Card, CTAs, pricing, and beta form.

2. `PREMIUM_VISUAL_HIERARCHY_AND_RHYTHM.md`

Reason: The site must move from technically polished to memorable. This skill protects the Nocturnal Market Intelligence identity while reducing repeated card fatigue and improving section silhouettes.

3. `PRODUCT_PROOF_AND_SOCIAL_MOMENTS.md`

Reason: RangeClarity is easiest to sell when the product artifact is obvious. This skill turns doctrine into screenshot-ready proof without inventing performance claims.

4. `PAID_BETA_FUNNEL_AND_ACCESS_TRUTH.md`

Reason: Pricing, access timing, Free Preview limits, and Lemon/manual access truth are conversion-critical and legally sensitive. This skill prevents offer drift.

5. `NO_SIGNAL_TRADER_TRUST_COMPLIANCE.md`

Reason: RangeClarity's trust moat is what it refuses to promise. This skill prevents the site from becoming signal-like, guru-like, or overconfident.

## Deferred Or Merged Skills

- Section Rhythm / Anti-Monotony: merged into Premium Visual Hierarchy.
- Social Screenshot Moments: merged into Product Proof.
- Trader Trust Psychology: merged into No-Signal Compliance.
- Accessibility / Dark UI Readability: merged into Mobile and Hierarchy.
- Conversion Path: merged into Paid Beta Funnel.
- Brand / Fox Premium Identity: merged into Premium Hierarchy.
- Release Gate / QA: handled by `codex-web-experience-loop-qa.md`.

## Recommended Next Loop

Run:

`prompts/website-transformation/fable-web-experience-loop-top5.md`

Then run:

`prompts/website-transformation/codex-web-experience-loop-qa.md`

Then send screenshots through:

`prompts/website-transformation/antigravity-web-experience-review.md`

