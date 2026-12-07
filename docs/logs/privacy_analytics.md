# Privacy-first website analytics — V2 work log

## Purpose
Measure aggregate website usage without collecting personal profiles or interrupting reading with a consent popup. Evaluate privacy-preserving measurement before changing the existing GA4 opt-in system.

## Gates
| Gate | Status | Evidence and limits |
| --- | --- | --- |
| A1: owner objective recorded | PASS | December 3 owner requested aggregate usage rather than personal information, no automatic popup, footer Privacy Settings retained |
| A2: alternatives and privacy requirements researched | OPEN | Cloudflare manual RUM selected; privacy requirements and reporting access still to verify |
| A3: architecture, migration and validation plan approved | OPEN | Dec 7 owner approved migration direction; detailed privacy behavior remains unresolved |
| A4: implementation and local validation | OPEN | Existing production behavior unchanged |
| A5: publication, live checks and reporting validation | OPEN | Separate owner approval required |

## Last session
- December 3: Blog published at e4adbd5; closeout main 6957279. Owner pasted final Legion main blog checker PASS, clean 0/0, both SAFE verdicts before this lane setup.
- Existing GA4 uses explicit opt-in, 180-day preference, production HTTPS only and footer withdrawal. See website_seo log for November 29 production test evidence; December 3 Blog production consent retest unconfirmed.
- December 3 Windsor read-only GA4 query November 27–December 3 returned one active user, one session and four views, all November 29; likely owner test traffic, not proven independent readership. Search Console is independent of GA4 consent; search data ended December 1.
- Owner requested separate resumable lane for privacy-preserving usage measurement. No provider configuration, public HTML, scripts or consent changes requested.

- December 5: Windsor free plan paused reads with two accounts. Owner deselected Search Console in Windsor only; GA4 property 566139907 restored and verified for Nov 28–Dec 4 (1 user, 1 session, 4 views; same totals Nov 5–Dec 4). Independent readership unproven. Monday 08:00 ET report updated to GA4 only; scheduled execution unverified. GSC history remains intact.

- Dec 7: owner confirmed GitHub Pages DNS-only records, enabled Cloudflare Web Analytics manual installation and supplied public beacon snippet. DNS dashboard showed 30.6k queries over 30 days, not visits. Weekly GA4 report for Nov 30–Dec 6 returned no rows; prior week 1 user, 1 session, 4 views. Owner approved proceeding. Reviewed shared analytics.js, privacy.html and other required sources; no public files changed.

## Decisions in force
- Prioritize aggregate page usage, popular articles, referral sources and traffic trends; no individual profiles, advertising, remarketing, fingerprinting or unnecessary personal information.
- Desired experience: no automatic consent popup; keep footer Privacy Settings accessible. Do not auto-enable existing GA4 or equate absence of cookies with lawful or anonymous processing.
- Research Cloudflare Web Analytics first because TENSA already uses Cloudflare DNS; verify actual account capabilities and alternatives, including server/edge aggregate measurement and passive opt-in GA4. Cloudflare manual RUM selected Dec 7; no DNS or email changes.
- Check applicable privacy/cookie requirements for international visitors against current authoritative sources; verify collection, identifiers, IP handling, storage, retention, transfers, opt-out and vendor terms. Do not claim universal legal compliance without evidence.
- Keep GA4 and Search Console historical evidence; do not delete property/history or alter existing consent until approved migration. Owner approved Cloudflare migration Dec 7; retain historical GA4 data and validate replacement before switching reporting.

## Next
- Local main last verified clean/synchronized at 8358820 on Dec 5 before documentation edits; fast-forward when local work is needed. Remote documentation does not require a local check. No implementation branch created.
- Shared analytics.js currently manages GA4, popup and footer controls. Candidate migration scope: shared JS and privacy.html; audit public page coverage. Verify vendor privacy terms, consent requirements and GraphQL read-only access. Preserve Search Console; do not query through Windsor.
- Finalize privacy behavior (never silently override declined preferences), remove automatic popup where lawful, preserve footer settings, prevent duplicate measurement, test network/storage and rollback, review privacy disclosure. Owner approved migration direction; review specific changes and validate before publication. Verify controlled live visits and reporting access before switching automation.
- Keep separate from Blog navigation redesign; coordinate shared footer changes only after approval.

## Read before working
- `docs/logs/website_seo.md`
- `docs/logs/blog.md`
- `docs/website_state.md`
- `assets/js/analytics.js`
- `privacy.html`
- `index.html`

## Closeout updates
December 3: owner opened planning lane; existing analytics and public site unchanged. Dec 5 owner session checker for this lane PASS; later documentation commits require local fast-forward when needed. Dec 7 Cloudflare selected; implementation, privacy conclusion, live collection and API access remain open.
