# FUNCTIONAL_FLOW_MAP — The Gate v1

Every interactive element on the homepage and where it really goes. No dead buttons,
no fake controls, no misleading live indicators.

## Commercial paths (unchanged infrastructure)

| Element | Destination | Backing system |
|---|---|---|
| Header CTA / Hero primary CTA "Get Beta Access" | `/beta?plan=beta_29` | Existing signup desk → `/api/beta-signup` → Lemon Squeezy hosted checkout (`lib/payments/plans.ts`, untouched) |
| Pricing Standard "Get Beta Access" | `/beta?plan=beta_29` | same |
| Pricing Extended "Get Extended Beta" | `/beta?plan=pro_beta_49` | same |
| "See Free Preview" (pricing foot) | `/beta/free-access` | Free Preview lead capture (`/api/free-access`) |
| Header ghost "Member Access" | `/beta/tradingview-access` | Existing member access instructions page |

Payments: no live payment configuration, prices, or checkout URLs were modified.
`PAYMENT_PROVIDER` env behavior unchanged.

## Navigation

- THE GATE → `#gate` (demo panel) · HOW IT WORKS → `#how` · PRICING → `#pricing` ·
  FAQ → `#faq` — smooth in-page scroll, all verified.
- RESOURCES ▾ → How To Use `/beta/how-to-use` · TradingView Setup `/tradingview-setup` ·
  Beta FAQ `/beta/faq` · Disclaimer `/beta/disclaimer` · Feedback `/beta/feedback`.
  (The old `/indicator-guide` is env-gated internal on this branch → deliberately not linked.)
- Mobile: menu button (≤820px) → full nav + resources + CTA; Esc closes.
- Footer: Disclaimer/Terms/Privacy/FAQ/Feedback + X profile (new tab, noopener).

## Product demo (controlled example data — labelled)

| Control | Behavior |
|---|---|
| Scan rows (10) | Select chart → chart, phase, weakest lens update; aria-pressed + polite live region |
| Tabs SCAN / WATCHLIST / SETTINGS | Real tab panels: scan view · full session table · demo settings (motion, dense list, overlays) with `role="switch"` toggles |
| Star / frame / rows glyphs | Real toggles: example-star, trend channel, MA ribbon (aria-pressed) |
| Share | Copies page URL to clipboard, "Copied" feedback |
| Export | Downloads `rangeclarity-example-session.json` (labelled illustrative) |
| Re-scan Now | 0.9s scanning state → resets "Scanned just now" timestamp (ticks live) |
| "Demo Data" tag | Static honesty marker (replaces mockup's decorative USD selector) |
| Watch 45-Second Demo | Opens walkthrough dialog: 6 steps × 3.4s autoplay, dots seekable, Play/Pause, ←/→, Esc, backdrop click, focus restore; reduced-motion → no autoplay |

## Forms

The homepage itself hosts no forms (funnel forms live on `/beta*` routes, untouched —
validation verified passing in `tests/e2e/beta.e2e.ts`).

## Analytics

The repo has no analytics integration; none was added (no fake events). CTA elements
are stable and selectable (`role`-based) if analytics is introduced later.

## Error / loading states

- Re-scan renders a disabled "Scanning…" state.
- Clipboard failure is silently tolerated (no crash path).
- Export uses Blob URLs with revocation.
- All states verified in `qa interact` sweep: 14/14 PASS, zero console errors.
