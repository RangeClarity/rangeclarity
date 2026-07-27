# Frozen Visual Token Contract

## Palette

| Token | Value | Frozen role |
|---|---:|---|
| `--rc-bg-deep` | `#07090B` | Deep canvas and chart |
| `--rc-bg` | `#0B0D10` | Main workspace |
| `--rc-surface-1` | `#111419` | Gate, dossier, Queue |
| `--rc-surface-2` | `#171A1F` | Selected Queue row |
| `--rc-surface-warm` | `#1B1814` | Reserved warm doctrine surface |
| `--rc-text` | `#F4EDDF` | Primary text |
| `--rc-text-soft` | `#E9DDC8` | Strong secondary text |
| `--rc-text-muted` | `#AAA397` | Body/supporting text |
| `--rc-text-faint` | `#817C74` | Metadata |
| `--rc-line` | `rgba(233,221,200,0.14)` | Default divider |
| `--rc-line-strong` | `rgba(233,221,200,0.24)` | Structural boundary |
| `--rc-amber` | `#E8A13D` | CLEAR only |
| `--rc-bronze` | `#B48755` | WATCH only |
| `--rc-skip` | `#989DA3` | SKIP only |
| `--rc-indigo` | `#8588B2` | Session/system context |
| `--rc-focus` | `#F4EDDF` | Focus-visible outline |

Amber, bronze, gray, and indigo roles are not interchangeable. Session Result never uses a chart-State token. No green/red State semantics are allowed.

## Typography

- Display: `Arial Narrow`, `Aptos Narrow`, `Roboto Condensed`, `Segoe UI`, sans-serif.
- UI: Inter, Geist, `Segoe UI`, Arial, sans-serif.
- Data: `IBM Plex Mono`, `Cascadia Mono`, Consolas, monospace.
- State: 52px desktop, 28–30px mobile.
- Missing Piece: 17px desktop, 13–14px mobile.
- State meaning: 14px desktop, 10–11px mobile.
- Body/detail: 12–13px.
- Metadata/labels: 10–11px.
- Visible text floor: 10px.

Mono is reserved for labels, provenance, position, State recognition, and compact system data. It is not decorative terminal styling.

## Geometry

- Rectangular bars, bands, rails, rows, gate, dossier, and Queue.
- One-pixel borders; 3px semantic seams.
- No glass blur, inflated radius, pill proliferation, or glow.
- Desktop gutters: 28px reference, 22px compact, 20px intermediate.
- Mobile gutters: 12px; 10px at ≤405px.
- Base spacing: 4px; primary steps 8, 12, 16, 20, 24, 28.

## Chart

- Grayscale candle tones `#B2AFA8` and `#858B92` with reduced opacity.
- Ivory structural trace at 38% opacity.
- Indigo slow average at 45% opacity.
- Ivory fast average at 22% opacity.
- Grid lines at 7% ivory opacity.

No on-chart semantic State color and no Evidence Lens annotation.

## Motion

- Small updates: 140ms ease.
- Drawer/sheet: 220ms restrained easing.
- Reduced motion: 0.001ms effective duration.
- No pulse, scale, State travel, count-up, perpetual animation, or celebration.

## Iconography

All chevrons and close marks are code-native SVGs using 1.4–1.6px strokes. No text glyph arrows, targets, rockets, sparkles, trading arrows, or action icons.

**VERDICT: PASS**

