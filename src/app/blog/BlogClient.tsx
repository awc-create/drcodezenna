'use client';

import { useRef, useState, useEffect } from 'react';
import HeroHeader from '@/components/hero/HeroHeader';
import BookFlip, { BookFlipHandle } from '@/components/blog/bookflip/BookFlip';
import PostListSelector from '@/components/blog/postlist/PostListSelector';
import LightboxArticle from '@/components/blog/article/ArticleLightbox';
import NewspaperScroll from '@/components/blog/mobile/NewspaperScroll';
import styles from './Blog.module.scss';
import { BlogPost } from '@/types';

// Posts and subtitle are loaded on the server (see page.tsx) and passed in.
export default function BlogClient({
  posts: allPosts,
  subtitle,
}: {
  posts: BlogPost[];
  subtitle: string;
}) {
  const flipRef = useRef<BookFlipHandle>(null);
  const [stopAutoflip, setStopAutoflip] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSelect = (index: number) => {
    setStopAutoflip(true);
    setCurrentIndex(index);
    flipRef.current?.flipToPage(index);
  };

  const handleReadMore = (article: BlogPost) => setSelectedArticle(article);
  const handleCloseLightbox = () => setSelectedArticle(null);

  return (
    <main className={styles.blog}>
      <HeroHeader title="Blog" subtitle={subtitle} variant="compact" />

      <div className={styles.blogHeaderRow}>
        <div className={styles.blogLogo}>Dr&nbsp;Codes&nbsp;Times</div>
        {!isMobile && (
          <PostListSelector
            posts={allPosts}
            onSelect={handleSelect}
            currentIndex={currentIndex}
          />
        )}
      </div>

      <hr className={styles.divider} />

      {/* Phones get a simple list of articles; larger screens get the page-flip book. */}
      {isMobile ? (
        <NewspaperScroll posts={allPosts} onReadMore={handleReadMore} />
      ) : (
        <BookFlip
          ref={flipRef}
          pages={allPosts}
          stopAutoflip={stopAutoflip}
          onReadMore={handleReadMore}
          isMobile={isMobile}
        />
      )}

      {selectedArticle && (
        <LightboxArticle
          title={selectedArticle.title}
          author={selectedArticle.author}
          image={selectedArticle.image}
          content={selectedArticle.content}
          onClose={handleCloseLightbox}
        />
      )}
    </main>
  );
}
