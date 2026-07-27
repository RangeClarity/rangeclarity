---
name: rangeclarity-fidelity-qa
description: Runs strict concept-to-browser fidelity review for RangeClarity desktop and mobile product screens.
context: fork
---

Compare accepted concept and rendered screenshot directly.

Check:
- exact copy;
- hierarchy;
- chart size;
- State and Missing Piece visibility;
- typography;
- palette;
- spacing;
- borders/radii;
- icons;
- Queue;
- Reasoning;
- mobile reading order;
- touch targets;
- overflow;
- reduced motion;
- no generic design drift.

A passing build is not a passing visual review.
Write a mismatch ledger and keep iterating until no material visual mismatch remains.
