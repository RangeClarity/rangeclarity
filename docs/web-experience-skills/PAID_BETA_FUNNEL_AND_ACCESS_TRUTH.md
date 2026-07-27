# Paid Beta Funnel And Access Truth

## Purpose

Protect conversion clarity while preserving the exact paid beta offer, manual access process, and Free Preview limits.

## When To Use

Use this skill for pricing, CTAs, `/beta`, `/beta/free-access`, FAQ, email-copy-adjacent surfaces, plan cards, intake forms, access timeline, and any copy near checkout.

## What To Inspect

- `app/beta/page.tsx`
- `app/beta/beta.module.css`
- `app/beta/BetaSignupForm.tsx`
- `app/beta/free-access/page.tsx`
- `app/beta/free-access/FreeAccessForm.tsx`
- `app/beta/faq/page.tsx`
- `lib/payments/plans.ts` read-only unless explicitly approved
- `lib/notifyAdminEmail.ts` read-only unless explicitly scoped

## Implementation Principles

- Make the paid path obvious: choose plan, register, hosted Lemon Squeezy checkout, payment confirmation, manual review, TradingView grant.
- Keep Standard Beta and Extended Beta distinct by calibration depth, not market edge.
- Explain manual access as trust, not friction.
- Free Preview must remain preview/product updates/lead capture only.
- CTA labels should be action-oriented but truthful.
- Do not repeat the same plan inclusions three times on one screen.
- Reduce funnel density by separating "compare paths" from "submit request".

## Pass Criteria

- Standard Beta is exactly `$29.90`.
- Extended Beta is exactly `$49.90`.
- Checkout is hosted by Lemon Squeezy.
- TradingView access is manual after payment confirmation and review.
- Free Preview has no live TradingView access, no invite-only indicator access, no checkout, no trial, and no manual grant.
- CTAs route to real sections or pages.
- Paid beta success copy does not imply instant access.

## Fail Criteria

- Any `$19`, `$39`, `$29/mo`, `$49/mo`, "Pro Beta", or "7-Day Free Access".
- Any "instant access", "automatic access", "free TradingView access", or free manual grant implication.
- Any offer drift: Weekly Clarity Brief, full Report Card Vault, market commentary, charts to watch, private trading community, signal room.
- Any payment URL or plan ID change without explicit approval.

## RangeClarity Examples

- Good: "TradingView access is granted manually after payment confirmation and review."
- Good: "Access is not instant or automatic."
- Good: "Founder Calibration Notes are product calibration notes, not market commentary."
- Good: "Free Preview is preview only."
- Risky: "priority signals", "private watchlist", "weekly charts", "trade room".

## Forbidden Moves

- Do not edit checkout URLs, IDs, prices, or payment behavior without explicit approval.
- Do not invent benefits.
- Do not add public Discord/community claims.
- Do not make Free Preview feel like a trial.
- Do not bury manual access truth below the fold on `/beta`.

## Mobile Checks

- Are pricing cards scannable at 390px?
- Can a user understand Free vs Standard vs Extended without opening FAQ?
- Does the intake form sit after enough context but not too far below the fold?
- Does the manual access timeline stay short?

## Final Gate Questions

- Is the paid beta path clear enough to act on?
- Is every access claim true?
- Does Standard vs Extended feel valuable without implying market edge?
- Does Free Preview avoid live-access confusion?
- Did payment behavior remain untouched?

