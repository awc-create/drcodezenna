import Link from "next/link";
import styles from "./FeaturedCard.module.scss";
import SubscribeBox from "@/components/common/SubscribeBox";
import { isPlaceholderId } from "@/utils/fallback";

type FeaturedPost = { id: string; title: string };

// Rendered on the server: the page passes in the latest post, so the link is
// in the HTML instead of appearing after a browser-side fetch.
export default function FeaturedCard({ post }: { post?: FeaturedPost | null }) {
  const fallbackTitle = "Dr. Odera Ezenna aka Dr. Code Has a Website Now";
  const title = post?.title || fallbackTitle;
  // Placeholder posts (shown when the database is empty) have no page of their own.
  const href = post && !isPlaceholderId(post.id) ? `/blog/${post.id}` : "/blog";

  return (
    <section className={styles.featuredBlock}>
      <h2 className={styles.label}>Featured</h2>

      <div className={styles.card}>
        <h3>
          <Link href={href}>{title}</Link>
        </h3>

        <Link href={href} className={styles.readMore}>
          <span className={styles.arrow}>→</span> Read More
        </Link>
      </div>

      <Link href="/blog" className={styles.allPosts}>
        All articles in Dr Codes Times <span aria-hidden>→</span>
      </Link>

      <SubscribeBox />
    </section>
  );
}
