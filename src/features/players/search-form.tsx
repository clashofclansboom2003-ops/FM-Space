'use client';

import {filters,type Filter} from './demo-scouting';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect, useRef, useTransition} from 'react';
import { editions, editionName, type Edition } from './catalog';
import { queryLimit, queryText, searchHref } from './search';
import { GlassButton, GlassButtonLink } from '@/components/ui/glass-button';

export function SearchForm({edition, query, enabled, demo, filter}: {demo:boolean;filter?:Filter;edition: Edition; query: string; enabled: boolean}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    function restore() {
      clearTimeout(timer.current);
      if (input.current) input.current.value = queryText(new URLSearchParams(location.search).get('q'));
    }
    window.addEventListener('popstate', restore);
    return () => {
      window.removeEventListener('popstate', restore);
      clearTimeout(timer.current);
    };
  }, []);

  function search(value: string) {
    clearTimeout(timer.current);
    const url = searchHref(edition, queryText(value),1,filter);
    if (url !== location.pathname + location.search) startTransition(() => router.push(url, {scroll:false}));
  }

  return <div className="search-controls">
    <nav className="edition-control" aria-label="Edition">
      {editions.map(option => <Link key={option} href={searchHref(option,query,1,filter)} aria-current={edition === option ? 'page' : undefined}
        onClick={() => {
          clearTimeout(timer.current);
          document.cookie = 'fm_edition=' + option + '; Path=/; Max-Age=31536000; SameSite=Lax' +
            (location.protocol === 'https:' ? '; Secure' : '');
        }}>{editionName[option]}</Link>)}
    </nav>
    <form className="search-form" action="/" role="search" onSubmit={event => {
      event.preventDefault();
      search(input.current?.value ?? '');
    }}>
      <input type="hidden" name="edition" value={edition} />
      {filter && <input type="hidden" name="filter" value={filter} />}
      <label className="sr-only" htmlFor="player-search">Player name</label>
      <div className="search-line">
        <input ref={input} id="player-search" name="q" placeholder={demo?'Name or club':'Name or alias'}
          defaultValue={query} maxLength={queryLimit} autoComplete="off" disabled={!enabled}
          onChange={event => {
            clearTimeout(timer.current);
            const value = event.currentTarget.value;
            timer.current = setTimeout(() => search(value), 320);
          }} />
        <GlassButton className="search-glass-button" size="sm" type="submit" disabled={!enabled}>Search</GlassButton>
      </div>
    </form>
    {demo && <nav className="filters" aria-label="Quick filters">
      {Object.entries(filters).map(([key,label])=><GlassButtonLink key={key} className="filter-glass-button" size="sm" scroll={false} aria-current={filter===key?'true':undefined}
        onClick={()=>clearTimeout(timer.current)} href={searchHref(edition,query,1,filter===key?undefined:key)}>{label}</GlassButtonLink>)}
    </nav>}
    <span className="search-progress" role="status">{pending ? 'Searching…' : ''}</span>
  </div>;
}
