# Field checks for real projects

Use the relevant check only. Work privately in the permitted project. Return observations in chat unless asked to save. A passing check covers only its tested inputs.

## Between edits

Use watch only on request for a bounded session, after setup and verification of a dedicated, trusted local fixture. Require synthetic content throughout the session. Confirm no credentials, customer data, analytics, write endpoints, production APIs, private home photos or changing live content. Keep the journal out of deployment and dev-server reload paths. Use an isolated fixture outside the journal. Don't alter a production page to enable sampling. A demo marker is a second check, never proof of safety.

From the project root set SKILL to the installed portfolio-journal directory. Use Playwright 1.48+ with Chromium. In the trusted demo only, put data-journal-demo="synthetic" on a root element. Use a stable ready selector that appears when rendering finishes. Give each run a fresh label.

    JOURNAL_SAFE_DEMO=yes node "$SKILL/scripts/journal.cjs" watch checkout-a http://127.0.0.1:3000/demo 390x844 '[data-demo-ready]' 15 20

This tries 20 fresh renders, waiting 15 seconds after each completed render except the last. Limits are 3–300 seconds, 2–60 samples and 80 MiB of saved images per run. Keep the process visible in a dedicated terminal. Ctrl+C stops it. It does not install a daemon, read an editor, track the active browser tab, monitor Figma or capture native devices. Local servers must stay running and trusted. Failed checks stop the session. Redirects, external requests and unstable fixtures can prevent capture. Avoid clocks and random data. Use manual checkpoints for transient states, authenticated flows and unsaved variants when safe.

Read captures.jsonl by sample label. Consecutive identical PNGs are skipped, so gaps in sample numbers are expected. A return to an earlier state is meaningful. Inspect private images, map only useful ones through catalog.md, record their sample IDs and link to a decision. Never infer rationale from a pixel difference. For Figma, reconcile authorized dated exports against the same state and retain sources separately. Ask about discrepancies only when needed. Never delete unselected originals automatically.

## Native evidence

Record platform, runtime, device profile, orientation, build, text setting, route, safe fixture, expected app and verification time. Confirm the correct foreground app and a clean screen on a dedicated emulator or simulator before and after every invocation. Android checks foreground package twice. iOS checks a booted simulator and relies on you to check foreground. Never sample a shared device unattended. A notification or wrong app invalidates the capture. Keep it out of the gallery.

Run the capture commands in SKILL.md on a known baseline and a changed build at the same state. Compare the decoded images with the visible emulator. Repeat with larger text, keyboard open and appropriate safe areas. Exercise back or dismissal, draft preservation and recovery. Negative controls use a wrong package on Android and an unbooted ID on iOS. Expect no image. Record actual commands without sensitive paths, expected versus observed results and skipped conditions. Report simulated CLI tests, emulator checks and physical-device research separately.

## Interactive visual regression

Use scripts/check-demo.cjs on a trusted self-contained HTML copy with inline resources, synthetic data and no external dependencies. Keep the spec private alongside the demo. For live apps use the project's own browser harness. Never load untrusted HTML or execute customer code.

    JOURNAL_SAFE_DEMO=yes node "$SKILL/scripts/check-demo.cjs" draft.html checks.json

Example checks.json for a two-state illustration

    {
      "widths": [320,390,768,1440],
      "ready": "#interactive",
      "fallback": "#static-summary",
      "steps": [
        {"selector":"#preview","action":"press","value":"Enter"},
        {"selector":"#title","action":"text","value":"Preview"},
        {"selector":"body","action":"key","value":"Escape"},
        {"selector":"#preview","action":"focus"}
      ]
    }

Use exact selectors. Add click, visible, hidden or attribute (name and value) steps. Press targets an element directly. Use key with Tab and a focus assertion to test reachability. Add both sides of real breakpoints. Verify changes to the target and unchanged siblings, preview, cancel, commit, undo, reopening and invalid transitions. The runner checks static fallback visibility without scripts. In both motion modes it checks page overflow, completed broken images, script exceptions and the steps. It flags running animations during reduced-motion checks. Inspect intermediate frames, clipping, alternatives, contrast and reading order manually. Keep meaningful state legible without motion. Test interruption, replay, long translations and fallback when embeds fail. These checks cannot certify accessibility or visual quality.
