import Link from 'next/link';
import { OccasionArt } from './occasion-art';
import { guides } from './guides/content';
import { GuideCards } from './guides/guide-cards';
import { canonicalOrigin, JsonLd, mainPages, pageMetadata, siteName } from './seo';

export const metadata = pageMetadata(mainPages.home);

export default function HomePage() {
  return (
    <>
      {canonicalOrigin && <JsonLd content={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteName,
        url: new URL('/', canonicalOrigin).href,
        publisher: { '@type': 'Organization', name: siteName, url: new URL('/', canonicalOrigin).href },
      }} />}
      <section className="hero wrap">
        <div className="hero-copy">
          <h1>Find the right people for <em>your occasion.</em></h1>
          <p className="lead">
            Ocasio is building a place to discover local event vendors and put together services
            that fit the occasion you have in mind.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/explore/">
              See how it works <span aria-hidden="true">↗</span>
            </Link>
            <p className="launch-status">Bookings aren’t open yet.</p>
          </div>
        </div>
        <OccasionArt />
      </section>

      <section className="section wrap">
        <div className="section-heading">
          <h2>One service or <em>the whole occasion.</em></h2>
          <p>
            Start with what you need. We’re designing Ocasio so you can choose one service or build
            a package around your plans.
          </p>
        </div>
        <div className="choice-grid">
          <article>
            <h3>Find one service</h3>
            <p>Already have the venue and food sorted? Look for someone to handle the décor.</p>
          </article>
          <article>
            <h3>Build a package</h3>
            <p>Bring together services such as décor, catering and photography. Choose who does each part.</p>
          </article>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-heading guide-home-heading">
          <div>
            <h2>Start planning <em>today.</em></h2>
            <p>Use these guides to work out what you need and what to ask before choosing a vendor.</p>
          </div>
          <Link href="/guides/" className="text-link">See all planning guides <span aria-hidden="true">↗</span></Link>
        </div>
        <GuideCards items={guides.slice(0, 3)} />
      </section>

      <section className="wrap">
        <div className="story-banner">
          <h2>Three friends. <em>One shared idea.</em></h2>
          <Link className="text-link" href="/about/">Read our story <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
