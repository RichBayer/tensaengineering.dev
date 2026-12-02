# Blog — V2 work log

## Purpose
Launch TENSA's practical Blog with five sourced AI Coding articles, a category page and Blog home, keeping unpublished paths out of navigation and sitemap.

## Gates
| Gate | Status | Evidence and limits |
| --- | --- | --- |
| B1: Article #1 topic and source packet approved | PASS | October 11 approved strategy; December 2 revised standalone draft |
| B2: current provider/account statements reverified | OPEN | December 2 editorial/provider review completed; publication-day freshness, account wording and source links still require final check |
| B3: branch updated from main without losing approved Blog research | PASS | Merge 9acb8aa; Legion December 2 Blog session check PASS, main-only commits 0 at that checkpoint; subsequent log-only saves do not invalidate integration |
| B4: proof article drafted and reviewed | PASS | Five drafts preserved and editorially reviewed; HTML/visual prototype not built; primary evidence for TENSA examples remains a release check |
| B5: category/home, links/metadata and publication checked | OPEN | No public Blog HTML, production artwork, navigation or sitemap changes yet |

## Last session
- December 1: all five drafts prepared; Article #1 policy revision also preserved in [Drive](https://drive.google.com/drive/folders/1OCgcxAYUYwPNu687r4kBc4Ntw96USB8l); visual research supplement on Blog branch includes earlier qualitative research and proposed aesthetic, now superseded by owner direction below.
- December 2 Legion: main fast-forwarded to 1d6d9df; Blog fast-forwarded to bf322db, merged main at 9acb8aa, resolved inventory conflict retaining Blog planning section. Staged comparison against main showed only ten planning files differ; no public page differences. Session check PASS, clean and synchronized. Inventory contains historical planning language to update at implementation.
- Article #1: docs/planning/blog_article_01_ai_coding_usage_limits.md on Blog branch, commit 01b3a88 (115 lines). Extracted approved October draft locally, compared Drive revision and applied targeted December provider/account, source, canonical-link and date-placeholder corrections; owner supplied diff and successful push. Original strategy block preserved.
- Article #2: docs/planning/blog_article_02_claude_code_memory.md, commit 6be698d; approved AGENTS.md compatibility and source-date update; exact readback PASS.
- Article #3: docs/planning/blog_article_03_claude_pro_vs_max.md, commit 0a4c077; approved API credit, API-key billing and pricing-date corrections; exact readback PASS.
- Article #4: docs/planning/blog_article_04_ai_breaking_code.md, commit 77815cbc; editorial review PASS, no changes; preserve six-step beginner workflow and reusable prompt.
- Article #5: docs/planning/blog_article_05_context_vs_harness_engineering.md, commit 37e4400; approved canonical NeuroCore link correction; exact readback PASS. Owner approved limited Continuum preview in context of article review; no claim of product availability.
- Legion pulled through 37e4400, then reported clean synchronized Blog status before switching to main. All five drafts now in Git; do not repeat drafting or reconciliation unnecessarily.
- Visual experiments December 2: initial four concepts (usage/context stack diagram, coding workspace cover, memory verification diagram, past plans/current state cover) owner said looked better than previous day and promising on full monitor; later example-driven attempts rejected as cartoon-like. No production image approved/imported; no HTML or CSS changed.
- Main handoff precheck: clean, 0/0, CONNECTOR WRITE SAFE and LOG SAVE SAFE; SESSION CHECK FAIL only because a Blog-only editorial research path was interpreted on main. Owner explicitly approved narrow corrective log save despite failure; use branch-qualified prose source routing, no checker changes. Post-save check required.

