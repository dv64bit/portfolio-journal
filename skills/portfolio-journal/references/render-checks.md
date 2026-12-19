# Compare rendered pages locally

Use the project's preview for real apps. The optional Node helper expects trusted synthetic HTML with inline resources, Playwright 1.48+ and Chromium. No remote pages or real customer data. Offline mode is not a sandbox for untrusted code. Keep the spec and results private.

    JOURNAL_SAFE_DEMO=yes node "$CORE/scripts/compare-pages.cjs" roles.json

CORE is the installed portfolio-journal directory. Page paths are relative to the spec. Give one unique visible locator for each page in order. Use CSS property names, including hyphens. Example roles.json

    {
      "pages":["one.html","two.html"],
      "widths":[320,390,768,1440],
      "roles":[
        {"name":"caption","selectors":["#first figcaption","#second figcaption"],"properties":["font-size","line-height","color"]},
        {"name":"body","selectors":["body","body"],"properties":["font-family","font-size"]}
      ]
    }

Page indices start at zero. Each row reports computed properties, rounded x/y/width/height in CSS pixels and a horizontal overflow hint. Differences list distinct measurements in page order for editorial review. A nonzero exit flags incomplete measurements, network dependencies, script errors or page overflow. A null differences array means the comparison is incomplete. Missing values and local overflow hints require manual inspection. A zero exit does not certify visual quality. Dynamic content may require the host's own readiness checks. Inspect screenshots and neighboring sections before deciding on a repair. Use a separate before/after spec for a known regression and compare unaffected roles.

For interactive assets see verification.md. Replay the actual interaction in its host. Keep a static equivalent on first load and verify the visible text when scripts fail. Review an intermediate frame and a rapid direction change in addition to the final state.
