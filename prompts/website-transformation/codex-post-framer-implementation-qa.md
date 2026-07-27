# MISSION: Codex Post-Framer Implementation QA

Mode: READ-ONLY REVIEW.

Do not edit. Do not stage. Do not commit. Do not push. Do not use `git add -A`.

## Repo Lock

Repo:

`C:\Users\USER\Claude\Projects\RangeClarity`

Expected branch:

`landing-mobile-cta-polish`

Run and report:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -1 --oneline
```

Continue only if root and branch match.

## Context

Fable should have implemented:

`prompts/website-transformation/fable-implement-framer-approved-concept.md`

Reference specs:

- `reports/website-transformation/framer-mockup-codex-review.md`
- `reports/website-transformation/framer-to-fable-implementation-spec.md`
- `output/website-transformation/framer-review.json`

## Required Truth

- Standard Beta: `$29.90`
- Extended Beta: `$49.90`
- Checkout hosted by Lemon Squeezy
- TradingView access granted manually after payment confirmation and review
- Free Preview is preview/lead capture only
- No 7-day live access promise
- No instant access promise
- No fake community links/testimonials/user counts/performance claims
- No Pine/package changes

## Review Tasks

1. Diff scope:

```powershell
git diff --stat
git diff --name-only
git status --short
```

Verify no forbidden files changed.

2. Search for business-truth violations:

Search app copy for:

- `$19`
- `$39`
- `/month`
- `/mo`
- `7-Day Free Access`
- `instant access`
- `usually within a few hours`
- `Pro Beta`
- fake community links
- testimonials/user counts/performance claims

3. Homepage:

Verify:

- Framer direction implemented.
- Product card is central.
- 10-Chart Attention Test exists.
- Noise vs Triage exists.
- No-Signals Manifesto exists.
- Access Pipeline appears before or near pricing.
- Pricing corrected.

4. Beta funnel:

Verify:

- `/beta` copy matches pricing/access truth.
- `BetaSignupForm` success state does not imply instant/live access before payment/review.
- onboarding and TradingView access pages explain manual provisioning.
- Free Preview page does not promise live TradingView access.

5. Visual compliance:

Verify:

- primary CTA says `Get Beta Access`
- secondary CTA says `See Free Preview`
- primary CTA uses clarity teal / `--accent`, not amber/orange
- amber reserved for WATCH/state accents
- fox badge appears in nav if available
- no foreground mascot/crypto/NFT styling

6. No-signal compliance:

Verify no new live-facing trade-action language outside disclaimers:

- buy/sell instructions
- entries/exits as directions
- targets
- stops
- predictions
- win rates
- profit promises
- signals

7. Verification:

Run and report:

```powershell
npm run lint
npm run typecheck
npm run build
```

8. Mobile/desktop QA:

Review or request screenshots at:

- 390x844
- 430x932
- 768x1024
- 1440x900
- 1920x1080

Routes:

- `/`
- `/beta`
- `/beta/onboarding`
- `/beta/tradingview-access`
- `/beta/faq`
- `/beta/free-access`
- `/tradingview-setup`

## Output

Return:

1. PASS / PARTIAL / BLOCKED
2. blockers, if any
3. changed files safe to commit
4. files to leave uncommitted
5. Pine/package untouched verdict
6. pricing/access truth verdict
7. Free Preview truth verdict
8. CTA/color verdict
9. no-signal language verdict
10. mobile/desktop QA verdict
11. recommended commit message

Stop after review.

