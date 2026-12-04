import HeroHeader from "@/components/hero/HeroHeader";
import { getHeroContent, getTeachingPosts } from "@/lib/content";
import TeachingClient from "./TeachingClient";
import styles from "./Teaching.module.scss";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Teaching",
  description: "Courses, seminars and workshops taught by Dr. Odera Ezenna.",
  alternates: { canonical: "/teaching/" },
};

export default async function TeachingPage() {
  const [{ subtitle }, lessons] = await Promise.all([
    getHeroContent("teaching"),
    getTeachingPosts(),
  ]);

  return (
    <main className={styles.home}>
      <HeroHeader title="Teaching" subtitle={subtitle} variant="compact" />

      <TeachingClient lessons={lessons} />
    </main>
  );
}
