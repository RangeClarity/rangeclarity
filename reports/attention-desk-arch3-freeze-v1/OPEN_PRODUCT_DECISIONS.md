# RangeClarity ARCH-3 Open Product Decisions

**Date:** 2026-07-15  
**Architecture effect:** None. These decisions do not reopen ARCH-3 or authorize runtime implementation.

## Decisions outside the architecture freeze

| ID | Open decision | Evidence required before resolution |
|---|---|---|
| OPD-01 | How does chart data enter the Attention Desk? | A proof of the smallest reliable data path and its operating cost. |
| OPD-02 | Is intake manual, screenshot-assisted, imported, integrated, or deliberately staged across those modes? | User workflow evidence plus feasibility and error-rate testing. |
| OPD-03 | Does the web layer receive chart State from Pine, a canonical backend, or manual input? | A single-source-of-truth contract that prevents State drift. |
| OPD-04 | Is the user Thesis authored before review or after reviewing evidence? | Observed user behavior showing which timing preserves independent judgment. |
| OPD-05 | Do Calibration notes persist beyond the current review session? | A validated memory use case, retention rule, and privacy decision. |
| OPD-06 | Does session history exist? | Evidence that history improves calibration without becoming performance theater. |
| OPD-07 | Does the minimum proof contain only Attention Desk or both Attention Desk and Report Card? | A proof-scope decision tied to the smallest testable product claim. |
| OPD-08 | Is authentication required for the minimum proof? | A data-boundary and participant-management need that cannot be served safely without it. |
| OPD-09 | What user evidence is required before runtime implementation? | Founder-approved research threshold, participant profile, success criteria, and disconfirming signals. |
| OPD-10 | What data contract would make an Evidence Lens defensible? | Verified mapping from a Missing Piece to a chart coordinate or bounded region, including provenance, confidence, and failure behavior. |

## Resolution guardrails

- No answer may introduce a new screen region, State, dossier section, Queue behavior, or ARCH-1 pattern.
- Evidence Lens feasibility remains `CONDITIONAL`; it stays out of the implementation allowlist until OPD-10 is resolved.
- Integration choices must not imply live synchronization, automatic recommendations, or production availability before those capabilities exist.
- A decision to build requires a separate implementation brief and explicit founder authorization.

## Verdict

The open questions are product, data, provenance, persistence, and proof-scope decisions. The ARCH-3 information architecture remains closed and frozen.

