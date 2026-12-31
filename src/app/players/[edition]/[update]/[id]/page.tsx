import {Charts} from '../../../../../features/players/charts';
import {GlassButtonLink} from '../../../../../components/ui/glass-button';
import {cards,portrait,readFilter} from '../../../../../features/players/demo-scouting';
import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {cache} from 'react';
import {editionName,fields,groups,personalityFields,roles,type Field,type Player,type Role,type Snapshot} from '../../../../../features/players/catalog';
import {isEdition,queryText,searchHref,slugPattern} from '../../../../../features/players/search';
import {minimumCoverage,score,scoringVersion} from '../../../../../features/players/scoring';
import {demo,getPlayer,indexOrigin,otherPlayer,playerHref} from '../../../../../server/players';

type Props = {
  params:Promise<{edition:string;update:string;id:string}>;
  searchParams:Promise<Record<string,string|string[]|undefined>>;
};
const lookup = cache(async (edition:string, update:string, id:string) => {
  if (!isEdition(edition) || !slugPattern.test(update) || !slugPattern.test(id)) notFound();
  const result = await getPlayer(edition,update,id);
  if (!result) notFound();
  return result;
});

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {edition,update,id} = await params;
  const {player,scope} = await lookup(edition,update,id);
  const title = `${player.name} · ${player.club ?? 'Club unknown'} · ${editionName[scope.edition]} ${scope.label} · ${player.id}`;
  const description = `${demo ? 'Fictional demonstration. ' : ''}${player.name} in FM27 ${editionName[scope.edition]}, database ${scope.label}. View attributes and role suitability.`;
  const origin = indexOrigin();
  const url = origin ? origin + playerHref(scope.edition,update,id) : undefined;
  return {title,description,robots:{index:Boolean(url),follow:Boolean(url)},alternates:url ? {canonical:url} : undefined,
    openGraph:{title,description,url,type:'website',siteName:'Touchline Index'},twitter:{card:'summary',title,description}};
}

function AttributeList({labels,player,scope}: {labels:readonly Field[];player:Player;scope:Snapshot}) {
  const recorded=labels.filter(label=>player.attributes[label]!==undefined);
  const missing=labels.filter(label=>player.attributes[label]===undefined);
  return <>
    <dl className="stats">{recorded.map(label=>{
      const value=player.attributes[label]!;
      return <div className="stat" key={label}><dt>{label}</dt><dd>
        <strong className={value>=15?"high":value>=11?"mid":value>=6?"low":"muted"}>{value}</strong><span className="sr-only"> / 20</span>
      </dd></div>;
    })}</dl>
    {missing.length>0 && <details><summary>{missing.length} unrecorded</summary>
      <dl className="stats">{missing.map(label=><div className="stat" key={label}><dt>{label}</dt>
        <dd className="muted">{scope.coverage.includes(label)?'Unknown':'Unavailable'}</dd></div>)}</dl>
    </details>}
  </>;
}

