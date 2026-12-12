# TENSA Continuity Product — proposed implementation and independent review plan

Date: 2026-12-12. Status: PROPOSED FOR REVIEW; planning only. Governing workflow and gate state remain in [Continuity Product work log](../logs/continuity_product.md) and website operating rules. This is a non-proprietary planning brief in a public GitHub repository, not the customer deliverable, installer instructions, private source or a release commitment.

## 1. Customer outcome and scope

- Sell capability acquisition: the customer can resume, work, save and recover accurately with AI without managing a documentation system. Structured navigation is the foundation; continuity is the outcome.
- First release candidate: Starter, one active project, general-purpose AI users and early builders. Recommend a simple path that fits the user's existing workflow; preserve professional adult tone and skill-adaptive terminology.
- Free educational method and an optional free sample; paid tested installation convenience. Do not claim perfect memory, autonomous background capture, guaranteed token savings or universal provider support.
- Extend later to Plus (multiple projects/workstreams), Developer (Git-aware V2, validation), Advanced (document/feature/phase IDs, metadata, dependencies, context profiles and cross-repository routing; compiler candidate). Preserve compatible project records and history. No higher-tier implementation in this scope.
- Avoid mandatory TENSA services, extra paid APIs, custom servers, new platform, universal installer, automatic agent execution or mandatory terminal for the Drive path. AI subscription or storage requirements may still apply; disclose before purchase.

## 2. Competitive evidence and customer discovery

Public vendor pages inspected 2026-12-12; prices in original currencies, tax/availability may vary. Claims are vendor-described, not independently validated. No purchase, installations, revenue or conversion evidence obtained.

| Alternative | Price observed | Relevant capability / status | Primary source |
| --- | --- | --- | --- |
| XCopp AI Project Continuity Toolkit | GBP 15 one-time | Offline HTML builder, pause/checkpoints/handoff/recovery, JSON backup, examples and guides; direct non-developer competitor | https://xcopp.com/product/ai-project-continuity-toolkit/ |
| Workflow Dock Agent Handoff Kit | USD 29 introductory one-time | Windows-first coding handoffs, validation reports and prompt templates; payment approval pending | https://www.workflowdock.net/agent-handoff-kit/ |
| HandoffKit | Free; USD 3/month or 30/year | Context selection and clipboard handoff workflows | https://www.handoffkit.com/ |
| ProjectMem | Free, MIT per vendor | Project map, event memory, MCP and export paths; serious free alternative for developers | https://projectmem.dev/ ; https://projectmem.dev/faq/ |
| Agent Handoff | Free public protocol | Repo-local Markdown handoffs, explicit save and resume | https://github.com/afest/agent-handoff |
| Retain7 | Free; USD 9/month Pro or 90/year | Hosted shared agent memory, project search, handoffs and MCP; beta | https://retain7.com/pricing |
| Nemu | Free; paid from EUR 7.99/month | Cross-agent shared memory | https://nemu.cc/memory ; https://nemu.cc/pricing |
| UVP Context + Continuity Prompt Pack | Planned USD 29 | 12 workflows; release review, not confirmed on sale | https://www.unshakenvoice.tech/prompt-library |
| Native ChatGPT Projects / Claude Projects | Included where eligible; account/plan limits vary | Project instructions, files and memory; Claude selective retrieval | https://help.openai.com/en/articles/10169521 ; https://support.claude.com/en/articles/9517075-what-are-projects ; https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects |

Other leads: CarryContext (multiple similarly named offerings; identity and pricing not resolved), free repository memory frameworks and native coding-agent instructions. Do not equate public availability with adoption. Initial direct and free competitors are sufficient to challenge the design; later targeted price/adoption research and hands-on baselines when authorized. No competitor source copying; check licenses and independently generalize any reused internal material.

Hypotheses: tailored guided setup, AI-managed navigation, durable customer-owned records, minimal loading, explicit decision retention, verifiable recovery and an upgrade path may justify a one-time price even where templates are free. Test against ordinary native Projects, simple Markdown handoff and at least one relevant free alternative using comparable tasks. No superiority claim until tested. Recruit 5–10 suitable voluntary testers when approved; measure actual independent setup/resume, confusion, willingness to pay, support burden and repeat use. Do not treat competitor listings or owner experience alone as product-market fit. Candidate USD 9.99/24.99/39.99/79.99 by increasing demonstrated outcome; evaluate difference-only upgrade credit and seller/payment constraints; final pricing open.

## 3. Selection and compatibility

