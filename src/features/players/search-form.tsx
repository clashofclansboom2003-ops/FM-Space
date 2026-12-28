'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect, useRef, useTransition} from 'react';
import { editions, editionName, type Edition } from './catalog';
import { queryLimit, queryText, searchHref } from './search';

export function SearchForm({edition, query, enabled}: {edition: Edition; query: string; enabled: boolean}) {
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
    const url = searchHref(edition, queryText(value));
    if (url !== location.pathname + location.search) startTransition(() => router.push(url, {scroll:false}));
  }

  return <div className="search-controls">
    <nav className="edition-control" aria-label="Edition">
      {editions.map(option => <Link key={option} href={searchHref(option,query)} aria-current={edition === option ? 'page' : undefined}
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
      <label htmlFor="player-search">Player name</label>
      <div className="search-line">
        <input ref={input} id="player-search" name="q" placeholder="Search by name or alias"
          defaultValue={query} maxLength={queryLimit} autoComplete="off" disabled={!enabled}
          onChange={event => {
            clearTimeout(timer.current);
            const value = event.currentTarget.value;
            timer.current = setTimeout(() => search(value), 320);
          }} />
        <button type="submit" disabled={!enabled}>Search</button>
      </div>
    </form>
    <span className="search-progress" role="status">{pending ? 'Searching…' : ''}</span>
  </div>;
}
