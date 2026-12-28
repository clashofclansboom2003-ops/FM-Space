export const sitemapPageSize = 10000;
export function xml(content: string) {
  return new Response('<?xml version="1.0" encoding="UTF-8"?>'+content,{
    headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=300'},
  });
}
export const namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';
