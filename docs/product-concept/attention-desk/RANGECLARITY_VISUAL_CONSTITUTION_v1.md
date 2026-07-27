# RangeClarity — Visual Constitution

**Version:** v1.0 — founder review draft  
**Date:** 2026-07-15  
**Status:** VISUAL SYSTEM CANDIDATE — NOT APPROVED FOR IMPLEMENTATION  
**Applies to:** Product concepts, future web workspace, marketing product proof, onboarding materials, and implementation reviews.

---

## 1. Visual thesis

**Analytical restraint. Editorial authority. Operational clarity.**

RangeClarity should feel like a serious research instrument that removes noise.

The interface earns a premium character through:

- strong information hierarchy;
- disciplined typography;
- controlled density;
- exact spacing;
- quiet materials;
- one restrained accent;
- visible reasons;
- purposeful absence.

It must never rely on neon, market spectacle, decorative complexity, fake data, or endless cards.

---

## 2. Emotional character

The product should feel:

- calm;
- deliberate;
- intelligent;
- selective;
- serious;
- premium;
- quiet under pressure;
- trustworthy without pretending to be certain.

It should not feel:

- exciting for excitement’s sake;
- gamified;
- hyperactive;
- crypto-native;
- guru-like;
- coldly corporate;
- militaristic;
- synthetic or “AI dashboard” generic.

---

## 3. Signature visual idea

The recurring visual idea is **the clarity gate**:

- a bounded threshold;
- one selected object;
- visible rejection of noise;
- a narrow path from chart to State to reason;
- evidence arranged around one dominant question.

The gate may appear through:

- a focused rail;
- a vertical threshold line;
- a selected-row aperture;
- a reason column;
- a constrained amber marker;
- an intentional transition from many charts to one review.

Do not turn the gate into a decorative logo effect or glowing portal.

---

## 4. Color system

### Core surfaces

| Token | Value | Role |
|---|---:|---|
| `--rc-bg-deep` | `#07090B` | Deepest canvas |
| `--rc-bg` | `#0B0D10` | Primary background |
| `--rc-surface-1` | `#121519` | Main product surface |
| `--rc-surface-2` | `#171A1F` | Raised/selected surface |
| `--rc-surface-warm` | `#1B1814` | Editorial or doctrine band |
| `--rc-text` | `#F4EDDF` | Primary text |
| `--rc-text-soft` | `#E9DDC8` | Warm secondary emphasis |
| `--rc-text-muted` | `#AAA397` | Body and supporting text |
| `--rc-text-faint` | `#817C74` | Metadata and tertiary labels |

### Lines and depth

| Token | Value | Role |
|---|---:|---|
| `--rc-line` | `rgba(233,221,200,0.14)` | Default border/divider |
| `--rc-line-strong` | `rgba(233,221,200,0.24)` | Selected boundary |
| `--rc-shadow` | `0 18px 46px rgba(0,0,0,0.28)` | Rare elevated surface |

### Semantic accents

| Token | Value | Role |
|---|---:|---|
| `--rc-amber` | `#E8A13D` | CLEAR, conversion, selected proof |
| `--rc-bronze` | `#AA7D4C` | WATCH |
| `--rc-skip` | `#858A90` | SKIP |
| `--rc-indigo` | `#6F7191` | Desk/support/system context |

Rules:

- Amber is scarce.
- Amber does not fill large backgrounds.
- WATCH is bronze, not yellow.
- SKIP is desaturated gray, not red.
- CLEAR is amber, not green.
- Red and green are prohibited as product-State semantics.
- No rainbow, heatmap, or traffic-light palette.
- Color never carries the only explanation of State.

---

## 5. Typography

### Recommended practical stack

**Display:** `Inter Tight`, `Arial Narrow`, or a licensed condensed grotesk equivalent.  
**Body/UI:** `Inter` or `Geist Sans`.  
**Data/chrome:** `IBM Plex Mono`, `Geist Mono`, or `JetBrains Mono`.

### Hierarchy

- Product title: condensed, large, tightly tracked.
- Primary State: oversized but controlled.
- Missing Piece: strong sentence-scale heading.
- Section heading: editorial, not marketing-generic.
- Body: comfortable 1.55–1.7 line height.
- Labels: mono, uppercase only where useful.
- Data values: mono or tabular numerals.
- Controls: deliberate type size; never browser-default.
- Long all-caps strings are prohibited.

### Type behavior

- Use sentence case for most interface copy.
- Use uppercase for short structural labels only.
- Avoid excessive eyebrow labels.
- Avoid tiny pseudo-technical jargon.
- No decorative italics for emphasis.
- Use weight, spacing, and placement before color.

