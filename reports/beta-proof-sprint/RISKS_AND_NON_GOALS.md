# RangeClarity Beta Proof Sprint Risks And Non-Goals

## Major Risks

### 1. Signal Drift

Risk: users read SKIP / WATCH / CLEAR as instructions.

Mitigation:

- Repeat that states are attention states only.
- Put rejection language near examples.
- Never write "watch this chart" as a recommendation.

Failure condition:

- CLEAR appears to mean action.

### 2. Extended Beta Overpromise

Risk: $49.90 tier sounds like better market outcomes.

Mitigation:

- Frame Extended as calibration depth.
- Founder Calibration Notes are product notes only.
- Priority review applies to beta feedback, not market ideas.

Failure condition:

- Extended implies edge, speed, or performance.

### 3. Free Preview Confusion

Risk: free users expect live TradingView access.

Mitigation:

- State no live access, no invite-only indicator access, no checkout, no trial.
- Avoid "free access" wording in new deliverables.

Failure condition:

- A free user reasonably expects manual TradingView grant.

### 4. Beta Desk Becomes Trading Community

Risk: Discord becomes a place for market calls and trade ideas.

Mitigation:

- No public invite.
- Clear channel rules.
- Redirect action questions.
- Moderation log.

Failure condition:

- Users post "what should I do with this chart?" and get answers.

### 5. Manual Access Friction

Risk: founder misses a payment, username, invite, or setup email.

Mitigation:

- SOP and status log.
- Email templates.
- 48h feedback follow-up.

Failure condition:

- Paid user waits without status.

### 6. Content Sounds Generic

Risk: pack and X content feel like generic SaaS education.

Mitigation:

- Use the doctrine.
- Keep founder voice.
- Use concrete Report Card fields.
- Show the Journal.

Failure condition:

- User cannot describe what RangeClarity outputs.

### 7. Route Or Copy Regression

Risk: stale internal pages or old pricing leak.

Mitigation:

- Route census.
- Banned-string scan.
- Production QA.

Failure condition:

- Public route exposes old pricing, public Discord, or action language.

## Non-Goals

Do not build:

- Gmail login.
- OAuth.
- Full member portal.
- Auto Discord role sync.
- Public Discord invite.
- New Pine feature expansion.
- Signal logic.
- Screener.
- Portfolio tracker.
- News aggregation.
- Automated recommendations.
- Performance backtesting claims.
- Paid ads before offer proof.
- Major website redesign.
- New checkout provider.
- Payment automation.
- Discord bot automation.
- AI features.

## Founder Decision Points

Decide before launch:

- Is Private Beta Desk live on Day 3, or invitation-ready but not opened until first paid user?
- Does Extended include earlier product iteration notes as a PDF, markdown page, or private Desk post?
- Are sample Report Cards fictional labels or anonymized chart labels?
- Does the founder want to publish the beta almost ready post before or after production QA?
- Does the first paid cohort start with 1-3 handpicked users or open checkout?

## Defer List

Defer until after first paid beta feedback:

- Member portal.
- Automated account linking.
- Auto Discord roles.
- Larger sample library.
- Report Card Viewer implementation.
- Journal web app.
- Paid ads.
- Pine feature expansion.

