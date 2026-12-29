# G2-06 — Chatbot Source / Preview Audit
Date: 2026-12-29
Scope: Read-only comparison of `D:\سورس سایت راژ\public_html\raj-chatbot` against `C:\xampp\htdocs\rajtm-local\raj-chatbot`.

## Results
- Source files: 19
- Preview files: 11
- Missing from Preview: 8
- Extra in Preview: 0
- Different SHA-256 among common files: 0

The 11 files present in both locations are byte-identical by SHA-256. No unexpected Preview-only files were reported.

## Missing paths and classification
| Path | Initial disposition |
|---|---|
| `.htaccess.bak` | Backup artifact; do not copy as an active config |
| `config.php` | Application configuration; inspect safely before deciding whether Preview needs a local-only version |
| `index.html` | Potential public entry/UI asset; inspect links and intended routing before copying |
| `install.php` | Installer; do not execute. Determine whether it is required at runtime or should remain excluded |
| `logs\.htaccess` | Runtime/log-directory protection; inspect whether Preview has a corresponding protected logs directory |
| `logs\chatbot-2026-10-06.log` | Historical runtime log; do not copy |
| `logs\rl-802cb9d328db0c25a183734a8a59c4a4e0dda11e.json` | Runtime/rate-limit state; do not copy |
| `logs\rl-c49272d8e33a7782c07644d50121ee6cad111eff.json` | Runtime/rate-limit state; do not copy |

## Configuration reference finding
The scan found only two references, both in `engine.php`: it checks whether `$GLOBALS['RAJ_CONFIG_FILE']` is set and points to an existing file, then requires that path. No assignment to `RAJ_CONFIG_FILE` was found in the scanned PHP files. This does **not** prove the variable is unset at runtime; it may be injected by an external bootstrap/server context. Its actual runtime value remains unresolved.

## Decision
Do not bulk-copy the eight missing paths. The zero-hash-difference result is strong evidence that the shared 11-file subset is synchronized. The remaining work is a bounded, read-only inspection of the three application files (`config.php`, `index.html`, `install.php`) and the logs-directory protection rule. Exclude the backup and runtime log/state files from deployment unless a separate, explicit requirement emerges.

## Next step
Run one safe inspection that reports:
1. `config.php` structural keys and whether it contains secrets, without printing secret values;
2. `index.html` local asset/link targets;
3. `install.php` whether it is guarded, destructive, or intended for one-time setup (do not execute it);
4. `logs/.htaccess` directives;
5. whether Preview's chatbot folder already has a `logs` directory and protection file.

No files were copied or modified. No database connection/import or installer execution occurred. No Production, hosting, Apache/Hosts, Issue, or Team Board state was changed. No Team Board comment was posted.
