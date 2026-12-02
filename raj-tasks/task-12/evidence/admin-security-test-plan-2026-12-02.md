# Local Admin Security and Data-Integrity Test Plan — 2026-12-02

**Environment:** Local XAMPP only  
**Test data:** Disposable test data and a dedicated test account only  
**Status:** Plan documented; execution not yet reported.  
**Production:** Out of scope. No live endpoint or real account should be used.

## 1. Static-review context already recorded

Earlier static inspection of the dedicated Blog Hub archive found:
- The admin flow checks `AUTH_TYPE=Basic` and `REMOTE_USER=rajblog`.
- Session handling and CSRF validation are present in the inspected code.
- The archive does not contain the parent/web-server Basic Auth configuration; its actual local enforcement must be verified.
- In the delete flow, JSON is saved before the article HTML is unlinked. If unlink fails, the JSON record may already be gone while the HTML file remains as an orphan.

These are static-review observations, not proof that the corresponding runtime controls pass or fail.

## 2. Preconditions

Before execution:
1. Use a disposable copy of the local Blog Hub project, not the working source.
2. Create a dedicated test account with no production privileges.
3. Use synthetic article data and a unique test slug.
4. Record the initial file list and hashes for the disposable copy.
5. Confirm that no production database, account, path or URL is referenced by the test.
6. If Basic Auth cannot be configured safely in the local copy, record the test as BLOCKED rather than bypassing the control.

Never place credentials, session cookies or CSRF tokens in Git evidence.

## 3. Test cases

| ID | Test | Safe method | Expected security property | Result |
|---|---|---|---|---|
| ADM-01 | Unauthenticated access | Open admin route in a fresh private session without credentials | Request is denied or challenged; protected admin content/actions are unavailable | NOT RUN |
| ADM-02 | Authenticated test account | Sign in with the dedicated test account | Only authorized test identity can reach permitted admin actions | NOT RUN |
| ADM-03 | Invalid CSRF token | Submit a harmless test form in the disposable copy with a deliberately invalid/missing token | Server rejects the request; no data/file mutation occurs | NOT RUN |
| ADM-04 | POST enforcement | Attempt the same harmless action using GET and then the intended POST path | State-changing action is not accepted through GET; valid POST is subject to auth and CSRF | NOT RUN |
| ADM-05 | Delete/unlink failure | In disposable copy only, arrange a controlled filesystem condition that causes deletion of the test HTML file to fail after the JSON update path is reached | Failure is handled consistently; no silent data loss or orphaned state without an explicit error/recovery path | NOT RUN |
| ADM-06 | Post-test integrity | Compare test JSON and files to the pre-test snapshot | Only intended synthetic test data changed; no unrelated file changed | NOT RUN |

## 4. Failure-mode handling

For ADM-05, do not experiment on the working source or any live content. The test must use a disposable copy and a synthetic article. Capture:
- Initial JSON record and matching test HTML file.
- Exact controlled condition used to make unlink fail.
- HTTP response and application message.
- JSON state after the request.
- HTML file state after the request.
- Hashes and file inventory before and after.

If the test cannot safely force the failure, mark it BLOCKED and explain why. Do not simulate a successful reproduction in documentation.

## 5. Diff policy

A code change is justified only if a defect is reproduced with evidence. If reproduced:
1. Propose the smallest possible diff.
2. Include before/after behavior and test output.
3. Include rollback instructions.
4. Keep the patch isolated to the relevant Task 12 path until reviewed.
5. Do not deploy or modify Production.

## 6. Current conclusion

No runtime security test has been completed based on the evidence currently available. All six cases remain NOT RUN. The issue stays open for this workstream; do not label the admin security area PASS.
