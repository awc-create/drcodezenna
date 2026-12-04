import Link from 'next/link';
import BlogClient from './BlogClient';
import { getBlogPosts, getHeroContent } from '@/lib/content';
import { isPlaceholderId } from '@/utils/fallback';
import styles from './Blog.module.scss';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Blog',
  description: 'Insights, reflections, and writing by Dr. Odera Ezenna.',
  alternates: { canonical: '/blog/' },
};

export default async function BlogPage() {
  const [{ subtitle }, posts] = await Promise.all([
    getHeroContent('blog'),
    getBlogPosts(),
  ]);

  return (
    <>
      <BlogClient posts={posts} subtitle={subtitle} />

      {/* The page-flip book only renders in the browser. This list puts every
          article title, summary and link in the server HTML for search engines
          and screen readers, without changing the visible design. */}
      <nav aria-label="All articles" className={styles.srOnly}>
        <h2>All articles</h2>
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              {isPlaceholderId(post.id) ? (
                <strong>{post.title}</strong>
              ) : (
                <Link href={`/blog/${post.id}`}>{post.title}</Link>
              )}
              <p>{post.summary}</p>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
