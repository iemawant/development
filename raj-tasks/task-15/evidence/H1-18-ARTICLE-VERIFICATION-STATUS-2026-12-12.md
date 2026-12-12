# Task 15 — Blog Hub 18-Article H1 Verification: Evidence and Execution Status

**Date:** 2026-12-12  
**Workstream:** Remaining Work #1 in `planing/leftover-12-12.md`  
**Status:** **BLOCKED — historical baseline independently inspected; current live rendered-DOM verification awaits an accessible capture from the owner's Windows environment.**  
**Scope:** Read-only verification only. No website, hosting, indexation or production changes were made.

## 1. Governance and source instructions

Issue #15 comment [7650727668](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7650727668) instructed that the 18 duplicate H1 corrections be made in Local/Preview and that Production publication require separate approval.

Issue #15 comment [7651177259](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7651177259) subsequently reports that the owner removed the second H1 directly on the live host and reports 36 H1 before / 18 after. That comment explicitly identifies the result as OWNER-REPORTED, without independent DOM capture or file diff.

Accordingly, two separate questions must remain distinct:
1. Does each current live page now render exactly one intended H1?
2. How does the responsible manager disposition the reported direct Production edit that departed from the Local/Preview-only instruction?

A technical PASS on the first question does not by itself resolve the second.

## 2. Historical pre-change baseline — independently parsed

The repository contains captured HTML for all 18 target pages in:

`raj-tasks/task-15/Task15-Priority-Audit-20261210-115124/html/`

The capture README timestamps the priority audit at **2026-12-10 11:53:37.7856038 +03:30**. The 18 exact files below were fetched from the repository and their source HTML was independently parsed in this review.

| # | Article | Baseline H1 count | Baseline source Blob SHA |
|---:|---|---:|---|
| 1 | `ai-brand-visibility.html` | 2 | `15a61298ff09234e81a7cbde00eae82032f4d1ad` |
| 2 | `better-performance-with-fewer-resources.html` | 2 | `2453d5dade3a7a0f99e99d7cd1ae9a01a816a539` |
| 3 | `branding-marketing-systemization-priority.html` | 2 | `fa1778579fc2b74e1f7c8875acbee262108395ac` |
| 4 | `business-consulting-vs-execution.html` | 2 | `d794412bc61efbf87cd1c7e709f1a63f57f08831` |
| 5 | `business-growth-plan.html` | 2 | `419846c4f197b8c804a095a5d94532b8345e0bdf` |
| 6 | `business-investment-roi-guide.html` | 2 | `eb326004da92d64042590d35f5cc3c9f6c01b053` |
| 7 | `business-process-automation-selection.html` | 2 | `ce3fe74d60fc1f93e2dbb553b3db2aa328ec9baf` |
| 8 | `business-progress-kpis.html` | 2 | `d88924d0f092a35df66ebc1b39196fdfa1fe2df7` |
| 9 | `business-systemization.html` | 2 | `4943a9dcf29fbe22c85f71f159aa303f79bf1eec` |
| 10 | `customer-management-sales-follow-up.html` | 2 | `1cbdfffcd70428c1d85a248bf95265fbd6d7033c` |
| 11 | `differentiate-brand-from-competitors.html` | 2 | `b2e63ef1d0311c3c76b390504d4c9a1e8dcb7c62` |
| 12 | `digital-investment-roi.html` | 2 | `42a6220d0302f2e25e19112873fe431fe1787084` |
| 13 | `digital-transformation-planning.html` | 2 | `ae5b01fd261289c4db9f1d97de5d8decb23f66d9` |
| 14 | `does-my-business-need-a-website.html` | 2 | `c1b6084970e94a442590d99152d950a303ef020b` |
| 15 | `google-customer-acquisition.html` | 2 | `3e6c51b36a885ab28f52e40fee82ec1dad7e7bde` |
| 16 | `one-company-or-multiple-service-providers.html` | 2 | `88041b886ded33d5769cf534ebd9ae78fb27005d` |
| 17 | `seo-vs-geo.html` | 2 | `fd8c3408f68f2d1b1c66dca6ad705914d9b0c4be` |
| 18 | `where-to-start-business-growth.html` | 2 | `bb8285dad2a3a3a245119b4bc2931bce1378608a` |

