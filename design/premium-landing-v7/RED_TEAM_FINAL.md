# RED TEAM FINAL — premium-landing-v7

Adversarial review against §14 Phase-8 risks. Findings + dispositions.

| Risk | Finding | Disposition |
|---|---|---|
| Generic SaaS look | Warm-light editorial system, serif display, single-accent | PASS |
| Fake product risk | Demo labeled "illustrative chart data"; "runs inside TradingView" repeated | PASS |
| Unsupported claims | No score/prediction/trade language; grep-clean of banned phrases | PASS |
| Product-demo confused with purchased product | Explicit disclaimers on hero, proof, one-chart, final | PASS |
| Pricing ambiguity | Real tiers from plans.ts; one-time; LemonSqueezy + manual-grant note | PASS |
| CTA mismatch | All CTAs → real /beta with correct plan; UTM preserved | PASS (verified) |
| Scanner feels like a fake widget | Reveals on scroll with per-row reasoning; not a static graphic | PASS |
| Motion jank / hijack / trap | rAF+passive, native scroll, no sticky trap, reduced-motion | PASS |
| **A11y contrast** | eyebrow teal, WATCH badge, ink-faint, button below AA | **FIXED** — all text ≥4.5 |
| Mobile collapse | single-column reflow verified 390 | PASS |
| Later sections generic | Consistent tokens/rhythm across all 8 sections | PASS |
| Beta flow looks like another site | Landing links into existing /beta; handoff preserved (not restyled here) | ACCEPTED (own scope) |
| Legal/support broken | privacy/terms/setup/faq/feedback verified present | PASS |
| UTM lost | preserved end-to-end (verified) | PASS |
| Analytics leaks PII | rcTrack fixed event names + low-cardinality props only | PASS |
| RC Score reintroduced | removed from ported FAQ copy | PASS |

Open (external, not code defects): hosted Vercel Preview + real Lighthouse (creds/founder);
production-branch provenance confirmation before merge. See PRODUCTION_APPROVAL.md.
