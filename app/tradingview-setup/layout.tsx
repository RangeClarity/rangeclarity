import { fontClasses } from "@/app/designs/rangeclarity-the-gate-v1/fonts";
import styles from "@/app/beta/fontBridge.module.css";

/**
 * Typography bridge (2026-08 working-site sprint): the beta funnel's styles
 * consume the legacy `--font` / `--mono` variables from globals.css. This
 * layout loads the design-system webfonts (next/font/local — same files the
 * homepage uses) and re-points those two variables, unifying funnel type with
 * the new frontend WITHOUT editing any funnel template or beta.module.css.
 * Purely additive and reversible (delete this file + fontBridge.module.css).
 */
export default function TradingViewSetupLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${fontClasses} ${styles.bridge}`}>{children}</div>;
}
