/**
 * Email via the Resend HTTP API (no SDK dependency).
 * Missing or rejected email configuration is reported to the caller.
 */
import type { FreeAccessRequest } from "@/lib/freeAccessStore";
import type { BetaSignup } from "@/lib/betaStore";
import { PLAN_CONFIG } from "@/lib/payments/plans";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_ADMIN_NOTIFICATION_EMAIL = "dean7lich@gmail.com";
const DEFAULT_SITE_URL = "https://rangeclarity.com";

export type SendResult = { sent: boolean; skipped?: string; error?: string };

type EmailPayload = {
  to: string;
  subject: string;
  text: string;
  html?: string;
};

export type AdminFreeAccessEmailContext = {
  environment: string;
  storedLocally: boolean;
  storageStatus: string;
  userConfirmation: SendResult;
  userAgent?: string;
};

function envValue(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

function siteUrl() {
  const explicit = envValue("NEXT_PUBLIC_SITE_URL") ?? envValue("SITE_URL");
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercelUrl = envValue("VERCEL_URL");
  if (vercelUrl) return `https://${vercelUrl.replace(/\/+$/, "")}`;
  return DEFAULT_SITE_URL;
}

function emailLogoUrl() {
  return envValue("EMAIL_LOGO_URL") ?? `${siteUrl()}/brand/fox-badge.png`;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function optional(value: string | undefined) {
  return value?.trim() || "(not provided)";
}

function sendResultLabel(result: SendResult) {
  if (result.sent) return "sent";
  return result.error ?? result.skipped ?? "not sent";
}

function planLabel(plan: string) {
  return plan in PLAN_CONFIG
    ? `${PLAN_CONFIG[plan as keyof typeof PLAN_CONFIG].label} (${PLAN_CONFIG[plan as keyof typeof PLAN_CONFIG].price})`
    : plan;
}

async function send({ to, subject, text, html }: EmailPayload): Promise<SendResult> {
  const key = envValue("RESEND_API_KEY");
  const from = envValue("EMAIL_FROM") ?? envValue("RESEND_FROM");
  if (!key) return { sent: false, skipped: "RESEND_API_KEY not set (dry-run)" };
  if (!from) return { sent: false, skipped: "EMAIL_FROM not set" };
  if (!to) return { sent: false, skipped: "recipient missing" };
  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, text, html }),
    });
    if (!res.ok) {
      const detail = (await res.text().catch(() => "")).trim().slice(0, 500);
      return {
        sent: false,
        error: detail ? `Resend HTTP ${res.status}: ${detail}` : `Resend HTTP ${res.status}`,
      };
    }
    return { sent: true };
  } catch (err) {
    return { sent: false, error: err instanceof Error ? err.message : "send failed" };
  }
}

