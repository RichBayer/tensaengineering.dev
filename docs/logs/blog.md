# Blog — V2 work log

## Purpose
Prove TENSA's practical Blog with sourced AI Coding articles, a category page and Blog home, keeping unpublished paths out of navigation and sitemap.

## Gates
| Gate | Status | Evidence and limits |
| --- | --- | --- |
| B1: Article #1 topic and source packet approved | PASS | 2026-10-11 decision in Blog-branch `docs/planning/blog_strategy.md` |
| B2: current provider/account statements reverified | OPEN | December ChatGPT correction staged; verify all provider statements, account wording and links before release |
| B3: branch updated from main without losing approved Blog research | OPEN | Local reconciliation pending |
| B4: proof article drafted and reviewed | OPEN | All five launch articles drafted; #4/#5 owner approved preservation; final review and HTML pending |
| B5: category/home, links/metadata and publication checked | OPEN | No Blog HTML, navigation or sitemap changes authorized yet |

## Last session
- 2026-11-21: V2 integrated at `ccbd4c1`; Grok and Claude final PASS, owner Legion main Blog/SEO checks PASS, Pages run [44935871438](https://github.com/RichBayer/tensaengineering.dev/actions/runs/44935871438) succeeded; checker URLs returned 404. Historical evidence only, not today's local-state certification.
- 2026-12-01 phone-only: recovered approved Article #1 from Blog strategy (roughly lines 1219–1340); targeted ChatGPT policy revision staged as `01-why-ai-coding-uses-up-your-usage-limit.md` in [Drive /ChatGPT/TENSA Blog Drafts](https://drive.google.com/drive/folders/1OCgcxAYUYwPNu687r4kBc4Ntw96USB8l). Upload/listing confirmed; full content reconciliation and source freshness pending. Original strategy remains unchanged. Drive test file moved to Trash.
- Editorial research saved on Blog branch: `docs/planning/blog_editorial_research.md`, commit `929d37af`, 38 lines, exact readback PASS. Historical keyword evidence recovered from strategy; editorial examples are qualitative, not measured causal results.
- Article #2, Claude Code Memory: Why It Still Forgets Your Project: `docs/planning/blog_article_02_claude_code_memory.md`, commit `7273ad61`, 112 lines, exact readback PASS; includes source packet and 855-word proposed public copy. Owner heard draft aloud and said it reads well; will reread personally tonight. Not final approval.
- 2026-12-01 laptop session: Article #3 `docs/planning/blog_article_03_claude_pro_vs_max.md` saved on Blog branch at `6adfd4e1`, 122 lines, exact readback PASS; owner read it and said it is good, may edit later. Provider facts/source links require independent re-verification before release; draft source packet is not release evidence.
- Article #4, Why Does AI Keep Breaking Your Code?: `docs/planning/blog_article_04_ai_breaking_code.md`, commit `77815cbc`, 239 lines; owner approved revised beginner-friendly six-step workflow and reusable prompt. Exact readback PASS.
- Article #5, Context Engineering vs. Harness Engineering: What's the Difference?: `docs/planning/blog_article_05_context_vs_harness_engineering.md`, commit `bf322db3`, 296 lines; owner approved saving as written. Educational comparison using industry vocabulary and TENSA examples; limited Continuum preview requires first-public-disclosure review. Research packet includes North Star, Library and owning-repo evidence; preliminary keyword estimates not independently validated. Exact readback PASS.
- Handoff verification: all four GitHub article drafts (#2–#5) match their respective original commit contents exactly. Article #1 Drive content reconciliation remains pending.
- Owner explicitly approved a one-time main-log handoff exception on December 1 while working remotely, with Legion reconciliation deferred. No local SAFE verdict; exception applies only to this log update, not further writes, merges or publication.

## Decisions in force
- Article #1 approved route: `/blog/ai-coding/why-ai-coding-uses-up-your-usage-limit.html`. Preserve approved October 11 text except ChatGPT-related corrections; do not regenerate from scratch. Oversized strategy must be edited locally; delete its draft block only after approved published HTML exists.
- Usage mechanics first; qualify repeated-work reports; no unmeasured savings or teaser. Reverify ChatGPT and Grok account wording and provider documentation on publication day.
- Blog answers immediate reader question with useful takeaway; deeper workflows link to existing Knowledge Base rather than duplicate it. Length follows reader need, not arbitrary SEO target. Use actual canonical context guide route `/knowledge-base/ai-operations/context-engineering-ai-project-continuity.html`.
- Blog-specific strategy, reader experience and engagement docs authoritative on Blog branch; shared SEO, style, inventory and other current standards authoritative on main until reconciled. Editorial supplement and Article #2–#5 source packets are additional evidence, not new operating rules.
- Article #5 is educational, not a full TENSA architecture exposition; use industry-recognized terminology, distinguish implemented and planned capabilities, preserve approved copy. Separate founder-story article is a later candidate only. No further exploratory research changes Blog scope without owner approval.
- Avoid overwriting divergent work, unsupported claims, empty categories, early navigation/sitemap additions, RSS/comments/newsletter/affiliates.

## Next
Branch: `feature/blog-public-foundation`; last verified draft commit `bf322db3`. Legion branch, working tree, uncommitted files and ahead/behind are unverified for both branches. No local session checker or SAFE verdict obtained. One-time main-log exception approved; no public implementation or publication approval.
- Immediate next action on Legion: obtain fresh local checks, reconcile remote main-log and Blog draft commits without overwriting local work, then merge current main into Blog branch locally (no rebase/force). Verify Article #1 Drive draft against approved original and targeted ChatGPT correction; review all five preserved drafts and independently reverify current provider claims, source links, TENSA capability claims and Continuum public disclosure before approving article scope and formatting.
- Then prepare approved visual assets and HTML, Blog category and home; preview and validate routes, navigation, metadata, responsive behavior, links and inventory/sitemap per operating rules. Merge/publish only with separate owner approval. All five drafts exist; do not restart research or drafting absent a specific need.

## Read before working
- `docs/planning/blog_strategy.md` — Blog branch; historical research and Article #1 approved source packet, read relevant ranges.
- `docs/planning/blog_reader_experience.md` — Blog branch; article/index patterns.
- `docs/planning/blog_engagement_strategy.md` — Blog branch; CTA/disclosures.
- `docs/planning/blog_editorial_research.md` — Blog branch; editorial research and owner scope decision.
- Article #2–#5 draft paths in Last session — Blog branch; approved preservation and source packets, read as needed; do not restart.
- `docs/planning/content_source_map.md` — current main; follow to current style, SEO topic map, inventory, information architecture, linking standards, actual HTML and official sources as required.

## Closeout updates
2026-12-01 laptop handoff: B1 PASS; B2–B5 OPEN. All five launch drafts preserved; #2–#5 exact commit readback PASS, #1 Drive reconciliation pending. Blog lane remains open; menu unchanged. One-time owner-approved main-log exception; no local SAFE certification. Fresh thread verify remote evidence, then begin Legion reconciliation as recorded in Next. Subsequent exploratory discussion is outside this checkpoint and does not change Blog scope or next action. Main log-only commit may trigger Pages rebuild; no public content change or deployment verification claimed.
