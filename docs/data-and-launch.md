# Data approval and deployment

## Source review

Sports Interactive’s [official FM27 homepage](https://www.footballmanager.com/) advertised FM27 as out across platforms when checked on 28 December 2026 in Cloud. The [FM27 Touch feature page](https://www.footballmanager.com/fm27/features/fm27-touch-new-features-new-possibilities) identifies the Apple-device edition covered here. The [FM27 PC training and tactical effectiveness overview](https://www.footballmanager.com/fm27/features/fm27-training-and-tactical-effectiveness) and [official tutorial index](https://www.footballmanager.com/fm27/tutorials) provide mechanics context. Neither gives a confirmed field dictionary or a role weight matrix for a specific PC or Touch database update.

The checkout contained neither an authorized dataset nor rights documentation. No edition's official count, field definitions, scale or update inventory could be confirmed. `candidate-1.0` is a test catalog with 14 technical, 14 mental, 8 physical, 11 goalkeeping and 5 hidden numeric candidates. The fixture manifests simulate PC supporting 52 and Touch supporting 47. Recorded fields per player are a separate count. The demo key `demo-1` is a synthetic snapshot identifier. Personality values and labels, media text and potential are tracked separately.

The seven outfield models and goalkeeper model use low-dimensional weighted means with essential fields, an 80% threshold, and no hidden or descriptive inputs. Every weight is editorial. The publisher's public documentation doesn't establish numerical weights and no reproducible community result was verified for this exact release and these fields. Avoid transferring a prior edition's match-test rankings to Touch or asserting that this model measures causal impact.

For real coverage, obtain a rights-holder or authorized provider delivery separately for PC and Touch with:

- A stable per-edition source player ID, exact base update identifier and field dictionary with definitions, scales, allowed values, aliases and sourced position mappings.
- Written permission to import and publicly redistribute each selected field. Ask explicitly about hidden attributes, numeric personality data, source labels and media descriptions. Omit fields until documented and permitted.
- Scope and evidence for manually verified PC/Touch ID pairs. Leave ambiguous or unresolved pairs out.
- A source citation and approved short permission summary suitable for display. Keep full agreements and raw files in private storage.

Confirm the supplied dictionary against the candidate catalog and revise/version the catalog and rating model as needed before accepting real data. Verify a role-spanning sample against the source and record which values, permission limits, attribution and snapshot associations were checked. Keep individual save data separate.

## Prepare an approved Supabase dataset

Apply [the migration](../database/001_player_snapshots.sql) using an authorized database migration identity. Use Supabase's session pooler or direct connection as supported by the runtime. Grant the web reader login `USAGE` on schema `scouting` and `SELECT` on only `public_snapshots`, `public_players`, `public_terms` and `public_matches`. Keep the schema out of Supabase's exposed Data API schemas. Keep grants for the migration, review and importer identities independent of the web login.

The import envelope is defined in [the import schema](../src/features/players/import-schema.ts). Supply a snapshot object with edition, update, display label, catalog version, source, import date (ISO YYYY-MM-DD), permission summary and field coverage. Supply player objects and optional one-to-one mappings to profiles already imported in the other edition. Version changed data under a new update key. A manifest may omit unknown player values. Preserve approved wording in displayed source text. The schema rejects unrecognized properties, unauthorized fields, empty inputs, duplicate IDs and out-of-range values. It preserves a documented 1. Keep the JSON file outside the public repo.

```sh
node scripts/import.mjs /private/manifest.json --dry-run
node scripts/import.mjs /private/manifest.json --write
```

Provide `FM_IMPORT_DATABASE_URL` to the private import process. Dry run validates the envelope and local mappings without opening a DB connection. The write uses foreign keys for the other edition, serializes concurrent imports, commits atomically, and treats the same validated manifest as a no-op. An imported snapshot starts private. After approval, in one reviewed transaction set `public_approved` true for that precise edition and update, clear `is_current` for the previous current snapshot in that edition, and set `is_current` for the new one. Retain older approved URLs for historical snapshots. Test the least-privilege read login with both published and private records.

## Vercel and launch

For Git integration, select FM-Space with framework preset **Next.js**, root at the repository root, default production branch **main**, and Node 22 or newer. Use the default build and install commands. The first **Deploy** from the import flow can create a main-branch deployment. Get approval before that step. Use the Cloud review link while approval is pending.

| Variable | Scope and purpose |
| --- | --- |
| `FM_DATA_MODE` | Production only. Set to `production` for approved Supabase data. Omit for synthetic demos. |
| `FM_READ_DATABASE_URL` | Production only. Sensitive read-only Postgres connection string, with TLS as required by the provider. |
| `FM_SOURCE_APPROVED` | Production only. Set to `yes` after independent rights and provenance review. |
| `FM_SITE_URL` | Production only. Canonical HTTPS origin with no trailing slash or path. |
| `FM_PUBLIC_INDEX` | Production only. Set to `yes` after reviewing the exact production deployment. |
| `FM_CORRECTIONS_EMAIL` | Production and optionally Preview. Owner-approved corrections address rendered publicly. |

Keep Preview on the default fixture mode. Avoid any production URLs or credentials in Preview. If a future preview needs nonpublic information, use verified Vercel deployment protection. The current demo uses a private Codex portal, fictional labels, a noindex response header, no player sitemap, and a crawler block. Production indexing requires separate environment and database approvals. Review the active deployment's robots, sitemap, headers, canonical links, update IDs, correction mailbox, edition isolation and source disclosure before enabling it.

To verify after an approved merge, open **Vercel → project → Deployments** on iPad Safari. Open the deployment for the merged `main` commit, wait for **Ready**, tap **Visit**, search a known player, open the profile, switch edition and open **Methodology** and **Privacy**. Use the assigned Vercel domain unless a custom domain is already configured. For rollback, a team member with production deployment access can open a previous eligible production deployment through **Deployments** and look under **⋯ → Instant Rollback**. Confirm the target SHA and follow the confirmation dialog. The plan and team permissions determine which earlier deployments are eligible. This project currently has no connected Vercel deployment to verify.
