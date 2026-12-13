# A2 — Raj Industrial post-change owner report

**Date:** 2026-12-13  
**Scope:** RI7-044 through RI7-116 (73 pages)  
**Approved site path:** `https://rajtm.ir/demos/raj-industrial/`

## 1. Latest operator clarification

The user clarified that Raj Industrial is a showcase/demo, not a production multi-page site, and that its pages follow the demo convention: **every page must canonicalize to the demo homepage**:

`https://rajtm.ir/demos/raj-industrial/`

The user reports that they went into hosting and replaced every occurrence of `rajindustrial.ir` on every page with the official demo base URL, and that no page was missed.

Evidence classification: **OWNER_REPORTED**. No post-change 73-URL capture has yet been supplied or independently completed. This report does not claim that every response currently emits the expected canonical or that all old-host references are absent.

## 2. Important policy discrepancy to preserve

The management reply recorded in issue comment [7671296899](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7671296899) was previously interpreted as requiring each of the 73 pages to self-canonicalize to its own final URL, preserving nested paths.

The user's later clarification explicitly states a different demo-wide policy: all 73 pages canonicalize to the demo homepage. These instructions conflict. This repository records the user's latest implementation direction without silently rewriting the historical management comment or claiming that management has reconfirmed the revised policy.

**Required governance resolution:** confirm that the homepage-canonical demo policy supersedes the earlier path-preserving instruction. No issue comment is being posted as requested.

## 3. Expected post-change state (subject to policy confirmation)

For every source page in RI7-044–RI7-116:

- HTTP response should remain successful (expected 200; no new redirect is requested).
- Exactly one canonical tag should be present.
- Canonical href should equal `https://rajtm.ir/demos/raj-industrial/`.
- No occurrence of `rajindustrial.ir` should remain in the returned HTML, including canonical, Open Graph, hreflang, JSON-LD, and internal references.
- Page content, language, route, assets, robots directives, and existing navigation should remain intact.
- No redirects, robots changes, sitemap changes, or indexing requests are part of this action.

## 4. Validation status

| Control | Status |
|---|---|
| Operator reports all 73 pages updated | OWNER_REPORTED |
| Complete post-change HTTP recapture of 73 URLs | PENDING |
| Exact shared canonical on all 73 responses | NOT YET VERIFIED |
| Zero old-host references across all 73 responses | NOT YET VERIFIED |
| No redirect/status regression | NOT YET VERIFIED |
| Management confirmation of revised canonical policy | REQUIRED |
| Production action by assistant | NONE |

The earlier 14:31 capture remains the pre-change technical baseline and must not be relabelled as post-change evidence.

## 5. Scope boundary

The 19 same-host mapping decisions and RI7-132 are not changed by this report. Their existing dispositions remain as recorded in the 93-row matrix. The ten same-host canonical-only candidates still require current editable source inspection and local-only patch preparation; no production action is authorized by this report.

No Task 15 issue comment, board change, deployment, redirect edit, robots/sitemap edit, or indexing request was made.

## 6. Read-only verification script

A PowerShell 5.1 script containing the exact 73 approved source URLs is available at:

`scripts/Task15-A2-RajIndustrial-PostChange-ReadOnly.ps1`

It requests only `https://rajtm.ir/demos/raj-industrial/...` URLs, disables automatic redirects, and records status, final URL, redirect Location, canonical count/value, old-host occurrences, response SHA-256, raw HTML, CSV results, and a summary. It performs no writes to the hosting account.

Run on the owner's Windows machine:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
& "$env:USERPROFILE\Desktop\Task15-A2-RajIndustrial-PostChange-ReadOnly.ps1"
```

The script must be placed on Desktop before running. It creates a timestamped results folder and a ZIP beside that folder. Upload the ZIP for reconciliation. A PASS requires all 73 responses to return 200 without redirects, exactly one canonical equal to the demo homepage, and zero occurrences of `rajindustrial.ir` in every response. Until its output is reviewed, the change remains OWNER_REPORTED / LIVE_RECAPTURE_PENDING.
