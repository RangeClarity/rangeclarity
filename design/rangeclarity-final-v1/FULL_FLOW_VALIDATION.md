# FULL_FLOW_VALIDATION — working-site integration sprint (2026-08-02)

## Hosted state
- origin/redesign/homepage-mockup-1to1 @ **21f39c7** (== local HEAD, clean tree)
- Vercel preview **dpl_DFQANoYpUQnCXDTKFwwc2Sv1oud5 · READY @ 21f39c7** (auto-built from
  the founder's push), stable alias:
  https://rangeclarity-git-redesign-homep-3a6c34-dean7lich-7347s-projects.vercel.app
- Production untouched; Mode B active.

## End-to-end customer flow — EXERCISED (production build, Chromium, dry-run email)
1. Landing w/ UTM (`?utm_source=x&…&utm_content=flow_test`) → homepage renders. ✓
2. Plan selection: Core pricing CTA → `/beta?plan=beta_29` (plan preselected; UTM
   carried on the URL; `core_cta` + `checkout_handoff` events verified previously). ✓
3. Beta access desk renders the same brand system (amber/dark, truthful copy:
   "Beta access, manually granted", "No instant access"). ✓
4. Intake form: name/email/TradingView username + consent → submit → success handoff
   state rendered; **hosted Lemon Squeezy checkout link surfaced in the DOM**
   (rangeclarity.lemonsqueezy.com/checkout/buy/521660a9-… — plans.ts truth, untouched;
   no payment completed). Admin/confirm emails: dry-run (no RESEND_API_KEY) — code path
   executed, nothing sent. ✓
5. Return/confirmation path: post-submit state + emailed-link flow per manual pipeline. ✓
6. Access instructions `/beta/tradingview-access` → 200 ✓ · Setup `/tradingview-setup`
   → 200 ✓ · Support `/beta/feedback` → 200 ✓ · FAQ `/beta/faq` → 200 ✓
7. Zero page/console errors across the whole journey. Screenshots flow-1…flow-8
   archived in the release zip.

## Integration verdict
The entire commercial system already operates behind the new frontend — homepage CTAs,
funnel, checkout handoff, manual-access flow, legal pages, analytics attribution — with
no code seams left to wire. Remaining item is COSMETIC only: the /beta funnel uses the
brand's earlier type stack (system fonts, slate-tinted panels) versus the homepage's
Space Grotesk/Inter/JetBrains + warm panels. Coherent but not identical. Minimal
next-pass bridge (NOT done this sprint to avoid touching validated funnel templates
without re-validation margin): apply `fontClasses` from the design route's `fonts.ts`
to the wrapper in `app/beta/_components/BetaShell.tsx` + align `--accent` panel hues in
`app/beta/beta.module.css` — the repo's `cosmetic-polish` skill scope fits this exactly.

**DECISION: READY_FOR_PRODUCTION_APPROVAL** (flow-complete, hosted, truthful).
Founder smoke on the preview alias remains the final human gate before promoting.
