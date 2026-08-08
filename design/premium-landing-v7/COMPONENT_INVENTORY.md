# COMPONENT INVENTORY — premium-landing-v7

Server Components by default; only motion/interactive regions are client.

Primitives: CtaLink* (button/link; UTM+rcTrack+anchor-scroll), SectionHeading, StateBadge,
Panel, Sparkline, InView* (view-analytics sentinel).

Sections: PremiumHeader* (mobile menu, scroll state), Hero → WatchlistScanner* (scroll-linked),
ClaritySteps, ProductProof (+ InView*), ChartAnalysis*, LensBreakdown, WhatYouReceive,
PurchaseJourney, Pricing (+ InView*), FAQ*, FinalCTA, PremiumFooter.

`*` = client component. All share one stylesheet `premium.module.css` (no duplicated CSS).
Config/data: config.ts, data/copy.ts, data/scanner.ts, fonts.ts. Analytics: lib/analytics.ts.
