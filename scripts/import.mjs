import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import pg from 'pg';
import { manifestSchema } from '../src/features/players/import-schema.ts';
import { normalize } from '../src/features/players/search.ts';

const [file, option, ...extra] = process.argv.slice(2);
if (!file || (option !== '--dry-run' && option !== '--write') || extra.length) {
  throw new Error('Usage: node scripts/import.mjs /private/manifest.json --dry-run|--write');
}
const result = manifestSchema.safeParse(JSON.parse(await readFile(file, 'utf8')));
if (!result.success) {
  for (const issue of result.error.issues) console.error(issue.path.join('.'), issue.message);
  process.exit(1);
}
const { snapshot, players, matches } = result.data;
const { edition, update } = snapshot;
console.log(`Validated ${players.length} profiles and ${matches.length} mappings for ${edition}/${update}`);
if (option === '--write') {
  if (!process.env.FM_IMPORT_DATABASE_URL) throw new Error('FM_IMPORT_DATABASE_URL is required');
  const hash = createHash('sha256').update(JSON.stringify(result.data)).digest('hex');
  const db = new pg.Client({connectionString:process.env.FM_IMPORT_DATABASE_URL, connectionTimeoutMillis:5000});
  await db.connect();
  try {
    await db.query('begin');
    await db.query("set local lock_timeout = '10s'");
    await db.query("select pg_advisory_xact_lock(hashtext('scouting-import'))");
    const existing = await db.query('select import_hash from scouting.snapshot where edition=$1 and update_key=$2', [edition, update]);
    if (existing.rowCount) {
      if (existing.rows[0].import_hash !== hash) throw new Error('Snapshot conflict. Use a new update key for changed data.');
    } else {
      await db.query('insert into scouting.snapshot (edition, update_key, metadata, import_hash) values ($1,$2,$3,$4)', [edition,update,snapshot,hash]);
      for (const player of players) {
        const terms = [...new Set([player.name, ...player.aliases].map(normalize))];
        await db.query('insert into scouting.player values ($1,$2,$3,$4,$5)', [edition,update,player.id,terms[0],player]);
        await db.query('insert into scouting.term select $1,$2,$3,unnest($4::text[])', [edition,update,player.id,terms]);
      }
      for (const match of matches) {
        const pc = edition === 'pc' ? [update, match.id] : [match.otherUpdate, match.otherId];
        const touch = edition === 'touch' ? [update, match.id] : [match.otherUpdate, match.otherId];
        await db.query('insert into scouting.verified_match (pc_update, pc_id, touch_update, touch_id, evidence) values ($1,$2,$3,$4,$5)', [...pc,...touch,match.evidence]);
      }
    }
    await db.query('commit');
    console.log(existing.rowCount ? 'Identical snapshot already exists.' : 'Imported privately. Approval is a separate database operation.');
  } catch (error) {
    await db.query('rollback');
    throw error;
  } finally {
    await db.end();
  }
}
