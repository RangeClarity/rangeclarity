/**
 * Illustrative scanner dataset for the public product preview.
 *
 * THIS IS NOT LIVE MARKET DATA. Every value here is hand-authored, illustrative
 * sample data used only to demonstrate how the attention filter behaves. The
 * purchased beta product runs inside TradingView. The UI must label this clearly.
 *
 * Doctrine (locked): CLEAR / WATCH / SKIP only. No scores, no predictions,
 * no targets, no trade calls. The "Weakest Lens" is the limiting condition.
 */

export type Verdict = "CLEAR" | "WATCH" | "SKIP";
export type Lens =
  | "Structure"
  | "Momentum"
  | "Location"
  | "Extension"
  | "Regime"
  | "Zone Quality";
export type LensState =
  | "Strong"
  | "Acceptable"
  | "Unresolved"
  | "Limiting"
  | "Conflict";
export type Timeframe = "Daily" | "Weekly";

export type ScannerRowData = {
  symbol: string;
  name: string;
  /** normalized 0..1 sparkline points, per timeframe. */
  spark: Record<Timeframe, number[]>;
  /** attention state per timeframe. */
  verdict: Record<Timeframe, Verdict>;
  /** the limiting lens (shown on expand). */
  weakestLens: Lens;
  currentState: string;
  whatChanged: string;
  nextCondition: string;
  /** per-lens read for the breakdown (illustrative). */
  lenses: { lens: Lens; state: LensState }[];
};

// prettier-ignore
const S = (a: number[]) => a;

