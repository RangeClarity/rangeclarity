import { NextResponse } from "next/server";
import { createBetaSignup, saveBetaSignup } from "@/lib/betaStore";
import type { BetaSignup } from "@/lib/betaStore";
import { saveSignupCapture } from "@/lib/betaSignupCapture";
import { notifyAdminBetaSignup, confirmUserBetaSignup } from "@/lib/notifyAdminEmail";
import type { SendResult } from "@/lib/notifyAdminEmail";

export const runtime = "nodejs";

type Payload = {
  name?: unknown;
  email?: unknown;
  tvUsername?: unknown;
  tradingViewUsername?: unknown;
  userType?: unknown;
  plan?: unknown;
  selectedPlan?: unknown;
  notes?: unknown;
  consent?: unknown;
  source?: unknown;
  company?: unknown; // honeypot
};

type StoreResult =
  | { status: "added" | "duplicate"; signup: BetaSignup; stored: true }
  | { status: "storage_failed"; signup: BetaSignup; stored: false; error: string };

function safeError(err: unknown) {
  if (err instanceof Error) {
    return {
      message: err.message,
      code: (err as NodeJS.ErrnoException).code,
    };
  }
  return { message: "unknown error" };
}

function runtimeEnvironment() {
  return (
    process.env.VERCEL_ENV ??
    process.env.NODE_ENV ??
    (process.env.VERCEL ? "vercel" : "unknown")
  );
}

/**
 * Presence-only snapshot of the server env this route depends on.
 * Logs BOOLEANS, never secret values. All read server-side (runtime = nodejs;
 * none are NEXT_PUBLIC_, so they never reach the browser).
 */
function emailEnvPresence() {
  return {
    hasResendKey: Boolean(process.env.RESEND_API_KEY?.trim()),
    hasEmailFrom: Boolean((process.env.EMAIL_FROM ?? process.env.RESEND_FROM)?.trim()),
    hasAdminEmail: Boolean(process.env.ADMIN_NOTIFICATION_EMAIL?.trim()), // a built-in default also exists
    hasSupabaseUrl: Boolean(process.env.SUPABASE_URL?.trim()),
    hasSupabaseKey: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()),
  };
}

function logResend(kind: "admin" | "user", signupId: string, result: SendResult) {
  if (result.sent) {
    console.log("[beta-signup] resend success", { kind, signupId });
  } else {
    console.warn("[beta-signup] resend failure", {
      kind,
      signupId,
      skipped: result.skipped,
      error: result.error,
    });
  }
}

async function tryStoreSignup(signup: BetaSignup): Promise<StoreResult> {
  try {
    const result = await saveBetaSignup(signup);
    return { ...result, stored: true };
  } catch (err) {
    const error = safeError(err);
    // Ephemeral .data file (best-effort on serverless); never gates success.
    console.error("[beta-signup] ephemeral store failed", {
      signupId: signup.id,
      code: error.code,
      message: error.message,
    });
    return {
      status: "storage_failed",
      signup,
      stored: false,
      error: error.message,
    };
  }
}

