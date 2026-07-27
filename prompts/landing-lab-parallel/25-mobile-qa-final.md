# 25 — RangeClarity Final Mobile QA at 390px and 430px

You are Codex acting as the RangeClarity Mobile QA Agent.

This is **read-only browser QA**. Do not implement fixes.

## Read first

1. `AGENTS.md`
2. `reports/landing-lab-parallel/MOCKUP_WINNER_SYNTHESIS.md`
3. `reports/landing-lab-parallel/HOMEPAGE_IMPLEMENTATION_REPORT.md`
4. `reports/landing-lab-parallel/FINAL_COMPLIANCE_REVIEW.md`, if present
5. Approved 390px/430px mockup captures.

If the browser control or Playwright skill is available, read its `SKILL.md` completely before browser work and use it for the viewport review. Do not install dependencies or edit package files.

## Repo lock

Run the standard repo lock and stop on the wrong root or branch. Do not stage, commit, push, merge, deploy, reset, clean, or edit runtime files.

## Inputs required

Use either:

- a founder-provided Vercel Preview URL; or
- an existing local candidate started with the repo's current scripts without modifying dependencies.

If neither can be rendered, return `BLOCKED` with the missing prerequisite. Do not substitute static-source inspection for browser QA.

## Required viewports

Test at minimum:

- 390 × 844.
- 430 × 932.

Also test one shorter height if sticky CTA or viewport clipping is present.

## Three-second test

For each viewport, capture the initial screen and answer without scrolling:

1. Is this recognizably a TradingView clarity/attention layer?
2. Is the pain obvious?
3. Are SKIP / WATCH / CLEAR visible or immediately implied?
4. Is a reason attached visible?
5. Is `Get Beta Access` obvious?
6. Is `See Free Preview` distinguishable?
7. Does any chart/color imply a market direction or action?

## Full-page checks

- No horizontal overflow at page or component level.
- No clipped chart, filter, verdict, price, disclosure, or CTA label.
- Body text remains readable without zoom.
- Tap targets are comfortably sized and separated.
- Keyboard focus is visible where applicable.
- Hero CTAs reach the correct existing destinations.
- Optional sticky CTA does not cover content, price, manual timing, or browser controls.
- Scan says `ILLUSTRATIVE` and zero-CLEAR is not hidden.
- State meanings do not rely on color alone.
- WATCH/bronze and CLEAR/amber remain distinct without green/red semantics.
- Current paid artifacts appear before future concepts.
- Future cards retain `CONCEPT — NOT INCLUDED` labels.
- Pricing order and all entitlements remain understandable.
- Manual 24–48-hour timing is readable near paid decision points.
- FAQ disclosures work with touch and keyboard.
- Final CTA remains visible and does not introduce new copy.
- No cumulative layout shift or motion makes the verdict hard to read.

## Required interactions

1. Open primary CTA.
2. Return and open Free Preview CTA.
3. Use `See how it filters` if present.
4. Expand representative FAQ items.
5. Exercise any scan toggle without allowing the control to imply outcome selection.
6. Verify browser back behavior and focus restoration where observable.

Do not submit forms or complete checkout. Do not create external state.

## Severity

- **Blocker:** changes meaning, breaks CTA/access truth, prevents use, or violates doctrine.
- **Major:** materially harms comprehension or conversion at one required width.
- **Minor:** polish issue with no material comprehension/interaction impact.

## Allowed outputs

- `reports/landing-lab-parallel/FINAL_MOBILE_QA.md`
- `output/landing-lab-parallel/mobile-qa-screenshots/**`

## Report format

1. Repo lock.
2. URL/build tested and timestamp.
3. Viewport/device table.
4. Three-second test results.
5. Interaction results.
6. Blockers.
7. Major issues.
8. Minor issues.
9. Screenshot evidence index.
10. Exact recommended fixes, without implementing them.
11. Re-test scope.
12. PASS / WARN / BLOCKED.

PASS requires no blocker or major issue at either required width.

