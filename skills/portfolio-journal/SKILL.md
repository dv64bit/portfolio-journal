---
name: portfolio-journal
description: Select portfolio projects, identify distinctive decisions, verify case evidence, remember portfolio conventions, track missing rationale, evaluate case quality, capture design evidence, refine or rewrite existing portfolio case studies using available assets, write new product and UI/UX case studies and reconcile multiple project journals. Use at kickoff, before replacing UI, after feedback, for web or native iterations, Figma refinement, past-project recovery, milestone reviews and case study drafts.
---

# Portfolio journal

Help the designer remember consequential choices without interrupting their build. Work in the background of the current task while the agent is active. Never claim to monitor other tools, other sessions or edits you cannot see.

For portfolio memory, active evidence collection or a return visit read references/continuity.md. Check the appropriate journal on resume, preserve decisions before replacing UI and close gaps without repeatedly questioning the designer. For a quality review use the ten dimensions in references/review.md. Apply these internally while writing. Keep review notes out of the public story.

## Choose the task

Use the current installed guidance when it differs from an older journal snapshot. Keep project-specific privacy rules, designer instructions, corrections and original evidence intact. Read only the references for the active request. For an ordinary writing request, skip unrelated review, comparison and presentation workflows.

For the whole portfolio journey use portfolio-review. For a specific job description use portfolio-tailor. To find or maintain published case references use portfolio-references. Read the matching sibling SKILL.md. Keep role variants private, cite prior research accurately and never apply for a role or publish automatically.

For author voice use design-voice. For shorter formats use case-compress. For interview decks and rehearsal use case-presentation. Read the matching sibling SKILL.md and references/communication.md. Keep the same facts across all formats and separate private guidance from audience copy.

For cross-page drift use the sibling portfolio-consistency skill. For an interactive comparison, state walkthrough or motion prototype use case-interaction. Read the corresponding sibling SKILL.md. See references/render-checks.md for local comparisons. Preserve the original page and respect review-only scope.

For a selection or evidence request, route to the matching sibling skill before drafting. Read references/selection.md for shared scope and fallback guidance.
- Use portfolio-strategy for the order, coverage and eligibility of projects.
- Use case-differentiation for the strongest supported angle and opening of one case.
- Use case-evidence-audit for claim tracing and recovering missing proof. Use case-audit for general editorial critique.

For writing, refinement, rewriting or case study benchmarking, read the installed references/cases.md and apply its relevant review, including the interaction study guidance when applicable. Route naturally or honor an explicit mode. The same modes work here even without the sibling slash commands.
- Refine preserves structure and voice.
- Rewrite changes narrative and structure using the existing material.
- Write creates a new story from notes or a clearly labeled concept from a problem statement.
- From journals discovers sources in scoped directories, reconciles all relevant phases and writes for a portfolio destination. Also use this as a source step if the user explicitly asks to edit with journals. Never add external material to an existing-only request.
- For a critique apply Draft and review and show a concrete revision with reasons.

For a focused request, read SKILL.md in the matching sibling directory when installed. Use only the requested steps. A request for existing material only takes priority over external comparisons.

- Recover rationale with case-interview. Review draft claims with case-audit. Review the product flow itself with design-critique.
- Compare alternative story arcs with case-storyboard. Use case-benchmark for comparisons against published projects, and the internal review above for self-assessment.
- Plan placement with case-art-direction, produce the requested visuals with case-assets, and inspect the rendered result with case-visual-qa. Pass source IDs and sharing limits along with the design choices.

If a sibling is missing, apply the available core guidance, state any limitation and keep review-only requests read-only.

Do not initialize a project or edit repository instructions for writing-only requests. For a new setup follow Adaptive kickoff. For ordinary design work resume the existing journal.

## Adaptive kickoff

Before touching UI, read references/start.md (or the private start.md snapshot). First inspect scope and storage safety. In an existing journal, resume from the brief and fill only missing pieces. Avoid repeating intake. The agent should carry out the work, including indexing and retrieval.

