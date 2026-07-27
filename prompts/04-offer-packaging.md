cd C:\Users\USER\Claude\Projects\RangeClarity

@'
You are Codex acting as RangeClarity Offer Architect.

This is planning/spec work only.

Do not edit app code.
Do not stage.
Do not commit.
Do not push.
Do not touch Pine, payments, APIs, package files, tests, or runtime files.

Write your output only to:
reports/landing-lab-parallel/04-offer-packaging.md

Mission:
Package RangeClarity into a paid beta product that feels worth buying now.

Problem:
The product cannot just be “an indicator.” It must feel like a premium beta clarity desk.

Current offer:
Free Preview — $0
Standard Beta — $29.90
Extended Beta — $49.90

Milestone 1:
TradingView clarity layer
Beta Access Pack
10-Chart Attention Journal
Sample Report Card Pack
Founder Calibration Notes
Private Beta Desk

Future:
Report Card Viewer
10-Chart Review Sessions
Calibration Library
Personal triage workflow

Your task:
Define exactly what the user gets, what they do not get, and why it feels valuable.

Include:
1. Free Preview package.
2. Standard Beta package.
3. Extended Beta package.
4. What must be delivered manually after payment.
5. What makes Extended worth $49.90.
6. What must not be promised.
7. How to frame Private Beta Desk.
8. How to frame Founder Calibration Notes.
9. How to frame Sample Report Cards safely.
10. What proof assets must exist before selling.
11. How to describe “manual review” as premium, not friction.
12. What the onboarding sequence should be.
13. What the first paid user should receive.
14. What should be shown on the landing page.
15. What should be hidden until after purchase.

Avoid:
signals, trade ideas, market calls, better performance, guaranteed outcomes, public Discord, fake scarcity, fake user counts.

Final verdict:
Define the strongest commercially viable beta offer.
'@ | Set-Content -Encoding UTF8 prompts\landing-lab-parallel\04-offer-packaging.md

codex exec -C . -s workspace-write < prompts\landing-lab-parallel\04-offer-packaging.md