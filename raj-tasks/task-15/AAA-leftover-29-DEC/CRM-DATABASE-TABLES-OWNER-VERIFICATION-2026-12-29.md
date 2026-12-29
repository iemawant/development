# Task 15 — CRM database table existence verification

**Date:** 2026-12-29  
**Workstream:** G2-06 — Chatbot / CRM integration audit  
**Environment:** Owner-provided screenshot of the database administration panel  
**Database shown:** `rajtmir_rajcrm`  
**Verification type:** Visual owner evidence; read-only

## Result

The owner confirmed that all four CRM tables are present in the database:

| Table | Result |
|---|---|
| `leads` | PRESENT |
| `activities` | PRESENT |
| `followups` | PRESENT |
| `project_status_history` | PRESENT |

The screenshot visibly shows the database node `rajtmir_rajcrm` and the four table names in its table tree. This closes only the narrow question of table existence.

## Important schema separation

The separately inspected file `arshia/database/schema.sql` defines the Arshia internship/work-management schema (`users`, `auth_attempts`, `user_profiles`, `goals`, `skills`, `skill_milestones`, `weekly_plans`, `weekly_outcomes`, `tasks`, `task_logs`, `weekly_reviews`). It is not the CRM schema and must not be used as evidence that CRM tables are missing.

The CRM application source and configuration refer to database `rajtmir_rajcrm`; the CRM README and configuration state that the four CRM tables are pre-existing and are not created or altered by the application.

## Evidence boundary

**Verified:** the four named tables are visible under the configured database in the owner's database administration screenshot.

**Not verified by this screenshot:** database credentials/connectivity from PHP, table columns/types/indexes/foreign keys, data integrity, API behavior, CRUD operations, authentication/authorization, or end-to-end Chatbot-to-CRM integration.

No database connection was made by this review. No SQL, migration, import, truncate, schema change, application change, or production change was performed. No credentials or secrets are recorded here.

## G2-06 disposition

- Database table-existence sub-check: **OWNER-VERIFIED / PASS (VISUAL EVIDENCE)**.
- CRM schema compatibility and runtime integration: **OPEN / NOT TESTED**.
- Do not repeat database discovery scripts or table-existence checks unless new contradictory evidence appears.
- Continue G2-06 only against the remaining concrete gates: safe config/environment separation, required-file dependency review, explicit PHP lint on the owner's machine, and a controlled non-destructive API/integration check if it remains within acceptance scope.

**Source context:** owner-provided screenshot in the 2026-12-29 conversation; read-only source inspection outputs supplied by the owner for `.dev/database.local.php`, `raj-lead-tracker/config/database.php`, `raj-lead-tracker/README.md`, `.dev/test_crm.py`, and `arshia/database/schema.sql`.
