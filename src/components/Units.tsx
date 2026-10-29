import Image from "next/image";
import Link from "next/link";
import { useProject } from "@/hooks/useProject";
import styles from "./Units.module.css";

// Four grayscale panels; the hovered or focused one widens and turns to colour.
// Only 3 BHK 1 has a panorama route; others have no routing.
export default function Units() {
  const { units } = useProject();
  return (
    <>
      <h1 className="sr-only">{units.title}</h1>
      <div className={`enter-fade ${styles.units}`}>
        {units.items.map((u, i) => {
          const content = (
            <>
              <Image className={styles.photo} src={u.image.src} alt={u.image.alt} fill sizes="62vw" priority={i === 0} />
              <span className={styles.label}>{u.label}</span>
            </>
          );

          if (u.href) {
            return (
              <Link key={u.label} href={u.href} className={styles.unit} aria-label={u.label}>
                {content}
              </Link>
            );
          }

          return (
            <div key={u.label} className={`${styles.unit} ${styles.disabledUnit}`} aria-label={`${u.label} (Coming Soon)`}>
              {content}
            </div>
          );
        })}
      </div>
    </>
  );
}
