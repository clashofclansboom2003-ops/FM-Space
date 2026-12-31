# Touchline Index

Mobile-first FM27 player database for PC and Touch. Next.js App Router, React, TypeScript. Treat demo data as fictional.

## Everyday replies

Read and apply `.agents/skills/caveman/SKILL.md` by default for every casual exchange, quick question, small task reply and routine update. No trigger phrase needed. Answer first, keep the facts and use plain English.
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
- At the start of every task, report the repository path, current branch, fetch result, `git rev-parse HEAD`, and `git rev-parse origin/main`.
- Do not claim the checkout is current unless the two commit hashes match.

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
5. At the start of every task, report the repository path, current branch, fetch result, `git rev-parse HEAD`, and `git rev-parse origin/main`. Do not claim the checkout is current unless the two commit hashes match.
6. The local `work` branch is the normal working branch and tracks remote `origin/main`. When the user asks to commit and push, commit on the current `work` branch and use the configured upstream push so the commit is published to `origin/main`. After pushing, fetch again and verify that `git rev-parse origin/main` contains the new commit. Never claim a change reached `origin/main` unless the push succeeded.

## Repo map

[FM-Space repo map](docs/repo-map.md) gives a quick guide and the full tracked-file inventory. Every inventory entry is an exact path from the repo root; search by filename or folder. For new local files use `git ls-files --others --exclude-standard`.

| Task | Start here |
| --- | --- |
| Search and profiles | `src/app/page.tsx`, `src/app/players/[edition]/[update]/[id]/page.tsx` |
| Shared UI components | `src/components/ui/` |
| Info pages and errors | `src/app/[info]/page.tsx`, `src/app/error.tsx`, `src/app/not-found.tsx` |
| App layout and global styles | `src/app/layout.tsx`, `src/app/style.css` |
| Player logic | `src/features/players/` contains catalog, scoring, search, forms, charts, motion and import validation |
| Postgres and demo data | `src/server/players.ts`, `src/server/fixtures.ts`, `src/features/players/demo-scouting.ts` |
| Schema, import and launch | `database/001_player_snapshots.sql`, `scripts/import.mjs`, `docs/data-and-launch.md` |
| SEO | `src/server/sitemap.ts`, `src/app/sitemap.xml/route.ts`, `src/app/player-sitemaps/[page]/route.ts`, `src/app/robots.ts` |
| Media and visual references | `public/football/`, `public/fonts/`, `docs/screenshots/` |
| Tests and tooling | `tests/*.test.mjs`, `tests/browser.mjs`, `package.json`, `next.config.ts`, `.github/workflows/` |

## Website design workflow

When I share a rough website idea, with or without reference images, treat iPad as FM-Space’s primary design target. Cover iPad portrait and landscape first, then provide desktop and responsive phone layouts. Use another primary device only when I ask for it:

1. Inspect the idea and any images, then write a clear brief with the goal, scope, what to preserve, proposed behavior, and observable checks for iPad, desktop, phone, keyboard use, and accessibility. Show me the brief and ask whether it is right. Do not invoke design skills or change code until I approve the brief.
2. After I approve the brief, use `ui-ux-pro-max` to propose a design direction and ask me to approve it.
3. After I approve the direction, use `stitch::generate-design` to create visual options in Stitch and let me choose one.
4. Use `impeccable` to implement the design I chose. Show me the implementation and ask whether it looks right.
5. Review the implementation with `web-design-guidelines`. If it finds issues, use `impeccable` to fix them and rerun the review. Show me the reviewed result and get my final approval before publishing.
6. Publish to FM-Space only when I explicitly ask.

## Other skills

Match the requested name or folder to its exact path. Read that file directly. Never choose by filename alone.

| Skill name | Use | File |
| --- | --- | --- |
| `vercel-react-best-practices` | React performance (`react-best-practices`) | `.agents/skills/react-best-practices/SKILL.md` |
| `reanimate` | Motion and visual references | `.agents/skills/reanimate/SKILL.md` |
| `supabase-postgres-best-practices` | Supabase / Postgres | `.agents/skills/supabase-postgres-best-practices/SKILL.md` |
| `token-efficiency` | Efficient context use | `.agents/skills/token-efficiency/SKILL.md` |
| `ui-ux-pro-max` | UI/UX design intelligence and its grouped companion packs | `.agents/skills/ui-ux-pro-max/SKILL.md` |
| `impeccable` | Frontend design, critique and refinement | `.agents/skills/impeccable/SKILL.md` |
| `web-design-guidelines` | Vercel Web Interface Guidelines review | `.agents/skills/web-design-guidelines/SKILL.md` |
| `ai-lights` | Animated rim lighting for agent UI states | `.agents/skills/ai-lights/SKILL.md` |
| `blur-glow` | Blur and glow effects | `.agents/skills/blur-glow/SKILL.md` |
| `color-depth` | Layered material depth for buttons | `.agents/skills/color-depth/SKILL.md` |
| `emboss` | Raised or recessed surface relief | `.agents/skills/emboss/SKILL.md` |
| `glass-type` | Translucent glass typography | `.agents/skills/glass-type/SKILL.md` |
| `holo` | Holographic and iridescent surfaces | `.agents/skills/holo/SKILL.md` |
| `liquid-metal` | Reflective liquid-metal surfaces | `.agents/skills/liquid-metal/SKILL.md` |
| `liquid-ui` | Liquid-shaped UI elements | `.agents/skills/liquid-ui/SKILL.md` |
| `slide-stack` | Layered panels and stacked transitions | `.agents/skills/slide-stack/SKILL.md` |
| `stitch::generate-design` | Create visual options from an approved brief | `.agents/skills/stitch-generate-design/SKILL.md` |
| `stitch::manage-design-system` | Create or update a Stitch design system; show the proposal and wait for approval before saving it in Stitch | `.agents/skills/stitch-manage-design-system/SKILL.md` |

For UI work, use plain CSS, keep phone and iPad layouts accessible and responsive, and skip design essays and wireframes. Leave Tailwind unconfigured unless asked.

## Google Stitch

Before any Stitch call, confirm `STITCH_API_KEY` is available and the Stitch MCP connection works; if either is unavailable, stop and report that Stitch was not used. Never write the key into repository files. Use an existing Stitch project only when the user explicitly names it; otherwise create a new project. POST JSON-RPC to `https://stitch.googleapis.com/mcp`, calling `tools/list` before `tools/call`. Send `X-Goog-Api-Key: $STITCH_API_KEY`, `Content-Type: application/json` and `Accept: application/json, text/event-stream`. On failure, stop and report the exact redacted error. Never invent a design. When using `stitch::manage-design-system`, show me the proposed design system and wait for my explicit approval before saving it in Stitch.

## Checks and handoff

- Node 22.18+. Install with `npm ci`. Checks are `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`.
- For `npm run test:e2e`, run the demo on port 3000 with Chromium at `/usr/bin/chromium` or set `CHROMIUM_PATH`.
- Ask before database changes, new dependencies or data overwrites. Separate PC and Touch, retain snapshots and never present unverified or fictional data as real.
- Never print or commit secrets. Commit or push only when asked. Set local Git identity to `clashofclansboom2003-ops` / `341032004+clashofclansboom2003-ops@users.noreply.github.com` before committing. Exclude Next.js additions to this file unless requested.
- Update the handoff after changes. After staging file additions, moves or deletions, refresh the exact path inventory in `docs/repo-map.md` from `git ls-files`, keeping the overview and area headings, and include the map with the changes.
- Keep replies short. Report only checks actually run.
