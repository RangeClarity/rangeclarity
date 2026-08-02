# BETA_ACQUISITION_FINAL (2026-08-02)

Owner: Dean (solo founder). Status: **DRAFTS ONLY — nothing sends, no real users are
contacted from this document.** All names, handles and rows below are fictional
placeholders. The only live transactional email code is `lib/notifyAdminEmail.ts`
(admin notification + requester acknowledgment on /beta intake submit); every other
message here is sent manually by Dean, if and when he chooses.

## Copy doctrine (applies to every asset in this file)
- RangeClarity is a premium, invite-only TradingView **chart-triage indicator**.
- Verdicts are **CLEAR / WATCH / SKIP** — nothing else.
- The **weakest structural lens caps the read**: one weak lens caps the whole verdict.
- NEVER: scores, signals, predictions, entries/exits, win rates, profit claims,
  "edge", "beat the market", urgency countdowns, fake scarcity.
- Commercial truth: one-time Founder Beta — **Core $29.90 (`beta_29`)** /
  **Extended $49.90 (`pro_beta_49`)** — hosted Lemon Squeezy checkout reached from
  `rangeclarity.com/beta?plan=beta_29` or `?plan=pro_beta_49`. No subscription, no
  trial, no auto-fulfilment. TradingView access is granted **manually by Dean after
  payment confirmation + review (24–48h)**. Free path `/beta/free-access` = preview
  notes + sample Report Cards, **no TradingView access**.
- Naming note: `plans.ts` labels `beta_29` "Standard Beta"; copy below says "Core
  Beta" per current offer naming. [FOUNDER DECISION: reconcile label before real sends.]

## UTM conventions
`utm_source={platform}` (x | linkedin | reddit | email | dm) ·
`utm_medium` (social | community | email | dm) ·
`utm_campaign=founder_beta_launch` · `utm_content={asset id}`.

Asset ids used below: `dm_founder_01`, `x_recruit_01`, `li_recruit_01`,
`reddit_value_01`, `email_invite_01`.

Example link:
`https://rangeclarity.com/?utm_source=x&utm_medium=social&utm_campaign=founder_beta_launch&utm_content=x_recruit_01`

---

## 1. Targets

| Phase | Cohort | Count | How recruited | Purpose |
|---|---|---|---|---|
| 0 | Calibration users | 10 | 1:1 founder DM/email only, hand-picked | Stress-test intake → payment → manual invite → onboarding; calibrate copy and the 24–48h SLA. Same paid path as everyone (no free TradingView access exists). `/beta/free-access` may be used to warm them up first. |
| 1 | First paying beta users | 20 | X, LinkedIn, Reddit, email + referrals | First 20 paid beta users beyond calibration; validate the funnel at small scale. |

Cap intake honestly: Dean is solo and every invite is manual. If confirmation +
review + invite exceeds ~30 min/user/day, pause outreach before pausing quality.

---

## 2. Ideal-user criteria

| Criterion | What it looks like | How to verify |
|---|---|---|
| Active TradingView user | Has an account they actually chart on, knows how indicators are added | TradingView username resolves at `tradingview.com/u/{username}/`; application Q6 |
| Reviews a watchlist regularly | Runs through a list of symbols at least weekly, ideally most days | Application Q1–Q2 |
| Structure-first mindset | Talks about ranges, levels, location, context — not indicators-as-oracles | Application Q3–Q4 |
| Gives feedback | Willing to send blunt notes or take a 20-min call in week 1 | Application Q7; prior behavior in DMs |
| Comfortable with the deal | Understands one-time payment, manual 24–48h invite, beta roughness | Restated in welcome message; no objection |

## 3. Disqualification criteria (polite pass, no exceptions)

| Red flag | Signal in their words | Action |
|---|---|---|
| Signal-seeker | "Does it tell me when to buy/sell?", "what's the win rate?", "alerts to enter?" | Decline. RangeClarity issues no signals — only CLEAR / WATCH / SKIP triage. |
| Guarantee-seeker | "Will this make me profitable?", asks for performance/profit proof | Decline. No predictions, no profit claims, ever. |
| No TradingView account | Can't or won't provide a working TradingView username | Decline (invite-only script cannot be delivered). Offer `/beta/free-access`. |
| No watchlist habit | Trades off tips/feeds, doesn't review charts | Soft decline — nothing to triage. |
| Refund-risk mismatch | Wants a subscription trial, auto-everything, instant access | Decline honestly: manual beta, 24–48h, one-time purchase. |

