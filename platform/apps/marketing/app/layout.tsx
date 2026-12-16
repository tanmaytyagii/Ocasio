import type { Metadata } from 'next';
import Link from 'next/link';
import { Navigation } from './navigation';
import './styles.css';

export const metadata: Metadata = {
  title: {
    default: 'Ocasio — Find the right people for your occasion',
    template: '%s · Ocasio',
  },
  description: 'Ocasio is building a place to discover local event vendors and put together services that fit your occasion. Bookings aren’t open yet.',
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
            <Link href="/about/">Our story</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}
