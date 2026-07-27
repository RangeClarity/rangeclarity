# Production Surface Audit — Final

**Audit date:** 2026-07-14  
**Method:** Read-only route, metadata, navigation, payment-map, API-caller, sitemap/robots, stale-copy, and test inspection.  
**Verdict:** **BLOCKED**

The production entry points and checkout constants are mapped and the main `/beta` and `/beta/free-access` offer language is substantially correct. Release is blocked by current-product contradictions on linked customer pages, fulfillment email drift, duplicate-plan behavior, and an insufficiently gated admin page. No route, config, runtime, test, Pine, package, or environment file was changed.

## Route inventory

### Public production

| Route | Source | Classification | Action |
|---|---|---|---|
| `/` | `app/page.tsx` re-exporting the Clarity Gate page | Public production, indexable | **Runtime patch required** for unsupported participation copy; otherwise keep |
| `/beta` | `app/beta/page.tsx` | Public production | Keep; clarify `one-time` adjacent to both displayed prices |
| `/terms` | `app/terms/page.tsx` | Public production | **Runtime patch required** for limited-preview wording |
| `/privacy` | `app/privacy/page.tsx` | Public production | Keep; review whether Free Preview needs a TradingView username at all |
| `/sitemap.xml` | `app/sitemap.ts` | Public machine surface | Keep; homepage-only list is conservative |
| `/robots.txt` | `app/robots.ts` | Public machine surface | Keep, then add any newly retained internal paths after the route decision below |

### Public, customer-reachable, noindex

Noindex is search guidance, not an access control. These pages remain directly reachable.

| Route | Classification | Action |
|---|---|---|
| `/beta/free-access` | Public noindex | Keep; scope is correct |
| `/tradingview-setup` | Public noindex handoff/support | Keep as web support, but deliver the standalone setup artifact as the canonical customer file |
| `/beta/onboarding` | Public noindex customer page | **Runtime patch required**; retired product model/workflow |
| `/beta/how-to-use` | Public noindex customer page | **Runtime patch required**; retired bias/S-R/range-position workflow |
| `/beta/tradingview-access` | Public noindex customer page | Patch `Free Preview ... unless a founder manually upgrades you`, unsupported renewal wording, and affiliate disclosure attributes |
| `/beta/faq` | Public noindex customer page | **Runtime patch required**; output/first-use answers repeat retired product vocabulary and Desk entitlement says `may receive` |
| `/beta/disclaimer` | Public noindex legal/support | Keep; rejection language is appropriate |
| `/beta/feedback` | Public noindex feedback | Keep with warning; make feedback structured and add screenshot-redaction guidance |
| `/beta/welcome` | Public redirect to `/beta/onboarding` | Keep redirect only after onboarding is corrected |

### Internal/admin

| Route | Current control | Risk | Action |
|---|---|---|---|
| `/beta/admin` | Page is only `noindex`; two client consoles prompt for different tokens | The page and operational shape are publicly discoverable, and two stores/APIs compete as source of truth | **Gate** the page at the server; choose one canonical console/store before use |
| `/api/admin/beta` | Token-protected API; file-backed store | Competes with grant API; token can be placed in query string | Defer to founder for canonical path; avoid query-string credentials |
| `/api/admin/beta/grant` | Token-protected API; Supabase-backed | Competes with file-backed API; sends an access email whose contents are stale | Defer to founder; patch email before real use |

### Public operational APIs

| Route | Consumer/status | Action |
|---|---|---|
| `/api/beta-signup` | Live paid/Free Preview signup form | Keep; patch duplicate-plan reconciliation and Free Preview username validation |
| `/api/beta-checkout` | Live paid signup flow | Keep; mapping constants are correct, but stored-plan mismatch must be fixed/tested |
| `/api/free-access` | Dedicated Free Preview form | Keep |
| `/api/beta-feedback` | Public feedback form | Keep; review abuse/privacy handling before broad launch |
| `/api/waitlist` | Used only by a component mounted in an environment-gated legacy design | **Dead/orphaned public legacy endpoint**; remove with the old design after founder review |

### Design/prototype and gated legacy

| Route family | Gate | Classification | Action |
|---|---|---|---|
| `/designs` and all eight design children | `RC_INTERNAL_PAGES_ENABLED === "true"`, otherwise 404 | Design/prototype, gated | Keep gated; never enable in production without a fresh copy audit |
| `/indicator-guide` and `/indicator-guide/print` | Same internal flag, otherwise 404 | Gated legacy | Keep gated; candidate for retirement |
| `/range-command-premium` | Same internal flag, otherwise 404 | Gated prototype | Keep gated; contains mock-market values and non-current visual semantics |
| `/variant-codex-section` | Same internal flag, otherwise 404 | Gated prototype | Keep gated |
| `/command-center` | Same internal flag, otherwise 404 | Internal tool | Keep gated |
| `/ops`, `/ops/neural-map` | Same internal flag, otherwise 404 | Internal tool | Keep gated |
| `/cowork`, `/cowork/projects`, `/cowork/strategy` | `COWORK_WORKSPACE_V2`-derived gate, otherwise 404 | Internal workspace | Keep gated; defer deployment policy to founder |

