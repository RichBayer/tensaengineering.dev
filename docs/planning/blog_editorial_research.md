# Blog editorial research — 2026-12-01

Internal research supplement to blog_strategy.md, blog_reader_experience.md and blog_engagement_strategy.md; these remain the planning authorities. Phone-only owner-authorized additive draft, pending local reconciliation. Not a published page or a new workflow rule.

## Evidence and limitations

Sources checked December 1, 2026:

- Google Search Central, [people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) and [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide): no magical ranking word count; satisfy the reader's intent with useful, reliable content rather than padding.
- Google Search Central, [link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable): descriptive contextual internal links help readers and search engines discover and understand pages.
- Nielsen Norman Group, [writing guidelines study](https://www.nngroup.com/articles/applying-writing-guidelines-web-pages/) and [online reading evidence](https://www.nngroup.com/reports/how-people-read-online-eyetracking-evidence/): readers frequently scan; concise, scannable and objective prose supports usability. Older experimental findings and general web reading behavior do not establish an optimal technical-blog length.
- Orbit Media, [2026 blogging survey](https://www.orbitmedia.com/blog/blogging-statistics/): 1,042 content marketers surveyed; reported average article length 1,312 words. Self-reported survey benchmark, not an SEO threshold or causal evidence that length increases success.
- DigitalOcean, [technical writing guidelines](https://www.digitalocean.com/community/tutorials/digitalocean-s-technical-writing-guidelines): explicit editorial conventions, accessible technical explanations and consistent formatting. Tutorial structure is useful for instructional content but need not be copied into every pain-point post.
- GitHub Blog, [reliable AI workflows with agentic primitives and context engineering](https://github.blog/ai-and-ml/how-to-build-reliable-ai-workflows-with-agentic-primitives-and-context-engineering/): recognizable workflow problems, concepts and concrete engineering examples; useful qualitative editorial reference.
- Stack Overflow, [When AI Writes the Code, What Counts as Evidence?](https://stackoverflow.blog/2026/11/25/when-ai-writes-the-code-what-counts-as-evidence), November 25, 2026: topical evidence/verification discussion, useful as a related editorial lead; not evidence of TENSA capabilities or article performance.

These publication examples are qualitative observations, not a representative sample or causal analysis. No private readership, retention or conversion figures were examined. Earlier conversation also identified Cloudflare engineering investigations and Red Hat focused technical explainers as examples for deeper comparative review; not treated here as independently measured results.

## Application to TENSA

Retain the existing technical-magazine voice: problem-first, direct, plainspoken, skeptical of hype, evidence-backed, and useful before promotional. Answer the question early, use informative headings, short readable paragraphs, concrete examples and visuals only when they teach. Keep one primary reader intent per article. Maintain attribution, dates, source/freshness notes and useful related reading.

Working length estimates (not requirements): quick explanation 400–700 words; pain-point article 700–1,200; comparison 1,200–2,000; deeper KB 1,500–3,000+. Approximate reading time at 200 words/minute. Length follows the explanation needed; do not cut necessary evidence or pad to reach a target. A possible 800-word pain-point structure: hook, direct answer, misconception, mechanism and example, practical takeaway and links, close. This is guidance, not a mandatory template.

## Owner direction — Blog versus Knowledge Base

The Blog should independently satisfy the reader's immediate question, explain why the problem happens, and provide a useful takeaway. Link to existing AI Operations and context-management Knowledge Base articles for deeper methodology instead of reproducing complete workflows. Do not withhold essential answers merely to generate clicks. Use descriptive links where relevant; avoid duplication and forced sales pitches.

Measure later using Search Console search visibility and opt-in GA4 engagement/navigation. Low traffic and consent selection limit interpretation; do not infer readership satisfaction or causality from a single metric.

## Article #2 research direction (candidate, not approved final copy)

Claude Code Memory: Why It Still Forgets Your Project. Historical Keyword Planner US July 2025–June 2026: claude code memory 1K–10K monthly range; claude code context 100–1K. See Blog strategy's August 9 research record for full method and limitations. Proposed core distinction: remembering information about a project does not establish its current verified state.

Before drafting, verify current Anthropic documentation on CLAUDE.md, auto memory, session resumption, context limits and compaction; distinguish documented mechanics from self-selected issue reports. Inspect relevant existing TENSA KB pages and source evidence; avoid unsupported claims about frequency, causes, memory reliability or savings. Select a concrete example and link to the existing continuity methodology rather than duplicating it. No publishing or HTML implementation authorized during phone-only drafting.

Article #1 remains staged in Google Drive /ChatGPT/TENSA Blog Drafts/01-why-ai-coding-uses-up-your-usage-limit.md pending local verification and reconciliation. No publication claim.

## Visual editorial research and owner direction — 2026-12-01

Owner wants the website and Blog to remain informative while becoming more visually compelling. Use original TENSA-generated conceptual illustrations rather than third-party stock imagery so a consistent visual identity can develop over time. Real product screenshots, genuine diagrams, and original infrastructure photography remain appropriate where factual evidence is needed. Never present generated imagery as a photograph, working product, measured result or deployed architecture.

### Research references and interpretation

- Nielsen Norman Group, [Photos as Web Content](https://www.nngroup.com/articles/photos-as-web-content/): eye-tracking observations distinguish useful informational imagery from generic decorative photographs that users often ignore. This does not mean all decorative illustrations are ineffective.
- Nielsen Norman Group, [How People Read Online](https://www.nngroup.com/reports/how-people-read-online-eyetracking-evidence/): scanning and reading patterns support clear hierarchy and purposeful visual interruptions. Do not infer an ideal image count.
- [GitHub Blog](https://github.blog/): editorial covers and recognizable visual branding; [Cloudflare Blog](https://blog.cloudflare.com/): engineering diagrams, graphs and evidence-led explanations; [Stripe](https://stripe.com/): restrained hierarchy, abstract illustrations and coordinated color. These are qualitative design references, not a controlled performance comparison. Earlier example imagery was internet-sourced inspiration only; do not reuse it as production assets.
- Google Search Central, [Discover guidance](https://developers.google.com/search/docs/appearance/google-discover) and [image SEO](https://developers.google.com/search/docs/appearance/google-images): relevant high-quality imagery, descriptive context, and large images (at least 1200px wide for large Discover previews, with appropriate preview permission). No guarantee of ranking or Discover placement.
- [web.dev image performance](https://web.dev/learn/images/) and [W3C image accessibility tutorial](https://www.w3.org/WAI/tutorials/images/): responsive sizes, efficient encoding, useful alternatives for informative images, empty alt text for purely decorative images. Preserve text equivalents for complex diagrams.

### Proposed TENSA visual direction (concept stage, not yet approved production standard)

- Base on actual main styles.css: deep navy #020611, #07111f, #0b1628, text #f5f7fa, green #39ff88, restrained blue accents. Preserve existing logo and site typography; do not generate substitute logos or embed article headlines in imagery.
- Precision-engineering editorial aesthetic: clean isometric or orthographic objects, layered translucent technical materials, fine structural lines, controlled green and blue accents, matte dark surfaces, restrained lighting, a single clear focal concept and generous negative space. Avoid gratuitous neon, robot faces, circuit-board clichés, glowing brains, fake terminals and visually busy stock-art aesthetics. Treat these as a proposed palette and visual grammar to test, not a locked style.
- Editorial covers attract attention; diagrams explain; real screenshots and photographs establish evidence. Use generated cover art for metaphors and conceptual hero artwork only. Use carefully authored SVG/HTML diagrams with accurate labels and accessible explanations for technical mechanisms. Do not invent test outputs, hardware photos or software interfaces.
- Homepage: signature conceptual hero illustration, supporting actual project imagery later. Blog: article-specific covers and diagrams as useful, readable article cards. Knowledge Base: purposeful educational figures; project/build pages: real evidence and accurately scoped architecture, not aspirational screenshots. Story: genuine photography/history where available.
- Candidate first three concept tests: Article #1 accumulating context layers (three successive request stacks, repeated material grows); Article #2 remembered historical state versus current verified state (archive and current snapshot as visual metaphor); homepage controlled AI systems for real environments (connected modular engineering components, clear controlled interface and grounded evidence). Cover art without lettering; reserve enough crop-safe space for responsive placement and social cards.
- Implementation later: retain high-quality masters, export compressed responsive WebP/AVIF with fallback as necessary, choose width/height or aspect-ratio to avoid layout shifts, lazy-load below-fold images but not the primary hero/LCP image, use meaningful alt text and captions where needed. Test mobile crop and contrast, file weights, actual page responsiveness, links, Lighthouse/Core Web Vitals, and social preview metadata. Use SVG for accurate diagrams. Do not add large assets to the public branch without owner review and local validation.
- Candidate proof pages: homepage, first Blog article, Context Engineering KB guide. Evaluate before broader rollout. Compare engagement and internal navigation using consent-limited GA4 and Search Console over sufficient traffic; do not infer causality from the current tiny sample.

Concept generation is authorized; production design and publication are not. Research preserved on Blog branch pending local reconciliation. The V2 main Blog log already points to this supplement; the previous one-time main-log write exception does not authorize another main edit. Concept images require review and a separate approved asset import; this note does not assert they have been saved in the repo.
