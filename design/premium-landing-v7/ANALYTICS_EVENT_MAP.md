# ANALYTICS EVENT MAP — premium-landing-v7

Layer: `lib/analytics.ts` `rcTrack(event, props?)` — ported from the production/commercial
branch. Browser-safe wrapper: forwards to Vercel Web Analytics (`window.va`) if present,
otherwise a silent no-op. Never throws. No PII (no name/email/TradingView username/payment).
Only fixed event names + low-cardinality props (plan id, source, tf, verdict, index).

| Event | Fires when |
|---|---|
| page_view | route mounts (top sentinel in view) |
| hero_scan_start | scan progress first exceeds 0 |
| hero_scan_progress | each evaluated-row bucket change (prop: evaluated) |
| hero_scan_complete | scan reaches 100% (or reduced-motion final) |
| hero_row_select | a scanner row is opened (props: symbol, verdict) |
| timeframe_change | Daily/Weekly toggled (prop: tf) |
| hero_demo_cta | "See the filter work" clicked |
| hero_beta_cta | any "Get Beta Access" (prop: source) |
| product_proof_view | Proof section scrolled into view |
| full_analysis_interaction | one-chart Daily/Weekly toggled (props: tf, verdict) |
| pricing_view | Pricing section scrolled into view |
| core_cta / extended_cta / free_preview_click | pricing CTA clicks (prop: plan) |
| faq_open | an FAQ item expanded (prop: index) |

`checkout_handoff`, `beta_page_view`, `checkout_start/complete` remain reserved in the union
for the /beta + checkout pages (owned by the existing commercial flow), not this landing route.
