import Link from 'next/link';
import { notFound } from 'next/navigation';
import { canonicalOrigin, JsonLd, pageMetadata, siteName } from '../../seo';
import { Checklist } from '../checklist';
import { getGuide, guidePath, guides } from '../content';
import { GuideCards } from '../guide-cards';

type GuidePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  return pageMetadata({ ...guide, path: guidePath(slug) }, 'article');
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = guides.filter(other => other.slug !== slug).slice(0, 2);
  const articleUrl = canonicalOrigin ? new URL(guidePath(slug), canonicalOrigin).href : undefined;

  return (
    <>
      {canonicalOrigin && articleUrl && (
        <JsonLd content={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: guide.title,
              description: guide.description,
              mainEntityOfPage: articleUrl,
              author: { '@type': 'Organization', name: siteName, url: canonicalOrigin },
              publisher: { '@type': 'Organization', name: siteName },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Planning guides', item: new URL('/guides/', canonicalOrigin).href },
                { '@type': 'ListItem', position: 2, name: guide.title, item: articleUrl },
              ],
            },
          ],
        }} />
      )}

      <article className="wrap guide-article">
        <header className="guide-intro">
          <nav aria-label="Breadcrumb" className="guide-breadcrumb">
            <Link href="/guides/">Planning guides</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{guide.title}</span>
          </nav>
          <h1>{guide.title}</h1>
          <p className="lead">{guide.intro}</p>
        </header>
        <div className="guide-prose">
          {guide.sections.map(section => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {section.points && (
                <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>
              )}
            </section>
          ))}
          {guide.theme === 'checklist' && <Checklist />}
        </div>
      </article>

      <section className="section wrap">
        <div className="section-heading">
          <h2>Keep planning</h2>
          <Link className="text-link" href="/guides/">All guides <span aria-hidden="true">↗</span></Link>
        </div>
        <GuideCards items={related} />
      </section>
    </>
  );
}
