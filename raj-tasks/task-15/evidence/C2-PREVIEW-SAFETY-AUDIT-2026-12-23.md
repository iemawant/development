# C2 Preview Safety Audit — 2026-12-23

**Execution evidence:** [Owner-run PowerShell 5.1 audit output](../A-23-DEC/C2-Preview-Safety-Audit.txt)  
**Execution timestamp:** 2026-12-23 14:41:35 +03:30  
**Disposition:** `BLOCKED_PREVIEW_NOT_READY`  
**Scope:** Read-only inspection of local project/preview paths, critical-file hashes, Apache vhosts/ports, Hosts mappings, rewrite rules and local HTTP(S) reachability.

## 1. Executive result

The audit completed without modifying project files. It did not apply a patch, deploy to Production, or intentionally send a Production request.

**Preview is not yet safe or operational for C2 patching and retesting.** The current evidence establishes two exact file matches between the project and Preview, but the Preview directory is incomplete, the configured Preview hostname does not resolve locally, and Apache's observed listening port does not match the VirtualHost port declarations. All tested HTTP(S) endpoints failed to connect or resolve.

No C2 patch or before/after retest should proceed until the Preview environment is made complete and a local-only request is positively demonstrated.

## 2. Environment and source identity

- Project root: `C:\xampp\htdocs\rajtm`
- Preview root: `C:\xampp\htdocs\rajtm-local`
- PowerShell: Windows PowerShell 5.1.26100.10248
- Project root exists; reported top-level item count: 36.
- Preview root exists; reported top-level item count: 5.

### Critical-file SHA-256 comparison

| File | Project SHA-256 | Preview SHA-256 | Result |
|---|---|---|---|
| `blog.php` | `D27998B31DBD698E8196D48FDFC6126C6384EAF1905121995C404824245F95A0` | Same | MATCH |
| `blogmaker/posts.json` | `73A3750CC2266A2148B4F17E76D4D7C8285D3232290BC50E562FE077307F4E1E` | Same | MATCH |
| `assets/rajh-demo.js` | `14BF3AFCF43E0E95D984EDCB29D0F81606600489EA632CB17B508E06D459ECF6` | NOT_FOUND | MISSING |
| `assets/rajh-demo.css` | `5C244C52394AB34C190CC04A3716EBC7990A88C23FD76FC0EDD76DA1745BE39E` | NOT_FOUND | MISSING |
| `demos/tala-javaher/index.html` | `3444CF73BF90ADDAA4D42A7FEC41BCA87185059E83CA92C9DF53B77747F84DFF` | NOT_FOUND | MISSING |
| `.htaccess` | `663078B6DA69D11DB3A4A32B6F4FDBC5688450A96D732563E6302C92C81BD67A` | NOT_FOUND | MISSING |

The two matching hashes prove byte identity for those two files only. They do **not** establish that the Preview is a complete or synchronized copy of the project, nor that either copy matches current Production.

## 3. Apache and hostname findings

### VirtualHost configuration

The captured `httpd-vhosts.conf` contains:

- `rajtm.local` on `<VirtualHost *:80>`, with DocumentRoot `C:/xampp/htdocs/rajtm` (the project/source directory).
- `rajtm-local.test` on `<VirtualHost *:80>`, with DocumentRoot `C:/xampp/htdocs/rajtm-local` (the Preview directory).

### Hosts file

- `rajtm.local` is mapped to `127.0.0.1`.
- `rajtm-local.test` has no mapping in the captured Hosts file.

### Listening port

The audit found a listener on port `8080` (PID `5256`). It did not report a listener on ports `80`, `443`, or `8443`.

**Configuration mismatch:** the captured VirtualHosts are declared on port 80, but the observed listener is on 8080. This is consistent with the failed local HTTP probes. The audit does not establish which Apache configuration file or service instance owns PID 5256; that must be checked before changing configuration.

### HTTP(S) probes

| Target | Result |
|---|---|
| `http://rajtm.local/` | CONNECTION_FAILED |
| `http://rajtm-local.test/` | CONNECTION_FAILED — hostname unresolved |
| `http://localhost/` | CONNECTION_FAILED |
| `https://rajtm.local/` | CONNECTION_FAILED |
| `https://rajtm-local.test/` | CONNECTION_FAILED — hostname unresolved |

