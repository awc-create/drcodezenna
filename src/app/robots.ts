import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { SITE_URL } from '@/lib/siteUrl';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers();
  const host = (h.get('x-forwarded-host') || h.get('host') || '').split(':')[0].toLowerCase();

  // The admin subdomain serves the same app; keep it out of search results
  // so it isn't indexed as a duplicate of the main site.
  if (host.startsWith('admin.')) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/', '/auth/', '/403/', '/unsubscribe/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
