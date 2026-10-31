"use client";

import { useEffect, useState } from "react";
import styles from "./Compass.module.css";

export default function Compass() {
  const [yaw, setYaw] = useState(0);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === "MARZIPANO_VIEW_CHANGED" && typeof e.data.yaw === "number") {
        setYaw(e.data.yaw);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  // Convert yaw radians to degrees counter-rotation
  const deg = (-yaw * 180) / Math.PI;

  return (
    <div className={`hideable enter-up d2 ${styles.compass}`} aria-hidden="true" title="Architectural Compass (N/S/E/W)">
      <svg
        className={styles.dial}
        viewBox="0 0 100 100"
        style={{ transform: `rotate(${deg}deg)` }}
      >
        {/* Outer Ring ticks */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(254, 243, 202, 0.25)" strokeWidth="1.5" />
        
        {/* East, West, South marks */}
        <line x1="50" y1="4" x2="50" y2="14" stroke="#FEF3CA" strokeWidth="2.5" />
        <line x1="50" y1="86" x2="50" y2="96" stroke="rgba(254, 243, 202, 0.4)" strokeWidth="1.5" />
        <line x1="4" y1="50" x2="14" y2="50" stroke="rgba(254, 243, 202, 0.4)" strokeWidth="1.5" />
        <line x1="86" y1="50" x2="96" y2="50" stroke="rgba(254, 243, 202, 0.4)" strokeWidth="1.5" />

        {/* Needle */}
        {/* North Arrow Pointer (Gold) */}
        <polygon points="50,16 55,50 45,50" fill="#FEF3CA" />
        {/* South Arrow Pointer (Dark Subdued) */}
        <polygon points="50,84 55,50 45,50" fill="rgba(254, 243, 202, 0.3)" />

        {/* Center Pivot */}
        <circle cx="50" cy="50" r="4.5" fill="#C5A262" />
        <circle cx="50" cy="50" r="2" fill="#12100C" />

        {/* North 'N' letter */}
        <text
          x="50"
          y="28"
          fill="#12100C"
          fontSize="9"
          fontWeight="bold"
          fontFamily="sans-serif"
          textAnchor="middle"
        >
          N
        </text>
      </svg>
    </div>
  );
}
