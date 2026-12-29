# FM-Space repository audit

- **Audit date:** 2026-12-29
- **Audited revision:** `3b616d3ec5d2d3d3442fdc8e41739b32e6b4a415`
- **Method:** [Repository audit skill](../../.agents/skills/audit/SKILL.md)

## Verdict

The fictional demo passed the build and browser checks. Hold the public-data launch until the PC and Touch datasets, redistribution rights, and production database permissions are verified.

**Findings:** 0 critical, 0 high, 3 medium, 7 low.

This report records the original audit. By publication, `main` had advanced to `725d4e0d446f1b01f8c90b4ca5f3fc7cc1ee35b1` through CI and dependency updates. The checks below apply to the audited revision.

## Findings

All findings below were confirmed on the audited revision or in GitHub settings at audit time.

| ID | Severity | Evidence, impact, and smallest fix |
| --- | --- | --- |
| M1 | Medium | **`main` lacks branch protection and active rulesets.** GitHub returned `protected: false` and zero applicable rules. Push-triggered CI can report a failure after a change reaches `main`. Block force-pushes and deletion while preserving direct pushes. Requiring PRs would change the current workflow. [GitHub rules](https://github.com/clashofclansboom2003-ops/FM-Space/settings/rules) |
| M2 | Medium | **Dependabot alerts are disabled.** GitHub's alerts endpoint explicitly reported this. Weekly updates are configured and npm reported zero advisories at audit time. Enable alerts so new disclosures surface between audits. [Dependabot configuration](../../.github/dependabot.yml) |
| M3 | Medium | **A catalog version bump can break historical profiles.** The launch plan retains approved historical snapshots. The read path validates their metadata against a schema that accepts only the current catalog version. Add version-aware readers and a historical-profile regression test before the first catalog bump. [Launch plan](../data-and-launch.md) · [Snapshot schema](../../src/features/players/import-schema.ts#L26) · [Read path](../../src/server/players.ts#L24) |
| L1 | Low | **Indexing checks use different site origin validation.** The Next.js config checks for a nonempty value when deciding whether to omit the global robots header. Canonical URLs and sitemaps use a stricter check. Share the origin validator. [Next config](../../next.config.ts#L3) · [Index origin](../../src/server/players.ts#L18) |
| L2 | Low | **Baseline security headers are missing from the app.** The local production response lacked CSP, frame restrictions, and `X-Content-Type-Options`. Layout metadata sets a referrer policy. Add `nosniff` and a framing policy, then validate a CSP against the production build. Deployment-level headers were unverified. [Next config](../../next.config.ts#L9) · [Layout metadata](../../src/app/layout.tsx#L5) |
| L3 | Low | **Dependency maintenance has two gaps.** The install reported ESLint 9 as unsupported. Both Supabase clients are production dependencies, but the app uses `pg` directly and imports neither client. Upgrade ESLint with a compatible Next config and remove unused dependencies. [Package manifest](../../package.json) · [Postgres adapter](../../src/server/players.ts#L1) |
| L4 | Low | **The search page starts a large video download by default.** For users without a reduced-motion preference, the stadium component starts playback on mount. The mobile clip is 2.6 MiB and the desktop clip is 2.7 MiB. Keep the poster and request the clip on Play. [Stadium component](../../src/features/players/motion.tsx#L10) |
| L5 | Low | **Vendored Reanimate lacks a recorded upstream revision.** The repo includes a license and lockfile. The setup script installs dependencies and may download Chromium. Record the upstream commit and use the frozen lockfile for setup. [Setup script](../../.agents/skills/reanimate/scripts/setup.sh#L8) |
| L6 | Low | **Repository maintenance docs were stale.** At audit time the map still listed the deleted `add-reanimate.yml` workflow, the handoff referred to an absent `Evian.txt`, and `AGENTS.md` repeated the Git sync procedure. Publishing this report refreshed the map. The historical handoff and repeated instructions still need review. [Repo map](../repo-map.txt) · [Handoff](../development-notes/latest.md) · [Agent instructions](../../AGENTS.md#L8) |
| L7 | Low | **The public repository lacks a root `LICENSE` and `SECURITY.md`.** Asset and skill licenses are present. Document the owner's licensing decision and a private channel for reporting vulnerabilities. |

## Coverage

| Phase | Result |
| --- | --- |
| 0. Repository map | **PASS.** Reviewed tracked files, project docs, and the audit skill. Traced browser inputs, server reads, Postgres views, private imports, CI, and agent tooling. Read and import credentials, raw manifests, unpublished snapshots, and rights documents belong outside public surfaces. No prior audit report was present. |
| 1. Secrets and history | **PASS for the pattern scan.** `git grep` and `git log --all -G` found no matching credentials in tracked text or available history. The checkout was non-shallow. `gitleaks` was unavailable. The repo ignores `.env` files, and the launch docs keep private manifests outside the checkout. |
| 2. GitHub Actions | **PASS.** Reviewed both pinned actions, read-only contents permission, workflow triggers, and check steps. GitHub confirmed lint, typecheck, tests, and build passed for the audited commit. [CI run](https://github.com/clashofclansboom2003-ops/FM-Space/actions/runs/52610695280) |
| 3. Dependencies and supply chain | **FINDINGS.** `npm ci --ignore-scripts` passed. `npm audit --json` returned zero advisories. `npm outdated --json` showed major gaps in ESLint and TypeScript. Node typings target the Node 22 CI version. Reviewed update configuration, vendored skills, and tracked binaries. |
| 4. Application security | **FINDINGS.** Reviewed route inputs, redirects, rendering, caching, headers, and SQL parameterization. Database credentials stay server-side. Search bounds query length, page number, result count, and query time. Hosting-level rate limits were unverified. |
| 5. Database and data | **NOT VERIFIED live.** Static review found approval-filtered views, edition-scoped keys, and transactional imports. In a local unapproved production-mode smoke test the directory was unavailable and the profile and both sitemap routes returned `404`. Live grants, exposed schemas, row visibility, import rollback, query plans, and dataset rights were unverified. |
| 6. Correctness and tests | **FINDINGS.** Lint, typecheck, all 12 unit tests, production build, and `npm run test:e2e` passed. The historical catalog compatibility issue surfaced in source review. |
| 7. Frontend and SEO | **FINDINGS.** Chromium passed keyboard, focus, and axe checks. Supplemental 320px and 820px checks found no axe violations or horizontal overflow on three sampled pages and confirmed reduced motion suppressed autoplay. Physical iPad Safari, full WCAG 2.2 AA conformance, and deployed production SEO were unverified. |
| 8. Docs and maintenance | **FINDINGS.** Verified setup commands and compared `docs/repo-map.txt` against `git ls-files`. |
| 9. GitHub settings | **FINDINGS.** GitHub confirmed public visibility, no branch protection or active rulesets, disabled Dependabot alerts, and six recently opened PRs. **NOT VERIFIED** due to API access limits were secret scanning and push protection, code scanning and open alerts, and default workflow-token permissions. Check GitHub Settings under Code security and Actions → General. |
| 10. Report verification | **PASS.** Rechecked the evidence and severity. The audit changed no source files, GitHub settings, or live data. |

## Fix order

1. Enable Dependabot alerts and protect `main` against force-pushes and deletion.
2. Preserve historical catalog compatibility and add a regression test.
3. Unify indexing validation and add baseline response headers.
4. Verify approved PC and Touch data, live read-role permissions, and deployed SEO before enabling public indexing.
5. Update dependencies, defer video downloads, and clean up skill provenance and repository docs.
