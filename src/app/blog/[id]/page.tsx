// src/app/blog/[id]/page.tsx
// Single blog post page. Emails link here (see src/lib/siteUrl.ts).
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import styles from '@/components/post/PostPage.module.scss';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

const getPost = cache((id: string) => prisma.blogPost.findUnique({ where: { id } }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: 'Post not found' };
  return {
    title: post.title, // layout adds "| Dr. Code"
    description: post.summary,
    alternates: { canonical: `/blog/${post.id}/` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.summary,
      publishedTime: post.createdAt.toISOString(),
      authors: [post.author],
      images: post.image ? [post.image] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  const paragraphs = (post.content || '').split('\n\n').filter((p) => p.trim());
  const date = post.createdAt.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <main className={styles.page}>
      <Link href="/blog" className={styles.back}>← All posts</Link>
      <hr className={styles.divider} />
      <h1 className={styles.title}>{post.title}</h1>
      <hr className={styles.divider} />
      <p className={styles.meta}>Written by {post.author} · {date}</p>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.image || '/assets/fallback-blog.jpeg'} alt={post.title} className={styles.image} />

      <article className={styles.body}>
        {paragraphs.length === 0 ? <p>No content available.</p> : paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </article>
    </main>
  );
}
