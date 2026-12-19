---
name: case-assets
description: Produce and integrate case study visuals in context, including a single late insertion, matched screenshots, annotations, interactive demonstrations and accessible fallbacks.
---

# Produce the asset in context

Read ../portfolio-journal/references/visuals.md and any matching project handoff. Inspect the existing page, intended anchor, adjacent sections, actual media and relevant components. If direction is absent or stale, follow ../case-art-direction/SKILL.md for the affected slot only. Explicit user constraints win. Do not expand a single insertion into a redesign.

1. Define the question this visual must answer. Verify content, rights, provenance, supported claims and exact files before production. Choose the smallest useful intervention. If the request is for an actual asset, build it. Do not stop at suggestions. If missing a required source, produce a truthful text equivalent or specify the gap. Never fabricate original states, metrics or user actions.
2. Reuse the host component and styling. Prefer HTML/CSS/SVG for UI structure and callouts, original captures for product evidence, and approved artwork for illustration. Avoid screenshot recreation when originals exist. Preserve originals, aspect ratios, legibility, data, state and caption context. Keep labels, evidence and explanatory layers separable.
3. Choose the method below and implement in the target stack. When no destination is given, supply a self-contained preview and editable sources. Integrate only into authorized drafts or a safe working copy. Do not modify unrelated files or publish. For updates replace the existing slot using a stable key. Repeating an insertion must not add a second copy.
4. Record derivative lineage per visuals.md. Verify in context at phone and desktop widths. Check neighboring content, source resolution, keyboard use, no-script behavior and layout stability. Fix defects and recheck. Report remaining gaps, changed files and where to review. Use the visual QA workflow when available.

## Method selection

- Comparison. Put the same task and state at the same effective scale. Show a shared reference point. Use columns only if details remain readable, otherwise stack in narrative order. Offer full size when needed. Explain any mismatch, including different fixtures or crops. Provide conclusions in text outside the image.
- Annotation. Position callouts relative to the visible source rectangle. Keep them off critical UI. On phones move copy to a numbered key below the asset. Test the crop at each breakpoint and avoid duplicating accessible names.
- Sequence. Preserve action, transition and consequence with short captions. Use stills and an ordered text path when motion adds no information. Label missing steps. Never infer an intermediate screen from a final image alone.
- Prototype. Scope styles, use real controls and stable focus, and implement actual state changes. No live purchases, uploads or external writes. Provide an equivalent static sequence or summary by default, showing controls only when functional. For existing embeds retain a readable alternative outside them. Respect reduced motion. Avoid inert controls or oversized fallback space.
- Diagram or metric. Prefer semantic text, SVG or tables for verifiable relationships. Include source, units, context and limitations. Skip a chart if it overstates the evidence.

For motion or complex prototypes define the start, trigger, intermediate feedback, commit, cancellation, recovery and static equivalent. Show the affected object and the unaffected context together. Use motion only to explain a change. Restore focus after a rerender, guard against losing a draft on a context switch and keep fallback content visible until initialization succeeds. Derive replay steps using ../portfolio-journal/references/verification.md.
