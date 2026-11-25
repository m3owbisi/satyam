"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import styles from "./HeroSection.module.css";

const spring = { stiffness: 50, damping: 18, mass: 0.6 };

// Drifts a few pixels against the pointer on mouse devices only; the settle-in zoom is CSS so reduced motion needs no JS.
export default function HeroPhoto({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const reduce = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth - 0.5) * -24);
      y.set((e.clientY / window.innerHeight - 0.5) * -14);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  return (
    <motion.div className={styles.parallax} style={reduce ? undefined : { x, y }}>
      <Image
        className={`${styles.photo} ${loaded ? styles.photoLoaded : ""}`}
        src={src}
        alt={alt}
        fill
        priority
        sizes="100vw"
        onLoad={() => setLoaded(true)}
      />
    </motion.div>
  );
}
