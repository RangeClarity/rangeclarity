# ANALYTICS_VALIDATION
The repository contains NO analytics/event layer (verified by grep across app/lib/
components; privacy posture "No Data Selling"). Nothing was enabled. Hook points are in
place as inert `data-analytics` attributes: `hero_primary_cta`, `hero_demo_cta`,
`pricing_cta_beta_29`, `pricing_cta_pro_beta_49`; demo controls are role/label-stable
selectors (share/export/rescan/tabs/filter/currency). Recommended event map (when a
provider is chosen): demo_open, demo_complete, pricing_view (IntersectionObserver),
checkout_handoff (beta intake submit), faq_toggle, filter_use, export_use. No PII in any
proposed payload. Env vars required today: none.
