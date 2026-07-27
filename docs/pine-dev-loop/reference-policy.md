# Reference Policy — RC-1 Pine Development Loop

How STATE 4 chooses and records references. The goal: fixes are grounded in **official, current**
sources, and the loop never *pretends* to have checked something it didn't.

---

## 1. Source hierarchy (highest trust first)

1. **Official TradingView Pine Script v6 documentation** — language reference, the specific
   function/type page, migration/version notes. This is the default and preferred source.
2. **The exact error text** from the TradingView editor — treated as ground truth for compile issues.
3. **The live target file** — existing working patterns in `rangeclarity_beta_demo.pine` are a valid
   reference for house style and for how an object's lifecycle is already handled.
4. **RangeClarity product docs / memory** — for doctrine, Patch C state, mode rules (not for Pine syntax).
5. **Reputable community sources** (TradingView-published scripts, well-known Pine authors) — **only when
   official docs are insufficient**, and flagged as such.

**Do not** use random forum snippets, AI-generated blog posts, or unattributed Stack-Overflow-style
answers as the basis for a change unless nothing official covers it — and if you must, mark it clearly
and prefer to verify against a compile.

---

## 2. Availability rules

### If web search / fetch IS available
- Consult official docs first; open the specific page for the function/type in question.
- **Record every URL** used in the iteration report under "References consulted", with a one-line note
  of what it confirmed.
- Prefer primary pages (`reference` / `language`) over aggregations.

### If web search / fetch is NOT available
- Do **not** claim any reference was checked.
- Write a **"Reference queries needed"** block in the iteration report: the exact search queries and the
  exact doc pages to open, phrased so Dean (or a later session) can run them verbatim.
- Proceed only with what can be verified locally (the file itself, the error text), and mark any
  remaining uncertainty as an open risk.

---

## 3. Canonical query set (starting points)

Use these as templates; substitute the specific symbol/function/error.

**Pine reference (official docs):**
- `TradingView Pine Script v6 reference <function>` (e.g. `label.new`, `table.cell`, `plotshape`,
  `polyline.new`, `box.set_lefttop`, `ta.dmi`, `ta.pivothigh`, `barstate.islast`)
- `Pine Script v6 max_labels_count max_lines_count max_boxes_count`
- `Pine Script v6 display display.none input`
- `Pine Script v6 tables position fixed to screen`
- `Pine Script v6 <exact error message text in quotes>`

**Behavior / doctrine (internal):**
- Patch C state → memory + `reports/pine-dev-loop/iteration-000-baseline.md`
- Mode rules (Essential/Pro/Debug) → the baseline report's "visual layers" section

---

## 4. Recording format (paste into the iteration report)

```
### References consulted (iteration NNN)
- [OK] <title> — <url> — confirmed: <one line>
- [OK] target file lines <a>-<b> — pattern reused: <one line>

### Reference queries needed (if web unavailable)
- QUERY: "<verbatim query>"  → expect: <what to confirm>
- DOC:   <exact page to open> → expect: <what to confirm>
```

Never leave STATE 4 with an empty references section on a category A/B/C/G/J issue — those are the
categories where an unverified assumption most often causes a bad patch.
