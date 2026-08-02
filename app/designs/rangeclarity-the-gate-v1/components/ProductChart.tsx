import { DEMO_AS_OF, TF_MINUTES, ema, genSeries, type Instrument } from "../data";

/**
 * Code-native candlestick rendering of the deterministic demo series.
 * Pure SVG plot + HTML price/date axes (text never distorts), no chart library.
 * v2 contract: bigger clean chart, channel lines, MA ribbon, date axis,
 * sparse colored volume/structure dots. No indicator clutter, no scores.
 */
export default function ProductChart({
  inst,
  showChannel = true,
  showRibbon = true,
  height = "100%",
  compact = false,
  currencyRate = 1,
}: {
  inst: Instrument;
  showChannel?: boolean;
  showRibbon?: boolean;
  height?: number | string;
  compact?: boolean;
  currencyRate?: number;
}) {
  const W = 600;
  const H = 320;
  const PAD_T = 10;
  const PAD_B = 24;
  const plotH = H - PAD_T - PAD_B;

  const candles = genSeries(inst, compact ? 42 : 64);
  const n = candles.length;
  const lows = candles.map((c) => c.l);
  const highs = candles.map((c) => c.h);
  const closes = candles.map((c) => c.c);
  const min = Math.min(...lows);
  const max = Math.max(...highs);
  const span = max - min || 1;

  const x = (i: number) => (i + 0.5) * (W / n);
  const y = (p: number) => PAD_T + (1 - (p - min) / span) * plotH;
  const cw = Math.max(3, (W / n) * 0.55);

  /* linear-regression trend channel (p88 residual so lines hug price) */
  const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
  const xs = closes.map((_, i) => i);
  const mx = mean(xs);
  const my = mean(closes);
  const slope =
    xs.reduce((s, xi, i) => s + (xi - mx) * (closes[i] - my), 0) /
    (xs.reduce((s, xi) => s + (xi - mx) * (xi - mx), 0) || 1);
  const b0 = my - slope * mx;
  const resid = closes.map((c, i) => Math.abs(c - (b0 + slope * i))).sort((a, b) => a - b);
  const dev = resid[Math.floor(resid.length * 0.88)];
  const chan = (i: number, off: number) => y(b0 + slope * i + off);

  /* MA ribbon */
  const fast = ema(closes, 9);
  const slow = ema(closes, 19);
  const ribbonPath =
    `M ${fast.map((v, i) => `${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" L ")}` +
    ` L ${slow
      .map((v, i) => `${x(i).toFixed(1)} ${y(v).toFixed(1)}`)
      .reverse()
      .join(" L ")} Z`;
  const fastPath = `M ${fast.map((v, i) => `${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" L ")}`;

  /* price axis levels (HTML side rail) */
  const levels: { p: number; f: number }[] = [];
  for (let k = 0; k <= 5; k++) {
    const p = max - (span * k) / 5;
    levels.push({ p, f: (y(p) / H) * 100 });
  }
  const fmt = (p: number) =>
    (p * currencyRate).toLocaleString("en-US", {
      minimumFractionDigits: inst.decimals,
      maximumFractionDigits: inst.decimals,
    });

  const lastF = (y(candles[n - 1].c) / H) * 100;

  /* honest TF-aware date axis: 4 ticks ending at the demo "as of" date */
  const stepMin = TF_MINUTES[inst.tf] ?? 60;
  const tickIdx = [0.01, 0.34, 0.67, 0.99].map((f) => Math.round(f * (n - 1)));
  const dateFor = (i: number) => {
    const minutesBack = (n - 1 - i) * stepMin;
    const d = new Date(DEMO_AS_OF.getTime() - minutesBack * 60_000);
    if (stepMin >= 1440) {
      return d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
    }
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr) 56px",
        gridTemplateRows: "minmax(0,1fr) auto",
        height,
      }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: "100%", height: "100%", display: "block" }}
        role="img"
        aria-label={`Illustrative ${inst.sym} ${inst.tf} chart — ${inst.state} verdict. Example data, not live market analysis.`}
        preserveAspectRatio="none"
      >
        {/* grid */}
        <g stroke="rgba(242,241,236,0.05)" strokeWidth="1">
          {levels.map((l) => (
            <line key={l.p} x1={0} x2={W} y1={(l.f / 100) * H} y2={(l.f / 100) * H} vectorEffect="non-scaling-stroke" />
          ))}
          {[0.2, 0.4, 0.6, 0.8].map((f) => (
            <line key={f} x1={W * f} x2={W * f} y1={PAD_T} y2={H - PAD_B} vectorEffect="non-scaling-stroke" />
          ))}
        </g>

        {/* MA ribbon */}
        {showRibbon ? (
          <g>
            <path d={ribbonPath} fill="rgba(47,158,106,0.07)" />
            <path d={fastPath} fill="none" stroke="rgba(47,158,106,0.42)" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
          </g>
        ) : null}

        {/* trend channel */}
        {showChannel ? (
          <g stroke="#E8A13D" strokeWidth="1.25" opacity="0.8">
            <line x1={x(0)} y1={chan(0, dev)} x2={x(n - 1)} y2={chan(n - 1, dev)} vectorEffect="non-scaling-stroke" />
            <line x1={x(0)} y1={chan(0, -dev)} x2={x(n - 1)} y2={chan(n - 1, -dev)} vectorEffect="non-scaling-stroke" />
          </g>
        ) : null}

        {/* candles */}
        <g strokeWidth="1">
          {candles.map((c, i) => {
            const up = c.c >= c.o;
            const col = up ? "#2F9E6A" : "#C14B41";
            const bodyTop = y(Math.max(c.o, c.c));
            const bodyH = Math.max(1.4, Math.abs(y(c.o) - y(c.c)));
            return (
              <g key={i} stroke={col} fill={up ? "rgba(47,158,106,0.9)" : "rgba(193,75,65,0.9)"}>
                <line x1={x(i)} x2={x(i)} y1={y(c.h)} y2={y(c.l)} vectorEffect="non-scaling-stroke" />
                <rect x={x(i) - cw / 2} y={bodyTop} width={cw} height={bodyH} rx={0.8} />
              </g>
            );
          })}
        </g>

        {/* last-price dashed line */}
        <line
          x1={0}
          x2={W}
          y1={(lastF / 100) * H}
          y2={(lastF / 100) * H}
          stroke="rgba(232,161,61,0.4)"
          strokeDasharray="3 3"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        {/* sparse volume / structure-event dots (colored, v2) */}
        <g>
          {candles.map((c, i) =>
            c.v > 0.82 ? (
              <circle
                key={i}
                cx={x(i)}
                cy={H - 9}
                r={2.1 + c.v * 2.4}
                fill={c.c >= c.o && c.v > 1.12 ? "#2F9E6A" : "#E8A13D"}
                opacity={0.3 + Math.min(0.48, c.v * 0.28)}
              />
            ) : null,
          )}
        </g>
      </svg>

      {/* HTML price-axis rail — crisp mono text at any width */}
      <div
        aria-hidden="true"
        style={{
          position: "relative",
          fontFamily: "var(--font-mono), Consolas, monospace",
          fontSize: 9,
          color: "#86827A",
          borderLeft: "1px solid rgba(242,241,236,0.07)",
        }}
      >
        {levels
          .filter((l) => Math.abs(l.f - lastF) > 5.5)
          .map((l) => (
            <span
              key={l.p}
              style={{
                position: "absolute",
                top: `${l.f}%`,
                left: 7,
                transform: "translateY(-50%)",
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
              }}
            >
              {fmt(l.p)}
            </span>
          ))}
        <span
          style={{
            position: "absolute",
            top: `${lastF}%`,
            left: 3,
            transform: "translateY(-50%)",
            background: "#E8A13D",
            color: "#221604",
            fontWeight: 700,
            fontSize: 8.6,
            padding: "2.5px 4px",
            borderRadius: 3,
            whiteSpace: "nowrap",
            letterSpacing: "0.01em",
          }}
        >
          {fmt(inst.last)}
        </span>
      </div>

      {/* date axis */}
      {!compact ? (
        <div
          aria-hidden="true"
          style={{
            gridColumn: "1 / 2",
            display: "flex",
            justifyContent: "space-between",
            padding: "3px 8% 0",
            fontFamily: "var(--font-mono), Consolas, monospace",
            fontSize: 8.5,
            letterSpacing: "0.04em",
            color: "#86827A",
          }}
        >
          {tickIdx.map((i) => (
            <span key={i}>{dateFor(i)}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Mini candlestick chart for the Real Chart Examples cards. */
export function MiniCandles({
  seed,
  character,
  color,
  n = 40,
}: {
  seed: number;
  character: Instrument["character"];
  color: string;
  n?: number;
}) {
  const inst = { seed, character, low: 10, high: 90, last: character === "fade" ? 24 : character === "trend-up" ? 78 : 52, decimals: 0 } as Instrument;
  const candles = genSeries(inst, n);
  const W = 160;
  const H = 46;
  const lows = candles.map((c) => c.l);
  const highs = candles.map((c) => c.h);
  const min = Math.min(...lows);
  const max = Math.max(...highs);
  const span = max - min || 1;
  const x = (i: number) => (i + 0.5) * (W / n);
  const y = (p: number) => 3 + (1 - (p - min) / span) * (H - 6);
  const cw = (W / n) * 0.5;
  const emaLine = ema(candles.map((c) => c.c), 9);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" aria-hidden="true" preserveAspectRatio="none">
      {candles.map((c, i) => {
        const up = c.c >= c.o;
        const col = up ? "#2F9E6A" : "#C14B41";
        return (
          <g key={i} stroke={col} fill={col} opacity={0.92}>
            <line x1={x(i)} x2={x(i)} y1={y(c.h)} y2={y(c.l)} strokeWidth="0.55" />
            <rect x={x(i) - cw / 2} y={y(Math.max(c.o, c.c))} width={cw} height={Math.max(0.8, Math.abs(y(c.o) - y(c.c)))} />
          </g>
        );
      })}
      <polyline
        points={emaLine.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.5"
      />
    </svg>
  );
}

/** Tiny closes-only sparkline for scan rows. */
export function Sparkline({
  inst,
  color,
  width = 38,
  height = 20,
}: {
  inst: Instrument;
  color: string;
  width?: number;
  height?: number;
}) {
  const candles = genSeries(inst, 30);
  const closes = candles.map((c) => c.c);
  const mn = Math.min(...closes);
  const mxx = Math.max(...closes);
  const span = mxx - mn || 1;
  const pts = closes
    .map((c, i) => `${((i / (closes.length - 1)) * (width - 4) + 2).toFixed(1)},${(height - 3 - ((c - mn) / span) * (height - 6)).toFixed(1)}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" aria-hidden="true" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.3" strokeLinejoin="round" opacity="0.9" />
    </svg>
  );
}
