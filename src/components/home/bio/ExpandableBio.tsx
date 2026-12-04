'use client';

import { useState } from 'react';

type Props = {
  intro: string;
  full?: string;
  classNames: { section: string; bio: string; readMore: string };
};

// The full bio is always in the HTML (hidden until expanded) so search engines
// can read it; the button only toggles visibility.
export default function ExpandableBio({ intro, full, classNames }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className={classNames.section}>
      <p className={classNames.bio}>
        {intro}
        {full && <span hidden={!expanded}>{' ' + full}</span>}
      </p>
      {full && (
        <button
          className={classNames.readMore}
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          → {expanded ? 'Read Less' : 'Read More'}
        </button>
      )}
    </section>
  );
}
