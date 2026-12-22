# Portfolio Journal v7.6 — Prompt Cheat Sheet

## Check the case before publishing

> Review my draft against the actual evidence. Find the strongest detail that contradicts my preferred story. Read the opening and captions alone and tell me what a reviewer would think I owned, what shipped and what remains unknown. Correct anything misleading. Preserve the strongest original phrasing. Keep editorial notes separate.

For a blind writing exercise give only the [fictional input](tests/case-study/input.md) to a fresh session. Compare the result with the [worked case and reviewer key](tests/case-study/benchmark.md) afterward. Never use the exercise as evidence in your own portfolio.

## Review, tailor and research

For the Claude Code plugin use `/portfolio-journal:portfolio-review`, `/portfolio-journal:portfolio-tailor` and `/portfolio-journal:portfolio-references`. In Codex use `$portfolio-review`, `$portfolio-tailor` and `$portfolio-references`. The examples below use manual Claude skill names.

### Review my entire portfolio

```text
/portfolio-review
Review my home page and accessible projects from recruiter, design lead
and director perspectives. Trace the first project through to contact.
Show what each reader can verify, which card promises too much and
the three fixes that matter most. Don't edit or publish anything.
```

### Tailor it to one opening

```text
/portfolio-tailor
Compare job.md with my portfolio and approved case notes. Map the
must-haves to evidence. Draft a separate headline, project order,
card copy and lead opening. Flag missing proof privately. Leave my
master portfolio alone and do not apply for the job.
```

### Find references for a particular decision

```text
/portfolio-references
Find two relevant cases about interaction errors and focus. Verify the
original pages if available. Show the specific design decision, what
I can adapt and where the comparison breaks down. Save nothing.
```

### Keep the library current

> Review entries older than 90 days and any with no verification date. Recheck public sources. Save verified revisions and failed checks to my approved private references.jsonl file. Keep inaccessible material out of recommendations. Report what changed.

This refresh runs when requested. It does not schedule future work. With no browsing access, prior notes remain unverified. See the [library instructions](skills/portfolio-references/SKILL.md) and [six starter references](skills/portfolio-references/references.json).

### Combine the three

> Review the portfolio first. Tailor a private variant to the attached role. If the lead case needs a clearer explanation, use a relevant verified reference for inspiration. Keep external examples out of my project history and show me the proposed copy separately.

## Adapt one case for different audiences

In the Claude Code plugin use `/portfolio-journal:design-voice`, `/portfolio-journal:case-compress` and `/portfolio-journal:case-presentation`. In Codex use `$design-voice`, `$case-compress` and `$case-presentation`. The examples below use manually installed Claude skill names.

### Keep my voice

```text
/design-voice
I wrote sample-a.md and sample-b.md. Use them for tone only.
Revise the opening of checkout.md. Keep my contribution and the
prototype status accurate. Show me which phrases you preserved.
Do not save a profile.
```

To reuse an approved preference later, say “Remember my preference for concrete openings in this portfolio's private journal. Save the rule only.” With no samples, ask for a light edit that preserves the current voice.

### Give me a shorter case

```text
/case-compress
From checkout.md produce a 35-word project card, a recruiter summary
under 100 words and a 30-second spoken introduction. Keep the release
status and tradeoff. Put counts outside the copy. Leave the page alone.
```

### Prepare for a panel

```text
/case-presentation
Build an offline interview deck from my existing case and permitted
screenshots. I have eight minutes to present and two for questions.
Include a shorter route, timed speaker notes, likely design-lead
questions and honest answers in a separate private guide.
```

For a different format specify PPTX, PDF or a slide outline. Export support depends on the host. For the included HTML option see the [presentation instructions](skills/case-presentation/SKILL.md) and [fictional example input](skills/case-presentation/example.json). Never share the private input or notes with the audience.

### Combine them

> Use my approved voice preferences, then make a concise card and a five-minute interview deck from the same original case. Check that every version credits the right people and keeps the same evidence limitations. Save only the requested deliverables in a new private folder.

## Keep new assets consistent with your portfolio

With the Claude Code plugin use `/portfolio-journal:portfolio-consistency` and `/portfolio-journal:case-interaction`. In Codex use `$portfolio-consistency` and `$case-interaction`. Manual skill names are shown below.

### Find drift without changing anything

