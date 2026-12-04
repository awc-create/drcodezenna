// src/app/teaching/[id]/page.tsx
// Single teaching post page. Emails link here (see src/lib/siteUrl.ts).
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import styles from '@/components/post/PostPage.module.scss';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

const getPost = cache((id: string) => prisma.teachingPost.findUnique({ where: { id } }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: 'Class not found' };
  return {
    title: `${post.title} | Teaching`, // layout adds "| Dr. Code"
    description: post.description,
    alternates: { canonical: `/teaching/${post.id}/` },
    openGraph: { title: post.title, description: post.description },
  };
}

export default async function TeachingPostPage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  const paragraphs = (post.fullText || post.description || '').split('\n\n').filter((p) => p.trim());

  return (
    <main className={styles.page}>
      <Link href="/teaching" className={styles.back}>← All teaching</Link>
      <hr className={styles.divider} />
      <h1 className={styles.title}>{post.title}</h1>
      <hr className={styles.divider} />
      <p className={styles.meta}>
        {[post.school, post.year, post.type].filter(Boolean).join(' · ')}
        {post.isCurrent ? ' · Current' : ''}
      </p>

      {post.tags.length > 0 && (
        <ul className={styles.tags}>
          {post.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      )}

      <article className={styles.body}>
        {paragraphs.length === 0 ? <p>No details available.</p> : paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </article>
    </main>
  );
}
