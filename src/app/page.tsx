import type {Metadata} from 'next';
import Link from 'next/link';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {editionName, roles} from '../features/players/catalog';
import {SearchForm} from '../features/players/search-form';
import {isEdition,lastPage,normalize,queryText,searchHref} from '../features/players/search';
import {demo,playerHref,searchPlayers,snapshot} from '../server/players';

export const metadata: Metadata = { robots:{index:false,follow:true} };
export default async function Home({searchParams}: {searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  const params = await searchParams;
  const preferred = (await cookies()).get('fm_edition')?.value;
  const edition = isEdition(params.edition) ? params.edition : isEdition(preferred) ? preferred : 'pc';
  const invalidEdition = params.edition !== undefined && !isEdition(params.edition);
  const query = queryText(params.q);
  const requestedPage = Number(params.page ?? 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? Math.min(requestedPage,lastPage) : 1;
  if (params.edition === undefined) redirect(searchHref(edition,query,page));
  const retry = searchHref(edition,query,page);
  const data = await (async () => {
    try {
      const scope = await snapshot(edition);
      const results = scope && !(query && !normalize(query)) ? await searchPlayers(scope,query,page) : undefined;
      return {scope, results, failed:false};
    } catch {
      return {failed:true};
    }
  })();
  return <>
    <section className="hero">
      <div className="pitch" aria-hidden="true"><i /></div>
      <div className="hero-content">
        <p className="eyebrow">{demo ? 'FM27 / Fictional demo' : 'FM27 / Player database'}</p>
        <h1>Find your next signing.</h1>
        <p>Look up players in FM27 PC and Touch, and see what drives their role ratings.</p>
      </div>
    </section>
    <SearchForm key={edition} edition={edition} query={query} enabled={Boolean(data.scope) || data.failed} />
    <section aria-labelledby="directory">
      <div className="section-heading"><h2 id="directory">Player directory</h2>{data.scope && <span className="tag">{editionName[edition]} · {data.scope.label}</span>}</div>
      {invalidEdition && <p className="notice">That edition is unavailable. Choose PC or Touch above.</p>}
      {query && <p className="muted">Results for “{query}” · <a href={searchHref(edition)}>Clear search</a></p>}
      {data.failed ? <p className="notice">The player database could not respond. <a href={retry}>Try again</a>.</p>
        : !data.scope ? <p className="notice">{editionName[edition]} is unavailable. Choose another edition above.</p>
        : !data.results?.items.length ? <p className="notice">{page > 1 ? 'There are no players on this page.' : query ? 'No matching players. Try a different spelling or alias.' : 'This edition has no published players yet.'}</p>
        : <ul className="directory">{data.results.items.map(player => {
          const position = player.primary ?? player.positions[0];
          const link = playerHref(edition,data.scope!.update,player.id);
          const back = new URLSearchParams();
          if (query) back.set('q',query);
          if (page > 1) back.set('page',String(page));
          return <li key={player.id}><Link className="player-row" href={back.size ? link + '?' + back : link}>
            <span className="initials" aria-hidden="true">{player.name.split(/\s+/).slice(0,2).map(word => [...word][0]).join('')}</span>
            <span><strong>{player.name}</strong><small>{player.club ?? 'Club unknown'} · {player.nationality ?? 'Nationality unknown'}</small></span>
            <span className="tag position">{position ?? 'Unknown'}<span className="sr-only">{position ? ' · '+roles[position] : ' position'}</span></span>
            <span className="chevron" aria-hidden="true">›</span>
          </Link></li>;
        })}</ul>}
      {(page > 1 || data.results?.more) && <nav className="pagination" aria-label="Results pages">
        {page > 1 && <Link className="button" href={searchHref(edition,query,page-1)}>Previous</Link>}
        <span>Page {page}</span>
        {data.results?.more && page < lastPage && <Link className="button" href={searchHref(edition,query,page+1)}>Next</Link>}
        {data.results?.more && page === lastPage && <span>Refine your search to see more.</span>}
      </nav>}
    </section>
  </>;
}
