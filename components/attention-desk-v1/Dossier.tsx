"use client";

import { useId, useState } from "react";
import styles from "./attentionDesk.module.css";
import type { ReviewChart, SessionResult } from "@/lib/attention-desk-v1/types";
import { DOCTRINE_BOUNDARY } from "@/lib/attention-desk-v1/session";
import { DisclosureChevron } from "./icons";

/** Session-level counted grammar. Restrained indigo — never a fourth State. */
export function SessionResultBlock({
  result,
  testId,
}: {
  result: SessionResult;
  testId?: string;
}) {
  return (
    <section className={styles.sessionResult} aria-label="Session result">
      <span className={styles.resultLabel}>SESSION RESULT</span>
      <strong data-testid={testId}>{result.headline}</strong>
      <p>{result.tally}</p>
      <p>Most repeated constraint: {result.mostRepeatedConstraint}</p>
    </section>
  );
}

function Disclosure({
  label,
  defaultOpen,
  children,
}: {
  label: string;
  defaultOpen: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  return (
    <section className={styles.reasoningSection}>
      <button
        type="button"
        className={styles.disclosureButton}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{label}</span>
        <DisclosureChevron />
      </button>
      <div className={styles.reasoningCopy} id={panelId} hidden={!open}>
        {children}
      </div>
    </section>
  );
}

/**
 * The Reasoning Dossier reads as one calm document. Section order is frozen:
 * Session Result · Why not higher? · Thesis vs Evidence · Calibration · Boundary.
 */
export default function Dossier({
  chart,
  result,
}: {
  chart: ReviewChart;
  result: SessionResult;
}) {
  return (
    <aside className={styles.dossier} aria-label="Reasoning dossier">
      <div className={styles.dossierHeading}>
        <strong>Reasoning dossier</strong>
        <span>Selected chart record</span>
      </div>

      <SessionResultBlock result={result} testId="dossier-session-headline" />

      <Disclosure label="Why not higher? — detail" defaultOpen>
        <p className={styles.reasoningLead} data-testid="dossier-detail">
          {chart.reasoning}
        </p>
      </Disclosure>

      <Disclosure label="Thesis vs Evidence" defaultOpen={false}>
        <dl>
          <dt>What is visible:</dt>
          <dd>{chart.story}</dd>
          <dt>Binding constraint:</dt>
          <dd>{chart.missingPiece}</dd>
          <dt>Evidence reading:</dt>
          <dd>{chart.evidenceSummary}</dd>
        </dl>
      </Disclosure>

      <Disclosure label="Calibration" defaultOpen={false}>
        <p>{chart.calibrationPrompt}</p>
      </Disclosure>

      <Disclosure label="Boundary" defaultOpen>
        <p className={styles.boundary}>{DOCTRINE_BOUNDARY}</p>
      </Disclosure>
    </aside>
  );
}
