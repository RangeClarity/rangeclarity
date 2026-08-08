# INTERACTION SPEC — premium-landing-v7

## Watchlist scanner (hero)
- Single `progress` (0..1) drives the whole reveal. Derived from scroll: `progress =
  clamp(scrollY / min(0.7*vh, 560))`. Native scroll only — no hijack, no sticky trap.
- First-view nudge: a one-time eased auto-advance to ~0.28 (first ~3 rows evaluate) for an
  immediate wow; scroll overrides it. Reverse-scroll reverses the scan.
- States: 1 Waiting (neutral) → 2 Scanning (row gets a state after the line passes; counts live)
  → 3 Filtered (SKIP softened, CLEAR emphasized, "10 charts → 3 deserve a closer look.") →
  4 Explain (row click expands Current State / Weakest Lens / What Changed / Next Condition).
- Daily/Weekly toggle recomputes verdicts at current progress.
- rAF-throttled, passive listeners, transforms/opacity only. Fixed row heights → no CLS.
- prefers-reduced-motion → progress forced to 1 (final state), no animation, fully usable.

## Other interactions
- Header: sticky, gains border on scroll; mobile hamburger menu (closes on link).
- One-chart analysis: Daily/Weekly toggle swaps chart + State/Weakest Lens/What Changed/Next Condition.
- FAQ accordion: single-open, aria-expanded/controls.
- All CTAs preserve UTM and fire a no-PII rcTrack event.
