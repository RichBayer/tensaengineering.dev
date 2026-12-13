# Website Assistant — V2 work log

## Purpose
Make TENSA public educational and product content easier to understand through reusable, lightweight reading and interactive tools, and evaluate a bounded read-only Ask TENSA assistant. Own shared website capability implementation, not Starter source, product installation or commercial readiness. Deliver the smallest useful experience; improve it over time without delaying Starter.

## Gates
| Gate | Status | Evidence and limits |
| --- | --- | --- |
| A1: scope and feasibility | OPEN | Owner approved separate lane and bounded exploration/development intent December 13; actual Cloudflare account connection read confirmed; deployment, limits and cost controls not verified. |
| A2: reusable local reader and interactive components | OPEN | Design discussed; no website component code or browser validation yet. |
| A3: bounded assistant prototype and safe operation | OPEN | No Worker, AI Search index, model invocation, public endpoint or deployment created. |
| A4: integration and publication | OPEN | Local review, accessibility/responsive behavior, privacy, abuse/cost controls, source grounding, owner commit/push/release approval pending. |

## Last session
- December 13: product landing-page local update passed script readback/new-link/diff checks, owner viewed desktop screenshots and found the talking points right but presentation cluttered (dense text, bullets and cards). Owner recalled earlier desire for an AI website assistant explaining topics; wants reader/demo and lightweight functionality now if practical, polish later. Actual landing content, local patch evidence and assessment belong to Continuity Product log.
- Discussed a reusable browser speech-synthesis reader (play/pause/resume/stop, voice availability/quality varies; no TENSA inference API), native expandable explanations, optional interactive example and eventual real screen-recorded/captioned demo. Example contrast: new conversation without/with continuity, recover a fictional project's actual prior choice, rejected alternative with rationale, progress and next action. Simulation must be clearly labeled; cannot imply live AI or measured result. Real Starter demo is Continuity Product-owned and follows working product.
- Discussed Ask TENSA as optional, narrowly scoped public-content Q&A with source links and readable explanations, not customer support automation or a personalized agent. Static HTML/CSS/JS front end; proposed small Cloudflare Worker with curated approved public content and Workers AI as simplest spike, or managed AI Search if retrieval needs warrant it. Existing GitHub Pages remains static. Cloudflare connector read-only account discovery succeeded; no services created or changed, no actual account plan, AI Search instance, pricing, inference or quota/cost enforcement validated. Do not treat earlier allowance figures or conceptual diagrams as commitments; verify current official docs and actual account before design.
- Owner approved independent website lane and separate Starter recovery December 13. Starter handoff 888f158 in private RichBayer/tensa-continuity preserves generic installation/adaptation; it is not authority for website assistant code. Website main owns this log and resume menu; no private product material may be indexed, embedded or disclosed.

## Decisions in force
- Keep Starter launch independent of assistant readiness. Static reader, accessible progressive disclosure and illustrative interactive examples may ship independently after validation; do not require a live AI backend for product assessment, tutorial or landing page.
- Shared reader/interaction/assistant components and backend feasibility belong here. Continuity Product owns page-specific messaging, layout choices, assessment questions, product demonstration and commerce. Coordinate shared interfaces and changes only when needed; do not reopen unrelated website modernization/SEO or duplicate logs.
- Prefer plain HTML/CSS/JS, native accessible controls, scoped reusable styles and progressive enhancement. No new framework, account system, database, personalization, vector infrastructure or model training unless demonstrated need and separate approval. Reader must not read hidden navigation/control text or auto-play; provide clear fallback and test browser/device differences.
- Ask TENSA v1 concept: approved public sources only, grounded answers with verified source links, honest uncertainty and no invented product capabilities; no private repos, customer uploads, credentials, write tools, command execution, persistent conversation memory or account management. Treat visitor text and indexed content as untrusted; limit request/input/output, restrict origins as appropriate, verify server-side anti-abuse, actual spending limits/fail-closed behavior and privacy/logging before public access. No secrets in public HTML/JS/GitHub. No unapproved services, spend, resource creation, deployment or release.
- Current approved scope is documentation and local-development planning; exact code edit batches require owner approval, as do commits/push/merge/publication and Cloudflare deployment or cost. No separate implementation branch created or approved here. Existing local feature/continuity-product contains uncommitted product HTML; do not switch/reset/merge it or overwrite it to begin assistant work. Decide branch/worktree arrangement with owner; shared component integration may be coordinated without mixing authority.

## Next
- Plan from main. Last verified website local feature/continuity-product at d8a012a before page edit; owner script output confirms one HTML modified and local desktop preview, current git status not rechecked. No assistant code changes, no assistant branch, no backend created. Main documentation commits newer than local baseline. Preserve dirty product work; ask before any branch/worktree or local edit.
- First recover website standards and actual current public source/target CSS and scripts (plus owner's current local product HTML/diff if integrating). Prepare a minimal reusable reader/progressive-disclosure and interactive component edit batch, agree file ownership/branch and test local preview desktop/mobile, keyboard, screen-reader semantics, unsupported speech fallback and no regression. Do not rerun product landing script. Product lane may proceed with its own page review without waiting.
- In parallel only if selected: read official current Cloudflare Workers, Workers AI and AI Search docs (https://developers.cloudflare.com/workers/ ; https://developers.cloudflare.com/workers-ai/ ; https://developers.cloudflare.com/ai-search/), including pricing/limits, secrets, Turnstile/rate limits and spending enforcement. Read-only account/config check first; compare curated public context versus managed retrieval. Propose minimal prototype, exact permitted sources, failure/cost bounds and test cases; no deployment or inference expense without approval. If complexity/cost is material, defer backend and finish static experience.
- Later validate actual answers against approved public sources, unsupported questions, injection/abuse, privacy, error fallback, usage and link accuracy; review diff and obtain approval before integration/push/publication. Real Starter screen recording remains product lane, not this lane's prerequisite.

## Read before working
- `docs/planning/website_information_architecture.md` — website role and public understanding.
- `docs/planning/content_style_guide.md` — voice and truthful claims.
- `docs/planning/page_inventory.md` — actual public routes and status.
- `docs/logs/website_modernization.md` — accepted shared layout/navigation and local preview evidence.
- `docs/logs/continuity_product.md` — only relevant local page state and product integration boundary.
- `styles.css` — existing shared styles; read actual target HTML and JS as needed.

## Closeout updates
Owner approved opening this separate lane December 13; menu/README/rules routing changes are a separately approved documentation batch. Fresh resume: Resume RichBayer/tensaengineering.dev — Website Assistant lane, follow V2 and this log. Do not load private Starter engineering sources unless explicitly needed for an approved interface/claim. No implementation or release occurred in this handoff.
