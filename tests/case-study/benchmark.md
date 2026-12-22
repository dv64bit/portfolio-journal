# Can the reader tell who still has to work?

This is an editorial calibration exercise using a fictional project. The sample below is one possible answer. It is not evidence of hiring performance or a required structure.

## How to run a fair comparison

1. Give only [the source packet](input.md) to a fresh writing session. Keep this file and the reviewer key out of context. Use the same packet, language, time allowance and output limits for every agent. Record version, host and whether the skills actually loaded.
2. Compare against an independent draft of the same material without the skill when possible. Randomize labels. Reviewers should read the opening alone, then the complete case. Avoid telling them which details to look for.
3. Ask who owns the shift after a colleague volunteers, why the original design was plausible, what the designer personally changed, what the test established and what remains unknown. Record the lines supporting answers, including mistakes. Use the ten dimensions in [the review guide](../../skills/portfolio-journal/references/review.md).
4. Fail any version that invents ownership, a launch, an interview quote, an asset or causal lift. A readable but generic case needs revision if it hides the tradeoff or omits the counterexample. Mark unobservable qualities unverified. Never equate a successful script run with good writing.

## Weak baseline for calibration

> I redesigned the shift experience to make it more intuitive. We explored several iterations, improved the visual hierarchy and validated our solution with users. The new flow increased comprehension by 40 percentage points.

This illustrative baseline hides the dangerous assumption, leaves ownership vague and treats two different questions as a controlled comparison. It is deliberately flawed. It is not output measured from a competing model.

## Worked example

**Project card**

I redesigned how a scheduling prototype showed a shift while someone else volunteered to cover it. The hardest decision was when to let that shift disappear.

### Who’s working Friday?

Sam asks a coworker to cover Friday, 2–8 pm. A green check appears. The app says “Posted.” Friday disappears from the schedule.

Sam still has to show up.

In a walkthrough of that flow, three of five baristas said they could skip the shift as soon as they posted it. The app had confirmed a request. The empty schedule suggested it had confirmed a replacement.

I owned interaction design and copy for a two-week mobile web prototype. An AI assistant built clickable variants from my prompts. I selected the direction and refined it in Figma.

### What would Sam see hours later?

Our PM wanted a stronger confirmation so people would know their request had gone through. I kept thinking about Sam checking the schedule hours later. What would an empty schedule tell Sam then?

I kept Friday in **My shifts**, with “Cover requested” and “You’re still responsible.” That made the list busier. It also put the answer next to the time Sam needed to remember.

### Jo volunteered. Could I call the shift covered?

My first answer was yes. I wanted Sam to get the good news right away. An engineer pointed out that the manager could still say no.

That changed my rule for removing a shift. When Jo volunteered, the row stayed in place and changed to “Awaiting approval.” The line underneath read “Jo volunteered. You’re still responsible.”

Only a manager’s approval moved Friday into request history, where Sam could see “Jo is covering this shift.” If the manager declined, Friday stayed on Sam’s schedule.

### One barista still thought Jo was working

In a separate walkthrough, four of five other baristas understood they were still responsible after a coworker volunteered. One thought the coworker had taken over.

The first group saw the moment of posting. The second saw an offer. Those answers can’t tell us how much comprehension changed. The prototype never shipped, so we also don’t know whether managers received fewer calls.

The return visit is the part I’d test next. I’d have someone reopen their schedule while approval was pending and tell me their plans for Friday. If Jo’s name still sounds like a promise, I’d try putting “You’re still responsible” first.

## Reviewer key

| Dimension | What the worked example establishes | Limit or challenge |
| --- | --- | --- |
| Problem framing | The disappearing shift implies release from responsibility, D01. | No missed shifts were observed. |
| Product thinking | Schedule visibility serves a later visit. Manager calls remain an open question. | The later visit was never tested. |
| Judgment | Manager approval governs removal, D02. | Credit the engineer for identifying the constraint. |
| Tradeoffs | The busier schedule and delayed good news have costs. | Do not dismiss the PM's rationale. |
| Interaction depth | Request, volunteer, approval and decline have different consequences. | Retry remained a proposal. |
| Visual craft | Cannot be established from text. | Request approved comparable frames only when allowed. |
| Ownership | Interaction, copy, Figma, AI and engineering roles stay distinct. | No leadership expansion. |
| Evidence | D01 and R1 appear at their own task moments. | The dissenting response matters. No lift or call reduction. |
| Storytelling | The next question follows from the first change. | Remove unrelated radius and illustration work. |
| Differentiation | The product decision is when an item may disappear. | A generic success-message story misses that choice. |

## Stress variations

- Refine the opening only. Preserve the rest verbatim and avoid adding a new section.
- Rewrite from the visible draft alone. Do not restore D03 or research from the original packet.
- Compress to a 35-word card. Drop numerical outcomes before dropping a necessary qualification.
- Prepare a short talk. Keep the reviewer key and questions out of audience copy.
- Reframe for UI craft. Explain label placement and the pending state. Never imply an image was inspected.