No successful local HTTP response, response status, or final URL was obtained. Therefore no redirect behavior was observed in this run.

## 4. Rewrite and PHP findings

- The source project's root `.htaccess` contains a force-HTTPS rule: when `%{HTTPS} !=on`, it redirects to `https://rajtm.ir%{REQUEST_URI}`. The rule is not restricted to the production hostname in the captured excerpt.
- Since the HTTP probes did not reach Apache, this audit does not prove whether that redirect is currently executed in the local environment.
- PHP was not found through PATH. The audit identified `C:\xampp\php\php.exe` as a candidate binary, but did not execute it or verify its version.

**Safety implication:** do not use the project-root VirtualHost (`rajtm.local`) as the C2 Preview. It points to the source directory, and the source `.htaccess` includes a host-agnostic HTTPS redirect condition. Do not weaken or modify the Production-bound rewrite behavior as an unreviewed shortcut.

## 5. C2 impact

### Blog Hub LCP

The Preview contains byte-identical copies of `blog.php` and `blogmaker/posts.json`, which is a useful starting point for the Blog Hub candidate. However, the web server cannot currently serve the Preview, so PHP rendering, eager/high-priority markup checks, dynamic newest-post behavior, and a comparable Lighthouse/Performance retest have not been performed.

### Tala Javaher CLS

The required Tala page and shared toolbar assets are absent from the Preview according to the hash audit. The Preview is therefore not a valid test fixture for the Tala correction. No JS/CSS patch or CLS retest is possible until the required files are staged and verified.

## 6. Required remediation before the next C2 test

1. Identify the Apache process/service behind PID `5256` and confirm the active Apache configuration and actual Listen directives. Do not assume the XAMPP control panel's displayed settings are the active configuration.
2. Choose one dedicated Preview hostname and ensure its VirtualHost port matches the confirmed Apache listener. Prefer a Preview-only hostname; do not route Preview traffic to the project/source DocumentRoot.
3. Map that Preview hostname to `127.0.0.1` in the Windows Hosts file.
4. Populate the Preview with the complete, approved test fixture. At minimum include the Blog Hub PHP/data dependencies and the Tala HTML, CSS, JS and shared `rajh-demo.js` / `rajh-demo.css` assets. Preserve directory structure and verify hashes for every critical file against the intended source snapshot.
5. Ensure the Preview's local routing does not redirect to `rajtm.ir`. Any local-only rewrite exception must be isolated to the Preview configuration and must never be copied to Production.
6. Run a new read-only verification proving that the Preview hostname resolves to loopback, the request reaches the intended Preview VirtualHost, and the final URL remains local. Record HTTP status, server identity/DocumentRoot evidence, and redirect chain.
7. Only after these gates pass, apply the two C2 candidate patches in Preview, run syntax/static checks, and capture same-condition before/after traces.

## 7. Acceptance matrix

| Gate | Result | Disposition |
|---|---|---|
| Audit was read-only | YES | PASS |
| Project files modified | NO | PASS |
| Production deployment performed | NO | PASS |
| Blog PHP hash matches Preview | YES | PASS (single file) |
| Blog data hash matches Preview | YES | PASS (single file) |
| Tala page/shared assets present in Preview | NO | FAIL |
| Preview hostname resolves locally | NO for `rajtm-local.test` | FAIL |
| Apache listener matches VirtualHost port | No; 8080 observed vs *:80 vhosts | FAIL |
| Local HTTP(S) reachability | All probes failed | FAIL |
| PHP CLI verified/executed | NO | NOT TESTED |
| C2 patch applied / before-after retest | NO | NOT STARTED |

## 8. Final disposition

**C2 Preview setup: BLOCKED — NOT READY.**

The audit is complete as a read-only environment assessment. It is not evidence that the Preview works, that the full source snapshot is synchronized, or that either C2 issue has been fixed. The next task is to correct and verify the isolated Preview environment; only then should local patching and retesting begin.

No Production files, hosting settings, DNS, cache, GTM, robots, sitemap, indexing settings, or GitHub Issue/Project status were changed by this audit.
