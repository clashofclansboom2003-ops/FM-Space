# Latest development handoff

- Added `docs/my-save/performance.md` from two user-provided FM27 Touch screenshots: Salford's 0–0 home draw with Wigan (xG 1.03–1.58), the game's season assessment, and the manager's fast-counterattack/controlled-injury aim. Tactical advice is deferred until after the requested FM-Space push.

- Updated the save notebook from two clearer OOP screenshots: Fahrenhorst's role is SDM; short goalkeeper distribution is No; pressing trap and cross engagement are Balanced. Local only; no commit or push.

- Added `docs/my-save/` as the local FM27 Touch save notebook from five tactic photographs dated 4 March 2028. Recorded the active “2 Main” shape, XI, visible IP/OOP roles, and team instructions in `tactic-main.md`. Marked the clipped OOP settings and unclear DM role for follow-up. No gameplay recommendation, commit, or push.

- Added a resumable, concurrent FM Blog profile importer and completed a local 28-player pilot. All 28 IDs matched and saved individual attributes, hidden values, roles, career history, and target-profile text in `data/fmblog-squad.jsonl`. Best observed short-run rate was 12.65 players/s at 8 workers; the final gzip run measured 11.61 players/s. See `docs/fmblog-import-pilot.md`. No application database, commit, or push.

- Tested all 28 screenshot-derived FM27 IDs against FM Blog and FM27 Database Wiki. Both matched 28/28 IDs; FM Blog exposed 28/28 full attribute profiles, while Wiki exposed 21/28 full profiles plus seven index-only records. The scored comparison, individual links, dataset versions, and a Wiki data-quality anomaly are in `docs/fm27-public-database-test.md`. No application data was imported. Local only; no commit or push.

- Transcribed 28 distinct player names and unique IDs from two FM27 team screenshots into `docs/player-ids-2028-save.md`. Subsequently verified Cieran Slicker's exact ID against his FM Scout FM27 profile and documented the baseline-versus-save distinction there. No 2028 player attributes or application data were changed. Local only; no commit or push.

- 2026-12-31 — Corrected the skill selection to use only the nine focused effect skills from `arla6ka/design.how`, each installed as a separate project-local skill with its full source support files and MIT license. Removed the standalone `design-effects-skill` and the custom `visual-depth-materials` umbrella skill and its references at Lewis’s request. Updated the skill lookup and repo map. No app code changed.

- 2026-12-31 — Lewis rejected the first brand-sheet color combination as visually mismatched. Recorded that feedback in the project-local UI/UX Pro Max skill. The live Glass Button styling is a fixed reference for the replacement palette; its background colors must be chosen to suit the glass treatment. No replacement palette has been approved or applied.

- 2026-12-31 — Added a Touchline Index brand sheet proposal for football-manager player and role comparison: an iPad-first visual overview (`docs/brand-sheet.html`) and a detailed developer guide (`docs/brand-guidelines.md`). The new direction defines the pitch-inspired palette, touchline/index mark, typography, controls, data display, imagery, voice and accessibility rules. No website code or tokens were changed; nothing was committed or pushed.

- 2026-12-31 — Restored the Glass Button source classes and full glass-effect CSS, mapping its theme colors to FM-Space. Enabled Tailwind theme and utility layers without Preflight, added the search and preset-filter link variants, and kept the component at `src/components/ui/`.

- 2026-12-31 — Set iPad portrait and landscape as FM-Space’s primary design target, with desktop and responsive phone layouts, in `AGENTS.md` and the design skill guides. Updated the Generate Design example to iPad-first and preserved Stitch API enum values such as `DESKTOP`. No Stitch calls were made.

- 2026-12-31 — Added only Stitch Generate Design and Manage Design System as copied, project-local Codex skills under `.agents/skills/`. Updated `AGENTS.md` with the staged website design approvals and skill paths, and refreshed the repo map. Stitch was not called. The installer skipped its security audit because GitHub did not confirm the repository is public.

- 2026-12-31 — Fixed the Glass Button’s square search outline by setting the button’s radius directly, since Tailwind’s `all-unset` reset left it square. Reused the centered Glass Button style for edition choices, filters, role choices, pagination, playback, recovery and correction actions. Preserved routes and behavior, kept active editions visible, and added touch/reduced-motion support. Checked phone, iPad portrait/landscape and desktop layouts.

- 2026-12-31 — Reworked the repo map into a Markdown guide with grouped, collapsible sections and the complete exact-path inventory. Synced the remote deletion of `.agents/skills/audit/SKILL.md`, removed its stale `AGENTS.md` entry, and updated map links to `docs/repo-map.md`.

- 2026-12-31 — Grouped UI/UX Pro Max's five companion skill packs beneath `.agents/skills/ui-ux-pro-max/companions/` and added explicit paths to the parent skill. The three primary project-local skill roots remain UI/UX Pro Max, Impeccable and Web Design Guidelines. Refreshed the repo map; no push requested for this reorganization.

- 2026-12-31 — Installed UI/UX Pro Max, Impeccable and Vercel Web Design Guidelines locally in FM-Space. UI/UX Pro Max also supplies bundled design sub-skills; Impeccable installed Codex support agents. Updated the skill lookup in `AGENTS.md`. The Skills CLI skipped its security assessment because GitHub did not confirm the Vercel repository is public. No Stitch MCP was used.

- 2026-12-31 — Added root `example.txt` for the FM-Space repository separation test.

- 2026-12-30 — Added the [Blackpool side-business summary](../blackpool-side-business-summary.pdf), a six-page PDF covering 50 offers and three first-week sales plans.