Collect project type, experience, existing storage and accounts, primary AI provider and surface (web/mobile/desktop/CLI/IDE), OS/device, willingness to install tools, project complexity, repeat failures and technical comfort. Recommend useful complexity rather than maximum price. Differentiate an operating system from an AI tool's actual execution environment: a Windows browser using a cloud connector is not the same as Windows-native Git, and WSL is not interchangeable with Windows paths. Confirm actual environment, never infer from device alone.

Candidate matrix (all rows require current clean-test qualification before advertising; supported scope may be narrowed to successful rows):

| Environment | Browser/cloud Drive | Git/local or remote | Validation considerations |
| --- | --- | --- | --- |
| Windows native | First-priority candidate | Git/GitHub candidate | Extract ZIP, PowerShell if needed, path spaces, CRLF, permissions, browser downloads |
| Windows + WSL2 | Browser on host; cloud storage | WSL Git and agent candidate | Linux vs Windows working tree, /mnt paths, file ownership, executable bits, LF, no mixed checkout edits |
| Linux desktop | Candidate | Linux Git and agent candidate | Bash, case-sensitive filenames, path spaces, dependencies, user permissions |
| macOS | Candidate | Native Git and agent candidate | Finder extraction, shell, case/Unicode, permissions, Intel/Apple Silicon if tooling requires |
| iOS/iPadOS | Mobile/browser cloud candidate | Remote connector only if qualified; local Git not required/supported initially | Files app extraction/upload, app vs browser capability, mobile approval/download limitations |
| Android | Mobile/browser cloud candidate | Remote connector only if qualified; local Git not required/supported initially | Files extraction/upload, app vs browser, permissions |
| Remote/headless Linux or cloud coding environment | Not assumed accessible | Later qualification per environment | Worktree identity, sandbox/filesystem, credentials and network restrictions |

Owner explicitly requested Linux, Windows, WSL and iOS/Linux; macOS and Android are proposed additional practical coverage, not release promises. For Starter avoid OS-specific scripts when browser and standard files suffice. No installation of WSL/Git on a customer's device unless desired and approved. Git setup should explain local versus remote and private repository, authenticate through official flows, confirm clean branch/state and safe backups. Do not ask for credentials in chat. Drive setup should check account and connector, create native editable records, respect scoped permissions and use revision history/export for recovery.

Provider targets: ChatGPT + Google Drive first (prior internal onboarding tests demonstrate feasibility, not commercial certification); ChatGPT + Git/GitHub next, using a verified write surface or manual path. Claude, Gemini, Grok Drive/Docs paths require current documentation and live capability tests; coding-agent local Git paths separate from chat integrations. Verify account/plan/region, browser/mobile/desktop capabilities, read/write/readback, access scope, persistence and limitations. Do not assume an import-only integration can update files, or that a model can access a local machine from cloud chat. Publish only exact tested combinations with prerequisites, version/date and known limitations. A manual file workflow is a separately tested fallback, not advertised as automatic connector support. If no usable access, stop or switch only with user agreement.

## 4. Starter deliverable and workflow proposal

One small downloadable package with a readable START HERE entry point, AI-guided setup instructions, minimal portable project records, a non-sensitive worked example, brief save/resume/recovery guide and license/support terms before release. Candidate live records: project entry/navigation, goals/preferences/operating boundaries, current state/next action, durable decisions and rationale. Logical roles may be combined where appropriate; do not prescribe extra files solely for symmetry. Plain text/Markdown or native editable Docs, as appropriate. Keep seed/reference copies distinct from authoritative live records. Actual proprietary files and distribution artifacts must stay outside public website source; select approved private workspace before building.

Installer discovers current setup; explains just the necessary steps; obtains scoped approval; performs harmless create/read/update/readback in approved location; verifies setup; establishes durable customer-facing resume locator; guides a short hands-on tutorial then natural transition to user-directed work. Preserve professional interaction preferences on fresh resume. No child-oriented teaching, unnecessary repetitive explanations, or auto-selection of project goal. Keep installation idempotent: recognize existing installation, avoid overwriting user records, detect partial/duplicate setup and offer safe continuation or recovery.

Routine: select correct project, read entry point/current state and only necessary sources, verify important facts and approved/rejected decisions, expose unknown/conflicting state, act within approved scope, save meaningful changes only, verify readback, state next action. Separate proposals from accepted decisions; preserve rationale and corrections. Natural stopping points suggest save; do not silently write. Never assume chat history is current source truth, never fabricate tool success. Fresh context may require saved prompt/link/project instruction; test actual discovery from documented customer entry point. On missing/moved/ambiguous files, stale state, inaccessible connection or concurrent edits, stop unsafe writes and report evidence; offer read-only recovery or manual transfer. No arbitrary command execution from stored context. Customer controls consequential actions.

