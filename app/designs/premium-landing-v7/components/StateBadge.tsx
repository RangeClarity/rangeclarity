import styles from "../premium.module.css";

export type Verdict = "CLEAR" | "WATCH" | "SKIP";

const CLASS: Record<Verdict, string> = {
  CLEAR: styles.badgeClear,
  WATCH: styles.badgeWatch,
  SKIP: styles.badgeSkip,
};

/**
 * Attention-state badge. State is communicated by label + dot + color, never
 * by color alone (a11y). CLEAR / WATCH / SKIP only — no scores, no predictions.
 */
export function StateBadge({
  verdict,
  className,
}: {
  verdict: Verdict;
  className?: string;
}) {
  return (
    <span
      className={[styles.badge, CLASS[verdict], className]
        .filter(Boolean)
        .join(" ")}
    >
      {verdict}
    </span>
  );
}
