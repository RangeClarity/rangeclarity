# SOFT_LAUNCH_FUNNEL_FINAL (2026-08-02)

Owner: Dean (solo founder). Scope: 20-user paid soft launch (after the 10-user
calibration cohort). Status: planning document — **no analytics provider is wired**
(pre-checkout event names below exist only as inert `data-analytics` hook points;
post-checkout events are manual-log rows in the CRM sheet). Nothing here sends or
tracks for real today. Commercial truth: one-time Founder Beta — Core $29.90
(`beta_29`) / Extended $49.90 (`pro_beta_49`) via hosted Lemon Squeezy checkout;
free path `/beta/free-access` (preview notes + sample Report Cards, NO TradingView
access); TradingView access granted manually by Dean after payment confirmation +
review (24–48h); no subscription, no trial, no webhook, no login — only the
`/beta/tradingview-access` instructions page.

Event vocabulary (fixed): `page_view`, `hero_primary_cta`, `hero_demo_open`,
`core_cta`, `extended_cta`, `beta_page_view`, `checkout_handoff`, plus manual-log
events `ml_payment_confirmed`, `ml_access_delivered`, `ml_install_confirmed`,
`ml_first_three_done`, `ml_activated`, `ml_feedback_received`,
`ml_testimonial_received`, `ml_referral_received`.
Mapping note: existing inert attributes `hero_demo_cta` → `hero_demo_open`,
`pricing_cta_beta_29` → `core_cta`, `pricing_cta_pro_beta_49` → `extended_cta`
(rename when a provider is wired).

## Funnel map

```
content (X @GetRangeClarity / LinkedIn / Reddit / DM / email, UTM-tagged)
  → homepage rangeclarity.com
    → interactive preview (on-page demo, labelled example data)
      → Get Beta Access (core_cta | extended_cta)
        → /beta intake (name, email, TradingView username, market focus)
          → hosted Lemon Squeezy checkout (beta_29 | pro_beta_49)
            → confirmation (LS receipt + founder note)
              → manual TradingView access (Dean, 24–48h)   ← fulfilment wall
                → setup (/beta/tradingview-access)
                  → first three charts (SKIP-likely / WATCH / whatever-it-is)
                    → activation (8-gate checklist)
                      → feedback (day-1 / day-7)
                        → testimonial (genuine-only)
                          → referral (one-person ask)
side door: /beta/free-access (preview notes + sample Report Cards, no TV access)
```

---

## Step 1 — Content
- **URL:** n/a (X, LinkedIn, Reddit, DMs, email — assets in BETA_ACQUISITION_FINAL.md §4, all links UTM-tagged `utm_campaign=founder_beta_launch`)
- **Owner:** manual-founder
- **User action:** reads post/DM, clicks a tagged link
- **System action:** none on RangeClarity's side; platform serves the post
- **Analytics event:** none at this step (UTM params ride into the landing `page_view`)
- **Manual dependency:** Dean writes, posts, and answers every comment/DM
- **Failure state:** no clicks / mod removal on Reddit → rework copy per BETA_ACQUISITION_FINAL doctrine, rotate channel
- **Support path:** n/a (public replies by Dean)
- **20-user target:** ≥300 UTM-tagged clicks across the launch window; ≥3 channels contributing ≥30 clicks each

## Step 2 — Homepage
- **URL:** https://rangeclarity.com/
- **Owner:** system (site)
- **User action:** reads hero, scrolls; clicks "Get Beta Access" or opens the demo
- **System action:** serves page; inert `data-analytics` hooks present
- **Analytics event:** `page_view` (with UTM), `hero_primary_cta`, `hero_demo_open`
- **Manual dependency:** none
- **Failure state:** bounce without any CTA/demo interaction → hero copy not landing; revisit against COMMERCIAL_TRUTH_AUDIT-approved claims only
- **Support path:** n/a
- **20-user target:** ≥300 `page_view`; ≥45% interact with demo or a CTA

## Step 3 — Interactive preview (demo)
- **URL:** https://rangeclarity.com/ (on-page demo section; labelled example data)
- **Owner:** system (site)
- **User action:** opens demo; tries verdict tabs, share/export/re-scan, filter, currency on sample Report Cards
- **System action:** runs DEMO_ONLY interactions on labelled example data (no live market claims)
- **Analytics event:** `hero_demo_open`
- **Manual dependency:** none
- **Failure state:** demo opened but user misreads it as live signals → copy must keep "example data / triage only" labels; no fix that adds predictive framing
- **Support path:** n/a
- **20-user target:** ≥35% of homepage sessions open the demo (≥105); ≥50% of eventual buyers touched the demo first

