# Task 15 — C2 Review and Next Test (24 December 2026)

## Scope and sources reviewed
- Team issue: [raj-web-ops #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)
- Latest issue comment at review time: [7998573257 — C2 Blog and Toolbar progress](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7998573257)
- Repository scope: `raj-tasks/task-15/`, especially `A-23-DEC/`, `21-DEC-in-progress/evidence/`, and `planing/eslahi.md`.

## Verified state from the latest report
1. The previous comprehensive patch test (2026-12-23 18:58) reported **9 PASS / 2 FAIL**:
   - Source/Preview Blog hash mismatch.
   - PHP parse error in `blog.php` around line 110.
2. The PHP closing-tag correction was then applied locally to both Source and Preview. PHP CLI syntax checks reportedly returned `No syntax errors detected` for both files.
3. Post-correction SHA-256 values recorded in the issue:
   - Source: `A4CFE3BBFE8A3C250A14DB126903B46495211D72A4E24E2DF38743C5DC1A7BA3`
   - Preview: `4FDA69CFCFC96899FBAB3F66AD4836731B50C0A69192D92FCE18D32935EEA6DC`
   These are different; byte parity is not established.
4. The earlier local patch report describes the intended Blog first-card eager/high-priority image change and Toolbar spacer-removal / CSS space-reservation change. These changes have not yet received the post-PHP comprehensive retest.
5. The current GitHub evidence snapshot at `21-DEC-in-progress/evidence/blog.php` is not proof of the current desktop working-copy patch state. It still shows the original lazy image markup in the checked-in snapshot. The local Source and Preview files must therefore be tested directly; do not infer their current contents from this repository snapshot.
6. Latest issue report explicitly leaves C2 OPEN. No final test report after the PHP correction is linked or recorded in the issue.

## First outstanding activity — comprehensive post-fix retest
**Status: NOT RUN in this review.** This chat can inspect GitHub evidence but cannot execute PHP/Apache or browser interactions on the owner's Windows/XAMPP Preview machine. No test result is being claimed.

Run against the existing local Preview only (`http://rajtm-local.test`, root `C:\xampp\htdocs\rajtm-local`); do not target Production.

### Required checks
- Record machine/time, PHP version, Preview base URL, and exact Source/Preview file paths.
- PHP syntax: `php -l` on both Blog PHP files; fail on either parse error.
- Capture HTTP status, content type, final URL, and non-empty body for Blog Hub and the Preview root.
- Verify rendered Blog cards against the local `blogmaker/posts.json`: valid published records, expected card count, no duplicate/missing destinations, six cards per page, and expected page distribution (for 29 cards: 6/6/6/6/5).
- Browser-test Blog pagination from first to last page and back: page label, visible-card set, Previous/Next disabled states, and no console/runtime error.
- Verify the first Blog card image has the intended eager/high-priority attributes and later images retain lazy loading; confirm image requests succeed.
- Verify Toolbar toggle open/close, `aria-expanded`, contact-link activation closing behavior, Escape closing and focus return, and tuck/untuck behavior around the footer/contact region.
- Check desktop and mobile viewport behavior; capture layout shift / CLS evidence and compare with the pre-patch baseline where available.
- Capture browser console errors and failed requests. Distinguish HTTP/asset checks from actual browser interaction checks.
- Recalculate Source and Preview SHA-256 separately. A mismatch must be explained by a byte-level diff; do not label parity PASS while hashes differ.
- Save raw transcript plus concise TXT/CSV summary. Any untested browser/CWV item must remain `NOT_TESTED` or `MANUAL_REQUIRED`, not PASS.

## Acceptance gate
C2 remains **OPEN** until the post-PHP comprehensive retest is recorded, failures are resolved or explicitly dispositioned, and the final evidence is reviewed. This review does not authorize Production changes, deployment, rollback, Issue closure, or Project Board status changes.

## Next handoff
The next action is to run the above test on the Windows/XAMPP Preview machine and upload its raw transcript and summary under this folder. Then reconcile every check against this plan and the prior 9/2 test.