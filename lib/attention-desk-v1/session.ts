// RangeClarity — Attention Desk Product Proof review session.
//
// Ten reviewed charts drawn from TWO bounded historical OHLC fixtures. Chart
// labels are illustrative / controlled fixtures — NOT live symbols. The State,
// Missing Piece, Phase, and Chase are calibrated concept readings taken from
// the frozen ARCH-3 Evidence Vitality v2 dataset. CLEAR is rare by design: this
// session earns zero CLEAR, and the Session Result is COMPUTED from the array
// (never hardcoded). All vocabulary is restricted to the implemented model
// documented in PRODUCT_TRUTH_AUDIT_v1.md.

import type {
  AttentionState,
  ChaseLevel,
  FixtureProvenance,
  OhlcBar,
  ReviewChart,
  ReviewSession,
  SessionResult,
} from "./types";
import watchFixtureJson from "./fixtures/aapl-watch-2016q1.json";
import zeroFixtureJson from "./fixtures/aapl-zero-2015q3.json";

type FixtureFile = {
  symbol: string;
  timeframe: string;
  fixtureId: string;
  truthNote: string;
  boundedWindow: { start: string; end: string; bars: number };
  source: { name: string; url: string; license: string };
  bars: OhlcBar[];
};

const watchFixture = watchFixtureJson as unknown as FixtureFile;
const zeroFixture = zeroFixtureJson as unknown as FixtureFile;

type FixtureKey = "watch" | "zero";

const fixtures: Record<FixtureKey, FixtureFile> = {
  watch: watchFixture,
  zero: zeroFixture,
};

function provenanceOf(fixture: FixtureFile): FixtureProvenance {
  return {
    symbol: fixture.symbol,
    timeframe: fixture.timeframe,
    fixtureId: fixture.fixtureId,
    boundedWindow: fixture.boundedWindow,
    truthNote: fixture.truthNote,
    source: fixture.source,
  };
}

// State-level constants (identical framing to the frozen prototype).
export const STATE_MEANING: Record<AttentionState, string> = {
  SKIP: "This chart has not earned attention.",
  WATCH: "Partial clarity. One binding constraint remains.",
  CLEAR: "Attention permission — not action.",
};

export const STATE_BOUNDARY: Record<AttentionState, string> = {
  SKIP: "SKIP does not mean price cannot move.",
  WATCH: "WATCH is not ‘get ready.’ Attention context, never action.",
  CLEAR: "CLEAR is not action. Instruction remains None.",
};

// The permanent doctrine line shown in the Boundary dossier section.
export const DOCTRINE_BOUNDARY =
  "RC Score is permission, not prediction. No signals. No targets. Not financial advice.";

type RawChart = {
  label: string;
  timeframe: string;
  state: AttentionState;
  story: string;
  missingPiece: string;
  phase: string;
  chase: ChaseLevel;
  reasoning: string;
  fixture: FixtureKey;
};

