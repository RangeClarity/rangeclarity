import styles from "../premium.module.css";

type Tone = "clear" | "watch" | "skip" | "neutral";

const COLOR: Record<Tone, string> = {
  clear: "var(--clear)",
  watch: "var(--watch)",
  skip: "var(--skip)",
  neutral: "var(--ink-faint)",
};

/** Tiny credible sparkline. Pure SVG path from normalized 0..1 points. */
export function Sparkline({
  points,
  tone = "neutral",
}: {
  points: number[];
  tone?: Tone;
}) {
  const w = 84;
  const h = 26;
  const pad = 2;
  const n = points.length;
  const d = points
    .map((v, i) => {
      const x = pad + (i / (n - 1)) * (w - 2 * pad);
      const y = pad + (1 - v) * (h - 2 * pad);
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg className={styles.spark} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <path
        d={d}
        fill="none"
        stroke={COLOR[tone]}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
