"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./attentionDesk.module.css";
import {
  REVIEW_SESSION,
  computeSessionResult,
  initialIndexForScenario,
  type Scenario,
} from "@/lib/attention-desk-v1/session";
import StateGate from "./StateGate";
import EvidenceChart from "./EvidenceChart";
import Dossier from "./Dossier";
import QueueDrawer from "./QueueDrawer";
import { ChevronRight, ArrowPrev, ArrowNext } from "./icons";

const CLASSIFICATION = "PRODUCT PROOF — NOT A LIVE MARKET CONNECTION";

export default function AttentionDesk({
  scenario = "standard",
}: {
  scenario?: Scenario;
}) {
  const session = REVIEW_SESSION;
  const result = useMemo(() => computeSessionResult(session), [session]);
  const charts = session.charts;

  const [selectedIndex, setSelectedIndex] = useState(() =>
    initialIndexForScenario(session, scenario),
  );
  const [queueOpen, setQueueOpen] = useState(false);

  const gateRef = useRef<HTMLElement | null>(null);
  const ledgerRef = useRef<HTMLButtonElement | null>(null);
  const liveRef = useRef<HTMLParagraphElement | null>(null);
  const closeReason = useRef<"dismiss" | "select">("dismiss");

  const chart = charts[selectedIndex];
  const total = charts.length;
  const position = `${selectedIndex + 1} of ${total}`;
  const positionUpper = `${selectedIndex + 1} OF ${total}`;

  const select = useCallback(
    (index: number) => {
      if (index < 0 || index >= total || index === selectedIndex) return;
      setSelectedIndex(index);
    },
    [selectedIndex, total],
  );

  const openQueue = useCallback(() => setQueueOpen(true), []);
  const dismissQueue = useCallback(() => {
    closeReason.current = "dismiss";
    setQueueOpen(false);
  }, []);
  const selectFromQueue = useCallback(
    (index: number) => {
      closeReason.current = "select";
      setSelectedIndex(index);
      setQueueOpen(false);
    },
    [],
  );

  // Announce the selected chart after each selection change.
  useEffect(() => {
    const node = liveRef.current;
    if (!node) return;
    node.textContent = "";
    const id = window.requestAnimationFrame(() => {
      node.textContent = `${chart.label}, ${chart.timeframe}. State: ${chart.state}. Missing Piece: ${chart.missingPiece}.`;
    });
    return () => window.cancelAnimationFrame(id);
  }, [chart.label, chart.timeframe, chart.state, chart.missingPiece]);

  // Lock background scroll while the Queue is open.
  useEffect(() => {
    if (!queueOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [queueOpen]);

  // Restore focus when the Queue closes: to the State Gate after a selection,
  // back to the trigger after a plain dismiss.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (queueOpen) {
      wasOpen.current = true;
      return;
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    const id = window.setTimeout(() => {
      if (closeReason.current === "select") {
        gateRef.current?.focus({ preventScroll: true });
        gateRef.current?.scrollIntoView({ block: "start" });
      } else {
        ledgerRef.current?.focus({ preventScroll: true });
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [queueOpen]);

  // Optional Q shortcut — opens the Queue when not typing in a field.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "q" || queueOpen) return;
      const tag = (document.activeElement?.tagName ?? "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      event.preventDefault();
      openQueue();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [queueOpen, openQueue]);

  const vintage = `${chart.provenance.boundedWindow.end} · historical fixture`;
  const fixtureSource = `${chart.provenance.symbol} ${chart.provenance.timeframe} · ${chart.provenance.boundedWindow.start} to ${chart.provenance.boundedWindow.end}`;
  const confirmedBar = `Confirmed bar · ${chart.asOf} · historical fixture`;

  return (
    <div className={styles.page}>
      <div className={styles.deskShell} inert={queueOpen ? true : undefined}>
        <header className={styles.productBar}>
          <div className={styles.brand}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.brandSeal}
              src="/product-lab/attention-desk-v1/fox-seal.svg"
              alt=""
              width={30}
              height={30}
            />
            <div className={styles.brandCopy}>
              <strong>RangeClarity</strong>
              <span>Attention Desk · Review Bench</span>
            </div>
          </div>
          <p className={styles.classification}>{CLASSIFICATION}</p>
          <button
            ref={ledgerRef}
            type="button"
            className={styles.ledgerButton}
            aria-expanded={queueOpen}
            aria-controls="rc-review-queue"
            data-testid="queue-trigger"
            onClick={openQueue}
          >
            <span className={styles.ledgerCopy}>
              <strong>REVIEW SET · {total} CHARTS</strong>
              <span>{result.tally}</span>
            </span>
            <ChevronRight className={styles.ledgerChevron} />
          </button>
        </header>

        <section className={styles.selectedBand} aria-label="Selected work object">
          <div>
            <span className={styles.microLabel}>SELECTED CHART</span>
            <strong>
              {chart.label} · {chart.timeframe}
            </strong>
          </div>
          <div>
            <span className={styles.microLabel}>REVIEW POSITION</span>
            <strong>{positionUpper}</strong>
          </div>
          <div>
            <span className={styles.microLabel}>DATA VINTAGE</span>
            <strong>{vintage}</strong>
          </div>
          <div className={styles.stepper} aria-label="Walk review set">
            <button
              type="button"
              className={styles.stepControl}
              aria-label="Previous chart"
              disabled={selectedIndex === 0}
              onClick={() => select(selectedIndex - 1)}
            >
              <ArrowPrev />
            </button>
            <button
              type="button"
              className={styles.stepControl}
              aria-label="Next chart"
              disabled={selectedIndex === total - 1}
              onClick={() => select(selectedIndex + 1)}
            >
              <ArrowNext />
            </button>
          </div>
          <span className={styles.mobilePosition}>{positionUpper}</span>
        </section>

        <main className={styles.benchMain}>
          <section className={styles.benchEvidence} aria-label="Selected chart evidence">
            <StateGate ref={gateRef} chart={chart} position={position} />
            <figure className={styles.evidenceView}>
              <figcaption className={styles.chartMeta}>
                <span>REAL HISTORICAL OHLC FIXTURE</span>
                <span>{fixtureSource}</span>
              </figcaption>
              <EvidenceChart chart={chart} />
              <div className={styles.chartVintage}>
                <span>{confirmedBar}</span>
                <span>
                  <a
                    href="https://www.tradingview.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Charts by TradingView
                  </a>{" "}
                  — historical fixture, no live connection
                </span>
              </div>
            </figure>
          </section>

          <Dossier chart={chart} result={result} />
        </main>

        <nav
          className={styles.mobileStepper}
          aria-label="Bounded previous and next controls"
        >
          <span>
            REVIEW POSITION · <b>{positionUpper}</b>
          </span>
          <button
            type="button"
            className={styles.stepControl}
            aria-label="Previous chart"
            disabled={selectedIndex === 0}
            onClick={() => select(selectedIndex - 1)}
          >
            <ArrowPrev />
          </button>
          <button
            type="button"
            className={styles.stepControl}
            aria-label="Next chart"
            disabled={selectedIndex === total - 1}
            onClick={() => select(selectedIndex + 1)}
          >
            <ArrowNext />
          </button>
        </nav>
      </div>

      <div id="rc-review-queue">
        <QueueDrawer
          open={queueOpen}
          charts={charts}
          selectedIndex={selectedIndex}
          result={result}
          onSelect={selectFromQueue}
          onDismiss={dismissQueue}
        />
      </div>

      <p
        ref={liveRef}
        className={styles.visuallyHidden}
        aria-live="polite"
        aria-atomic="true"
      />
    </div>
  );
}
