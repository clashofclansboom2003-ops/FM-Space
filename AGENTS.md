# FM27 Companion Agent Instructions

## Repository Map
- `src/app/`: Next.js routes, layouts, error pages and styles. Player detail routes live in `src/app/players/`; sitemap and robot routes are here too.
- `src/features/players/`: player catalog, import schema, scoring, search logic and search form.
- `src/server/`: player data access, fixtures and sitemap generation.
- `database/`: SQL schema and migrations. Changes require approval.
- `tests/`: Node tests (`import.test.mjs`, `scoring.test.mjs`) and browser checks (`browser.mjs`).
- `scripts/`: data import scripts.
- `public/`: static assets, including football imagery.
- `docs/`: product and data documentation. `docs/development-notes/latest.md` is the handoff.
- Root `package.json` defines commands; `package-lock.json` pins npm dependencies.

## Navigation Rule
Always use this Repo Map to go straight to target files—never run broad directory scans or explore folders already mapped here, and use rg for exact line numbers before reading files.

## Exact Commands
- Single-file import test: `node --test --experimental-strip-types tests/import.test.mjs`
- Single-file scoring test: `node --test --experimental-strip-types tests/scoring.test.mjs`
- Build: `npm run build`
- Lint: `npm run lint`
- Type check: `npm run typecheck`
- Browser check: `npm run test:e2e`

## Ignore
- Generated/build folders: `node_modules/`, `.next/`, `out/`, `.vercel/`.
- Generated TypeScript files: `next-env.d.ts`, `*.tsbuildinfo`.
- Environment files: `.env*`, except `.env.example`.
- Lockfiles: `package-lock.json`, `npm-shrinkwrap.json`, `yarn.lock`, `pnpm-lock.yaml`, `bun.lock`, `bun.lockb`.

## Project Rules
- Read `README.md` before changing features or architecture. Respect existing architecture and preserve authentication, data isolation and historical player snapshots.
- Never overwrite user data without explicit approval. Database changes require approval.
- Preserve working functionality and design conventions. Avoid unrelated refactoring and dependencies.
- Do not install test packages or frameworks without explicit approval. Never claim tests passed unless run.
- Load `.agents/skills/` only when relevant.
- FM27 means FM27 Touch on Apple Arcade. Respect Touch features and limits. Read `docs/fm27-touch-reference.md` when present.

## Google Stitch
Stitch is an online service (a remote MCP server). Do not search the repo for it. For any mention of Stitch, connect like this:
- Endpoint: `https://stitch.googleapis.com/mcp` (HTTP POST, JSON-RPC).
- Key: the `STITCH_API_KEY` environment variable is already set. Send it as the `X-Goog-Api-Key` header. Never print or commit it.
- First call `tools/list` to see the available tools, then use `tools/call`.
- To find a project or screen: list all projects, match by name, then list that project's screens. Never guess IDs.
- If a request fails, report the exact error (without the key) and stop. Do not invent a design.

## Session and Delivery
- Check branch and working tree before edits. Preserve local changes and do not claim sync or verification without checking.
- For project changes, update `docs/development-notes/latest.md` with changes, verification and remaining work. Review the diff before committing.
- Verify repo-local git identity as `clashofclansboom2003-ops` and `341032004+clashofclansboom2003-ops@users.noreply.github.com` before committing.
- Commit and push to `main` only when instructed. Pushing may deploy to Vercel.
- Keep secrets and personal data out of commits and reports.
- Final reports should state changes, verification, limitations and commit ID when applicable. For visible UI changes, say what to tap to check them.

## Communication Rule
Keep all final responses and status updates ultra-concise (short bullet fragments, zero filler or pleasantries). However, for complex multi-file tasks or architectural planning, briefly outline your step-by-step plan first before writing code.

## Stack & UI Rules
- Stack: Next.js 16.5.3 (App Router), React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.5 (`@tailwindcss/postcss`, CSS-first `@theme` only—never `tailwind.config.js`), Supabase (`@supabase/supabase-js`, `@supabase/ssr`), `pg`, Zod, ESLint 9, Playwright + `axe-core`.
- Google Stitch & Frontend Design Rule: Whenever building or updating UI from a Google Stitch layout, automatically apply the `frontend-design` skill's visual craft and anti-template rules, **skip all written brainstorm prose, ASCII wireframes, and design essays**, and output clean, responsive, accessible Tailwind v4 code directly.
