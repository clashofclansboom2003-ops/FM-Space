# Touchline Index: Agent Instructions

## First turn in FM Space V2

For each new FM Space V2 Codex Cloud chat, before working on the first request, fetch GitHub `main` with `git fetch --no-tags origin refs/heads/main:refs/remotes/origin/main`. If the checkout is behind, fast-forward only if the worktree is clean and `HEAD` is an ancestor of the fetched commit. Preserve local edits and commits. Verify that `HEAD` matches `refs/remotes/origin/main` before reporting success.

In the first reply, report the verified commit's committer date and time in UTC, followed by its short SHA. Get those values with `LC_ALL=C TZ=UTC git show -s --format='%cd (%h)' --date='format-local:%d %B %Y at %H:%M:%S UTC' HEAD`. If fetching or verification fails, tell the user why and avoid calling the checkout current. If the environment's Start skill already verified the checkout in this chat, reuse that result.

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