export const SCANNER_ROWS: ScannerRowData[] = [
  {
    symbol: "AVLR", name: "Avalor Systems",
    spark: { Daily: S([.42,.44,.43,.46,.45,.48,.5,.49,.52,.55,.57,.56,.6,.62,.63,.66,.68,.67,.7,.72,.74,.76,.78,.8]),
             Weekly: S([.3,.33,.36,.38,.42,.45,.5,.54,.58,.62,.66,.7,.72,.75,.77,.79,.8,.81,.82,.83,.84,.85,.86,.88]) },
    verdict: { Daily: "CLEAR", Weekly: "CLEAR" },
    weakestLens: "Extension",
    currentState: "Structure is aligned and holding above a reclaimed zone.",
    whatChanged: "Location moved from mid-range into a clean higher zone on the last session.",
    nextCondition: "Extension is stretched — a pause or hold would resolve the only soft lens.",
    lenses: [
      { lens: "Structure", state: "Strong" }, { lens: "Momentum", state: "Strong" },
      { lens: "Location", state: "Strong" }, { lens: "Zone Quality", state: "Acceptable" },
      { lens: "Regime", state: "Acceptable" }, { lens: "Extension", state: "Limiting" },
    ],
  },
  {
    symbol: "NRDC", name: "Nordic Compute",
    spark: { Daily: S([.5,.52,.51,.53,.55,.54,.57,.59,.58,.6,.62,.61,.63,.62,.64,.66,.65,.67,.66,.68,.67,.69,.68,.7]),
             Weekly: S([.4,.42,.45,.47,.5,.52,.55,.57,.6,.62,.63,.64,.65,.66,.66,.67,.67,.68,.68,.69,.69,.7,.7,.71]) },
    verdict: { Daily: "WATCH", Weekly: "CLEAR" },
    weakestLens: "Momentum",
    currentState: "Range is maturing with a firmer base; one condition away from clean.",
    whatChanged: "Zone Quality improved as the base tightened against support.",
    nextCondition: "Momentum needs to confirm — a decisive push would move this from WATCH.",
    lenses: [
      { lens: "Structure", state: "Strong" }, { lens: "Location", state: "Acceptable" },
      { lens: "Zone Quality", state: "Strong" }, { lens: "Regime", state: "Acceptable" },
      { lens: "Extension", state: "Acceptable" }, { lens: "Momentum", state: "Unresolved" },
    ],
  },
  {
    symbol: "HELX", name: "Helix Bio",
    spark: { Daily: S([.6,.58,.61,.59,.62,.6,.63,.61,.64,.62,.65,.63,.66,.64,.63,.62,.61,.6,.61,.6,.62,.61,.63,.62]),
             Weekly: S([.55,.57,.56,.58,.57,.59,.58,.6,.59,.61,.6,.62,.61,.6,.59,.6,.61,.6,.62,.61,.62,.63,.62,.64]) },
    verdict: { Daily: "WATCH", Weekly: "WATCH" },
    weakestLens: "Location",
    currentState: "Holding structure but sitting inside an unresolved zone.",
    whatChanged: "Regime steadied after a choppy stretch.",
    nextCondition: "Location must clear the overhead zone before this reads clean.",
    lenses: [
      { lens: "Structure", state: "Acceptable" }, { lens: "Momentum", state: "Acceptable" },
      { lens: "Regime", state: "Strong" }, { lens: "Zone Quality", state: "Acceptable" },
      { lens: "Extension", state: "Acceptable" }, { lens: "Location", state: "Unresolved" },
    ],
  },
  {
    symbol: "TDWL", name: "Tidewell Energy",
    spark: { Daily: S([.7,.68,.66,.67,.64,.62,.63,.6,.58,.59,.56,.54,.55,.52,.5,.51,.48,.46,.47,.44,.45,.43,.44,.42]),
             Weekly: S([.75,.72,.7,.68,.65,.63,.6,.58,.55,.53,.5,.48,.46,.45,.44,.43,.42,.42,.41,.41,.4,.4,.39,.39]) },
    verdict: { Daily: "SKIP", Weekly: "SKIP" },
    weakestLens: "Structure",
    currentState: "Structure is breaking down; strengths elsewhere do not offset it.",
    whatChanged: "Structure rolled from acceptable to limiting as support gave way.",
    nextCondition: "A structural base needs to form before attention is warranted.",
    lenses: [
      { lens: "Momentum", state: "Unresolved" }, { lens: "Location", state: "Unresolved" },
      { lens: "Regime", state: "Conflict" }, { lens: "Zone Quality", state: "Unresolved" },
      { lens: "Extension", state: "Acceptable" }, { lens: "Structure", state: "Limiting" },
    ],
  },
  {
    symbol: "QRVO", name: "Quorvo Metals",
    spark: { Daily: S([.48,.5,.47,.49,.46,.48,.45,.47,.44,.46,.43,.45,.42,.44,.41,.43,.4,.42,.39,.41,.38,.4,.37,.39]),
             Weekly: S([.5,.48,.49,.47,.48,.46,.47,.45,.46,.44,.45,.43,.44,.42,.43,.41,.42,.4,.41,.39,.4,.38,.39,.37]) },
    verdict: { Daily: "SKIP", Weekly: "SKIP" },
    weakestLens: "Regime",
    currentState: "Regime is against the setup; not today.",
    whatChanged: "Regime shifted to conflict as broader conditions turned.",
    nextCondition: "A regime realignment is required before this is worth review.",
    lenses: [
      { lens: "Structure", state: "Unresolved" }, { lens: "Momentum", state: "Unresolved" },
      { lens: "Location", state: "Acceptable" }, { lens: "Zone Quality", state: "Unresolved" },
      { lens: "Extension", state: "Acceptable" }, { lens: "Regime", state: "Limiting" },
    ],
  },
  {
    symbol: "BRCH", name: "Birchwood Retail",
    spark: { Daily: S([.52,.51,.53,.52,.54,.53,.52,.54,.53,.55,.54,.53,.52,.54,.53,.55,.54,.53,.55,.54,.53,.55,.54,.53]),
             Weekly: S([.5,.51,.5,.52,.51,.52,.51,.53,.52,.53,.52,.53,.52,.53,.52,.54,.53,.54,.53,.54,.53,.54,.53,.55]) },
    verdict: { Daily: "SKIP", Weekly: "WATCH" },
    weakestLens: "Momentum",
    currentState: "Flat and directionless; nothing has earned attention.",
    whatChanged: "Little changed — the range stayed narrow and quiet.",
    nextCondition: "Momentum needs to appear before there is anything to review.",
    lenses: [
      { lens: "Structure", state: "Acceptable" }, { lens: "Location", state: "Acceptable" },
      { lens: "Regime", state: "Acceptable" }, { lens: "Zone Quality", state: "Acceptable" },
      { lens: "Extension", state: "Acceptable" }, { lens: "Momentum", state: "Limiting" },
    ],
  },
  {
    symbol: "OSPR", name: "Osprey Freight",
    spark: { Daily: S([.66,.64,.65,.62,.63,.6,.61,.58,.59,.6,.57,.58,.55,.56,.57,.54,.55,.52,.53,.54,.51,.52,.5,.51]),
             Weekly: S([.7,.68,.66,.64,.62,.6,.61,.59,.57,.58,.56,.54,.55,.53,.54,.52,.53,.51,.52,.5,.51,.49,.5,.48]) },
    verdict: { Daily: "SKIP", Weekly: "SKIP" },
    weakestLens: "Zone Quality",
    currentState: "Zones are muddy; the read is low quality right now.",
    whatChanged: "Zone Quality degraded as levels overlapped.",
    nextCondition: "Cleaner zones need to form before this is worth a look.",
    lenses: [
      { lens: "Structure", state: "Acceptable" }, { lens: "Momentum", state: "Unresolved" },
      { lens: "Location", state: "Unresolved" }, { lens: "Regime", state: "Acceptable" },
      { lens: "Extension", state: "Acceptable" }, { lens: "Zone Quality", state: "Limiting" },
    ],
  },
  {
    symbol: "CDRA", name: "Cindra Health",
    spark: { Daily: S([.44,.46,.45,.47,.46,.48,.47,.49,.48,.5,.49,.48,.5,.49,.51,.5,.49,.51,.5,.52,.51,.5,.52,.51]),
             Weekly: S([.42,.44,.43,.45,.44,.46,.45,.47,.46,.48,.47,.49,.48,.5,.49,.48,.5,.49,.51,.5,.49,.51,.5,.52]) },
    verdict: { Daily: "SKIP", Weekly: "SKIP" },
    weakestLens: "Extension",
    currentState: "Choppy and overextended in places; not a clean read.",
    whatChanged: "Extension pushed to limiting after a fast move.",
    nextCondition: "A reset in extension is needed before attention is due.",
    lenses: [
      { lens: "Structure", state: "Acceptable" }, { lens: "Momentum", state: "Acceptable" },
      { lens: "Location", state: "Unresolved" }, { lens: "Regime", state: "Acceptable" },
      { lens: "Zone Quality", state: "Unresolved" }, { lens: "Extension", state: "Limiting" },
    ],
  },
  {
    symbol: "VNTR", name: "Ventura Robotics",
    spark: { Daily: S([.58,.56,.57,.55,.56,.54,.55,.53,.54,.52,.53,.51,.52,.5,.51,.49,.5,.48,.49,.47,.48,.46,.47,.45]),
             Weekly: S([.6,.58,.56,.57,.55,.53,.54,.52,.5,.51,.49,.47,.48,.46,.47,.45,.46,.44,.45,.43,.44,.42,.43,.41]) },
    verdict: { Daily: "SKIP", Weekly: "SKIP" },
    weakestLens: "Location",
    currentState: "Slipping out of its zone; location no longer supports a look.",
    whatChanged: "Location weakened as price left the prior base.",
    nextCondition: "Price must re-enter a defined zone before this is worth review.",
    lenses: [
      { lens: "Structure", state: "Acceptable" }, { lens: "Momentum", state: "Unresolved" },
      { lens: "Regime", state: "Acceptable" }, { lens: "Zone Quality", state: "Unresolved" },
      { lens: "Extension", state: "Acceptable" }, { lens: "Location", state: "Limiting" },
    ],
  },
  {
    symbol: "MPLE", name: "Maple Grid Power",
    spark: { Daily: S([.5,.49,.5,.48,.49,.5,.49,.48,.5,.49,.48,.49,.5,.49,.48,.49,.48,.49,.48,.49,.48,.49,.48,.47]),
             Weekly: S([.5,.5,.49,.5,.49,.5,.49,.5,.49,.5,.49,.48,.49,.48,.49,.48,.49,.48,.49,.48,.47,.48,.47,.48]) },
    verdict: { Daily: "SKIP", Weekly: "SKIP" },
    weakestLens: "Momentum",
    currentState: "Inert. No structure worth attention today.",
    whatChanged: "Nothing meaningful changed this session.",
    nextCondition: "The chart needs to do something before it earns a review.",
    lenses: [
      { lens: "Structure", state: "Acceptable" }, { lens: "Location", state: "Acceptable" },
      { lens: "Regime", state: "Acceptable" }, { lens: "Zone Quality", state: "Acceptable" },
      { lens: "Extension", state: "Acceptable" }, { lens: "Momentum", state: "Limiting" },
    ],
  },
];

export function tallies(tf: Timeframe) {
  const t = { CLEAR: 0, WATCH: 0, SKIP: 0 } as Record<Verdict, number>;
  for (const r of SCANNER_ROWS) t[r.verdict[tf]]++;
  return t;
}

/** total rows that earned a closer look (WATCH + CLEAR). */
export function deserving(tf: Timeframe): number {
  const t = tallies(tf);
  return t.CLEAR + t.WATCH;
}
