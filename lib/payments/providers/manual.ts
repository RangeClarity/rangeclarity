import type { CheckoutRequest, CheckoutResult, PaymentProvider } from "../types";
import { PLAN_CONFIG } from "../plans";

/**
 * Manual provider — default for the paid beta. Payment itself completes on the
 * hosted Lemon Squeezy checkout page (link from PLAN_CONFIG); this provider only
 * records payment_pending and hands that link back. Free plan => waitlist/lead
 * capture (no invite-only access). A founder then confirms payment and grants
 * TradingView access by hand (see /beta/admin).
 */
export const manualProvider: PaymentProvider = {
  id: "manual",
  label: "Manual (founder-confirmed)",
  isConfigured: () => true,
  async createCheckout(req: CheckoutRequest): Promise<CheckoutResult> {
    const cfg = PLAN_CONFIG[req.plan];
    if (!cfg.paid) {
      return {
        mode: "manual",
        provider: "manual",
        status: "pending_manual_review",
        plan: req.plan,
        paid: false,
        paymentLink: null,
        message:
          "You're on the free preview list. We'll send docs and product updates — " +
          "no invite-only indicator access is granted on the free tier.",
      };
    }
    return {
      mode: "manual",
      provider: "manual",
      status: "pending_manual_review",
      plan: req.plan,
      paid: true,
      paymentLink: cfg.manualPaymentLink,
      message:
        `Request received for ${cfg.label} (${cfg.price}). Complete the secure checkout ` +
        "hosted by Lemon Squeezy; after payment confirmation a founder grants invite-only " +
        "TradingView access manually — usually within 24-48 hours.",
    };
  },
};
