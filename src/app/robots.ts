import type {MetadataRoute} from 'next';
import {indexOrigin} from '../server/players';

export default function robots(): MetadataRoute.Robots {
  const origin = indexOrigin();
  return origin
    ? { rules:{userAgent:'*',allow:'/'},sitemap:origin+'/sitemap.xml' }
    : {rules:{userAgent:'*',disallow:'/'}};
}
