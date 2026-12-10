"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useProject } from "@/hooks/useProject";
import CompanyCredit from "./CompanyCredit";
import styles from "./Tour.module.css";

// Inward-pointing arrow towards the right (pointing AT tabs from the left) - from Untitled (1)/icons.svg
const ArrowPointingRight = () => (
  <svg viewBox="11 7 34 34" aria-hidden="true" fill="currentColor">
    <path
      d="M26.228 18.034L26.116 18.0678L23.6263 20.5717C22.1374 22.069 21.1093 23.1274 21.0687 23.2046C20.977 23.3786 20.9771 23.6438 21.0688 23.8176C21.1093 23.8943 22.1349 24.9518 23.5945 26.422L26.052 28.8973L26.171 28.9468C26.7359 29.182 27.3175 28.5932 27.0623 28.0445C27.0218 27.9574 26.4083 27.3174 25.1755 26.0764C24.1707 25.0649 23.3487 24.2265 23.3487 24.2132C23.3487 24.2 26.0972 24.1854 29.4565 24.1809L35.5642 24.1726L35.703 24.0743C35.7793 24.0203 35.8773 23.9114 35.9208 23.8323L36 23.6886L35.9991 23.5111C35.9976 23.2255 35.8452 22.9892 35.5943 22.8835L35.4758 22.8335H29.4122C26.0773 22.8335 23.3487 22.8229 23.3487 22.8099C23.3487 22.797 24.1894 21.9367 25.217 20.8982L27.0852 19.01L27.1187 18.8476C27.2306 18.304 26.7593 17.8735 26.228 18.034Z"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
    />
  </svg>
);

// Inward-pointing arrow towards the left (pointing AT tabs from the right) - from Untitled (1)/icons-1.svg
const ArrowPointingLeft = () => (
  <svg viewBox="11 7 34 34" aria-hidden="true" fill="currentColor">
    <path
      d="M29.772 18.034L29.884 18.0678L32.3737 20.5717C33.8626 22.069 34.8907 23.1274 34.9313 23.2046C35.023 23.3786 35.0229 23.6438 34.9312 23.8176C34.8907 23.8943 33.8651 24.9518 32.4055 26.422L29.948 28.8973L29.829 28.9468C29.2641 29.182 28.6825 28.5932 28.9377 28.0445C28.9782 27.9574 29.5917 27.3174 30.8245 26.0764C31.8293 25.0649 32.6513 24.2265 32.6513 24.2132C32.6513 24.2 29.9028 24.1854 26.5435 24.1809L20.4358 24.1726L20.297 24.0743C20.2207 24.0203 20.1227 23.9114 20.0792 23.8323L20 23.6886L20.0009 23.5111C20.0024 23.2255 20.1548 22.9892 20.4057 22.8835L20.5242 22.8335H26.5878C29.9227 22.8335 32.6513 22.8229 32.6513 22.8099C32.6513 22.797 31.8106 21.9367 30.783 20.8982L28.9148 19.01L28.8813 18.8476C28.7694 18.304 29.2407 17.8735 29.772 18.034Z"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
    />
  </svg>
);

