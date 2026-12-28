import Link from 'next/link';

export default function NotFound() {
  return <section className="prose"><h1>Profile or page unavailable</h1><p>Check the link or search the current PC and Touch databases.</p><Link className="button" href="/">Go to player search</Link></section>;
}