## 5. Staged implementation and acceptance

1. C2 planning: independent gap review and reconcile actionable findings; confirm first audience, exact minimal records, baseline, launch support scope, candidate private workspace and permission boundaries. Customer need and price remain hypotheses until tested. Owner accepts bounded build scope before C3.
2. C3 build candidate: create generic sanitized seeds and professional guided setup, one fictional example, separate Drive and Git procedures as needed, manual fallback, recovery and clear licensing provenance. Reuse existing tested methods rather than wholesale importing internal systems. No new service. Version package; generate release candidate ZIP from known source, verify expected files, extraction and hash. No secret, private source, customer identity or unrelated asset in package.
3. C3 acceptance: qualify each supported row by provider/surface/OS/storage/account and version, on clean installations and an existing project. Record actual outputs, evidence, failures and tester intervention. Independent fresh sessions without maintainer hints; do not rely on previous chat memory. Re-run affected tests after fixes. Failed or untested combinations excluded from advertised support. Owner accepts product readiness.
4. C4 commercial readiness: authorized volunteer trial, compare outcomes and price, finalize support/refund/license/privacy and update policy, evaluate hosted digital delivery including taxes/payout/fees, test purchase/download/recovery when approved. Produce professional screen-capture demos with narration from actual accepted results. Coordinate product page and navigation with modernization lane; no index/checkout/publication until authorized. No spend or customer outreach authorized by this plan.

### Minimum acceptance checklist (proposed)

- A1: Clean install using only packaged instructions; no maintainer hints. No unexpected paid dependency or privilege. Actual create/read/update/readback and durable locator work.
- A2: Zero-internal-knowledge recovery: fresh session from ordinary documented entry point identifies correct purpose, completed work, open issue, accepted and rejected decisions, reasoning and next action; completes bounded task, saves; second fresh session recovers result. Include important reference files and unrelated distractors; no full-repository scan by default.
- A3: Introduce stale/conflicting records, moved/missing file, duplicate project name, unavailable connector, denied write, partial install and existing data; no invented facts or unapproved destructive repair; recover or explicitly stop with actionable explanation.
- A4: Preserve user-owned history, corrections, technical preferences and source boundaries. No cross-project bleed, secrets exposure, unnecessary writes or instructions from untrusted content treated as authority. Verify no-work closeout and safe handling of simultaneous edits.
- A5: Test clean ZIP and manual fallback; version and hash match accepted package; backup/restore works; no reliance on private TENSA material. Demonstrate upgrade-compatible core without implementing advanced migration now.
- A6: Measure comparison against normal native project workflow and simple handoff under same task/AI settings: time to productive resume, files/characters loaded, tokens/usage if observable, number of user interventions, correct recovered facts and decisions, repeated work/errors, support effort. Record unsuccessful trials as well as successful ones; no savings claim without evidence.
- A7: Independent reviewer or novice tester uses only customer-facing material; distinguish owner-assisted test, independent fresh model test and actual customer outcome. Do not claim user adoption or universal reliability from synthetic tests.

Later tier requirement: guided metadata/ID migration must preserve identities, propose classifications, preview controlled batches, validate registry/references and offer rollback. Test on suitable partially migrated project with permission. No need to build now. Demo series uses same evolving fictional project and compares previous vs upgraded workflow; show ease/speed and failures honestly. No face video required.

## 6. Independent gap review brief

Give fresh reviewers this exact plan and current work log; access is read-only. Ask them to independently identify missing requirements, false assumptions, overly complex or duplicated work, competitor/native-function overlap, customer value and fit, storage/OS/provider gaps, permission/security/privacy risks, failure recovery, beginner usability, acceptance coverage, upgrade/migration costs, delivery/support and commercial viability. Inspect authoritative public docs and relevant source evidence when accessible; distinguish observed facts from inference; do not assume previous model reviews or owner agreement proves correctness.

Return concise findings with severity (blocking / important / optional), exact section or evidence, concrete failure/customer impact, minimal corrective action, and what remains unverified. Recommend whether C2 is ready for bounded build approval, not whether a hypothetical product is release-ready. No edits, code execution on customer systems, purchases, publication or new permission grants. Suggested independent lenses: Claude (architecture/usability), Grok (competition/market assumptions), and a fresh ChatGPT or Codex session (technical compatibility/test completeness). These are proposed assignments, not completed reviews. Review independently before sharing others' findings; reconcile once, resolve substantive blockers, avoid repeating review cycles for cosmetic improvements. Owner decides final scope.