// Frozen dataset (source: output/attention-desk-arch3-evidence-v2/shared/data.js).
// Distribution: 8 SKIP · 2 WATCH · 0 CLEAR. CLEAR is rare by design.
const RAW_CHARTS: RawChart[] = [
  {
    label: "Northfield 03", timeframe: "1D", state: "SKIP",
    story: "Movement is visible. Structure is not.",
    missingPiece: "Needs cleaner regime", phase: "No Structure", chase: "Low",
    reasoning: "Regime remains noisy enough to cap the structural read.",
    fixture: "zero",
  },
  {
    label: "Meridian 08", timeframe: "1D", state: "WATCH",
    story: "Structure is visible. Confirmation is not.",
    missingPiece: "Breakout not confirmed", phase: "Breakout Watch", chase: "Low",
    reasoning: "A structural boundary is visible; confirmation is absent.",
    fixture: "watch",
  },
  {
    label: "Atlas 21", timeframe: "1D", state: "SKIP",
    story: "Movement is visible. Structure is not.",
    missingPiece: "Needs cleaner regime", phase: "No Structure", chase: "Low",
    reasoning: "Overlapping structure keeps the regime from resolving cleanly.",
    fixture: "zero",
  },
  {
    label: "Slate Harbor 16", timeframe: "1D", state: "SKIP",
    story: "A transition is visible. A stable regime is not.",
    missingPiece: "Needs cleaner regime", phase: "Transition", chase: "Low",
    reasoning: "A transition is present without a stable regime.",
    fixture: "zero",
  },
  {
    label: "Emberline 11", timeframe: "1D", state: "SKIP",
    story: "Direction is visible. Slope confirmation is not.",
    missingPiece: "Needs slope-confirmed structure", phase: "Base", chase: "Medium",
    reasoning: "Directional structure is not confirmed by slope.",
    fixture: "zero",
  },
  {
    label: "Orbit 07", timeframe: "1D", state: "WATCH",
    story: "A base is visible. Regime quality still binds.",
    missingPiece: "Needs cleaner regime", phase: "Base", chase: "Low",
    reasoning: "A base is visible while regime quality remains the binding constraint.",
    fixture: "watch",
  },
  {
    label: "Delta Frame 04", timeframe: "1D", state: "SKIP",
    story: "Structure is changing. Momentum is not aligned.",
    missingPiece: "Momentum not aligned", phase: "Transition", chase: "Medium",
    reasoning: "Momentum does not align with the current structural transition.",
    fixture: "zero",
  },
  {
    label: "Harbor 12", timeframe: "1D", state: "SKIP",
    story: "Movement is clear. Location is not contained.",
    missingPiece: "Too extended from structure", phase: "Extended", chase: "High",
    reasoning: "Current location is too extended from usable structure.",
    fixture: "watch",
  },
  {
    label: "Northline 05", timeframe: "1D", state: "SKIP",
    story: "Movement is visible. Structure is not.",
    missingPiece: "Needs cleaner regime", phase: "No Structure", chase: "Low",
    reasoning: "No stable directional structure has emerged from the regime.",
    fixture: "zero",
  },
  {
    label: "Fieldstone 09", timeframe: "1D", state: "SKIP",
    story: "Evidence is present. Agreement is not.",
    missingPiece: "Structure conflict unresolved", phase: "Transition", chase: "Medium",
    reasoning: "The current structural reads remain in conflict.",
    fixture: "zero",
  },
];

function slug(label: string): string {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function toReviewChart(raw: RawChart): ReviewChart {
  const fixture = fixtures[raw.fixture];
  const provenance = provenanceOf(fixture);
  return {
    id: slug(raw.label),
    label: raw.label,
    timeframe: raw.timeframe,
    asOf: fixture.boundedWindow.end,
    ohlc: fixture.bars,
    state: raw.state,
    missingPiece: raw.missingPiece,
    phase: raw.phase,
    chase: raw.chase,
    instruction: "None",
    story: raw.story,
    reasoning: raw.reasoning,
    evidenceSummary: `${raw.phase} phase · Chase ${raw.chase} · ${raw.missingPiece}`,
    calibrationPrompt:
      `Record whether the binding constraint — ${raw.missingPiece} — changed. ` +
      "Outcome and later price movement remain outside this concept.",
    provenance,
  };
}

export const REVIEW_SESSION: ReviewSession = {
  id: "arch3-review-set-v1",
  title: "Review Set",
  charts: RAW_CHARTS.map(toReviewChart),
};

export function computeSessionResult(session: ReviewSession): SessionResult {
  const charts = session.charts;
  const total = charts.length;
  const skip = charts.filter((c) => c.state === "SKIP").length;
  const watch = charts.filter((c) => c.state === "WATCH").length;
  const clear = charts.filter((c) => c.state === "CLEAR").length;

  const counts = new Map<string, number>();
  for (const c of charts) {
    if (c.state === "CLEAR") continue;
    counts.set(c.missingPiece, (counts.get(c.missingPiece) ?? 0) + 1);
  }
  let mostRepeatedConstraint = "—";
  let best = 0;
  for (const [piece, count] of counts) {
    if (count > best) {
      best = count;
      mostRepeatedConstraint = piece;
    }
  }

  return {
    total,
    skip,
    watch,
    clear,
    headline: `${clear} of ${total} charts earned CLEAR`,
    tally: `${skip} SKIP · ${watch} WATCH · ${clear} CLEAR`,
    mostRepeatedConstraint,
  };
}

export type Scenario = "standard" | "zero";

/**
 * The session earns zero CLEAR either way. The scenario only changes which
 * chart is selected first, so the proof can be captured landing on a WATCH
 * (standard) or on a SKIP / empty-attention chart (zero-CLEAR).
 */
export function initialIndexForScenario(
  session: ReviewSession,
  scenario: Scenario,
): number {
  if (scenario === "zero") {
    const skip = session.charts.findIndex((c) => c.state === "SKIP");
    return skip >= 0 ? skip : 0;
  }
  const watch = session.charts.findIndex((c) => c.state === "WATCH");
  return watch >= 0 ? watch : 0;
}
