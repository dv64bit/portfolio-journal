---
name: portfolio-consistency
description: Audit visual and editorial consistency across portfolio pages, identify component drift, protect deliberate case exceptions and repair scoped inconsistencies on request.
---

# Compare the portfolio as a set

Read ../portfolio-journal/references/visuals.md and the continuity guidance it references. Default to a private review. Honor existing-only scope. Never publish, initialize tracking, edit a site or persist preferences for a review-only request.

## Establish the reference

Identify the intended reader, destination, template families, current branch and authorized pages. Inspect the index, a representative case and an outlier when available. Include the requested late insertion and its neighbors. With one page compare repeated components and flag portfolio-wide conclusions as provisional. Check current shared source, tokens, typography and recorded exceptions. A repeated accident is weak evidence of intent.

Build a role map from reader-facing purpose to the real selector or component on each page. Separate common navigation, index cards, narrative typography, captions, visual containers and interactive controls from the product UI inside each asset. Keep original product styling intact. Track source, expected behavior, allowed variant, measured value and confidence. Compare editorial voice, status labels, ownership, terminology and accessibility conventions as well as appearance.

## Inspect the differences

Use the existing preview harness. For trusted offline HTML copies, see ../portfolio-journal/references/render-checks.md for a local comparison helper. Compare the same roles at the same width, theme, zoom and font availability. Check both sides of each actual breakpoint, narrow phones and wide layouts. Include long labels, empty states and motion preferences. Never send private work to external validators.

- Inspect type scale, line measure, grid alignment, vertical rhythm, gutters, corners, contrast, focus, caption association, screenshot scale and cropping. Look for clipped or duplicated controls after rerenders.
- Classify each difference as intentional, confirmed drift or unresolved. Different product palettes and content-driven heights can be intentional. Name the evidence that would resolve uncertainty. Avoid enforcing identical values just because a tool flagged them.
- Prioritize misleading comparisons, hidden content, inaccessible actions and loss of navigation before polish. For each actionable finding cite page, role, width, observed and expected behavior, consequence and smallest fix. Include one deliberate difference to preserve when present.

## Repair only when requested

Check all consumers before changing a shared token. Use the narrowest appropriate component or override. Preserve the site's existing API, product evidence and unrelated styles. Rerender changed and unaffected pages, compare the same roles and test keyboard, reduced motion and static behavior for touched interactions. Repeat the insertion or mount to check idempotence. Report regressions and untested contexts. Only update authorized memory after verifying the rule, with a specific scope and source. For single-page rendering defects use case-visual-qa.