## Step 4 — Get Beta Access (pricing CTAs)
- **URL:** https://rangeclarity.com/ (pricing section) → `/beta?plan=beta_29` | `/beta?plan=pro_beta_49`
- **Owner:** system (site)
- **User action:** picks Core $29.90 or Extended $49.90; clicks CTA
- **System action:** routes to /beta with plan param preselected
- **Analytics event:** `core_cta` | `extended_cta`
- **Manual dependency:** none
- **Failure state:** lands on /beta without a plan param (direct link, stripped param) → intake still works, plan chosen on page; not an error
- **Support path:** n/a
- **20-user target:** ≥90 combined CTA clicks; Extended share ≥25% of clicks (pricing-mix signal)

## Step 5 — /beta intake
- **URL:** https://rangeclarity.com/beta (fields: name, email, TradingView username, market focus) · free side door: https://rangeclarity.com/beta/free-access (preview notes + sample Report Cards, NO TradingView access)
- **Owner:** system (site) + customer
- **User action:** fills the four fields, submits; free-path visitors read samples instead
- **System action:** stores signup; paid plans marked `payment_pending`; `lib/notifyAdminEmail.ts` fires admin notification (to Dean) + requester acknowledgment — **the only real automated emails**; presents the hosted Lemon Squeezy checkout link for the chosen plan
- **Analytics event:** `beta_page_view` on load; `checkout_handoff` on submit
- **Manual dependency:** none at submit time (Dean acts later)
- **Failure state:** wrong/unresolvable TradingView username entered → caught at SOP verification (ONBOARDING_ACTIVATION_FINAL.md §4.4), costs a day; typo'd email → acknowledgment bounces, order matching harder (support S4)
- **Support path:** reply to the acknowledgment email → Dean
- **20-user target:** ≥30 `checkout_handoff` submits; intake→handoff form completion ≥60%; ≥25 usernames that resolve on first check

## Step 6 — Hosted Lemon Squeezy checkout
- **URL:** `rangeclarity.lemonsqueezy.com/checkout/buy/0f5fcd29…` (Core) | `…/5a6c5b6a…` (Extended)
- **Owner:** Lemon Squeezy (provider)
- **User action:** pays once ($29.90 or $49.90); no account creation, no subscription
- **System action:** LS processes payment, sends its order receipt; **no webhook back to RangeClarity** — nothing on the site updates
- **Analytics event:** none (off-site; `checkout_handoff` was the last tracked moment)
- **Manual dependency:** none during checkout; everything after depends on Dean noticing the order
- **Failure state:** payment abandoned → user sits in CRM as `paid=NO` with a handoff logged; one polite manual nudge max, then leave alone. Order email ≠ intake email → matching fails, S4 template
- **20-user target:** 20 completed orders (handoff→paid ≈ 65–70%); abandoned-checkout follow-ups ≤1 per user
- **Support path:** LS receipt/billing issues → Dean chases with Lemon Squeezy (template S4)

