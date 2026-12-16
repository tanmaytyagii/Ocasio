import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our story',
  description: 'Meet the idea behind Ocasio, started by three developer friends who want to make finding local event vendors easier.',
};

export default function StoryPage() {
  return (
    <>
      <section className="page-intro story-intro wrap">
        <div>
          <p className="section-label">Our story</p>
          <h1>Three friends. <em>One shared idea.</em></h1>
          <p className="lead">
            We’re three developer friends building Ocasio to make it easier to find the local
            people who can help bring an occasion to life.
          </p>
        </div>
        <div className="story-art" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="section wrap">
        <div className="section-heading story-body">
          <h2>It starts with <em>who you know.</em></h2>
          <div>
            <p>
              Most of us plan important occasions only once in a while. Finding a decorator,
              caterer or photographer often starts with asking around. A recommendation can be a
              great start, but it still takes time to understand what’s included and who fits your plans.
            </p>
            <p>
              That’s the gap we started talking about as friends. We want to give people a clearer
              way to discover local vendors, understand what each can offer and choose who they’d
              like to work with.
            </p>
            <p>
              For local vendors, we want their work to be easier to discover. For the person
              planning the occasion, we want the choices to feel more manageable.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="launch-panel">
          <div>
            <h2>See what we’re building.</h2>
            <p>Explore how choosing a service or putting together a package could work.</p>
          </div>
          <Link className="text-link" href="/explore/">See how it works <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
