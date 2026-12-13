# Task 15 — Activity A2: Decision Matrix for 93 Canonical Mappings

**Plan:** [eslahi.md — A2](../planing/eslahi.md)  
**Date opened:** 2026-12-13  
**Status:** IN PROGRESS — inventory and decision framework prepared; current representative-pair captures and owner decisions pending.  
**Production changes:** None. **Issue comments / Board changes:** None.

## 1. Scope and integrity

The Activity 3 disposition file contains 93 `canonicalised` rows. The split was reconciled against the source CSV:

| Cluster | Count | IDs |
|---|---:|---|
| Cross-domain path-parity: `rajtm.ir/demos/raj-industrial/*` → `rajindustrial.ir/*` | 73 | RI7-044–RI7-116 |
| Same-host demo-to-demo mappings | 19 | RI7-012, 014–017, 020, 024–025, 031, 038–039, 041, 043, 117–121, 133 |
| Cross-subdomain | 1 | RI7-132 |
| **Total** | **93** | **93 unique finding IDs** |

All source URLs and observed canonical targets were preserved from `ACTIVITY3-100-FINDINGS-DISPOSITION-2026-12-12.csv`. No new mapping was invented and no canonical value was changed.

## 2. Clusters and decision rules

### 2.1 73 cross-domain path-parity mappings

The source path under `/demos/raj-industrial/` maps to the corresponding path on `rajindustrial.ir`. The repeated path pattern is a migration/consolidation hypothesis, not proof of page-level equivalence or authorized canonical ownership.

Required evidence:
- Representative root, informational, service/solution, industry and insight/article pairs, including English and non-English path groups where present.
- Exceptions: missing target, changed path, language mismatch, materially different page title/entity/purpose, target redirect/4xx/5xx, target canonical mismatch, noindex or other indexability constraint.
- Explicit management confirmation that the demo host is intentionally canonicalized to the production host, including scope and exceptions.

### 2.2 19 same-host demo-to-demo mappings

Same-host status does not establish that the pages represent the same business, entity, product, or page purpose. These are individually mapped in the CSV. Existing Item 4 evidence is retained as historical evidence: for the applicable subset it records source HTTP 200 and observed canonical target, but does not prove target equivalence or owner intent.

Potentially high-risk pairs for focused review include:
- Ambra → Ambra-Eyewear (and shop subpage): owner later reported renaming `ambra-eyewear` references to `ambra`; current source/target page intent still requires exact mapping reconciliation.
- Arka Phone → Mobile.
- Ashpazkhaneh → Khaneh.
- Darokhaneh → Mehrgan Pharmacy.
- Industrial Demo → Fooladin.
- Kid Learning → Jastokhiz.
- Roastkhaneh → Coffee.
- Saharkhiz → Pache-Khoone.
- Voltage → Gaming Shop.

These are review priorities, not asserted defects. Do not remove, redirect, or alter canonicals without an explicit decision.

### 2.3 RI7-132 cross-subdomain

Source: `https://rajtm.ir/demos/volta/`  
Observed target: `https://demos.rajtm.ir/volta/`

The prior disposition says target response, canonical/indexability, content equivalence and preferred-host intent are not established. The exact owner question is whether `demos.rajtm.ir` is intentionally the preferred canonical host for this Volta page and whether both URLs represent the same page/entity.

## 3. Evidence already available and what it proves

- The 2026-12-10 Item 4 reconciliation covers 138 distinct internal-link destinations: 68 were crosswalked to prior evidence and 70 live-checked; all 70 live checks returned HTTP 200. This is not a full verification of all 93 source/target pairs.
- The Item 4 target disposition records source HTTP 200 and canonical values for applicable same-host targets. It explicitly does not establish source/target content equivalence or management intent.
- The 2026-12-10 Findings Register review classifies all 93 as `REVIEWED_UNVERIFIED`; no blanket acceptance or bulk patch was authorized.
- Current A2 representative URLs could not be independently retrieved through the available web inspection path during this run. Accordingly, no current HTTP, canonical, robots, content-equivalence or indexability result is fabricated or inferred from a historical record.

## 4. Decision Matrix

The companion `A2-CANONICAL-DECISION-MATRIX.csv` contains all 93 pairs, source and target URLs, cluster, path-parity flag, evidence references, provisional disposition, missing evidence and next action.

At this stage all 93 remain `DECISION_REQUIRED` at the owner-intent/equivalence gate. This is a deliberate evidence-based disposition, not a claim that 93 defects exist.

## 5. Read-only evidence capture requested

A Windows PowerShell 5.1 script is provided:
`scripts/Task15-A2-Canonical-Mapping-Capture.ps1`

It reads the committed matrix and requests each unique source/target URL at low rate. It saves response status and final URL, canonical count and values, meta robots and X-Robots-Tag, title and raw-HTML H1 count, HTML byte count and SHA-256, bounded text sample, raw HTML snapshots, and one source/target comparison row for each of the 93 mappings.

It does not edit the website, canonical tags, redirects, robots, sitemap, Search Console, or request indexing. Raw-HTML H1 counts are not conclusive for SPA pages. Hash differences are not proof of non-equivalence.

**Execution:** copy the matrix CSV and script to the same Desktop folder, then run:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
& "$env:USERPROFILE\Desktop\Task15-A2-Canonical-Mapping-Capture.ps1"
```
Send the generated ZIP for reconciliation. The script capture is necessary but not sufficient for semantic equivalence or owner intent; rendered page review and explicit owner decisions remain separate gates.

## 6. Owner decision register

1. **Cross-domain policy (73 mappings):** Are all 73 `rajtm.ir/demos/raj-industrial/*` pages intentionally canonicalized to the corresponding `rajindustrial.ir/*` production pages? If not, list exceptions by RI7 ID or path.
2. **Same-host mappings (19):** For each row, do source and target represent the same business/entity and same page purpose/content, and is the observed target the intended canonical? Explicitly review the named high-risk pairs above.
3. **RI7-132:** Is `demos.rajtm.ir` the preferred canonical host for Volta, and should `rajtm.ir/demos/volta/` consolidate to it?

## 7. Acceptance status

Not yet complete. To close A2, attach current read-only captures, compare representative and exceptional pairs, record every mapping's evidence/limitations and owner decision path, and identify any true technical mismatch. Any unresolved decision must remain explicitly assigned to the owner with a precise question. No Production patch is authorized by this activity.

**Change control:** no Production change, deployment, rollback, redirect/canonical/robots edit, indexing request, Issue comment or Board change was performed.
