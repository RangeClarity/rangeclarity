"use client";

import { useEffect, useState, type ReactNode } from "react";
import { rcTrack, type RcEvent } from "@/lib/analytics";
import { withUtm } from "../config";
import styles from "../premium.module.css";

type Variant = "primary" | "secondary" | "ghost" | "nav";

/**
 * The single interactive link/button primitive for the page.
 * - Preserves UTM/ref params on internal navigation (read on mount, no SSR mismatch).
 * - Fires a privacy-safe rcTrack event (no PII) on click.
 * - Smoothly scrolls to in-page anchors, honoring reduced-motion.
 */
export function CtaLink({
  href,
  variant = "primary",
  event,
  eventProps,
  children,
  className,
  ariaLabel,
}: {
  href: string;
  variant?: Variant;
  event?: RcEvent;
  eventProps?: Record<string, string>;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  const [search, setSearch] = useState("");
  useEffect(() => {
    setSearch(window.location.search);
  }, []);

  const isAnchor = href.startsWith("#");
  const finalHref = isAnchor ? href : withUtm(href, search);

  const variantClass =
    variant === "primary"
      ? styles.btnPrimary
      : variant === "secondary"
        ? styles.btnSecondary
        : variant === "ghost"
          ? styles.btnGhost
          : styles.navLink;
  const base = variant === "nav" ? "" : styles.btn;
  const cls = [base, variantClass, className].filter(Boolean).join(" ");

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (event) rcTrack(event, eventProps);
    if (isAnchor && typeof document !== "undefined") {
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        const reduce = window.matchMedia?.(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        el.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
        history.replaceState(null, "", href);
      }
    }
  }

  return (
    <a
      href={finalHref}
      className={cls}
      onClick={handleClick}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
