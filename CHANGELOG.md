# Changes

## 7.1.0
- Add opt-in, bounded web sampling with duplicate suppression, explicit demo markers and redirect checks. Browser helpers now require Playwright 1.48 or newer.
- Check Android focus before and after capture, validate simulator identifiers and exercise both CLI contracts with fakes.
- Add offline prototype checks and guidance for blind editorial reviews. For browser tests set JOURNAL_BROWSER_TEST=1 when running the Node tests, with JOURNAL_CHROMIUM set if needed.

## 7.0.0
- Compare against verified published work with case-benchmark. Preserve attribution, project maturity and uncertainty.

## 6.0.0
- Recover rationale with case-interview and check drafts with case-audit.
- Review product behavior with design-critique and explore narrative alternatives with case-storyboard.

## 5.0.0
- Plan visuals with case-art-direction, produce or integrate an asset with case-assets, and check the page with case-visual-qa.
- Share placement, provenance, component choices and fallback behavior across sessions. No migration of v4 records required.
- Add dependency-free regression tests. Run `node --test tests/*.test.cjs` from the repository root.
