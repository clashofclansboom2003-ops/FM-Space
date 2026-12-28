'use client';

export default function ErrorPage({reset}: {reset:() => void}) {
  return <section className="prose"><h1>Page temporarily unavailable</h1><p>Try loading this page again.</p><button className="button" onClick={reset}>Try again</button></section>;
}
