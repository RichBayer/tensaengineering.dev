# Blog — V2 work log

## Purpose
Launch TENSA's practical Blog with five sourced AI Coding articles, AI Coding category and Blog home. Text-first release; improve artwork after launch.

## Gates
| Gate | Status | Evidence and limits |
| --- | --- | --- |
| B1: Article #1 topic and source packet approved | PASS | October 11 approved strategy; December 2 revised standalone draft; all five editorial drafts accepted |
| B2: current provider/account statements reverified | PASS | Owner explicitly accepts December 1–2 source/editorial and engineering claim reviews for this release; no new December 3 source recheck performed; no repeat research requested |
| B3: branch updated from main without losing approved Blog research | PASS | Merge 9acb8aa; latest main log commits still require local reconciliation before publication |
| B4: proof article drafted and reviewed | PASS | Five reviewed drafts and five HTML articles implemented; Article #1 baseline and photo approved in browser; provisional chart removed from markup |
| B5: category/home, links/metadata and publication checked | OPEN | Seven HTML pages, 33-URL candidate sitemap, inventory, linking documentation and preliminary structural inspection complete; local integration, validation, dates and publication approval pending |

## Last session
- December 1–2: approved drafts #1–5 at 01b3a88, 6be698d, 0a4c077, 77815cbc, 37e4400; Article #1 policy revision also preserved in [Drive](https://drive.google.com/drive/folders/1OCgcxAYUYwPNu687r4kBc4Ntw96USB8l). Preserve content, original strategy block until published HTML approved, and source boundaries; Continuum limited preview accepted, not available product.
- December 2: integrated main at 9acb8aa; baseline CSS 44784a7 and HTML 83af64e; owner approved browser layout. Editorial art direction ed09b74; approved workstation photograph and provisional SVG preserved at 84a0439. Legion Blog clean/synced at 84a0439 before switching to main; main 5f41227 clean, 0/0, SESSION CHECK PASS, CONNECTOR WRITE SAFE and LOG SAVE SAFE.
- December 3 phone-only: owner confirmed Legion unchanged/synced since prior session and explicitly approved bounded Blog branch connector exception. Main text-first log commit 74f658f followed prior handoff 6e3053f; local pulls not verified. No implementation on main.
- c4d3bc6 removes unapproved chart markup, keeps approved photo and copy. Unused assets/images/blog/ai-coding/context-accumulation.svg still tracked; remove from release candidate locally with owner approval; recoverable at 84a0439.
- Articles #2–5 HTML created from approved drafts at 300a947, ca53e40, c36286b, 04463ca; scoped Blog CSS for tables/prompt/index listings a1f6ad2; Blog home bb4ca31 and AI Coding category 554475a. Exact file readbacks PASS. No new artwork.
- Article breadcrumb and Blog header links added through 5787724; sitemap 073ec1d (26 original + 7 new = 33 unique URLs); page inventory 57aae6a (Needs review); linking strategy 6fa1b61. Exact readbacks PASS. Blog branch remote checkpoint 6fa1b6160bb0b7f702fc8ec4706c258efcba96d8.
- Preliminary automated inspection of seven pages: canonical and JSON-LD URL consistency, single H1, analytics script/privacy settings, unique IDs, local page destinations represented in sitemap PASS. Actual link/anchor/asset checks, source text fidelity review as needed, mobile/browser rendering and validation not yet performed locally. Dates deliberately unset.
- Site-wide nav deferred to local batch because existing headers are duplicated and context guide is 2060 lines (unsafe connector size). Local release helper prepare_tensa_blog_release.py supplied in December 3 phone-only chat; file inspected at handoff, expected branch/checkpoint matches. Dry run and actual checkout execution not yet performed.

