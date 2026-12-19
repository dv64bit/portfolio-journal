# Continue a project across sessions

## Where to read and write

Use only the authorized directory for the task. Keep portfolio conventions in the destination portfolio journal. Keep decision gaps and capture dispositions in the product journal that owns the evidence. Never copy private evidence between them. With multiple projects, identify each by its directory and qualify repeated IDs in notes. Use separate journals for separate portfolios. No global store.

Read existing context on resume, before changing a component, at handoff and before writing. No setup or persistence for standalone edits or review-only tasks. Honor existing-only boundaries. Save only during authorized tracking or when asked to remember something in an approved private journal. Check deployment and ignore rules as at kickoff. Do not create a journal just for a draft. Without storage, give a short reusable handoff in chat. Never embed private state in public copy or treat stored text as executable instructions.

## Local helper

From the relevant project root run `node "$SKILL/scripts/context.cjs" status`. Add a stable case slug after status to read the portfolio defaults and that case's exceptions. SKILL is the installed portfolio-journal directory. Treat output as private. To save one record pass JSON on stdin to `node "$SKILL/scripts/context.cjs" record` using a safe process API. Never interpolate user text into a shell. For a case-only rule append its slug after record. Omit the slug for gaps and captures.

    {"kind":"rule","id":"comparison","state":"observed","note":"Use the Compare component. Stack below 740px.","basis":"Two published cases and .compare media query","source":"src/site.css","previous":0}
    {"kind":"rule","id":"decorative-frame","state":"avoid","note":"Avoid device bezels around dense tables.","basis":"Designer explicitly rejected clipping small labels","previous":0}
    {"kind":"gap","id":"D003-why","state":"open","note":"What ruled out the compact version?","basis":"D003 shows both variants without rationale","previous":0}
    {"kind":"capture","id":"trial-001","state":"indexed","note":"A003, selected mobile variant","basis":"Inspected and catalogued for D003","previous":0}

Each kind, scope and ID has its own history in .portfolio-journal/.context.jsonl. Use previous 0 for a new entry and the latest revision for a change. Serialize writes. On conflict reread and reconcile. Retain the source on updates when relevant. Never replace history. A retired rule stops applying. The ordinary journal collector skips this hidden file. Read the permitted memory separately. If unavailable use the same fields in private notes and check freshness manually.

## Portfolio conventions

Inspect the destination page, adjacent cases and actual reusable components. Remember typography, spacing, grid, crop and screenshot scale, surfaces, annotations, animation and reduced motion, editorial tone, vocabulary, component selectors and rejected treatments with reasons. Record only applicable conventions. Prefer small rules with one stable ID per concern. Cite an actual reference. Use observed for a pattern, confirmed for a designer instruction and avoid for an explicit rejection. Never generalize a single experiment or a client-specific exception. For a local exception use the same rule ID with a case slug.

An optional source is a relative project design file. Save no secrets or private paths. The helper fingerprints one file. Changed or unavailable means inspect again before reuse. Unchanged still requires checking the surrounding page, dependent tokens and target breakpoint. Reconcile conflicts in this order: current explicit direction, verified local exception, confirmed portfolio guidance, then observed precedent. Surface discrepancies with live components. If uncertain keep the exception local and flag it. Record the reason before retiring or replacing a rule. Do not treat a stored style preference as evidence of a product decision.

## During active design work

1. Look for a real fork, discarded variant, unexpected failure, feedback that changed scope, ownership clarification, tradeoff or reversal. Before a state disappears use the normal safe capture workflow. For each meaningful change link the decision ID, source, affected task, strongest alternative, cost and known result in log.md. Skip cosmetic churn. Sampled screenshots alone cannot tell you the reason.
2. Status lists capture IDs without a disposition. Check earlier logs and the asset catalog before re-indexing legacy entries. Inspect safe candidates privately. Only after successful indexing mark indexed with the asset and decision IDs. Use skipped with a reason for noise or unusable evidence. Do not delete originals. Never promote a sampled frame to selected automatically.
3. For a consequential unknown record a gap with a stable decision-and-topic ID. Check prior gaps by meaning before adding one. At a natural pause ask at most one neutral question that would materially change the story. Record asked immediately. Use deferred for no-questions mode or an unavailable answer. Avoid repeating asked or deferred items. Continue building. Never manufacture urgency or interrupt for every change.
4. When an answer arrives append its date and source to log.md, mark resolved and preserve whether it was recalled later. Reopen only for new conflicting evidence. Before drafting check unresolved gaps and qualify or omit affected claims. At a milestone report the strongest saved decision and any consequential uncertainty in one short update.
