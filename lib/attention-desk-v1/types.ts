// RangeClarity — Attention Desk Product Proof (ARCH-3) typed data contract.
//
// This contract is intentionally isolated to the proof route. It mirrors the
// frozen ARCH-3 "Review Bench" vocabulary. Nothing here is computed from a live
// market: every chart resolves to a bounded historical OHLC fixture, and the
// attention verdicts are calibrated concept readings, not runtime calculations.

export type AttentionState = "SKIP" | "WATCH" | "CLEAR";

export type ChaseLevel = "Low" | "Medium" | "High";

export type OhlcBar = {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
};

/** Provenance for a bounded historical fixture window. */
export type FixtureProvenance = {
  symbol: string;
  timeframe: string;
  fixtureId: string;
  boundedWindow: { start: string; end: string; bars: number };
  truthNote: string;
  source: { name: string; url: string; license: string };
};

/** A single reviewed chart. The State is the primary product verdict. */
export type ReviewChart = {
  id: string;
  label: string;
  timeframe: string;
  /** Date of the last confirmed historical bar for this chart. */
  asOf: string;
  ohlc: OhlcBar[];
  state: AttentionState;
  rcScore?: number;
  missingPiece: string;
  phase: string;
  chase: ChaseLevel;
  instruction: "None";
  /** Two-clause gate story: "<visible> is visible. <missing> is not." */
  story: string;
  /** "Why not higher?" reasoning detail. */
  reasoning: string;
  /** Concise evidence reading used in the dossier / accessible summary. */
  evidenceSummary: string;
  /** Per-chart calibration prompt (records whether the constraint changed). */
  calibrationPrompt: string;
  /** Which bounded fixture window this chart draws its evidence from. */
  provenance: FixtureProvenance;
};

export type ReviewSession = {
  id: string;
  title: string;
  charts: ReviewChart[];
};

/** Session-level counted grammar — never a fourth State. */
export type SessionResult = {
  total: number;
  skip: number;
  watch: number;
  clear: number;
  /** e.g. "0 of 10 charts earned CLEAR" — computed, never hardcoded. */
  headline: string;
  /** e.g. "8 SKIP · 2 WATCH · 0 CLEAR" — computed. */
  tally: string;
  /** Most repeated Missing Piece across the session. */
  mostRepeatedConstraint: string;
};
