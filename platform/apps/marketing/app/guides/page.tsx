import Link from 'next/link';
import { mainPages, pageMetadata } from '../seo';
import { guides } from './content';
import { GuideCards } from './guide-cards';

export const metadata = pageMetadata(mainPages.guides);

export default function GuidesPage() {
  return (
    <>
      <section className="page-intro guides-intro wrap">
        <p className="section-label">Planning guides</p>
        <h1>Make a plan for <em>your occasion.</em></h1>
        <p className="lead">Start with a checklist, get clear on what you need from suppliers, or work through a specific celebration.</p>
      </section>
      <section className="section guide-library wrap">
        <div className="section-heading"><h2>Choose a guide</h2></div>
        <GuideCards items={guides} />
      </section>
      <section className="wrap">
        <div className="launch-panel">
          <div>
            <h2>See what we’re building.</h2>
            <p>Ocasio plans to help you discover local vendors and choose the services that fit.</p>
          </div>
          <Link href="/explore/" className="text-link">How Ocasio will work <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
