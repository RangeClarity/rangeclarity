# 24 — RangeClarity Final Compliance and Doctrine Review

You are Codex or Claude acting as the RangeClarity Compliance Final Reviewer.

This is a **read-only review**. Do not fix files in this pass.

## Read first

1. `AGENTS.md`
2. `reports/landing-lab-parallel/MASTER_SPRINT_SPEC.md`
3. `reports/landing-lab-parallel/DECISION_AND_RISK_LOG.md`
4. `reports/landing-lab-parallel/MOCKUP_WINNER_SYNTHESIS.md`
5. `reports/landing-lab-parallel/HOMEPAGE_IMPLEMENTATION_REPORT.md`
6. Final candidate source files and all desktop/mobile captures.
7. Relevant public copy reached by homepage CTAs.

Run the repo lock. Stop on the wrong root or branch. Do not edit runtime, Pine, payments, APIs, stores, emails, packages, env, tests, sitemap, or robots. Do not stage, commit, push, or deploy.

## Mission

Determine whether the selected homepage candidate preserves RangeClarity doctrine, exact offer truth, access truth, visual safety, and current-vs-future honesty on desktop, 430px, and 390px.

## Review surfaces

- Hero headline/subheadline/proof line.
- Hero chart/filter/verdict visual and all text embedded in it.
- 10-chart scan, including its zero-CLEAR state.
- Verdict fields and phase/chase vocabulary.
- SKIP / WATCH / CLEAR cards and colors.
- Beta Access Pack/current artifacts.
- Manual access pipeline.
- Private Beta Desk imagery/copy.
- Free Preview/Standard/Extended cards and CTAs.
- Roadmap/concept rail.
- Trust/doctrine band, FAQ, final CTA, footer.
- Alt text, aria labels, image filenames, metadata used by the candidate.
- Mobile truncation or layout changes that alter meaning.

## Controlling offer truth

Use the exact matrix in `MASTER_SPRINT_SPEC.md`. Treat any price, entitlement, access timing, Free Preview, or Extended-depth drift as a blocker.

## Automatic blockers

- Any state implies action, direction, probability, recommendation, or future outcome.
- CLEAR is paired with green, an upward move, celebration, reward motion, or a positive subsequent chart path.
- WATCH appears to mean preparation for action.
- SKIP appears to predict that price cannot move.
- `7 / 2 / 1` lacks an in-component illustrative label or no zero-CLEAR condition is present.
- Sample/hero visuals show what happened after the review state.
- Free Preview appears to include live TradingView or invite-only indicator access, checkout, trial, or Desk.
- Standard or Extended entitlements differ from approved truth.
- Access appears immediate/automatic or the manual 24–48-hour beta timing is materially hidden.
- A public Discord link, active-community proof, member count, market channel, or chat testimonial appears.
- A future concept appears live, included, dated, or promised.
- Any profit, outcome, win-rate, performance, accuracy, backtest, or fake social-proof claim appears.
- Teal/cyan identity, green/red state semantics, FVG/OB vocabulary, or `Resolved` for CLEAR appears.

## Required grep

Run the AGENTS.md banned-string grep exactly:

```powershell
rg -n "7.Day Free Access|7_day_free_access|Pro.Beta|\$19\b|\$39\b|\$29.mo|\$49.mo|instant.access|free.TradingView.access|pending_manual_tradingview_invite" app lib components tests
```

Also scan candidate public copy for action/outcome/community/future-risk terms. Classify every meaningful hit as:

- public blocker;
- public warning;
- acceptable rejection language;
- internal/admin only;
- gated legacy;
- safe operational usage;
- test guard/comment/token.

Do not “fix” grep results.

## Allowed output

Create only:

`reports/landing-lab-parallel/FINAL_COMPLIANCE_REVIEW.md`

## Report format

1. Repo lock.
2. Files/surfaces reviewed.
3. Executive verdict.
4. Blockers with exact location/evidence.
5. Warnings with exact location/evidence.
6. Visual-implication review.
7. Offer and access-truth table.
8. Current/future table.
9. Grep classification.
10. Exact safe rewrite or visual correction for each finding.
11. Items explicitly safe.
12. Re-review scope after fixes.
13. PASS / WARN / BLOCKED.

PASS requires zero blocker. This is doctrine/product-claims review, not legal advice.

