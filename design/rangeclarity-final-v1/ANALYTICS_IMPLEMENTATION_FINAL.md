# ANALYTICS_IMPLEMENTATION_FINAL
Architecture: first-party, storage-free, env-gated. Client `track()` in lib/analytics.ts
(extends — does not replace — the pre-existing rcTrack; funnel events
signup_started/completed etc. now mirror into the same sink) → sendBeacon POST
/api/track → app/api/track/route.ts validates against a fixed event whitelist +
sanitized context whitelist and writes one `rc-event {...}` line to stdout (Vercel
runtime logs / drains). No DB, no cookies, no third parties, no checkout/email impact.
Gates: NEXT_PUBLIC_RC_ANALYTICS_ENABLED ("true" enables client emit; build-time) and
RC_EVENTS_ENABLED ("true" enables server logging; runtime). Both unset by default →
double no-op; endpoint always returns 204.
Taxonomy (24 events): page_view, hero_primary_cta, hero_demo_open, hero_demo_complete,
product_demo_row_select, product_demo_tab_change, product_demo_filter,
product_demo_sort, currency_change, share_demo, export_demo, rescan_demo, pricing_view,
core_cta, extended_cta, beta_page_view*, checkout_handoff, faq_open,
member_access_click + legacy funnel five (*beta_page_view emits via rcTrack path when
/beta adopts it — /beta code untouched this sprint; checkout_handoff at click time
already carries plan + UTM).
Payload schema: {e, p{≤12 safe keys}, ctx{path, landing, mode, vp, sid, ref?, utm_*}, t}.
Privacy: no PII fields possible (server drops unknown keys + unsafe values, 2KB cap);
sid = per-tab sessionStorage UUID (dies with tab — approved); demo row fixture ids are
static marketing values (approved, not user behavioral data — the ticker list is our
fixed demo content). Failure behavior: every layer try/catch → silent; malformed input
dropped with 204.
Validation: server smoke (valid event logged; non-whitelisted event + PII payload
dropped; disabled mode drops all) ✓ · client smoke on analytics-enabled build:
page_view/hero_demo_open/core_cta/checkout_handoff logged, 4/4 with UTM context, /beta
href rewritten with UTM ✓ · default build ships disabled ✓.
Preview enablement: set both env vars =true for Preview env in Vercel → redeploy →
events appear in Runtime Logs. Provider path: replace the console sink inside
/api/track (contract stable) — no client changes needed. No Meta/Google tags added.
