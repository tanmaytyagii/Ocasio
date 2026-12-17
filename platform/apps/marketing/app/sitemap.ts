import type { MetadataRoute } from 'next';
import { guidePath, guides } from './guides/content';
import { canonicalOrigin, mainPages } from './seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!canonicalOrigin) return [];

  const paths = [
    ...Object.values(mainPages).map(page => page.path),
    ...guides.map(guide => guidePath(guide.slug)),
  ];
  return paths.map(path => ({ url: new URL(path, canonicalOrigin).href }));
}