export function notifyAdminFreeAccess(
  req: FreeAccessRequest,
  context: AdminFreeAccessEmailContext,
): Promise<SendResult> {
  const admin = envValue("ADMIN_NOTIFICATION_EMAIL") ?? DEFAULT_ADMIN_NOTIFICATION_EMAIL;
  const subject = "New RangeClarity Free Preview Signup";
  const consent = req.consentAccepted ? "Yes" : "Unknown";
  const userConfirmationStatus = sendResultLabel(context.userConfirmation);
  const body = [
    "New RangeClarity Free Preview signup (lead / product-update capture).",
    "",
    `User email: ${req.email}`,
    `TradingView username: ${req.tradingViewUsername}`,
    `Full name: ${optional(req.fullName)}`,
    `Note: ${optional(req.note)}`,
    `Timestamp: ${req.createdAt}`,
    `Consent accepted: ${consent}`,
    `Source: ${req.source ?? "free-access"}`,
    `Selected plan: ${req.selectedPlan}`,
    `Signup type: ${req.signupType}`,
    `Environment: ${context.environment}`,
    `User agent: ${optional(context.userAgent ?? req.userAgent)}`,
    `Local dev audit record: ${context.storedLocally ? "written" : "not written"} (${context.storageStatus})`,
    `User confirmation email: ${userConfirmationStatus}`,
    "",
    "ACTION: Free Preview is lead / product-update capture only. Do NOT grant invite-only",
    "TradingView indicator access and do NOT grant private Beta Desk access for this signup.",
    "Add the email to the preview updates list; the TradingView username is kept on file in",
    "case they later join the paid beta.",
  ].join("\n");
  const html = `
    <div style="margin:0;background:#05080d;color:#e7eef8;font-family:Inter,Arial,sans-serif;padding:28px;">
      <div style="max-width:640px;margin:0 auto;border:1px solid #173042;border-radius:18px;overflow:hidden;background:#080d15;">
        <div style="padding:24px 26px;border-bottom:1px solid #173042;">
          <div style="font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#35f0d0;">RangeClarity Admin</div>
          <h1 style="margin:10px 0 0;font-size:24px;line-height:1.25;color:#ffffff;">New Free Preview signup</h1>
        </div>
        <div style="padding:24px 26px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.55;">
            <tr><td style="padding:8px 0;color:#91a4b8;">Email</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(req.email)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">TradingView username</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(req.tradingViewUsername)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Full name</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(optional(req.fullName))}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Note</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(optional(req.note))}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Timestamp</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(req.createdAt)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Consent accepted</td><td style="padding:8px 0;color:#ffffff;">${consent}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Source</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(req.source ?? "free-access")}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Selected plan</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(req.selectedPlan)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Signup type</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(req.signupType)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Environment</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(context.environment)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">User agent</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(optional(context.userAgent ?? req.userAgent))}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Local dev audit record</td><td style="padding:8px 0;color:#ffffff;">${context.storedLocally ? "written" : "not written"} (${escapeHtml(context.storageStatus)})</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">User confirmation email</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(userConfirmationStatus)}</td></tr>
          </table>
          <p style="margin:22px 0 0;padding:14px 16px;border-radius:12px;background:#0e1724;color:#d8e7f5;">
            Action: Free Preview is lead / product-update capture only. Do <strong>not</strong> grant
            invite-only TradingView access for this signup. Add the email to the preview updates list;
            the TradingView username stays on file in case they later join the paid beta.
          </p>
        </div>
      </div>
    </div>
  `;
  return send({ to: admin, subject, text: body, html });
}

