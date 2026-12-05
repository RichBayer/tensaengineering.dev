# Privacy-first website analytics — V2 work log

## Purpose
Measure aggregate website usage without collecting personal profiles or interrupting reading with a consent popup. Evaluate privacy-preserving measurement before changing the existing GA4 opt-in system.

## Gates
| Gate | Status | Evidence and limits |
| --- | --- | --- |
| A1: owner objective recorded | PASS | December 3 owner requested aggregate usage rather than personal information, no automatic popup, footer Privacy Settings retained |
| A2: alternatives and privacy requirements researched | OPEN | Cloudflare Web Analytics is a candidate, not selected or verified |
| A3: architecture, migration and validation plan approved | OPEN | No implementation authorized |
| A4: implementation and local validation | OPEN | Existing production behavior unchanged |
| A5: publication, live checks and reporting validation | OPEN | Separate owner approval required |

## Last session
- December 3: Blog published at e4adbd5; closeout main 6957279. Owner pasted final Legion main blog checker PASS, clean 0/0, both SAFE verdicts before this lane setup.
- Existing GA4 uses explicit opt-in, 180-day preference, production HTTPS only and footer withdrawal. See website_seo log for November 29 production test evidence; December 3 Blog production consent retest unconfirmed.
- December 3 Windsor read-only GA4 query November 27–December 3 returned one active user, one session and four views, all November 29; likely owner test traffic, not proven independent readership. Search Console is independent of GA4 consent; search data ended December 1.
- Owner requested separate resumable lane for privacy-preserving usage measurement. No provider configuration, public HTML, scripts or consent changes requested.

- December 5: Windsor free plan paused reads with two accounts. Owner deselected Search Console in Windsor only; GA4 property 566139907 restored and verified for Nov 28–Dec 4 (1 user, 1 session, 4 views; same totals Nov 5–Dec 4). Independent readership unproven. Monday 08:00 ET report updated to GA4 only; scheduled execution unverified. GSC history remains intact.

## Decisions in force
- Prioritize aggregate page usage, popular articles, referral sources and traffic trends; no individual profiles, advertising, remarketing, fingerprinting or unnecessary personal information.
- Desired experience: no automatic consent popup; keep footer Privacy Settings accessible. Do not auto-enable existing GA4 or equate absence of cookies with lawful or anonymous processing.
- Research Cloudflare Web Analytics first because TENSA already uses Cloudflare DNS; verify actual account capabilities and alternatives, including server/edge aggregate measurement and passive opt-in GA4. No selection yet.
- Check applicable privacy/cookie requirements for international visitors against current authoritative sources; verify collection, identifiers, IP handling, storage, retention, transfers, opt-out and vendor terms. Do not claim universal legal compliance without evidence.
- Keep GA4 and Search Console historical evidence; do not delete property/history or alter existing consent until approved migration. No public changes or live configuration actions authorized.

## Next
- Local main last verified clean/synchronized at 8358820 on Dec 5 before documentation edits; fast-forward when local work is needed. Remote documentation does not require a local check. No implementation branch created.
- Inspect actual analytics.js, privacy policy, footer settings and existing SEO log. Review current Cloudflare documentation and available account features; compare aggregate metrics, cost, reporting/API access, data minimization, consent requirements and limitations. Confirm whether existing Windsor weekly report can use replacement data; preserve Search Console.
- Propose recommendation, privacy policy and settings behavior, handling existing accepted/declined preferences, duplicate measurement prevention, rollback, local/production network and storage tests, and reporting transition. Obtain owner approval before implementation or configuration changes.
- Keep separate from Blog navigation redesign; coordinate shared footer changes only after approval.

## Read before working
- `docs/logs/website_seo.md`
- `docs/logs/blog.md`
- `docs/website_state.md`
- `assets/js/analytics.js`
- `privacy.html`
- `index.html`

## Closeout updates
December 3: owner opened planning lane; existing analytics and public site unchanged. Dec 5 owner session checker for this lane PASS; later documentation commits require local fast-forward when needed. No vendor choice or legal conclusion established.
