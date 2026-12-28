import {indexedPlayers,indexOrigin} from '../../../server/players';
import {namespace,sitemapPageSize,xml} from '../../../server/sitemap';

export async function GET(_:Request,{params}:{params:Promise<{page:string}>}) {
  const origin = indexOrigin();
  const {page} = await params;
  if (!origin) return new Response(null,{status:404});
  const number = /^[1-9][0-9]{0,5}\.xml$/.test(page) ? Number(page.slice(0,-4)) : 0;
  const urls = page === 'info.xml' ? ['/sources','/methodology','/about','/privacy','/corrections']
    : number ? await indexedPlayers((number-1)*sitemapPageSize,sitemapPageSize) : [];
  if (!urls.length) return new Response(null,{status:404});
  return xml(`<urlset xmlns="${namespace}">${urls.map(url => `<url><loc>${origin+url}</loc></url>`).join('')}</urlset>`);
}
