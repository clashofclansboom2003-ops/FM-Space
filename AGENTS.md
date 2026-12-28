# FM27 Companion Agent Instructions

## Repository Map
- `package.json` and `package-lock.json`: npm scripts and dependency lock.
- Current `main` contains no application source or tests. Add source under `src/` and tests under `tests/` when introduced, then update this map.
- `src/app/`: Next.js App Router routes and pages (planned).
- `src/features/`: feature logic (planned).
- `src/lib/`: shared auth, calculations, database, image, utility and validation code (planned).
- `src/server/`: server jobs, repositories and services (planned).
- `database/`: migrations, schema and seed data. Changes require approval.
- `docs/`: requirements, architecture and development notes (planned).
- `public/`: static assets (planned). `output/`: generated PDF guides; do not edit by hand.
- `.agents/skills/`: optional skills. `.codex/`: configuration, edit only when asked.

## Navigation Rule
Always use this Repo Map to go straight to target files—never run broad directory scans or explore folders already mapped here, and use rg for exact line numbers before reading files.

## Commands
- Single-file test: `node --test tests/unit/<name>.mjs` (no test script or test files currently exist).
- Build: `npm run build`.
- Lint: unavailable, no lint script or linter configured.
- Development server: `npm run dev`.

## Project Rules
- Read `README.md` before changing features or architecture when it exists. Respect existing architecture and preserve authentication, data isolation and historical player snapshots.
- Never overwrite user data without explicit approval. Database changes require approval.
- Preserve working functionality and design conventions. Avoid unrelated refactoring and dependencies.
- Do not install test packages or frameworks without explicit approval. Never claim tests passed unless run.
- Load `.agents/skills/` only when relevant. For UI work or any mention of Google Stitch, load `$stitch` first.
- FM27 means FM27 Touch on Apple Arcade. Respect Touch features and limits. Consult `docs/fm27-touch-reference.md` when present.

## Ignore
- Generated/build folders: `.next/`, `out/`, `dist/`, `build/`, `coverage/`, `output/`.
- Dependency folders: `node_modules/`.
- Lockfiles: `package-lock.json`, `npm-shrinkwrap.json`, `yarn.lock`, `pnpm-lock.yaml`, `bun.lock`, `bun.lockb`.

## Session and Delivery
- Inspect working-tree status and current branch before edits. Preserve local changes. Do not claim sync or verification without checking.
- For project changes, update `docs/development-notes/latest.md` when that path exists, with changes, verification and remaining work. Review the diff before committing.
- Set and verify repo-local git identity as `clashofclansboom2003-ops` and `341032004+clashofclansboom2003-ops@users.noreply.github.com` before commits.
- Commit and push to `main` only when instructed. Pushing may deploy to Vercel.
- Keep secrets and personal data out of commits and reports.
- Final reports should state changes, verification, limitations and commit ID when applicable. For visible UI changes, say what to tap to check them.
