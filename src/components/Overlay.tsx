"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./Overlay.module.css";
import BrochureLayer from "./BrochureLayer";
import FloorPlan, { FLOOR_PLANS, TYPICAL_H, TYPICAL_PLAN, TYPICAL_W, type PlanSpot, type TourKey } from "./FloorPlan";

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

// Flip true to re-enable the brochure button in the UI; the flipbook files remain untouched for direct links.
const BROCHURE_ENABLED = false;

export default function Overlay({
  isHome = false,
  tourKey,
}: {
  isHome?: boolean;
  tourKey?: TourKey;
}) {
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewOff, setViewOff] = useState(false);
  const [brochure, setBrochure] = useState(false);
  const [floorPlan, setFloorPlan] = useState(false);
  // Typical floor plan overlay on top of the unit plan, and which BHK's unit plan is shown.
  const [typical, setTypical] = useState(false);
  const [planKey, setPlanKey] = useState(tourKey);
  // Scene the panorama is showing, for the active dot in the unit plan.
  const [scene, setScene] = useState<string>();
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.data?.type === "MARZIPANO_SCENE_CHANGED") setScene(e.data.sceneId);
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);
  // Client-side navigation keeps the page (and so fullscreen) alive; only the minimize button leaves fullscreen.
  const router = useRouter();

  // iPhone Safari has no page Fullscreen API, so the button only renders where it works.
  useEffect(() => {
    setCanFullscreen(document.fullscreenEnabled);
    const onFsChange = () =>
      setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    // Arriving already fullscreen (e.g. from the home page's Experience Now) fires no event.
    onFsChange();
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Hidden controls must come back when the page changes.
  useEffect(() => {
    setViewOff(false);
    document.documentElement.removeAttribute("data-ui-hidden");
  }, []);

  useEffect(() => {
    if (!floorPlan) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") typical && planKey ? setTypical(false) : setFloorPlan(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [floorPlan, typical, planKey]);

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
                if (BROCHURE_ENABLED && brochure) {
                  setBrochure(false);
                } else if (typical && planKey) {
                  setTypical(false);
                } else if (floorPlan) {
                  setFloorPlan(false);
                } else {
                  window.history.back();
                }
              }}
            >
              <Icon>
                <path d="M19 12H5M12 19l-7-7 7-7" strokeWidth="2" />
              </Icon>
            </button>
            <a
              href="./"
              className={`hideable ${styles.btn}`}
              aria-label="Home"
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey || e.shiftKey) return;
                e.preventDefault();
                router.push("../");
              }}
            >
              <Icon>
                <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" />
              </Icon>
            </a>
            {BROCHURE_ENABLED && (
              <button
                type="button"
                className={`hideable ${styles.btn}`}
                aria-label="Brochure"
                title="Brochure"
                aria-pressed={brochure}
                style={brochure ? { display: "none" } : undefined}
                onClick={() => {
                  setFloorPlan(false);
                  setBrochure((open) => !open);
                }}
              >
                {/* Figma outline drawn with 1px lines; the 0.6 stroke on top of the fill makes them 1.6 */}
                <svg
                  viewBox="20.7 14.7 15.6 18.6"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth={0.6}
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M35.5922 15.0479C35.7276 15.105 35.9195 15.3163 35.9564 15.4492C35.971 15.5031 35.9828 15.8199 35.9828 16.1543V16.7637L35.8851 16.8486C35.7652 16.9526 35.6884 16.9552 35.5687 16.8604L35.4769 16.7881V16.2256C35.4769 15.906 35.4613 15.6354 35.4408 15.5957L35.4047 15.5273L25.8285 15.5312L26.0033 15.5977C26.1024 15.6354 27.404 16.1153 28.8988 16.665C30.3958 17.2156 31.8214 17.7405 32.0658 17.8311L32.5101 17.9951L32.6478 18.1309C32.7238 18.2051 32.8144 18.3179 32.849 18.3818L32.9125 18.498L32.9301 29.4141L34.143 29.4131C34.8456 29.4128 35.3772 29.3992 35.4076 29.3799L35.4594 29.3467L35.4945 17.7363L35.5619 17.6865C35.7077 17.5792 35.9019 17.6427 35.9623 17.8174L36.0004 17.9287V29.2344L35.9603 29.4209L35.9213 29.6074L35.7943 29.7354C35.7246 29.8057 35.6051 29.8809 35.5287 29.9023C35.4396 29.9273 34.9493 29.9413 34.1596 29.9414H32.9301V32.4746L32.8764 32.6045C32.804 32.7788 32.7289 32.8568 32.5629 32.9336L32.4232 32.998L21.517 33L21.4037 32.9521C21.2682 32.895 21.0764 32.6837 21.0394 32.5508C21.0248 32.4961 21.0131 31.9819 21.0131 31.4062V30.3574L21.1107 30.2725C21.2307 30.1685 21.3074 30.1659 21.4271 30.2607L21.5189 30.333V31.335C21.5189 31.957 21.5327 32.3606 21.5551 32.4043L21.5912 32.4727H32.3226L32.4066 32.3887V18.6699L32.3226 18.5859L26.9818 18.5869C23.6772 18.5873 21.6206 18.5995 21.5883 18.6201L21.5365 18.6533L21.5014 29.3848L21.434 29.4346C21.2683 29.5566 21.0527 29.4526 21.0131 29.2314C21.0016 29.166 20.9967 26.7333 21.0023 23.8242L21.0131 18.5332L21.0726 18.4229C21.1538 18.2737 21.3194 18.1397 21.476 18.0957C21.5539 18.0739 22.0979 18.0587 22.8363 18.0586H24.0658V15.5254L24.1195 15.3955C24.1918 15.2212 24.267 15.1432 24.433 15.0664L24.5726 15.002L35.4789 15L35.5922 15.0479ZM24.8744 29.5781C24.9646 29.6604 24.9598 29.8754 24.8656 29.9619L24.7914 30.0293H22.5941L22.5101 29.9307C22.4071 29.8099 22.4044 29.7328 22.4984 29.6123L22.5707 29.5195H24.8109L24.8744 29.5781ZM24.8685 28.1133C24.9111 28.1562 24.9388 28.2302 24.9389 28.3037V28.4248L24.8471 28.4971L24.7543 28.5703H22.6088L22.5346 28.5088C22.4942 28.4749 22.4516 28.3964 22.4398 28.335L22.4183 28.2236L22.5971 28.043H24.7992L24.8685 28.1133ZM27.5541 20.3174C27.649 20.3664 27.7313 20.4426 27.7709 20.5186L27.8353 20.6416V25.2725L27.7787 25.3926C27.7475 25.4587 27.6727 25.5487 27.6127 25.5918L27.5033 25.6699L22.8392 25.6885L22.7025 25.6113C22.6149 25.5616 22.5402 25.4817 22.4955 25.3887L22.4262 25.2432V22.9717C22.4262 21.4479 22.4383 20.667 22.4633 20.6006C22.5128 20.4691 22.6291 20.3456 22.7572 20.2881L22.8627 20.2412L27.4017 20.2383L27.5541 20.3174ZM27.0121 23.0527C26.6206 22.7607 26.4833 22.7101 26.2455 22.7676C26.0832 22.8068 26.0726 22.8151 25.307 23.5254C24.9113 23.8925 24.5147 24.2319 24.4252 24.2803C24.2332 24.3836 23.8657 24.4172 23.6596 24.3506C23.5433 24.313 23.2955 24.1785 23.0277 24.0068L22.9496 23.957V25.1602H27.3119V23.2764L27.0121 23.0527ZM22.9496 23.3232L22.9935 23.3594C23.0188 23.3798 23.2088 23.4999 23.4174 23.627L23.7982 23.8594L23.9584 23.8584C24.0462 23.8577 24.1516 23.8379 24.1928 23.8145C24.2337 23.791 24.5911 23.4714 24.9867 23.1045C25.3823 22.7376 25.7783 22.3998 25.8666 22.3545C25.9546 22.3094 26.1177 22.2561 26.2289 22.2363L26.431 22.2012L26.6537 22.2578C26.7766 22.2895 26.9605 22.3731 27.0668 22.4453C27.1723 22.5171 27.2712 22.5815 27.2855 22.5879C27.2998 22.59 27.3119 22.1843 27.3119 21.6826V20.7656H22.9496V23.3232ZM23.766 21.2363C24.3081 20.9825 24.9001 21.3558 24.9027 21.9531C24.9055 22.6349 24.1241 23.0088 23.6146 22.5693C23.1603 22.1775 23.2393 21.4834 23.766 21.2363ZM31.4291 21.7852C31.4717 21.828 31.4983 21.9021 31.4984 21.9756V22.0967L31.4056 22.1709L31.3119 22.2451L29.1195 22.2246L29.0531 22.1416C28.9667 22.0341 28.9688 21.9231 29.059 21.8076L29.1312 21.7148H31.3597L31.4291 21.7852ZM24.3803 21.9414C24.38 21.7422 24.1346 21.6107 23.9574 21.7148C23.866 21.7686 23.8136 21.9343 23.8539 22.041C23.9682 22.3425 24.3803 22.2647 24.3803 21.9414ZM31.4066 20.3115C31.5229 20.4037 31.5306 20.5694 31.4232 20.6846L31.3471 20.7656H29.1576L29.0717 20.6797C29.0246 20.6322 28.9867 20.552 28.9867 20.502C28.9867 20.4519 29.0246 20.3717 29.0717 20.3242L29.1576 20.2383H31.3148L31.4066 20.3115ZM24.5892 18.0586L27.8607 18.0566C29.6588 18.0554 31.0992 18.0411 31.0629 18.0254C31.0245 18.0097 29.6501 17.5033 28.0092 16.8994C26.3695 16.296 24.9299 15.7649 24.808 15.7188L24.5892 15.6357V18.0586Z" fillRule="evenodd" clipRule="evenodd" />
                </svg>
              </button>
            )}
            {(
              <button
                type="button"
                className={`hideable ${styles.btn}`}
                aria-label="Floor & Unit Plan"
                title="Floor & Unit Plan"
                aria-pressed={floorPlan}
                onClick={() => {
                  setPlanKey(tourKey);
                  setTypical(!tourKey); // from the menu there is no unit plan yet: start at the typical plan
                  setFloorPlan((open) => !open);
                }}
              >
                <svg
                  viewBox="19.5 14.5 18 18"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth={0.6}
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M20.1993 15.0217C20.1628 15.0367 20.1031 15.0822 20.0666 15.1229L20.0003 15.1967V23.4976V31.7984L20.0922 31.8905L20.1842 31.9826L24.3638 31.9913L28.5434 32L28.6446 31.9476C28.7025 31.9176 28.7668 31.8451 28.7946 31.7783L28.8434 31.6613L28.8074 31.5519C28.7875 31.4918 28.7405 31.4146 28.7028 31.3804L28.6343 31.3182L27.8499 31.3016L27.0655 31.285L27.0571 27.9214L27.0486 24.5579H28.5114H29.9743L30.0678 24.5026C30.1801 24.4361 30.2333 24.3299 30.2333 24.1717V24.0545L30.1363 23.9574L30.0394 23.8602H26.3524H22.6654L22.5684 23.9574L22.4714 24.0545V24.1717C22.4714 24.3299 22.5246 24.4361 22.637 24.5026L22.7305 24.5579H24.5414H26.3524V27.9299V31.302L23.5246 31.2935L20.6968 31.285L20.6884 26.5096L20.68 21.7341H23.536H26.3921L26.5024 21.6818C26.5652 21.6519 26.6351 21.5819 26.6649 21.5189L26.7172 21.4085V19.6103V17.812L26.671 17.7012C26.6114 17.5583 26.5004 17.4819 26.3524 17.4819C26.2043 17.4819 26.0933 17.5583 26.0337 17.7012L25.9875 17.812V19.4077V21.0033H23.3337H20.6799L20.6883 18.354L20.6968 15.7047L25.1168 15.6962L29.5367 15.6878V18.5631V21.4385L29.5886 21.5391C29.6182 21.5963 29.691 21.6608 29.7574 21.6886L29.8741 21.7374L29.9833 21.7013C30.0434 21.6815 30.1205 21.6343 30.1546 21.5965L30.2167 21.5279L30.2333 18.6163L30.2499 15.7047H33.2518H36.2537L36.2622 18.354L36.2707 21.0033H34.1299H31.9892L31.8763 21.0505C31.7597 21.0993 31.6596 21.2462 31.6596 21.3687C31.6596 21.4912 31.7597 21.6381 31.8763 21.6869L31.9892 21.7341H34.1299H36.2708L36.2622 23.8519L36.2537 25.9697L33.3465 25.9864L30.4392 26.003L30.3707 26.0651C30.333 26.0993 30.2859 26.1765 30.266 26.2367L30.23 26.3461L30.2788 26.463C30.3065 26.5295 30.3709 26.6024 30.4281 26.632L30.5285 26.684H33.3996H36.2707L36.2622 28.9845L36.2537 31.285L34.4874 31.2936L32.721 31.3022V30.0213V28.7404L32.6691 28.6397C32.6395 28.5825 32.5668 28.518 32.5004 28.4902L32.3836 28.4414L32.2744 28.4775C32.2143 28.4973 32.1372 28.5445 32.1031 28.5823L32.0411 28.6509L32.0245 29.9679L32.0079 31.285L31.4108 31.302C31.0824 31.3113 30.7895 31.3309 30.7599 31.3455C30.7303 31.36 30.6796 31.421 30.6474 31.481L30.5888 31.59L30.6106 31.7062C30.6225 31.7702 30.6706 31.8585 30.7174 31.9026L30.8025 31.9826H33.7817H36.7608L36.8309 31.9191C36.8694 31.8842 36.9233 31.8109 36.9505 31.7562L37 31.6568V23.4379C37 17.9671 36.9889 15.2259 36.9668 15.2396C36.9486 15.2509 36.9337 15.2394 36.9337 15.2141C36.9337 15.1888 36.8951 15.1319 36.848 15.0876L36.7625 15.007L28.514 15.0007C23.9774 14.9973 20.2358 15.0067 20.1993 15.0217ZM20 23.4948C20 28.0352 20.0038 29.8927 20.0086 27.6225C20.0133 25.3523 20.0133 21.6374 20.0086 19.3672C20.0038 17.097 20 18.9544 20 23.4948Z"
                    fillRule="evenodd"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            )}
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
      {BROCHURE_ENABLED && brochure && <BrochureLayer />}
      {floorPlan && (
        <div
          className={styles.planBackdrop}
          onClick={() => setFloorPlan(false)}
          role="dialog"
          aria-modal="true"
          aria-label={typical ? TYPICAL_PLAN.title : "Floor & Unit Plan"}
        >
          {typical || !planKey ? (
            <div
              className={`${styles.planModal} ${styles.typicalModal}`}
              onClick={(e) => e.stopPropagation()}
            >
              <FloorPlan
                plan={TYPICAL_PLAN}
                w={TYPICAL_W}
                h={TYPICAL_H}
                active={(spot) => spot.tour === tourKey}
                onSelect={(spot) => {
                  if (spot.tour) setPlanKey(spot.tour);
                  setTypical(false);
                }}
              />
            </div>
          ) : (
            <div
              className={styles.planModal}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" className={styles.planTab} onClick={() => setTypical(true)}>
                Floor Plan
              </button>
              <FloorPlan
                plan={FLOOR_PLANS[planKey]}
                active={(spot) => planKey === tourKey && spot.sceneId === scene}
                onSelect={(spot: PlanSpot) => {
                  if (!spot.sceneId) return;
                  if (planKey === tourKey) {
                    window.postMessage({ type: "TOUR_SELECT_SCENE", sceneId: spot.sceneId }, "*");
                  } else {
                    // The target tour reads this on load (see Tour.tsx).
                    sessionStorage.setItem(`scene:${planKey}`, spot.sceneId);
                    router.push(FLOOR_PLANS[planKey].route);
                  }
                  setFloorPlan(false);
                }}
              />
              <p className={styles.planCaption}>{FLOOR_PLANS[planKey].name} Unit Plan</p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
