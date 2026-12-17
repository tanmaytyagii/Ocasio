import type { Metadata } from 'next';
import Link from 'next/link';
import { Navigation } from './navigation';
import { canonicalOrigin } from './seo';
import './styles.css';

export const metadata: Metadata = {
  robots: canonicalOrigin ? { index: true, follow: true } : { index: false, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header wrap">
          <Link className="wordmark" href="/" aria-label="Ocasio home">
            ocasio<span aria-hidden="true">.</span>
          </Link>
          <Navigation />
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer wrap">
          <Link className="wordmark" href="/" aria-label="Ocasio home">
            ocasio<span aria-hidden="true">.</span>
          </Link>
          <p>Bookings aren’t open yet.</p>
          <nav aria-label="Footer navigation">
            <Link href="/explore/">How it works</Link>
            <Link href="/guides/">Planning guides</Link>
            <Link href="/about/">Our story</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}
