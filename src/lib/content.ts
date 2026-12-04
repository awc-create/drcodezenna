// src/lib/content.ts
// Server-side data loaders for the public pages. Pages call these directly so
// their content is in the HTML that search engines (and visitors) receive,
// instead of being fetched from /api/* in the browser after load.
// Only import this from server components.
import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import { heroFallbacks, type HeroPageKey } from '@/constants/heroFallbacks';
import { FALLBACK_BLOGS, FALLBACK_TEACHING } from '@/utils/fallback';
import type { BlogPost, TeachingPost } from '@/types';

export type HeroContent = { image: string; subtitle: string; bio: string };

export async function getHeroContent(page: HeroPageKey): Promise<HeroContent> {
  const fallback = heroFallbacks[page];
  try {
    const hero = await prisma.heroSection.findUnique({
      where: { id: 'shared' },
      include: { subtitles: true, bios: true },
    });
    return {
      image: hero?.image ?? '',
      subtitle: hero?.subtitles.find((s) => s.page === page)?.subtitle || fallback.subtitle,
      bio: hero?.bios.find((b) => b.page === page)?.content || fallback.bio,
    };
  } catch (err) {
    console.error(`[content] hero(${page}) failed, using fallback:`, err);
    return { image: '', subtitle: fallback.subtitle, bio: fallback.bio };
  }
}

const toIso = (d: Date | null | undefined) => (d ? d.toISOString() : undefined);

// cache() de-duplicates calls within one request (e.g. page + generateMetadata).
export const getBlogPosts = cache(async (): Promise<BlogPost[]> => {
  try {
    const rows = await prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' } });
    if (rows.length === 0) return FALLBACK_BLOGS;
    return rows.map((p) => ({
      id: p.id,
      title: p.title,
      author: p.author,
      summary: p.summary,
      content: p.content,
      image: p.image,
      createdAt: p.createdAt.toISOString(),
      mediaId: p.mediaId ?? undefined,
    }));
  } catch (err) {
    console.error('[content] blog posts failed, using fallback:', err);
    return FALLBACK_BLOGS;
  }
});

export const getTeachingPosts = cache(async (): Promise<TeachingPost[]> => {
  try {
    const rows = await prisma.teachingPost.findMany({ orderBy: { createdAt: 'desc' } });
    const list: TeachingPost[] =
      rows.length === 0
        ? FALLBACK_TEACHING
        : rows.map((t) => ({
            id: t.id,
            title: t.title,
            school: t.school,
            year: t.year,
            type: t.type,
            isCurrent: t.isCurrent,
            tags: t.tags,
            description: t.description,
            fullText: t.fullText,
            startDate: toIso(t.startDate),
            endDate: toIso(t.endDate),
            createdAt: t.createdAt.toISOString(),
            updatedAt: t.updatedAt.toISOString(),
          }));
    return [...list].sort((a, b) => Number(b.year) - Number(a.year));
  } catch (err) {
    console.error('[content] teaching posts failed, using fallback:', err);
    return FALLBACK_TEACHING;
  }
});
