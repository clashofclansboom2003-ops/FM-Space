import {cards,portrait,readFilter} from '../features/players/demo-scouting';
import {Stadium} from '../features/players/motion';
import type {Metadata} from 'next';
import Link from 'next/link';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {editionName, roles} from '../features/players/catalog';
import {SearchForm} from '../features/players/search-form';
import {GlassButtonLink} from '../components/ui/glass-button';
import {isEdition,lastPage,normalize,queryText,searchHref} from '../features/players/search';
import {demo,playerHref,searchPlayers,snapshot} from '../server/players';

export const metadata: Metadata = { robots:{index:false,follow:true} };
export default async function Home({searchParams}: {searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  const params = await searchParams;
  const preferred = (await cookies()).get('fm_edition')?.value;
  const edition = isEdition(params.edition) ? params.edition : isEdition(preferred) ? preferred : 'pc';
  const invalidEdition = params.edition !== undefined && !isEdition(params.edition);
  const query = queryText(params.q);
  const filter=demo ? readFilter(params.filter) : undefined;
  const requestedPage = Number(params.page ?? 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? Math.min(requestedPage,lastPage) : 1;
  if (params.edition === undefined) redirect(searchHref(edition,query,page,filter));
  const retry = searchHref(edition,query,page,filter);
  const data = await (async () => {
    try {
      const scope = await snapshot(edition);
      const results = scope && !(query && !normalize(query)) ? await searchPlayers(scope,query,page,filter) : undefined;
      return {scope, results, failed:false};
    } catch {
      return {failed:true};
    }
  })();
  return <>
    <section className="hero hero-search">
      <Stadium />
      <h1>Player search</h1>
      <SearchForm key={edition} demo={demo} filter={filter} edition={edition} query={query} enabled={Boolean(data.scope) || data.failed} />
    </section>
    <section aria-labelledby="directory">
      <div className="section-heading"><h2 id="directory">Player directory</h2>{data.scope && <span className="tag">FM27 {editionName[edition]} · {demo ? "Fictional demo" : data.scope.label}</span>}</div>
      {invalidEdition && <p className="notice">That edition is unavailable. Choose PC or Touch above.</p>}
      {query && <p className="query-summary"><span>Results for “{query}”</span> <a href={searchHref(edition,"",1,filter)}>Clear search</a></p>}
      {data.failed ? <p className="notice">The player database could not respond. <a href={retry}>Try again</a>.</p>
        : !data.scope ? <p className="notice">{editionName[edition]} is unavailable. Choose another edition above.</p>
        : !data.results?.items.length ? <p className="notice">{page > 1 ? 'There are no players on this page.' : filter ? 'No matching players. Clear the filter or try another name.' : query ? 'No matching players. Try a different spelling or alias.' : 'This edition has no published players yet.'}</p>
        : <div className={demo?'results':'results imported'}>
          <div className="columns"><span>Player</span><span className="wide">Club</span><span className="wide">Position</span>
          {demo && <><span>Age</span><span>CA</span><span>PA</span><span className="growth">CA to PA</span></>}</div>
          <ul className="directory">{data.results.items.map(player => {
          const card=demo ? cards[player.id] : undefined;
          const club=card?.free?'Free agent':player.club ?? 'Club unknown';
          const position = player.positions.join(' / ');
          const link = playerHref(edition,data.scope!.update,player.id);
          const back = new URLSearchParams();
          if (filter) back.set('filter',filter);
          if (query) back.set('q',query);
          if (page > 1) back.set('page',String(page));
          return <li key={player.id}><Link className="player-row" href={back.size ? link + '?' + back : link}>
            <span className="name"><span className={card?.portrait!==undefined?'face':'initials'} style={card?.portrait!==undefined?portrait(card.portrait):undefined} aria-hidden="true">{card?.portrait===undefined && player.name.split(/\s+/).slice(0,2).map(word=>word[0]).join('')}</span>
              <span><strong>{player.name}</strong><small>{club} · {position || 'Unknown'}</small></span></span>
            <span className="wide">{club}</span>
            <span className="wide">{position || 'Unknown'}<span className="sr-only">{player.positions.map(role=>roles[role]).join(', ')}</span></span>
            {card && <><span><span className="sr-only">Age </span>{card.age}</span>
              <span><span className="sr-only">Current ability </span>{card.ca}</span>
              <span className="pa"><span className="sr-only">Potential ability </span>{card.pa}</span>
              <span className="growth"><i style={{background:'linear-gradient(to right,#7393b0 '+card.ca/2+'%,#8af3ff '+card.ca/2+'% '+card.pa/2+'%,#29445a '+card.pa/2+'%)'}}/>+{card.pa-card.ca}</span></>}
          </Link></li>;
        })}</ul></div>}
      {(page > 1 || data.results?.more) && <nav className="pagination" aria-label="Results pages">
        {page > 1 && <GlassButtonLink className="glass-button-control" size="sm" href={searchHref(edition,query,page-1,filter)}>Previous</GlassButtonLink>}
        <span>Page {page}</span>
        {data.results?.more && page < lastPage && <GlassButtonLink className="glass-button-control" size="sm" href={searchHref(edition,query,page+1,filter)}>Next</GlassButtonLink>}
        {data.results?.more && page === lastPage && <span>Refine your search to see more.</span>}
      </nav>}
    </section>
  </>;
}
