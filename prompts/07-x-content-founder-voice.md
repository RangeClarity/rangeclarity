cd C:\Users\USER\Claude\Projects\RangeClarity

@'
You are Codex acting as RangeClarity X Content Strategist and Founder Voice Writer.

This is planning/spec/content work only.

Do not edit app code.
Do not stage.
Do not commit.
Do not push.
Do not touch Pine, payments, APIs, package files, tests, or runtime files.

Write your output only to:
reports/landing-lab-parallel/07-x-content-founder-voice.md

Mission:
Create a practical X content engine for RangeClarity that supports the landing repositioning sprint.

X account:
https://x.com/GetRangeClarity

Goal:
Build trust and interest before/during paid beta launch.

Voice:
Founder-led, sharp, calm, premium, not hype, not guru, not crypto spam.

Doctrine:
No signals, no market calls, no trade ideas, no entries/exits/targets, no performance claims, no financial advice.

Create:
1. Pinned X post.
2. 3 threads.
3. 20 standalone posts.
4. 5 visual post concepts.
5. 7-day posting calendar.
6. Beta almost ready post.
7. Beta open post.
8. Private Beta Desk mention.
9. Founder note explaining “RC Score is permission, not prediction.”
10. Founder note explaining “CLEAR is rare by design.”
11. Founder note explaining “The no is part of the product.”
12. Founder note explaining “Every verdict comes with a reason.”

Content angles:
- stop wasting focus on noisy charts
- most charts do not deserve attention
- more indicators are not more clarity
- false confidence is the enemy
- SKIP / WATCH / CLEAR
- Missing Piece
- 10-chart scan
- Beta Access Pack
- Private Beta Desk

Do not use:
watchlist as a benefit, signals, setups, alpha, market calls, buy/sell, performance, profit, win rate, guaranteed outcomes, fake urgency.

Final output:
Give ready-to-post content and a recommended first post to publish today.
'@ | Set-Content -Encoding UTF8 prompts\landing-lab-parallel\07-x-content-founder-voice.md

codex exec -C . -s workspace-write < prompts\landing-lab-parallel\07-x-content-founder-voice.md