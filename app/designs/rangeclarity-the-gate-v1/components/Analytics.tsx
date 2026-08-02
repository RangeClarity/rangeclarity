"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { appendUtm, captureUtm } from "@/lib/utm";

/**
 * Homepage analytics listener — mounts once, no UI.
 * Delegated listeners keep server components server-rendered:
 *  - [data-analytics] clicks → named events (CTAs, member access)
 *  - /beta links → checkout_handoff + UTM carried onto the intake URL
 *  - FAQ <summary> opens → faq_open
 *  - #pricing first visibility → pricing_view
 */
export default function Analytics() {
  useEffect(() => {
    captureUtm();
    track("page_view");

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button, summary");
      if (!el) return;

      const tag = el.getAttribute("data-analytics");
      if (tag === "hero_primary_cta") track("hero_primary_cta");
      else if (tag === "hero_demo_cta") track("hero_demo_open");
      else if (tag === "pricing_cta_beta_29") track("core_cta", { plan: "beta_29" });
      else if (tag === "pricing_cta_pro_beta_49") track("extended_cta", { plan: "pro_beta_49" });

      if (el instanceof HTMLAnchorElement) {
        const href = el.getAttribute("href") ?? "";
        if (href.startsWith("/beta")) {
          const plan = href.includes("pro_beta_49") ? "pro_beta_49" : href.includes("beta_29") ? "beta_29" : "other";
          track("checkout_handoff", { plan, to: href.split("?")[0] });
          if (href.startsWith("/beta/tradingview-access")) track("member_access_click");
          el.setAttribute("href", appendUtm(href)); // carry attribution into the intake page
        }
      }

      if (el.tagName === "SUMMARY") {
        const details = el.closest("details");
        if (details && !details.open) track("faq_open");
      }
    };
    document.addEventListener("click", onClick, true);

    let seenPricing = false;
    const pricing = document.getElementById("pricing");
    const io =
      pricing && "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              if (!seenPricing && entries.some((x) => x.isIntersecting)) {
                seenPricing = true;
                track("pricing_view");
                io?.disconnect();
              }
            },
            { threshold: 0.4 },
          )
        : null;
    if (pricing && io) io.observe(pricing);

    return () => {
      document.removeEventListener("click", onClick, true);
      io?.disconnect();
    };
  }, []);

  return null;
}