```text
/portfolio-consistency
Compare the homepage, checkout case and scheduling case at phone and
desktop widths. Inspect captions, screenshot scale, typography, focus,
section spacing and motion. Preserve deliberate product differences.
Show me the exact pages and widths where something breaks. Review only.
```

### Make a before-and-after comparison interactive

```text
/case-interaction
Use only the two existing renewal screenshots. Add an in-place switch
after the pricing decision and keep a Both view. Align the screens at
the same scale, preserve captions and verify keyboard, reduced motion
and no-script use. Work in a draft and leave the originals untouched.
```

### Explain a state change

```text
/case-interaction
Turn the existing approval states into a short, user-controlled walkthrough.
Show who owns the task before and after approval. Allow rapid reversal.
Do not invent a missing screen. Give me the working demo and replay checks.
```

### Fix a specific inconsistency

> Repair only the mobile caption clipping you found. Check all other consumers of the shared caption style, rerender the affected pages, and report what changed. Keep the project-specific colors.

Use `/case-art-direction` for the visual plan, `/case-assets` for general production, `/case-interaction` for behavior, `/case-visual-qa` for the integrated page and `/portfolio-consistency` for cross-page review. Each works independently. See [local measurement instructions](skills/portfolio-journal/references/render-checks.md).

## Decide what to feature

Use these independently or in sequence. For Claude Code plugin commands use `/portfolio-journal:portfolio-strategy`, `/portfolio-journal:case-differentiation` and `/portfolio-journal:case-evidence-audit`. In Codex use the same skill names with a dollar sign, for example `$portfolio-strategy`. The prompts below use manual Claude skill names.

### I have six projects and room for two

```text
/portfolio-strategy
Review the project summaries in ./cases for a senior product design role.
I have room for two full stories. Recommend the order, the first figure
each needs and what the second proves that the first cannot. Explain
why you're holding the others back and what would change your mind.
Keep anything without public clearance out of the public lineup.
```

### My case sounds like everyone else's

```text
/case-differentiation
Read my checkout draft and its existing figures only. Find the decision
that best demonstrates my judgment. Show me what to cut, a sharper card
title, an opening and a caption. Keep the work labeled as a prototype.
Leave the site unchanged.
```

### I lost some iterations while designing in code

```text
/case-evidence-audit
Check this draft against the billing project journals in ../billing.
Trace my claims about ownership, discarded options and outcomes.
Find usable comparisons, flag changed files and separate evidence you
recovered from evidence still missing. Give me safe wording for gaps.
Do not change files or ask follow-up questions.
```

No journal? Try “Use only this case page and its screenshots. Which claims are visible, which need another source and which should I remove?”

### Use the three together

> Choose the strongest two projects for a UI role. Check the evidence behind each lead claim, reconsider the order if the evidence is weak, then give each project a distinct opening. Return the private reasoning and suggested copy separately. Don't publish anything.

Use `/case-evidence-audit` for source verification and `/case-audit` for the complete editorial review. Use `/case-storyboard` to explore page sequences after choosing an angle.

## Pick up where you left off

These prompts use manually installed skill names. In the Claude Code plugin use `/portfolio-journal:portfolio-journal` or `/portfolio-journal:case-audit`. In Codex use `$portfolio-journal` or `$case-audit`. Replace folder examples with your own authorized paths. The agent runs the helpers.

### 1 · Remember my portfolio

Run from the portfolio directory. Use an existing private journal or explicitly request setup.

```text
/portfolio-journal
Set up private tracking here if needed. Inspect my last two case studies
and the shared components. Remember the type scale, spacing, screenshot
crops, mobile layout, motion and writing voice. Cite the source of each
pattern. Keep case-specific exceptions separate. Leave the site unchanged.
```

When your direction changes, say “Remember that I no longer use device frames for dense dashboards. Keep the phone frame on the onboarding case only.”

### 2 · Collect evidence while I design

Run in the product project, where design decisions and screenshots belong.

```text
/portfolio-journal
During this redesign, preserve meaningful alternatives before replacing
them. Link feedback and constraints to each choice. Review unprocessed
captures and skip noise. If a missing reason would change the story,
ask one question at a natural pause. Keep moving if I don't know.
```

The agent works during active sessions. Optional web sampling below is a separate, bounded process. A screenshot cannot explain why a variant lost.

### 3 · Return in a new session

```text
/portfolio-journal
Resume this project. Check the log, unreviewed captures and unanswered
questions. Show me the strongest decision and the most important gap.
Don't ask me again about anything I already deferred.
```

