import type { Metadata } from 'next';

export const siteName = 'Ocasio';
export const shareImage = '/ocasio-share.png';
export const mainPages = {
  home: {
    path: '/',
    title: 'Event Vendor Discovery and Planning Guides',
    description: 'Ocasio is building a place to discover local event vendors and choose services for your occasion. Start with free event planning guides.',
  },
  explore: {
    path: '/explore/',
    title: 'How Ocasio Will Work',
    description: 'See how Ocasio plans to help you choose one event service or build a package from local vendors. Bookings are not open yet.',
  },
  about: {
    path: '/about/',
    title: 'Our Story',
    description: 'Three developer friends started Ocasio to make it easier to find local people who can help bring an occasion to life.',
  },
  guides: {
    path: '/guides/',
    title: 'Event Planning Guides and Checklists',
    description: 'Use Ocasio’s free planning guides to organise a celebration, compare vendor quotes, plan a birthday at home and brief your caterer.',
  },
};

function httpsOrigin(value: string | undefined, label: string) {
  if (!value) return undefined;

  const url = new URL(value);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error(`${label} must be an HTTPS origin without a path, query, fragment or credentials.`);
  }
  return url.origin;
}

const onPages = process.env.CF_PAGES === '1';
const onPagesPreview = onPages && process.env.CF_PAGES_BRANCH !== 'main';
export const canonicalOrigin = onPagesPreview
  ? undefined
  : httpsOrigin(process.env.OCASIO_SITE_URL, 'OCASIO_SITE_URL');
const shareOrigin = canonicalOrigin ?? (onPages ? httpsOrigin(process.env.CF_PAGES_URL, 'CF_PAGES_URL') : undefined);

export function pageMetadata(
  { path, title, description }: { path: string; title: string; description: string },
  type: 'website' | 'article' = 'website',
): Metadata {
  const fullTitle = `${title} · ${siteName}`;
  return {
    title: fullTitle,
    description,
    alternates: canonicalOrigin ? { canonical: new URL(path, canonicalOrigin) } : undefined,
    openGraph: shareOrigin ? {
      type,
      title: fullTitle,
      description,
      siteName,
      url: new URL(path, shareOrigin),
      images: [{
        url: new URL(shareImage, shareOrigin),
        width: 1200,
        height: 630,
        alt: 'Ocasio event planning guides and local vendor discovery',
      }],
    } : undefined,
    twitter: shareOrigin ? {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [new URL(shareImage, shareOrigin)],
    } : undefined,
  };
}

export function JsonLd({ content }: { content: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(content).replace(/</g, '\\u003c') }}
    />
  );
}
