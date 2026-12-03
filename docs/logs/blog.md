# Blog — V2 work log

## Purpose
Launch TENSA's practical Blog with five sourced AI Coding articles, a category page and Blog home, keeping unpublished paths out of navigation and sitemap.

## Gates
| Gate | Status | Evidence and limits |
| --- | --- | --- |
| B1: Article #1 topic and source packet approved | PASS | October 11 approved strategy; December 2 revised standalone draft |
| B2: current provider/account statements reverified | OPEN | December 2 editorial/provider review completed; publication-day freshness, account wording and source links still require final check |
| B3: branch updated from main without losing approved Blog research | PASS | Merge 9acb8aa; subsequent main-only log saves do not invalidate integration |
| B4: proof article drafted and reviewed | PASS | Five drafts preserved and editorially reviewed; Article #1 HTML and editorial photograph approved in local browser; technical chart NOT approved; primary evidence for TENSA examples remains a release check |
| B5: category/home, links/metadata and publication checked | OPEN | Article #1 preview on Blog branch only; evidence-based technical visualization, mobile review, other four articles, indexes and release checks remain |

## Last session
- December 1–2: all five reviewed drafts preserved on Blog branch. Article #1 policy revision also preserved in [Drive](https://drive.google.com/drive/folders/1OCgcxAYUYwPNu687r4kBc4Ntw96USB8l).
- Article #1 draft: docs/planning/blog_article_01_ai_coding_usage_limits.md, 01b3a88; approved December provider/account, source, canonical-link and date-placeholder corrections. Original strategy block preserved.
- Article #2 draft: 6be698d, approved AGENTS.md compatibility and source-date correction. Article #3: 0a4c077, approved API credit, API-key billing and pricing-date corrections.
- Article #4: 77815cbc, editorial review PASS, preserve six-step beginner workflow and reusable prompt. Article #5: 37e4400, approved canonical NeuroCore link; limited Continuum preview approved, no availability claim.
- December 2: Blog branch integrated main at 9acb8aa; baseline Article #1 built in 44784a7 (scoped CSS) and 83af64e (HTML), exact connector readbacks PASS. Owner viewed baseline locally and accepted plain text layout.
- ed09b74 records adaptive editorial art direction and external references in Blog Reader Experience; no fixed accent palette. Owner approved AI-generated workstation image, actual TENSA mug branding, illustrative Claude Code terminal, text-column width directly below byline; local browser preview approved.
- 84a0439 preserves four files: assets/css/blog.css; blog/ai-coding/why-ai-coding-uses-up-your-usage-limit.html; assets/images/blog/ai-coding/ai-coding-usage-workstation.webp; assets/images/blog/ai-coding/context-accumulation.svg. Owner supplied HTML/CSS diff, successful push and clean synchronized status; GitHub commit and file list verified. Chart is provisional, not approved for release.
- Owner rejected decorative/bubbly blocks, cartoon rendering and purely simulated growth charts that fail to explain real context accumulation. Do not repeat those experiments.
- Closeout precheck: Legion main at 5f41227, clean, 0/0, SESSION CHECK PASS, CONNECTOR WRITE SAFE and LOG SAVE SAFE.

