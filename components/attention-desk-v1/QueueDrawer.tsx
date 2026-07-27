"use client";

import { useEffect, useRef } from "react";
import styles from "./attentionDesk.module.css";
import type {
  AttentionState,
  ReviewChart,
  SessionResult,
} from "@/lib/attention-desk-v1/types";
import { SessionResultBlock } from "./Dossier";
import { CloseGlyph } from "./icons";

const stateClass: Record<AttentionState, string> = {
  SKIP: styles["state--skip"],
  WATCH: styles["state--watch"],
  CLEAR: styles["state--clear"],
};

type Props = {
  open: boolean;
  charts: ReviewChart[];
  selectedIndex: number;
  result: SessionResult;
  onSelect: (index: number) => void;
  onDismiss: () => void;
};

/**
 * Review Set navigation. Desktop right drawer / mobile bottom sheet. Closed by
 * default, overlays without moving the chart, focus-trapped, Escape closes.
 */
export default function QueueDrawer({
  open,
  charts,
  selectedIndex,
  result,
  onSelect,
  onDismiss,
}: Props) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  // On open, move focus to the selected row.
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => {
      const row = listRef.current?.querySelector<HTMLButtonElement>(
        `[data-row-index="${selectedIndex}"]`,
      );
      (row ?? listRef.current?.querySelector<HTMLButtonElement>("[data-row-index]"))?.focus();
    }, 0);
    return () => window.clearTimeout(id);
  }, [open, selectedIndex]);

  function focusableNodes(): HTMLElement[] {
    const panel = panelRef.current;
    if (!panel) return [];
    return Array.from(
      panel.querySelectorAll<HTMLElement>(
        "button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])",
      ),
    ).filter((node) => !node.hidden && node.getClientRects().length > 0);
  }

  function onPanelKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      onDismiss();
      return;
    }
    if (event.key !== "Tab") return;
    const nodes = focusableNodes();
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function onRowKeyDown(event: React.KeyboardEvent, index: number) {
    const rows = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>("[data-row-index]") ?? [],
    );
    let target = index;
    if (event.key === "ArrowDown") target = Math.min(rows.length - 1, index + 1);
    else if (event.key === "ArrowUp") target = Math.max(0, index - 1);
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = rows.length - 1;
    else return;
    event.preventDefault();
    rows[target]?.focus();
  }

  return (
    <div
      className={`${styles.queueLayer} ${open ? styles.isOpen : ""}`}
      aria-hidden={open ? undefined : true}
      data-testid="queue-layer"
      data-open={open ? "true" : "false"}
    >
      <button
        type="button"
        className={styles.queueBackdrop}
        tabIndex={-1}
        aria-label="Close review set"
        onClick={onDismiss}
      />
      <section
        ref={panelRef}
        className={styles.queuePanel}
        role="dialog"
        aria-modal="true"
        aria-label="Review set"
        data-testid="queue-panel"
        onKeyDown={onPanelKeyDown}
      >
        <header className={styles.queueHead}>
          <div className={styles.queueHeadTop}>
            <div className={styles.queueHeadCopy}>
              <strong>REVIEW SET · {result.total} CHARTS</strong>
              <span>{result.tally}</span>
            </div>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Close review set"
              onClick={onDismiss}
            >
              <CloseGlyph />
            </button>
          </div>
          <SessionResultBlock result={result} />
        </header>

        <div
          ref={listRef}
          className={styles.queueList}
          role="listbox"
          aria-label="Charts in fixed review order"
        >
          {charts.map((chart, index) => {
            const selected = index === selectedIndex;
            return (
              <button
                key={chart.id}
                type="button"
                role="option"
                aria-selected={selected}
                data-row-index={index}
                className={`${styles.queueRow} ${stateClass[chart.state]} ${selected ? styles.isSelected : ""}`}
                onClick={() => onSelect(index)}
                onKeyDown={(event) => onRowKeyDown(event, index)}
              >
                <span className={styles.queueIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.queueIdentity}>
                  <strong>{chart.label}</strong>
                  <small>
                    {chart.timeframe} · {chart.missingPiece}
                  </small>
                </span>
                <span className={`${styles.queueState} ${styles.stateText}`}>
                  {chart.state}
                </span>
              </button>
            );
          })}
        </div>

        <footer className={styles.queueFooter}>
          End of review set · fixed review order
        </footer>
      </section>
    </div>
  );
}
