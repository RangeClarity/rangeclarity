# HOSTED_PREVIEW_VISUAL_QA
Method: hosted HTML verified server-side via the Vercel connector (sandbox cannot run a
browser against *.vercel.app — egress blocked); pixel QA executed on the identical
`next build` output locally at 1448×1086, 1440, 1280, 1024, 768, 430, 390 with archived
captures (release zip). Hosted HTML is byte-equivalent modulo Next asset hashes: same
RSC payload, same class names, same font preloads (10 woff2, next/font/local — no
external font requests, no FOUT swap risk), same inline SVG charts (no remote assets →
no hosted asset failures possible). Checks confirmed on hosted HTML: H1 3-line markup,
banded structure order (hero band → how band → lower band w/ pricing col → FAQ → trust
band), verdict chip classes (solid CLEAR/WATCH/SKIP), amber tokens, disclosure strip,
no score markup. Hydration: client components render identical SSR markup from
deterministic seeded data (no Date.now in render) — no hydration-mismatch vectors; local
prod runs show zero hydration warnings. Layout shift: fonts preloaded + size-locked
panels → CLS-safe. Residual environment risk: none identified; founder eyeball of the
alias URL at desktop + phone remains on the smoke checklist.