Decline copy (reusable): "Honest answer: RangeClarity won't give you that. It's
chart triage — CLEAR / WATCH / SKIP on structure, and the weakest lens caps the
read. No signals, no predictions. I'd rather tell you now than take your money.
If you want to see how it reads charts anyway, the free sample Report Cards are at
rangeclarity.com/beta/free-access."

---

## 4. Outreach assets

### 4.1 Founder DM template (X/anywhere) — `dm_founder_01`
> Hi {name} — Dean here. I've followed your watchlist threads for a while.
>
> I built RangeClarity, an invite-only TradingView indicator that triages charts:
> each one gets CLEAR, WATCH or SKIP based on structure, and the weakest lens caps
> the read. No signals, no predictions — it just tells you which charts deserve
> your attention today.
>
> I'm taking a small founder beta: one-time $29.90 (Core) or $49.90 (Extended),
> and I add your TradingView username by hand within 24–48h of payment.
>
> You review a watchlist regularly and say what you think — that's exactly who I
> want in it. Zero pressure: if you'd rather look first, sample Report Cards are
> free at rangeclarity.com/beta/free-access?utm_source=x&utm_medium=dm&utm_campaign=founder_beta_launch&utm_content=dm_founder_01
>
> Either way, thanks for the good charts. — Dean

### 4.2 X recruitment post — @GetRangeClarity — `x_recruit_01`
> Most watchlist sessions die the same way: 40 tabs, no decision.
>
> I built RangeClarity for that exact moment. It's a TradingView indicator that
> triages each chart — CLEAR / WATCH / SKIP — on structure alone. The weakest
> lens caps the read, so one weak lens caps the whole verdict.
>
> No signals. No predictions. It protects your attention; it doesn't promise outcomes.
>
> Founder beta is open: one-time $29.90 / $49.90, invite-only script, I add each
> TradingView username myself within 24–48h.
>
> Sample Report Cards (free, no TradingView needed):
> rangeclarity.com/beta/free-access?utm_source=x&utm_medium=social&utm_campaign=founder_beta_launch&utm_content=x_recruit_01

### 4.3 LinkedIn recruitment post — `li_recruit_01`
> I spent months watching myself lose evenings to watchlists — re-reading the same
> 30 charts and deciding nothing.
>
> So I built RangeClarity: a TradingView indicator that does chart triage. Every
> chart on your list gets one verdict — CLEAR, WATCH or SKIP — read purely from
> structure. The design rule I refuse to break: the weakest structural lens caps
> the read. A chart that looks great in three lenses and broken in one is capped by
> the broken one.
>
> What it is not: signals, predictions, or profit promises. It decides which
> charts deserve attention. You still do the thinking.
>
> I'm opening a small founder beta — one-time $29.90 (Core) or $49.90 (Extended),
> invite-only script, and I grant every TradingView access manually within 24–48h.
> I'm looking for people who review a watchlist regularly and will tell me plainly
> what's wrong with the product.
>
> Free sample Report Cards (no TradingView required):
> rangeclarity.com/beta/free-access?utm_source=linkedin&utm_medium=social&utm_campaign=founder_beta_launch&utm_content=li_recruit_01

### 4.4 Reddit / community post — `reddit_value_01`
Mod-safe rules: read subreddit self-promo rules first; disclose founder status in
the first line; lead with the method, not the product; link only if rules allow
(otherwise "link in profile" or on request); never DM first; answer every comment.

> **Title:** How I stopped burning evenings on watchlist reviews: triage every
> chart to CLEAR / WATCH / SKIP before doing any real analysis
>
> **Body:** Founder disclosure up front: I built a tool around this method, link
> at the end per sub rules — the method works with zero tools.
>
> My problem was never analysis, it was allocation. 30 charts, equal attention,
> no verdicts. What fixed it was forced triage: every chart gets exactly one of
> three verdicts before any deeper look.
>
> - **SKIP** — structure is broken or unreadable. Closed. No second look today.
> - **WATCH** — structure is forming but incomplete. On the bench, not on the field.
> - **CLEAR** — structure is readable end-to-end. Only these earn real attention.
>
> The rule that made it honest: judge a fixed set of structural lenses and let the
> **weakest lens cap the read**. No averaging. One broken lens caps the chart. Most
> sessions produce zero CLEARs — that's a valid outcome, and it's the point:
> most charts don't deserve your evening.
>
> This gives no entries, no predictions, and won't make anyone profitable — it
> rations attention, nothing more.
>
> I packaged this as an invite-only TradingView indicator (RangeClarity, paid
> founder beta, every invite added by hand). If mods allow: free sample Report
> Cards at rangeclarity.com/beta/free-access?utm_source=reddit&utm_medium=community&utm_campaign=founder_beta_launch&utm_content=reddit_value_01
> — happy to answer anything about the method either way.

