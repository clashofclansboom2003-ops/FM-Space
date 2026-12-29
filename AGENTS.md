# Touchline Index

Mobile-first FM27 player database for PC and Touch. Next.js App Router, React, TypeScript. Treat demo data as fictional.

## Everyday replies

Read and apply `.agents/skills/caveman/SKILL.md` by default for every casual exchange, quick question, small task reply and routine update. No trigger phrase needed. Answer first, keep the facts and use plain English.

For major tasks, give as much detail as needed. Resume Caveman on the next routine reply unless the user requested normal mode or turned it off. Keep code, documentation and commits in standard prose.

## Coding philosophy

Always read and apply `.agents/skills/ponytail/SKILL.md` in full mode for every coding task unless explicitly instructed otherwise.

Preserve functionality, security, accessibility and correctness. Simplify implementation without reducing feature quality or completeness.

## Before repository work

Skip these Git steps for conversation alone.

1. Run `git status --short`. If the checkout is empty, stop and report it.
2. Stay on the current branch (`work` is normal). Even with local edits, run `git fetch origin main`, then `git merge --ff-only origin/main`. On either failure, stop and report the exact error with secrets removed. Preserve local and untracked files. Never force a sync.
3. Compare `git rev-parse HEAD` and `git rev-parse origin/main`. If different, report both and stop. Only claim a match when equal. Report remaining local changes separately.
4. Before implementation, read `docs/development-notes/latest.md`. For Next.js changes, read the relevant guide in `node_modules/next/dist/docs/`.

## Repo map

[Every tracked file](docs/repo-map.txt) has one exact path from the repo root. Search it by filename or folder. For new local files use `git ls-files --others --exclude-standard`.

| Task | Start here |
| --- | --- |
| Search and profiles | `src/app/page.tsx`, `src/app/players/[edition]/[update]/[id]/page.tsx` |
| Info pages, shared UI, errors | `src/app/[info]/page.tsx`, `src/app/layout.tsx`, `src/app/style.css`, `src/app/error.tsx`, `src/app/not-found.tsx` |
| Player logic | `src/features/players/` contains catalog, scoring, search, forms, charts, motion and import validation |
| Postgres and demo data | `src/server/players.ts`, `src/server/fixtures.ts`, `src/features/players/demo-scouting.ts` |
| Schema, import and launch | `database/001_player_snapshots.sql`, `scripts/import.mjs`, `docs/data-and-launch.md` |
| SEO | `src/server/sitemap.ts`, `src/app/sitemap.xml/route.ts`, `src/app/player-sitemaps/[page]/route.ts`, `src/app/robots.ts` |
| Media and visual references | `public/football/`, `public/fonts/`, `docs/screenshots/` |
| Tests and tooling | `tests/*.test.mjs`, `tests/browser.mjs`, `package.json`, `next.config.ts`, `.github/workflows/` |

## Other skills

Match the requested name or folder to its exact path. Read that file directly. Never choose by filename alone.

| Skill name | Use | File |
| --- | --- | --- |
| `frontend-design` | UI design | `.agents/skills/frontend-design/SKILL.md` |
| `vercel-react-best-practices` | React performance (`react-best-practices`) | `.agents/skills/react-best-practices/SKILL.md` |
| `reanimate` | Motion and visual references | `.agents/skills/reanimate/SKILL.md` |
| `supabase-postgres-best-practices` | Supabase / Postgres | `.agents/skills/supabase-postgres-best-practices/SKILL.md` |
| `token-efficiency` | Efficient context use | `.agents/skills/token-efficiency/SKILL.md` |

For UI work, read `frontend-design`. Use plain CSS, keep phone and iPad layouts accessible and responsive, and skip design essays and wireframes. Leave Tailwind unconfigured unless asked.

## Google Stitch

Use remote MCP project Touchline Index (`11324617814023282258`). POST JSON-RPC to `https://stitch.googleapis.com/mcp`, calling `tools/list` before `tools/call`. Send `X-Goog-Api-Key: $STITCH_API_KEY`, `Content-Type: application/json` and `Accept: application/json, text/event-stream`. On failure, stop and report the exact redacted error. Never invent a design.

## Checks and handoff

- Node 22.18+. Install with `npm ci`. Checks are `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`.
- For `npm run test:e2e`, run the demo on port 3000 with Chromium at `/usr/bin/chromium` or set `CHROMIUM_PATH`.
- Ask before database changes, new dependencies or data overwrites. Separate PC and Touch, retain snapshots and never present unverified or fictional data as real.
- Never print or commit secrets. Commit or push only when asked. Set local Git identity to `clashofclansboom2003-ops` / `341032004+clashofclansboom2003-ops@users.noreply.github.com` before committing. Exclude Next.js additions to this file unless requested.
- Update the handoff after changes. After staging file additions, moves or deletions, refresh the map from the root with `git ls-files > docs/repo-map.txt` and include it with the changes.
- Keep replies short. Report only checks actually run.
