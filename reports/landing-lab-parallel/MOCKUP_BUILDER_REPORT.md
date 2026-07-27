# RangeClarity Mockup Builder Report

## 1. Repo lock

**Result: PASS**

- Working directory: `C:\Users\USER\Claude\Projects\RangeClarity`
- Git top level: `C:/Users/USER/Claude/Projects/RangeClarity`
- Branch: `landing-mobile-cta-polish`
- Lock result: expected root and branch matched before any file edit.
- Existing dirty tree: recorded and treated as founder-owned. The baseline included modified/deleted runtime files under `app/**` and `lib/payments/**`, plus many untracked documents, reports, assets, prompts, and test artifacts. None was edited, staged, cleaned, reset, hidden, or otherwise changed by this pass.

Baseline commit history:

```text
7ca7815 web: add beta desk and polish clarity gate storytelling
0804871 docs: add release agent prompt infrastructure
c6331c4 test: add release e2e coverage
3f149ab web: launch clarity gate beta funnel
e0c4204 pine: add RC-1 beta triage indicator with diagnostics
```

No commit, push, stage, unstage, merge, deployment, package install, or checkout operation was performed.

## 2. Files created

Responsive source:

- `output/landing-lab-parallel/mockups/pain-gate.html`
- `output/landing-lab-parallel/mockups/scan-discipline.html`
- `output/landing-lab-parallel/mockups/reasoned-product.html`
- `output/landing-lab-parallel/mockups/styles.css`
- `output/landing-lab-parallel/mockups/shared-sections.js`

Screenshot evidence:

- `output/landing-lab-parallel/mockup-screenshots/pain-gate-1440-full.png`
- `output/landing-lab-parallel/mockup-screenshots/pain-gate-1440-first-viewport.png`
- `output/landing-lab-parallel/mockup-screenshots/pain-gate-430-full.png`
- `output/landing-lab-parallel/mockup-screenshots/pain-gate-430-first-viewport.png`
- `output/landing-lab-parallel/mockup-screenshots/pain-gate-390-full.png`
- `output/landing-lab-parallel/mockup-screenshots/pain-gate-390-first-viewport.png`
- `output/landing-lab-parallel/mockup-screenshots/scan-discipline-1440-full.png`
- `output/landing-lab-parallel/mockup-screenshots/scan-discipline-1440-first-viewport.png`
- `output/landing-lab-parallel/mockup-screenshots/scan-discipline-430-full.png`
- `output/landing-lab-parallel/mockup-screenshots/scan-discipline-430-first-viewport.png`
- `output/landing-lab-parallel/mockup-screenshots/scan-discipline-390-full.png`
- `output/landing-lab-parallel/mockup-screenshots/scan-discipline-390-first-viewport.png`
- `output/landing-lab-parallel/mockup-screenshots/reasoned-product-1440-full.png`
- `output/landing-lab-parallel/mockup-screenshots/reasoned-product-1440-first-viewport.png`
- `output/landing-lab-parallel/mockup-screenshots/reasoned-product-430-full.png`
- `output/landing-lab-parallel/mockup-screenshots/reasoned-product-430-first-viewport.png`
- `output/landing-lab-parallel/mockup-screenshots/reasoned-product-390-full.png`
- `output/landing-lab-parallel/mockup-screenshots/reasoned-product-390-first-viewport.png`

Report:

- `reports/landing-lab-parallel/MOCKUP_BUILDER_REPORT.md`

## 3. Variant summaries

### Variant 1 — Pain Gate

The first viewport uses the required 42/58 pain-to-proof hierarchy: compact pain/category copy on the left and a large noisy-chart → amber filter core → WATCH verdict on the right. The WATCH reason is the intelligence payoff: `Participation unresolved`, neutral structural context, and `Instruction: None` are visible together.

The remaining sequence is scan refusal, reasoned Report Card, state meanings, current Beta Access Pack, manual handoff, access paths, roadmap, trust boundary, FAQ, and final CTA.

Primary comparison risk: the pain headline can feel generic if separated from the proof object. The visual is therefore the largest object in the desktop viewport and the result/reason remains visible in the 390px and 430px first-view captures.

### Variant 2 — Scan Discipline

