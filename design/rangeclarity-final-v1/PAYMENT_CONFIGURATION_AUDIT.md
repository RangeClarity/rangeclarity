# PAYMENT_CONFIGURATION_AUDIT
Per-plan verification (repo evidence only — no LS API access from this environment):

| Field | Core (beta_29) | Pro (pro_beta_49) |
|---|---|---|
| Product/label in code | Standard Beta | Extended Beta |
| Variant/checkout | LS buy-link 0f5fcd29-b83d-421c-aafb-1c1357ecb484 | LS buy-link 5a6c5b6a-3222-47b1-9bd2-761767438f17 |
| Price in code | $29.90 | $49.90 |
| Billing frequency | UNVERIFIED (repo says one-time) | UNVERIFIED (repo says one-time) |
| Recurring | NO EVIDENCE | NO EVIDENCE |
| 7-day trial | NO EVIDENCE | NO EVIDENCE |
| Card required | at LS checkout (assumed) | at LS checkout (assumed) |
| Cancellation | N/A for one-time; UNVERIFIED | same |
| Success URL / portal | not configured in repo | same |
| Production status | links live on current prod site | same |

MODE A ("subscription_trial") remains BLOCKED until the founder verifies in the Lemon
Squeezy dashboard: monthly recurring variants at exactly $29.90/$49.90, 7-day trial
enabled, self-serve cancellation — then flip `COMMERCIAL_MODE` in the route's data.ts.
No live products/variants were viewed or modified in this sprint.
