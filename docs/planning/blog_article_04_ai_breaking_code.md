# Article #4 — Why Does AI Keep Breaking Your Code?

Internal source packet and owner-approved editorial draft, December 1, 2026. Laptop-only additive draft preservation; Legion reconciliation deferred per current main Blog handoff. No public HTML or publication authorized.

## Research and source packet

- Historical US Keyword Planner July 2025–June 2026, Blog strategy: claude code issues 100–1K; claude code problems, vibe coding problems, ai code quality 10–100. Conversational breakage phrases had little/no measurable volume. Historical ranges, not current demand or prevalence.
- https://github.com/anthropics/claude-code/issues/69898 — candidate qualitative report referenced in draft; independently confirm report content, date and status before release. Individual reports are not prevalence evidence.
- https://code.claude.com/docs/en/best-practices — verification guidance; recheck before release.
- https://code.claude.com/docs/en/how-claude-code-works — agent workflow; recheck before release.
- Current main Knowledge Base articles why-ai-coding-agents-need-enforced-boundaries.html and why-passing-tests-is-not-software-acceptance.html inspected in full; describe bounded work, observed permission behavior, independent review and passing test suites with blocking findings. Underlying Agent Operations records still require primary-source verification before release. Driveline is the broader developing project, not a claim of completed integration.
- Authentication example is hypothetical. No prevalence or measured productivity claims. Prompt guidance is not technical enforcement.
- Owner approved revised editorial direction: explain how AI can help a non-developer prepare all six safeguards before implementation; include a reusable prompt. Preserve owner's Driveline wording.

## Proposed metadata

Title: Why Does AI Keep Breaking Your Code?
Slug: /blog/ai-coding/why-ai-coding-keeps-breaking-your-code.html
Category: AI Coding
Subtitle: Why fixing one problem can create another, and how to get AI-assisted development under control.
Meta description: Learn why AI coding assistants introduce regressions and how to use AI to prepare safer changes, tests, and independent review before coding.
Byline: Richard Bayer | TENSA Engineering (confirm at implementation).
Publication date and reading time: set at implementation.

---

## Proposed public copy

# Why Does AI Keep Breaking Your Code?

*Why fixing one problem can create another, and how to get AI-assisted development under control.*

You ask your AI coding assistant to fix a bug. It changes the code, runs some tests, and tells you the problem is resolved.

Then you discover something else stopped working.

You ask it to fix that. It makes another set of changes. Before long, you are troubleshooting problems that did not exist when you started.

What was supposed to save you an hour has consumed your entire afternoon.

## Quick answer

AI coding assistants can introduce new bugs when they work from incomplete project context, misunderstand requirements, make changes beyond the intended scope, or rely on inadequate verification. Better models can help, but so can limiting what the assistant changes, protecting existing functionality, and independently verifying the results before accepting them.

## Why fixing one thing can break another

Software is rarely a collection of completely independent functions. Different parts of an application share data, dependencies, configuration, and assumptions about how other parts behave.

Changing one of those assumptions can affect functionality somewhere else.

Imagine asking an AI coding assistant to fix a login problem. It discovers that a shared authentication function is rejecting certain requests, so it changes the function.

Login starts working again. Unfortunately, the same function is used to determine whether a user can access administrative features.

The original problem is gone, but the change has introduced a new one.

This is called a regression: previously working functionality has been broken by a change.

Regressions existed long before AI-assisted development. What changes with AI coding agents is how quickly a substantial number of changes can be made before someone examines their consequences.

## Your request is not necessarily a boundary

When you ask an AI to fix a particular problem, you probably expect it to change only what is necessary.

But what does necessary mean?

A coding assistant might decide that fixing a function requires restructuring a class, replacing a dependency, modifying a configuration file, or changing how another component works.

Some of those decisions might be technically reasonable. That does not mean you wanted them made.

