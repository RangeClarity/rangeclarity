# ONBOARDING_ACTIVATION_FINAL (2026-08-02)

Owner: Dean (solo founder). Status: **DRAFTS ONLY — nothing in this file sends for
real.** The only live email code is `lib/notifyAdminEmail.ts` (fires on /beta intake
submit: admin notification to Dean + requester acknowledgment). Lemon Squeezy sends
its own hosted-checkout order receipt. Every other email/message below is a draft
Dean sends manually, if and when he chooses. No login, no member dashboard exists —
the only post-purchase page is the `/beta/tradingview-access` instructions page.

Legend — every step is marked **[automated]** (fires without Dean),
**[manual-founder]** (Dean does it by hand) or **[customer]** (the user does it),
plus expected time.

Doctrine: verdicts are CLEAR / WATCH / SKIP only; the weakest structural lens caps
the read; no scores, signals, predictions or profit claims anywhere in onboarding.

---

## 1. Activation definition (checklist)

A beta user is **ACTIVATED** only when ALL boxes are ticked, in order:

- [ ] 1. **Purchase done** — Lemon Squeezy order confirmed for `beta_29` or `pro_beta_49` — [customer] ~3 min
- [ ] 2. **TradingView access delivered** — Dean added the username to the invite-only script + sent access email — [manual-founder] SLA 24–48h from payment confirmation
- [ ] 3. **Indicator installed** — RangeClarity added to a chart from Indicators → Invite-only scripts — [customer] ~5 min
- [ ] 4. **3 charts reviewed** — first-three-charts walkthrough (§6) completed — [customer] ~15 min
- [ ] 5. **CLEAR / WATCH / SKIP understood** — user can restate all three verdicts in their own words (day-1 reply Q2/Q3 as evidence) — [customer] within walkthrough
- [ ] 6. **Weakest lens understood** — user can name which lens capped at least one read — [customer] within walkthrough
- [ ] 7. **Attention Journal action done** — one journal line written: which chart earned/lost attention and which lens capped it — [customer] ~2 min
- [ ] 8. **Feedback prompt reached** — day-1 feedback prompt sent and seen (reply not required for the box, but chased once) — [manual-founder] ~2 min

Evidence lives in the CRM sheet (`installed`, `activated`, `feedback` columns —
schema in BETA_ACQUISITION_FINAL.md §14). Target: activation within 7 days of payment.

---

## 2. Purchase confirmation copy — [automated: Lemon Squeezy receipt] + [manual-founder: personal note, ~3 min/user] — DRAFT, does not send

Lemon Squeezy's hosted receipt is the only automatic purchase email. This personal
note is sent manually by Dean the same day he sees the order:

> **Subject:** Got your RangeClarity order — here's exactly what happens next
>
> {name} — Dean here. Your one-time Founder Beta payment ({Core $29.90 / Extended
> $49.90}) came through. Thank you — genuinely.
>
> What happens next, honestly: I confirm the payment and review your details
> myself, then add your TradingView username ({tv_username}) to the invite-only
> script **by hand**. That takes **24–48 hours** — there's no robot, just me.
>
> You'll get one more email from me when access is live, with setup steps. The
> instructions page is rangeclarity.com/beta/tradingview-access if you want to
> read ahead. Nothing recurring was started: one payment, done.
>
> If your TradingView username above is wrong, reply NOW and save us both a day. — Dean

## 3. Access-granted email — [manual-founder, ~3 min/user] — DRAFT, does not send

> **Subject:** Your RangeClarity access is live on TradingView
>
> {name} — done. I've added **{tv_username}** to the RangeClarity invite-only
> script. TradingView usually shows you a notification too.
>
> Setup (5 minutes, full version at rangeclarity.com/beta/tradingview-access):
> 1. Open any chart on TradingView (logged in as {tv_username}).
> 2. Indicators → **Invite-only scripts** tab → RangeClarity → add to chart.
> 3. Use standard candles on a clean layout for your first session.
>
> Then do the **first three charts** exercise from the setup page — it takes 15
> minutes and it's where CLEAR / WATCH / SKIP and the weakest-lens rule click.
> Fair warning: your first session may contain zero CLEARs. That's not a bug —
> most charts don't deserve your attention, and saying so is the product's job.
>
> Anything broken or confusing: reply to this email, it comes straight to me. — Dean

