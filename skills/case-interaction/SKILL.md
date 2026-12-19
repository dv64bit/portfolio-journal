---
name: case-interaction
description: Build and verify interactive case-study assets, including animated comparisons, state walkthroughs and reversible product demonstrations within an existing portfolio.
---

# Build one interaction that explains a decision

Read ../portfolio-journal/references/visuals.md and ../portfolio-journal/references/render-checks.md. Inspect the actual host, source evidence, scope and nearby content. For review-only requests leave files unchanged. For a requested build deliver the working interaction and editable source in an authorized draft, or a self-contained preview if no destination exists. Never publish. Honor existing-only instructions.

## Choose the interaction

Write the reader's question and the thing they can discover by acting. If a still explains everything, recommend it. When an interactive asset is requested, use the simplest meaningful action. Prefer native controls and the site's current components. Keep the entire answer available without playing an animation.

- For two matched screenshots, let the reader switch between aligned states with one reference point. Preserve the same source size, text scale, focal area and captions. Offer a way back to both. Keep unmatched setups separate. Never morph or redraw evidence. Use assets/sequence.js when it fits a static site.
- For a walkthrough, show meaningful states and their triggers in order. Allow direct navigation, reversal and replay. Surface ownership, pending, error and recovery where supported. Distinguish a guided explanation from a live product. Do not present interpolated frames as missing historical screenshots.
- For a working prototype, model target identity, draft versus committed values, cancel, apply and recovery. Verify unaffected items as well as the selected one. Keep demo data disposable and local. Never connect live accounts, payments, writes or uploads.
- For a motion study specify the cause, moving element, destination and final meaning. Use short, interruptible transitions tied to the action. Keep text readable throughout. Never force scroll, autoplay a loop, or gate navigation on animation completion. Provide pause and replay for time-based media, a transcript for meaningful audio, and a static endpoint under reduced motion.

## Implement and verify

Use the destination grid and type. Scope CSS, events and live regions to the instance. Render readable fallback markup first. Reveal controls only after initialization. Keep focus visible and stable through state changes. Use real buttons, accurate pressed states and a single concise announcement where useful. Provide a non-drag route for every gesture. Avoid hover-only instructions. Label proposals and reconstructions next to the visual.

For the optional helper, wrap an ordered set of direct children marked data-pj-frame in a data-pj-sequence element. Give each frame a short unique data-pj-frame value for its button label. Supply a hidden direct child with data-pj-controls, role="group" and a descriptive aria-label. Load the script with defer or after the markup. It generates ordinary toggle buttons in source order. Add data-pj-all="Both" on the wrapper for a comparison that starts with both frames visible. Without it the first frame opens. Style controls, [aria-pressed=true], :focus-visible and [hidden] within the host. Preserve each frame's width in single mode. In a dynamically rendered app use the host's state and lifecycle instead or rerun the script after mounting.

Test the integrated page at phone and desktop sizes and the host breakpoints. Check ordinary and reduced motion, script failure, keyboard entry and exit, a rapid reversal, repeated initialization, nearby links and layout stability. Inspect an intermediate frame. Follow verification.md in the core references for the offline replay helper. Report tested states, remaining gaps, source IDs, permissions and a fallback. Distinguish a functional replay from a usability test.