The first viewport is centered on the illustrative ten-chart review. `SKIP × 7 / WATCH × 2 / CLEAR × 1`, `ILLUSTRATIVE SESSION — not an expected frequency`, and the equally visible `ZERO CLEAR — VALID SESSION` panel are all in the hero. A sample attached reason and `Instruction: None` sit inside the same board.

The sequence then bridges to noisy-chart/filter/verdict proof, followed by Report Card, state meanings, current pack, access paths, manual handoff, roadmap, trust boundary, FAQ, and final CTA.

Primary comparison risk: `7 / 2 / 1` may still be remembered more strongly than the disclosure. The disclosure is embedded in the component at every width and the zero-CLEAR alternate is not hidden behind interaction.

### Variant 3 — Reasoned Product

The first viewport gives the Report Card the most visual weight. WATCH, `Participation unresolved`, neutral phase/chase context, and `Instruction: None` are visible without a glossary. The Beta Access Pack preview sits immediately below the hero card, and the full current pack is the first lower-page section.

The remaining sequence is current pack, illustrative scan, state meanings, manual handoff, access paths, noisy-chart/filter proof, roadmap, trust boundary, FAQ, and final CTA.

Primary comparison risk: a polished Report Card can be mistaken for a separate live web dashboard. It is labeled `Illustrative product view — attention context only`, the hero explicitly identifies a TradingView clarity layer, and the roadmap screens are visibly lower contrast and marked as concepts.

No winner was selected in this pass.

## 4. Viewport evidence

Capture sizes:

| Evidence type | Viewport |
|---|---:|
| Desktop first viewport | 1440 × 1000 |
| Desktop full page | 1440px wide; 9560–10598px rendered height |
| 430 mobile first viewport | 430 × 932 |
| 430 mobile full page | 430px wide; 12345–12866px rendered height |
| 390 mobile first viewport | 390 × 844 |
| 390 mobile full page | 390px wide; 12455–12904px rendered height |

All 18 requested PNGs exist at the widths encoded in their filenames. Visual inspection covered all desktop and mobile first views plus all three desktop full-page sequences. Programmatic browser checks covered all three pages at all three viewport sizes.

Browser evidence:

- `document.documentElement.scrollWidth` equaled the viewport width at 1440px, 430px, and 390px for all variants.
- No horizontal overflow occurred at 390px or 430px.
- Both hero CTA paths were fully inside every first viewport.
- The reason text was visible in the Pain Gate and Reasoned Product mobile first views.
- The distribution, zero-CLEAR alternate, sample reason, and instruction boundary were visible in the Scan Discipline mobile first views.
- No page-level JavaScript or console errors occurred.

## 5. Shared truth checklist

- [x] Same product category: TradingView clarity layer / attention filter.
- [x] Same attention states and meanings: SKIP / WATCH / CLEAR.
- [x] WATCH is not framed as a forming opportunity or preparation to act.
- [x] CLEAR is rare, non-celebratory, and not an instruction or outcome cue.
- [x] SKIP is not framed as a forecast that price cannot move.
- [x] High-risk visuals include `Illustrative product view — attention context only` or the equivalent in-component attention-only label.
- [x] Hero verdicts include `Instruction: None` or `Attention state. Not an instruction.`
- [x] The `7 / 2 / 1` scan is labeled `ILLUSTRATIVE SESSION — not an expected frequency`.
- [x] A zero-CLEAR session is equally visible and never interaction-gated.
- [x] Same CTA pair: `Get Beta Access` / `See Free Preview`.
- [x] Same optional filter link where used.
- [x] Exact access-path prices: $0 / $29.90 / $49.90, with no monthly suffix.
- [x] Free Preview includes product updates, preview notes, limited/sample Report Card previews, and lead capture only; it explicitly excludes live TradingView access, invite-only indicator access, checkout, trial, and the Desk.
- [x] Standard is the complete paid path: TradingView beta access after confirmation/manual review, setup guide, Beta Access Pack, 10-Chart Attention Journal, state orientation, and Private Beta Desk after review.
- [x] Extended adds exactly the approved calibration/service depth: Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes.
- [x] Extended explicitly has no different product logic, market access, personalized market analysis, or outcome advantage.
- [x] Paid checkout is identified as Lemon Squeezy hosted.
- [x] Manual TradingView access timing is exact: after payment confirmation and review, typically within 24–48 hours during beta.
- [x] Private Beta Desk is paid-only, manually invited, Discord-backed, and has no public invite or community-proof theater.
- [x] Current paid beta appears before the roadmap in all three variants.
- [x] Milestone 1 alone says `AVAILABLE IN PAID BETA`.
- [x] Every future screen says `CONCEPT — NOT INCLUDED IN CURRENT PAID BETA`; scope and timing may change.
- [x] Required visual shapes are present: noisy chart context, filter core, verdict card, scan grid, Report Card, Beta Access Pack, manual rail, and roadmap rail.
- [x] No later price bars, direction arrows, entries, exits, targets, stops, P&L, outcome badges, rankings, ticker-like examples, testimonials, member counts, online dots, or fake market channels are shown.
- [x] No teal/cyan identity, green/red state semantics, neon styling, metallic wealth cues, or glow above 8px is used.
- [x] Geometric CSS fox-glyph identity is used; the retired illustrated fox badge is not used.

