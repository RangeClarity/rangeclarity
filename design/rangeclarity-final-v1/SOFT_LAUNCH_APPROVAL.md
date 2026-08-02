# SOFT_LAUNCH_APPROVAL — consolidated decision

**DECISION: READY_FOR_SOFT_LAUNCH_APPROVAL**

| Item | Value |
|---|---|
| Repo / branch | github.com/RangeClarity/rangeclarity · redesign/homepage-mockup-1to1 |
| Final SHA | (commit created after this doc — see git log; supersedes 3f38eda with analytics+UTM+disclosure+launch docs) |
| Production baseline | landing-mobile-cta-polish @ 7ca7815 (Vercel rollback candidate dpl_75vDAuA7…) |
| Preview | https://rangeclarity-git-redesign-homep-3a6c34-dean7lich-7347s-projects.vercel.app · READY · serves 3f38eda (Mode B verified server-side); refreshes on next push |
| Commercial mode | MODE B "beta" — one-time $29.90 Core / $49.90 Extended, hosted LS links (unmodified), manual TradingView access 24-48h, no trial/monthly/cancel/login claims |
| Provider status | manual provider active; lemonsqueezy stub unimplemented; graceful 503 path verified |
| Real vs demo | FINAL_OFFER_AND_ENTITLEMENT_LOCK.md (demo fully disclosed; SOON tags on planned) |
| Analytics | first-party, double env-gated, off by default; 24-event taxonomy; validated server+client; ANALYTICS_IMPLEMENTATION_FINAL.md |
| UTM | capture→persist→event context→/beta handoff verified; UTM_AND_ATTRIBUTION_SYSTEM.md |
| Launch assets | proof pack, 7-day + 30-day content (176 items), acquisition, onboarding, funnel docs — all doctrine-checked |
| Gates @ final state | lint ✓ typecheck ✓ prod build ✓ desktop e2e 32/32 ✓ interactions 16/16 ✓ axe AA 0/0 ✓ responsive 7 widths ✓ banned-strings/claim/Mode-B greps ✓ console clean ✓ |
| Known limitations | WebKit e2e founder-machine only · purchase-level attribution manual (no LS webhook) · sandbox cannot browser-test *.vercel.app directly (connector-verified instead) |

**Smallest founder-action list:**
1. `git pull && git push origin redesign/homepage-mockup-1to1` from your machine after
   fetching the bundle — refreshes the preview with analytics + final docs (~2 min).
2. Eyeball the preview alias on desktop + phone; run the smoke checklist below (~5 min).
3. (Optional) Vercel → Settings → Env Vars (Preview): NEXT_PUBLIC_RC_ANALYTICS_ENABLED=true,
   RC_EVENTS_ENABLED=true → redeploy → watch rc-event lines in Runtime Logs.
4. (Optional) `npx playwright install webkit && npm run test:e2e` locally.
5. Record proof-pack captures per PRODUCT_PROOF_PACK_FINAL.md when ready to post.
6. Production go: promote the branch deployment in Vercel (founder-gated; instructions in
   RELEASE_CANDIDATE.md) · Rollback: Instant Rollback to dpl_75vDAuA7… or one-line
   app/page.tsx revert.

**Smoke checklist (preview):** hero + CTA → /beta Core preselected · 3 rows update chart/
lens · sort, filter, currency · walkthrough open/Esc · pricing CTAs + Free Preview ·
Member Access · FAQ · phone: menu, 10 rows, no sideways scroll · console clean.

Protected actions untouched: no merge, no production deploy, no payment/pricing/email/
database changes, no publishing, no outreach, no ad spend.
