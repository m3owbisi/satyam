"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useProject } from "@/hooks/useProject";
import styles from "./Units.module.css";

// Four grayscale panels: hovering or focusing an item expands it, displays its label,
// and collapses labels for all other panels.
// Only 3 BHK 1 navigates to the 360 panorama tour; others have no routing.
export default function Units() {
  const { units } = useProject();
  // Initially, 3 BHK 1 (index 1) is active with its label visible and others collapsed.
  // Hovering any item updates activeHoverIndex, which stays on that item.
  const [activeHoverIndex, setActiveHoverIndex] = useState<number>(1);

  return (
    <>
      <h1 className="sr-only">{units.title}</h1>
      <div className={styles.units}>
        {units.items.map((u, i) => {
          const isCurrentActive = activeHoverIndex === i;
          const isLabelVisible = isCurrentActive;
          const isExpanded = isCurrentActive;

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
                className={`${styles.label} ${isLabelVisible ? styles.labelVisible : styles.labelCollapsed}`}
              >
                {u.label}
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
                onMouseEnter={() => setActiveHoverIndex(i)}
                onFocus={() => setActiveHoverIndex(i)}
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
              onMouseEnter={() => setActiveHoverIndex(i)}
              onFocus={() => setActiveHoverIndex(i)}
            >
              {content}
            </div>
          );
        })}
      </div>
    </>
  );
}

