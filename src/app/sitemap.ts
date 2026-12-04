import type { MetadataRoute } from 'next';
import { getBlogPosts, getTeachingPosts } from '@/lib/content';
import { SITE_URL } from '@/lib/siteUrl';
import { isPlaceholderId } from '@/utils/fallback';

export const dynamic = 'force-dynamic';

// URLs end in "/" because next.config.js sets trailingSlash: true.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, lessons] = await Promise.all([getBlogPosts(), getTeachingPosts()]);
  const url = (path: string) => `${SITE_URL}${path}`;

  // Skip placeholder content shown when the database is empty.
  const realPosts = posts.filter((p) => !isPlaceholderId(p.id));
  const realLessons = lessons.filter((t) => !isPlaceholderId(t.id));

  return [
    { url: url('/'), changeFrequency: 'weekly', priority: 1 },
    { url: url('/biography/'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/teaching/'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/blog/'), changeFrequency: 'weekly', priority: 0.9 },
    { url: url('/contact/'), changeFrequency: 'yearly', priority: 0.5 },
    { url: url('/faq/'), changeFrequency: 'yearly', priority: 0.3 },
    { url: url('/assets/Odera_Ezenna_CV.pdf'), changeFrequency: 'yearly', priority: 0.6 },
    ...realPosts.map((p) => ({
      url: url(`/blog/${p.id}/`),
      lastModified: p.createdAt,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    ...realLessons.map((t) => ({
      url: url(`/teaching/${t.id}/`),
      lastModified: t.updatedAt,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ];
}