## Decisions in force
- Visual direction supersedes earlier proposed soft/matte/low-intensity aesthetic: sharp, crisp, high-contrast, premium professional technology advertising and technical graphic design. Separate diagrams from photographic artwork.
- Diagrams: fine white technical lines, precise connectors, clear labels, detailed but legible geometry, bright blue/cyan against deep dark backgrounds, limited TENSA green accent (#39ff88). Professional engineering graphics, not photorealistic or cartoon UI; no gaming/HUD clutter, thick outlines, excessive neon or invented measurements.
- Editorial imagery: photorealistic physical subjects and materials, dramatic controlled lighting, vivid contrast, bright highlights against dark backgrounds; delicate digital overlays as appropriate, not dominating the scene. Use restrained green accents; not cartoon, toy-like 3D, generic glowing brains or fake evidence. Owner references include professional technology infographics and photography with fine white overlays; ask owner to provide examples if needed, not assume access to previous chat images.
- Separate visual experiments from website implementation. Fresh visual thread should NOT ingest existing site screenshots, CSS, prior visual palette/layout guidance or rejected generations before concept generation. Use article subject and these owner preferences only; do not let existing soft site aesthetic anchor the result. Website may adapt to approved imagery. Resume routing docs/log are still required; defer visual-design sources until implementation.
- Article copy is reviewed; preserve it. Blog answers immediate reader question; link deeper workflows to KB. Canonical context guide: /knowledge-base/ai-operations/context-engineering-ai-project-continuity.html. Preserve original Article #1 strategy block until approved published HTML exists.
- Keep publication claims grounded, distinguish current from future, avoid measured savings or unsupported product claims. No empty categories, premature nav/sitemap, RSS/comments/newsletter/affiliates. No production asset imports or publishing without owner approval.

## Next
- Blog branch feature/blog-public-foundation at last verified 37e4400; clean and synchronized before switching to main. Main last verified 1d6d9df clean/synchronized before this log save; local main must reconcile the resulting log commit. Confirm post-save check; no production implementation authorization inferred from handoff.
- Immediate next task: fresh thread, visual concept work only. Start with Article #1 (accumulating conversation/context on successive requests) and/or Article #2 (remembered history versus current verified evidence). Produce one professional explanatory diagram and one photorealistic editorial cover concept at a time; owner reviews visual direction before further concepts. Use actual article draft only for factual content, no existing site aesthetic ingestion. Do not fabricate token counts, test results or real interfaces. Prior concepts are not production approvals.
- Once owner approves imagery, establish reusable Blog layout with Article #1 as prototype; then format all five, build Blog home and AI Coding category, and review responsive design. Load implementation sources only then; use actual site HTML/CSS, consent analytics, metadata, canonical URLs, BlogPosting schema, accurate dates, accessible visuals, related reading and CTA.
- Before release, verify provider/account freshness, source links, owning-repo evidence for TENSA engineering examples and current capability claims, scope of Continuum disclosure, links/anchors, inventory, sitemap, navigation and browser preview. Obtain separate publication approval; merge locally without rebase/force. Do not restart research or article writing.

## Read before working
- Visual-only resume: use Decisions in force above and the relevant article draft named in Last session, on feature/blog-public-foundation. No visual source crawl. The Blog branch editorial research supplement (docs/planning/blog_editorial_research.md) is historical context for later implementation, not the aesthetic authority; do not load for fresh visual experiments.
- Implementation only: `docs/planning/blog_strategy.md` — Blog strategy and original Article #1 source.
- Implementation only: `docs/planning/blog_reader_experience.md` — article/index patterns.
- Implementation only: `docs/planning/blog_engagement_strategy.md` — CTA/disclosures.
- Implementation only: `docs/planning/content_source_map.md` — current main; follow to style, inventory, SEO, information architecture, linking, actual HTML/CSS and owning-repo evidence as applicable.

## Closeout updates
December 2 handoff: B1/B3/B4 PASS; B2/B5 OPEN. All five drafts preserved on Blog branch; no public changes. Menu unchanged. Owner approved correcting the branch-only reference failure in this log only; post-save checker verification pending. Log-only main commit can trigger Pages rebuild; no deployment claim.
