# C2 Preview 403 Diagnosis — 2026-12-23

## Source
Owner-run PowerShell 5.1 read-only transcript: [Task15-C2-Preview-403-Diagnosis.txt](../A-23-DEC/Task15-C2-Preview-403-Diagnosis.txt), captured 2026-12-23 15:17:06–15:17:07 (+03:30).

## Findings

### Root 403 — cause identified
- Preview DocumentRoot is `C:/xampp/htdocs/rajtm-local` (vhost `rajtm-local.test`).
- The Preview root contains only `assets/`, `blog/`, `blogmaker/`, `blog.html`, and `blog.php`; it has no `index.php`, `index.html`, `index.htm`, or default index file.
- The Preview vhost's Directory block uses `Options FollowSymLinks` (does not enable `Indexes`), `AllowOverride None`, and `Require all granted`.
- Apache global DirectoryIndex candidates are configured, but none exists in Preview root.
- Therefore Apache has no index resource to serve and directory listing is disabled: this explains the root HTTP 403. This is a configuration/content finding, not an NTFS ACL denial.
- ACLs on `C:\xampp`, `C:\xampp\htdocs`, and Preview root grant inherited read/execute to BUILTIN\Users; no explicit deny was shown.

### Missing Preview fixtures
| Path | Project source | Preview | Result |
|---|---:|---:|---|
| `index.html` | present | absent | source SHA-256 `4FDB3053DFD96900D9C12EE178BBE520B8175242DD9344920CACB5028EE2F750` |
| `blog.php` | present | present | SHA-256 identical: `D27998B31DBD698E8196D48FDFC6126C6384EAF1905121995C404824245F95A0` |
| `blogmaker/posts.json` | present | present | SHA-256 identical: `73A3750CC2266A2148B4F17E76D4D7C8285D3232290BC50E562FE077307F4E1E` |
| `assets/rajh-demo.js` | present | absent | required fixture not staged |
| `assets/rajh-demo.css` | present | absent | required fixture not staged |
| `demos/tala-javaher/index.html` | present | absent | explains Tala route 404 |
| `.htaccess` | present | absent | Preview vhost also has `AllowOverride None`; source rewrite rules are not active in Preview |

### Interpretation and caveats
- Direct vhost curl results remain: Preview root 403, Preview `blog.php` 200, Tala path 404; project vhost `rajtm.local` redirects to Production (301).
- Preview `blog.php` and `posts.json` are byte-identical to source by SHA-256, but this does not establish that the complete Preview fixture is ready.
- Apache access.log tail does not contain matching 403/200/404 entries for the direct-host tests. Do not use that log tail to dispute the curl transcript; the vhost may log elsewhere or the log configuration may not capture these requests.
- Apache log warnings about unclean prior shutdown and the unrelated `www.example.com` TLS certificate name mismatch do not explain this HTTP 403.
- No local files, Apache configuration, Hosts file, Production, Issue or Project board were changed.

## C2 status
`ROOT_403_CAUSE_IDENTIFIED_NO_INDEX_AND_INDEXES_DISABLED; BLOG_PHP_PASS; TALA_FIXTURE_MISSING; PREVIEW_FIXTURE_INCOMPLETE`.

## Next controlled step
Before copying anything, inspect the source `index.html`, source `.htaccess`, and dependency references in the root HTML/JS/CSS. Then stage only the explicitly required fixture files into Preview (never Production), preserve before/after SHA-256 evidence, and repeat direct-host HTTP tests. Do not enable directory listing as a workaround; the correct fix is to stage the intended index file or an explicitly designed Preview landing page. Any file-copy step should be separately authorized and documented.
