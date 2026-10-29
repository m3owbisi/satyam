import HeroPhoto from "./HeroPhoto";
import Link from "next/link";
import { useProject } from "@/hooks/useProject";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const { brand, hero } = useProject();
  return (
    <section className={styles.hero}>
      <HeroPhoto src={hero.image.src} alt={hero.image.alt} />
      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.copy}>
        <h1 className={`enter-up d1 ${styles.title}`}>
          <span className="sr-only">{brand.property}: </span>
          {hero.headline.map((line) => (
            <span key={line} className={styles.line}>
              {line}
            </span>
          ))}
        </h1>
        <p className={`enter-up d2 ${styles.body}`}>{hero.body}</p>
        <Link href={hero.cta.href} className={`enter-up d3 ${styles.cta}`}>
          {hero.cta.label}
        </Link>
      </div>
    </section>
  );
}
