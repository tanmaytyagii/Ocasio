import Link from 'next/link';
import { OccasionArt } from './occasion-art';

export default function HomePage() {
  return (
    <>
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

      <section className="wrap">
        <div className="story-banner">
          <h2>Three friends. <em>One shared idea.</em></h2>
          <Link className="text-link" href="/about/">Read our story <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
