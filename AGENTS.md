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
- `docs/development-notes/latest.md`: handoff, read first

## Start of every task
- Before other work, run `git status --short`. If clean, run `git fetch origin main`, then `git merge --ff-only FETCH_HEAD`.
- The `work` branch is normal; stay on it unless told otherwise.
- If there are uncommitted changes, skip the update and say so. If it fails, report the error and stop.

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
