import Image from "next/image";
import Link from "next/link";
import { useProject } from "@/hooks/useProject";
import styles from "./Navbar.module.css";

// Persistent from the first paint, above the hero. The Figma home screen shows no menu, so none is built yet.
export default function Navbar() {
  const { brand } = useProject();
  return (
    <header className={styles.navbar}>
      <Link href="/" className={`enter-down d1 ${styles.logo}`}>
        <Image src={brand.logo.src} alt={brand.logo.alt} width={brand.logo.width} height={brand.logo.height} priority />
      </Link>
    </header>
  );
}
