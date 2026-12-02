# Article #2 — Claude Code memory

Internal source packet and proposed article draft, 2026-12-01. Owner review and local branch reconciliation pending. No public HTML, publication or navigation changes authorized.

## Research and source packet

Primary search phrase: claude code memory. Secondary: claude code context. Historical US Google Keyword Planner research (July 2025–June 2026) recorded approximate monthly ranges of 1K–10K and 100–1K respectively; see blog_strategy.md, Active Pain-Point Research Record. These are not December volumes or organic ranking difficulty. Article intent: explain tool-specific memory behavior and why it is not verified project continuity. The existing KB guide owns the full methodology.

Official documentation checked December 1, 2026:
- [How Claude remembers your project](https://code.claude.com/docs/en/memory): CLAUDE.md provides standing instructions; auto memory stores learned notes. With auto memory enabled, startup loads at most the first 200 lines or 25 KB of MEMORY.md, with detail files read as needed. Auto memory is local to the machine and shared across worktrees of the same repository. Instructions and memory are context, not enforced controls. Root instructions are restored after compaction under documented behavior; scoped rules can load on demand. Distinguish the recommended CLAUDE.md length from the actual auto-memory index limit.
- [How Claude Code works](https://code.claude.com/docs/en/how-claude-code-works): new sessions start with fresh conversation context; saved session history supports resume. Switching Git branches does not replace the conversation history. File and command access are separate from the information already loaded into context.
- [Explore the context window](https://code.claude.com/docs/en/context-window#what-survives-compaction): conversation summarization, root instructions and auto memory restored, selective file re-reading and scoped rules loaded as needed. Do not claim all instructions disappear, or that every prior file/output is preserved intact.

Qualitative issue evidence:
- [#97722](https://github.com/anthropics/claude-code/issues/97722), September 28, 2026, open as observed: reporter describes stale instruction and memory content during in-process session switching; includes reproduction steps. Version/environment-specific user report, not independently reproduced by TENSA.
- [#106984](https://github.com/anthropics/claude-code/issues/106984), November 3, 2026, open as observed: reporter says the model continued from compaction summary rather than explicitly rereading required project memory. Not proof that built-in memory was absent. Earlier [#96422](https://github.com/anthropics/claude-code/issues/96422) was filed by the same reporter; do not count as independent corroboration.
- [#19471](https://github.com/anthropics/claude-code/issues/19471), January 20, 2026: discussion includes reports of an instruction being available but not followed. Distinguish retrieval failure from instruction adherence; historical reports do not establish current behavior.

No prevalence estimates, provider bug root-cause conclusions or hands-on experiments claimed. Confirm issue status and official mechanics before publication. Example below is hypothetical, not a TENSA incident. No product capability or commercial claim included.

Current main inventory and public HTML confirm the AI Operations landing page and Context Engineering guide as appropriate destinations; inventory also identifies the Persistent AI Memory foundation page. Use canonical guide slug rather than the historical how-to-keep-ai-from-losing-project-context.html draft path. The guide owns the complete continuity workflow; do not repeat it here. Local preview and actual link checks remain required before release.

## Proposed article metadata

Title: Claude Code Memory: Why It Still Forgets Your Project
Slug: /blog/ai-coding/claude-code-memory-why-it-forgets-your-project.html
Category: AI Coding
Subtitle: Claude Code can remember your preferences and instructions. That does not mean it knows what changed since your last session.
Byline: Richard Bayer | TENSA Engineering (owner review required)
Published: set actual publication date; reading time calculated at implementation.
Meta description: Why Claude Code can forget project details despite CLAUDE.md and auto memory, what survives context compaction, and why current project evidence matters.

---

## Proposed public copy

# Claude Code Memory: Why It Still Forgets Your Project

You spent yesterday explaining your project to Claude Code. You settled an architectural question, fixed a bug, and established what needed to happen next. Today you open another session, and Claude suggests something you already ruled out.

Claude Code has memory. So why are you explaining your project again?

## Quick answer

Claude Code has several ways to preserve information between sessions, including instruction files, auto memory and saved conversations. But stored information is not necessarily loaded, current or followed. A coding assistant needs evidence of what has actually changed in your project, not just a recollection of earlier work.

## What Claude Code actually remembers

When you give Claude an instruction during a conversation, that information becomes part of its working context. It can help Claude make decisions throughout that session. Start a new session, though, and the previous conversation is not automatically part of the new one.

Anthropic provides mechanisms to carry useful information forward:

- **CLAUDE.md:** instructions you maintain, such as coding conventions and test commands. Claude Code also supports `AGENTS.md` as an alternative in supported configurations (v2.1.277 and later).
- **Auto memory:** notes Claude creates from experience, corrections and preferences.
- **Saved sessions:** previous conversations you can reopen rather than starting a new one.

These mechanisms are useful, but they are not interchangeable. A project convention is different from a remembered lesson, and neither is a record of everything that happened yesterday.

Auto memory also has practical boundaries. When enabled, Claude Code initially loads only the first 200 lines or 25 KB of its memory index, whichever limit is reached first. More detailed memory files are accessed when needed. The memory is stored locally, rather than automatically synchronized between all machines and cloud environments. See Anthropic's [memory documentation](https://code.claude.com/docs/en/memory).

## Why long sessions can lose detail

A context window is the amount of information a model can work with at a given point. As Claude Code reads files, runs commands and exchanges messages with you, that working context grows.

When the conversation becomes too large, Claude Code uses compaction to reduce its history to a summary and continue working. A summary can retain the main direction while leaving out a detail that becomes important later.

That does not mean compaction wipes out all memory. Anthropic documents that root project instructions and auto memory are restored, while some other material must be loaded again as needed. The original conversation and the information available to the model after compaction are not identical. Its [context-window guide](https://code.claude.com/docs/en/context-window#what-survives-compaction) explains the distinctions.

Users have also reported problems beyond ordinary summarization. A [September GitHub issue](https://github.com/anthropics/claude-code/issues/97722) describes outdated memory and instructions after switching sessions. A [November report](https://github.com/anthropics/claude-code/issues/106984) describes an assistant proceeding from a compacted summary without explicitly rereading project memory as instructed. These are individual reports, not evidence of how often the behavior occurs or that every version is affected.

## Remembering a project is not the same as knowing its current state

Imagine Claude remembers that your application's login bug was fixed yesterday. That memory may have been accurate when it was written.

But since then, you switched branches, another developer changed the authentication code, and the latest test run failed.

What should Claude trust: the remembered fix or the current evidence?

The memory is still useful. It tells Claude what happened before and where to look. It cannot establish whether the fix exists in the branch you are working on now, or whether it still passes its tests.

The same distinction applies to instructions. Anthropic describes instruction and memory files as context rather than enforced configuration. A stored rule may guide the assistant, but it is not a technical guarantee that a prohibited edit cannot occur.

This is why the solution is not simply to collect more memory.

## Give Claude something dependable to return to

Keep useful conventions and lessons in Claude Code's built-in memory mechanisms. But preserve important project decisions, completed work, outstanding tasks and verification results in records you control.

When beginning a new task, make sure the assistant checks those records against the current files and branch before acting. A remembered statement that tests passed should be treated differently from the actual test results for the version you are working on.

You do not need to turn every conversation into a documentation project. The important step is deciding which information must survive the conversation and which evidence establishes that it is still true.

TENSA's [Context Engineering: How to Keep AI From Losing Project Context](/knowledge-base/ai-operations/context-engineering-ai-project-continuity.html) guide explains how to establish that continuity with version control, relevant context, verification and session handoffs. The method is not tied to one coding assistant.

Claude Code's memory can be part of that approach. It does not have to carry the entire responsibility for keeping your project on track.

## Related reading

- [Context Engineering: How to Keep AI From Losing Project Context](/knowledge-base/ai-operations/context-engineering-ai-project-continuity.html)
- [AI Operations](/knowledge-base/ai-operations/)
- [Persistent AI Memory](/knowledge-base/persistent-ai-memory/)

Technical source note: Claude Code documentation and linked issue reports reviewed December 2, 2026. Features can change with versions and configuration.

Running into a repeated AI coding failure? Send the pattern, not private code. It may become a future explanation article. [Contact TENSA Engineering](/contact.html).

---

## Implementation notes (not public copy)

Optional illustration: memory note “login fixed” beside current branch/test evidence; label both as hypothetical. Keep only if useful to the reader. Confirm article slug, byline, actual publication date, source freshness, links, metadata and review before implementing. Article #1 remains on Drive pending import and verification. Do not publish from this draft.
