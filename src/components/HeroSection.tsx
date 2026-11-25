"use client";

import HeroPhoto from "./HeroPhoto";
import Link from "next/link";
import { useProject } from "@/hooks/useProject";
import CompanyCredit from "./CompanyCredit";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const { brand, hero } = useProject();

  const handleCtaClick = () => {
    if (typeof document !== "undefined" && !document.fullscreenElement && document.fullscreenEnabled) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section className={styles.hero}>
      <HeroPhoto src={hero.image.src} alt={hero.image.alt} />
      <div className={styles.scrim} aria-hidden="true" />
      <CompanyCredit side="right" />

      <div className={styles.copy}>
        <h1 className={`${styles.title} ${styles.copyEnter}`} style={{ "--copy-delay": "220ms" } as React.CSSProperties}>
          <span className="sr-only">{brand.property}: </span>
          {hero.headline.map((line) => (
            <span key={line} className={styles.line}>
              {line}
            </span>
          ))}
        </h1>
        <p className={`${styles.body} ${styles.copyEnter}`} style={{ "--copy-delay": "380ms" } as React.CSSProperties}>{hero.body}</p>
        <Link href={hero.cta.href} onClick={handleCtaClick} className={`${styles.cta} ${styles.copyEnter}`} style={{ "--copy-delay": "540ms" } as React.CSSProperties}>
          {hero.cta.label}
        </Link>
      </div>
    </section>
  );
}
