"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "../theGate.module.css";
import { track } from "@/lib/analytics";
import {
  CURRENCIES,
  DEMO_DISCLOSURE,
  INSTRUMENTS,
  LEGEND,
  SESSION,
  WALKTHROUGH,
  type CurrencyCode,
  type GateState,
  type Instrument,
} from "../data";
import ProductChart, { Sparkline } from "./ProductChart";
import {
  IconChevron,
  IconClose,
  IconExpand,
  IconExport,
  IconFilter,
  IconRows,
  IconShare,
  IconStar,
} from "./icons";

const STATE_COLOR: Record<GateState, string> = {
  SKIP: "#CD5F52",
  WATCH: "#E8A13D",
  CLEAR: "#4CA06C",
};

const VERDICT_RANK: Record<GateState, number> = { CLEAR: 0, WATCH: 1, SKIP: 2 };
const TF_RANK: Record<string, number> = { "15M": 0, "1H": 1, "4H": 2, "1D": 3 };

function chipClass(state: GateState) {
  return `${styles.chip} ${styles[`chip${state}` as keyof typeof styles]}`;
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
      <div className={styles.timeBlock}>
        <div className={styles.timeLeft}>
          <span className={styles.blockLbl}>First Pass</span>
          <span className={styles.timeVal}>{SESSION.skipped} of {SESSION.scanned} filtered</span>
          <span className={styles.timeSub}>Less time on charts that fail the first pass</span>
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

  useEffect(() => {
    if (step === total - 1) track("hero_demo_complete");
  }, [step, total]);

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
              <ProductChart inst={inst} height={150} compact />
            ) : current.focus === "report" ? (
              <div className={styles.modalChips}>
                <span className={chipClass("WATCH")}>{SESSION.watch} WATCH</span>
                <span className={chipClass("CLEAR")}>{SESSION.clear} CLEAR</span>
                <span className={chipClass("SKIP")}>{SESSION.skipped} SKIPPED</span>
                <span
                  className={styles.chip}
                  style={{ color: "#E8A13D", borderColor: "rgba(232,161,61,0.36)", background: "rgba(232,161,61,0.1)" }}
                >
                  {SESSION.skipped}/{SESSION.scanned} FILTERED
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

type SortKey = "none" | "tf" | "verdict";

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
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("none");
  const [sortAsc, setSortAsc] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [verdictFilter, setVerdictFilter] = useState<Record<GateState, boolean>>({
    CLEAR: true,
    WATCH: true,
    SKIP: true,
  });
  const currencyRef = useRef<HTMLDivElement | null>(null);
  const filterRef = useRef<HTMLDivElement | null>(null);

  const rows = useMemo(() => {
    let list = INSTRUMENTS.filter((i) => verdictFilter[i.state]);
    if (sortKey === "tf") {
      list = [...list].sort((a, b) => ((TF_RANK[a.tf] ?? 9) - (TF_RANK[b.tf] ?? 9)) * (sortAsc ? 1 : -1));
    } else if (sortKey === "verdict") {
      list = [...list].sort((a, b) => (VERDICT_RANK[a.state] - VERDICT_RANK[b.state]) * (sortAsc ? 1 : -1));
    }
    return list;
  }, [sortKey, sortAsc, verdictFilter]);

  const selected = INSTRUMENTS.find((i) => i.sym === selectedSym) ?? INSTRUMENTS[0];
  const rate = CURRENCIES.find((c) => c.code === currency)?.rate ?? 1;

  /* keep selection visible when filters hide the selected row */
  useEffect(() => {
    if (rows.length && !rows.some((r) => r.sym === selectedSym)) {
      setSelectedSym(rows[0].sym);
    }
  }, [rows, selectedSym]);

  useEffect(() => {
    const t0 = Date.now() - 2 * 60_000;
    setScannedAt(t0);
    setNow(Date.now());
    const iv = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (!currencyOpen && !filterOpen) return;
    const onDown = (e: MouseEvent) => {
      if (currencyOpen && currencyRef.current && !currencyRef.current.contains(e.target as Node)) setCurrencyOpen(false);
      if (filterOpen && filterRef.current && !filterRef.current.contains(e.target as Node)) setFilterOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCurrencyOpen(false);
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [currencyOpen, filterOpen]);

  const scanAge = useMemo(() => {
    if (scannedAt == null || now == null) return "2m ago";
    const s = Math.max(0, Math.round((now - scannedAt) / 1000));
    if (s < 45) return "just now";
    const m = Math.round(s / 60);
    return `${m}m ago`;
  }, [scannedAt, now]);

  const onRescan = useCallback(() => {
    track("rescan_demo");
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
      track("share_demo");
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — no-op */
    }
  }, []);

  const onExport = useCallback(() => {
    const payload = {
      exported: "RangeClarity example session (illustrative demo data — not live market analysis)",
      session: SESSION,
      charts: INSTRUMENTS.map(({ sym, tf, state, weakestLens, phase }) => ({ sym, tf, verdict: state, weakestLens, phase })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rangeclarity-example-session.json";
    a.click();
    URL.revokeObjectURL(url);
    track("export_demo");
  }, []);

  const toggleSort = (key: SortKey) => {
    track("product_demo_sort", { key });
    if (sortKey === key) {
      if (sortAsc) setSortAsc(false);
      else {
        setSortKey("none");
        setSortAsc(true);
      }
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <section id="gate" className={styles.demo} aria-label="RangeClarity product demo — controlled example data" data-motion={motion ? undefined : "off"}>
      <div className={styles.demoTop}>
        <div className={styles.demoTabs} role="tablist" aria-label="Demo views">
          {(["scan", "watchlist", "settings"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              className={`${styles.demoTab} ${tab === t ? styles.demoTabActive : ""}`}
              onClick={() => {
                setTab(t);
                track("product_demo_tab_change", { tab: t });
              }}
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
          <div className={styles.currencyWrap} ref={currencyRef}>
            <button
              type="button"
              className={styles.toolBtn}
              aria-haspopup="listbox"
              aria-expanded={currencyOpen}
              aria-label={`Display currency: ${currency} (illustrative conversion)`}
              onClick={() => setCurrencyOpen((v) => !v)}
            >
              {currency} <IconChevron size={10} />
            </button>
            {currencyOpen ? (
              <div className={styles.popMenu} role="listbox" aria-label="Demo display currency">
                {CURRENCIES.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    role="option"
                    aria-selected={c.code === currency}
                    className={`${styles.popItem} ${c.code === currency ? styles.popItemActive : ""}`}
                    onClick={() => {
                      setCurrency(c.code);
                      setCurrencyOpen(false);
                      track("currency_change", { code: c.code });
                    }}
                  >
                    {c.code}
                  </button>
                ))}
                <span className={styles.popNote}>Illustrative conversion</span>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {tab === "scan" ? (
        <>
          <div className={styles.demoBody}>
            <div className={styles.scanCol}>
              <div className={styles.scanHead}>Scan Results · {SESSION.scanned} Charts</div>
              <div className={styles.tableHead}>
                <span className={styles.thSymbol}>Symbol</span>
                <button
                  type="button"
                  className={styles.thSort}
                  data-sorted={sortKey === "tf" ? (sortAsc ? "asc" : "desc") : undefined}
                  aria-label={`Sort by timeframe${sortKey === "tf" ? (sortAsc ? ", currently ascending" : ", currently descending") : ""}`}
                  onClick={() => toggleSort("tf")}
                >
                  Timeframe
                </button>
                <button
                  type="button"
                  className={styles.thSort}
                  data-sorted={sortKey === "verdict" ? (sortAsc ? "asc" : "desc") : undefined}
                  aria-label={`Sort by verdict${sortKey === "verdict" ? (sortAsc ? ", currently ascending" : ", currently descending") : ""}`}
                  onClick={() => toggleSort("verdict")}
                >
                  Verdict
                </button>
                <div className={styles.filterWrap} ref={filterRef}>
                  <button
                    type="button"
                    className={`${styles.filterBtn} ${Object.values(verdictFilter).every(Boolean) ? "" : styles.filterActive}`}
                    aria-haspopup="true"
                    aria-expanded={filterOpen}
                    aria-label="Filter by verdict"
                    onClick={() => setFilterOpen((v) => !v)}
                  >
                    <IconFilter size={11} />
                  </button>
                  {filterOpen ? (
                    <div className={styles.popMenu} role="group" aria-label="Verdict filters">
                      {(["CLEAR", "WATCH", "SKIP"] as GateState[]).map((s) => (
                        <button
                          key={s}
                          type="button"
                          role="checkbox"
                          aria-checked={verdictFilter[s]}
                          className={`${styles.popItem} ${verdictFilter[s] ? styles.popItemActive : ""}`}
                          onClick={() => {
                            setVerdictFilter((f) => {
                              const next = { ...f, [s]: !f[s] };
                              return Object.values(next).some(Boolean) ? next : f;
                            });
                            track("product_demo_filter", { verdict: s });
                          }}
                        >
                          <span style={{ color: STATE_COLOR[s] }}>{s}</span>
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
              <ul className={`${styles.scanList} ${dense ? styles.scanListDense : ""}`}>
                {rows.map((inst) => (
                  <li key={inst.sym}>
                    <button
                      type="button"
                      className={`${styles.scanRow} ${inst.sym === selectedSym ? styles.scanRowActive : ""}`}
                      aria-pressed={inst.sym === selectedSym}
                      onClick={() => {
                        setSelectedSym(inst.sym);
                        track("product_demo_row_select", { fixture: inst.sym });
                      }}
                    >
                      <span className={styles.spark}>
                        <Sparkline inst={inst} color="#8E8B84" />
                      </span>
                      <span className={styles.rowTicker}>{inst.sym}</span>
                      <span className={styles.rowTf}>{inst.tf}</span>
                      <span className={chipClass(inst.state)}>{inst.state}</span>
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
                <ProductChart inst={selected} showChannel={showChannel} showRibbon={showRibbon} currencyRate={rate} />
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
                <th scope="col">Verdict</th>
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
                  <td>{i.weakestLens}</td>
                  <td>{i.phase}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.demoDisclosure} style={{ padding: "12px 2px 0", border: 0 }}>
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
                onClick={() => setDense((v) => !v)}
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
          <p className={styles.demoDisclosure} style={{ padding: "14px 2px 0", border: 0 }}>
            Settings apply to this on-page demo only. {DEMO_DISCLOSURE}
          </p>
        </div>
      ) : null}

      <span className={styles.srOnly} aria-live="polite">
        {selected.sym} {selected.tf}: {selected.state}. {selected.note}
      </span>

      {walkthroughOpen ? <WalkthroughModal onClose={onWalkthroughClose} /> : null}
    </section>
  );
}
