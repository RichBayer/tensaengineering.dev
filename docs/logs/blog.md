# Blog — V2 work log

## Purpose
Prove TENSA's practical Blog with sourced AI Coding articles, a category page and Blog home, keeping unpublished paths out of navigation and sitemap.

## Gates
| Gate | Status | Evidence and limits |
| --- | --- | --- |
| B1: Article #1 topic and source packet approved | PASS | 2026-10-11 decision in Blog-branch `docs/planning/blog_strategy.md` |
| B2: current provider/account statements reverified | OPEN | December ChatGPT correction staged; verify all provider statements, account wording and links before release |
| B3: branch updated from main without losing approved Blog research | OPEN | Local reconciliation pending |
| B4: proof article drafted and reviewed | OPEN | Articles #1–#3 drafted; #3 owner read and positive, possible later edits; final review and HTML pending |
| B5: category/home, links/metadata and publication checked | OPEN | No Blog HTML, navigation or sitemap changes authorized yet |

## Last session
- 2026-11-21: V2 integrated at `ccbd4c1`; Grok and Claude final PASS, owner Legion main Blog/SEO checks PASS, Pages run [44935871438](https://github.com/RichBayer/tensaengineering.dev/actions/runs/44935871438) succeeded; checker URLs returned 404. Historical evidence only, not today's local-state certification.
- 2026-12-01 phone-only: recovered approved Article #1 from Blog strategy (roughly lines 1219–1340); targeted ChatGPT policy revision staged as `01-why-ai-coding-uses-up-your-usage-limit.md` in [Drive /ChatGPT/TENSA Blog Drafts](https://drive.google.com/drive/folders/1OCgcxAYUYwPNu687r4kBc4Ntw96USB8l). Upload/listing confirmed; full content reconciliation and source freshness pending. Original strategy remains unchanged. Drive test file moved to Trash.
- Editorial research saved on Blog branch: `docs/planning/blog_editorial_research.md`, commit `929d37af`, 38 lines, exact readback PASS. Historical keyword evidence recovered from strategy; editorial examples are qualitative, not measured causal results.
- Article #2, Claude Code Memory: Why It Still Forgets Your Project: `docs/planning/blog_article_02_claude_code_memory.md`, commit `7273ad61`, 112 lines, exact readback PASS; includes source packet and 855-word proposed public copy. Owner heard draft aloud and said it reads well; will reread personally tonight. Not final approval.
- 2026-12-01 laptop session: Article #3 `docs/planning/blog_article_03_claude_pro_vs_max.md` saved on Blog branch at `6adfd4e1`, 122 lines, exact readback PASS; owner read it and said it is good, may edit later. Provider facts/source links require independent re-verification before release; draft source packet is not release evidence.
- Owner selected Article #4, Why Does AI Keep Breaking Your Code? on December 1. Research and drafting not yet started. Article #5 pricing/subscription versus API is a candidate only, not selected.
- Owner explicitly requested laptop-only drafting with Legion reconciliation deferred and this V2 handoff; prior phone-only main-log exception was limited. This handoff records the new owner direction without a local SAFE verdict; no public changes or Blog merge authorized.

## Decisions in force
- Article #1 approved route: `/blog/ai-coding/why-ai-coding-uses-up-your-usage-limit.html`. Preserve approved October 11 text except ChatGPT-related corrections; do not regenerate from scratch. Oversized strategy must be edited locally; delete its draft block only after approved published HTML exists.
- Usage mechanics first; qualify repeated-work reports; no unmeasured savings or teaser. Reverify ChatGPT and Grok account wording and provider documentation on publication day.
- Blog answers immediate reader question with useful takeaway; deeper workflows link to existing Knowledge Base rather than duplicate it. Length follows reader need, not arbitrary SEO target. Use actual canonical context guide route `/knowledge-base/ai-operations/context-engineering-ai-project-continuity.html`.
- Blog-specific strategy, reader experience and engagement docs authoritative on Blog branch; shared SEO, style, inventory and other current standards authoritative on main until reconciled. Editorial supplement and Article #2/#3 source packets are additional evidence, not new operating rules.
- Avoid overwriting divergent work, unsupported claims, empty categories, early navigation/sitemap additions, RSS/comments/newsletter/affiliates.

## Next
Branch: `feature/blog-public-foundation`; last verified draft commit `6adfd4e1`. Current Legion branch, working tree, uncommitted files and ahead/behind are unverified for both branches. No local session checker or SAFE verdict obtained. Owner directs continued laptop-only draft saves and deferred Legion reconciliation; no public implementation or publication approval.
- Immediate next action: research and draft selected Article #4, Why Does AI Keep Breaking Your Code? Historical Keyword Planner July 2025–June 2026: claude code issues 100–1K, claude code problems/vibe coding problems/ai code quality 10–100; conversational breakage phrases showed little/no measurable volume. Investigate current developer reports, official tool behavior and relevant TENSA evidence before drafting; explain regressions, unrelated edits, repeated repairs, unsupported success claims and test/acceptance distinctions. Use a problem-first actionable explanation and link to existing enforced-boundaries and software-acceptance KB articles; distinguish observed evidence from examples, no prevalence claims. Title wording/slug subject to review. Save separate Markdown draft on Blog branch, or Drive if connector size prevents safe save.
- Tonight on Legion: obtain fresh local checks, reconcile remote commits without overwriting local work, merge current main into Blog branch locally (no rebase/force), verify Drive Article #1 against approved original and targeted correction, owner reread Article #2 and review Article #3 edits, reverify sources/links and approve article scope before formatting. Then build approved articles, category and home, preview and validate per operating rules; merge/publish only with separate owner approval.

## Read before working
- `docs/planning/blog_strategy.md` — Blog branch; historical research and Article #1 approved source packet, read relevant ranges.
- `docs/planning/blog_reader_experience.md` — Blog branch; article/index patterns.
- `docs/planning/blog_engagement_strategy.md` — Blog branch; CTA/disclosures.
- `docs/planning/blog_editorial_research.md` — Blog branch; editorial research and owner scope decision.
- `docs/planning/blog_article_02_claude_code_memory.md` — Blog branch; draft and evidence, do not restart.
- `docs/planning/content_source_map.md` — current main; follow to current style, SEO topic map, inventory, information architecture, linking standards, actual HTML and official sources as required.

## Closeout updates
2026-12-01 laptop handoff: B1 PASS; B2–B5 OPEN. Blog lane remains open; menu unchanged. Owner requested this handoff while deferring Legion reconciliation; no local SAFE certification. Fresh thread verify recorded remote evidence, then research Article #4. Article #3 source verification, local reconciliation, final review, HTML validation and deployment remain pending. Main log-only commit may trigger Pages rebuild; no public content change or deployment verification claimed.
