# Task 15 — C2 Local Pre-Patch Audit Result
**Date:** 2026-12-21  
**Source:** Owner-provided PowerShell transcript `Task15-C2-Final-PrePatch.txt` (610 lines).  
**Disposition:** Audit reviewed in full. No local source, hosting configuration, Production, Issue comment, or Project Board state was changed.

## 1. Confirmed source state (owner machine)

| File | SHA-256 | Last modified |
|---|---|---|
| `blog.php` | `D27998B31DBD698E8196D48FDFC6126C6384EAF1905121995C404824245F95A0` | 2026-11-26 12:07:35 |
| `blogmaker/posts.json` | `73A3750CC2266A2148B4F17E76D4D7C8285D3232290BC50E562FE077307F4E1E` | 2026-12-09 20:59:28 |
| `assets/rajh-demo.js` | `14BF3AFCF43E0E95D984EDCB29D0F81606600489EA632CB17B508E06D459ECF6` | 2026-11-14 14:27:37 |
| `assets/rajh-demo.css` | `5C244C52394AB34C190CC04A3716EBC7990A88C23FD76FC0EDD76DA1745BE39E` | 2026-10-22 17:36:19 |
| `demos/tala-javaher/index.html` | `3444CF73BF90ADDAA4D42A7FEC41BCA87185059E83CA92C9DF53B77747F84DFF` | 2026-12-03 12:48:15 |

These are the exact local files inspected by the owner on 21 Dec. They are not independently proven to be byte-identical to the current Production files. The owner’s explanation confirms the blog LCP image is dynamic and belongs to the newest article; the current JSON first entry is `digital-investment-roi.webp`, dated 2026-12-09.

## 2. Blog Hub — exact source defect confirmed

The current PHP loop iterates `$posts` in its existing order and emits every article image with `loading="lazy"`. There is no `fetchpriority` attribute and no first-card exception. The first five JSON records are in descending/equal publication date order; the first entry is the current newest article. The HTML output uses the image URL from each post record, so no image URL should be hardcoded.

**Minimal patch rule:** enumerate the same ordered `$posts` array; only index/key zero gets `loading="eager" fetchpriority="high"`; every subsequent card stays `loading="lazy"`. Preserve the existing dynamic `src`, escaping, alt text, and image geometry. Do not sort by an unverified date field or change pagination/order logic.

**Acceptance required:** PHP lint; rendered HTML proves exactly one article image is eager/high and all subsequent card images remain lazy; adding a new first record automatically transfers priority to its image; same-condition browser retest confirms the LCP candidate is the newest article image and no CLS regression.

## 3. Tala — mechanism confirmed, patch staging still requires a local/preview browser check

The local JS inserts a fixed toolbar and a normal-flow spacer at the beginning of `body` only after `DOMContentLoaded`. The spacer initially has zero height; `syncBannerHeight()` measures the toolbar and changes the spacer height afterward. The shared CSS initializes `--rajh-demo-banner-height: 0px`. This late insertion/measurement is a credible source-level CLS mechanism and matches the prior Trace stack. It does not prove that every measured `.worlds/.world` geometry change comes from this mechanism.

The preferred implementation remains: ensure the toolbar stylesheet is available before script execution and initialize the toolbar/spacer before the main page content enters normal flow (or server-render a stable placeholder/spacer before content). Do not merely assign an arbitrary fixed spacer height. Preserve toolbar responsive sizing, header behavior, and content visibility. Before accepting a fix, record computed styles and bounding boxes for `.worlds`, both `.world` anchors, and the header immediately before/after; retest on the same mobile viewport/network profile.

## 4. Local HTTP test failure — root cause identified

The transcript proves all tested HTTP hostnames (`localhost` and `rajtm.local`) receive a 301 to `https://rajtm.ir/` or the corresponding Production URL. The active root `.htaccess` contains:

```apache
RewriteCond %{HTTP_HOST} ^www\\.rajtm\\.ir$ [NC,OR]
RewriteCond %{HTTPS} !=on
RewriteRule ^ https://rajtm.ir%{REQUEST_URI} [R=301,L,NE]
```

The second condition applies to every HTTP host, including local development hostnames, because the rule has no local-host exclusion. Therefore the Local browser checks were not actually local and must not be used as patch validation.

The XAMPP vhost file also defines:
- `rajtm.local` → `C:/xampp/htdocs/rajtm`
- `rajtm-local.test` → `C:/xampp/htdocs/rajtm-local`

The hosts file maps `127.0.0.1 rajtm.local`. The vhost mapping is present; the root redirect rule is what sends the request away from Local. The HTTPS test for `rajtm.local` additionally fails certificate trust and is not a valid local test.

**Safe local-only correction path:** use a separate isolated preview copy and a preview-specific host/vhost (prefer `rajtm-local.test` with its own DocumentRoot) whose rewrite rules do not force the public canonical HTTPS hostname. If testing against the existing `rajtm.local` vhost, first back up its root `.htaccess` and add an explicit local-host exclusion to the HTTPS redirect condition; verify with `curl -I` that the request stays on `rajtm.local` before any browser test. Do not upload this local exception to Production. Do not modify the live host configuration as part of this audit.

## 5. Current disposition

| Work item | Result |
|---|---|
| Read and analyze the full owner transcript | COMPLETE |
| Confirm Blog Hub first-card lazy-loading issue | COMPLETE — source-level |
| Confirm dynamic newest-article image behavior | COMPLETE — owner confirmation + JSON order |
| Identify Tala toolbar insertion mechanism | COMPLETE — source-level mechanism |
| Identify why Local requests escaped to Production | COMPLETE — .htaccess HTTPS rule |
| Apply Blog Hub patch to a Local/Preview copy | NOT DONE — requires controlled patch staging |
| Apply Tala patch to Local/Preview | NOT DONE — requires controlled patch staging |
| PHP lint and rendered DOM acceptance tests | NOT DONE |
| Before/after Chrome Performance retests | NOT DONE |
| Production deploy / rollback / host changes | NOT DONE; no authorization inferred |
| C5 final acceptance package | BLOCKED by C2 retest and remaining manager decisions |

**Conclusion:** This transcript removes the need for more exploratory source-identification scripts. The next engineering step is a controlled Local/Preview patch and browser retest, not another audit script. Task 15 remains OPEN; C2 is not PASS and C5 is not complete.