Developers have reported this exact frustration. One [Claude Code issue](https://github.com/anthropics/claude-code/issues/69898) describes existing application features disappearing during unrelated development work.

Individual reports cannot establish how frequently this happens, but they illustrate why the distinction between a requested outcome and authorized changes matters.

A coding assistant should be able to identify additional problems without automatically granting itself permission to fix them.

## Why AI can tell you everything works when it doesn't

One of the most misleading moments in AI-assisted development is when the assistant reports that all tests passed.

That sounds like confirmation that the software works. What it actually means, assuming the tests were executed successfully, is that the software passed the checks that were performed.

Those are different things.

A test might confirm that a user can log in without checking whether that user can improperly access administrative features.

Both the implementation and its tests might also have been written by the same AI using the same incorrect assumption.

During the development of TENSA Engineering's Driveline system, coding experiments produced candidates that passed automated tests but still contained defects identified during independent technical review.

The lesson was not that automated testing was ineffective. It was that passing tests could not, by themselves, establish that the original engineering requirements had been satisfied.

Tests provide evidence. They do not automatically establish that software is ready to accept.

## The endless repair loop

When an AI introduces a new problem, the natural reaction is to ask it to fix that problem too.

There is nothing inherently wrong with allowing a coding assistant to correct its work. The danger comes when each repair becomes another open-ended assignment.

The assistant is now working on a version of the software that already contains unsuccessful changes. If it does not understand which changes caused the failure, another repair may simply add complexity.

Instead of identifying the original mistake, you can end up building around it.

When repeated repairs are not producing reliable progress, stop changing the code. Ask your AI to examine what changed, compare it with the last known working version, and explain the likely cause without making further modifications.

Sometimes returning to a clean starting point is more productive than continuing to repair a flawed implementation. Make sure any work you want to preserve is protected before restoring an earlier version.

## How to stop AI from breaking your code

You might be reading this because you are building something with AI and do not have a traditional software development background.

You may not know how to write automated tests, manage Git branches, identify software dependencies, or review hundreds of lines of code.

The good news is that you can use AI to help you do those things too.

Instead of immediately asking your AI to implement a feature or fix a bug, ask it to help prepare the work. Establish how the changes will be controlled and verified before giving it permission to start coding.

Here are six steps your AI can help you establish.

### 1. Protect what already works

Ask your AI to inspect your project and determine whether you have a reliable way to recover your current code.

If you are unfamiliar with Git, ask it to explain how version control works, help you set it up, and show you how to preserve your work before making changes.

Have it identify existing tests and propose a way to check which features currently work. If tests do not exist, ask it to help you plan some before implementing new functionality.

You want a known starting point so you can distinguish new problems from existing ones.

### 2. Let AI help define the task

You do not need to know the technical details of every feature you want to build.

Explain what you want your software to do in plain English. Then ask your AI to investigate the project, identify the affected components, and turn your request into a clear implementation plan.

Have it explain what will change, what must continue working, and how you will know whether the task was successful.

Review that explanation before allowing implementation.

### 3. Establish boundaries before coding begins

Ask your AI to identify which files it expects to modify and why those changes are necessary.

Tell it that anything outside the approved scope requires your permission. Ask it to explain whether your coding tool supports permissions or other technical restrictions that can help enforce those boundaries.

You do not need to understand every file in your project. You do need to understand why the AI believes a change is necessary.

### 4. Have AI prepare a change-review process

Before implementation, ask your AI how it will track and report every file it changes, creates, or deletes.

After implementation, have it compare those changes against the original plan and explain the differences in plain English.

If it modified something unrelated to your request, require an explanation before accepting the work.

A summary is useful, but it should be supported by the actual recorded changes.

### 5. Have AI prepare the tests before making changes

Ask your AI to determine how it will verify that the requested feature works and that existing functionality has not been broken.

Have it explain what the tests cover, what they do not cover, and whether anything needs to be checked manually.

Establish these expectations before implementation so the definition of success does not quietly change when the AI encounters a problem.

After coding is finished, require actual test results rather than a statement that everything works.

### 6. Have another AI review the work

You can use a separate AI conversation, or even a different AI provider, to review the implementation.

Ask your original assistant to prepare a review package containing the original requirements, approved scope, actual code changes, test results, and any known limitations.

Give the reviewing AI access to the relevant code and evidence. Tell it to look for problems rather than make changes.

A fresh reviewer may identify incorrect assumptions or overlooked problems that the original coding session missed.

Independent AI review is not a guarantee of correctness, but it provides another opportunity to catch mistakes before accepting the work.

## A prompt you can use before your next coding task

You do not need to memorize these six steps. You can begin by giving your coding assistant the following instructions alongside your feature request or bug description.

> Before making any code changes, inspect my current project and help me prepare a controlled implementation plan.
>
> 1. Determine how we can preserve the current working version and recover it if something goes wrong.
> 2. Identify the requirements, affected components, and existing functionality that must be protected.
> 3. Propose which files need to change and establish boundaries for the work.
> 4. Explain how you will track, compare, and report all changes.
> 5. Prepare a verification plan that checks both the requested functionality and potential regressions.
> 6. Prepare a plan for an independent, read-only review of the completed work.
>
> Explain everything in plain English. If tools, tests, documentation, or safeguards are missing, help me understand how to establish them.
>
> Do not modify files, install anything, run commands that change system state, or begin implementation without my approval. Ask before taking actions you cannot perform safely.
>
> Present the plan for my review and explain any remaining risks or uncertainties.

This prompt is a starting point, not a technical enforcement mechanism. Your coding assistant will need the appropriate access and tools to carry out the approved work, and you should use permission controls where available.

You can also ask your AI to help preserve the approved workflow in your project's documentation so you do not have to establish it from scratch every time you begin a new coding session.

Anthropic's [Claude Code best practices](https://code.claude.com/docs/en/best-practices) also emphasize giving coding assistants clear ways to verify their work.

These practices do not eliminate bugs. They make it easier to detect problems before they become part of your project.

## You should control the development process

AI coding assistants are valuable because they can investigate problems, write software, and work through complicated technical tasks.

You do not need to take those capabilities away.

You can also use that same intelligence to help you establish a more reliable way of building software.

The important distinction is between what the AI is capable of doing and what it has permission to do, and between what it claims to have accomplished and what can actually be verified.

That distinction becomes increasingly important as your project grows.

You do not have to know everything about software engineering to begin improving your development process. AI can help you understand the practices, establish the tools, and build the workflow as your project develops.

The goal is not to get an AI that never makes mistakes. It is to establish a development process where mistakes can be detected, contained, and corrected without sacrificing the software that already works.

## Related reading

- [Why AI Coding Agents Need Enforced Boundaries](https://tensaengineering.dev/knowledge-base/controlled-ai-systems/why-ai-coding-agents-need-enforced-boundaries.html)
- [Why Passing Tests Isn't Software Acceptance](https://tensaengineering.dev/knowledge-base/controlled-ai-systems/why-passing-tests-is-not-software-acceptance.html)
- [Context Engineering: How to Keep AI From Losing Project Context](https://tensaengineering.dev/knowledge-base/ai-operations/context-engineering-ai-project-continuity.html)

Running into a repeated AI coding failure? Send the pattern, not private code. It may become a future explanation article.

[Contact TENSA Engineering](https://tensaengineering.dev/contact.html).

---

## Implementation notes (not public copy)

Owner approved the revised draft for preservation December 1, not publication. Suggested conceptual illustration: one repaired component and a broken dependent component; clearly hypothetical. Source verification, local reconciliation, final metadata, HTML, link checks and owner publication approval remain pending.
