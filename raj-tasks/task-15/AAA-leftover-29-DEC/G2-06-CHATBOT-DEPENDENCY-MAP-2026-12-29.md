# G2-06 — Chatbot static dependency map

**Date:** 2026-12-29  
**Scope:** Owner-run, read-only inspection of the Chatbot source backup at `D:\سورس سایت راژ\public_html\raj-chatbot`.  
**Evidence type:** Owner-provided PowerShell output. This is a static include/require map and root-file inventory, not a runtime test.

## Inventory

The owner inventory reports 15 root files:

- PHP: `api.php`, `bootstrap.php`, `config.php`, `crm_adapter.php`, `db.php`, `engine.php`, `install.php`, `knowledge.php`, `lead.php`, `log.php`, `security.php`.
- Front-end: `index.html`, `chatbot.css`, `chatbot.js`.
- Backup file: `.htaccess.bak`.

## Observed static include/require relationships

| Entry/source | Observed dependency |
|---|---|
| `api.php` | `bootstrap.php` |
| `bootstrap.php` | `log.php`, `security.php`, `db.php`, `knowledge.php`, `engine.php`, `crm_adapter.php` |
| `engine.php` | `$GLOBALS['RAJ_CONFIG_FILE']` (dynamic/configured path); `config.php`; `knowledge.php` |
| `install.php` | `log.php`, `security.php`, `db.php`, `engine.php`, `crm_adapter.php` |
| `lead.php` | `bootstrap.php` |

## Interpretation

1. The ordinary API path enters through `api.php` → `bootstrap.php`, which loads the security, logging, database, knowledge, engine and CRM adapter modules.
2. `engine.php` has an additional configured dependency through `$GLOBALS['RAJ_CONFIG_FILE']`. The provided grep output does not resolve its runtime value or prove that the target file exists in Source or Preview.
3. `install.php` is a separate installation/maintenance entry point. Its presence in the static map does not mean it should be invoked during this audit.
4. The owner inventory confirms these 15 files exist in the Source backup only. It does not establish Preview parity, complete transitive dependencies (including CSS/JS/image/font references), or runtime readiness.
5. The static scan can miss computed paths, conditional includes, autoloading, dynamically selected files and browser-side requests.

## G2-06 disposition

- Static PHP include/require map: **OWNER-REPORTED / CAPTURED**.
- Source root inventory: **OWNER-REPORTED / 15 FILES**.
- Dynamic `RAJ_CONFIG_FILE` target: **OPEN / NOT RESOLVED**.
- Source-to-Preview missing/extra/hash comparison: **OPEN / NOT RUN IN THIS STEP**.
- Runtime/API/DB/Network/Console behavior: **OPEN / NOT TESTED**.

## Next bounded action

Perform one read-only Source-versus-Preview inventory for the Chatbot directory, recording relative path, file size and SHA-256, and separately resolve the configured `RAJ_CONFIG_FILE` target without printing credentials or secret values. Do not copy files, run `install.php`, connect to the database, or change configuration as part of that inventory.

No source or Preview files, database, hosting configuration, Apache/Hosts settings, Production, Issue state or Team Board were changed. No Board/Issue comment was posted.
