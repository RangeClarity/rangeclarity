# HOSTED_PREVIEW_FUNCTIONAL_QA
Hosted route/content checks (Vercel connector): / serves Mode B (see verification doc);
/beta, /beta/free-access, /beta/tradingview-access, /beta/faq, /beta/disclaimer,
/terms, /privacy, /tradingview-setup all linked from the page and covered by the
desktop e2e suite against the identical production build. Interactive QA executed on
that build (sandbox browser cannot reach *.vercel.app): 32/32 e2e + 16/16 interaction
sweep — navigation/anchors/menu, Member Access, tabs, row selection (chart+symbol+TF+
verdict+lens+explanation update), sorting asc/desc, verdict filtering, currency
selector, Share, Export, Re-scan, walkthrough (open/Esc/focus/reduced-motion/mobile),
pricing CTAs → /beta?plan=… with correct preselection, one-time pricing only, browser
back OK, keyboard focus visible, zero console errors, zero 404s, no dead controls, no
mobile overflow. WebKit remains founder-machine only:
`npx playwright install webkit && npm run test:e2e` — not claimed here.