---

## 6. Grid and container system

### Desktop

- Design reference viewport: `1440 × 1024`.
- Maximum working width: `1280px`.
- Twelve-column grid.
- Outer gutter: `32–48px`.
- Primary workspace may use:
  - 3-column rail / evidence / inspector;
  - 2-column evidence / reasoning;
  - full-width report slab.

### Mobile

- Design reference viewport: `430 × 932`.
- Outer gutter: `16px`.
- Single primary reading path.
- Secondary inspector becomes a sheet, drawer, or subsequent panel.
- Main evidence appears before settings.
- No desktop miniaturization.

### Container rule

Use a surface only when it owns a meaningful task or evidence group.

Prefer:

- open canvas;
- rails;
- bands;
- rows;
- tables;
- one selected slab;
- one inspector;
- direct labels.

Avoid:

- nested cards;
- equal-weight bento grids;
- a card around every sentence;
- giant rounded containers around entire pages;
- floating panels with no analytical role.

---

## 7. Spacing system

Base unit: `4px`.

Recommended scale:

- `4`
- `8`
- `12`
- `16`
- `24`
- `32`
- `48`
- `64`
- `96`
- `128`

Rules:

- Related labels and values stay close.
- Unrelated evidence groups receive visible separation.
- Section rhythm alternates dense and open moments.
- Premium does not mean excessive empty space.
- Dense product areas require alignment precision, not more borders.

---

## 8. Shape language

- Radius range: `6–16px`.
- Primary workspace panels: `10–14px`.
- Large editorial slabs: up to `18px`.
- Pills are rare and functional.
- State chips may be compact pills.
- Most rows and rails remain rectangular.
- Avoid soft, playful, inflated geometry.
- Avoid glassmorphism.
- Avoid thick glowing outlines.
- Use one-pixel borders and restrained elevation.

---

## 9. State system

### SKIP

- Color: desaturated gray.
- Voice: calm refusal.
- Visual behavior: lower emphasis, but still readable.
- Never looks broken, dangerous, or negative.
- May dominate a session.

### WATCH

- Color: muted bronze.
- Voice: partial clarity with a binding constraint.
- Visual behavior: retained in the queue without urgency.
- Never pulses.
- Never uses “ready,” “forming opportunity,” or countdown behavior.

### CLEAR

- Color: restrained amber.
- Voice: attention permission.
- Visual behavior: rare, prominent, not celebratory.
- No confetti, glow burst, green check, or action CTA.
- A zero-CLEAR state must look intentionally complete.

---

## 10. Chart treatment

Charts are evidence, not decoration.

Rules:

- Grayscale candles or neutral line treatment.
- Subtle structure zones.
- No green/red candles in product concepts.
- No arrows.
- No entry, exit, stop, or target marks.
- No later price path.
- No “what happened next” visual.
- No fake real-time feed.
- Tickers and values are fictional or redacted.
- Grid lines remain subordinate.
- Product overlays use thin, quiet geometry.
- The chart may be visually cropped when the focus is explanation, not trading.

---

## 11. Data and score treatment

- State is primary.
- Missing Piece is secondary.
- Phase and Chase are context.
- Numeric score is subordinate and omitted by default in anchor concepts.
- No public score bands.
- No gauges, speedometers, donut progress, or gamified meters.
- Lens ceilings may be shown only in a diagnostic or educational concept.
- The weakest lens should be visually legible without suggesting additive voting.

---

## 12. Fox Seal

The Fox Seal is an intelligence mark, not a mascot.

Allowed uses:

- navigation brand mark;
- quiet document seal;
- selected-state stamp;
- gate/aperture center;
- empty-state watermark;
- onboarding signature.

Prohibited uses:

- cartoon fox character;
- expressive mascot poses;
- emoji treatment;
- repeated decorative pattern;
- animated eyes;
- crypto/NFT aesthetic;
- large hero illustration without analytical meaning.

The two amber eyes remain the only persistent brand-color detail inside the mark.

---

## 13. Iconography

- Use one consistent outline family.
- Stroke weight: approximately `1.5–2px`.
- Compact, geometric, and optically centered.
- Icons clarify navigation or actions only.
- No generic “sparkles” for intelligence.
- No rockets, lightning bolts, targets, crosshairs, trophies, or flames.
- No red/green arrows.
- Directional chevrons must be real SVG icons, not text glyphs.

---

## 14. Motion

Motion should clarify state or hierarchy.

Allowed:

- selected-row transition;
- inspector reveal;
- subtle evidence fade;
- chart-to-report continuity;
- state change crossfade;
- drawer/sheet movement;
- reduced-motion fallback.

