import HeroHeader from "@/components/hero/HeroHeader";
import { getHeroContent } from "@/lib/content";
import styles from "./Biography.module.scss";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Biography",
  description: "Learn more about the story behind Dr. Odera Ezenna.",
  alternates: { canonical: "/biography/" },
};

export default async function BiographyPage() {
  const { subtitle, bio } = await getHeroContent("biography");
  const [intro, rest] = bio.split("||");

  return (
    <main className={styles.home}>
      <HeroHeader title="Biography" subtitle={subtitle} variant="compact" />

      <section className={styles.bioSection}>
        <p className={styles.bio}>{intro}</p>
        {rest && <p className={styles.bio}>{rest.trim()}</p>}

        <div className={styles.links}>
          <a href="/assets/Odera_Ezenna_CV.pdf" target="_blank" rel="noopener noreferrer">
            Read the full CV <span aria-hidden>→</span>
          </a>
          <a href="/teaching/">
            See teaching <span aria-hidden>→</span>
          </a>
          <a href="/contact/">
            Get in touch <span aria-hidden>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
