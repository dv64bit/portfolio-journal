# Portfolio Journal v7.6

[Release audit and test coverage](docs/audit-7.6.1.md) · [Worked case study](tests/case-study/benchmark.md)

## Start with the task

- Capture a design change with `/portfolio-journal`.
- Keep an existing story's structure with `/case-refine` or rebuild it with `/case-rewrite`.
- Use `/case-write` for a brief and `/case-from-journals` for existing project records.
- Review the result with `/case-audit`. For source verification use `/case-evidence-audit`.

[Browse the prompt guide](How%20To%20Use%20.md)

## Review the portfolio and prepare for a role

Use portfolio-review for an end-to-end review, portfolio-tailor for a specific job description and portfolio-references for a searchable library of design precedents. The library starts with six prior research entries. Refresh public sources on demand and keep your own updates in a private file. No background schedule or external publishing is included.

## Writing and interview formats

Use design-voice to preserve the author's tone, case-compress to produce shorter versions and case-presentation to build an interview deck with a separate rehearsal guide. The optional offline HTML builder requires Node 18+. These workflows can use existing material without starting a journal.

## Interactive storytelling and consistency

Use case-interaction to build an accessible comparison or walkthrough. Use portfolio-consistency to compare matching components across pages and distinguish layout drift from intentional product differences. Both work without journal setup. Optional browser helpers require Playwright 1.48+ and Chromium.

## Choose and position your work

Use portfolio-strategy to decide which projects belong together, case-evidence-audit to check the support for your claims, and case-differentiation to turn a specific design choice into a strong opening. Each can work on its own with existing material. No journal setup is required.

## Continue across sessions

The toolkit includes 24 skills with [portfolio conventions and evidence follow-up](skills/portfolio-journal/references/continuity.md) and a [ten-dimension quality review](skills/portfolio-journal/references/review.md). Ask portfolio-journal to remember conventions in the destination portfolio, preserve options during design and revisit unanswered questions. Ask case-audit for the full review. Writing modes apply the checks privately.

Existing journals work without migration. Update the installed skills. New memory stays in the private journal on this machine and is created only on a requested or authorized tracking write. Keep the journal out of deployments. A different machine needs access to the same authorized records.

[Open the prompt cheat sheet](How%20To%20Use%20.md)

## Optional verification in 7.1

- “Start a bounded sampling session for this verified local synthetic demo. Take ten samples 15 seconds apart. Review changed frames with me before indexing.” Requires an explicitly marked demo. Stop with Ctrl+C. The session samples a fresh page each time.
- “Check the Android and iOS capture setup. Report actual simulator evidence separately from mocked checks.”
- “Build and replay a keyboard, undo, reduced-motion and static fallback check for this self-contained interactive example.”
- “Prepare an anonymous first-read evaluation of this case and keep the answer key separate. Leave human results pending.”

See the [field checks](skills/portfolio-journal/references/verification.md). Browser helpers require Playwright 1.48+ and Chromium. No always-on recorder or external service is installed.

<!-- extras -->
## Additional commands

Install the skills together to resolve shared guidance. The examples use manual skill names. For the Claude Code plugin use `/portfolio-journal:COMMAND`, for example `/portfolio-journal:case-assets`. In Codex use `$case-assets` or the corresponding skill name. Existing v4 journals remain compatible.

