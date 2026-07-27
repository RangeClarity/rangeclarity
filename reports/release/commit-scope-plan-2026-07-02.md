# Commit Scope Plan — 2026-07-02 (post `7ca7815`)

Planning only — nothing staged or committed by the agent. Run each `git add`
line exactly as written (never `git add -A`), verify between commits as noted.

Base: HEAD `7ca7815 web: add beta desk and polish clarity gate storytelling`.
All homepage/funnel/legal/tooling/agent-infra work is already committed
(`3f149ab` → `c6331c4` → `0804871` → `7ca7815`). Remaining real diff:
11 tracked files + a set of untracked planning/design docs.

---

## Commit 1 — test: keep screenshot artifacts inside the per-test output dir

```
git add tests/e2e/screenshots.e2e.ts
git commit -m "test: keep screenshot artifacts inside per-test output dir"
```

Why first: unblocks the full e2e suite (the 4 screenshot failures in your
28/32 run were exactly this). **Verify after:** `npm run test:e2e` → expect
32/32 green. Risk: none (test-only).

## Commit 2 — web: fail closed on admin gates + align internal payment-truth copy

```
git add app/api/admin/beta/route.ts app/api/admin/beta/grant/route.ts app/api/beta-checkout/route.ts lib/payments/providers/manual.ts app/beta/admin/AdminConsole.tsx app/command-center/CommandCenter.tsx
git commit -m "web: fail closed on admin gates + align internal payment-truth copy"
```

Contents: ADMIN_TOKEN/ADMIN_ACCESS_TOKEN now REQUIRED (503 when missing —
hardcoded dev fallback token removed); hosted-checkout truth in the
beta-checkout docblock and manual-provider message; internal console labels
→ Standard/Extended $29.90/$49.90.
**Production-critical:** after deploying, admin consoles 503 until the env
vars are set in Vercel — set them BEFORE promoting. Verify after: local
`npm run build`; hit /api/admin/beta without token → 401, with env unset
locally → 503.

## Commit 3 — api: count local capture as beta-signup success

```
git add app/api/beta-signup/route.ts
git commit -m "api: count local capture as beta-signup success (durable channels preferred)"
```

The pre-sprint policy change (success = Supabase OR admin email OR local
store, loud warn when only ephemeral). Isolated on purpose so it's
independently revertible. Verify after: one test signup on a local run;
check the `capturedBy`/`durable` log line.

## Commit 4 — web: retire legacy fox-brand route copy, delete dead StickyCtaBar

```
git add app/designs/rangeclarity-fox-brand-v1/page.tsx app/designs/rangeclarity-fox-brand-v1/foxBrandHero.module.css
git rm app/designs/rangeclarity-fox-brand-v1/StickyCtaBar.tsx
git commit -m "web: retire legacy fox-brand route copy, delete dead StickyCtaBar"
```

Unmounted, env-gated legacy route — but committing removes stale copy and
dead code from HEAD. Note: `git rm` on an already-deleted worktree file just
stages the deletion. Risk: none (route 404s in production).

## Optional Commit 5 — docs: website transformation planning + design references

```
git add reports/website-transformation prompts/website-transformation docs/design/framer-v2 RC1_BETA_PRODUCT_CONTRACT.md RC1_BETA_PRODUCT_CRITIQUE_AND_PLAN.md RC1_BETA_UX_ARCHITECTURE_PLAN.md
git commit -m "docs: website transformation planning + design references"
```

Your call. The `docs/design/*.jpg` mockup screenshots are heavier binaries —
add them here too if you want the full trail in git, or leave untracked.

## Do NOT commit

- `output/`, `.qatmp/`, `.claude/settings.local.json`, pine-dev-loop
  untracked reports (separate Pine workstream), any `.env*`.

## Order + gates

1 → (e2e green) → 2 → (build green, admin env noted for deploy) → 3 →
(signup smoke) → 4 → 5 (optional). Push only after your explicit approval,
and remember Vercel prod tracks `main` — this branch still needs its PR
story after push approval.

**Commit readiness: PASS** — every group builds independently; no Pine, no
package, no env files anywhere in the plan.