## Decisions in force
- Preserve actual TENSA dark navy/grid background, logo, header/footer, typography and green/blue brand accents. Approved Article #1 text layout and editorial image are the baseline; no theme change, unnecessary cards or panels. Adaptive crisp technical photography with realistic detail and topic-appropriate highlights per Blog Reader Experience.
- Editorial imagery and explanatory figures are distinct. Figures must convey accurate relationships or measured data, not merely decorate or label the topic. Prefer precise SVG/vector charts when supported; use TENSA navy, green and blue for charts, without pastel or muddy accents, chunky rounded blocks, soft cartoon shading, excessive glow or cinematic photo backgrounds.
- Technical visualization is evidence-first: understand actual context construction and token accounting before choosing graphic form. Distinguish active context per model request from cumulative consumption; reasoning/output usage is not automatically retained context. Do not equate context size or summed tokens with subscription allowance or cost.
- No invented numeric breakdowns, smooth growth curves masquerading as evidence, or unsupported attribution to categories. Label measured, derived, estimated and unavailable values separately. Respect provider-specific caching, compaction and accounting semantics; do not double count.
- Preserve article copy and sources; any evidence-backed prose additions require separate review. Canonical context guide: /knowledge-base/ai-operations/context-engineering-ai-project-continuity.html. Preserve original Article #1 strategy block until approved published HTML exists.
- No prior conversations, memory, rejected visual experiments, historical visual research supplement or superseded mockups as resume inputs. Current repository instructions and evidence own continuity.
- No premature navigation/sitemap, empty categories, RSS/comments/newsletter/affiliates, shared CSS changes or publication without separate approval.

## Next
- Reconcile this main log commit locally, then switch to feature/blog-public-foundation and run V2 session check before writes. Blog last verified 84a0439 clean/synchronized; main pre-save 5f41227 clean/synchronized. Preview server may still run from checkout; verify branch before viewing.
- Fresh thread: investigate real Claude Code or Codex session telemetry on Legion using a read-only, narrowly scoped extraction approach approved by owner. Inspect current provider documentation and actual local record schemas before proposing metrics; choose a representative coding session with relevant events, not a fabricated trace.
- Collect only safe aggregate counts/event types/order: instructions and context loading, source reads, searches and returned results, commands/tests and outputs, user/assistant turns, model requests, input/output/reasoning tokens where exposed, cached input/cache creation and compaction events. Do not export raw prompts, reasoning text, source code, command contents, secrets, account identifiers or private project details. Verify provenance and semantics; acknowledge unobservable categories.
- First present evidence and explain what actually contributes to context and token consumption. Consider coordinated per-request active-context and cumulative-usage views only if supported by telemetry. Annotate observed events and compaction; use measured values and explicit limitations. Choose visualization after evidence review, not before. No new image-generation experiments or recreation of rejected diagrams.
- Current SVG at assets/images/blog/ai-coding/context-accumulation.svg is a preserved, illustrative placeholder; not a design reference, not measured data, and not approved to ship. Replace or remove after evidence review; if telemetry is insufficient, explain the limitation and agree on an honest alternative. Preserve approved photo and article text.
- Review resulting figure in actual local article at /blog/ai-coding/why-ai-coding-uses-up-your-usage-limit.html; desktop/mobile and accessibility checks. After approval, format remaining four articles and build Blog home and AI Coding category.
- Before release, verify provider/account freshness, source links, owning-repo evidence for TENSA engineering examples/current claims, Continuum disclosure, consent analytics, metadata/canonical/BlogPosting schema, accessible visuals, real dates, links/anchors, inventory, sitemap, navigation and browser preview. Obtain separate publication approval; merge main locally without rebase/force.

## Read before working
- On feature/blog-public-foundation, read docs/planning/blog_reader_experience.md (approved art direction), docs/planning/blog_article_01_ai_coding_usage_limits.md (approved copy and source packet).
- On feature/blog-public-foundation, read actual blog/ai-coding/why-ai-coding-uses-up-your-usage-limit.html and assets/css/blog.css for existing implementation; do not use provisional SVG as visual inspiration.
- On feature/blog-public-foundation, read docs/planning/blog_strategy.md and docs/planning/blog_engagement_strategy.md when needed for subsequent articles/indexes.
- On main, use docs/planning/content_source_map.md and current shared standards as required by operating rules. Expand into primary provider documentation and safe local evidence for telemetry work; do not reopen completed editorial research.

## Closeout updates
December 2: B1/B3/B4 PASS, B2/B5 OPEN. Approved layout/photo and provisional chart preserved at 84a0439. Evidence-first technical visualization next. Only this main-owned log updated; menu unchanged; no Blog publication or merge. Local fast-forward and post-save check pending; log-only commit may rebuild Pages, no deployment claim.