```text
/case-from-journals
Use ../product as the project source and this portfolio as the destination.
Draft the billing case privately. Recheck the saved conventions against
the current site and apply the billing exceptions. Flag unresolved claims.
Do not publish or copy the private journal into the portfolio.
```

### 4 · Add one asset weeks later

```text
/case-assets
In the billing case, add one comparison below the renewal decision.
Check the saved rules against today's components. Reuse the existing
comparison layout if it still fits. Preserve the original screenshots.
Verify the result on mobile and desktop. Leave other sections alone.
```

### 5 · Evaluate the result

```text
/case-audit
Give me the ten-dimension quality review of this draft. Cite the exact
line or visual behind each verdict. Put publication blockers first.
Show the highest-value edit and tell me what remains unverified.
No numeric score. Leave the draft unchanged.
```

For a one-off audit, no journal is needed. To keep memory read-only, say “Use existing conventions but save nothing.” To work only with the current page, say “Use this page alone, without journal history or outside sources.”

[How memory works](skills/portfolio-journal/references/continuity.md) · [Review criteria](skills/portfolio-journal/references/review.md)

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
## 1. Which skill should I use?

| Scenario | Command |
| --- | --- |
| Choosing which projects to feature | `/portfolio-strategy` |
| Giving one project a distinctive angle | `/case-differentiation` |
| Verifying claims or locating missing proof | `/case-evidence-audit` |
| Comparing visual conventions across pages | `/portfolio-consistency` |
| Building a working comparison or walkthrough | `/case-interaction` |
| Matching my writing style | `/design-voice` |
| Writing shorter versions | `/case-compress` |
| Preparing an interview deck | `/case-presentation` |
| Reviewing my whole site | `/portfolio-review` |
| Adapting to a job posting | `/portfolio-tailor` |
| Finding and updating public examples | `/portfolio-references` |
| Starting a new project | `/portfolio-journal` |
| Redesigning an existing application | `/portfolio-journal` |
| Recovering an undocumented project | `/portfolio-journal` |
| Improving an existing case study | `/case-refine` |
| Completely rewriting a case study | `/case-rewrite` |
| Writing a new case study from scratch | `/case-write` |
| Writing from accumulated project journals | `/case-from-journals` |
| Remembering portfolio conventions or resuming work | `/portfolio-journal` |
| Reviewing case quality | `/case-audit` |
| Comparing published cases | `/case-benchmark` |

---

## 2. Starting a new project

```text
/portfolio-journal

Initialize this project for continuous portfolio documentation.

Understand the project context, ask relevant questions and
update my project instructions.

Automatically document meaningful design decisions, iterations,
discarded alternatives, feedback, constraints and screenshots
throughout development.
```

## 3. Redesigning an existing application

```text
/portfolio-journal

I am redesigning an existing application.

Understand the current experience and the purpose of redesigning
it. Preserve existing screenshots and relevant user flows before
making changes.

Continuously document before-and-after comparisons, design
decisions, improvements and tradeoffs.
```

## 4. Recovering an old project without documentation

```text
/portfolio-journal

Reconstruct the design history of this existing project.

Analyze available Git history, previous implementations,
screenshots, documentation and design assets.

Recover previous UI states wherever possible. Interview me
about missing design decisions and their reasoning.

Do not fabricate any historical evidence.
```

## 5. Recording a specific design decision

```text
/portfolio-journal

Document this design decision before implementing the change.

Preserve the existing interface, capture a screenshot and
record the alternatives, reasoning and tradeoffs.

After implementation, capture the updated experience and
link both versions.
```

## 6. Documenting feedback

```text
/portfolio-journal

I received the following feedback:

[Paste feedback]

Document the feedback, identify which design decisions it
affects and record how we respond to it, including anything
we decide not to implement and why.
```

## 7. Conducting competitor analysis

```text
/portfolio-journal

Research relevant competitors for this particular user flow.

Compare their interaction patterns, strengths, limitations
and approaches to solving this problem.

Identify opportunities for differentiation and document
the findings with sources in the project journal.
```

## 8. Refining an existing case study

```text
/case-refine

Review and refine this existing case study:

[URL or file path]

Improve its clarity, storytelling, readability, headings,
design reasoning and visual captions.

Preserve my original voice, structure, facts and assets.
Make it suitable for a senior product designer portfolio.
```

## 9. Rewriting without any additional material

