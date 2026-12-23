# C2 Preview Direct VirtualHost Readiness — 2026-12-23

**Evidence:** [Owner-run PowerShell 5.1 rerun](../A-23-DEC/Task15-C2-Preview-Safety-Audit-Rerun.txt)  
**Execution time:** 2026-12-23 14:47:25 +03:30  
**Disposition:** `PREVIEW_PARTIALLY_READY_DIRECT_VHOST_TEST_PENDING`  
**Scope:** Read-only reconciliation of Apache runtime, active XAMPP configuration, VirtualHosts, local Host mappings, Preview file fixture, PHP CLI and prior HTTP observations.

## 1. Executive result

The rerun corrects an important finding from the earlier 14:41 audit: the active XAMPP Apache process is listening on ports **80 and 443**, not only 8080. The earlier 8080 listener (PID 5256) belongs to a different process and is not the Apache process identified in this rerun. The configured `Listen 80` and both `*:80` VirtualHosts therefore match the observed Apache listener. `httpd.exe -t` returned `Syntax OK` (exit 0), and `httpd.exe -S` lists both expected name-based VirtualHosts.

This resolves the previously reported Apache listener/VirtualHost port mismatch. It does **not** make Preview ready: the Preview hostname is still absent from the Windows Hosts file, and four required fixture files are missing from the Preview directory. The next required gate is a direct loopback request with an explicit Host header, which has not yet been executed.

## 2. Confirmed runtime and Apache configuration

- XAMPP Apache parent process: PID `20448`, executable `C:\\xampp\\apache\\bin\\httpd.exe`.
- Apache child process: PID `12932`, command line `httpd.exe -d C:/xampp/apache`.
- Apache listeners: `0.0.0.0:80`, `[::]:80`, `0.0.0.0:443`, `[::]:443`, owned by PID `20448`.
- `C:\\xampp\\apache\\conf\\httpd.conf`: `Listen 80`; includes `httpd-vhosts.conf` and SSL configuration.
- `httpd-vhosts.conf`: `rajtm.local` and `rajtm-local.test` are both declared on `*:80`.
- `httpd.exe -t`: `Syntax OK`, exit code 0.
- `httpd.exe -S`: confirms `rajtm.local` and `rajtm-local.test` on port 80.
- PHP CLI: `PHP 8.2.12`, successfully executed from the XAMPP PHP binary.

The separate listener on port 8080 (PID 5256) must not be attributed to Apache based on the earlier audit; the current process/listener evidence identifies Apache PID 20448 on 80/443.

## 3. VirtualHost and hostname state

| Hostname | VirtualHost DocumentRoot | Hosts mapping | Assessment |
|---|---|---|---|
| `rajtm.local` | `C:/xampp/htdocs/rajtm` | `127.0.0.1` | Source-project vhost; not the Preview |
| `rajtm-local.test` | `C:/xampp/htdocs/rajtm-local` | Missing | Correct Preview vhost target, but hostname does not resolve |

The source-project vhost must not be used for C2 Preview patching. The Preview hostname still needs a loopback mapping, but no Hosts-file change has been made in this rerun.

## 4. Preview fixture inventory

| File | Project | Preview | Result |
|---|---|---|---|
| `blog.php` | Present | Present; SHA-256 `D27998B31DBD698E8196D48DFC6126C6384EAF1905121995C404824245F95A0` | MATCH |
| `blogmaker/posts.json` | Present | Present; SHA-256 `73A3750CC2266A2148B4F17E76D4D7C8285D3232290BC50E562FE077307F4E1E` | MATCH |
| `assets/rajh-demo.js` | Present | Missing | BLOCKER |
| `assets/rajh-demo.css` | Present | Missing | BLOCKER |
| `demos/tala-javaher/index.html` | Present | Missing | BLOCKER |
| `.htaccess` | Present | Missing | BLOCKER |

The two matching hashes establish identity only for those two files. They do not prove that the entire Preview tree is synchronized or that the copies match Production.

## 5. Rewrite and prior HTTP observations

The source project's `.htaccess` contains a force-HTTPS rule that can redirect requests to `https://rajtm.ir` when HTTPS is off. The prior 14:47 audit used `Invoke-WebRequest`, which followed redirects: requests for `http://rajtm.local/` and `http://localhost/` ended at `https://rajtm.ir/` and returned a response with `Server: nginx`.

Those responses are **not local Preview passes**. The next direct test must connect to `127.0.0.1`, set the intended `Host` header, disable proxy use, and refuse redirects. This will distinguish an Apache response from a redirect to Production without relying on DNS resolution. No direct Host-header probe has yet been run in the evidence supplied here.

## 6. Current gate matrix

| Gate | Result | Status |
|---|---|---|
| Apache process identified | PID 20448 | PASS |
| Apache listener / vhost port alignment | 80 / `*:80` | PASS |
| Apache syntax and vhost map | Syntax OK; expected vhosts listed | PASS |
| PHP CLI | 8.2.12 | PASS |
| Blog PHP and posts data match | 2/2 hashes match | PARTIAL |
| Tala page and shared toolbar assets in Preview | 0/3 present | BLOCKED |
| Preview hostname resolves to loopback | No Hosts entry | BLOCKED |
| Direct request reaches Preview vhost | Not yet tested | NOT TESTED |
| Final URL remains local; no Production redirect | Not yet tested with redirect disabled | NOT TESTED |
| C2 patch and browser retest | Not started | NOT STARTED |

## 7. Required next actions

1. Run the separate direct VirtualHost test using `curl.exe` against `127.0.0.1`, explicit `Host: rajtm-local.test`, `--noproxy "*"` and `--max-redirs 0`. Test Preview root, `/blog.php`, Tala path and the source-project vhost for comparison. Capture response headers, curl exit codes and Apache log tails.
2. If the direct request reaches the Preview vhost, then separately stage the missing approved files into the Preview fixture and verify their SHA-256 values. Do not copy or edit the source project's `.htaccess` as a shortcut.
3. Only after fixture completeness and local-only routing are positively verified, prepare the Preview-only rewrite/configuration isolation, then apply the two C2 patches locally with diffs and rollback copies.
4. Run PHP/static checks and same-condition browser/performance regression tests. Production deployment remains a separate explicit approval gate.

## 8. Safety boundary

This rerun was read-only. It made no project-file, Preview-file, Apache configuration, Hosts-file, Production, hosting, DNS, cache, GTM, robots, sitemap, indexing, GitHub Issue or Project Board changes. No C2 patch or deployment is authorized by this report.

**Current C2 disposition:** Preview setup remains blocked pending direct VirtualHost proof, missing fixture files, and verified local-only routing. The earlier claim of an Apache port mismatch is superseded by this 14:47 process-level evidence.
