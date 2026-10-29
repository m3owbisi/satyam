"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styles from "./Overlay.module.css";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 34 34" width="100%" height="100%" aria-hidden="true" {...stroke}>
      <circle cx="17" cy="17" r="16.2" stroke="#cfa760" />
      {children}
    </svg>
  );
}

export default function Overlay() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [viewOff, setViewOff] = useState(false);

  // iPhone Safari has no page Fullscreen API, so the button only renders where it works.
  useEffect(() => setCanFullscreen(document.fullscreenEnabled), []);

  // Hidden controls must come back when the page changes.
  useEffect(() => {
    setViewOff(false);
    document.documentElement.removeAttribute("data-ui-hidden");
  }, [pathname]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen().catch(() => {});
  };

  const toggleView = () => {
    const next = !viewOff;
    setViewOff(next);
    document.documentElement.toggleAttribute("data-ui-hidden", next);
  };

  return (
    <div className={`enter-up d3 ${styles.overlay}`}>
      {!isHome && (
        <>
          <button type="button" className={`hideable ${styles.btn}`} aria-label="Back" onClick={() => router.back()}>
            <Icon><path d="M24 17H10M15.5 11.5 10 17l5.5 5.5" /></Icon>
          </button>
          <Link href="/" className={`hideable ${styles.btn}`} aria-label="Home">
            <Icon><path d="M10.5 17 17 11l6.5 6M12 16v6.5h3.5V19h3v3.5H22V16" /></Icon>
          </Link>
        </>
      )}
      {canFullscreen && (
        <button type="button" className={`hideable ${styles.btn}`} aria-label="Toggle fullscreen" onClick={toggleFullscreen}>
          <Icon><path d="M11 14.5V12a1 1 0 0 1 1-1h2.5M19.5 11H22a1 1 0 0 1 1 1v2.5M23 19.5V22a1 1 0 0 1-1 1h-2.5M14.5 23H12a1 1 0 0 1-1-1v-2.5" /></Icon>
        </button>
      )}
      {!isHome && (
        <button type="button" className={styles.btn} aria-label={viewOff ? "Show controls" : "Hide controls"} aria-pressed={viewOff} onClick={toggleView}>
          <Icon>
            <path d="M9 17s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5Z" />
            <circle cx="17" cy="17" r="2.5" />
            {viewOff && <path d="M10 24 24 10" />}
          </Icon>
        </button>
      )}
    </div>
  );
}
