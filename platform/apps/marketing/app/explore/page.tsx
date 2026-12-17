import Link from 'next/link';

import { mainPages, pageMetadata } from '../seo';

export const metadata = pageMetadata(mainPages.explore);

export default function HowItWorksPage() {
  return (
    <>
      <section className="page-intro wrap">
        <p className="section-label">How it works</p>
        <h1>Start with <em>what you need.</em></h1>
        <p className="lead">
          We’re building Ocasio so you can discover local vendors, choose the services that fit,
          and send a request for the vendor to confirm.
        </p>
      </section>

      <section className="section wrap">
        <div className="example">
          <p className="section-label">An illustrative example</p>
          <h2>A birthday at home</h2>
          <div className="choice-grid">
            <article>
              <h3>Choose one service</h3>
              <p>
                If you’ve already organised food and photos, you could compare recommended
                decorators and choose one for the party.
              </p>
            </article>
            <article>
              <h3>Put together a package</h3>
              <p>
                If you need décor, catering and photography, you could choose a vendor for each
                service. You could swap the photographer and keep your other choices.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-heading">
          <h2>From an idea <em>to a request.</em></h2>
        </div>
        <ol className="steps">
          <li><h3>Share the basics</h3><p>Start with your occasion, date and the help you’re looking for.</p></li>
          <li><h3>Choose what fits</h3><p>Review recommended vendors and choose one service or a combination.</p></li>
          <li><h3>Ask for confirmation</h3><p>Each vendor would confirm availability and accept their part of the request.</p></li>
        </ol>
        <p className="section-note">
          We also plan to offer optional paid help with finding vendors and coordinating the occasion.
        </p>
      </section>

      <section className="section wrap questions">
        <h2>Questions about Ocasio</h2>
        <div className="question-list">
          <details>
            <summary>Can I book through Ocasio now?</summary>
            <p>Bookings aren’t open yet. You can use our <Link href="/guides/">planning guides</Link> to work out what you need for your occasion.</p>
          </details>
          <details>
            <summary>Do I have to choose a package?</summary>
            <p>Our plan is to offer both options. You’ll be able to choose a single service or put together a package and choose the vendor for each part.</p>
          </details>
          <details>
            <summary>How would I know my booking is confirmed?</summary>
            <p>Under the planned model, each vendor accepts their own part of a request. A request alone does not confirm a service.</p>
          </details>
          <details>
            <summary>Where will Ocasio launch?</summary>
            <p>We’re still deciding where to launch. We’ll share confirmed service areas when they’re ready.</p>
          </details>
        </div>
      </section>

      <section className="wrap">
        <div className="launch-panel">
          <div>
            <h2>Bookings aren’t open yet.</h2>
            <p>We’re still building Ocasio and deciding where to launch.</p>
          </div>
          <Link className="text-link" href="/about/">Read our story <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
