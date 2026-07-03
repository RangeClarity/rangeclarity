---
name: cosmetic-polish
description: Small visual consistency pass on the RangeClarity funnel — CTA readability, spacing rhythm, stray teal/legacy accents, seal/badge consistency. Use for "polish", "visual consistency", "fix contrast", "align page X with the design system". Strictly forbids redesigns, pricing, checkout, Pine, and package changes.
---

# Cosmetic Polish (tightly scoped)

## Allowed

- Color/token alignment to the Clarity Gate system (base #0B0D10 family, amber
  #E8A13D accent, bronze WATCH, gray SKIP; glow ≤ 8px).
- CTA readability/contrast fixes (e.g. specificity bugs overriding button ink).
- Spacing/rhythm/typography consistency nudges.
- Swapping legacy illustrated fox usages to the shared `FoxSeal` component.
- Tiny copy alignment ONLY when a stale visual string is discovered — and report it.

## Forbidden

- Redesigns, new sections, new product promises or offer copy.
- Pricing values, checkout URLs, payment/API logic, email logic, stores.
- Pine files. `package.json` / `package-lock.json` / dependency installs.
- `app/page.tsx` mount logic (homepage mount changes need an explicit prompt).
- Touching unrelated dirty files. Committing/pushing/staging.

## Steps

1. Repo lock. 2. Inspect target files + the CSS module that actually owns the
style (accents often live in co-located `*.module.css` — declare it if you must
edit a file adjacent to the prompt's list). 3. Smallest possible edits.
4. Validate: lint, typecheck, build (report the known environment caveat if the
sandbox build crashes), banned-strings grep from AGENTS.md with classification.
5. Report exact files changed + verdict **PASS / WARN / BLOCKED**.
