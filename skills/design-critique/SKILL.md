---
name: design-critique
description: Critique product interactions, ambiguous edit scope, competing designs and recovery behavior from screenshots, prototypes or a running flow.
---

# Critique the interaction

Identify the user's task, current state, entities affected, constraints and consequences of a wrong action. Separate observed UI, designer-provided behavior, predicted risk and your recommendation. Label concepts and shipped states accurately. Preserve the source. Use a safe local preview with disposable data for runtime checks. Never apply real changes or edit the project unless asked.

## Walk the same task through each alternative

1. Start from the same selection, viewport and navigation state. For every action trace visible target → intended action → actual or expected state → feedback → exit or recovery. Record what cannot be established from static material.
2. For multiple items, check zero, one, several identical, mixed values and crowded layouts. Separate browsing filters, selection and bulk actions. Verify active identity across tabs, zoom, resizing, additions and removal. Check what happens when two controls disagree, selection disappears or a partial update fails.
3. Check label collisions, occlusion, touch size, keyboard reach, focus return, accessible names and whether status depends on color or hover. Test the smallest supported layout if possible. Include cancel, undo, pending edits and irreversible actions where relevant.
4. Compare options on target certainty, discoverability, action cost, visual interference, accessibility and recovery. Give each its strongest case. Count activations only from a named starting point to the same endpoint. Report counts as estimates unless exercised. Do not infer speed or user preference from them.

Return a prioritized critique anchored to specific evidence, a proposed behavior for the highest-risk transition, its tradeoff and a fallback. State what would reverse the recommendation. Supply a realistic test task with observable success and failure signals. Keep designer decisions and proposed changes in separate records. Do not mark an alternative discarded unless the designer did so.
