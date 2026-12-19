---
name: case-evidence-audit
description: Trace portfolio claims to project evidence, locate missing or conflicting records and recover support for design decisions without inventing history.
---

# Verify a case before relying on it

Read ../portfolio-journal/references/selection.md. This is a claim and asset review. For overall editorial quality use case-audit. Do not rewrite the full story, alter a record or start an interview unless requested.

## Review

1. State what is available, inspected, inaccessible and outside scope. With a draft inventory the material claims, captions and visuals. With notes alone start from the strongest decisions and what can safely be said. With existing screenshots only, report visible states and label unseen behavior, motivation and shipment unknown.
2. For journal sources follow ../portfolio-journal/references/collection.md. Optionally pipe the private collector output into `node "$CORE/scripts/evidence.cjs"`, with CORE the installed portfolio-journal directory. Keep both outputs private. Check repeated decision IDs, copied files, changed images, unreviewed records and unmatched comparison candidates. Inspect each candidate yourself. A matching hash only checks file integrity. A missing match may be legitimate. Without Node perform the same checks manually.
3. Break compound claims apart. Separate existence of the design, reason, author, implementation, release and impact. Trace each to the most direct source and counterevidence. An unverified draft is the claim under review. Its own repetition cannot corroborate it. Preserve later corrections and identify retrospective work. Do not infer intent from a diff or discarded status from an older timestamp.
4. For outcomes check task, cohort, denominator, timing, baseline, measurement method and concurrent changes. Keep different tasks and groups separate. For comparisons verify identity, state, scale, platform, date, source and permissions. An approved visual cannot establish causality. A verified claim may still be restricted.
5. Return a private ledger with claim or locator, source, verdict (supported, partial, contradicted or unverified), sharing limit, smallest safe wording and next check. Lead with blockers that change the story. Mark missing evidence that is merely nice to have. If nothing can substantiate a result, remove it and describe the visible change or proposed test.

## Recover without inventing

Search permitted records before asking. For lost alternatives, inspect existing captures, matched gallery entries or approved Figma exports. For changed files locate the original by recorded checksum. For chronology inspect authorized release notes or read-only version history. For ownership seek attributable design notes. Never overwrite an original, change a checksum to pass, expose sensitive data or count a reconstruction as historical proof.

Rank remaining actions by which would change the central claim. Give a specific source to check, the question it would settle and fallback wording if it fails. Respect earlier deferred questions and existing-only constraints. Stop when the available sources are exhausted. Report what was actually recovered separately from suggested work. Reassess whether the proposed headline or featured placement still holds.
