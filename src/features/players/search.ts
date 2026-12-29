import { editions, type Edition } from './catalog.ts';

export const pageSize = 8;
export const queryLimit = 80;
export const lastPage = 250;
export const isEdition = (value: unknown): value is Edition => editions.some(edition => edition === value);
export function queryText(value: unknown) {
  return typeof value === 'string' ? value.slice(0, queryLimit).trim() : '';
}
export function normalize(value: string) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/['’ʼ]/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}
export function searchHref(edition: Edition, q = '', page = 1, filter?:string) {
  const params = new URLSearchParams({ edition });
  if (q) params.set('q', q);
  if (page > 1) params.set('page', String(page));
  if (filter) params.set('filter', filter);
  return '/?' + params;
}
export const slugPattern = /^[a-z0-9][a-z0-9_-]{0,63}$/;