## 4. Manual TradingView activation SOP (founder runbook) — [manual-founder, ~10 min/user; run at fixed slots 09:00 + 18:00]

1. **Spot the payment** — [manual-founder, ~2 min] No webhook exists. Open the Lemon
   Squeezy dashboard → Orders at both daily slots (LS's own order-notification
   emails to Dean's inbox are the backstop). Note order ID, email, product ($29.90
   Core = `beta_29`, $49.90 Extended = `pro_beta_49`).
2. **Match order → intake row** — [manual-founder, ~2 min] Find the /beta intake
   submission (admin notification from `lib/notifyAdminEmail.ts`) with the same
   email. Pull name, TradingView username, market focus into the CRM row; set
   `paid = YES + date`. If no intake row matches the order email → support template
   S4 flow (§10): ask which email/username they submitted.
3. **Review** — [manual-founder, ~1 min] Sanity-check against the qualification
   checklist (BETA_ACQUISITION_FINAL.md §6). This is the "payment confirmation +
   review" step users were promised — it is allowed to take up to 48h.
4. **Verify the TradingView username BEFORE granting** — [manual-founder, ~2 min]
   Pitfalls, in order of frequency:
   - **Display name ≠ username.** People paste their pretty display name. Only the
     handle in `tradingview.com/u/{username}/` works.
   - Pasted junk: leading `@`, trailing spaces, zero-width characters from mobile.
   - Confusable characters: `l/I/1`, `O/0`, `_`/`-`.
   - Profile URL 404s → do NOT guess. Send support template S2 and stop.
   - Brand-new/empty profile that doesn't match the person you spoke to → confirm
     by reply before granting (invite-only access is the entire product).