export function confirmUserFreeAccess(req: FreeAccessRequest): Promise<SendResult> {
  const subject = "Welcome to the RangeClarity Free Preview";
  const body = [
    "Hi,",
    "",
    "Thanks for joining the RangeClarity Free Preview.",
    "",
    "The Free Preview gives you a feel for the read: docs, sample Report Cards, and product",
    "updates while the beta evolves.",
    "",
    "To be clear about what the Free Preview is NOT: it does not include live TradingView",
    "access, and no invite-only indicator is added to your TradingView account on the free tier.",
    "It also does not include private Beta Desk access — that is a paid-beta benefit granted",
    "after payment confirmation and manual review.",
    "",
    `We kept your TradingView username on file (${req.tradingViewUsername}) in case you later`,
    "join the paid beta — live chart triage is part of the paid beta, with checkout hosted by",
    "Lemon Squeezy and TradingView access granted manually after payment confirmation and review.",
    "",
    `Ready for live triage on your own charts? ${siteUrl()}/beta`,
    "",
    "Follow the build on X: https://x.com/GetRangeClarity",
    "",
    "RangeClarity is a market-structure visualization tool. It does not provide financial advice, buy/sell signals, predictions, or guaranteed results.",
    "",
    "Thanks,",
    "RangeClarity",
  ].join("\n");
  const safeUsername = escapeHtml(req.tradingViewUsername);
  const html = `
    <div style="margin:0;background:#03070c;color:#e8f2fb;font-family:Inter,Arial,sans-serif;padding:32px 18px;">
      <div style="max-width:620px;margin:0 auto;border:1px solid #183348;border-radius:22px;overflow:hidden;background:linear-gradient(180deg,#0b121d 0%,#060a10 100%);">
        <div style="padding:30px 28px 20px;text-align:center;border-bottom:1px solid #183348;">
          <img src="${escapeHtml(emailLogoUrl())}" alt="RangeClarity" width="72" height="72" style="display:block;margin:0 auto 16px;border-radius:18px;" />
          <div style="font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#35f0d0;">Free Preview</div>
          <h1 style="margin:10px 0 0;font-size:28px;line-height:1.18;color:#ffffff;">Welcome to the RangeClarity Free Preview</h1>
        </div>
        <div style="padding:28px;">
          <p style="margin:0 0 16px;font-size:16px;line-height:1.65;color:#d7e5f2;">Thanks for joining the Free Preview — a feel for the read: docs, sample Report Cards, and product updates while the beta evolves.</p>
          <p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#c8d6e3;">
            To be clear about what the Free Preview is <strong>not</strong>: it does not include live TradingView access, and no invite-only indicator is added to your TradingView account on the free tier.
          </p>
          <div style="margin:18px 0;padding:16px;border-radius:14px;background:#0c1622;border:1px solid #1d3a50;">
            <div style="font-size:12px;letter-spacing:0.13em;text-transform:uppercase;color:#91a4b8;">TradingView username on file</div>
            <div style="margin-top:6px;font-size:18px;color:#ffffff;font-weight:700;">${safeUsername}</div>
            <div style="margin-top:8px;font-size:13px;line-height:1.55;color:#91a4b8;">Kept in case you later join the paid beta — invite-only access is granted to this exact username.</div>
          </div>
          <p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#c8d6e3;">
            Ready for live triage on your own charts? The paid beta is the path: checkout is hosted by Lemon Squeezy, and TradingView access is granted manually after payment confirmation and review. The Free Preview does not include private Beta Desk access.
          </p>
          <p style="margin:0 0 18px;">
            <a href="${escapeHtml(`${siteUrl()}/beta`)}" style="display:inline-block;padding:12px 18px;border-radius:12px;background:#35f0d0;color:#04210f;font-weight:700;text-decoration:none;">Get Beta Access</a>
          </p>
          <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#9fb1c3;">
            Follow the build on X: <a href="https://x.com/GetRangeClarity" style="color:#35f0d0;">x.com/GetRangeClarity</a> — product updates, release notes, and RangeClarity thinking.
          </p>
          <p style="margin:20px 0 0;padding:14px 16px;border-radius:14px;background:#071018;color:#9fb1c3;font-size:13px;line-height:1.55;">
            RangeClarity is an educational market-structure visualization tool. No financial advice. No buy/sell signals. No predictions. No guaranteed results.
          </p>
        </div>
      </div>
    </div>
  `;
  return send({ to: req.email, subject, text: body, html });
}

export type AdminBetaSignupEmailContext = {
  environment: string;
  storedLocally: boolean;
  storageStatus: string;
  userConfirmation: SendResult;
  userAgent?: string;
};

