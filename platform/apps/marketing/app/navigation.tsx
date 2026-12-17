'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navigation() {
  const pathname = usePathname().replace(/\/$/, '');
  const guidesActive = pathname === '/guides' || pathname.startsWith('/guides/');

  return (
    <nav className="main-navigation" aria-label="Main navigation">
      <Link href="/explore/" aria-current={pathname === '/explore' ? 'page' : undefined}>
        How it works
      </Link>
      <Link href="/guides/" aria-current={guidesActive ? 'page' : undefined}>
        Guides
      </Link>
      <Link href="/about/" aria-current={pathname === '/about' ? 'page' : undefined}>
        Our story
      </Link>
    </nav>
  );
}