**Baseline result: 18/18 captured source files contain exactly two H1 elements.** In all 18, the two extracted H1 strings were identical. This independently supports the reported original duplicate-H1 condition for these captured source versions. The captures predate the owner's 2026-12-12 report; they do not prove the current live state.

The baseline source review also found one self-canonical and `index, follow` robots metadata on each of the 18 captured pages. These are historical source observations, not current live assertions.

## 3. Current live verification attempt and limitation

A direct live fetch of the 18 `https://rajtm.ir/blog/<filename>` URLs was attempted from the available execution environment. The domain could not be resolved from that environment (DNS name-resolution failure); the web retrieval service likewise reported the URLs inaccessible. Therefore no current HTTP status, final URL, live headers, canonical, robots, or rendered DOM count can responsibly be reported as independently measured here.

This is an environment/access limitation, not evidence that the website is down or that any page has an H1 defect.

## 4. Read-only capture prepared for the owner's Windows environment

A dedicated PowerShell script has been added:

`raj-tasks/task-15/scripts/task15-h1-18-live-capture.ps1`

It is designed to:
- GET all 18 exact live URLs and record capture timestamp/time zone, HTTP status, final URL and content type;
- inspect the rendered DOM with headless Chrome/Edge and record every rendered H1 text/count;
- capture current source canonical, robots and title;
- fetch each preserved 2026-12-10 baseline HTML file from the repository;
- compare source fingerprints after removing H1 elements and normalizing whitespace, to help detect non-H1 source changes;
- write CSV and JSON outputs to the Desktop folder `Task15-H1-18-LiveCapture`.

Run from Windows PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
& "$env:USERPROFILE\Desktop\task15-h1-18-live-capture.ps1"
```

If the script is stored elsewhere, replace the path with its actual location. The repository copy is the canonical script; download it to the Desktop before running. The script is read-only and does not change Production.

**Important:** a non-H1 source hash mismatch is a review signal, not automatic proof of an unintended edit. It requires a focused diff. Rendered H1 text must also be checked to ensure the sole remaining H1 is the intended page-level title.

## 5. Current acceptance matrix

| Acceptance control | Result |
|---|---|
| 18 pre-change captures found and parsed | PASS — 18/18 |
| Pre-change duplicate H1 condition confirmed | PASS — 18/18 had two identical H1s |
| Current live HTTP/final URL capture | BLOCKED — DNS resolution unavailable in this execution environment |
| Current rendered DOM H1 count | BLOCKED — requires live browser capture |
| Retained H1 semantic/title review | BLOCKED — requires current rendered H1 text |
| Current vs. baseline non-H1 source comparison | BLOCKED — requires current live source |
| No unintended article text/link/canonical/metadata/JSON-LD changes | NOT YET VERIFIED |
| Management disposition of direct Production edit | DECISION REQUIRED |

## 6. Required next evidence and decision

1. Run the PowerShell capture on the owner's Windows machine and provide the generated CSV and JSON (or paste the complete console summary plus the rows).
2. Review all 18 rendered counts and retained H1 text; target acceptance is exactly one intended H1 per page.
3. Investigate every non-H1 source hash mismatch with a focused diff covering article text, links, canonical, metadata and JSON-LD.
4. Obtain an explicit management disposition of the reported direct Production edit: accept the current live state, authorize a specific correction, or specify another controlled action. No autonomous revert or further Production edit is permitted.
5. Only after these steps, update the corresponding Findings Register rows and mark this workstream's acceptance state.

## 7. Change-control statement

No Production files, hosting settings, robots/sitemap/indexation controls, security rules or DNS settings were modified. No deployment, revert, indexing request or GitHub Issue/Team Board comment was made as part of this verification. This report records a partial evidence result and does **not** declare Workstream #1 complete or Task #15 complete.