5. **Grant access** — [manual-founder, ~2 min] TradingView (logged in as author) →
   open the published RangeClarity script page → **Manage access** (author-only
   button) → the **"Invite-only script access"** screen → *Add user* → type the
   exact username → wait for it to resolve in the autocomplete dropdown (if it
   doesn't resolve, the username is wrong — back to step 4) → Add.
6. **Verify** — [manual-founder, ~1 min] Username now appears in the access list.
   Screenshot into the ops log if anything was odd.
7. **Log + notify** — [manual-founder, ~3 min] CRM: `access delivered = YES + date`
   (manual-log event `ml_access_delivered`). Send the access-granted email (§3).
8. **SLA guard** — any order older than 36h without access: do it now, and say so
   plainly in the email if it ran late.

## 5. Setup guide outline (`/beta/tradingview-access` page) — [customer, ~10 min to follow]

1. What you bought (one-time Founder Beta; access added manually by Dean) — expectation reset up top
2. Confirm the invite (TradingView notification / access email)
3. Install: chart → Indicators → **Invite-only scripts** tab → RangeClarity → add
4. Recommended first setup: standard candles, one clean chart, your normal timeframe
5. Reading the Report Card: CLEAR / WATCH / SKIP — what each verdict commits you to
6. The weakest-lens rule: why one weak lens caps the whole read (no averaging)
7. The Attention Journal action: one line per session — where attention went and which lens capped it
8. The first-three-charts exercise (§6)
9. Troubleshooting (§7) + support: reply to any email from Dean (Beta Desk)
10. What this product will never do: signals, predictions, profit claims

## 6. First-three-charts walkthrough — [customer, ~15 min] — DRAFT copy for the setup page

> **Chart 1 — pick a chart you'd normally scroll past.** Something choppy,
> overlapping, mid-nowhere. Run RangeClarity. Expected: **SKIP**. Read WHY: find
> the weakest lens on the Report Card — that lens capped the read, no matter what
> the other lenses looked like. Lesson: **SKIP is the product working**, not the
> product failing. Close the chart. Feel what that saves.
>
> **Chart 2 — pick the chart you keep coming back to.** The one you've re-opened
> five times this week. Common result: **WATCH** — structure is forming but
> incomplete, and one lens is still holding it back. Name that lens out loud.
> Lesson: WATCH means "on the bench" — it earns a look next session, not an hour
> tonight.
>
> **Chart 3 — take the next chart on your watchlist, no cherry-picking.** Whatever
> verdict appears is the honest one. If your first session ends with **zero
> CLEARs, that is a valid, successful session** — CLEAR is rare by design, because
> most charts most days don't deserve your attention. The tool's job is to protect
> attention, not to manufacture opportunities.
>
> **Close the loop:** write one Attention Journal line — "Chart X {earned|lost} my
> attention because {weakest lens}." That single line is the habit the whole
> product exists to build.

## 7. Troubleshooting — [customer self-serve; escalation manual-founder]

| Symptom | Likely cause | Fix | Owner / time |
|---|---|---|---|
| "I got no invite / can't add the script" | Wrong TradingView username on the intake form, or logged into a different account | Check which account you're logged into; confirm your handle at `tradingview.com/u/…`; reply with the correct one — Dean re-grants by hand | [customer 2 min → manual-founder ~10 min, same 24–48h lane] |
| "I can't find the invite-only script" | Looking in the public library search | Indicators dialog → **Invite-only scripts** tab (not the search box); must be logged in as the invited username; refresh the page after a fresh grant | [customer, 2 min] |
| "My chart looks different from the guide" | Non-standard chart type (Heikin Ashi, Renko), unusual scale, or a pile of other overlays | Switch to standard candles, default scale, and a clean layout for first reads — structure lenses assume a real price chart | [customer, 2 min] |
| Verdict seems "wrong" | Expecting a signal rather than triage | Re-read §6: the weakest lens caps the read; SKIP/WATCH are outcomes, not errors. Still looks off? Send Dean the symbol + timeframe — real calibration feedback | [customer → manual-founder reply, ~10 min] |

## 8. Lifecycle emails — ALL [manual-founder send, ~2 min each] — DRAFTS, nothing sends

### 8.1 Day-1 email (day after access delivered)
> **Subject:** Your first RangeClarity session — one honest question
>
> {name} — did the install behave? If not, reply with what fought you and I'll fix
> it today. If yes: run the first-three-charts exercise if you haven't
> (rangeclarity.com/beta/tradingview-access). Then tell me one thing: **which lens
> capped your most surprising verdict?** If you can answer that, the product is
> teaching you what it should. If you can't, that's a defect — mine, not yours. — Dean

### 8.2 Day-3 email
> **Subject:** The weakest-lens rule, and why zero CLEARs is fine
>
> {name} — quick calibration note. RangeClarity never averages: the **weakest
> structural lens caps the whole read**. Three strong lenses + one broken one =
> capped verdict. That's deliberate — attention spent on a chart with one broken
> lens is attention wasted.
>
> Which is why a session of SKIPs and WATCHes with **zero CLEARs is a valid
> session**. You paid for fewer charts deserving your evening, not more.
>
> One ask: have you written an Attention Journal line yet? One sentence per
> session — which chart earned or lost attention, and which lens decided it.
> Reply with your first line if you're willing; I read every one. — Dean

### 8.3 Day-7 email
> **Subject:** One week of triage — 5 short questions
>
> {name} — a week in. The five questions are in the next message (day-7 feedback
> prompt) and take 3 minutes; blunt beats polite. Also, where things go from here:
> I ship fixes from beta feedback continuously, and Calibration Library + Weekly
> Clarity Brief are marked SOON on the site — they land when they're real, and
> your feedback shapes them. Nothing recurring is billed to you either way: your
> purchase was one-time. — Dean

*(Day-1/day-7 feedback question sets live in BETA_ACQUISITION_FINAL.md §9–10;
testimonial/referral asks in §11–12 there. Send order: feedback → testimonial →
referral — never all in one message.)*

### 8.4 Inactive-user follow-up (no install ~5–7 days after access delivered)
> **Subject:** No guilt — want me to hold your RangeClarity setup?
>
> {name} — I can see I added {tv_username} a few days ago but haven't heard
> anything land. Zero guilt, life happens — the invite doesn't expire and nothing
> is billing in the background.
>
> Two honest offers: (1) reply "stuck" and I'll walk you through install
> personally — it's 5 minutes; (2) reply "later" and I'll leave you alone until
> you ping me. If it turned out not to be for you at all, say that too — that's
> useful, and we'll sort it out fairly. — Dean

## 9. Feedback / testimonial / referral prompts — [manual-founder, ~2 min each] — DRAFTS

- **Feedback prompt (activation gate 8):** send BETA_ACQUISITION_FINAL.md §9 (day-1)
  and §10 (day-7) verbatim; log receipt in CRM `feedback` column.
- **Testimonial prompt:** only after a user volunteers a genuinely positive or
  useful line; use §11 (genuine-only rules: no incentives, user approves final
  wording, no performance/profit claims, withdrawable). Log in `testimonial`.
- **Referral prompt:** only after activation + at least one feedback reply; use
  §12 ("one person who fits", no machinery, no rewards implied). Log in `referral`.

## 10. Support reply templates — [manual-founder, ~5 min each] — DRAFTS

**S1 — "Where's my access?" (inside SLA)**
> {name} — fair question. Access is added by hand (by me) after payment
> confirmation and review, within 24–48h of your order — yours came in {when}, so
> it's inside that window and you're in the queue. You'll get the access email the
> moment {tv_username} is added. If 48h passes with nothing, shout — that's on me. — Dean

**S2 — Username mismatch**
> {name} — the TradingView username I have ({tv_username}) doesn't resolve at
> tradingview.com/u/{tv_username}/ so I stopped rather than guess — invite-only
> access has to go to exactly the right account. Can you send the handle from your
> own profile URL (tradingview.com/u/**this-part**/)? The moment it checks out
> I'll add it same day. — Dean

**S3 — "Where are the signals?" (expectation reset)**
> {name} — straight answer: there are none, and none are coming. RangeClarity is
> chart triage — CLEAR / WATCH / SKIP on structure, weakest lens caps the read. It
> decides which charts deserve your attention; it never tells you to buy or sell,
> and it makes no predictions or profit claims. If you bought it expecting
> signals, that's a miss I take seriously: reply and I'll make it right, including
> [FOUNDER DECISION: refund stance for one-time purchases]. If triage IS what you
> want, the first-three-charts exercise is where it proves itself. — Dean

**S4 — Receipt / order / payment question**
> {name} — your payment ran through Lemon Squeezy's hosted checkout, so the
> receipt came from them (search your inbox for "Lemon Squeezy", order {order_id}
> if you have it). It was a one-time charge — no subscription, no card kept on a
> recurring plan by me. If the order email differs from the email you used on the
> /beta form, tell me both and I'll match them by hand so your access isn't
> delayed. Anything about the charge itself I can chase with Lemon Squeezy for you. — Dean

---

## 11. Step ledger (what actually runs today)

| # | Step | Type | Expected time | Sends/fires today? |
|---|---|---|---|---|
| 1 | /beta intake acknowledgment + admin notification | automated (`lib/notifyAdminEmail.ts`) | instant | **YES — only live email code** |
| 2 | Lemon Squeezy checkout + receipt | automated (provider) | instant | YES (provider-side) |
| 3 | Payment spotting + order↔intake match | manual-founder | ~4 min/user, 2 slots/day | manual |
| 4 | Review + username verification | manual-founder | ~3 min/user | manual |
| 5 | TradingView invite-only grant | manual-founder | ~2 min/user (SLA 24–48h) | manual |
| 6 | Purchase-confirmation personal note | manual-founder | ~3 min | DRAFT — no |
| 7 | Access-granted email | manual-founder | ~3 min | DRAFT — no |
| 8 | Install + first three charts + journal line | customer | ~25 min total | n/a |
| 9 | Day-1 / day-3 / day-7 emails | manual-founder | ~2 min each | DRAFT — no |
| 10 | Inactive follow-up | manual-founder | ~2 min | DRAFT — no |
| 11 | Support replies S1–S4 | manual-founder | ~5 min each | DRAFT — no |
| 12 | Feedback / testimonial / referral prompts | manual-founder | ~2 min each | DRAFT — no |
| 13 | CRM logging (all manual-log events) | manual-founder | ~1 min/event | manual |

Solo-founder load at 20 users: ~30–40 min/day at the two fixed slots. If exceeded,
pause acquisition (BETA_ACQUISITION_FINAL.md §1) — never the SLA.