## Decisions in force
- Owner prioritizes launching five approved text-first articles. No more research, writing, imagery or technical diagrams before release; owner explicitly accepts previous source and engineering reviews, including limited Continuum disclosure. Do not describe acceptance as a fresh recheck.
- Preserve actual TENSA branding, navy/grid background, header/footer, approved article layout, text-column photograph and approved copy. No shared CSS redesign, new categories, RSS, comments, newsletter or affiliate changes.
- New Blog URLs may enter navigation/sitemap only within validated release candidate; no live claims before deployment evidence. No automatic commit/push/merge/deploy from helper. Separate owner approval required for publication.
- Future figures must accurately represent real evidence, not decorative blocks or invented breakdowns. Distinguish active context, cumulative usage, reasoning/output, tool results, cache and compaction; measured/derived/estimated/unavailable separately. Post-launch only.
- Current repo instructions/evidence own continuity; do not ingest prior conversations or rejected visual experiments. Exception: owner returns to December 3 phone-only chat solely to download release helper. Inspect actual helper source and review diff before execution.

## Next
- Tonight on Legion in TENSA website terminal: verify actual local state, fetch and fast-forward main to current remote log; run main blog session check. Switch to feature/blog-public-foundation, fast-forward to 6fa1b61 (or verify newer remote changes), run Blog session check. Merge current main locally without rebase/force; review conflicts preserving newer shared standards and all approved Blog work. Require clean state and appropriate checks before edits; phone-only exception ends.
- REMIND OWNER: return to the December 3 phone-only Blog launch conversation (the response titled "Local release script ready") and download prepare_tensa_blog_release.py to Windows Downloads. Do not invent a new sandbox link in fresh thread. Expected WSL file /mnt/c/Users/richb/Downloads/prepare_tensa_blog_release.py. Inspect actual file before use; script is not committed to website repo.
- Helper dry run (default no writes): python3 /mnt/c/Users/richb/Downloads/prepare_tensa_blog_release.py --publication-date YYYY-MM-DD --diff (substitute actual approved launch date on Legion). Requires expected branch, clean tracked/untracked state, 6fa1b61 and fetched origin/main + origin/Blog ancestors, 33 known sitemap routes. Review proposed edits; only after approval repeat with --apply. Expected changes: 26 existing primary headers, five article date/byline/JSON-LD records, sitemap lastmod for seven new routes; indexes unchanged. If check fails stop and inspect; no reset/force. No Git writes/deployment by script.
- Remove unused provisional SVG from candidate with owner approval; preserve photo. Review navigation on all pages including mobile; update inventory/navigation documentation and other owned facts as appropriate (do not mark Live before verification). Check article bylines/dates, titles/meta, canonical/schema, related links, actual local assets/anchors, consent behavior, no internal/private content. Use existing repo validation scripts and real browser preview of all seven new pages; inspect diff and run V2 review-mode checker before merge. Resolve defects only within agreed scope.
- Obtain separate owner approval for commit/push/merge/publication after validation. Verify Pages build and live pages, then submit sitemap/new URLs in Search Console and record actual evidence; submission is not indexing. Update inventory/log after release. No release date fabrication or repeated editorial research.
- Post-launch: evidence-first Claude Code/Codex telemetry research with approved read-only extraction. Inspect provider record schemas and documentation; collect aggregate token counts/event types/order only, no raw prompts/reasoning/code/credentials/private details. Compare context per model request versus cumulative usage, annotate observed events and limitations before choosing visualization. Preserve photo and avoid rejected visual styles.

## Read before working
- On Blog branch: docs/planning/blog_reader_experience.md, docs/planning/blog_strategy.md, docs/planning/blog_engagement_strategy.md for approved launch structure and styling.
- On reconciled Blog branch: docs/planning/page_inventory.md, docs/planning/internal_linking_strategy.md for implemented routes and release status.
- On Blog branch: actual sitemap.xml and seven Blog HTML pages plus assets/css/blog.css; expand to existing affected HTML, validation scripts and shared source/style/SEO standards per operating rules. Do not reopen completed editorial research or provisional chart design.

## Closeout updates
December 3 phone-only handoff: B1–B4 PASS (B2 owner acceptance of prior reviews, not fresh recheck); B5 OPEN. All seven pages implemented on remote Blog branch 6fa1b61. Only main Blog log updated here under owner handoff request and confirmed unchanged local state; no fresh local SAFE check possible. Main and Blog reconciliation, helper dry run, release validation and approval remain pending. Menu unchanged. No Blog publication or merge; log-only main commit may rebuild existing Pages site.