## 6. Validation and banned-string classification

- `npm run lint`: PASS.
- `npm run typecheck`: PASS.
- `node --check output/landing-lab-parallel/mockups/shared-sections.js`: PASS.
- Application build: not run, as explicitly prohibited for this static mockup pass.
- End-to-end suite: not run, as explicitly prohibited for this static mockup pass.
- No dependencies were installed or changed.

Mockup banned-string grep: **no hits**.

Existing runtime/test hits from the required repo grep were read-only and pre-existing:

- `tests/e2e/utils.ts`: acceptable test comments and banned-pattern definitions.
- `app/beta/page.tsx`: acceptable rejection language around immediate access; the nearby copy states that access is manually reviewed and the FAQ answers no.
- `app/designs/range-command-v2/data.ts`: retired seven-day wording in a legacy design route; production design routes are gated/404 unless internal pages are enabled.
- High-thirties price hits in legacy chart mockups: acceptable market-value tokens, not obsolete beta-tier pricing. Most are under legacy design routes; the `range-command-premium` hit is also a chart scale value rather than an offer price.

Mockup high-risk-term grep found no `Resolved`, FVG/OB, coming-soon, most-popular, win-rate/profit, entry/exit, P&L, member-count/online, or green/red/teal/cyan wording. Signal/target/prediction, public-invite, and financial-advice hits are rejection language only.

## 7. Known visual/compliance risks

1. Scan Discipline's fixed `One earns attention` headline can still bias memory toward CLEAR. The equally prominent zero-CLEAR panel and explicit frequency disclaimer are the mitigation; reviewer scoring should still test this.
2. Reasoned Product intentionally resembles a premium reason card. The illustrative label and TradingView category sentence reduce, but cannot entirely remove, the chance that a reviewer reads it as a separate current web dashboard.
3. The complete mobile pages are long because every hierarchy includes the full shared truth and FAQ. The first two sections remain proof-led; the full-page captures should be used for sequence review, not three-second testing.
4. Scan Discipline and Reasoned Product use one local shared JavaScript asset for repeated sections. They open without a server or external dependency in a normal JavaScript-enabled browser; disabling JavaScript would hide their lower shared sections.

None of these is a doctrine or offer-truth blocker in the delivered mockups.

## 8. Capture limitation

**None.** The existing local Playwright package and installed Chromium were used to render `file://` sources. No package, lockfile, runtime file, or environment file was changed. Captures are deterministic static renders with no network-loaded imagery or fonts.

## 9. Runtime confirmation

No `app/**`, Pine, payment, API, store, email, checkout URL, package, lockfile, env, test, sitemap, robots, or production configuration file was edited. The homepage was not replaced or modified. All writes stayed inside the three explicitly allowed paths.

## 10. Verdict

**PASS** — Three visually distinct, factually identical, responsive non-runtime mockups and all 18 requested captures are present. Lint, typecheck, static script syntax, browser rendering, CTA visibility, and 390px/430px overflow checks pass. Remaining risks are hierarchy-interpretation questions for founder/AntiGravity review, not implementation or compliance blockers.