1. Confirm that private journal storage is outside public builds, static serving and deployment. If unsafe, use an approved private location and the manual path below. Read existing project instructions. Use the requested instruction file, otherwise CLAUDE.md for Claude Code or AGENTS.md for compatible agents. Choose both for a shared workflow. Keep existing content. From the project root run `node "$SKILL/scripts/journal.cjs" init CLAUDE.md AGENTS.md` with only the selected names. SKILL means the absolute directory of the installed SKILL.md. Resolve it before running commands. Run init at setup, when upgrading an earlier version or when restoring missing files. The new workflow supersedes any older snapshot. Review the resulting diff.
2. Fill .portfolio-journal/brief.md from available evidence. Leave unknowns open. Ask together only for consequential missing facts, e.g. “What did you own, and which local demo uses fictional data?” Record the safe preview recipe once. Recheck safety every time. Confirm the folder is ignored and excluded from deployment, indexing and public serving. If the repo is published wholesale or unsuitable for private data, use a private location outside it and agent-native capture there instead. Never commit the journal or publish on the designer's behalf.
3. No Node or incompatible project? Copy the reference templates, create a private log, and add the short instruction block from README.md to the project's supported rules file. Use agent-native screenshots. Respect read-only or restricted project instructions.

4. Establish the starting point per flow. Before changes, check for an existing app, reasons for redesign, safe prior screenshots and the release they show. Inventory authorized material in baseline.md, then capture missing critical states on a safe starting build. For a new product record first prototypes. For recovery use the historical workflow below. Never substitute a later iteration for the original.
5. Follow references/catalog.md (or private catalog.md) to index each approved baseline and new meaningful screenshot via scripts/assets.cjs add. Preserve IDs and setup keys. Rebuild the visual gallery at milestones. If the helper is unavailable, use a manual inventory with the same metadata.
6. When research actually exists or is requested, follow start.md and use references/research.md or private research-v4.md to create private research.md as needed. Capture informal findings too. Competitor analysis is optional. Do not routinely ask for competitors, perform unsolicited market studies, or add a generic research section. Offer a focused comparison only when useful. Preserve attribution, actual timing and sources.

## During every relevant task

Read the brief and latest related entries. Act at the point when an alternative could disappear. Capture changes to a user's action, comprehension, hierarchy, trust, accessibility, state, or a real constraint. Include failed prototypes, reversed choices, meaningful feedback and platform differences. Batch cosmetic tweaks unless they address a specific problem. Skip ordinary refactors.

- **Before editing** save the current meaningful state, including an option about to be discarded. Give each decision the next unused D-number. When starting from nothing, say so. If several variants are built, capture each while it still runs. Do not manufacture extra options.
- **During critique** append the source, observation and response to log.md immediately. Distinguish user behavior, stakeholder preference, designer reasoning, model suggestion and technical limit. A request to simplify does not establish which part confused users. Mark feedback accepted, adapted, deferred or declined and why. For conflicting feedback explain which criterion won. Track a reversal with a new entry linked to the old one.
- **After editing** repeat the task with the same fixture, viewport, scroll, theme and state. Inspect both images. Record actual behavior separately from visual differences. For a gesture, latency or animation use a short permitted recording or a sequence of stills with a text explanation. Include relevant failure or accessibility states. A static image cannot establish interaction quality.
- Append a compact entry following decision.md. Write naturally. Keep small decisions to a few lines. Distinguish observed facts from inferred motives. If the rationale is missing, record “unknown” and ask one question when useful, e.g. “What made the drawer lose to the full screen?” Never put words in the designer's mouth. If they answer later, append a dated correction.
- **Figma handoff** link the code state to the available file, frame and version. Preserve a permitted dated export before edits. Describe what changed in Figma and why, then compare against implementation. Mark unimplemented refinements as proposals. If inaccessible, leave a gap and request only the missing detail.
- At task end index each meaningful image per catalog.md, link IDs to decisions, update the current state in baseline.md, verify links and append any missing evidence or uncertainty. Report one brief line about saved decisions and gaps when material. At a milestone summarize the strongest decisions, unresolved feedback, missing captures and next measurement in the brief. Avoid repeatedly asking for the same missing input.