export default function Tour({ tourKey = "tour" }: { tourKey?: "tour" | "tour2bhk" | "tour4bhk" }) {
  const tour = useProject()[tourKey];
  const defaultScene = tour.defaultSceneId || "0-living";
  const [activeSceneId, setActiveSceneId] = useState(defaultScene);
  const [iframeSrc, setIframeSrc] = useState<string>();
  const [frameReady, setFrameReady] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);
  const hasDragged = useRef(false);

  // Resolve any cross-BHK room selection before mounting the iframe so the viewer opens straight on that scene.
  useEffect(() => {
    setFrameReady(false);
    const pending = sessionStorage.getItem(`scene:${tourKey}`);
    if (pending) {
      setActiveSceneId(pending);
      setIframeSrc(`${tour.src}#scene=${encodeURIComponent(pending)}`);
    } else {
      setActiveSceneId(defaultScene);
      setIframeSrc(tour.src);
    }
  }, [tourKey, tour.src, defaultScene]);

  // Switch scene in the Marzipano iframe
  const selectScene = useCallback((sceneId: string) => {
    setActiveSceneId(sceneId);
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        {
          type: "MARZIPANO_SWITCH_SCENE",
          sceneId: sceneId,
        },
        "*"
      );
    }
  }, []);

  // Listen for scene change events from Marzipano viewer or FloorPlan modal
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === "MARZIPANO_SCENE_CHANGED" && e.data.sceneId) {
        setActiveSceneId(e.data.sceneId);
        setFrameReady(true);
      } else if (e.data && e.data.type === "TOUR_SELECT_SCENE" && e.data.sceneId) {
        selectScene(e.data.sceneId);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [selectScene]);

  // Auto-scroll track to keep the active room centered in the viewport
  useEffect(() => {
    const activeBtn = trackRef.current?.querySelector<HTMLElement>(`.${styles.pillActive}`);
    if (activeBtn) {
      activeBtn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }, [activeSceneId]);

  // Arrow button handlers: clicking right arrow advances to next room and selects it
  const goToNextRoom = () => {
    const currentIndex = tour.rooms.findIndex((r) => r.sceneId === activeSceneId);
    const nextIndex = currentIndex < tour.rooms.length - 1 ? currentIndex + 1 : 0;
    selectScene(tour.rooms[nextIndex].sceneId);
  };

  // Clicking left arrow moves to previous room and selects it
  const goToPrevRoom = () => {
    const currentIndex = tour.rooms.findIndex((r) => r.sceneId === activeSceneId);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : tour.rooms.length - 1;
    selectScene(tour.rooms[prevIndex].sceneId);
  };

  // Mouse drag handlers for the track - ONLY scroll track without switching rooms
  const onMouseDown = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.pageX - trackRef.current.offsetLeft;
    scrollLeftStart.current = trackRef.current.scrollLeft;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const distance = (x - startX.current) * 1.3;
    if (Math.abs(distance) > 5) {
      hasDragged.current = true;
    }
    trackRef.current.scrollLeft = scrollLeftStart.current - distance;
  };

  const onMouseUp = () => {
    isDragging.current = false;
  };

  // Wheel horizontal scroll - ONLY scrolls track without switching rooms
  const onWheel = (e: React.WheelEvent) => {
    if (trackRef.current && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      trackRef.current.scrollLeft += e.deltaY;
    }
  };

  return (
    <>
      <h1 className="sr-only">{tour.title}</h1>

      {/* 360 Marzipano Virtual Tour Viewport */}
      <div className={`enter-fade ${styles.scene}`}>
        {iframeSrc && (
          <iframe
            ref={iframeRef}
            src={iframeSrc}
            title={`One Crest ${tour.title}`}
            className={`${styles.panoFrame} ${frameReady ? styles.panoFrameReady : ""}`}
            onLoad={() => {
              sessionStorage.removeItem(`scene:${tourKey}`);
              setFrameReady(true);
            }}
            allow="fullscreen; accelerometer; gyroscope; magnetometer"
          />
        )}
        <div className={styles.vignette} aria-hidden="true" />
      </div>

      {/* Luxury Room Navigation Tabs Bar */}
      <div className={`hideable enter-up d1 ${styles.rooms}`}>
        {/* Left button points inward (→) towards the tabs */}
        <button
          type="button"
          className={styles.arrow}
          aria-label="Previous room"
          onClick={goToPrevRoom}
        >
          <ArrowPointingRight />
        </button>

        {/* Viewport fixed at 603px matching Frame 51.svg: only 3 full pills and ~0.70 of 4th pill visible, no borders */}
        <div className={styles.trackContainer}>
          <div
            ref={trackRef}
            role="tablist"
            aria-label="360 Tour Rooms"
            className={styles.track}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onWheel={onWheel}
          >
            {tour.rooms.map((room) => {
              const isSelected = room.sceneId === activeSceneId;
              return (
                <button
                  key={room.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`${styles.pill} ${isSelected ? styles.pillActive : ""}`}
                  onClick={() => {
                    if (!hasDragged.current) {
                      selectScene(room.sceneId);
                    }
                  }}
                >
                  {room.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right button points inward (←) towards the tabs */}
        <button
          type="button"
          className={styles.arrow}
          aria-label="Next room"
          onClick={goToNextRoom}
        >
          <ArrowPointingLeft />
        </button>
      </div>

      <CompanyCredit />
    </>
  );
}


