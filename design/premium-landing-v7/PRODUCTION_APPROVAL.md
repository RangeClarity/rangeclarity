# PRODUCTION APPROVAL — premium-landing-v7

Branch: `feat/premium-landing-v7` (off `main` @ 3a3efb3). Production repos untouched.

## Completion gates
- Gate 1 First viewport — PASS (premium, understood in 5s, scroll invite, readable scanner, clear CTA)
- Gate 2 Motion — PASS (scroll-linked, reverse, no hijack/trap, reduced-motion, mobile)
- Gate 3 Product truth — PASS (CLEAR/WATCH/SKIP + Weakest Lens; demo illustrative; TradingView
  reconstruction; no unsupported web-product claim; no RC Score)
- Gate 4 Commercial flow — PASS (real pricing from source of truth; plan preselect; /beta 200;
  checkout handoff via LemonSqueezy; setup/support/legal; UTM; analytics — all verified)
- Gate 5 Full-page quality — PASS (one coherent system; no generic sections; premium type;
  mobile designed; **WCAG AA contrast**; static build / 113 kB First Load)
- Gate 6 Hosted preview — **NOT MET from this environment** (no hosted Vercel Preview)

## DECISION: NOT_READY_WITH_EXACT_BLOCKERS

The page is production-quality and fully verified on a LOCAL production server. It is not declared
READY only because of external, non-code blockers:

1. **Hosted Vercel Preview (Gate 6) cannot be created here** — origin is HTTPS with no credentials;
   `git push --dry-run` fails auth. Founder/CI must push `feat/premium-landing-v7` and open the Preview.
2. **Real Lighthouse (§7)** must be run on that Preview (local static build indicates pass).
3. **Production provenance** — live site renders the clarity-gate design, `main` renders fox-brand,
   and "prod ahead of repo" was previously recorded. Before merge, the founder must confirm the true
   deployed branch/SHA so this homepage lands on the real lineage.

No production deploy, protected-branch merge, pricing/payment/DB/email change was performed.