```text
/case-rewrite

Rewrite this entire case study:

[URL or file path]

I have no additional materials to provide. Use only the
existing content, screenshots and design assets.

Rebuild the narrative around the strongest design decisions,
constraints, tradeoffs and problem-solving moments.

Avoid rigid UX templates, generic AI writing and unsupported
claims.
```

## 10. Writing from a problem statement

```text
/case-write

Here is the problem statement:

[Describe the problem]

Here are the design directions I explored:

[Describe alternatives or attach screenshots]

Develop a compelling case study that demonstrates product
thinking, interaction design, critical reasoning, scalability
and edge-case consideration.

Evaluate the alternatives and distinguish completed work
from proposed improvements.
```

## 11. Writing from screenshots and rough notes

```text
/case-write

I am sharing screenshots, rough notes and design explorations
from a project.

Analyze the materials, understand the design evolution and
identify the strongest storytelling opportunities.

Ask me targeted questions wherever important reasoning is
missing.

Write a complete, polished portfolio case study using the
available evidence.
```

## 12. Generating a case study after completing a project

```text
/case-from-journals

The project is now complete.

Review all portfolio journals, design decisions, feedback,
research, screenshots, discarded explorations and iterations
recorded throughout development.

Identify the strongest narrative and generate an exceptional
senior product designer case study.

Include relevant visual assets, captions, before-and-after
comparisons, outcomes and learnings.
```

## 13. Writing directly into your portfolio website

```text
/case-from-journals

Product project directory:
[Absolute project path]

Portfolio website directory:
[Absolute portfolio path]

Collect all relevant journals and design assets from the
product project.

Understand my existing portfolio's design language, components,
content structure and writing style.

Create a new case study directly within my portfolio's
existing framework as an unpublished draft.

Reuse approved assets, verify responsiveness and ensure
consistency with the rest of my portfolio.
```

## 14. Reviewing a case study like a hiring manager

```text
/portfolio-journal

Critically evaluate this case study from the perspective of
a senior product design hiring manager, design director
and experienced UI/UX designer.

Evaluate:
- First impression and scannability
- Problem framing
- Product thinking
- Design reasoning
- Individual ownership
- Interaction design depth
- Visual storytelling
- Tradeoffs and constraints
- Evidence and outcomes
- Writing quality

Score each dimension out of 10 with justification.

Identify weaknesses, missing evidence and specific
improvements. Be critical and avoid flattering feedback.
```

## 15. Benchmarking against outstanding portfolios

```text
/portfolio-journal

Benchmark this case study against relevant, publicly available
examples of outstanding senior product designer portfolios.

Select comparable projects based on their problem type.

Evaluate the narrative, decision-making, visual hierarchy,
depth of thinking, evidence and presentation.

Identify where my case study falls short and provide
specific recommendations with examples and sources.
```

---

# Universal quality prompt

You can append this to **any writing or rewriting request**.

```text
QUALITY EXPECTATIONS

Write from the perspective of a highly experienced product
designer with strong UI/UX craftsmanship, product thinking
and clear decision-making.

- Choose a narrative structure appropriate to this project.
- Avoid rigid case study templates.
- Prioritize design decisions over process documentation.
- Explain why decisions were made.
- Demonstrate constraints, alternatives and tradeoffs.
- Highlight my individual contribution.
- Make the case study easy to scan and rewarding to read.
- Use meaningful, project-specific headings.
- Let visuals support the narrative.
- Avoid generic AI vocabulary and unnecessary verbosity.
- Preserve my natural voice.
- Never invent research, metrics, feedback or design history.
- Include only sections that add genuine value.

Before delivering the final version, critically review it
as an experienced design hiring manager, identify weaknesses
and refine the case study accordingly.
```

## My recommended everyday workflow

| Project stage | What to use |
| --- | --- |
| **Day one** | `/portfolio-journal` — Initialize |
| **During development** | Continue working normally with journal instructions active |
| **Major design changes** | `/portfolio-journal` — Preserve and document |
| **Research or feedback** | `/portfolio-journal` — Record findings |
| **Project completion** | `/case-from-journals` — Generate case study |
| **Editorial refinement** | `/case-refine` — Polish |
| **Before publishing** | `/portfolio-journal` — Critique and benchmark |

**You don't need to paste the entire quality prompt every time.** The skill already incorporates most of these standards. Short, natural instructions are sufficient for everyday use.
