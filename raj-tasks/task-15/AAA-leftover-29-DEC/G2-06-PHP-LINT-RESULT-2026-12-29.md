# G2-06 — PHP syntax validation result

**Date:** 2026-12-29  
**Scope:** Owner-run PHP CLI syntax check against the source backup at `D:\سورس سایت راژ\public_html`  
**PHP executable used:** `C:\xampp\php\php.exe` (as specified in the previously supplied command)  
**Method:** `php -l` per discovered PHP file; owner supplied the complete console output.

## Result

**PASS — 25/25 reported PHP files returned `No syntax errors detected`.**

### Raj Lead Tracker — 14 files

- `dashboard.php`
- `followups.php`
- `index.php`
- `lead.php`
- `leads.php`
- `api/activities.php`
- `api/dashboard.php`
- `api/followups.php`
- `api/leads.php`
- `config/database.php`
- `includes/bootstrap.php`
- `includes/functions.php`
- `includes/views/footer.php`
- `includes/views/header.php`

### Raj Chatbot — 11 files

- `api.php`
- `bootstrap.php`
- `config.php`
- `crm_adapter.php`
- `db.php`
- `engine.php`
- `install.php`
- `knowledge.php`
- `lead.php`
- `log.php`
- `security.php`

## Evidence interpretation and limits

This establishes that PHP's parser accepted each listed file under the PHP CLI version used for the check. It does **not** establish runtime correctness, compatibility with the production PHP version, successful database connectivity, schema/column compatibility, API authorization, CSRF/rate-limit behavior, or successful Chatbot-to-CRM data flow.

The owner-provided output is the evidence source. No claim is made that files outside the listed 25 were linted.

## G2-06 disposition

- PHP syntax sub-check: **PASS (OWNER-RUN CLI EVIDENCE, 25/25)**.
- CRM table existence: separately **OWNER-VERIFIED / PASS (VISUAL EVIDENCE)**.
- Runtime/configuration/integration checks: **OPEN / NOT TESTED**.
- Do not repeat this lint run unless source files change or a concrete PHP-version compatibility issue is identified.

No source files, database, Preview, or Production configuration were changed. No database connection, SQL, migration, import, truncate, deployment, or Board/Issue comment was performed.
