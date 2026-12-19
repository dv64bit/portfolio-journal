# Portfolio Journal · v2

A project memory for designers who iterate in code and refine in Figma. It works while an instructed agent is active. It has no daemon, automatic Git hooks or access to other chats.

## Start in Claude Code

Extract the portfolio-journal folder into ~/.claude/skills/ for personal use, or .claude/skills/ inside one project. Check that the path ends in portfolio-journal/SKILL.md without a doubled folder. Open Claude Code at the project root in a new session and send this.

> /portfolio-journal Set up this project in CLAUDE.md. Read the repo first. Check whether there is an existing UI and preserve approved baseline screenshots. Ask only the questions that matter here. Automatically save before, discarded and after states on verified local demo data only. Track feedback and decisions as we build. Tell me what you still need to know.

For a repo shared with other agents ask it to use both CLAUDE.md and AGENTS.md. For agents supporting Agent Skills, put the same folder in their skills directory, for example ~/.agents/skills/ for Codex. Otherwise point the agent to SKILL.md and paste the rule below into its project instructions.

## Already using v1?

Replace the installed skill folder with this version, keeping your project's .portfolio-journal/ intact. In a new session ask “/portfolio-journal Upgrade the existing journal to v2. Keep my earlier notes, review existing screenshots and build the gallery.” The agent should run init again with the original instruction filenames and index eligible earlier images. The v2 rule supersedes the earlier instruction block without erasing custom edits.

## What changes in v2

- The agent adapts kickoff to the project. See references/start.md for example questions.
- Existing product screens stay separate from iteration screenshots. Ask “Show the original checkout beside the last shipped checkout, and flag anything missing.” Open .portfolio-journal/gallery.html to browse privately. The gallery uses relative paths, so keep assets/ next to it. The included Sample-gallery.html is a self-contained fictional example.
- Research is optional. Tell the agent what you learned, paste a permitted source, or request a task-specific comparison. A comparison added later stays labeled as retrospective.
- Running init only creates templates and project instructions. The instructed agent handles discovery, capture, indexing and writing during work sessions. See references/catalog.md for manual commands.

## Portable project rule

Use portfolio-journal/SKILL.md for design work. Read the private brief and recent decisions at the start of a task. At kickoff follow references/start.md, preserve existing UI and index approved screenshots per references/catalog.md. Record optional research with its actual timing. Retrieve matching assets from the private gallery when drafting. Before replacing a significant UI state, capture the outgoing version automatically on a verified local synthetic preview. Save the same state after editing. Log the source of feedback, alternatives and their strengths, who chose what, why, tradeoff, evidence and unknowns. Keep the journal private. Skip unsafe captures. Ask about missing motives instead of inventing them. Review evidence at milestones.

## Prompts for later

- “I'm dropping the drawer for a full screen. Save the current state first. The keyboard covers the primary action on smaller phones.”
- “Feedback from support, paraphrased — people think closing the panel deletes their draft. Trace this to the decision it changes.”
- “I refined the focus state in Figma. Compare the linked frame against the Android build and flag anything still proposed.”
- “Recover my existing checkout project from Git, supplied feedback and available Figma versions. Interview me one decision at a time.”
- “Draft a case study for a senior product design role. Show the most defensible two decisions, with image captions and a private evidence audit.”

## Setup details

Node 18+ runs scripts/journal.cjs. No dependencies for init. Web capture requires the playwright package and Chromium. If needed and allowed, install them in the skill directory with npm install --no-save playwright and npx playwright install chromium, or use existing browser tools. JOURNAL_CHROMIUM can point to a compatible local Chromium executable. Android uses adb on PATH. iOS uses Xcode's xcrun on macOS. See SKILL.md for commands. The helper captures the current native screen, it does not launch or navigate apps. Some Android versions omit focus information and will require an alternative trusted capture method.

Setup appends a marked rule in each selected instruction file and an ignore line to .gitignore. Private .portfolio-journal/ contains brief.md, log.md, decision.md, workflow-v2.md, baseline.md, catalog.md, start.md, writing.md and, after capture, images/ and captures.jsonl. Init preserves existing files, including the workflow snapshot. Review that snapshot after upgrading. Git ignore does not encrypt files or exclude them from backups, dev servers or deployments. Keep approved private backups. To disable, remove the marked rule from each instruction file and retain the ignore line while notes remain.

See references/writing.md for an illustrated example and the accompanying research guide for the sources.
