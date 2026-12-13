# A2 — Raj Industrial post-change owner report

**Date:** 2026-12-13  
**Scope:** RI7-044 through RI7-116 (73 pages)  
**Approved site path:** `https://rajtm.ir/demos/raj-industrial/`

## 1. Latest operator clarification

The controlling management decision is comment **7671296899**: each of the 73 pages must use its own exact Final URL as its canonical target; this is not a shared-homepage canonical policy. Examples: RI7-044 → `https://rajtm.ir/demos/raj-industrial/`; RI7-045 → `https://rajtm.ir/demos/raj-industrial/about/`. Language and nested paths must be preserved.

The user reports that the remaining 31 pages in `industries/` (8), `insights/` (9), `services/` (1), and `solutions/` (13) have now also been updated on hosting according to that per-page self-canonical policy. This is recorded as **OWNER_REPORTED**, not yet independently verified. The earlier capture showed 41 exact self-canonicals, one homepage canonical differing only by its trailing slash, and 31 pages still using the old host. That capture predates the latest reported 31-page update and must not be used as current post-change evidence.

The 73 matrix rows now use the management-approved per-page self-canonical target. A fresh read-only capture of all 73 URLs is required to verify HTTP status/redirects, exactly one canonical equal to each row's own source/final URL, and zero remaining `rajindustrial.ir` references. Also inspect OG URL, hreflang, JSON-LD, and other metadata for stale old-host references. Do not edit production during verification.

The earlier interpretation that all 73 pages should canonicalize to the shared homepage was incorrect and has been superseded by management comment 7671296899.

## 6. Read-only verification script

A PowerShell 5.1 script containing the exact 73 approved source URLs is available at:

`scripts/Task15-A2-RajIndustrial-PostChange-ReadOnly.ps1`

It requests only `https://rajtm.ir/demos/raj-industrial/...` URLs, disables automatic redirects, and records status, final URL, redirect Location, canonical count/value, old-host occurrences, response SHA-256, raw HTML, CSV results, and a summary. It performs no writes to the hosting account.

Run on the owner's Windows machine:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
& "$env:USERPROFILE\Desktop\Task15-A2-RajIndustrial-PostChange-ReadOnly.ps1"
```

The script must be placed on Desktop before running. It creates a timestamped results folder and a ZIP beside that folder. Upload the ZIP for reconciliation. A PASS requires all 73 responses to return 200 without redirects, exactly one canonical equal to that page's own exact Final URL, and zero occurrences of `rajindustrial.ir` in every response. Until its output is reviewed, the change remains OWNER_REPORTED / LIVE_RECAPTURE_PENDING.


## 7. Latest homepage canonical correction — NOT YET VALID

The owner reports changing the homepage canonical to:

```html
<link rel="canonical" href="/https://rajtm.ir/demos/raj-industrial">
```

This value is malformed: the leading slash makes the URL a root-relative path beginning with the literal segment `https:`, rather than an absolute canonical URL. It does not match the approved Final URL.

Required exact markup:

```html
<link rel="canonical" href="https://rajtm.ir/demos/raj-industrial/">
```

The corrected tag must then be verified in a fresh live capture. Until that is done, A2 is NOT COMPLETE and no completion comment should be posted. The previously reviewed 73-page capture predates this latest edit and cannot verify it.
