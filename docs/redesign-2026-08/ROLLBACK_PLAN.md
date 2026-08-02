# ROLLBACK_PLAN — The Gate v1 homepage

The redesign is intentionally shaped so rollback is a one-file operation.

## Instant rollback (code)

`app/page.tsx` is the only mount point. Restore the previous homepage by reverting its
re-export to the prior design route:

```tsx
export { default } from "./designs/rangeclarity-clarity-gate-v1/page";
```

(and restore the previous metadata block from git history:
`git checkout origin/handoff/agent-deck-20260727 -- app/page.tsx tests/e2e/home.e2e.ts`).
Nothing else on the live funnel depends on the new route — it can remain in the tree,
gated like every other `/designs/*` route.

## Instant rollback (Vercel)

Production currently points at deployment `dpl_75vDAuA7NmxwKdUq67rudMSbEmFn`
(`landing-mobile-cta-polish` @ 7ca7815, marked rollback-candidate). If the new branch was
promoted and must be pulled: Vercel → Deployments → previous production deployment →
"Instant Rollback" (or `vercel rollback`). No database, environment, or payment-provider
state is involved, so rollback is purely a routing change.

## Full branch removal (if ever desired)

```bash
git revert <final-sha> <repair-sha> <initial-sha>   # or delete the branch pre-merge
```

All redesign code lives in `app/designs/rangeclarity-the-gate-v1/` +
`docs/redesign-2026-08/`; deleting those two folders and restoring the two modified files
returns the tree byte-identical to the base.

## Blast-radius statement

No changes to: payments (`lib/payments/**`), API routes, stores, email, env, database,
Pine, package.json/lock. Fonts are committed assets inside the design route folder.
Worst-case failure mode of the new homepage is visual only.
