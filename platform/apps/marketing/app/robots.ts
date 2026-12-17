import type { MetadataRoute } from 'next';
import { canonicalOrigin } from './seo';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: canonicalOrigin ? new URL('/sitemap.xml', canonicalOrigin).href : undefined,
  };
}
