# ROUTE & CTA MAP — premium-landing-v7

Central config: `app/designs/premium-landing-v7/config.ts`. No route/price hardcoded in components.

## CTAs
| Location | Label | Target (before UTM) | Analytics |
|---|---|---|---|
| Header | Get Beta Access | `/beta?plan=beta_29` | hero_beta_cta (source=header) |
| Hero primary | Get Beta Access | `/beta?plan=beta_29` | hero_beta_cta (source=hero) |
| Hero secondary | See the filter work | `#hero-scanner` | hero_demo_cta |
| Pricing · Free | See Free Preview | `/beta/free-access` | free_preview_click |
| Pricing · Standard | Get Beta Access | `/beta?plan=beta_29` | core_cta |
| Pricing · Extended | Get Beta Access | `/beta?plan=pro_beta_49` | extended_cta |
| Final band | Get Beta Access / See Free Preview | `/beta?plan=beta_29` / `/beta/free-access` | hero_beta_cta(source=final) / free_preview_click |
| Mobile menu | Get Beta Access | `/beta?plan=beta_29` | hero_beta_cta(source=mobile-menu) |

## Verified (local production server, Playwright)
- UTM/ref preserved on all internal CTAs, e.g. `/beta?plan=beta_29&utm_source=newsletter&utm_campaign=aug&ref=x`.
- `/beta?plan=beta_29` and `/beta?plan=pro_beta_49` → 200, plan preselected (BetaSignupForm initialPlan via normalizePlan).
- In-page nav anchors (#how-it-works, #product-proof, #weakest-lens, #pricing, #faq) scroll smoothly (reduced-motion aware).

## Real routes referenced (all exist on baseline `main` @ 3a3efb3, build ○ static/ƒ)
/beta, /beta/free-access, /tradingview-setup, /beta/faq, /beta/feedback, /beta/onboarding, /privacy, /terms, /indicator-guide. Checkout links (LemonSqueezy) sourced from `lib/payments/plans.ts`.
