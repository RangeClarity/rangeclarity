"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import FoxSeal from "@/app/_components/FoxSeal";
import styles from "../theGate.module.css";
import {
  DEMO_DISCLOSURE,
  INSTRUMENTS,
  LEGEND,
  SESSION,
  WALKTHROUGH,
  type GateState,
  type Instrument,
} from "../data";
import ProductChart, { Sparkline } from "./ProductChart";
import {
  IconClose,
  IconExpand,
  IconExport,
  IconRows,
  IconShare,
  IconStar,
} from "./icons";

const STATE_COLOR: Record<GateState, string> = {
  SKIP: "#C6564A",
  WATCH: "#E8A13D",
  CLEAR: "#4CA06C",
};

function chipClass(state: GateState) {
  return `${styles.chip} ${styles[`chip${state}` as keyof typeof styles]}`;
}
function scoreClass(state: GateState) {
  return `${styles.rowScore} ${styles[`score${state}` as keyof typeof styles]}`;
}

/* ------------------------------ report card ------------------------------ */

function SessionRing() {
  const size = 92;
  const r = 39.5;
  const cx = size / 2;
  const C = 2 * Math.PI * r;
  const gap = 0.035 * C;
  const segs = [
    { n: SESSION.watch, color: STATE_COLOR.WATCH },
    { n: SESSION.clear, color: STATE_COLOR.CLEAR },
    { n: SESSION.skipped, color: "rgba(198,86,74,0.75)" },
  ].filter((s) => s.n > 0);
  const totalGap = gap * segs.length;
  const usable = C - totalGap;
  let offset = 0;
  return (
    <div className={styles.ring}>
      <svg className={styles.ringSvg} width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={cx} cy={cx} r={r} fill="none" stroke="rgba(242,241,236,0.08)" strokeWidth="6.5" />
        {segs.map((s, i) => {
          const len = (s.n / SESSION.scanned) * usable;
          const el = (
            <circle
              key={i}
              cx={cx}
              cy={cx}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeDasharray={`${len} ${C - len}`}
              strokeDashoffset={-offset}
            />
          );
          offset += len + gap;
          return el;
        })}
      </svg>
      <div className={styles.ringLabel}>
        <div>
          <div className={styles.ringNum}>{SESSION.scanned}</div>
          <div className={styles.ringSub}>Scanned</div>
        </div>
      </div>
    </div>
  );
}

function ReportCard({
  selected,
  scanAge,
  onRescan,
  rescanning,
}: {
  selected: Instrument;
  scanAge: string;
  onRescan: () => void;
  rescanning: boolean;
}) {
  return (
    <aside className={styles.reportCol} aria-label="Session report card (example data)">
      <div className={styles.reportTitle}>Report Card</div>
      <div className={styles.ringWrap}>
        <SessionRing />
      </div>
      <div className={styles.statRow}>
        <div className={styles.stat}>
          <span className={styles.statNum} style={{ color: STATE_COLOR.WATCH }}>
            {SESSION.watch}
          </span>
          <span className={styles.statLbl}>WATCH</span>
          <span className={styles.statUnder} style={{ background: STATE_COLOR.WATCH }} />
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum} style={{ color: STATE_COLOR.CLEAR }}>
            {SESSION.clear}
          </span>
          <span className={styles.statLbl}>CLEAR</span>
          <span className={styles.statUnder} style={{ background: STATE_COLOR.CLEAR }} />
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum} style={{ color: STATE_COLOR.SKIP }}>
            {SESSION.skipped}
          </span>
          <span className={styles.statLbl}>SKIPPED</span>
          <span className={styles.statUnder} style={{ background: STATE_COLOR.SKIP }} />
        </div>
      </div>
      <div className={styles.qualityBlock}>
        <span className={styles.blockLbl}>Quality Score</span>
        <div className={styles.qualityVal}>
          <span className={styles.qualityNum}>{SESSION.quality}</span>
          <span className={styles.qualityDen}>/100</span>
        </div>
        <div className={styles.qualityBar} role="img" aria-label={`Session quality ${SESSION.quality} of 100 — average score of charts that earned attention`}>
          <span className={styles.qualityFill} style={{ width: `${SESSION.quality}%` }} />
        </div>
      </div>
      <div className={styles.timeBlock}>
        <div className={styles.timeLeft}>
          <span className={styles.blockLbl}>Time Saved</span>
          <span className={styles.timeVal}>~{SESSION.minutesSaved} min</span>
          <span className={styles.timeSub}>vs. full manual review</span>
        </div>
      </div>
      <div className={styles.weakestMini}>
        <span className={styles.blockLbl}>Weakest lens</span>
        <span className={styles.weakestMiniVal}>{selected.weakestLens}</span>
      </div>
      <div className={styles.reportFoot}>
        <span className={styles.scanAge}>Scanned {scanAge}</span>
        <button type="button" className={styles.rescanBtn} onClick={onRescan} disabled={rescanning}>
          {rescanning ? "Scanning…" : "Re-scan Now"}
        </button>
      </div>
    </aside>
  );
}

