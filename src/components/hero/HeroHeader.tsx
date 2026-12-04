// src/components/hero/HeroHeader.tsx

import { ReactNode } from "react";
import Image from "next/image";
import styles from "./HeroHeader.module.scss";

type HeroHeaderProps = {
  title: ReactNode;
  subtitle: ReactNode;
  /** "full" (home page): big title beside the portrait. "compact" (inner pages): newspaper section header. */
  variant?: "full" | "compact";
};

export default function HeroHeader({ title, subtitle, variant = "full" }: HeroHeaderProps) {
  if (variant === "compact") {
    return (
      <header className={styles.section}>
        <h1>{title}</h1>
        {subtitle && <p className={styles.tagline}>{subtitle}</p>}
      </header>
    );
  }

  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <h1>{title}</h1>
        <p className={styles.subtext}>{subtitle}</p>
      </div>

      <div className={styles.right}>
        <Image
          src="/assets/odera-silhouette.jpg"
          alt="Portrait of Dr. Odera Ezenna"
          width={250}
          height={250}
          priority
          className={styles.avatar}
        />
      </div>
    </section>
  );
}
