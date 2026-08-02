# UTM_AND_ATTRIBUTION_SYSTEM
Convention (lowercase, snake_case values; never omit source/medium/campaign):
`?utm_source={src}&utm_medium={medium}&utm_campaign={campaign}&utm_content={content_id}`
Sources: x, instagram, tiktok, youtube, youtube_shorts, linkedin, reddit, discord,
telegram, email, dm, referral, meta_ads, google_ads, x_ads.
Mediums: organic_social, community, email, dm, referral, paid_social, paid_search.
Campaigns: founder_beta_launch (current), then {theme}_{yyyymm} (e.g. weakest_lens_202609).
Content ids = content-system IDs: skip_chart_01, weakest_lens_01, X-014, SF-07…
Example: https://rangeclarity.com/?utm_source=x&utm_medium=organic_social&utm_campaign=founder_beta_launch&utm_content=skip_chart_01
Runtime behavior (lib/utm.ts): first-touch fields persist in sessionStorage for the tab;
attached to every analytics event; automatically appended to any /beta link on click →
the intake page URL carries attribution. Limitation: hosted Lemon Squeezy checkout is a
manual-link flow with no webhook — purchase-level attribution is NOT automatic. Manual
fallback (documented in CRM schema): record the lead's UTM/source at intake review time;
optional future step = LS checkout custom fields. Helper: scripts snippet in this doc —
`node -e 'const [u,s,m,c,i]=process.argv.slice(1);const x=new URL(u);x.searchParams.set("utm_source",s);x.searchParams.set("utm_medium",m);x.searchParams.set("utm_campaign",c);x.searchParams.set("utm_content",i);console.log(x.href)' https://rangeclarity.com x organic_social founder_beta_launch skip_chart_01`