/* ------------------------------ walkthrough ------------------------------ */

function WalkthroughModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const total = WALKTHROUGH.length;
  const current = WALKTHROUGH[step];

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setStep((s) => Math.min(total - 1, s + 1));
      if (e.key === "ArrowLeft") setStep((s) => Math.max(0, s - 1));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, total]);

  useEffect(() => {
    if (reduced || !playing) return;
    if (step >= total - 1) return;
    const t = setTimeout(() => setStep((s) => Math.min(total - 1, s + 1)), 3400);
    return () => clearTimeout(t);
  }, [step, playing, reduced, total]);

  const inst = current.sym ? INSTRUMENTS.find((i) => i.sym === current.sym) : undefined;

  return (
    <div
      className={styles.modalOverlay}
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="45-second product walkthrough">
        <div className={styles.modalTop}>
          <span className={styles.modalTitle}>45-Second Walkthrough · Example Data</span>
          <button ref={closeRef} type="button" className={styles.modalClose} aria-label="Close walkthrough" onClick={onClose}>
            <IconClose size={16} />
          </button>
        </div>
        <div className={styles.modalStage}>
          <h3 className={styles.modalStepTitle}>{current.title}</h3>
          <p className={styles.modalStepBody}>{current.body}</p>
          <div className={styles.modalVisual}>
            {current.focus === "chart" && inst ? (
              <ProductChart inst={inst} height={150} />
            ) : current.focus === "report" ? (
              <div className={styles.modalChips}>
                <span className={chipClass("WATCH")}>{SESSION.watch} WATCH</span>
                <span className={chipClass("CLEAR")}>{SESSION.clear} CLEAR</span>
                <span className={chipClass("SKIP")}>{SESSION.skipped} SKIPPED</span>
                <span className={`${styles.chip}`} style={{ color: "#E8A13D", borderColor: "rgba(232,161,61,0.36)", background: "rgba(232,161,61,0.1)" }}>
                  QUALITY {SESSION.quality}/100
                </span>
              </div>
            ) : (
              <div className={styles.modalChips}>
                {INSTRUMENTS.map((i) => (
                  <span key={i.sym} className={chipClass(i.state)} style={i.sym === current.sym ? { outline: "1px solid currentColor" } : undefined}>
                    {i.sym} · {i.state}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className={styles.modalFoot}>
          <div className={styles.stepDots}>
            {WALKTHROUGH.map((w, i) => (
              <button
                key={w.title}
                type="button"
                className={`${styles.stepDot} ${i < step ? styles.stepDotDone : ""}`}
                aria-label={`Go to step ${i + 1}: ${w.title}`}
                aria-current={i === step}
                onClick={() => setStep(i)}
              >
                {i === step && playing && !reduced ? <span key={step} className={styles.stepDotFill} /> : null}
                {i === step && (!playing || reduced) ? <span className={styles.stepDotFill} style={{ animation: "none", width: "100%" }} /> : null}
              </button>
            ))}
          </div>
          {!reduced ? (
            <button type="button" className={styles.modalNavBtn} onClick={() => setPlaying((p) => !p)}>
              {playing ? "Pause" : "Play"}
            </button>
          ) : null}
          <button
            type="button"
            className={styles.modalNavBtn}
            onClick={() => (step >= total - 1 ? onClose() : setStep((s) => s + 1))}
          >
            {step >= total - 1 ? "Done" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- demo --------------------------------- */

export default function HeroProductDemo({
  walkthroughOpen,
  onWalkthroughClose,
}: {
  walkthroughOpen: boolean;
  onWalkthroughClose: () => void;
}) {
  const [tab, setTab] = useState<"scan" | "watchlist" | "settings">("scan");
  const [selectedSym, setSelectedSym] = useState(INSTRUMENTS[0].sym);
  const [starred, setStarred] = useState(true);
  const [showChannel, setShowChannel] = useState(true);
  const [showRibbon, setShowRibbon] = useState(true);
  const [copied, setCopied] = useState(false);
  const [rescanning, setRescanning] = useState(false);
  const [scannedAt, setScannedAt] = useState<number | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const [dense, setDense] = useState(false);
  const [motion, setMotion] = useState(true);

  const selected = INSTRUMENTS.find((i) => i.sym === selectedSym) ?? INSTRUMENTS[0];

  useEffect(() => {
    const t0 = Date.now() - 2 * 60_000; // page loads with a 2-minute-old example scan
    setScannedAt(t0);
    setNow(Date.now());
    const iv = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(iv);
  }, []);

  const scanAge = useMemo(() => {
    if (scannedAt == null || now == null) return "2m ago";
    const s = Math.max(0, Math.round((now - scannedAt) / 1000));
    if (s < 45) return "just now";
    const m = Math.round(s / 60);
    return `${m}m ago`;
  }, [scannedAt, now]);

  const onRescan = useCallback(() => {
    setRescanning(true);
    setTimeout(() => {
      setRescanning(false);
      setScannedAt(Date.now());
      setNow(Date.now());
    }, 900);
  }, []);

  const onShare = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(typeof window !== "undefined" ? window.location.href : "https://rangeclarity.com/");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — no-op */
    }
  }, []);

  const onExport = useCallback(() => {
    const payload = {
      exported: "RangeClarity example session (illustrative demo data — not live market analysis)",
      session: SESSION,
      charts: INSTRUMENTS.map(({ sym, tf, state, score, weakestLens, phase }) => ({ sym, tf, state, score, weakestLens, phase })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rangeclarity-example-session.json";
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  return (
    <section id="gate" className={styles.demo} aria-label="RangeClarity product demo — controlled example data" data-motion={motion ? undefined : "off"}>
      <div className={styles.demoTop}>
        <span className={styles.demoBrand}>
          <FoxSeal size={17} />
          RangeClarity
        </span>
        <div className={styles.demoTabs} role="tablist" aria-label="Demo views">
          {(["scan", "watchlist", "settings"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              className={`${styles.demoTab} ${tab === t ? styles.demoTabActive : ""}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className={styles.demoTools}>
          <button type="button" className={styles.toolBtn} onClick={onShare}>
            <IconShare size={11} /> {copied ? "Copied" : "Share"}
          </button>
          <button type="button" className={styles.toolBtn} onClick={onExport}>
            <IconExport size={11} /> Export
          </button>
          <span className={styles.toolTag} title="This panel runs on controlled example data">
            Demo Data
          </span>
        </div>
      </div>

      {tab === "scan" ? (
        <>
          <div className={styles.demoBody}>
            <div className={styles.scanCol}>
              <div className={styles.scanHead}>Scan Results · {SESSION.scanned} Charts</div>
              <ul className={styles.scanList} style={dense ? { gap: 2 } : undefined}>
                {INSTRUMENTS.map((inst) => (
                  <li key={inst.sym}>
                    <button
                      type="button"
                      className={`${styles.scanRow} ${inst.sym === selectedSym ? styles.scanRowActive : ""}`}
                      aria-pressed={inst.sym === selectedSym}
                      onClick={() => setSelectedSym(inst.sym)}
                      style={dense ? { paddingTop: 2, paddingBottom: 2 } : undefined}
                    >
                      <span className={styles.spark}>
                        <Sparkline inst={inst} color="#8E8B84" />
                      </span>
                      <span className={styles.rowSym}>
                        <span className={styles.rowTicker}>{inst.sym}</span>
                        <span className={styles.rowTf}>{inst.tf}</span>
                      </span>
                      <span className={chipClass(inst.state)}>{inst.state}</span>
                      <span className={scoreClass(inst.state)}>{inst.score}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.chartCol}>
              <div className={styles.chartHead}>
                <span className={styles.chartSym}>
                  {selected.sym} · {selected.tf}
                </span>
                <span className={styles.chartPhase}>{selected.phase}</span>
                <span className={styles.chartGlyphs}>
                  <button
                    type="button"
                    className={`${styles.chartGlyphBtn} ${starred ? styles.glyphActive : ""}`}
                    aria-pressed={starred}
                    aria-label="Toggle example watch star"
                    onClick={() => setStarred((v) => !v)}
                  >
                    <IconStar size={13} />
                  </button>
                  <button
                    type="button"
                    className={`${styles.chartGlyphBtn} ${showChannel ? styles.glyphActive : ""}`}
                    aria-pressed={showChannel}
                    aria-label="Toggle trend channel"
                    onClick={() => setShowChannel((v) => !v)}
                  >
                    <IconExpand size={13} />
                  </button>
                  <button
                    type="button"
                    className={`${styles.chartGlyphBtn} ${showRibbon ? styles.glyphActive : ""}`}
                    aria-pressed={showRibbon}
                    aria-label="Toggle moving-average ribbon"
                    onClick={() => setShowRibbon((v) => !v)}
                  >
                    <IconRows size={13} />
                  </button>
                </span>
              </div>
              <div className={styles.chartBox}>
                <ProductChart inst={selected} showChannel={showChannel} showRibbon={showRibbon} />
              </div>
              <div className={styles.legendRow}>
                {LEGEND.map((l) => (
                  <div key={l.state} className={`${styles.legendCard} ${styles[`legend${l.state}` as keyof typeof styles]}`}>
                    <span className={styles.legendTitle}>{l.state}</span>
                    <p>
                      {l.lines.map((line, i) => (
                        <span key={i}>
                          {line}
                          {i < l.lines.length - 1 ? <br /> : null}
                        </span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <ReportCard selected={selected} scanAge={scanAge} onRescan={onRescan} rescanning={rescanning} />
          </div>
          <p className={styles.demoDisclosure}>{DEMO_DISCLOSURE}</p>
        </>
      ) : null}

      {tab === "watchlist" ? (
        <div className={styles.altPane}>
          <table className={styles.watchTable}>
            <thead>
              <tr>
                <th scope="col">Symbol</th>
                <th scope="col">TF</th>
                <th scope="col">State</th>
                <th scope="col">Score</th>
                <th scope="col">Weakest lens</th>
                <th scope="col">Context</th>
              </tr>
            </thead>
            <tbody>
              {INSTRUMENTS.map((i) => (
                <tr key={i.sym}>
                  <td>{i.sym}</td>
                  <td>{i.tf}</td>
                  <td>
                    <span className={chipClass(i.state)}>{i.state}</span>
                  </td>
                  <td>
                    <span className={scoreClass(i.state)}>{i.score}</span>
                  </td>
                  <td>{i.weakestLens}</td>
                  <td>{i.phase}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.demoDisclosure} style={{ padding: "12px 2px 0" }}>
            {DEMO_DISCLOSURE}
          </p>
        </div>
      ) : null}

      {tab === "settings" ? (
        <div className={styles.altPane}>
          <div className={styles.settingsGrid}>
            <div className={styles.settingRow}>
              <div>
                <div className={styles.settingName}>Interface motion</div>
                <div className={styles.settingDesc}>Transitions and reveal animation inside this demo.</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={motion}
                aria-label="Toggle interface motion"
                className={`${styles.toggle} ${motion ? styles.toggleOn : ""}`}
                onClick={() => setMotion((v) => !v)}
              />
            </div>
            <div className={styles.settingRow}>
              <div>
                <div className={styles.settingName}>Dense scan list</div>
                <div className={styles.settingDesc}>Tighter rows for longer watchlists.</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={dense}
                aria-label="Toggle dense scan list"
                className={`${styles.toggle} ${dense ? styles.toggleOn : ""}`}
                onClick={() => setDense(v => !v)}
              />
            </div>
            <div className={styles.settingRow}>
              <div>
                <div className={styles.settingName}>Chart overlays</div>
                <div className={styles.settingDesc}>Trend channel and MA ribbon on the example chart.</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={showChannel && showRibbon}
                aria-label="Toggle chart overlays"
                className={`${styles.toggle} ${showChannel && showRibbon ? styles.toggleOn : ""}`}
                onClick={() => {
                  const next = !(showChannel && showRibbon);
                  setShowChannel(next);
                  setShowRibbon(next);
                }}
              />
            </div>
          </div>
          <p className={styles.demoDisclosure} style={{ padding: "14px 2px 0" }}>
            Settings apply to this on-page demo only. {DEMO_DISCLOSURE}
          </p>
        </div>
      ) : null}

      <span className={styles.srOnly} aria-live="polite">
        {selected.sym} {selected.tf}: {selected.state}, score {selected.score}. {selected.note}
      </span>

      {walkthroughOpen ? <WalkthroughModal onClose={onWalkthroughClose} /> : null}
    </section>
  );
}
