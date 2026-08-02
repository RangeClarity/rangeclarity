# RED_TEAM_AND_REPAIRS_FINAL
Consolidated review across the risk list. HIGH/MED findings + dispositions:
1. [HIGH] Trial/monthly strings could leak via Mode A constant flip → REPAIRED EARLIER:
   Mode A renders nothing while COMMERCIAL_MODE="beta"; hosted HTML greps prove zero
   leakage. Owner: code. CLOSED.
2. [HIGH] Demo vs product confusion → REPAIRED: disclosure upgraded to "Interactive
   product preview using illustrative chart data… purchased indicator runs on your own
   TradingView charts" on all three tabs + FAQ entries. CLOSED.
3. [MED] "~45 min" fake precision → previously REMOVED (First Pass reframe). CLOSED.
4. [MED] Analytics privacy (sid = identifier?) → per-tab sessionStorage UUID only,
   server whitelist drops everything else; PII payload test dropped. CLOSED.
5. [MED] UTM loss at checkout → link rewrite verified; purchase-level gap documented
   with manual CRM fallback (no webhook exists). ACCEPTED-DOCUMENTED.
6. [MED] Manual activation friction (24-48h) → stated at pricing, /beta, FAQ, onboarding
   SOP + inactive-user follow-up drafted. ACCEPTED-DOCUMENTED (operational).
7. [MED] Founder workload (solo manual fulfilment) → bottleneck list + mitigations in
   SOFT_LAUNCH_FUNNEL_FINAL.md (batch invite windows, template replies). DOCUMENTED.
8. [LOW] Content sameness risk → 6 rotating series + repurposing map. CLOSED.
9. [LOW] Mobile conversion (dense demo) → all 10 rows visible, full-width CTAs,
   validated 390/430. CLOSED.
10.[LOW] Generic-SaaS drift → banded system + mono/amber language audited in visual QA.
   CLOSED.
No open HIGH findings. Score remnants: repo grep for public "RC Score|Quality
Score|/100" on the homepage route = zero.
