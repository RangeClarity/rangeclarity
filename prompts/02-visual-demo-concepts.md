cd C:\Users\USER\Claude\Projects\RangeClarity

@'
You are Codex acting as RangeClarity Visual Demo Designer.

This is planning/spec work only.

Do not edit app code.
Do not stage.
Do not commit.
Do not push.
Do not touch Pine, payments, APIs, package files, tests, or runtime files.

Write your output only to:
reports/landing-lab-parallel/02-visual-demo-concepts.md

Mission:
Design the strongest above-the-fold visual mockup concepts for the next RangeClarity landing page.

Context:
The current site is visually premium but too explanatory. We need a visual story that sells the product in 3 seconds.

RangeClarity:
- filters noisy chart structure
- outputs SKIP / WATCH / CLEAR
- attaches the reason
- does not provide signals, buy/sell, entries, exits, targets, predictions, or financial advice

Audience:
TradingView users, discretionary swing traders, active investors who review too many charts and feel overwhelmed by overlays, alerts, and conflicting signals.

Create 5 visual mockup concepts:

A. Pain First:
Noisy chart → RangeClarity filter → WATCH because Participation is missing.

B. 10-Chart Scan:
SKIP × 7 / WATCH × 2 / CLEAR × 1.

C. Verdict With Reason:
State / Missing Piece / Phase / Chase / Instruction: None.

D. Private Clarity Desk:
TradingView access + Beta Access Pack + Founder Calibration Notes + Private Beta Desk.

E. Future System:
TradingView Layer → Report Card Viewer → 10-Chart Review Sessions → Calibration Library.

For each concept include:
1. Visual layout.
2. Main shapes/components.
3. Color treatment.
4. Above-fold composition.
5. Mobile version.
6. What the user understands in 3 seconds.
7. Why it sells.
8. Why it might fail.
9. Compliance risks.
10. Premium polish recommendations.

Also define:
- preferred color palette
- what needs more contrast
- what should be less text-heavy
- which visual should be the main hero
- what visual should move below the fold

Avoid:
green/red trading semantics, teal/cyan identity, arrows implying direction, buy/sell, signals, profit, win rate, performance claims, fake social proof.

Final verdict:
Pick the strongest hero visual direction and justify it.
'@ | Set-Content -Encoding UTF8 prompts\landing-lab-parallel\02-visual-demo-concepts.md

codex exec -C . -s workspace-write < prompts\landing-lab-parallel\02-visual-demo-concepts.md