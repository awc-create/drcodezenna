'use client';

import styles from './NewspaperScroll.module.scss';
import type { BlogPost } from '@/types';

interface Props {
  posts: BlogPost[];
  onReadMore: (post: BlogPost) => void;
}

// Phone layout for the blog: one column of articles, newspaper style.
export default function NewspaperScroll({ posts, onReadMore }: Props) {
  return (
    <div className={styles.mobileNewspaper}>
      {posts.map((post) => (
        <article className={styles.articlePreview} key={post.id}>
          {post.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.image} alt="" className={styles.image} loading="lazy" />
          )}
          <h3>{post.title}</h3>
          <div className={styles.articleMeta}>By {post.author}</div>
          <p className={styles.dropCap}>{post.summary}</p>
          <button type="button" onClick={() => onReadMore(post)}>
            Read more <span aria-hidden>→</span>
          </button>
        </article>
      ))}
    </div>
  );
}
