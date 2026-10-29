"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useProject } from "@/hooks/useProject";
import styles from "./Tour.module.css";

const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 34 34" width="100%" height="100%" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="17" cy="17" r="16.2" stroke="#cfa760" />
    <path d={flip ? "M10 17h14M18.5 11.5 24 17l-5.5 5.5" : "M24 17H10M15.5 11.5 10 17l5.5 5.5"} />
  </svg>
);

// shortcut: only the living-room scene exists, so every room pill shows it. Give rooms their own images in project.json when supplied.
export default function Tour() {
  const { tour } = useProject();
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    track.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [index]);
  const step = (n: number) => setIndex((i) => (i + n + tour.rooms.length) % tour.rooms.length);

  return (
    <>
      <h1 className="sr-only">{tour.title}</h1>
      <div className={`enter-fade ${styles.scene}`}>
        <Image src={tour.image.src} alt={tour.image.alt} fill priority sizes="100vw" className={styles.photo} />
        <div className={styles.dim} aria-hidden="true" />
      </div>

      <div className={`hideable enter-up d1 ${styles.rooms}`}>
        <button type="button" className={styles.arrow} aria-label="Previous room" onClick={() => step(-1)}>
          <Arrow />
        </button>
        <div ref={track} role="tablist" aria-label="Rooms" className={styles.track}>
          {tour.rooms.map((room, i) => (
            <button key={room} type="button" role="tab" aria-selected={i === index} className={styles.pill} onClick={() => setIndex(i)}>
              {room}
            </button>
          ))}
        </div>
        <button type="button" className={styles.arrow} aria-label="Next room" onClick={() => step(1)}>
          <Arrow flip />
        </button>
      </div>
    </>
  );
}
