# RangeClarity Beta Proof Sprint QA And Launch Checklist

## Launch Gate

Final launch verdict must be one of:

- PASS: ready to launch or promote.
- WARN: safe to continue with founder decision.
- BLOCKED: must fix before launch.

## Repo And Release

- [ ] `pwd` is `C:\Users\USER\Claude\Projects\RangeClarity`.
- [ ] Branch is `landing-mobile-cta-polish`.
- [ ] `git status --short` reviewed.
- [ ] No Pine files staged for web/product packaging release.
- [ ] No package files staged unless explicitly approved.
- [ ] No env files staged.
- [ ] No generated artifacts staged.
- [ ] Commit scope split is explicit; no `git add -A`.

## Website And Funnel

- [ ] Homepage loads.
- [ ] Homepage answers "Does this chart deserve attention?"
- [ ] `/beta` loads.
- [ ] `/beta/free-access` loads.
- [ ] `/beta/faq` loads.
- [ ] `/tradingview-setup` loads.
- [ ] Mobile 390px first viewport reviewed.
- [ ] Mobile 430px reviewed.
- [ ] CTAs land on real pages/sections.
- [ ] No broken anchors.

## Offer Truth

- [ ] Free Preview is $0.
- [ ] Free Preview says preview/product updates/sample previews/beta availability only.
- [ ] Free Preview does not imply live TradingView access.
- [ ] Free Preview does not imply invite-only indicator access.
- [ ] Free Preview has no checkout.
- [ ] Free Preview has no trial.
- [ ] Standard Beta is $29.90.
- [ ] Extended Beta is $49.90.
- [ ] Lemon Squeezy hosted checkout is stated.
- [ ] TradingView access is manual after payment confirmation and review.
- [ ] Access is not instant or automatic.

## Paid Beta Deliverables

- [ ] Beta Access Pack exists.
- [ ] 10-Chart Attention Journal exists.
- [ ] Sample Report Card Pack exists.
- [ ] Founder Calibration Notes exist.
- [ ] Private Beta Desk blueprint exists.
- [ ] Manual operations SOP exists.
- [ ] Email templates exist.
- [ ] X content calendar exists.
- [ ] Mockup specs exist.

## Private Beta Desk

- [ ] No public Discord invite on website.
- [ ] Server has `#start-here`.
- [ ] Server has `#rules-no-signals`.
- [ ] Setup/help channels exist.
- [ ] Calibration channels exist.
- [ ] Feedback channels exist.
- [ ] Internal moderation/invite logs exist.
- [ ] Paid Beta role exists.
- [ ] Extended Beta role exists.
- [ ] Pinned rules forbid market calls and trade ideas.
- [ ] Manual invite workflow tested.

## Manual Access Workflow

- [ ] Payment received path tested.
- [ ] Plan verification path tested.
- [ ] TradingView username verification path tested.
- [ ] Manual TradingView access grant dry-run done.
- [ ] Access granted email reviewed.
- [ ] Missing username email reviewed.
- [ ] Discord invite email reviewed.
- [ ] 48h feedback request reviewed.
- [ ] Refund/failed setup expectation flow documented.

## Route / Public Surface Audit

Audit and classify:

- [ ] `/designs/**`
- [ ] `/range-command-premium`
- [ ] `/command-center`
- [ ] `/indicator-guide`
- [ ] `/ops/**`
- [ ] `/beta/admin`
- [ ] `/api/admin/**`
- [ ] sitemap
- [ ] robots

Actions:

- Gate with env/notFound.
- Remove from sitemap.
- Leave if safe.
- Defer with founder decision.

## Stale Copy Scan

Run:

```powershell
rg -n "7-Day Free Access|Pro Beta|\$19\b|\$39\b|\$29/mo|\$49/mo|instant access|free TradingView access|win rate|profit|performance|target|entry|exit|buy/sell|signal room|trade ideas|market calls|public Discord" app lib components tests
```

Classify each hit:

- public blocker
- public warn
- acceptable rejection language
- internal/admin
- gated legacy
- test guard
- unrelated

## Validation Commands

Run:

```powershell
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

If `npm run test:e2e` fails because the Windows shim is broken, use the direct Playwright CLI already proven locally and document the workaround.

## Production Checklist

- [ ] Vercel Preview reviewed.
- [ ] Checkout tested for Standard.
- [ ] Checkout tested for Extended.
- [ ] Free Preview tested.
- [ ] Admin notification tested.
- [ ] User confirmation email tested.
- [ ] Legal pages reviewed.
- [ ] X profile link reviewed.
- [ ] RangeClarity.com production deployment reviewed after promote.

## Final Gate

Launch is BLOCKED if:

- Free Preview implies access.
- Old pricing appears publicly.
- Pro Beta appears publicly.
- Public Discord invite appears.
- Any positive signal/action/performance claim appears.
- Checkout/payment flow is broken.
- Founder cannot manually onboard a paid user.

