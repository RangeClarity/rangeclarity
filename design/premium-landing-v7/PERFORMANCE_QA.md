# PERFORMANCE QA — premium-landing-v7

Evidence: `next build` (Next 15.5, exit 0).

- Route `/designs/premium-landing-v7`: **○ Static** (prerendered), route JS **10.2 kB**,
  **First Load JS 113 kB** (shared baseline 102 kB). Lean for a fully interactive page.
- No external requests at runtime: fonts self-hosted via next/font (no Google fetch); no CDN;
  no analytics dependency added (rcTrack no-ops without window.va).
- CLS-safe: scanner/lens/pricing use fixed-height rows and reserved layout; motion is
  transform/opacity only. No layout-shifting late content.
- Motion perf: scroll handler is rAF-throttled with a passive listener; no state update per raw
  scroll event; IntersectionObserver for one-shot triggers.
- Reduced-motion: animations disabled, final state rendered.

Lighthouse targets (Perf 90+, A11y 95+, BP 95+, SEO 95+, CLS <0.1): the static build + lean
bundle strongly indicate a pass, but per §7 these MUST be measured on the hosted Vercel Preview.
That measurement is pending Preview creation (see HOSTED_PREVIEW_QA.md).
