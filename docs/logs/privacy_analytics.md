# Privacy-first website analytics — V2 work log

## Purpose
Measure aggregate website usage without collecting personal profiles or interrupting reading with a consent popup. Evaluate privacy-preserving measurement before changing the existing GA4 opt-in system.

## Gates
| Gate | Status | Evidence and limits |
| --- | --- | --- |
| A1: owner objective recorded | PASS | December 3 owner requested aggregate usage rather than personal information, no automatic popup, footer Privacy Settings retained |
| A2: alternatives and privacy requirements researched | OPEN | Initial review complete; conservative US-only exemption deployed; Australia/NZ priority follow-up; no blanket legal compliance claim |
| A3: architecture, migration and validation plan approved | PASS | Owner approved regional consent migration and publication Dec 7; US exempt, others/unknown require consent |
| A4: implementation and validation | PASS | Seven simulated JS cases passed per session; actual local checkout not verified |
| A5: publication, live checks and reporting validation | OPEN | PR #1 merged aad67c6; live browser and site-specific GraphQL count verified; first scheduled report pending |

## Last session
- December 3: Blog published at e4adbd5; closeout main 6957279. Owner pasted final Legion main blog checker PASS, clean 0/0, both SAFE verdicts before this lane setup.
- Existing GA4 uses explicit opt-in, 180-day preference, production HTTPS only and footer withdrawal. See website_seo log for November 29 production test evidence; December 3 Blog production consent retest unconfirmed.
- December 3 Windsor read-only GA4 query November 27–December 3 returned one active user, one session and four views, all November 29; likely owner test traffic, not proven independent readership. Search Console is independent of GA4 consent; search data ended December 1.
- Owner requested separate resumable lane for privacy-preserving usage measurement. No provider configuration, public HTML, scripts or consent changes requested.

- December 5: Windsor free plan paused reads with two accounts. Owner deselected Search Console in Windsor only; GA4 property 566139907 restored and verified for Nov 28–Dec 4 (1 user, 1 session, 4 views; same totals Nov 5–Dec 4). Independent readership unproven. Monday 08:00 ET report updated to GA4 only; scheduled execution unverified. GSC history remains intact.

- Dec 7: owner confirmed GitHub Pages DNS-only records, enabled Cloudflare Web Analytics manual installation and supplied public beacon snippet. DNS dashboard showed 30.6k queries over 30 days, not visits. Weekly GA4 report for Nov 30–Dec 6 returned no rows; prior week 1 user, 1 session, 4 views. Owner approved proceeding. Reviewed shared analytics.js, privacy.html and other required sources; no public files changed.

- Dec 7: PR #1 merged to main at aad67c60f6cd65db9ffc65618498c3769b813a4d. Prior session reported seven simulated consent cases passed and live US browser showed no popup, active Cloudflare beacon, footer Privacy Settings, no GA4. International browser checks not performed.
- Dec 7 closeout: Cloudflare manual RUM site configuration matched tensaengineering.dev; GraphQL siteTag-filtered query returned count 1 for requestHost tensaengineering.dev (00:00–21:35 UTC Dec 7). Not proof of independent readership. Weekly TENSA Weekly Analytics task updated successfully from GA4 to Cloudflare, schedule unchanged Monday 08:00 ET; first new run due Dec 14.

- December 12: owner terminal confirmed deletion of merged remote `feature/cloudflare-web-analytics-20261207`; GitHub comparison showed zero unique commits and 18 behind main. Local main clean and synchronized at ab9b9b2 before documentation housekeeping.

## Decisions in force
- Prioritize aggregate page usage, popular articles, referral sources and traffic trends; no individual profiles, advertising, remarketing, fingerprinting or unnecessary personal information.
- Desired experience: no automatic consent popup; keep footer Privacy Settings accessible. Do not auto-enable existing GA4 or equate absence of cookies with lawful or anonymous processing.
- Research Cloudflare Web Analytics first because TENSA already uses Cloudflare DNS; verify actual account capabilities and alternatives, including server/edge aggregate measurement and passive opt-in GA4. Cloudflare manual RUM selected Dec 7; no DNS or email changes.
- Check applicable privacy/cookie requirements for international visitors against current authoritative sources; verify collection, identifiers, IP handling, storage, retention, transfers, opt-out and vendor terms. Do not claim universal legal compliance without evidence.
- Keep GA4 and Search Console historical evidence; do not delete property/history or alter existing consent until approved migration. Owner approved Cloudflare migration Dec 7; retain historical GA4 data and validate replacement before switching reporting.

## Next
- Branch main; remote merge aad67c6 preserved and completed feature branch retired. Local main verified clean/synchronized at ab9b9b2 December 12 before documentation housekeeping. Pull subsequent documentation commits before local edits.
- Check first scheduled Cloudflare report Dec 14; verify supported page/referral/visit metrics, report missing data honestly and distinguish page loads from unique users. Preserve GA4 and GSC history; no cross-provider trend equivalence.
- International privacy review: Australia/NZ priority, then Canada (Quebec), Japan, Singapore and others; retain US-only exemption and fail-closed behavior until further approved evidence. Review US applicable requirements too. No new permission or DNS changes authorized.
- Owner visual check and real international browser validation remain optional follow-up evidence; do not claim universal compliance.

## Read before working
- `docs/logs/website_seo.md`
- `docs/logs/blog.md`
- `docs/website_state.md`
- `assets/js/analytics.js`
- `privacy.html`
- `index.html`

## Closeout updates
December 3: owner opened planning lane; existing analytics and public site unchanged. Dec 5 owner session checker for this lane PASS; later documentation commits require local fast-forward when needed. Dec 7 migration published; live collection and site-specific API confirmed; weekly report reconfigured; first scheduled run and broader privacy review remain open. December 12: merged feature branch retired; no analytics configuration changes.