export async function POST(request: Request) {
  console.log("[beta-signup] start", { environment: runtimeEnvironment() });

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    console.warn("[beta-signup] returning failure", { reason: "invalid_json", status: 400 });
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.trim() !== "") {
    // Honeypot: bots (or aggressive browser autofill) fill this hidden field.
    // Return benign success and capture nothing. This is the ONE intentional
    // success-without-capture path; logged so it is diagnosable in Vercel.
    console.warn("[beta-signup] honeypot triggered; returning benign success without capture");
    return NextResponse.json({ ok: true, status: "added" });
  }

  console.log("[beta-signup] env check", emailEnvPresence());

  const planRaw =
    typeof body.selectedPlan === "string"
      ? body.selectedPlan
      : typeof body.plan === "string"
        ? body.plan
        : undefined;

  try {
    const signup = createBetaSignup({
      name: typeof body.name === "string" ? body.name : "",
      email: body.email,
      tradingViewUsername: body.tradingViewUsername ?? body.tvUsername,
      userType: typeof body.userType === "string" ? body.userType : "other",
      selectedPlan: planRaw,
      notes: typeof body.notes === "string" ? body.notes : undefined,
      consentAccepted: body.consent,
      source: typeof body.source === "string" ? body.source : "beta-landing",
      environment: runtimeEnvironment(),
      userAgent: request.headers.get("user-agent"),
    });

    const storeResult = await tryStoreSignup(signup);

    console.log("[beta-signup] sending user email", { signupId: signup.id });
    const userEmail = await confirmUserBetaSignup(signup);
    logResend("user", signup.id, userEmail);

    console.log("[beta-signup] sending admin email", { signupId: signup.id });
    const adminEmail = await notifyAdminBetaSignup(signup, {
      environment: runtimeEnvironment(),
      storedLocally: storeResult.stored,
      storageStatus: storeResult.status,
      userConfirmation: userEmail,
      userAgent: signup.userAgent,
    });
    logResend("admin", signup.id, adminEmail);

    const durableCapture = await saveSignupCapture({
      id: signup.id,
      email: signup.email,
      tradingViewUsername: signup.tradingViewUsername,
      fullName: signup.name,
      selectedPlan: signup.selectedPlan,
      signupType: signup.signupType,
      note: signup.notes,
      consent: signup.consentAccepted,
      source: signup.source,
      environment: signup.environment,
      userAgent: signup.userAgent,
      userEmail,
      adminEmail,
      createdAt: signup.createdAt,
    });
    if (!durableCapture.saved) {
      console.warn("[beta-signup] durable Supabase capture unavailable", {
        signupId: signup.id,
        skipped: "skipped" in durableCapture ? durableCapture.skipped : undefined,
        error: "error" in durableCapture ? durableCapture.error : undefined,
      });
    }

    // SUCCESS GATE (product policy): a beta signup succeeds once the lead has been
    // SAVED. Capture is ranked by durability: Supabase row > admin email (Resend) >
    // local .data store. The confirmation/admin emails are best-effort and must NOT
    // block the user. We only fail the request if the lead could not be persisted
    // ANYWHERE (true storage failure with no durable fallback).
    const durableCaptured = adminEmail.sent || durableCapture.saved;
    const captured = durableCaptured || storeResult.stored;

    if (!captured) {
      // Held nowhere: local store write failed AND no durable channel accepted it.
      // This is the only genuine failure — surface a clean, non-sensitive error.
      console.error("[beta-signup] capture failed: signup not persisted to any store", {
        signupId: signup.id,
        storageStatus: storeResult.status,
        storedLocally: storeResult.stored,
        durableCaptureSaved: durableCapture.saved,
        adminEmailSent: adminEmail.sent,
        adminEmailSkipped: adminEmail.skipped,
        adminEmailError: adminEmail.error,
        userEmailSent: userEmail.sent,
        userEmailSkipped: userEmail.skipped,
        userEmailError: userEmail.error,
      });
      console.warn("[beta-signup] returning failure", { signupId: signup.id, status: 500 });
      return NextResponse.json(
        {
          ok: false,
          status: "not_saved",
          error: "We couldn't save your request right now. Please try again in a moment.",
        },
        { status: 500 },
      );
    }

    const capturedBy = durableCapture.saved
      ? "supabase"
      : adminEmail.sent
        ? "admin_email"
        : "local_store";

    if (!durableCaptured) {
      // Saved only to the ephemeral local store. Fine for local dev, but on serverless
      // this file is wiped between invocations — warn loudly so a durable channel
      // (RESEND_API_KEY + EMAIL_FROM, or SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY) gets configured.
      console.warn(
        "[beta-signup] captured to ephemeral local store only; configure email or Supabase for durable capture",
        {
          signupId: signup.id,
          environment: runtimeEnvironment(),
          adminEmailSkipped: adminEmail.skipped,
          adminEmailError: adminEmail.error,
          durableCaptureSkipped: "skipped" in durableCapture ? durableCapture.skipped : undefined,
        },
      );
    }

    console.log("[beta-signup] returning success", {
      signupId: signup.id,
      capturedBy,
      durable: durableCaptured,
      userEmailSent: userEmail.sent,
    });
    return NextResponse.json({
      ok: true,
      status: storeResult.status,
      id: signup.id,
      plan: signup.selectedPlan,
      capturedBy,
    });
  } catch (err) {
    const code = err instanceof Error ? err.message : "error";
    if (code === "invalid_email") {
      console.warn("[beta-signup] returning failure", { reason: code, status: 422 });
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
    }
    if (code === "invalid_tv_username") {
      console.warn("[beta-signup] returning failure", { reason: code, status: 422 });
      return NextResponse.json({ ok: false, error: "Please enter your TradingView username." }, { status: 422 });
    }
    if (code === "invalid_name") {
      console.warn("[beta-signup] returning failure", { reason: code, status: 422 });
      return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 422 });
    }
    if (code === "missing_consent") {
      console.warn("[beta-signup] returning failure", { reason: code, status: 422 });
      return NextResponse.json(
        { ok: false, error: "Please confirm the access + disclaimer checkbox." },
        { status: 422 },
      );
    }

    console.error("[beta-signup] request failed", safeError(err));
    console.warn("[beta-signup] returning failure", { reason: "exception", status: 500 });
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again, or contact support." },
      { status: 500 },
    );
  }
}
