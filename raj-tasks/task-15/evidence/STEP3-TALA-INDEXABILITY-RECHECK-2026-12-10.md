# Task 15 — Step 3: Tala Javaher read-only live indexability recheck

**Date:** 2026-12-10  
**Plan item:** 3 — Obtain and apply the Tala Javaher indexability decision  
**Capture folder:** [Task15-Tala-Recheck-20261210-122129](../Task15-Tala-Recheck-20261210-122129/)  
**Capture timestamp (owner machine):** 2026-12-10 12:21:38 +03:30  
**Execution provenance:** owner-run Windows capture using `curl.exe`; raw files reviewed from the GitHub repository. No assistant-side production HTTP request is claimed.

## Scope and method

Four management-designated Tala Javaher subpages were checked using GET requests with redirect following:

1. `https://rajtm.ir/demos/tala-javaher/about.html`
2. `https://rajtm.ir/demos/tala-javaher/contact.html`
3. `https://rajtm.ir/demos/tala-javaher/gems.html`
4. `https://rajtm.ir/demos/tala-javaher/shop.html`

The owner-provided capture contains a summary CSV, raw response HTML and response headers for each URL, plus a README describing the method and guardrails. The capture is read-only. No Production file, robots directive, canonical, sitemap or Search Console entry was changed.

## Results

| Page | Curl exit | HTTP | Redirects | Canonical count | Canonical | Robots meta | X-Robots-Tag |
|---|---:|---:|---:|---:|---|---|---|
| about.html | 0 | 200 | 0 | 1 | Self-canonical | 1 × `noindex, follow` | Absent |
| contact.html | 0 | 200 | 0 | 1 | Self-canonical | 1 × `noindex, follow` | Absent |
| gems.html | 0 | 200 | 0 | 1 | Self-canonical | 1 × `noindex, follow` | Absent |
| shop.html | 0 | 200 | 0 | 1 | Self-canonical | 1 × `noindex, follow` | Absent |

All four final URLs match their requested URLs. All responses are `text/html`. The HTML byte sizes are 4,922 (about), 4,904 (contact), 2,335 (gems) and 2,485 (shop). The response headers do not contain an `X-Robots-Tag` directive.

## Findings reconciliation

- **RI7-123 / RI7-125 / RI7-130:** current capture reconfirms the exact self-canonical URL on about, contact and shop. The older canonical-to-root observations are not present in this capture.
- **RI7-127:** current capture reconfirms `https://rajtm.ir/demos/tala-javaher/gems.html` as the sole self-canonical.
- **RI7-124 / RI7-126 / RI7-128 / RI7-131:** current capture confirms exactly one `noindex, follow` meta directive on each relevant page. In particular, the prior duplicate-robots condition on gems and shop is no longer present in this capture.
- **RI7-129** (`index.html` redirect) was outside this four-page capture and is not changed by this step.

## Indexability policy and guardrail

The latest reviewed Issue #15 instruction says to preserve `noindex` on all four pages until a separate explicit owner/management indexability decision is recorded. This capture confirms that the current technical directives match that temporary instruction.

**The final intended indexability decision remains pending.** This step does not infer that the pages should permanently remain noindex, nor does it authorize making them indexable. Until a page-by-page decision is explicitly recorded:

- retain the current single `noindex, follow` directive on all four pages;
- do not add these URLs to the sitemap;
- do not request indexing;
- do not alter Production.

## Evidence files and limitations

The capture folder contains:
- `README.txt` — timestamp, scope and read-only method;
- `tala-indexability-summary.csv` — consolidated HTTP, redirect, canonical and robots results;
- four raw `.html` response bodies;
- four `-headers.txt` response-header files.

This is an HTTP/raw-HTML check, not a rendered-DOM or browser inspection. The owner executed the requests; the assistant reviewed the committed outputs. No Search Console or Bing indexation state is established by this capture.

## Outcome

**Technical recheck: COMPLETE (4/4).** HTTP, redirect, canonical and robots state are consistent across all four pages; duplicate robots declarations are absent in the new capture.

**Policy decision: BLOCKED / PENDING owner-management approval.** Preserve noindex until the explicit page-by-page decision is recorded. No Production change or indexing request was made.

**Next plan item:** 4 — reconcile important internal-link destinations against existing evidence and test only important destinations without adequate current coverage.

Task #15 remains **IN PROGRESS**. Issue #15 remains open and in its existing In progress workflow state.
