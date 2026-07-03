import { NextResponse } from "next/server";
import { addEntry, normalizeEmail } from "@/lib/waitlist";

/**
 * DEPRECATED (2026-07-02): legacy waitlist capture from the pre-beta landing
 * page. The live funnel captures leads via /api/beta-signup (paid + Free
 * Preview plan) and /api/free-access (Free Preview page). The only remaining
 * consumer is components/WaitlistForm.tsx, used solely by the env-gated
 * legacy design route app/designs/meme-fintech. Kept functional so nothing
 * breaks; responses now carry a deprecation marker. Remove the route,
 * WaitlistForm, and lib/waitlist together once the legacy designs are retired.
 */
// File-based persistence requires the Node.js runtime (not Edge).
export const runtime = "nodejs";

const DEPRECATION = {
  deprecated: true,
  note: "Legacy endpoint. Use the beta signup at /beta or the Free Preview at /beta/free-access.",
} as const;

type Payload = {
  email?: unknown;
  source?: unknown;
  // Honeypot: real users never fill this hidden field.
  company?: unknown;
};

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Silently accept-and-ignore bots that trip the honeypot.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true, status: "added", ...DEPRECATION });
  }

  const email = normalizeEmail(body.email);
  if (!email) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 422 },
    );
  }

  const source = typeof body.source === "string" ? body.source.slice(0, 64) : "landing";

  try {
    const { status } = await addEntry(email, source);
    return NextResponse.json({ ok: true, status, ...DEPRECATION });
  } catch (err) {
    console.error("waitlist: failed to persist entry", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