### 4.5 Email invitation (to an existing, consenting contact) — `email_invite_01`
> **Subject:** Founder beta: chart triage on TradingView (CLEAR / WATCH / SKIP)
>
> Hi {name},
>
> Dean here. You once told me your watchlist reviews take longer than they should —
> this is me finally doing something about mine.
>
> RangeClarity is an invite-only TradingView indicator that triages charts. Each
> chart gets one verdict — CLEAR, WATCH or SKIP — read from structure, and the
> weakest lens caps the read. It gives no signals and predicts nothing; it decides
> which charts deserve your attention.
>
> The founder beta is a one-time purchase: Core $29.90 or Extended $49.90. After
> payment I review and add your TradingView username by hand — access lands within
> 24–48h. No subscription, no trial, nothing recurring.
>
> Look first if you prefer — sample Report Cards are free:
> rangeclarity.com/beta/free-access?utm_source=email&utm_medium=email&utm_campaign=founder_beta_launch&utm_content=email_invite_01
>
> If it's a fit: rangeclarity.com/beta?utm_source=email&utm_medium=email&utm_campaign=founder_beta_launch&utm_content=email_invite_01
>
> No pressure either way — a plain "not for me" is a perfectly good reply.
>
> — Dean · @GetRangeClarity

---

## 5. Application questions (asked by reply after intake — the /beta form stays
minimal: name, email, TradingView username, market focus)

1. How often do you review a TradingView watchlist? (most days / few times a week / weekly / rarely)
2. Roughly how many symbols are on the list you review most?
3. Walk me through your last watchlist session — how did you decide which charts got real attention?
4. When you read a chart, what role does structure (ranges, levels, location) play versus indicators?
5. In one sentence: what do you hope RangeClarity does for you? *(calibration question — screens for signal-seeking)*
6. Have you used an invite-only TradingView script before? What's your exact TradingView username?
7. How do you prefer to give feedback — short async notes, a 20-min call, or both?
8. Anything that would make this beta a bad fit for you right now (time, expectations, markets)?

## 6. Qualification checklist (score before inviting to pay)

- [ ] TradingView username provided AND profile resolves at `tradingview.com/u/{username}/`
- [ ] Reviews a watchlist at least weekly (Q1)
- [ ] Watchlist ≥ 5 symbols (Q2) — enough to triage
- [ ] Describes decisions in structural terms, not oracle terms (Q3–Q4)
- [ ] Q5 answer contains NO signal/guarantee expectation (hard gate — decline if it does)
- [ ] Willing to give week-1 feedback (Q7)
- [ ] Accepts one-time payment + manual 24–48h invite, no trial (restate; no objection)
- [ ] No disqualifier from section 3

Rule: any hard gate fails → polite decline + `/beta/free-access` link. All pass →
interview invite (calibration cohort) or direct welcome + `/beta?plan=…` link (Phase 1).

## 7. Interview invitation (calibration cohort, optional for Phase 1)
> Thanks {name} — your answers are exactly what I'm looking for. Before anything
> else: fancy a 20-minute call this week? I want to watch how you run a watchlist
> session and hear where triage would help or annoy you. No demo theatre, no
> selling — you talk, I take notes. Two slots that work for me: {slot A} / {slot B},
> or name your own. If calls aren't your thing, written answers are just as welcome. — Dean

## 8. Welcome message (after qualification; before/with payment link)
> Welcome to the RangeClarity founder beta, {name}.
>
> The deal, in plain terms: one-time payment (Core $29.90 or Extended $49.90) at
> rangeclarity.com/beta?plan=beta_29 (or ?plan=pro_beta_49) → hosted Lemon Squeezy
> checkout. After payment I personally confirm it and add your TradingView
> username ({tv_username}) to the invite-only script — that takes 24–48h because
> it's genuinely me doing it. Then the setup steps are at
> rangeclarity.com/beta/tradingview-access.
>
> What you're getting: chart triage. CLEAR / WATCH / SKIP, weakest lens caps the
> read. What you're not getting: signals, predictions, or promises about outcomes.
> If that ever stops being clear in the product, that's exactly the feedback I need.
>
> Reply to this message any time — you're talking to the person who built it. — Dean

