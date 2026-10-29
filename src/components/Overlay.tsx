"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styles from "./Overlay.module.css";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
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
            <Icon><path d="M19 12H5M12 19l-7-7 7-7" strokeWidth="2" /></Icon>
          </button>
          <Link href="/" className={`hideable ${styles.btn}`} aria-label="Home">
            <Icon><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" /></Icon>
          </Link>
        </>
      )}
      {canFullscreen && (
        <button type="button" className={`hideable ${styles.btn}`} aria-label="Toggle fullscreen" onClick={toggleFullscreen}>
          <Icon><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" /></Icon>
        </button>
      )}
      {!isHome && (
        <button type="button" className={styles.btn} aria-label={viewOff ? "Show controls" : "Hide controls"} aria-pressed={viewOff} onClick={toggleView}>
          <Icon>
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
            {viewOff && <path d="m3 3 18 18" strokeWidth="2" />}
          </Icon>
        </button>
      )}
    </div>
  );
}
