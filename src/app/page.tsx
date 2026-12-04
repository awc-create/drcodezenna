import HeroHeader from '@/components/hero/HeroHeader';
import FeaturedCard from '@/components/home/FeaturedCard';
import ExpandableBio from '@/components/home/bio/ExpandableBio';
import { getBlogPosts, getHeroContent } from '@/lib/content';
import styles from './page.module.scss';

// Render on each request so admin edits show up immediately.
export const dynamic = 'force-dynamic';

export const metadata = { alternates: { canonical: '/' } };

export default async function HomePage() {
  const [{ subtitle, bio }, posts] = await Promise.all([
    getHeroContent('home'),
    getBlogPosts(),
  ]);

  const [bioIntro, bioFull] = (bio || '').split('||'); // use || to split intro/full

  return (
    <main className={styles.home}>
      <HeroHeader
        title={
          <>
            DR. ODERA<br />EZENNA
          </>
        }
        subtitle={subtitle}
      />

      <hr className={styles.divider} />

      <ExpandableBio
        intro={bioIntro}
        full={bioFull?.trim()}
        classNames={{ section: styles.bioSection, bio: styles.bio, readMore: styles.readMore }}
      />

      <FeaturedCard post={posts[0]} />
    </main>
  );
}
