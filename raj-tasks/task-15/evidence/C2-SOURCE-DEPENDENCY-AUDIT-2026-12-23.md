# C2 Source Dependency Audit — 2026-12-23

## Input
Owner-run read-only PowerShell 5.1 transcript: [Task15-C2-Source-Dependency-Audit.txt](../A-23-DEC/Task15-C2-Source-Dependency-Audit.txt), 750 lines, captured 2026-12-23 15:19:18 (+03:30).

## Findings

### 1. Capture encoding limitation
The transcript's Get-Content output for the UTF-8 Persian index.html appears as mojibake (for example Ø±Ø§...). The raw transcript is therefore not a reliable representation for Persian text review. ASCII markup and URL references remain readable, but the HTML should be reread using explicit UTF-8 decoding before any content-level comparison or staging. Do not infer that the source file itself is corrupted from this console rendering.

### 2. Homepage dependencies
The source root contains index.html (27,213 bytes in the captured inventory). Its visible direct local dependencies include:
- /assets/img/raj-mark.png
- /assets/fonts/vazirmatn-arabic.woff2
- /assets/css/style.css
- /assets/css/raj-contact-dock.css
- /assets/img/work/raika_look.webp
- /assets/img/work/rafting_look.webp
- /assets/img/work/hamisa_look.webp
- /assets/img/raj-wordmark.png
- /assets/js/raj-contact-dock.js
- /raj-chatbot/chatbot.js
- /assets/js/main.js
The page also links to several root HTML routes (services, packages, work, process, blog, playground, about, contact, privacy) and external websites. The inventory output shows only root files/directories, not a complete transitive dependency manifest. A root-only index copy would not by itself make a complete preview.

### 3. Critical .htaccess isolation hazard
The source .htaccess includes HTTPS enforcement whenever %{HTTPS} !=on, redirecting to https://rajtm.ir%{REQUEST_URI}; canonical-host redirect from www.rajtm.ir to rajtm.ir; legacy demo redirects; blog.html to blog.php; and cache directives under mod_expires.

Do not copy this .htaccess into Preview or enable its rules unchanged. Its generic HTTPS condition would redirect HTTP Preview requests to the live Production hostname, defeating isolation. Preview vhost currently has AllowOverride None, so copying it would not activate the rules anyway. Any local rewrite behavior must be explicitly recreated in the Preview VirtualHost with local-only conditions after review; never weaken Production rules for this task.

### 4. Preview status remains incomplete
The previous diagnosis established that Preview root has no index candidate, and that blog.php and blogmaker/posts.json match source by SHA-256. Other C2 fixtures (shared demo JS/CSS and Tala page) were absent from Preview at the time of the prior audit. The current source-dependency transcript does not include fresh Preview hashes for the complete transitive dependency set.

### 5. C2 implementation boundaries
- Blog Hub: retain dynamic image URL/data; only the first/newest card may be made eager/high-priority after verifying the rendered ordering and data sort.
- Tala: shared toolbar JS/CSS and Tala HTML must be tested together; do not make a speculative fixed-height CSS change.
- Homepage root 403: missing index explains it, but a full homepage fixture requires its assets and linked routes; root index alone is not a complete preview.
- No source, Preview, Apache, Hosts, Production, Issue, or Project Board files/settings were changed during this audit.

## Next gate
Run a second read-only dependency inventory with explicit UTF-8 decoding and recursive local reference checks for index.html only if root landing-page validation is required; blog.php, blogmaker/posts.json, and all referenced Blog Hub assets/includes; and demos/tala-javaher/index.html, assets/rajh-demo.js, assets/rajh-demo.css, and their local dependencies.

The inventory must report source/Preview existence and SHA-256 per exact relative path. After that, stage a minimal approved fixture into Preview only, excluding source .htaccess, then repeat direct Host-header HTTP tests and browser retests. No patch should be applied until the isolated fixture is proven and a pre-patch backup/diff exists.