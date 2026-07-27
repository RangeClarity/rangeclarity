# 12 - Compliance Agent Doctrine And Risk Scan

Runner: Codex or Claude

## Context

Run after each major beta proof deliverable is drafted.

RangeClarity must remain:

- no signals
- no hype
- no buy/sell instructions
- no entries/exits/targets
- no predictions
- no profit/performance/win-rate claims
- no financial advice
- no fake testimonials/user counts
- no public Discord invite

SKIP / WATCH / CLEAR are attention states only.

## Task

Review beta-proof deliverables under:

- `reports/beta-proof-sprint/`
- `output/beta-proof-sprint/`
- `prompts/beta-proof-sprint/`

Classify risk and propose exact safe rewrites where needed.

## Constraints

- Read-only by default.
- Do not edit unless explicitly asked in a follow-up.
- Do not stage.
- Do not commit.
- Do not push.
- Do not touch app code, Pine, package files, APIs, payments, or env.

## Search

Run:

```powershell
rg -n "buy|sell|entry|exit|target|stop loss|signal|trade idea|market call|charts to watch|win rate|profit|performance|return|guarantee|financial advice|public Discord|community|testimonial|users love|spots left|instant access|free TradingView access|7-Day Free Access|Pro Beta|\$19\b|\$39\b|\$29/mo|\$49/mo" reports/beta-proof-sprint output/beta-proof-sprint prompts/beta-proof-sprint
```

Classify each meaningful hit:

- blocker
- warning
- acceptable rejection language
- prompt-instruction only
- safe product wording

## Output Format

1. Verdict: PASS / WARN / BLOCKED.
2. Files reviewed.
3. Blockers.
4. Warnings.
5. Acceptable rejection-language hits.
6. Prompt-instruction-only hits.
7. Recommended exact rewrites.
8. Final doctrine summary.

## Blockers

BLOCKED if any deliverable:

- implies action
- implies outcome
- implies performance
- implies market recommendation
- implies Free Preview access
- includes a public Discord invite
- includes fake social proof
- changes pricing/access truth

## Acceptance Criteria

- [ ] Every risky phrase is classified.
- [ ] Rewrites preserve meaning while removing risk.
- [ ] Final verdict is clear.
- [ ] No runtime files are changed.