export function confirmUserBetaSignup(signup: BetaSignup): Promise<SendResult> {
  const plan =
    signup.selectedPlan in PLAN_CONFIG
      ? PLAN_CONFIG[signup.selectedPlan as keyof typeof PLAN_CONFIG]
      : undefined;
  const isPaid = plan?.paid ?? false;
  const checkoutLink = plan?.manualPaymentLink ?? null;
  const subject = isPaid
    ? "Welcome to RangeClarity — Complete Your Secure Checkout"
    : "Welcome to RangeClarity — You're On the Free Preview List";
  const nextSteps = isPaid
    ? [
        "Next step: complete the secure checkout hosted by Lemon Squeezy.",
        ...(checkoutLink ? [`Checkout link: ${checkoutLink}`] : []),
        "",
        "After payment confirmation, TradingView access is reviewed and granted manually —",
        "usually within 24-48 hours during beta. Your access begins once your invite is added.",
        "",
        "After payment confirmation and manual review, you may also receive access to the",
        "private RangeClarity Beta Desk — used for onboarding, setup help, product feedback,",
        "and calibration examples. The invite is sent manually; it is not instant.",
      ]
    : [
        "Free Preview is preview only: preview notes, sample Report Card previews, and product",
        "updates. It does not include live TradingView access, the invite-only indicator, or",
        "private Beta Desk access.",
        "",
        `Ready for live triage on your own charts? ${siteUrl()}/beta`,
        "",
        "Follow the build on X: https://x.com/GetRangeClarity",
      ];
  const body = [
    "Hi,",
    "",
    "Thanks for requesting access to the RangeClarity beta.",
    "",
    `Selected plan: ${planLabel(signup.selectedPlan)}`,
    `TradingView username received: ${signup.tradingViewUsername}`,
    "",
    ...nextSteps,
    "",
    "RangeClarity is an educational market-structure visualization tool. No financial advice, no buy/sell signals, no predictions, no guaranteed results.",
    "",
    "Thanks,",
    "RangeClarity",
  ].join("\n");
  const html = `
    <div style="margin:0;background:#03070c;color:#e8f2fb;font-family:Inter,Arial,sans-serif;padding:32px 18px;">
      <div style="max-width:620px;margin:0 auto;border:1px solid #183348;border-radius:22px;overflow:hidden;background:linear-gradient(180deg,#0b121d 0%,#060a10 100%);">
        <div style="padding:30px 28px 20px;text-align:center;border-bottom:1px solid #183348;">
          <img src="${escapeHtml(emailLogoUrl())}" alt="RangeClarity" width="72" height="72" style="display:block;margin:0 auto 16px;border-radius:18px;" />
          <div style="font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#35f0d0;">Request received</div>
          <h1 style="margin:10px 0 0;font-size:28px;line-height:1.18;color:#ffffff;">Welcome to RangeClarity</h1>
        </div>
        <div style="padding:28px;">
          <p style="margin:0 0 16px;font-size:16px;line-height:1.65;color:#d7e5f2;">Thanks for requesting access to the RangeClarity beta.</p>
          <div style="margin:18px 0;padding:16px;border-radius:14px;background:#0c1622;border:1px solid #1d3a50;">
            <div style="font-size:12px;letter-spacing:0.13em;text-transform:uppercase;color:#91a4b8;">Selected plan</div>
            <div style="margin-top:6px;font-size:18px;color:#ffffff;font-weight:700;">${escapeHtml(planLabel(signup.selectedPlan))}</div>
            <div style="margin-top:14px;font-size:12px;letter-spacing:0.13em;text-transform:uppercase;color:#91a4b8;">TradingView username received</div>
            <div style="margin-top:6px;font-size:18px;color:#ffffff;font-weight:700;">${escapeHtml(signup.tradingViewUsername)}</div>
          </div>
          ${
            isPaid
              ? `<p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#c8d6e3;">
            Next step: complete the secure checkout hosted by Lemon Squeezy. After payment
            confirmation, TradingView access is reviewed and granted manually — usually within
            24-48 hours during beta.
          </p>
          ${
            checkoutLink
              ? `<p style="margin:0 0 18px;">
            <a href="${escapeHtml(checkoutLink)}" style="display:inline-block;padding:12px 18px;border-radius:12px;background:#35f0d0;color:#04210f;font-weight:700;text-decoration:none;">Complete secure checkout</a>
          </p>`
              : ""
          }
          <p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#c8d6e3;">
            Your access begins once your invite is added. If your TradingView username is not exact, reply to this email with the correct username.
          </p>
          <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#9fb1c3;">
            After payment confirmation and manual review, you may also receive access to the private RangeClarity Beta Desk — onboarding, setup help, product feedback, and calibration examples. The invite is sent manually; it is not instant.
          </p>`
              : `<p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#c8d6e3;">
            Free Preview is preview only: docs, sample Report Cards, and product updates. It does
            not include live TradingView access or the invite-only indicator.
          </p>
          <p style="margin:0 0 18px;">
            <a href="${escapeHtml(`${siteUrl()}/beta`)}" style="display:inline-block;padding:12px 18px;border-radius:12px;background:#35f0d0;color:#04210f;font-weight:700;text-decoration:none;">Get Beta Access</a>
          </p>`
          }
          <p style="margin:20px 0 0;padding:14px 16px;border-radius:14px;background:#071018;color:#9fb1c3;font-size:13px;line-height:1.55;">
            RangeClarity is an educational market-structure visualization tool. No financial advice. No buy/sell signals. No predictions. No guaranteed results.
          </p>
        </div>
      </div>
    </div>
  `;
  return send({ to: signup.email, subject, text: body, html });
}

