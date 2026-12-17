import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found · Ocasio',
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return (
    <section className="page-intro missing wrap">
      <p className="section-label">404</p>
      <h1>This page has <em>slipped away.</em></h1>
      <p className="lead">The address may have changed. You can find your way back from the homepage.</p>
      <Link className="button" href="/">Back to Ocasio <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
