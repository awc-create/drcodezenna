'use client';

import { useState } from 'react';
import TeachingCard from '@/components/teaching/TeachingCard';
import Lightbox from '@/components/shared/Lightbox';
import styles from './Teaching.module.scss';
import type { TeachingPost } from '@/types';

const ITEMS_PER_PAGE = 3;

// Lessons come from the server, already sorted. Every card is in the HTML;
// cards outside the current page are hidden, so search engines still see them.
export default function TeachingClient({ lessons }: { lessons: TeachingPost[] }) {
  const [activeLesson, setActiveLesson] = useState<TeachingPost | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(lessons.length / ITEMS_PER_PAGE) || 1;
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = startIdx + ITEMS_PER_PAGE;

  return (
    <>
      <section className={styles.cardSection}>
        {lessons.map((lesson, i) =>
          i >= startIdx && i < endIdx ? (
            <TeachingCard
              key={lesson.id}
              title={lesson.title}
              school={lesson.school}
              year={lesson.year}
              type={lesson.type}
              tags={lesson.tags}
              description={lesson.description}
              onClick={() => setActiveLesson(lesson)}
            />
          ) : (
            <div key={lesson.id} hidden>
              <TeachingCard
                title={lesson.title}
                school={lesson.school}
                year={lesson.year}
                type={lesson.type}
                tags={lesson.tags}
                description={lesson.description}
              />
            </div>
          )
        )}
      </section>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {activeLesson && (
        <Lightbox onClose={() => setActiveLesson(null)}>
          <div className={styles.lightboxContent}>
            <h2>{activeLesson.title}</h2>
            <p className={styles.meta}>
              {activeLesson.school} · {activeLesson.year} · {activeLesson.type}{' '}
              {activeLesson.isCurrent && <strong>(Current)</strong>}
            </p>
            <p>{activeLesson.fullText}</p>
          </div>
        </Lightbox>
      )}
    </>
  );
}