export function notifyAdminBetaSignup(
  signup: BetaSignup,
  context: AdminBetaSignupEmailContext,
): Promise<SendResult> {
  const admin = envValue("ADMIN_NOTIFICATION_EMAIL") ?? DEFAULT_ADMIN_NOTIFICATION_EMAIL;
  const subject = "New RangeClarity Beta Signup";
  const consent = signup.consentAccepted ? "Yes" : "Unknown";
  const userConfirmationStatus = sendResultLabel(context.userConfirmation);
  const body = [
    "New RangeClarity beta signup.",
    "",
    `Email: ${signup.email}`,
    `TradingView username: ${signup.tradingViewUsername}`,
    `Full name: ${optional(signup.name)}`,
    `Selected plan: ${planLabel(signup.selectedPlan)}`,
    `Signup type: ${signup.signupType}`,
    `Note: ${optional(signup.notes)}`,
    `Timestamp: ${signup.createdAt}`,
    `Consent accepted: ${consent}`,
    `Source: ${signup.source ?? "beta-landing"}`,
    `Environment: ${context.environment}`,
    `User agent: ${optional(context.userAgent ?? signup.userAgent)}`,
    `Local dev audit record: ${context.storedLocally ? "written" : "not written"} (${context.storageStatus})`,
    `User confirmation email: ${userConfirmationStatus}`,
    "",
    "ACTION: for paid plans, verify the Lemon Squeezy payment is confirmed BEFORE granting",
    "invite-only TradingView access. After payment confirmation and manual review, send the",
    "private Beta Desk invite manually when appropriate. Free Preview signups get product",
    "updates only — do not grant invite-only access or Private Beta Desk access on the free tier.",
  ].join("\n");
  const html = `
    <div style="margin:0;background:#05080d;color:#e7eef8;font-family:Inter,Arial,sans-serif;padding:28px;">
      <div style="max-width:680px;margin:0 auto;border:1px solid #173042;border-radius:18px;overflow:hidden;background:#080d15;">
        <div style="padding:24px 26px;border-bottom:1px solid #173042;">
          <div style="font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#35f0d0;">RangeClarity Admin</div>
          <h1 style="margin:10px 0 0;font-size:24px;line-height:1.25;color:#ffffff;">New beta signup</h1>
        </div>
        <div style="padding:24px 26px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.55;">
            <tr><td style="padding:8px 0;color:#91a4b8;">Email</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(signup.email)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">TradingView username</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(signup.tradingViewUsername)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Full name</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(optional(signup.name))}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Selected plan</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(planLabel(signup.selectedPlan))}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Signup type</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(signup.signupType)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Note</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(optional(signup.notes))}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Timestamp</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(signup.createdAt)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Consent accepted</td><td style="padding:8px 0;color:#ffffff;">${consent}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Source</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(signup.source ?? "beta-landing")}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Environment</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(context.environment)}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">User agent</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(optional(context.userAgent ?? signup.userAgent))}</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">Local dev audit record</td><td style="padding:8px 0;color:#ffffff;">${context.storedLocally ? "written" : "not written"} (${escapeHtml(context.storageStatus)})</td></tr>
            <tr><td style="padding:8px 0;color:#91a4b8;">User confirmation email</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(userConfirmationStatus)}</td></tr>
          </table>
          <p style="margin:22px 0 0;padding:14px 16px;border-radius:12px;background:#0e1724;color:#d8e7f5;">
            Action: for paid plans, verify the Lemon Squeezy payment is confirmed <strong>before</strong> granting
            invite-only TradingView access; after confirmation and manual review, send the private Beta Desk
            invite manually when appropriate. Free Preview signups get product updates only — no invite-only
            access and no Private Beta Desk access on the free tier.
          </p>
        </div>
      </div>
    </div>
  `;
  return send({ to: admin, subject, text: body, html });
}

