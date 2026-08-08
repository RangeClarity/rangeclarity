# RESPONSIVE QA — premium-landing-v7

Captured (Playwright, production server): 1440, 1280, 1024, 768, 430-class, 390.

- ≥900px: two-column hero (copy | scanner); 3-up steps/journey; 3-up pricing; 2-up receive.
- <900px: hero single column; desktop nav → hamburger menu; steps/journey/pricing/receive → 1 column;
  proof & one-chart stack; lens rows keep label+bar+state.
- <480px: tighter container padding; scanner row drops the company name, keeps symbol+spark+badge.
- Mobile (390): header collapses to logo + hamburger; hero stacks; primary CTA full-width; scanner
  single-column and scans on scroll-into-view; no horizontal scroll (body overflow-x hidden; wide
  content constrained). Verified visually.
