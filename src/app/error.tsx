'use client';

import {GlassButton} from '@/components/ui/glass-button';

export default function ErrorPage({reset}: {reset:() => void}) {
  return <section className="prose"><h1>Page temporarily unavailable</h1><p>Try loading this page again.</p><GlassButton className="glass-button-control" size="sm" onClick={reset}>Try again</GlassButton></section>;
}
