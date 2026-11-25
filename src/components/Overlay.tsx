"use client";

import { useEffect, useState } from "react";
import styles from "./Overlay.module.css";
import BrochureLayer from "./BrochureLayer";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      {children}
    </svg>
  );
}

export default function Overlay({ isHome = false }: { isHome?: boolean }) {
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewOff, setViewOff] = useState(false);
  const [brochure, setBrochure] = useState(false);

  // iPhone Safari has no page Fullscreen API, so the button only renders where it works.
  useEffect(() => {
    setCanFullscreen(document.fullscreenEnabled);
    const onFsChange = () =>
      setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Hidden controls must come back when the page changes.
  useEffect(() => {
    setViewOff(false);
    document.documentElement.removeAttribute("data-ui-hidden");
  }, []);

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
    <>
      <div className={`enter-up d3 ${styles.overlay}`}>
        {!isHome && (
          <>
            <button
              type="button"
              className={`hideable ${styles.btn}`}
              aria-label="Back"
              onClick={() => {
                if (brochure) {
                  setBrochure(false);
                } else {
                  window.history.back();
                }
              }}
            >
              <Icon>
                <path d="M19 12H5M12 19l-7-7 7-7" strokeWidth="2" />
              </Icon>
            </button>
            <a href="./" className={`hideable ${styles.btn}`} aria-label="Home">
              <Icon>
                <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" />
              </Icon>
            </a>
            <button
              type="button"
              className={`hideable ${styles.btn}`}
              aria-label="Brochure"
              title="Brochure"
              aria-pressed={brochure}
              onClick={() => setBrochure((open) => !open)}
            >
              <Icon>
                <path d="M3 5.5 9 4l6 1.5L21 4v14.5L15 20l-6-1.5L3 20Z" />
                <path d="M9 4v14.5M15 5.5V20" />
              </Icon>
            </button>
          </>
        )}
        {!isHome && canFullscreen && (
          <button
            type="button"
            className={`hideable ${styles.btn}`}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            onClick={toggleFullscreen}
          >
            {isFullscreen ? (
              <svg
                viewBox="19.5 16.5 17 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M24.7843 17.0175C24.6439 17.0512 24.448 17.1523 24.3722 17.2301C24.3353 17.268 24.2717 17.3583 24.231 17.4309L24.1569 17.5629L24.1472 19.2417L24.1374 20.9206L22.3746 20.9209L20.6118 20.9212L20.4549 20.9906C20.152 21.1247 20 21.3462 20 21.6537C20 21.9613 20.152 22.1828 20.4549 22.3169L20.6118 22.3863L22.8431 22.3866L25.0745 22.3869L25.2044 22.344C25.3958 22.2809 25.5313 22.1719 25.6342 21.9984L25.7255 21.8444V19.7036V17.5629L25.6528 17.4249C25.4942 17.124 25.1036 16.9408 24.7843 17.0175ZM30.7844 17.0648C30.6033 17.127 30.466 17.2399 30.3658 17.4088L30.2745 17.5629V19.7036V21.8444L30.3428 21.9637C30.4324 22.1201 30.623 22.2785 30.7952 22.3397L30.9333 22.3888L33.1922 22.3805L35.451 22.3722L35.5795 22.308C35.729 22.2332 35.8953 22.0657 35.9569 21.9281C36.0192 21.7886 36.0106 21.4873 35.9403 21.3458C35.8618 21.1879 35.6693 21.021 35.5019 20.9659L35.3647 20.9206H33.6134H31.8621L31.8526 19.2564L31.8431 17.5922L31.7847 17.4673C31.7116 17.311 31.4655 17.1011 31.3015 17.0552C31.1405 17.0101 30.9325 17.014 30.7844 17.0648ZM20.4549 26.6797C20.152 26.8138 20 27.0353 20 27.3428C20 27.6504 20.152 27.8719 20.4549 28.006L20.6118 28.0754L22.3748 28.0757L24.1379 28.076L24.1474 29.7548L24.1569 31.4337L24.2134 31.551C24.4938 32.1333 25.3306 32.1537 25.6552 31.586L25.7255 31.463L25.7343 29.3844L25.7432 27.3057L25.6924 27.141L25.6417 26.9763L25.4797 26.829C25.3808 26.7392 25.2673 26.6677 25.1885 26.6458L25.0594 26.6097L22.8356 26.61L20.6118 26.6103L20.4549 26.6797ZM30.7683 26.6626C30.6046 26.7236 30.4361 26.8698 30.3438 27.0311L30.2745 27.1522V29.3076V31.463L30.3448 31.586C30.6694 32.1537 31.5062 32.1333 31.7866 31.551L31.8431 31.4337L31.8526 29.7548L31.8621 28.076L33.6252 28.0757L35.3882 28.0754L35.5451 28.006C35.848 27.8719 36 27.6504 36 27.3428C36 27.0353 35.848 26.8138 35.5451 26.6797L35.3882 26.6103L33.1451 26.6116L30.902 26.6129L30.7683 26.6626Z"
                  fillRule="evenodd"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <Icon>
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </Icon>
            )}
          </button>
        )}
        {!isHome && (
          <button
            type="button"
            className={styles.btn}
            aria-label={viewOff ? "Show controls" : "Hide controls"}
            aria-pressed={viewOff}
            onClick={toggleView}
          >
            <Icon>
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
              {viewOff && <path d="m3 3 18 18" strokeWidth="2" />}
            </Icon>
          </button>
        )}
      </div>
      {brochure && <BrochureLayer />}
    </>
  );
}
