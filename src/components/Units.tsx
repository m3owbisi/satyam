import Image from "next/image";
import Link from "next/link";
import { useProject } from "@/hooks/useProject";
import styles from "./Units.module.css";

// Four grayscale panels; the hovered or focused one widens and turns to colour. Pure CSS, so it works before hydration.
export default function Units() {
  const { units } = useProject();
  return (
    <>
      <h1 className="sr-only">{units.title}</h1>
      <div className={`enter-fade ${styles.units}`}>
        {units.items.map((u, i) => (
          <Link key={u.label} href={u.href} className={styles.unit}>
            <Image className={styles.photo} src={u.image.src} alt={u.image.alt} fill sizes="62vw" priority={i === 0} />
            <span className={styles.label}>{u.label}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