All design children are covered by `app/designs/layout.tsx`, including `rangeclarity-fox-brand-v1`, `rangeclarity-clarity-gate-v1`, `meme-fintech`, `premium-fintech`, `codex-premium-hero`, `previous-pro`, `premium-hero-range-command-v2`, `nft-character-toolkit`, and `range-command-v2`. The homepage imports only the Clarity Gate component; its own metadata remains indexable as required.

## Public journey and direct CTA audit

| Step | Evidence | Result |
|---|---|---|
| Homepage Standard CTA | `/beta?plan=beta_29` | Correct plan ID |
| Homepage Extended CTA | `/beta?plan=pro_beta_49` | Correct internal plan ID; public label is Extended Beta |
| Homepage Free CTA | `/beta/free-access` | Correct; no checkout |
| `/beta` query normalization | `normalizePlan` + `PLAN_CONFIG` | Correct for the three internal IDs |
| Free Preview form | `/api/free-access` | Correct dedicated no-checkout path |
| Paid intake | `/api/beta-signup`, then `/api/beta-checkout` | Correct sequence in the first-time case; duplicate-email case is unsafe |
| Setup link | `/tradingview-setup` | Correct current setup surface, noindex |
| Customer support navigation | `BetaShell` links onboarding, how-to-use, access, FAQ | **Blocked** because linked onboarding/help/FAQ copy is stale |

## Checkout truth

Source: `lib/payments/plans.ts` and `app/api/beta-checkout/route.ts`.

| Internal plan ID | Public label | Price | Hosted checkout | Result |
|---|---|---:|---|---|
| `free_preview` | Free Preview | $0 | None; checkout route explicitly skips paid resolution | PASS |
| `beta_29` | Standard Beta | $29.90 | `https://rangeclarity.lemonsqueezy.com/checkout/buy/521660a9-eb79-4591-ad64-a17a485f2f67` | PASS as code mapping; real transaction unverified |
| `pro_beta_49` | Extended Beta | $49.90 | `https://rangeclarity.lemonsqueezy.com/checkout/buy/cb19a9f5-5379-4c27-a437-49f6be9dad8e` | PASS as code mapping; real transaction unverified |

The links are fixed constants; no stale environment override was found. The historical internal identifier `pro_beta_49` is not displayed as the public tier label. The duplicate-email behavior can nevertheless cause checkout to resolve the older stored plan while the UI confirms the newly selected plan; that is a runtime blocker.

## Metadata, sitemap, robots, and affiliate boundary

- Homepage metadata is indexable and does not inherit the design route's noindex export.
- The sitemap intentionally contains only `/`; beta and support pages are not exposed through it.
- Robots disallows `/api/`, `/designs`, and `/indicator-guide`. Environment gates protect the other internal families, but `/beta/admin` is not server-gated and should not rely on noindex.
- `/beta` marks the TradingView link `rel="noopener noreferrer sponsored"` and discloses the affiliate relationship.
- `/beta/tradingview-access` uses the same affiliate constant but has only `noopener noreferrer` while nearby copy says it “may” be an affiliate link. Align the relationship attribute/disclosure.

## Stale-copy scan classification

| Scan hit | Classification | Decision |
|---|---|---|
| Homepage `Participation unresolved` | **Public blocker** | Runtime patch required |
| `/beta` `instant access` | Acceptable rejection language | Keep |
| `/beta` and FAQ `signal room`, `market calls`, `trade ideas` | Acceptable rejection language | Keep |
| `$39.xx` in mock chart displays | Unrelated market-price false positive | No offer risk while routes remain gated |
| `7-Day Free Access` in `/designs/range-command-v2` data | Gated legacy | Keep gated; retire later |
| Stale terms in `tests/e2e/utils.ts` | Test guard | Keep |
| `score band` and participation requirements in old sprint plans | Internal stale planning | Do not reuse; Pine/Product Truth supersede them |

No current public offer hit was found for retired `$19`/`$39` tier pricing, monthly `$29/mo` or `$49/mo`, `Pro Beta`, free TradingView access, `pending_manual_tradingview_invite`, or a public Discord invitation URL.

## Exact release actions

1. **Runtime patch required:** homepage participation language.
2. **Runtime patch required:** onboarding, how-to-use, and FAQ product model/workflow.
3. **Runtime patch required:** customer email entitlement/material copy.
4. **Runtime patch required:** duplicate-email plan reconciliation and test coverage.
5. **Runtime patch required:** Free Preview terms wording and unnecessary username requirement.
6. **Gate:** `/beta/admin`; resolve the canonical admin/store path and credential transport.
7. **Keep/noindex:** corrected customer setup/support pages.
8. **Keep gated:** all prototype, guide, ops, command-center, and cowork routes.
9. **Defer to founder:** removal of the legacy waitlist endpoint/design and any production flag decisions.
10. **External manual proof required:** hosted checkouts, emails, TradingView grant, materials, Desk invitation, onboarding, Vercel preview, and founder approval.

**VERDICT: BLOCKED — checkout constants and the core funnel are inspectable, but linked customer/runtime surfaces are not yet release-safe.**
