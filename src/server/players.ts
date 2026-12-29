import {cards,matches,type Filter} from '../features/players/demo-scouting';
import 'server-only';
import pg from 'pg';
import { editions, type Edition, type Player, type Snapshot } from '../features/players/catalog';
import { playerSchema, snapshotSchema } from '../features/players/import-schema';
import { normalize, pageSize } from '../features/players/search';
import { demoPlayers, demoSnapshot, demoUpdate } from './fixtures';

export const demo = process.env.FM_DATA_MODE !== 'production';
const live = () => !demo && process.env.FM_SOURCE_APPROVED === 'yes' && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
let pool: pg.Pool | undefined;
function database() {
  if (!process.env.FM_READ_DATABASE_URL) throw new Error('Missing read database configuration');
  return pool ??= new pg.Pool({ connectionString:process.env.FM_READ_DATABASE_URL, max:3,
    connectionTimeoutMillis:3000, statement_timeout:3500, query_timeout:4500 });
}

export function indexOrigin() {
  if (!live() || process.env.FM_PUBLIC_INDEX !== 'yes') return;
  const url = process.env.FM_SITE_URL;
  if (url && /^https:\/\/[a-z0-9.-]+$/i.test(url)) return url;
}

export async function snapshot(edition: Edition, update?: string): Promise<Snapshot | undefined> {
  if (demo) return !update || update === demoUpdate ? demoSnapshot(edition) : undefined;
  if (!live()) return;
  const { rows } = await database().query(
    'select metadata from scouting.public_snapshots where edition=$1 and (($2::text is null and is_current) or update_key=$2)',
    [edition, update ?? null]
  );
  return rows[0] ? snapshotSchema.parse(rows[0].metadata) : undefined;
}

type Summary = Pick<Player,'id'|'name'|'club'|'nationality'|'positions'|'primary'>;
function summary(player: Player): Summary {
  const { id, name, club, nationality, positions, primary } = player;
  return {id, name, club, nationality, positions, primary};
}

export async function searchPlayers(scope: Snapshot, query: string, page: number, filter?: Filter) {
  const key = normalize(query);
  const offset = (page - 1) * pageSize;
  let results: Summary[];
  if (demo) {
    results = demoPlayers[scope.edition].flatMap(player => {
      if (!matches(cards[player.id],filter)) return [];
      const terms = [player.name, ...player.aliases,player.club ?? 'Free agent'].map(normalize);
      const rank = terms.includes(key) ? 0 : terms.some(term => term.startsWith(key)) ? 1 :
        terms.some(term => term.includes(key)) ? 2 : 3;
      return rank < 3 ? [{player, rank, key:terms[0]}] : [];
    }).sort((a,b) => a.rank - b.rank || (filter==='top' ? cards[b.player.id].ca-cards[a.player.id].ca : 0) || a.key.localeCompare(b.key) || a.player.id.localeCompare(b.player.id))
      .slice(offset, offset + pageSize + 1).map(item => summary(item.player));
  } else {
    const params = [scope.edition, scope.update, pageSize + 1, offset];
    const select = "select p.id,p.data->>'name' as name,p.data->>'club' as club,p.data->>'nationality' as nationality,p.data->'positions' as positions,p.data->>'primary' as primary";
    const {rows} = await database().query<Summary>(key ? `
      with matches as (
        select id, min(case when term=$5 then 0 when term like $5 || '%' then 1 else 2 end) as rank
        from scouting.public_terms where edition=$1 and update_key=$2 and term like '%' || $5 || '%' group by id
      )
      ${select} from scouting.public_players p join matches m using (id)
      where p.edition=$1 and p.update_key=$2 order by m.rank,p.sort_name,p.id limit $3 offset $4
    ` : `
      ${select} from scouting.public_players p where p.edition=$1 and p.update_key=$2
      order by p.sort_name,p.id limit $3 offset $4
    `, key ? [...params,key] : params);
    results = rows;
  }
  return { items:results.slice(0,pageSize), more:results.length > pageSize };
}

export async function getPlayer(edition: Edition, update: string, id: string) {
  const scope = await snapshot(edition, update);
  if (!scope) return;
  if (demo) {
    const player = demoPlayers[edition].find(record => record.id === id);
    return player && { scope, player };
  }
  const {rows} = await database().query('select data from scouting.public_players where edition=$1 and update_key=$2 and id=$3',[edition,update,id]);
  return rows[0] ? {scope,player:playerSchema.parse(rows[0].data)} : undefined;
}

export const playerHref = (edition: Edition, update: string, id: string) => `/players/${edition}/${update}/${id}`;
export async function otherPlayer(edition: Edition, update: string, id: string) {
  if (demo) {
    if (update !== demoUpdate) return;
    if (edition === 'pc' && id === 'navarro-01') return playerHref('touch', update, 'touch-navarro');
    if (edition === 'touch' && id === 'touch-navarro') return playerHref('pc', update, 'navarro-01');
    return;
  }
  const query = edition === 'pc'
    ? 'select touch_update as update, touch_id as id from scouting.public_matches where pc_update=$1 and pc_id=$2'
    : 'select pc_update as update, pc_id as id from scouting.public_matches where touch_update=$1 and touch_id=$2';
  const {rows} = await database().query(query,[update,id]);
  if (rows[0]) return playerHref(edition === 'pc' ? 'touch' : 'pc', rows[0].update, rows[0].id);
}
export async function currentSnapshots() {
  return (await Promise.all(editions.map(edition => snapshot(edition)))).filter(scope => scope !== undefined);
}
export async function indexedPlayers(offset: number, limit: number) {
  if (!indexOrigin()) return [];
  const {rows} = await database().query<{edition:Edition;update_key:string;id:string}>(
    'select edition,update_key,id from scouting.public_players order by edition,update_key,id offset $1 limit $2',[offset,limit]);
  return rows.map(({edition,update_key,id}) => playerHref(edition,update_key,id));
}
export async function indexPageCount(size: number) {
  if (!indexOrigin()) return 0;
  const {rows} = await database().query('select count(*) as count from scouting.public_players');
  return Math.ceil(Number(rows[0].count) / size);
}
