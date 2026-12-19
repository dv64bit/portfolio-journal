---
name: case-visual-qa
description: Review a rendered portfolio case study for visual fidelity, responsive layout and interaction accessibility. Repair and retest when requested.
---

# Inspect the integrated page

Read ../portfolio-journal/references/visuals.md. Default to review only. In repair mode preserve originals, work in a draft or authorized checkout, and limit changes to demonstrated problems. Do not publish.

## Establish a baseline

Identify the case, revision, expected user task, intended viewport, actual breakpoints, public exposure, reference direction and recently changed slots. Use the project's existing browser harness or available preview. Inspect rendered screenshots, not just source. Never transmit private materials to remote validators. If no render is possible, label the findings static and leave runtime behavior unverified.

## Inspect in context

1. Skim headings and visuals at normal scale. Is the critical state readable without explanation? Compare with the neighboring sections and another representative case. Flag weak hierarchy, repetitive decoration, missing evidence or captions that promise more than the visuals show.
2. At 320, 390, 768 and 1440 CSS pixels and around actual breakpoints, inspect full-page and local captures. Check body and nested overflow including hidden clipping, overlaps, screen order, crop, aspect ratio, image resolution, small text and unequal effective scale of matched frames. Test doubled text and long labels. Compare after fonts and media load. Check for broken media, empty space and unexpected movement. Do not claim performance metrics without traces.
3. Perform the intended task with pointer and keyboard. Check focus visibility, order, return and exit, accurate names, meaningful alternatives, contrast, state changes and error recovery. Check no-script or blocked embeds and reduced motion. Treat automated checks as partial. Never certify accessibility from these alone.
4. For each defect give severity, slot, trigger, observed versus expected behavior, evidence, consequence and smallest fix. Prioritize hidden or misleading evidence, private disclosures and blocked actions ahead of polish. Distinguish measured failures from taste.

## Repair loop

When requested, implement the smallest scoped repair, preserve established components and rerun the failed path plus neighboring layouts. Compare before and after at the same dimensions. Reopen any finding that persists. Provide a concise verdict with remaining risks and skipped environments. Save a private review only as directed in the shared handoff.

For self-contained interactive drafts read ../portfolio-journal/references/verification.md and use the offline demo runner when available. Preserve a replayable check for each repaired failure in an authorized private location. Report skipped modes explicitly.