export function sendAccessGrantedEmail(args: {
  email: string;
  tradingViewUsername: string;
  selectedPlan?: string;
}): Promise<SendResult> {
  const onboarding = "https://www.rangeclarity.com/beta/onboarding";
  const subject = "Your RangeClarity access is now active";
  const tv = args.tradingViewUsername;
  const body = [
    "Hi,",
    "",
    "Good news — your RangeClarity invite-only access is now active.",
    "",
    `TradingView username granted: ${tv}`,
    "",
    "How to add the indicator:",
    "1. Open TradingView",
    "2. Open any chart",
    "3. Click Indicators",
    "4. Go to Invite-only Scripts",
    "5. Select RangeClarity",
    "6. Add it to the chart",
    "",
    `Onboarding guide: ${onboarding}`,
    "",
    "You may also receive your private Beta Desk invite separately — it is sent manually and",
    "is used for onboarding, setup help, product feedback, and calibration examples.",
    "",
    "Follow the build on X: https://x.com/GetRangeClarity",
    "",
    "RangeClarity is an educational market-structure visualization tool. No financial advice, no buy/sell signals, no predictions, no guaranteed results.",
    "",
    "Thanks,",
    "RangeClarity",
  ].join("\n");
  const safeTv = escapeHtml(tv);
  const html = `
    <div style="margin:0;background:#03070c;color:#e8f2fb;font-family:Inter,Arial,sans-serif;padding:32px 18px;">
      <div style="max-width:620px;margin:0 auto;border:1px solid #183348;border-radius:22px;overflow:hidden;background:linear-gradient(180deg,#0b121d 0%,#060a10 100%);">
        <div style="padding:30px 28px 20px;text-align:center;border-bottom:1px solid #183348;">
          <img src="${escapeHtml(emailLogoUrl())}" alt="RangeClarity" width="72" height="72" style="display:block;margin:0 auto 16px;border-radius:18px;" />
          <div style="font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#35f0d0;">Access active</div>
          <h1 style="margin:10px 0 0;font-size:28px;line-height:1.18;color:#ffffff;">Your RangeClarity access is now active</h1>
        </div>
        <div style="padding:28px;">
          <p style="margin:0 0 16px;font-size:16px;line-height:1.65;color:#d7e5f2;">Your invite-only access has been granted.</p>
          <div style="margin:18px 0;padding:16px;border-radius:14px;background:#0c1622;border:1px solid #1d3a50;">
            <div style="font-size:12px;letter-spacing:0.13em;text-transform:uppercase;color:#91a4b8;">TradingView username granted</div>
            <div style="margin-top:6px;font-size:18px;color:#ffffff;font-weight:700;">${safeTv}</div>
          </div>
          <p style="margin:0 0 10px;font-size:15px;font-weight:700;color:#ffffff;">How to add the indicator</p>
          <ol style="margin:0 0 18px;padding-left:20px;font-size:15px;line-height:1.7;color:#c8d6e3;">
            <li>Open TradingView</li>
            <li>Open any chart</li>
            <li>Click Indicators</li>
            <li>Go to Invite-only Scripts</li>
            <li>Select RangeClarity</li>
            <li>Add it to the chart</li>
          </ol>
          <p style="margin:0 0 18px;">
            <a href="${onboarding}" style="display:inline-block;padding:12px 18px;border-radius:12px;background:#35f0d0;color:#04210f;font-weight:700;text-decoration:none;">Open the onboarding guide</a>
          </p>
          <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#9fb1c3;">
            You may also receive your private Beta Desk invite separately — sent manually, used for onboarding, setup help, product feedback, and calibration examples. Follow the build on X: <a href="https://x.com/GetRangeClarity" style="color:#35f0d0;">x.com/GetRangeClarity</a>
          </p>
          <p style="margin:20px 0 0;padding:14px 16px;border-radius:14px;background:#071018;color:#9fb1c3;font-size:13px;line-height:1.55;">
            RangeClarity is an educational market-structure visualization tool. No financial advice. No buy/sell signals. No predictions. No guaranteed results.
          </p>
        </div>
      </div>
    </div>
  `;
  return send({ to: args.email, subject, text: body, html });
}