## 9. Day-1 feedback prompt (sent manually after access confirmed working)
> Quick one, {name} — no essay needed:
> 1. Did install go smoothly, or where did it fight you?
> 2. First three charts: what verdicts did you get, and did any verdict surprise you?
> 3. Was it obvious WHY the weakest lens capped each read — or did you have to guess?
> A one-line answer per question is plenty. — Dean

## 10. Day-7 feedback prompt
> One week in, {name}. Five short ones:
> 1. How many watchlist sessions did you actually run with it?
> 2. Has SKIP saved you time yet — or do you find yourself overriding it?
> 3. Is WATCH earning its place, or is it a fence-sitting verdict?
> 4. What's the single most confusing thing in the product right now?
> 5. If I removed RangeClarity tomorrow, what — if anything — would you miss?
> Blunt beats polite. — Dean

## 11. Testimonial request (genuine-only; never incentivized)
> {name} — you mentioned {their specific real observation}. Would you be willing
> to let me quote that (or a version you write) publicly, with your name or handle?
>
> Ground rules, so this stays honest: only say it if it's true for you; nothing
> in exchange — no discount, no perk, no expectation; you approve the exact final
> wording and placement; you can withdraw it any time; and it can't contain
> performance or profit claims, because the product makes none. "It's fine but X
> annoys me" is a quote I'd happily run. Totally fine to pass. — Dean

## 12. Referral request
> No machinery behind this, just an ask: do you know ONE person who reviews a
> TradingView watchlist regularly and would give me the same blunt feedback you
> do? If yes, intro us or send them rangeclarity.com/beta — mention your name so
> I know where they came from. If nobody fits, genuinely don't force it: a wrong-fit
> user costs us both more than an empty seat. — Dean

## 13. Exit survey (churned, refunded, or gone quiet after decline-to-continue)
> Sorry to see you step out, {name} — this takes 2 minutes and shapes what I fix:
> 1. What did you hope RangeClarity would do that it didn't?
> 2. Which verdict (CLEAR / WATCH / SKIP) least matched your own read of charts?
> 3. Was the manual 24–48h access wait acceptable, annoying, or a dealbreaker?
> 4. Was the one-time price fair for what you got? (too low / fair / too high)
> 5. What would need to change for you to try it again?
> 6. Anything you'd say to warn or reassure the next beta user?
> Thanks for having given it a real look. — Dean

---

## 14. CRM schema

Recommended tool: **a simple Google Sheet first** — one row per lead, one tab for
leads, one tab for a daily ops log. At 30 leads this is faster than any CRM. Only
graduate to Notion/Airtable when rows exceed ~50 or two people need it (they don't:
Dean is solo). Keep column names exactly as below so manual-log analytics events
(see SOFT_LAUNCH_FUNNEL_FINAL.md) map 1:1.

| lead ID | source | platform | contact | TradingView user | watchlist size | acquisition asset | UTM | contact date | response | qualified | plan | paid | access delivered | installed | activated | feedback | testimonial | referral | status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| RC-L-001 | founder DM | x | @pat_example (fictional) | pat_charts_x | 24 | dm_founder_01 | x / dm / founder_beta_launch / dm_founder_01 | 2026-08-04 | replied 2026-08-05, keen | YES | pro_beta_49 | YES 2026-08-06 | YES 2026-08-07 | YES 2026-08-07 | YES 2026-08-09 | day1 + day7 received | asked, pending | 1 intro sent | activated |
| RC-L-002 | community post | reddit | u/range_example (fictional) | (not yet provided) | ~60 | reddit_value_01 | reddit / community / founder_beta_launch / reddit_value_01 | 2026-08-05 | no reply yet | PENDING | — | NO | NO | NO | NO | — | — | — | contacted |

Field notes:
- **lead ID**: `RC-L-###`, never reused. **UTM**: store as `source/medium/campaign/content`.
- **qualified**: YES / NO / PENDING (checklist §6). **plan**: `beta_29` | `pro_beta_49` | —.
- **paid / access delivered / installed / activated**: YES + date, else NO (these are
  the manual-log funnel events; activation definition lives in ONBOARDING_ACTIVATION_FINAL.md).
- **status** vocabulary: cold → contacted → applied → qualified → invited → paid →
  access_delivered → installed → activated → advocate | declined | disqualified | exited.
- Both example rows are fictional placeholders. Do not contact real users from this file.
