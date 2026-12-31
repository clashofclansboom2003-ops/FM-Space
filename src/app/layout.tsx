import type { Metadata } from 'next';
import Link from 'next/link';
import './style.css';
import '../components/ui/glass-button.css';

export const metadata: Metadata = {
  title: {default:'Touchline Index | FM27 player database', template:'%s | Touchline Index'},
  description:'An independent player reference for Football Manager 2027 PC and Touch.',
  referrer:'strict-origin-when-cross-origin',
};

export default function Layout({children}: Readonly<{children:React.ReactNode}>) {
  return <html lang="en"><body>
    <a className="skip" href="#content">Skip to content</a>
    <header className="top"><div className="shell top-inner">
      <Link className="brand" href="/"><span className="mark" aria-hidden="true" />Touchline Index</Link>
      <nav aria-label="Main"><Link href="/">Search</Link><Link href="/sources">Sources</Link></nav>
    </div></header>
    <main className="shell" id="content">{children}</main>
    <footer className="footer"><div className="shell footer-inner">
      <p>Independent Football Manager fan project</p>
      <nav aria-label="Site information">
        <Link href="/methodology">Methodology</Link><Link href="/about">About</Link>
        <Link href="/privacy">Privacy</Link><Link href="/corrections">Corrections</Link>
      </nav>
    </div></footer>
  </body></html>;
}
