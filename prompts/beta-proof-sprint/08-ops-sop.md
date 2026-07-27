# 08 - Manual Operations SOP Writer

Runner: Codex or Claude

## Context

RangeClarity paid beta access is manual. Payment happens through Lemon Squeezy. TradingView access is granted manually after payment confirmation and review. Private Beta Desk invites are manual and paid-only.

This sprint needs an operator SOP so the founder can onboard the first paid beta user without improvisation.

## Task

Create:

`output/beta-proof-sprint/MANUAL_OPERATIONS_SOP_v1.md`

Include:

- Paid beta operator workflow.
- Access status log template.
- Edge cases.
- Email templates.
- Founder checklist.

Workflow must cover:

1. Payment received.
2. Verify plan.
3. Verify TradingView username.
4. Add TradingView access manually.
5. Send setup email.
6. Send Beta Access Pack.
7. Send Discord invite if appropriate.
8. Log invite/access status.
9. Ask for first feedback after 48h.
10. Handle failed setup / wrong username / refund expectation.

Email templates:

- paid signup received
- access granted
- missing TradingView username
- Discord invite
- Free Preview confirmation
- Extended Beta welcome
- feedback request

## Constraints

- Create exactly one file.
- Do not edit APIs, payment code, email code, app code, Pine, or package files.
- Do not add automation.
- Do not include public Discord invite links.
- Do not imply instant access.

## Output Format

1. `# RangeClarity - Manual Operations SOP`
2. `v1.0 - beta`
3. Operator principles.
4. Status definitions.
5. Step-by-step workflow.
6. Access log template.
7. Edge cases.
8. Email templates.
9. Daily founder checklist.
10. Launch dry-run checklist.

## Forbidden Language

Forbidden:

- instant access
- automatic access
- free TradingView access
- signal room
- trading community
- market calls
- trade ideas
- performance claims
- public Discord invite

Allowed:

- manual review
- setup help
- product feedback
- calibration examples
- no signals / no targets / not financial advice

## Acceptance Criteria

- [ ] Founder can process a paid user in under 15 minutes.
- [ ] Every state has a log value.
- [ ] Every template preserves manual access truth.
- [ ] Free Preview template does not imply access.
- [ ] Extended template explains calibration depth.