export default async function Profile({params,searchParams}: Props) {
  const {edition,update,id} = await params;
  const {scope,player} = await lookup(edition,update,id);
  const query = await searchParams;
  const filter=demo ? readFilter(query.filter) : undefined;
  const card=demo ? cards[player.id] : undefined;
  const requestedRole = typeof query.role === 'string' ? query.role as Role : undefined;
  const role = requestedRole && player.positions.includes(requestedRole) ? requestedRole : player.primary;
  const rating = role ? score(role,player.attributes) : undefined;
  const crossLink = await otherPlayer(scope.edition,update,id);
  const base = playerHref(scope.edition,update,id);
  const q = queryText(query.q);
  const page = Number(query.page);
  const safePage = Number.isInteger(page) && page >= 1 && page <= 250 ? page : 1;
  const attributeGroups = role === 'GK'
    ? ['Goalkeeping', 'Mental', 'Physical', 'Technical'] as const
    : ['Technical', 'Mental', 'Physical', 'Goalkeeping'] as const;
  const observed = scope.coverage.filter(field => player.attributes[field] !== undefined).length;
  return <>
    <Link className="back" href={searchHref(scope.edition,q,safePage,filter)}>← Back to search</Link>

    <section className="hero identity">
      {card?.portrait!==undefined && <div className="portrait" style={portrait(card.portrait)} />}
      <div className="hero-content">
        <p className="eyebrow">{card?.free?'Free agent':player.club ?? 'Club unknown'} · {player.nationality ?? 'Nationality unknown'}</p>
        <h1>{player.name}</h1>

        <p>{player.positions.length ? player.positions.map(position => roles[position]).join(' / ') : 'Position unknown'}{card && ' · Age '+card.age}</p>
        {card && <p className="ability">CA <b>{card.ca}</b> PA <b>{card.pa}</b></p>}
      </div>
    </section>
    <div className="context"><span>FM27 {editionName[scope.edition]} · {scope.label}{demo && ' · Fictional profile'}</span>
    {crossLink && <Link href={crossLink}>View {scope.edition === 'pc' ? 'Touch' : 'PC'} profile</Link>}</div>
    <section className="rating" aria-labelledby="rating-title">
      <h2 id="rating-title">Role suitability</h2>
      {rating ? <div className="rating-summary">
        <p className="score">{rating.value === null ? 'Insufficient data' : <><strong>{Math.round(rating.value)}</strong><span> / 100</span></>}</p>
        <p><strong>{role && roles[role]}</strong><br />{rating.coverage}% weighted coverage</p>
      </div> : <p>{player.positions.length ? 'Choose a position to calculate a rating.' : 'Insufficient data. No documented position is available.'}</p>}
      {(player.positions.length > 1 || (!role && player.positions.length === 1)) && <nav className="role-options" aria-label="Rating position">
        {player.positions.map(position => {
          const params = new URLSearchParams({role:position});
          if(filter) params.set('filter',filter);
          if (q) params.set('q',q);
          if (safePage > 1) params.set('page',String(safePage));
          return <GlassButtonLink className="glass-button-control" key={position} size="sm" scroll={false} href={base+'?'+params} aria-current={role === position ? 'true' : undefined}>{roles[position]}</GlassButtonLink>;
        })}
      </nav>}
      {rating && rating.value === null && <p className="rating-reason">
        {rating.missing.length > 0 && <>Essential fields missing: {rating.missing.join(', ')}. </>}
        {rating.coverage < minimumCoverage && <>At least {minimumCoverage}% weighted coverage is required.</>}
      </p>}
      <details><summary>Rating details</summary>
        <p>Current role suitability estimate · {scoringVersion} · {scope.label}. Scores across editions and updates may differ in coverage and meaning.</p>
        {rating && <><h3>Highest-weighted factors</h3><ul>
          {rating.factors.map(factor => <li key={factor.label}>{factor.label} · weight {factor.weight} · {factor.value === undefined ? 'Unknown' : factor.value + '/20'}</li>)}
        </ul><h3>Category breakdown</h3><ul>{rating.categories.map(category => <li key={category.group}>
          {category.group} · {category.value === null ? 'No observed factors' : Math.round(category.value) + '/100 for observed factors'}
        </li>)}</ul></>}
        <Link href="/methodology">Read the scoring methodology</Link>
      </details>
    </section>
    <section aria-labelledby="attributes">
      <div className="section-heading"><h2 id="attributes">Attributes</h2><span className="tag">Scale 1–20</span></div>
      <p className="muted">{observed} recorded · {scope.coverage.length} available in this catalog · {fields.length} candidate fields</p>
      <div className="attribute-grid">
        {attributeGroups.slice(0,3).map(group =>
          <section className="attribute-panel" key={group}><h3>{group}</h3><AttributeList labels={groups[group]} player={player} scope={scope} /></section>)}
        <Charts player={player} role={role}/>
      </div>
      <details className="disclosure"><summary>{attributeGroups[3]}</summary><AttributeList labels={groups[attributeGroups[3]]} player={player} scope={scope} /></details>
      <details className="disclosure"><summary>Hidden attributes</summary><p>Internal numeric fields included only where documented and authorized.</p>
        <AttributeList labels={groups['Hidden attributes']} player={player} scope={scope} />
      </details>
      <details className="disclosure"><summary>Personality</summary><p>Values and descriptions come from the snapshot. This site makes no personality inference.</p>
        <p><strong>Personality label</strong> · {player.personalityLabel ?? (scope.personalityLabelAllowed ? 'Unknown' : 'Unavailable')}</p>
        <dl className="stats">{personalityFields.map(label => <div className="stat" key={label}><dt>{label}</dt>
          <dd>{player.personality?.[label] !== undefined ? player.personality[label] + ' / 20' : scope.personalityCoverage.includes(label) ? 'Unknown' : 'Unavailable'}</dd></div>)}</dl>
      </details>
      <details className="disclosure"><summary>Media descriptions</summary><p>{player.media ?? (scope.mediaAllowed ? 'No media description recorded.' : 'Media descriptions are unavailable in this snapshot.')}</p></details>
      <details className="disclosure"><summary>Potential ability</summary><p>{card ? card.pa+" on a 1–200 scale (fictional demo)." : player.potential
        ? `${player.potential.value} on a ${player.potential.min}–${player.potential.max} scale.`
        : scope.potentialAllowed ? 'Unknown' : 'Unavailable'}</p></details>
      <details className="disclosure"><summary>Snapshot provenance</summary>
        <p>{scope.source} · Imported {scope.importedAt} · Field catalog {scope.catalog}</p><p>{scope.permissions}</p>
        <Link href="/sources">Edition coverage and sources</Link>
      </details>
    </section>
  </>;
}
