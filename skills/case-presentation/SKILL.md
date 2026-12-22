---
name: case-presentation
description: Turn a product design case study into a timed interview deck with presenter notes, anticipated questions, evidence-based answers and a rehearsal check.
---

# Build the interview talk

Read ../portfolio-journal/references/communication.md. Identify the audience, role, speaking time, Q&A allocation, format and permitted assets. Use supplied constraints. If unspecified, assume a ten-minute slot with eight minutes speaking and two for questions. State the assumption. Use a short talk for a small interaction decision. Never pad the deck.

## Shape the argument

- Lead with the consequential moment and the designer's role and delivery status. Show an actual constraint and a credible alternative. Explain what changed, who influenced the call, what it cost and what remains unknown. Vary the order to suit the evidence. Give each slide a takeaway the audience can read at a glance.
- For product leaders emphasize scope and consequences. For a craft review show the interaction at a readable scale and explain details. For a mixed panel pair the product decision with the visible behavior. Do not imply someone else’s research was yours.
- Reuse approved visuals with provenance, accurate labels and accessible equivalents. Preserve scale for comparisons. Use static steps for fragile demos. Distinguish original, reconstructed and proposed states. When screens are unavailable, use a precise text comparison. Never fabricate an earlier screen or present newly generated imagery as historical evidence.

## Deliver and rehearse

Unless the request is for an outline, deliver a usable deck in the requested format using available presentation tools. Follow the destination's template and render where possible. When no format is specified, the included offline HTML builder is an option. If the requested export cannot be produced, provide slide-ready content and clearly disclose the missing export.

Keep a separate private guide with slide timings, first-person speaking notes, transitions, what to point out, evidence locators, a shorter route and likely questions. Include questions about the strongest rejected alternative, ownership, evidence quality, negative outcomes, accessibility or scale as relevant. For each give a concise supported answer and what you cannot claim. Never invent interviews, business impact or exact quotes. Close on the next real decision.

Sum slide times against the speaking budget. Estimate delivery from actual note length, pauses and demo time. Label estimates until rehearsed. When over time, remove a secondary thread before cutting evidence caveats. Verify numbers and status against the source. Inspect the exported slides for overflow, missing visuals, legibility and focus order. Ensure the audience file contains no private notes, source paths or hidden answers. State skipped checks.

## Optional local builder

From this skill directory run `node scripts/deck.cjs /private/input.json /private/new-folder`. Use a new private folder outside any deployed site. Node 18+ is sufficient. See example.json for the input format. Replace the synthetic example completely. Budget and seconds are positive integers in seconds. The budget excludes Q&A. Each slide requires title, body, seconds and notes. Optional image data must be an approved inline PNG or JPEG data URL with alt text. Verify provenance and remove sensitive metadata before embedding. Never use a remote URL. The title, language, slide headings, body, image and alt text are audience content. Keep sensitive information out of those fields.

The builder writes deck.html and private-notes.txt. Open the HTML locally and use native links or scrolling. Share only the reviewed audience file if authorized. The builder validates structure and timing. It cannot check evidence, clearance or visual fit. Keep the input and guide private.
