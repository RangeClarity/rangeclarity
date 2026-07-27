cd C:\Users\USER\Claude\Projects\RangeClarity

@'
You are Codex acting as RangeClarity Future Product Architect.

This is planning/spec work only.

Do not edit app code.
Do not stage.
Do not commit.
Do not push.
Do not touch Pine, payments, APIs, package files, tests, or runtime files.

Write your output only to:
reports/landing-lab-parallel/08-future-product-roadmap.md

Mission:
Define the “big story” behind RangeClarity without overbuilding or overpromising.

Current Milestone 1:
TradingView clarity layer
Beta Access Pack
10-Chart Attention Journal
Sample Report Card Pack
Founder Calibration Notes
Private Beta Desk

Future system:
Report Card Viewer
10-Chart Review Sessions
Calibration Library
Personal triage workflow
Possibly member area later

Task:
Create a roadmap preview that can be shown on the landing page without making fake promises.

Include:
1. Milestone 1 — what users can buy now.
2. Milestone 2 — Report Card Viewer.
3. Milestone 3 — 10-Chart Review Sessions.
4. Milestone 4 — Calibration Library.
5. Milestone 5 — Personal triage workflow.
6. What not to promise.
7. What copy can safely say.
8. What visuals can show.
9. What should be “planned / being explored” vs “included now”.
10. How to make early beta access feel valuable.
11. How to avoid sounding like a giant unfinished product.
12. How to frame founder-led iteration.
13. Mockup list for future product.
14. Acceptance criteria for roadmap section.

Doctrine:
No automated recommendations, no signals, no performance promises, no market calls, no portfolio tracker positioning unless explicitly approved.

Final verdict:
How should the landing page show the “small story now” and the “big story next”?
'@ | Set-Content -Encoding UTF8 prompts\landing-lab-parallel\08-future-product-roadmap.md

codex exec -C . -s workspace-write < prompts\landing-lab-parallel\08-future-product-roadmap.md