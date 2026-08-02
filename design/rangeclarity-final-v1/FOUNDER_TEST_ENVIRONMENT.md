# FOUNDER_TEST_ENVIRONMENT — open and exercise everything

## URLs (Preview — rebuilds automatically each time you push this branch)
- Stable branch preview: https://rangeclarity-git-redesign-homep-3a6c34-dean7lich-7347s-projects.vercel.app
- Same site, key routes: `/` · `/beta?plan=beta_29` · `/beta?plan=pro_beta_49` ·
  `/beta/free-access` · `/beta/tradingview-access` · `/tradingview-setup` · `/beta/faq` ·
  `/beta/feedback` · `/terms` · `/privacy`
- Production (untouched): rangeclarity.com

## To put THIS sprint's repairs on the preview
Fetch the delivered bundle, then:
`git pull` (you already have e1fc848) → apply `test-env.patch` OR fetch the bundle ref →
`git push origin redesign/homepage-mockup-1to1` → Vercel rebuilds the alias (~2 min).

## Manual test script (~10 minutes)
1. Homepage: click 3 scan rows · sort by Verdict twice · filter out SKIP · change
   currency to EUR · Share (copies URL) · Export (downloads JSON) · Re-scan ·
   Watch 45-Second Demo (Esc closes) · every nav anchor.
2. Pricing: Core CTA → lands on /beta with Standard preselected; back button; Pro CTA.
3. Beta intake: submit with YOUR email + a real TradingView username →
   confirm the saved/handoff state renders. (On Preview, emails only send if
   RESEND_API_KEY is set for the Preview env — otherwise dry-run.)
4. Duplicate submit with the same email → "already registered" path renders (expected).
5. Open /beta/tradingview-access, /tradingview-setup, /beta/faq, /beta/feedback.
6. Phone: repeat 1–2; menu, all 10 rows, no sideways scroll.
7. Optional analytics: set NEXT_PUBLIC_RC_ANALYTICS_ENABLED=true + RC_EVENTS_ENABLED=true
   (Preview env) → redeploy → click around → see `rc-event` lines in Vercel Runtime Logs.
8. Checkout handoff sanity (NO purchase): the post-signup state surfaces the hosted
   Lemon Squeezy link for paid plans — verify it opens the LS checkout page, then close.

## This sprint's repairs (on top of e1fc848)
- Funnel typography bridge: /beta/* and /tradingview-setup now load the same
  Space Grotesk / Inter / JetBrains Mono system as the homepage via a purely additive
  layout (`app/beta/layout.tsx` + `fontBridge.module.css`) — no funnel template edited;
  delete those files to revert.
- `public/favicon.ico` added (generated from the fox seal) — kills the site-wide
  /favicon.ico 404 probe.
- Route census 16/16 → 200, zero console errors, zero horizontal overflow.
- Customer journey re-exercised end-to-end post-repair: fresh-signup path (zero errors,
  LS link surfaced) AND duplicate-email path (graceful "spot saved" state). e2e 32/32.
