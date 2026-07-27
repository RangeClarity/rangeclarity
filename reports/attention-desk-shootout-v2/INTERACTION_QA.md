# Interaction QA

## Environment

- Primary browser path: in-app Browser attempted first.
- Browser availability: no backend available; discovery returned an empty list.
- Fallback: installed Playwright Chromium via `@playwright/test`, explicitly permitted by the brief.
- Prototype host: local, self-started static HTTP server inside the capture harness.
- Motion check: Playwright context with `reducedMotion: reduce`.

## Flow under test

`finalist loads → Q opens Queue → selected row receives focus → ArrowDown moves focus → Enter selects → identity/State/Missing Piece/chart update → Queue closes → State Gate receives focus → Q reopens → Escape closes → ledger receives focus`.

## Results

| Check | ARCH-1 | ARCH-3 |
|---|---:|---:|
| Queue opens by keyboard `Q` | PASS | PASS |
| Selected row receives initial focus | PASS | PASS |
| Arrow-key row navigation | PASS | PASS |
| Enter selects a different chart | PASS | PASS |
| Identity updates | PASS | PASS |
| State updates | PASS | PASS |
| Missing Piece updates | PASS | PASS |
| Chart evidence updates | PASS | PASS |
| Phase and Chase update | PASS | PASS |
| Session Result remains unchanged | PASS | PASS |
| Queue closes after selection | PASS | PASS |
| Focus lands on affected State Gate | PASS | PASS |
| Escape closes without selection | PASS | PASS |
| Escape returns focus to ledger | PASS | PASS |
| Reduced-motion path is complete | PASS | PASS |
| Relevant console/page errors | 0 | 0 |

ARCH-3 previous/next controls also update the selected object and enforce hard stops at charts 1 and 10. All open-sheet mobile controls and queue rows meet or exceed 44×44px.

## Accessibility implementation notes

- Queue is a modal dialog with inert background and focus trap.
- Ledger uses `aria-expanded` and a real SVG chevron.
- Queue rows use `role="option"` and `aria-selected`.
- State Gate is a labeled focus region.
- One polite live region announces identity, State, and Missing Piece.
- State uses word + fixed rail position + color; no State is color-only.
- Motion carries no unique information.

## Final verdict

Remaining risk: screen-reader testing used semantic/DOM inspection and interaction assertions, not a manual pass in NVDA/JAWS/VoiceOver.

SHOOTOUT_BUILD: PASS  
ARCH_1_READY_FOR_FOUNDER_REVIEW: YES  
ARCH_3_READY_FOR_FOUNDER_REVIEW: YES  
EVIDENCE_LENS_FEASIBILITY: CONDITIONAL  
ARCHITECTURE_DECISION: UNRESOLVED  
READY_FOR_DIRECTED_SYNTHESIS: YES  
READY_FOR_IMPLEMENTATION: NO

