import type {Metadata} from 'next';
import {GlassButtonLink} from '../../components/ui/glass-button';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {catalogVersion,editionName,editions,fields,roles,type Role} from '../../features/players/catalog';
import {minimumCoverage,models,scoringVersion} from '../../features/players/scoring';
import {currentSnapshots,demo,indexOrigin} from '../../server/players';

const titles = {methodology:'Rating methodology',sources:'Database sources',about:'About Touchline Index',privacy:'Privacy',corrections:'Corrections'};
type Info = keyof typeof titles;
type Props = {params:Promise<{info:string}>};
function valid(info:string):info is Info {
  return Object.hasOwn(titles,info);
}

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {info} = await params;
  if (!valid(info)) notFound();
  const origin = indexOrigin();
  const title = titles[info];
  const url = origin ? origin+'/'+info : undefined;
  return {title,robots:{index:Boolean(url),follow:Boolean(url)},alternates:url ? {canonical:url} : undefined,
    openGraph:{title,url,type:'website'}};
}

export default async function Information({params}:Props) {
  const {info} = await params;
  if (!valid(info)) notFound();
  const snapshots = info === 'sources' ? await currentSnapshots() : [];
  const address = process.env.FM_CORRECTIONS_EMAIL;
  const contact = address && /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(address) ? address : undefined;
  return <article className="prose">
    <Link className="back" href="/">← Player search</Link>
    <h1>{titles[info]}</h1>
    {info === 'methodology' && <>
      <p>Role suitability estimates how a player’s recorded attributes fit a position today. Touchline Index uses its own editorial model. It has no verified relationship to the match engine, player development or results across editions or updates.</p>
      <section><h2>How a score is calculated</h2><p>Version <strong>{scoringVersion}</strong> starts with the documented primary position. Where the snapshot lists positions without a primary, choose one. Goalkeepers have their own model.</p>
        <ol><li>For each weighted attribute, convert the recorded value from 1–20 to 0–100 using (value − 1) × 100 / 19.</li>
          <li>Divide the weight of observed attributes by total positive weight. Require at least {minimumCoverage}% weighted coverage and every essential attribute.</li>
          <li>Multiply each observed normalized value by its weight, sum these products and divide by observed weight. The headline rounds to a whole number.</li></ol>
        <p>Unknown values contribute neither points nor observed weight. Category scores use observed factors in that category. A recorded value of 1 counts as observed and normalizes to zero. Insufficient data suppresses the headline.</p>
      </section>
      <section><h2>Role weights</h2><p>Every weight below is an editorial assumption. Unlisted fields have zero weight. Hidden attributes, personality, media descriptions and potential ability have zero weight.</p>
        {(Object.entries(models) as [Role,(typeof models)[Role]][]).map(([role,model]) =>
          <details key={role}><summary>{roles[role]}</summary>
            <ul>{Object.entries(model.weights).map(([label,weight]) => <li key={label}>{label} · weight {weight}{model.essential.some(field => field === label) && ' · essential'}</li>)}</ul>
          </details>)}
      </section>
      <section><h2>Evidence and limits</h2>
        <p>Sports Interactive’s FM27 PC training and tactical effectiveness overview and FM27 Touch platform notes describe game features. They give no numerical basis for these weights. No community finding met the threshold for transferring weights across versions. Fixture tests check the arithmetic and interface. Validation against authorized player data is pending.</p>
        <Link href="/sources">Read the edition and source notes</Link>
      </section>
    </>}
    {info === 'sources' && <>
      <p>Each edition and base update is a separate snapshot. Transfers, custom databases and changes inside an individual save can differ from a published snapshot.</p>
      <section><h2>Available snapshots</h2>{editions.map(edition => {
        const scope = snapshots.find(item => item.edition === edition);
        return <section key={edition}><h3>FM27 {editionName[edition]}</h3>{scope ? <>
          <p><strong>{scope.label}</strong>{demo && ' · Fictional demo'} · {scope.coverage.length} of {fields.length} candidate numeric fields documented for this snapshot.</p>
          <p>{scope.source} · Imported {scope.importedAt} · {scope.permissions}</p>
          <p>Hidden personality values: {scope.personalityCoverage.length} published field{scope.personalityCoverage.length === 1 ? '' : 's'}. Media descriptions: {scope.mediaAllowed ? 'supported where recorded' : 'unavailable'}.</p>
        </> : <p>No approved current snapshot is available.</p>}</section>;
      })}</section>
      <section><h2>Catalog and publisher sources</h2>
        <p>The {catalogVersion} catalog models a target of {fields.length} numerical fields for testing. The official field definitions, scales, counts and hidden-field availability still require verification for each edition and update. Personality and media descriptions are tracked separately.</p>
        <ul><li><a href="https://www.footballmanager.com/fm27">Football Manager 27 product page</a> · Publisher launch and platform information</li>
          <li><a href="https://www.footballmanager.com/fm27/features/fm27-touch-new-features-new-possibilities">FM27 Touch platform and features</a> · Apple devices edition</li>
          <li><a href="https://www.footballmanager.com/fm27/features/fm27-training-and-tactical-effectiveness">FM27 training and tactical effectiveness</a> · PC feature overview</li></ul>
        <p>Publisher product and feature pages establish release and product context. Public redistribution requires permission covering the specific dataset and any hidden or descriptive fields displayed.</p>
      </section>
    </>}
    {info === 'about' && <>
      <p>Touchline Index is an independent fan project for Football Manager 2027 PC and Football Manager 2027 Touch on Apple devices. It is unaffiliated with Sports Interactive, SEGA or Apple.</p>
      <p>Lookup is free. The site has no accounts, save uploads, ads or public editing. {demo && 'The profiles and club names in this review are fictional.'}</p>
      <Link href="/sources">View the database sources</Link>
      <section><h2>Photography</h2>
        <p>The search scene and fictional player portraits are AI-generated. Demo ages and ability ratings are fictional. Current ability (CA) and potential ability (PA) use a 1–200 scale. They do not affect role scoring.</p>
        <ul>
          <li>Touchline photograph by <a href="https://unsplash.com/photos/AWdCgDDedH0">Emilio Garcia</a></li>
          <li>Stadium photograph by <a href="https://unsplash.com/photos/DOicNPBVSHs">Alex Simpson</a></li>
        </ul>
        <p>Both are used under the <a href="https://unsplash.com/license">Unsplash License</a>.</p>
      </section>
    </>}
    {info === 'privacy' && <>
      <p>The site uses one first-party preference cookie, <code>fm_edition</code>, to remember PC or Touch for up to one year. You can remove it through your browser’s website-data settings. The edition, search and page may also be stored in your history as part of the URL.</p>
      <p>The site sends no search terms to analytics and sets no tracking or advertising cookies. It has no account system. Hosting or preview providers may log request paths, IP addresses, timestamps and errors to operate the service. Search terms in a URL can appear in request logs.</p>
      <p>Corrections sent by email are handled by the email provider and the recipient. Include only the game data needed to explain the error.</p>
    </>}
    {info === 'corrections' && <>
      <p>Include the profile link, edition, database update, field name, expected value and an authorized source.</p>
      {contact ? <GlassButtonLink className="glass-button-control" size="sm" href={'mailto:'+contact+'?subject=Touchline%20Index%20correction'}>Email a correction</GlassButtonLink>
        : <p className="notice">The correction address is pending configuration.</p>}
    </>}
  </article>;
}
