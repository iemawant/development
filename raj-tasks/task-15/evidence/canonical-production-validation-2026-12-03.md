# Task 15 — Production Canonical Validation (2026-12-03)

**Status:** `PRODUCTION_LIVE_TEST_PASS` — 5/5  
**Source:** Complete PowerShell output supplied by the user after running `task15-live-canonical-test.ps1` against live HTTPS URLs.  
**Deployment:** User confirmed that all five canonical corrections were manually applied to the hosting environment after taking a full-host backup.

## Live results

| Page | Requested URL | HTTP | Final URL | Redirects | Canonical count | Observed canonical | Expected | Result |
|---|---|---:|---|---:|---:|---|---|---|
| Dig-e-Aval | `https://rajtm.ir/demos/dig-e-aval/` | 200 | same | 0 | 1 | `https://rajtm.ir/demos/dig-e-aval/` | same | PASS |
| Dig-e-Aval Menu | `https://rajtm.ir/demos/dig-e-aval/menu.html` | 200 | same | 0 | 1 | `https://rajtm.ir/demos/dig-e-aval/menu.html` | same | PASS |
| Khanehno | `https://rajtm.ir/demos/khanehno/` | 200 | same | 0 | 1 | `https://rajtm.ir/demos/khanehno/` | same | PASS |
| Khaneh-Gard | `https://rajtm.ir/demos/khaneh-gard/` | 200 | same | 0 | 1 | `https://rajtm.ir/demos/khaneh-gard/` | same | PASS |
| Watch Gallery | `https://rajtm.ir/demos/watch-gallary/` | 200 | same | 0 | 1 | `https://rajtm.ir/demos/watch-gallary/` | same | PASS |

## Summary

- HTTP 200: 5/5
- Redirects: 0 for all five URLs
- Exactly one canonical tag: 5/5
- Canonical equals expected self URL: 5/5
- Overall: **5/5 PASS**

This confirms the live HTML responses currently expose the intended canonical URL for all five targets. It does not by itself establish visual rendering, internal-link correctness, sitemap consistency, or Google Search Console reprocessing/indexing.

## Deployment and backup context

The user confirmed that a full-host backup was created before making the five production changes. The user then confirmed completion of the five corrections and supplied the complete live-test transcript above. No independent backup restore test was performed.

## Remaining Task 15 work

1. Review visual rendering and internal links for the five pages on production.
2. Check sitemap inclusion and any related robots/indexability directives if within Task 15 scope.
3. Attach durable raw command output / timestamped evidence artifact to the repository if available.
4. Review the Task 15 acceptance criteria and issue dependencies, including the authorization gate from Issue #13, before declaring completion.
5. After evidence review, prepare a consolidated Issue #15 update for Arshia. No issue or PR comment was posted as part of this evidence update.

## Current status

The five canonical corrections are confirmed by the supplied live HTTP test. Task 15 remains open pending remaining acceptance checks and review. Do not mark the task Done solely on the basis of this five-URL test.