| Command | Example request |
| --- | --- |
| /case-art-direction | Plan my visual direction using the current page and existing assets. Leave the site unchanged. |
| /case-assets | Add an accessible fallback for the demo between the comparison and results. Preserve the original. |
| /case-visual-qa | Review this rendered page on phone and desktop. Report issues first. Only implement fixes if asked. |
| /case-interview | Help me recover why I chose this version. Ask one question at a time. |
| /case-audit | Review the draft as a recruiter and design lead. Show the weakest lines and supported revisions. |
| /design-critique | Critique this multi-item editor and identify ambiguous targets and recovery risks. |
| /case-storyboard | Propose distinct narratives for the same notes and choose one with a visual sequence. |
| /portfolio-consistency | Compare shared styles across my portfolio. Keep intentional exceptions. |
| /portfolio-review | Trace the reader journey and prioritize portfolio-wide fixes. |
| /portfolio-tailor | Adapt a private portfolio variant to this job description. |
| /portfolio-references | Find and verify published cases about a specific decision. |
| /design-voice | Use my own samples to refine the opening. |
| /case-compress | Give me a project card and a short recruiter version. |
| /case-presentation | Build a timed interview deck with private notes and questions. |
| /case-interaction | Build a reversible, keyboard-accessible demonstration with a static fallback. |
| /portfolio-strategy | Choose two projects for a product design role and explain what each proves. |
| /case-differentiation | Replace a generic opening with my strongest supported design decision. |
| /case-evidence-audit | Trace the main claims and recover missing evidence from approved records. |
| /case-benchmark | Compare my work to relevant published cases. Give me sources and specific changes. |

The visual skills can run individually. Art direction plans the placement. Asset production creates or integrates it. Visual QA checks the result in context and only changes files in repair mode. Keep private client files and working notes outside the deployed site. These examples assume access to the relevant local project.

<!-- end extras -->
For Claude Code, Codex and agents that support local skills. The agent handles discovery, editorial judgment and integration during active sessions. The scripts work locally without a model API, but do not write a case study on their own.

## Existing v4.1 workflows

The four writing modes share a review for multi-screen interactions, proposed alternatives, screenshot placement and task comparisons. Ask for a benchmark when helpful. The review keeps estimated action counts separate from observed usability. This release uses the same v4 journal format. Existing v4 projects can keep their journals unchanged. Use the installed skill for the latest editorial guidance.

## Install or upgrade

In Claude Code, install all skills as a plugin from this repository:

```text
/plugin install portfolio-journal --marketplace dv64bit/portfolio-journal
```

On older Claude Code versions run `/plugin marketplace add dv64bit/portfolio-journal` first, then `/plugin install portfolio-journal@portfolio-journal`. To update this plugin from a shell run `claude plugin update portfolio-journal@portfolio-journal`. Plugin skills are namespaced, so the commands below become /portfolio-journal:case-refine, /portfolio-journal:portfolio-journal and so on. Back up any local customizations and move duplicate Portfolio Journal folders out of ~/.claude/skills/ so only one copy loads.

To install without the plugin system, copy the skill folders inside skills/ side by side into ~/.claude/skills/ for Claude Code, ~/.agents/skills/ for Codex, or your agent's supported project skills directory. For a single Claude Code project use .claude/skills/. Each skill folder should directly contain SKILL.md. Keep portfolio-journal beside its companion skills. You can also install only portfolio-journal and ask for the original four writing modes in plain language. Reopen the agent to discover commands.

If upgrading, preserve custom edits and replace the installed skill files. Leave any .portfolio-journal/ project data in place. To continue active tracking, ask “/portfolio-journal upgrade this project's existing journal to v4 and preserve my records.” Setup appends a versioned rule and retains earlier notes. No project setup is needed to edit or write.

## Pick one starting point

| Command | Example request |
| --- | --- |
| /case-refine | Polish @work/checkout.mdx. Keep my voice, order, facts and screenshots. I have no new material. |
| /case-rewrite | Rebuild @work/checkout.mdx for a senior product role. Use only the existing page and its assets. Save a separate draft. |
| /case-write | Write a UI/UX case study from @notes and approved screens. Identify what users can actually do and what remains untested. |
| /case-from-journals | Write the Fieldnotes case from all its journal phases under @products/fieldnotes and @portfolio. Use the portfolio's draft format. Keep other products out. |
| /portfolio-journal | Start tracking this project in CLAUDE.md. Preserve existing UI, decisions and safe screenshots as I work. |

Replace the examples with real paths or a readable URL. If all material lives in a portfolio directory, give only that directory and the project name. If the product journal is elsewhere, include its location too. Discovery cannot retrieve files absent from the authorized workspace. No automatic publishing. For other agents use their native skill syntax or reference the relevant SKILL.md. See skills/portfolio-journal/references/cases.md and skills/portfolio-journal/references/collection.md for details.