## Step 7 — Confirmation
- **URL:** n/a (email: LS receipt automated; founder's personal confirmation note is a DRAFT, sent manually)
- **Owner:** Lemon Squeezy (receipt) + manual-founder (note + CRM)
- **User action:** reads receipt; corrects TradingView username now if wrong
- **System action:** none on RangeClarity's side (no webhook, no status page — there is no login/dashboard)
- **Analytics event:** manual-log `ml_payment_confirmed` (CRM `paid=YES+date` at Dean's twice-daily order check)
- **Manual dependency:** Dean polls LS dashboard at 09:00 + 18:00 slots and matches order↔intake by email
- **Failure state:** order sits unseen >12h (missed slot) → SLA clock burns; mitigation in bottleneck list
- **Support path:** template S1 ("where's my access") pre-empted by the confirmation note's 24–48h promise
- **20-user target:** 100% of orders logged `ml_payment_confirmed` within 12h of purchase

## Step 8 — Manual TradingView access
- **URL:** n/a (TradingView author tools: script page → Manage access → "Invite-only script access" screen)
- **Owner:** manual-founder (SOP: ONBOARDING_ACTIVATION_FINAL.md §4)
- **User action:** none (waits; ideally reads /beta/tradingview-access ahead)
- **System action:** none — the grant is a human action inside TradingView
- **Analytics event:** manual-log `ml_access_delivered` (CRM `access delivered=YES+date`)
- **Manual dependency:** ENTIRE step — payment confirmation + review + username verification + grant + access-granted email, all Dean
- **Failure state:** username doesn't resolve (display name, typo, pasted `@`) → template S2, grant blocked until fixed; SLA breach >48h → proactive apology in access email
- **Support path:** templates S1 (delay) and S2 (username), straight to Dean
- **20-user target:** 20/20 granted within 48h of `ml_payment_confirmed`; median ≤24h; ≤3 username bounces

## Step 9 — Setup
- **URL:** https://rangeclarity.com/beta/tradingview-access (only post-purchase page; no login exists)
- **Owner:** customer (page: system; escalations: manual-founder)
- **User action:** logged in as invited username → chart → Indicators → **Invite-only scripts** tab → add RangeClarity; standard candles, clean layout
- **System action:** serves the instructions page
- **Analytics event:** `page_view` (on /beta/tradingview-access); manual-log `ml_install_confirmed` (self-report via day-1 reply or support thread → CRM `installed=YES+date`)
- **Manual dependency:** install confirmation is self-reported — Dean asks in the day-1 email because no telemetry exists
- **Failure state:** can't find invite-only script / wrong account logged in / chart looks different (Heikin Ashi, Renko, cluttered layout) → troubleshooting table, ONBOARDING_ACTIVATION_FINAL.md §7
- **Support path:** reply to access-granted email → Dean; templates S1/S2 + troubleshooting
- **20-user target:** ≥18/20 installed (90%) within 72h of access delivered

## Step 10 — First three charts
- **URL:** https://rangeclarity.com/beta/tradingview-access (walkthrough section) + user's own TradingView charts
- **Owner:** customer
- **User action:** runs the exercise — Chart 1: a chart they'd normally scroll past (likely **SKIP**); Chart 2: the chart they keep re-opening (often **WATCH**, name the weakest lens); Chart 3: next chart on the list, no cherry-picking (**whatever it is**). Learns that a session with zero CLEARs is a valid session — the weakest lens caps every read
- **System action:** indicator renders Report Cards on the user's charts
- **Analytics event:** manual-log `ml_first_three_done` (from day-1 reply → CRM)
- **Manual dependency:** completion is only visible through the user's reply
- **Failure state:** user cherry-picks three "exciting" charts hunting for CLEAR → day-1/day-3 copy re-anchors: SKIP is the product working; no-CLEAR sessions are the point
- **Support path:** "verdict seems wrong" row in troubleshooting → symbol+timeframe to Dean as calibration feedback
- **20-user target:** ≥16/20 (80%) complete within 7 days of access

## Step 11 — Activation
- **URL:** n/a (state, not a page — 8-gate checklist in ONBOARDING_ACTIVATION_FINAL.md §1: purchase → access → install → 3 charts → verdicts understood → weakest lens understood → Attention Journal line written → feedback prompt reached)
- **Owner:** customer (gates 3–7) + manual-founder (gates 2, 8 + logging)
- **User action:** completes gates; writes one Attention Journal line
- **System action:** none (no dashboard; state lives in the CRM sheet)
- **Analytics event:** manual-log `ml_activated` (CRM `activated=YES+date` when all 8 boxes tick)
- **Manual dependency:** Dean judges gates 5–7 from the user's day-1 reply and marks the row
- **Failure state:** stall after install (no session run) → inactive-user follow-up (ONBOARDING_ACTIVATION_FINAL.md §8.4), guilt-free, max one nudge
- **Support path:** any reply-to-Dean thread
- **20-user target:** ≥14/20 activated (70%) within 7 days of access delivered

## Step 12 — Feedback
- **URL:** n/a (manual emails: day-1 + day-7 prompts, drafts in BETA_ACQUISITION_FINAL.md §9–10)
- **Owner:** manual-founder (send) + customer (reply)
- **User action:** answers day-1 (3 questions) and day-7 (5 questions) prompts
- **System action:** none — drafts only, nothing sends automatically
- **Analytics event:** manual-log `ml_feedback_received` (CRM `feedback` column)
- **Manual dependency:** Dean sends on schedule from the CRM date columns and reads every reply
- **Failure state:** silence → one chase inside the day-7 email; still silent → leave alone, mark row, weigh exit-survey later
- **Support path:** the feedback thread IS the support path
- **20-user target:** ≥12/20 (60%) return at least one substantive reply; ≥8 answer day-7

## Step 13 — Testimonial
- **URL:** n/a (manual ask, draft in BETA_ACQUISITION_FINAL.md §11 — genuine-only: no incentives, user approves exact wording, withdrawable, no performance/profit claims possible)
- **Owner:** manual-founder (ask) + customer (consent + wording)
- **User action:** approves or declines a quote they actually said/wrote
- **System action:** none
- **Analytics event:** manual-log `ml_testimonial_received` (CRM `testimonial`)
- **Manual dependency:** Dean only asks after a volunteered positive/useful line — never cold, never traded for anything
- **Failure state:** quote contains outcome/profit language → cannot run it; ask for a process-framed version or drop it
- **Support path:** n/a
- **20-user target:** ≥5/20 (25%) approved genuine quotes; 0 incentivized, 0 containing profit claims

## Step 14 — Referral
- **URL:** n/a (manual ask, draft in BETA_ACQUISITION_FINAL.md §12 — "one person who fits", no reward machinery)
- **Owner:** manual-founder (ask) + customer (intro)
- **User action:** intros ONE watchlist-running person, or passes freely
- **System action:** none (referral noted by name-drop at /beta intake or in the intro thread)
- **Analytics event:** manual-log `ml_referral_received` (CRM `referral`; new lead row with `source=referral`)
- **Manual dependency:** Dean tracks name-drops by hand — no referral codes exist
- **Failure state:** referred lead is a signal-seeker → normal disqualification path; never strain the referrer relationship over it
- **Support path:** n/a
- **20-user target:** ≥3/20 (15%) make one intro; ≥1 referred lead converts to paid

---

## Target funnel at a glance (20-user soft launch)

| Stage | Metric | Target |
|---|---|---|
| Content → homepage | UTM clicks / `page_view` | ≥300 |
| Demo engagement | `hero_demo_open` rate | ≥35% |
| Beta page | `beta_page_view` | ≥120 |
| Intake submits | `checkout_handoff` | ≥30 |
| Paid | `ml_payment_confirmed` | 20 |
| Access | `ml_access_delivered` ≤48h | 20/20 (median ≤24h) |
| Installed | `ml_install_confirmed` | ≥18 (90%) |
| First three charts | `ml_first_three_done` | ≥16 (80%) |
| Activated | `ml_activated` ≤7 days | ≥14 (70%) |
| Feedback | `ml_feedback_received` | ≥12 (60%) |
| Testimonials | `ml_testimonial_received` | ≥5 (genuine only) |
| Referrals | `ml_referral_received` | ≥3, ≥1 converting |

## Operational bottlenecks + mitigations

1. **Manual payment confirmation** (Dean polls the Lemon Squeezy dashboard; nothing
   updates on-site). *Mitigation:* two fixed daily slots (09:00 / 18:00) with LS
   order-notification emails to Dean's inbox as backstop; order↔intake matched by
   email within the slot; `ml_payment_confirmed` target = 100% logged ≤12h; the
   confirmation note promises 24–48h so the wait is expected, not a surprise.
2. **Manual TradingView invites** (every grant is a human action, SLA 24–48h).
   *Mitigation:* SOP in ONBOARDING_ACTIVATION_FINAL.md §4 run inside the same two
   slots; username pre-verified via `tradingview.com/u/{username}/` before granting;
   template S2 unblocks mismatches same-day; acquisition pauses (never the SLA) if
   founder load exceeds ~40 min/day.
3. **Solo support** (Dean is the only responder). *Mitigation:* single channel
   (email reply / Beta Desk); four canned templates S1–S4 cover ~90% of expected
   volume; public promise stays 24–48h so a 24h reply feels fast; cap at 20 users
   until median support time is known.
4. **No webhook** (Lemon Squeezy → site fulfilment gap; state can drift between LS,
   inbox, and sheet). *Mitigation:* the CRM sheet is the single source of truth;
   daily reconciliation — LS orders vs `paid` column vs `access delivered` column —
   at the evening slot; any unmatched order triggers template S4 immediately;
   revisit provider webhook only after soft launch proves the offer.
5. **Preview-only analytics** (pre-checkout events are inert `data-analytics`
   hooks; no provider wired; post-checkout is manual-log only). *Mitigation:*
   decisions in this launch run on three real numbers — UTM-tagged link clicks,
   Lemon Squeezy order count, and CRM manual-log columns; event names above are
   frozen now so wiring a privacy-light provider later changes nothing in copy or
   docs; do not block launch on analytics.
