---
name: offer-integration
description: Integrate a FOUNDER-APPROVED change to the beta offer (e.g. new Extended Beta inclusions) across homepage pricing, /beta access passes, FAQ, and emails — consistently and truthfully. Use only when the prompt contains the approved offer text. Never invents features.
---

# Offer Integration (approval-gated)

**Precondition: the founder's prompt must contain the EXACT approved offer
(tier, inclusions, wording). If any inclusion is not explicitly approved, do
not add it — this skill never invents features, bonuses, vaults, briefs,
communities, or guarantees.**

## Invariants that survive every offer change

- Standard Beta $29.90 · Extended Beta $49.90 (prices change only by explicit
  founder instruction, and `lib/payments/plans.ts` + checkout URLs are still
  read-only unless the prompt scopes them).
- Hosted Lemon Squeezy checkout; manual TradingView grant after payment
  confirmation and review; Free Preview stays preview-only.
- Doctrine: an offer may promise service depth (guidance, feedback priority,
  notes) — never outcomes, performance, signals, or access speed.

## Surfaces to update together (consistency set)

1. Homepage pricing cards (`app/designs/rangeclarity-clarity-gate-v1/page.tsx`).
2. `/beta` access-pass cards + FAQ ("difference between Standard and Extended").
3. Beta FAQ page (`app/beta/faq/page.tsx`) plan answers.
4. `lib/payments/plans.ts` blurbs ONLY if explicitly scoped by the prompt.
5. Emails (`lib/notifyAdminEmail.ts`) ONLY if explicitly scoped by the prompt.

Update ALL scoped surfaces in one pass — a partial rollout is a truth bug.

## Steps

1. Repo lock. 2. Extract the approved offer verbatim; list inclusions per tier.
3. Grep current offer copy across the consistency set; produce a before/after
   table. 4. Edit scoped surfaces minimally. 5. Validate: lint, typecheck,
   build, banned-strings grep, and the Playwright truth specs if runnable.
6. Report files changed + before/after copy + verdict **PASS / WARN / BLOCKED**.
