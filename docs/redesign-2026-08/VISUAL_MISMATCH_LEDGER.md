# VISUAL_MISMATCH_LEDGER — The Gate v1 vs approved mockup

Reference: `qa mockup.png` 1448×1086 · Compared against production-build screenshots at the
same viewport across 14 loop iterations (v1 → final). Status legend: FIXED / ACCEPTED
(intentional, documented) / OPEN.

| # | Area | Reference evidence | Rendered evidence (before fix) | Severity | Mismatch | Fix | Status |
|---|------|--------------------|-------------------------------|----------|----------|-----|--------|
| 1 | Demo panel | 3-col grid, report card right | Chart SVG overflowed under report column | High | SVG intrinsic width overflow | Explicit width:100% + HTML axis rail | FIXED |
| 2 | Demo height | Panel ≈390px tall | Panel 640px (1.65×) | High | Row pitch, ring, block padding all oversized | Full compression pass; legend moved inside chart column (as in mockup) | FIXED |
| 3 | Hero split | Copy ≈398px / demo 790px, gap ≈100 | 420/42/824 | Med | Column ratio drift | Grid minmax(300,398) + clamp gap + container 1244 | FIXED |
| 4 | H1 scale | ≈39-40px, 3 lines | 42px | Med | Type scale | clamp → 2.44rem max | FIXED |
| 5 | Chips | Solid muted fills, light text | Translucent tints | Med | Chip construction | Solid state fills (#8F3D34/#8A5E1D/#35754E) + light text | FIXED |
| 6 | Sparklines | Neutral pale gray, bare | State-colored inside boxed wells | Med | Over-colorized rainbow noise | Neutral #8E8B84, wells removed | FIXED |
| 7 | Micro-features | 4 items one row | Wrapped 3+1 orphan | Med | Row overflow | Tighter gap/size; nowrap lines | FIXED |
| 8 | Panel chrome | Quiet "Share/Export" | Boxy caps-mono shouting | Med | Terminal styling overdose | Sentence-case proportional buttons; Demo Data tag muted | FIXED |
| 9 | Report ring | ≈99px focal ring | 78px | Med | Focal metric weakened | 92px/6.5 stroke | FIXED |
| 10 | Axis/tag | Clean price tag | Tag overlapped axis label | Med | z-collision | Suppress ticks within 5.5% of tag | FIXED |
| 11 | Trend channel | Lines hug price action | Lower line floated in space | Med | max-residual channel too wide | p88 residual channel | FIXED |
| 12 | Example minis | Realistic candle thumbs | Blob-dots; WATCH looked like CLEAR | High | Toy rendering; wrong character | 40-candle minis, thin bodies, "range" character for WATCH | FIXED |
| 13 | Mobile list | — | 10th row hidden behind scroll ("10 CHARTS" header contradiction) | High | Data contradiction | Removed max-height cap at ≤640 | FIXED |
| 14 | Legend row | Inside chart column, 3 cards | Grid blowout into report column | High | nowrap min-width blowout | minmax(0,1fr) + smaller type | FIXED |
| 15 | Volume strip | Bold amber dot clusters | Barely visible specks | Low | Dot scale | r 2.2+v·2.6, opacity floor .3 | FIXED |
| 16 | Mid band | Faint/no dividers, glowing shield | Strong dividers, flat shield | Low | Chrome mismatch | Dividers → 0.07 alpha; radial glow added | FIXED |
| 17 | Pricing bullets | Single-line each | "…RC Score" orphan wrap | Low | Text length | Split into mockup's two bullets | FIXED |
| 18 | Checkout microcopy | (absent in mockup) | Unbalanced 2-line wrap | Low | Typesetting | text-wrap:balance + nbsp | FIXED |
| 19 | Container | Header/hero margins ≈118px | 80px | Low | Frame | Container 1290 → 1244 (mockup itself inconsistent: demo panel sits at 80px margin) | FIXED (split difference) |
| 20 | CTA labels | "Start 7-Day Full Access" / "Log in" | "Get Beta Access" / "Member Access" | — | Retired-trial + no-auth truth | One-constant flip if a real trial ships | ACCEPTED |
| 21 | Pricing copy | CORE/PRO, /month, "No credit card required" | STANDARD/EXTENDED BETA, one-time, LS microcopy | — | AGENTS.md business truth | — | ACCEPTED |
| 22 | State colors | WATCH green / CLEAR amber | WATCH amber / CLEAR green | — | Brief §16 explicit mapping + doctrine (CLEAR = rare top state) | — | ACCEPTED |
| 23 | Report tiles | 4/2/4 (sums ≠ list) | 4/1/5 computed from data | — | Mockup internally inconsistent; UI computes | — | ACCEPTED |
| 24 | Demo tools | "USD ▾" currency select | "Demo Data" tag | — | No fake controls (§8); honesty marker | — | ACCEPTED |
| 25 | Logo | Shield-heart glyph | FoxSeal (brand mark per AGENTS.md) | — | Established brand identity | — | ACCEPTED |
| 26 | FAQ section | Absent | Present below pricing | — | Required by brief §7/§8; nav has FAQ | — | ACCEPTED |
| 27 | Page height | 1086 single screen | 1973 full page | — | FAQ + disclosures + production breathing room; per-section proportions preserved | — | ACCEPTED |
| 28 | Legend copy | "higher probability…" | Doctrine-safe descriptions | — | §17 claim safety | — | ACCEPTED |

Open items: none at High/Med severity. Residual Low-severity nits (chart channel upper line
exits plot on ETHUSD's early bars; legend WATCH caption near card edge at 1280px) are noted
for a future cosmetic-polish pass.
