cd C:\Users\USER\Claude\Projects\RangeClarity

@'
You are Codex acting as RangeClarity Landing Lab Synthesizer.

This is synthesis/spec work only.

Do not edit app code.
Do not stage.
Do not commit.
Do not push.
Do not touch Pine, payments, APIs, package files, tests, or runtime files.

Read the agent outputs:

reports/landing-lab-parallel/01-market-narrative.md
reports/landing-lab-parallel/02-visual-demo-concepts.md
reports/landing-lab-parallel/03-conversion-copy.md
reports/landing-lab-parallel/04-offer-packaging.md
reports/landing-lab-parallel/05-compliance-doctrine-review.md
reports/landing-lab-parallel/06-trader-skeptic.md
reports/landing-lab-parallel/07-x-content-founder-voice.md
reports/landing-lab-parallel/08-future-product-roadmap.md

If any file is missing, STOP and report which one is missing.

Mission:
Synthesize all agent outputs into one final landing page strategy and implementation plan.

Create these files:

reports/landing-lab-parallel/SYNTHESIS.md
reports/landing-lab-parallel/FINAL_LANDING_DIRECTION.md
reports/landing-lab-parallel/IMPLEMENTATION_BRIEF.md
prompts/landing-lab-parallel/09-antigravity-review-final.md
prompts/landing-lab-parallel/10-claude-code-landing-lab-mockups.md
prompts/landing-lab-parallel/11-claude-code-homepage-implementation.md
output/landing-lab-parallel/NEXT_ACTIONS.md

The synthesis must include:

1. Best positioning direction.
2. Best hero headline.
3. Best subheadline.
4. Best above-the-fold visual.
5. Final section order.
6. What to remove from current homepage.
7. What to keep.
8. What to simplify.
9. What to move lower.
10. What to make more visual.
11. Pricing/offer changes.
12. Beta Access Pack presentation.
13. Future roadmap presentation.
14. Color/hierarchy recommendations.
15. Mobile-first requirements.
16. Compliance guardrails.
17. Top 10 copy blocks.
18. Top 10 visual components.
19. Landing page acceptance criteria.
20. Risk list.
21. What NOT to do.
22. Next execution sequence.

Also produce:

A. AntiGravity review prompt for the selected direction.
B. Claude Code prompt to build non-runtime mockup route only.
C. Claude Code prompt to implement final homepage only after approval.

Important:
Do not recommend immediate runtime implementation before visual review.
The next step should be:
1. Build landing lab mockups in a separate design route or static mockup area.
2. AntiGravity review.
3. Choose winner.
4. Only then implement homepage.

Final verdict:
PASS / WARN / BLOCKED.
'@ | Set-Content -Encoding UTF8 prompts\landing-lab-parallel\09-synthesizer.md

codex exec -C . -s workspace-write < prompts\landing-lab-parallel\09-synthesizer.md