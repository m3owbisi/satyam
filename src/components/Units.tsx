"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useProject } from "@/hooks/useProject";
import styles from "./Units.module.css";

// Four panels: by default, all labels (2 BHK, 3 BHK 1, 3 BHK 2, 4 BHK) are visible.
// When hovering an item, that item expands and shows the plain image without text,
// while the other items keep their text visible.
// 3 BHK 1 and 4 BHK route to their 360 panorama tours.
export default function Units() {
  const { units } = useProject();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <>
      <h1 className="sr-only">{units.title}</h1>
      <div className={styles.units} onMouseLeave={() => setHoveredIndex(null)}>
        {units.items.map((u, i) => {
          const isHovered = hoveredIndex === i;
          // By default (or for non-hovered items when another is hovered), label is visible.
          // On the hovered item, label is hidden to show the plain image.
          const isLabelVisible = !isHovered;
          const isExpanded = isHovered;

          const content = (
            <>
              <Image
                className={`${styles.photo} ${isExpanded ? styles.expandedPhoto : ""}`}
                src={u.image.src}
                alt={u.image.alt}
                fill
                sizes="62vw"
                priority={i <= 1}
              />
              <span
                className={`${styles.label} ${isLabelVisible ? styles.labelVisible : styles.labelHidden}`}
              >
                {u.label.split(/(BHK|\d+)/).map((part, n) =>
                  part === "BHK" ? <b key={n}>{part}</b> : /\d/.test(part) ? <span key={n} className={styles.num}>{part}</span> : part,
                )}
              </span>
            </>
          );

          if (u.href) {
            return (
              <Link
                key={u.label}
                href={u.href}
                className={`${styles.unit} ${isExpanded ? styles.unitExpanded : ""}`}
                aria-label={u.label}
                onMouseEnter={() => setHoveredIndex(i)}
                onFocus={() => setHoveredIndex(i)}
              >
                {content}
              </Link>
            );
          }

          return (
            <div
              key={u.label}
              className={`${styles.unit} ${styles.disabledUnit} ${isExpanded ? styles.unitExpanded : ""}`}
              aria-label={`${u.label} (Coming Soon)`}
              onMouseEnter={() => setHoveredIndex(i)}
              onFocus={() => setHoveredIndex(i)}
            >
              {content}
            </div>
          );
        })}
      </div>
    </>
  );
}

