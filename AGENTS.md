# Touchline Index: Agent Instructions

## Project
Mobile-first player database for Football Manager 2027 (PC and Touch). Next.js App Router, React, TypeScript. Runs on fictional demo data unless configured otherwise. This repo has existing code; if your checkout looks empty, stop and say so.

## Where things are
- `src/app/`: pages, routes, `layout.tsx`, `style.css`
- `src/features/players/`: catalog, scoring, search, import schema
- `src/server/`: data access (`pg`), fixtures, sitemap
- `database/`, `scripts/import.mjs`: schema and import
- `tests/`: unit and browser tests
- `docs/data-and-launch.md`: data rules and launch
- `docs/development-notes/latest.md`: handoff, read before implementation work

## Start of every task
- Before other work, run `git status --short`.
- Always run `git fetch origin main`, even when local changes or untracked files exist.
- If fetching fails, report the exact error and stop. Do not claim the checkout is current.
- Run `git merge --ff-only origin/main`.
- Preserve all local changes and untracked files.
- If the merge fails, report the exact blocker and stop. Never reset, delete, or overwrite local work to force synchronization.
- The `work` branch is normal; stay on the current branch unless told otherwise.
- After merging, compare `git rev-parse HEAD` with `git rev-parse origin/main`.
- Only say the checkout matches the latest fetched `origin/main` if both hashes match.
- If the hashes differ, report that clearly and stop before implementation work.
- Report any remaining local changes separately; matching commit hashes does not mean the working tree is clean.

## Commands
- Requires Node 22.18 or newer
- Install: `npm ci`
- Check: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`
- Browser test: `npm run test:e2e` (needs the demo running on port 3000, and Chromium at `/usr/bin/chromium` or `CHROMIUM_PATH`)
- `npm run dev` may add Next.js blocks to this file. Do not commit them unless asked.

## Next.js
This version may differ from what you know. Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/`.

## UI
- Styling is plain CSS in `src/app/style.css`. Tailwind is installed but not set up; do not add it unless asked.
- For UI work, read `.agents/skills/frontend-design/SKILL.md`. No design essays or wireframes.
- Keep it responsive and accessible on phone and iPad.

## Google Stitch
Stitch is a remote MCP server, not a repo folder or a skill.
- Endpoint: `https://stitch.googleapis.com/mcp` (HTTP POST, JSON-RPC)
- Headers: `X-Goog-Api-Key: $STITCH_API_KEY`, `Content-Type: application/json`, `Accept: application/json, text/event-stream`
- Call `tools/list` first, then `tools/call`
- Project: Touchline Index, ID `11324617814023282258`
- On failure, report the exact error without the key and stop. Do not invent a design.

## Rules
- Ask before database changes, new dependencies or overwriting data.
- Keep PC and Touch data separate and keep old player snapshots.
- Never present fictional or unverified data as real.
- Never print or commit secrets.
- Commit or push only when asked. Before committing, set the repo git identity to `clashofclansboom2003-ops` / `341032004+clashofclansboom2003-ops@users.noreply.github.com`.
- After changes, update the handoff file.
- Only claim checks passed if you ran them.
- Keep replies short.
