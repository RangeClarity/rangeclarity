# Custom Skills — Founder Summary (v1)

One page. Four recommended skills, in build order. Nothing is implemented yet —
each gets built only when you say so, via `prompts/templates/create-approved-skill.md`.

## 1. `release-captain` — build this first
One command ("run release captain") chains every pre-release gate: internal
route gating audit, banned-copy scan, doctrine spot-check, lint/typecheck/build,
Playwright truth suite, commit readiness → one PASS / WARN / BLOCKED verdict.
**Saves:** ~30–45 min of manual checklisting per release candidate.
**Prevents:** the `/command-center` class of miss — an internal console
publicly reachable. (Status 2026-07-02: the finding was real at HEAD; the
gate now exists in the working tree, verified complete — it must ship in the
next commit, and this skill audits it forever.) Read-only, overnight-safe.
**Needs your approval:** no (read-only).

## 2. `visual-regression-pack`
Captures the desktop+mobile screenshot pack of the live funnel and greps for
design drift (teal remnants, glow over 8px, off-system colors, old fox art).
**Saves:** manual screenshotting before every AntiGravity review.
**Prevents:** slow visual drift out of the Clarity Gate system. Read-only.
**Needs your approval:** no.

## 3. `night-runner-conductor`
Builds and validates the nightly chain (release-captain → visual pack → census
→ e2e), stop-on-BLOCKED, and gives you a one-screen morning digest with the top
3 human actions. Only read-only steps can ever be chained — nights observe,
mornings change.
**Needs your approval:** once, to sign off the first chain manifest.

## 4. `clarity-brief-producer` — waits on your offer decision
If you approve the Extended Beta add-on (4 weekly RC Clarity Briefs, Vault,
Calibration Notes), this produces each week's brief from YOUR chart notes in a
fixed doctrine-safe format — it can never invent a read, and every issue ends
with the standing "no signals / permission, not prediction" block.
**Prevents:** fulfillment content drifting into advice under time pressure.
**Needs your approval:** yes — the offer itself, and your notes each week.

## Not building (and why)
Standalone stale-copy scanner (already inside census + e2e tests) · an
internal-route-gating skill (it's a one-off fix + release-captain audits it) ·
a Pine patch skill (Pine stays frozen; deliberate one-off prompts are safer) ·
social/acquisition content skill (your voice; templates yes, automation no).

## What I'd do next
1. `/command-center` gate is done in the working tree (env-gated 404 + noindex
   + noarchive, verified 2026-07-02) — just make sure it's in the next commit.
2. Say "build release-captain" — I'll use the create-approved-skill template.