- 2026-12-29 — Published the [repository audit](../audits/audit.md) for revision `3b616d3`. Findings and verification limits are recorded in the report.

- 2026-12-29 — Added `Evian.txt` as a simple text-file change for review.

- 2026-12-29 — Set Ponytail full mode as the coding default and Caveman as the everyday reply default. Git checks still apply to repository work.

- 2026-12-29 — Installed the `ponytail` skill and MIT license from [SuperCodeAgents/ponytail-skill](https://github.com/SuperCodeAgents/ponytail-skill/tree/09c434ab73ca43761c5d8b0c5d341926c2fba710/skills/ponytail). Updated the skill table and file index. No runtime dependencies.

- 2026-12-29 — Added the full tracked file index in the repo map and skill name lookup in `AGENTS.md`. The React skill declares `vercel-react-best-practices`. All six skill paths and the existing Git sync rules are unchanged.

- Base `main` contained the uploaded Next.js dependency manifest and `AGENTS (1).md`. Its referenced README, Touch reference, local skills and prior handoff were absent. This branch keeps Next.js App Router and TypeScript and adds a server-only Postgres adapter. The initial Supabase client dependencies are left intact.
- Google Stitch project [Touchline Index](https://stitch.withgoogle.com/projects/11324617814023282258) contains the phone search, player dossier and methodology/source designs. Reviewed each generated HTML export and adapted the layouts to native controls, system fonts, responsive detail grids and server-rendered results. Project access is controlled by the design owner's Google account.
- `npm run lint`, `npm run typecheck`, `npm test` (10 checks), `npm run build` and `npm run test:e2e` passed. Playwright used Chromium touch/viewport emulation at 390×844, 820×1180 and 1180×820. Tested keyboard focus and disclosure, axe WCAG A/AA checks on the search and profile, Back restoration, edition isolation, preferences, alias matching, missing goalkeeper data, a verified demo match, unsupported/stale profile URLs, and GET search with JavaScript disabled.
- A disposable, loopback-only PostgreSQL instance verified migration, dry run, duplicate import, conflicting/rejected import rollback, approval-gated reads, edition isolation, indexed alias search, the verified match, canonical metadata and sitemap output. Used synthetic manifests throughout.
- Personal Cloud preview serves the demo and requires the owner's Codex session. A physical iPad, the owner's authenticated Safari session, real authorized coverage were unavailable for verification. No live platform changes or production launch.
- Launch items: approved PC and Touch datasets, field and score review against those snapshots, Supabase credentials and publication review, correction address, and verification of automatic Vercel deployments. See [Data approval and deployment](../data-and-launch.md).
- Visual follow-up uses the revised Stitch hero layouts and two real Unsplash photographs by Emilio Garcia (search) and Alex Simpson (profile). Photo credits and the license are linked from About. The optimized WebP files are served locally, with separate mobile sizes.
- Two UI audit passes checked search, profile and sources in Chromium at 390×844, 820×1180 and 1440×900. The first phone result moved from 723px to 484px and the iPad attribute grid from 809px to 499px. Checked visible control sizes and horizontal overflow. Build, type checks and lint passed on both passes. The screenshots already in the repository predate the audit. Use the PR preview for current visuals.

- Added four FM27 design studies to the existing Touchline Index Stitch canvas. Look for FM27 mobile and desktop search and profile. Reviewed static previews at 390px and 1280px. Desktop portrait uses a tight crop. Stadium motion and playback remain untested. No app changes.
- Moved the four FM27 screens to [FM27 Scouting](https://stitch.withgoogle.com/projects/11405016929578826419). Original canvas restored to six items. Mobile hero uses white ratings and a full-height cyan honeycomb transition clear of the portrait. Checked preview widths 320, 375, 390, 430 and desktop 1280. Physical iPad stability unverified.
- Reviewed and updated all four standalone FM27 Stitch designs in place. Desktop results now separate club and position and show the PA minus CA difference. Both previews use the desktop Wonderkids rule (age at most 19, PA at least 165) and show an empty result for Free Agents with this sample. Radar axes now reflect the listed ratings. Tested Chromium previews at 320, 375, 390, 430, 820, 1024, 1280 and 1440px and verified saved Stitch HTML and previews. No app changes.
- Updated the standalone FM27 Stitch screens in place. Search heroes use a cyan hexagon fade, with complete cells fading at the phone edges. Verified four saved designs, Chromium layouts from 320 to 1440px, search, filters and pause/play on the stadium still animation. No application changes or physical iPad testing.
- Implemented the reviewed FM27 designs in the Next.js app across search, profiles, information and fallback pages. Search uses a pausable animated stadium still. Local fonts include their OFL licenses. Fictional demo ages, CA, PA, free agency and portraits are presentation-only. Imported data and scoring are unchanged. Touch-only players without a portrait use initials. Demo search supports clubs and quick filters.
- Lint, type checking, 12 unit tests, production build and browser suite passed. Also checked filter counts, filter return, club search and responsive layouts at 320, 390, 740, 820, 1180 and 1440px. Tested in Chromium, not on a physical iPad.
- Replaced the drifting image with two responsive, silent H.264 renders of an original 3D stadium scene. The 12-second camera move starts wide, approaches the ball, orbits once and holds. Replay is manual. Reduced motion skips autoplay. Centered the directory at 920px maximum, tightened rows and aligned radar values. Lint, type checking, production build, 12 unit tests and browser suite passed, including new 1280×960 regression checks. Verified the media and radar in Chromium at 320, 390, 820, 1280 and 1440px.
