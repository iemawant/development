# A2 — Same-host change record and remaining verification (2026-12-14)

**Issue:** [raj-web-ops #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**Execution plan:** [planing/eslahi.md](../planing/eslahi.md)  
**Decision matrix:** [A2-CANONICAL-DECISION-MATRIX.csv](./A2-CANONICAL-DECISION-MATRIX.csv)  
**Prior live capture:** [Task15-A2-PostPatch-Live-Test-20261214-121223](./A14-DEC/Task15-A2-PostPatch-Live-Test-20261214-121223/)  
**Current source inventory:** [Task15-A2-Source-Inventory-20261214-114340](./A14-DEC/Task15-A2-Source-Inventory-20261214-114340/)

## 1. Evidence classification and boundary

This record combines:
- **OWNER_REPORTED:** changes the user says were manually applied to hosting after the 12:12:28 capture;
- **OWNER_PROVIDED_SOURCE_EXCERPT:** the exact current snippets pasted in the conversation;
- **OWNER_RUN_TEST:** the read-only capture at 12:12:28, which predates the latest snippets/changes and therefore is not proof of their final live state;
- **SOURCE_INVENTORY:** local editable source inventory generated at 11:43:40–11:43:41.

The execution plan and controlling management instruction authorized local source inspection, local-only patches, tests and rollback preparation; they did not authorize production deployment or production edits. The reported hosting changes are recorded transparently as owner-reported production changes, **not** as changes made or approved by this assistant. No production action was performed by this run.

## 2. Same-host candidates — owner-reported changes

The ten candidates correspond to RI7-014, RI7-015, RI7-017, RI7-024, RI7-031, RI7-043, RI7-119, RI7-120, RI7-121 and RI7-133.

| Finding | Page | Owner-reported change / supplied source evidence | Current assessment |
|---|---|---|---|
| RI7-014 | Ambra Shop | Canonical, OG URL and BreadcrumbList item URLs were reviewed. The supplied current `shop.html` has correct OG URL and Breadcrumb URLs. | **BLOCKER:** supplied canonical is malformed: `https://rajtm.ir/demos//shop.html`. It must be exactly `https://rajtm.ir/demos/ambra/shop.html`. Do not count as passed until corrected and recaptured. |
| RI7-015 | Arka Phone | Canonical and `og:url` both point to `https://rajtm.ir/demos/arka-phone/`; user also replaced JSON-LD. | URL alignment is correct in supplied excerpt. However, `@type: arka-phonePhoneStore` is not a Schema.org type. The appropriate vocabulary type for a mobile phone retailer is `MobilePhoneStore` (see [Schema.org MobilePhoneStore](https://schema.org/MobilePhoneStore)); use the exact type and retain only factually supported properties. Final live recapture remains required. |
| RI7-017 | Banafsheh | User replaced the malformed JSON-LD with a Restaurant object; the supplied JSON has no old `banfseh-cafe` alias and its menu URL uses the current page path. | The supplied JSON is syntactically valid and the old alias is absent from this replacement. Semantic/factual validation and final live recapture remain required. |
| RI7-024 | Elora Beauty | Canonical correction was reported. | Await final live recapture. No `og:url` requirement is imposed where the tag is absent. |
| RI7-031 | Kid Learning | Canonical correction was reported; previous capture showed matching canonical and OG URL. | Prior capture was PASS for canonical and OG; final recapture after the latest changes is still needed for a single consolidated closure record. |
| RI7-043 | Rahgozar | Canonical correction was reported. | Await final live recapture. No `og:url` requirement is imposed where the tag is absent. |
| RI7-119 | Saharkhiz | Canonical/config-driven value was reported corrected; previous capture showed canonical and OG URL matching. | Prior capture was PASS for canonical and OG; final recapture after the latest changes is still needed for a consolidated record. |
| RI7-120 | Shekofeh | Canonical correction was reported. | Await final live recapture. No `og:url` requirement is imposed where the tag is absent. |
| RI7-121 | Shoko | Canonical correction was reported. | Await final live recapture. No `og:url` requirement is imposed where the tag is absent. |
| RI7-133 | Voltage | User supplied the corrected canonical and `og:url`, both exactly `https://rajtm.ir/demos/voltage/`. | Supplied values are aligned. The 12:12 capture predates this correction and had reported the canonical mismatch; final live recapture is required. |

### Ambra exact correction required

The current source excerpt supplied by the user contains:

```html
<link rel="canonical" href="https://rajtm.ir/demos//shop.html">
```

Required value:

```html
<link rel="canonical" href="https://rajtm.ir/demos/ambra/shop.html">
```

This correction is necessary before the final test. The supplied `og:url` and both BreadcrumbList item URLs already use the correct `/demos/ambra/` path.

### Arka Phone Schema type

The supplied JSON-LD currently uses `arka-phonePhoneStore`, which is not a Schema.org vocabulary type. Schema.org defines `MobilePhoneStore` as a type for a store selling mobile phones and related accessories. This is a semantic vocabulary issue; the earlier PowerShell test only parsed JSON syntax and did not validate Schema.org types or Google rich-result eligibility.

## 3. Open Graph scope decision

The user explicitly instructed that pages without an existing `og:url` are out of scope for this task and no decision/change should be made for them.

Accordingly:
- Validate `og:url` only where it exists.
- If absent, record `NOT_IN_SCOPE / NO_CHANGE`, not FAIL.
- Do not add new `og:url` tags solely to improve the A2 score.
- Do not infer a defect from an absent tag in Elora Beauty, Banafsheh, Rahgozar, Shekofeh or Shoko.

The earlier 12:12:28 summary's aggregate `og:url` score (2/10) must not be used as an A2 failure count because it treats absent tags as failures and does not apply the user's scope decision.

## 4. Prior live capture — interpretation

The 12:12:28 read-only capture recorded:
- 10/10 HTTP 200;
- 10/10 final URL matched the requested URL with no redirect;
- 9/10 exact canonical checks passed;
- 2/10 matching `og:url` checks passed under the original strict script;
- 10/10 JSON-LD blocks parsed as valid JSON;
- 7/10 old-alias checks passed;
- no request errors.

Important limitations:
1. The capture predates the latest user-provided snippets and reported edits, so it cannot verify their final state.
2. The CSV serializes some extracted arrays as `System.Object[]`; those cells are not reliable literal values.
3. JSON parsing does not validate Schema.org type names or property semantics.
4. Missing `og:url` is excluded from this A2 acceptance scope per the user's instruction.
5. The old-alias scan is a targeted string check, not a complete semantic audit of all URLs in all page content.

Therefore, the 12:12 capture remains a valid historical before/follow-up snapshot, but **a final read-only live recapture is still outstanding**.

## 5. RI7-025 — current Work source check completed

The current editable source inventory generated at 11:43:40 identifies `work.html` (72,383 bytes). Its Work-page report lists the current Raj Industrial card link at line 1151:

```html
<a class="work-demo-link" href="/demos/raj-industrial/" target="_blank" rel="noopener">
```

The report contains no current `/demos/industrial-demo/` href. The inventory's matching-line report also lists the current Work links to the ten relevant demos. This closes the **current editable-source presence check** for RI7-025: the archived old link is not present in the supplied current Work source.

This does not change the separate lifecycle status of `/demos/industrial-demo/` (previously observed as 404). No redirect, merge, or alias creation is supported or authorized. RI7-025 can be marked `CURRENT_SOURCE_OLD_HREF_NOT_FOUND`; the 404 lifecycle question remains separate and is not a reason to block the ten same-host canonical checks.

## 6. A2 status after this review

| A2 workstream | Status |
|---|---|
| Owner decisions for 93 mappings | Complete; controlling owner decision is recorded |
| 73 Raj Industrial pages | Live verification PASS, 73/73, in the 11:08:52 evidence package |
| Ten same-host candidates | Owner-reported hosting changes exist; consolidated final live recapture outstanding |
| RI7-025 current Work source | Current editable source inspected; old href not found |
| RI7-132 Volta | Keep self-canonical on rajtm.ir; no cross-subdomain move |
| Missing `og:url` tags | Explicitly out of scope; no change requested |
| Ambra | Canonical currently malformed in the user-supplied source excerpt; correct before final recapture |
| Arka Phone | Canonical/OG aligned; Schema.org type needs correction to `MobilePhoneStore` |
| Issue comment / Board status | Not changed; no comment posted |

**A2 is not yet ready to close.** Remaining work:
1. Correct Ambra's malformed canonical to the exact self URL.
2. Correct Arka Phone's Schema.org type to `MobilePhoneStore` (and preserve factual accuracy).
3. Run one final read-only live capture for all ten same-host URLs, checking HTTP/final URL, exactly one exact self-canonical, existing `og:url` values only, JSON syntax plus recognized Schema.org types, and the known old aliases.
4. Reconcile the final capture into the matrix and this report.

No issue comment was posted and no Project Board status was changed.

## 7. Final ten-page live recapture — 2026-12-14 12:53

The final capture folder `A14-DEC/Task15-A2-Final-Live-Recapture-20261214-125306/` was reviewed, including all ten HTML files. The script's aggregate REVIEW REQUIRED is not a valid site-failure result: PowerShell collection handling caused JSON parser binding errors, false OG failures for absent tags, and a false Arka schema-type failure.

Independent findings:
- HTTP 200 and exact final URL: 10/10.
- Exactly one expected self-canonical: 10/10.
- Existing `og:url` values: 5/5 exact match; five absent tags are explicitly out of scope.
- JSON-LD: one block per page; all ten parse as valid JSON independently.
- Arka Phone's live JSON-LD uses `MobilePhoneStore`.
- Targeted legacy alias check: 10/10 PASS within the limited alias list.

Per-page table and script limitations are recorded in [A2 Final Live Recapture Review](./A2-FINAL-LIVE-RECAPTURE-2026-12-14.md).

**Ten Same-host live verification: PASS by independent raw-HTML review.** The test script is defective and must be fixed before future reuse. This evidence closes the final live recapture dependency for these ten URLs; it does not authorize or perform any production change. No Issue comment or Project Board status change.


## 7. Superseding final live recapture — 2026-12-14 12:53

The 12:53 package and all ten raw HTML files were independently reviewed. Final live status is PASS for all ten: HTTP 200, exact requested/final URL, exactly one exact self-canonical, existing og:url 5/5 exact (five absent tags are explicitly out of scope), and JSON-LD syntax 10/10 valid. Arka Phone uses MobilePhoneStore in the captured live HTML. The PowerShell summary's aggregate REVIEW REQUIRED/0 PASS/10 FAIL is a script-side defect (array binding, absent OG handling and schema comparison); it is not the page result. See A2-FINAL-LIVE-RECAPTURE-2026-12-14.md.

The earlier 11:43 source inventory predates the later owner-reported host edits. Four later source excerpts were supplied; a complete post-change source package/diff/rollback set was not created. Do not mark the host changes as assistant-created LOCAL_PATCH_VALIDATED. Live verification is complete; local diff validation remains unproven.

## 8. Final A2 matrix reconciliation — 2026-12-14

All 93 rows now have an explicit current disposition. Ten Same-host live recapture rows are updated to PASS by independent raw-HTML review; RI7-025 is complete for current Work href presence (/demos/raj-industrial/ present, /demos/industrial-demo/ absent); eight keep rows and RI7-132 remain NO_PATCH_REQUIRED. The 73-page live metadata audit is PASS for the exact checks in the 13:11 report.

The 73 editable-source/template checks, local before/after diff/rollback, sitemap membership/consistency and internal-link validation remain NOT TESTED/BLOCKED because the current editable 73-page source/generator is not in the repository or supplied source inventory. A live HTML capture does not replace those owner-requested source-level artifacts. Detailed reconciliation: A2-93-ROW-FINAL-EVIDENCE-RECONCILIATION-2026-12-14.md.

**Status: 93-row evidence/decision reconciliation COMPLETE; A2 overall PARTIAL / SOURCE-DEPENDENT.** No Issue comment or Board change.