## Writing and critique

- Draft from existing material without setting up a journal. Ask “Use the attached project notes to write a case study for a senior product designer. Keep the business goal separate from observed outcomes. Give me the public copy and a private evidence review.”
- For UI/UX roles, ask “Show how the interaction behaves across states. Pick the visual sequence, write captions and tell me which missing image would make the biggest difference.”
- For editing, ask “Critique this like a skeptical design lead. Identify the least defensible claim and rewrite it using the evidence.” The skill uses skills/portfolio-journal/references/editor.md and review.md to plan, draft and revise. A thin project may merit a short breakdown instead of a full case study.
- Open skills/portfolio-journal/references/Relief.html for a fictional worked example. The illustrations were made for the sample. They are not original research or real product assets.

## Capture and organization

- The agent adapts kickoff to the project. See skills/portfolio-journal/references/start.md for example questions.
- Existing product screens stay separate from iteration screenshots. Ask “Show the original checkout beside the last shipped checkout, and flag anything missing.” Open .portfolio-journal/gallery.html to browse privately. The gallery uses relative paths, so keep assets/ next to it. The included Sample-gallery.html is a self-contained fictional example.
- Research is optional. Tell the agent what you learned, paste a permitted source, or request a task-specific comparison. A comparison added later stays labeled as retrospective.
- Running init only creates templates and project instructions. The instructed agent handles discovery, capture, indexing and writing during work sessions. See skills/portfolio-journal/references/catalog.md for manual commands.

## Portable project rule

Use skills/portfolio-journal/SKILL.md for design work. Read the private brief and recent decisions at the start of a task. At kickoff follow skills/portfolio-journal/references/start.md, preserve existing UI and index approved screenshots per skills/portfolio-journal/references/catalog.md. Record optional research with its actual timing. Retrieve matching assets from the private gallery when drafting. Before replacing a significant UI state, capture the outgoing version automatically on a verified local synthetic preview. Save the same state after editing. Log the source of feedback, alternatives and their strengths, who chose what, why, tradeoff, evidence and unknowns. Keep the journal private. Skip unsafe captures. Ask about missing motives instead of inventing them. Review evidence at milestones. Apply the role-specific editor and private review when writing.

## Prompts for later

- “I'm dropping the drawer for a full screen. Save the current state first. The keyboard covers the primary action on smaller phones.”
- “Feedback from support, paraphrased — people think closing the panel deletes their draft. Trace this to the decision it changes.”
- “I refined the focus state in Figma. Compare the linked frame against the Android build and flag anything still proposed.”
- “Recover my existing checkout project from Git, supplied feedback and available Figma versions. Interview me one decision at a time.”
- “Draft a case study for a senior product design role. Show the most defensible two decisions, with image captions and a private evidence audit.”

## Setup details

Node 18+ runs scripts/journal.cjs. No dependencies for init. Web capture requires Playwright 1.48+ and Chromium. If needed and allowed, install them in the skill directory with npm install --no-save playwright and npx playwright install chromium, or use existing browser tools. JOURNAL_CHROMIUM can point to a compatible local Chromium executable. Android uses adb on PATH. iOS uses Xcode's xcrun on macOS. See SKILL.md for commands. The helper captures the current native screen, it does not launch or navigate apps. Some Android versions omit focus information and will require an alternative trusted capture method.

Setup appends a marked rule in each selected instruction file and an ignore line to .gitignore. Private .portfolio-journal/ contains brief.md, log.md, decision.md, workflow-v4.md, baseline.md, catalog.md, start.md, writing-v4.md, editor-v4.md, review-v4.md and research-v4.md and, after capture, images/ and captures.jsonl. Init preserves existing files, including the workflow snapshot. Review that snapshot after upgrading. Git ignore does not encrypt files or exclude them from backups, dev servers or deployments. Keep approved private backups. To disable, remove the marked rule from each instruction file and retain the ignore line while notes remain.

See skills/portfolio-journal/references/example/example.md for an illustrated example and the accompanying research guide for the sources.