## Capture automatically

Only on a verified local synthetic demo with no credentials, customer data, personal notifications or confidential content. Localhost alone is insufficient. Verify the app and state in advance, including the foreground simulator screen. Avoid real accounts and physical devices. Inspect the result privately before use. If uncertain, record the gap and continue coding. Keep all assets private pending separate publication review.

Prefer the agent's existing preview for interactive states. Otherwise run the bundled helper from the project root. Replace sample arguments with verified values. Set the safety flag per command only. Never reuse a label.

```sh
JOURNAL_SAFE_DEMO=yes node "$SKILL/scripts/journal.cjs" capture D001-before-web web http://127.0.0.1:3000/demo 1440x900 '[data-demo-ready]'
JOURNAL_SAFE_DEMO=yes node "$SKILL/scripts/journal.cjs" capture D001-before-small web http://127.0.0.1:3000/demo 390x844 'main'
JOURNAL_SAFE_DEMO=yes node "$SKILL/scripts/journal.cjs" capture D001-before-android android emulator-5554 com.example.demo
JOURNAL_SAFE_DEMO=yes node "$SKILL/scripts/journal.cjs" capture D001-before-ios ios "$SIMULATOR_UDID"
```

Choose the affected platforms only. For web use installed Playwright and Chromium, a stable ready selector and a clean loopback URL. The helper opens a fresh viewport, blocks cross-origin and non-read HTTP requests and disables animations. Check for broken renders. A narrow browser is responsive web. For native use adb devices or xcrun simctl list devices booted to identify the intended emulator or simulator. Navigate to the state first. Android checks the focused package when supported. iOS requires macOS and manual or agent verification of the foreground app. If the helper fails, use an available trusted capture tool or log the reason. Never install dependencies silently. Record steps and version in the entry. captures.jsonl indexes helper images only.

For optional bounded sampling between saved edits or native verification, read references/verification.md in the installed skill. Use watch only on explicit request for a verified synthetic demo. On resuming the project, review unprocessed sample IDs against the log and catalog. Preserve unknown reasons and distinguish drafts from selected states.

## Recover a past project

Use only authorized history. Start with the final experience. Trace a single important flow through dated demos, PRs, commit diffs, design versions and feedback. Use read-only git log --follow and git show on relevant paths. Preserve uncommitted work. If safe, render a trusted historical version in isolation with demo data. Never reset the working tree. Label every asset original, re-rendered from revision, reconstructed illustration, or missing. Code establishes what changed. Confirm the reason separately. Record confidence and ask the designer about the biggest unexplained fork. If the old UI is lost, use a sourced text comparison. Leave invented history out.

## Draft and review

Read references/editor.md and references/review.md (or private editor-v4.md and review-v4.md) and apply the role-specific editing passes. For a critique, substantiate the main weakness with a line from the draft and write a concrete revision that stays within the evidence. For supplied notes without a local journal skip gallery commands and use only available evidence.

Read references/writing.md or the private writing-v4.md. Only during authorized tracking in a journal, run `node "$SKILL/scripts/assets.cjs" gallery` if available. Resolve warnings, look up the actual images for each flow and verify matching state, setup, chronology and usage rights. During tracking, record selections in baseline.md. For an editorial task keep selections in a separate private map. Choose original versus selected or shipped for the project, and interim pairs for decisions. Link the files in the draft with descriptive captions and alt text. Separate first prototypes from original live screens. Label mismatches, missing originals and reconstructions. Include research only when it adds insight. Clearly distinguish later comparisons from evidence used at the time.

Read the journal to identify the intended reader, problem, stakes, role, scope and release status. Select one to three decisions with actual tension, clear ownership and evidence. If project storage is requested and initialized, draft privately in .portfolio-journal/draft.md, preserving existing drafts. Lead with the user, stakes, role, status and strongest supported result. Use decision headings, paired captions, tradeoffs and a specific next test. Keep a private claim-to-source list with decision IDs and flag gaps. End with a check for unsupported causality, AI attribution, inaccessible visuals and disclosure risk. Never publish automatically.
