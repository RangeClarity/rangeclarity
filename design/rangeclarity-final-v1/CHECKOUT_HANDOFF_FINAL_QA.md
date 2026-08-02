# CHECKOUT_HANDOFF_FINAL_QA (no real payment submitted)
Core CTA → /beta?plan=beta_29 · Extended CTA → /beta?plan=pro_beta_49 — verified by e2e
(plan preselected on the access desk) and hosted HTML href check. UTM persists onto the
handoff URL (verified: /beta?plan=beta_29&utm_source=x&…). checkout_handoff event fires
at click with plan id. /beta flow (untouched, frozen): intake POST /api/beta-signup →
paid plans marked payment_pending → hosted LS buy-link surfaced
(0f5fcd29… / 5a6c5b6a… — unmodified) → manual confirmation → manual TradingView invite.
Broken-provider behavior: /api/beta-checkout returns a graceful 503 message ("spot is
saved — a founder will reach out") — verified in code; lemonsqueezy provider stub throws
ProviderNotConfiguredError internally only. Success/cancel paths: manual-first design;
no automated success URL exists (documented limitation; founder confirms by email).
Mobile handoff + browser back verified in e2e/interaction sweeps. Plan copy consistent:
one-time beta on homepage — /beta desk shows the same $29.90/$49.90 truth (its own copy
was validated by beta.e2e "true pricing" spec).
