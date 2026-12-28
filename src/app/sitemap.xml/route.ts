import {indexOrigin,indexPageCount} from '../../server/players';
import {namespace,sitemapPageSize,xml} from '../../server/sitemap';
export const dynamic = 'force-dynamic';

export async function GET() {
  const origin = indexOrigin();
  if (!origin) return new Response(null,{status:404});
  const count = await indexPageCount(sitemapPageSize);
  const urls = ['/player-sitemaps/info.xml',...Array.from({length:count},(_,index) => `/player-sitemaps/${index+1}.xml`)];
  return xml(`<sitemapindex xmlns="${namespace}">${urls.map(url => `<sitemap><loc>${origin+url}</loc></sitemap>`).join('')}</sitemapindex>`);
}