Timing:

- small interaction: `120–160ms`;
- panel transition: `180–240ms`;
- guided concept sequence: up to `320ms`.

Prohibited:

- pulsing State badges;
- ambient particle effects;
- ticker-tape motion;
- looping gradients;
- parallax without explanatory value;
- celebratory CLEAR animation;
- motion that hides essential evidence.

---

## 15. Copy design

Copy is part of the interface.

Use:

- one question per screen;
- short explanatory sentences;
- direct labels beside evidence;
- explicit “does not mean” boundaries;
- visible current/concept classification.

Avoid:

- marketing paragraphs inside the product;
- fake metrics;
- pseudo-system jargon;
- dramatic market language;
- excessive tooltips;
- detached legends;
- generic headings such as “Powerful insights.”

---

## 16. Desktop workspace anatomy

Preferred Attention Desk composition:

1. Compact top command/header bar.
2. Left attention rail with bounded chart queue.
3. Dominant center evidence viewport.
4. Right reasoning inspector.
5. Optional bottom calibration/session strip.
6. No marketing navigation inside the product.
7. One active selection at a time.

The center viewport must visually dominate the combined rails.

---

## 17. Mobile workspace anatomy

Preferred mobile flow:

1. Session/state summary.
2. Selected chart identity.
3. State and Missing Piece.
4. Chart/evidence viewport.
5. Phase and Chase.
6. Thesis vs Evidence summary.
7. Calibration note.
8. Queue accessible through a sheet or dedicated view.

Rules:

- No three-column shrink.
- No horizontal scroll for core evidence.
- No hover-dependent information.
- Touch targets at least `44px`.
- The user can return from a sheet to the affected evidence.
- Dense tables become purposeful row stacks, not tiny grids.

---

## 18. Current/future visual labels

Every artifact includes a visible classification label using subdued mono typography.

Current labels:

- `CURRENT BETA PRODUCT`
- `CURRENT PAID MATERIAL`
- `CURRENT MANUAL HANDOFF`

Concept labels:

- `CONCEPT — NOT INCLUDED IN CURRENT BETA`
- `SCREEN CONCEPT — CURRENT MATERIAL, FUTURE INTERFACE`
- `HANDOFF CONCEPT — NOT A LIVE MEMBER PORTAL`

These labels are informational, not promotional badges.

---

## 19. Product proof

Approved proof types:

- real redacted product screenshot;
- fictional Report Card explicitly labeled;
- blank Journal;
- current paid material cover;
- lens-cap explanatory diagram;
- manual access sequence;
- controlled product prototype.

Rejected proof types:

- fake user quote;
- fake member count;
- fake live feed;
- fabricated score;
- outcome chart;
- real ticker recommendation;
- fake integration state;
- unverified “used by” claim.

---

## 20. Visual anti-patterns

Reject any concept that includes:

- generic fintech neon;
- green/red State semantics;
- equal-weight dashboard cards;
- glossy 3D coins or candlesticks;
- stock photography of traders;
- dark gradient plus random glow as the entire art direction;
- oversized numbers without explanatory value;
- fake AI assistant chat;
- market heatmap wallpaper;
- social activity;
- fake notifications;
- public Desk invite;
- “high conviction” wording;
- action buttons beside CLEAR;
- a product screen that resembles a landing page.

---

## 21. Concept review rubric

Score each direction from 1–5 on:

1. Product truth.
2. Attention hierarchy.
3. Premium restraint.
4. Distinctiveness.
5. Serious-system credibility.
6. Explanation quality.
7. Zero-CLEAR quality.
8. Desktop usefulness.
9. Mobile usefulness.
10. Implementation feasibility.
11. Current/future clarity.
12. Resistance to signal-product interpretation.

A direction cannot win with any score below 3 in Product truth, Explanation quality, Current/future clarity, or Resistance to signal-product interpretation.

---

## 22. Implementation fidelity rules

After founder approval:

- The accepted concept becomes the visual source of truth.
- No new visible copy without approval.
- No new sections or major components without approval.
- No palette reinterpretation.
- No cream/white substitution for dark surfaces.
- No extra glows, pills, gradients, or icons.
- Build components from extracted tokens.
- Implement one screen slice at a time.
- Compare browser screenshots against the accepted concept.
- Verify desktop and mobile independently.
- Keep a mismatch ledger until no material drift remains.

---

## 23. Approval gate

This Visual Constitution is not active until the founder approves:

- the visual thesis;
- palette;
- typography direction;
- State semantics;
- workspace anatomy;
- mobile reading path;
- Fox Seal treatment;
- anti-pattern list.

**Approval status:** NOT YET APPROVED.
