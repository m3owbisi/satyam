import styles from "./Overlay.module.css";

export type TourKey = "tour" | "tour2bhk" | "tour4bhk";

export interface PlanSpot {
  id: string;
  label: string;
  sceneId?: string;
  /** Typical-plan spots open this unit plan instead of a scene. */
  tour?: TourKey;
  /** SVG path data in the plan's svgViewBox coordinate space. */
  path: string;
  /** Optional translation inside svgViewBox (used for typical-floor areas). */
  offset?: { x: number; y: number };
}

export interface PlanSpec {
  title: string;
  /** Caption under the unit plan. */
  name: string;
  /** Route-relative URL (same form as Units' links) so Next's client router keeps fullscreen alive. */
  route: string;
  src: string;
  /** Image box inside the modal in Figma coordinates. */
  img: { left: number; top: number; width: number; height: number };
  /** ViewBox aligned to `img` when paths live in the 1943x1136 room-SVG frame; defaults to full canvas (0, 0, w, h). */
  svgViewBox?: { x: number; y: number; w: number; h: number };
  spots: PlanSpot[];
}

const MODAL_W = 762;
const MODAL_H = 636;
// All unit-plan room SVGs were traced in a 1943x1136 frame with the 762x636 modal at (590.5, 271).
const UNIT_SVG_OX = 590.5;
const UNIT_SVG_OY = 271;

export const FLOOR_PLANS: Record<TourKey, PlanSpec> = {
  tour2bhk: {
    title: "2 BHK Floor & Unit Plan",
    name: "2 BHK",
    route: "../2bhk/",
    src: "images/plan-2bhk.webp",
    img: { left: -95.5, top: 0, width: 954, height: 636 },
    svgViewBox: { x: UNIT_SVG_OX - 95.5, y: UNIT_SVG_OY, w: 954, h: 636 },
    spots: [
      { id: "foyer", label: "FOYER", sceneId: "7-foyer", path: "M691.5 334.8L762.4 334.8L763.8 373.8L781.6 388.0L800.7 401.5L958.9 401.5L958.9 590.3L834.8 590.3L834.8 625.8L827.7 625.8L673.0 603.1L704.3 400.1Z" },
      { id: "living-room", label: "LIVING ROOM", sceneId: "8-livingroom", path: "M673.0 603.1L834.8 603.1L833.3 618.7L822.0 746.4L658.9 746.4Z" },
      { id: "living-balcony", label: "LIVING BALCONY", sceneId: "5-balcony", path: "M658.9 746.4L822.0 746.4L820.6 826.6L649.6 826.6Z" },
      { id: "kitchen", label: "KITCHEN", sceneId: "3-kitchen", path: "M839.7 593.8L958.9 591.0L958.9 792.5L839.7 792.5Z" },
      { id: "bedroom-1", label: "BEDROOM 1", sceneId: "0-bedroom-1", path: "M963.8 591.7L1117.0 591.7L1117.0 796.1L963.8 796.1Z" },
      { id: "bedroom-2", label: "BEDROOM 2", sceneId: "1-bedroom-2", path: "M1029.8 569.0L1102.8 569.0L1125.5 492.3L1288.7 492.3L1267.4 530.0L1299.3 742.9L1127.7 742.9L1118.4 591.7L1029.8 591.7Z" },
      { id: "bedroom-2-balcony", label: "BEDROOM 2 BALCONY", sceneId: "6-bedroom-2-balcony", path: "M1127.7 742.9L1299.3 742.9L1305.0 806.7L1133.3 806.7Z" },
      { id: "common-washroom", label: "COMMON WASHROOM", sceneId: "2-common-washroom", path: "M963.8 339.7L1108.5 339.7L1114.2 442.7L1029.8 442.7L1029.8 569.0L958.9 569.0L958.9 459.0L963.8 459.0Z" },
      { id: "bedroom-2-washroom", label: "BEDROOM 2 WASHROOM", sceneId: "4-washroom-2", path: "M1030.5 443.4L1117.0 443.4L1121.3 501.6L1102.8 569.0L1030.5 569.0Z" },
    ],
  },
  tour: {
    title: "3 BHK 1 Floor & Unit Plan",
    name: "3 BHK 1",
    route: "../3bhk1/",
    src: "images/plan-3bhk.webp",
    img: { left: -31, top: 38.5, width: 838, height: 558 },
    svgViewBox: { x: UNIT_SVG_OX - 31, y: UNIT_SVG_OY + 38.5, w: 838, h: 558 },
    spots: [
      { id: "foyer", label: "FOYER", sceneId: "8-foyer", path: "M827.3 374.9L915.7 374.9L915.7 485.1L867.1 487.0L867.1 505.7L833.5 505.7L820.4 440.3Z" },
      { id: "living-room", label: "LIVING ROOM", sceneId: "0-living", path: "M833.5 505.7L940.0 507.5L951.2 589.7L945.0 589.7L945.0 714.3L811.1 714.3L823.5 592.8Z" },
      { id: "dining", label: "DINING", sceneId: "9-dining", path: "M918.2 445.3L1038.4 445.3L1040.2 577.3L1007.2 589.7L951.2 589.7L940.0 507.5L918.2 496.3Z" },
      { id: "kitchen", label: "KITCHEN", sceneId: "10-kitchen", path: "M946.2 589.7L1043.3 589.7L1039.6 714.3L949.9 714.3Z" },
      { id: "living-balcony", label: "LIVING BALCONY", sceneId: "4-balcony", path: "M808.6 718.6L1038.4 718.6L1040.8 795.2L799.9 795.2Z" },
      { id: "bedroom-1", label: "BEDROOM 1", sceneId: "1-master-bedroom-", path: "M636.7 447.8L820.4 447.8L833.5 507.5L771.9 513.8L751.9 624.0L638.6 624.0L651.1 490.1Z" },
      { id: "bedroom-1-balcony", label: "BEDROOM 1 BALCONY", sceneId: "5-master-bedroom-balcony", path: "M630.5 624.0L751.9 624.0L749.4 676.9L619.9 676.9Z" },
      { id: "walk-in-wardrobe", label: "WALK IN WARDROBE", sceneId: "7-master-wiw", path: "M771.9 513.8L827.9 513.8L817.3 589.7L761.3 589.7Z" },
      { id: "bedroom-1-washroom", label: "BEDROOM 1 WASHROOM", sceneId: "2-master-bedroom-washroom", path: "M761.3 589.7L817.3 589.7L811.1 671.9L750.7 671.9Z" },
      { id: "bedroom-2", label: "BEDROOM 2", sceneId: "2-bedroom-02", path: "M1044.6 589.7L1156.7 589.7L1157.9 737.9L1050.8 737.9Z" },
      { id: "common-washroom", label: "COMMON WASHROOM", sceneId: "0-common-washroom", path: "M1041.5 446.5L1099.4 446.5L1099.4 577.3L1041.5 577.3Z" },
      { id: "bedroom-3", label: "BEDROOM 3", sceneId: "3-master-bedroom-02", path: "M1095.6 561.7L1187.8 561.7L1209.6 523.1L1298.6 523.1L1281.2 571.0L1306.1 739.2L1167.9 739.2L1157.9 589.7L1095.6 578.5Z" },
      { id: "bedroom-3-washroom", label: "BEDROOM 3 WASHROOM", sceneId: "1-master-bedroom-02-washroom", path: "M1100.6 473.3L1199.0 473.3L1204.0 518.1L1187.8 577.3L1100.6 577.3Z" },
      { id: "bedrooms-balcony", label: "BEDROOMS BALCONY", sceneId: "6-bedrooms-balcony", path: "M1050.8 739.2L1309.2 739.2L1314.2 795.2L1053.3 795.2Z" },
    ],
  },
  tour4bhk: {
    title: "4 BHK Floor & Unit Plan",
    name: "4 BHK",
    route: "../4bhk/",
    src: "images/plan-4bhk.webp",
    img: { left: 0, top: 64, width: 762, height: 508 },
    svgViewBox: { x: UNIT_SVG_OX, y: UNIT_SVG_OY + 64, w: 762, h: 508 },
    spots: [
      { id: "living-room", label: "LIVING ROOM", sceneId: "1-living-room", path: "M1068.9 517.3L1159.6 517.3L1168.1 533.2L1191.9 713.6L968.5 713.6L968.5 584.3L1068.9 584.3Z" },
      { id: "dining", label: "DINING", sceneId: "0-dining-room", path: "M968.5 466.3L1059.2 466.3L1053.6 515.1L1068.9 517.3L1068.9 584.3L968.5 584.3Z" },
      { id: "living-balcony", label: "LIVING BALCONY", sceneId: "2-living-balcony", path: "M968.5 713.6L1191.9 713.6L1203.2 788.5L968.5 788.5Z" },
      { id: "kitchen", label: "KITCHEN", sceneId: "3-kitchen", path: "M877.8 411.3L908.5 391.4L959.5 391.4L959.5 568.4L876.1 568.4Z" },
      { id: "bedroom-4", label: "BEDROOM 4", sceneId: "9-bedroom-04", path: "M706.1 408.4L785.4 408.4L800.7 476.5L782.6 533.2L783.7 595.6L759.9 595.6L758.8 538.9L772.4 533.2L772.4 521.9L687.4 521.9L697.6 439.6Z" },
      { id: "bedroom-4-washroom", label: "BEDROOM 4 WASHROOM", sceneId: "15-bedroom-04-washroom", path: "M693.0 523.0L770.1 523.0L758.8 558.7L686.2 558.7Z" },
      { id: "common-washroom", label: "COMMON WASHROOM", sceneId: "13-common-washroom", path: "M686.2 561.6L757.1 561.6L751.4 595.6L680.6 595.6Z" },
      { id: "bedroom-3", label: "BEDROOM 3", sceneId: "11-bedroom03", path: "M795.1 453.8L876.1 453.8L876.1 567.2L785.4 567.2Z" },
      { id: "bedroom-2", label: "BEDROOM 2", sceneId: "10-master-bedroom-02", path: "M717.4 600.1L810.9 600.1L797.3 736.3L691.9 736.3L707.8 641.0L718.0 629.6Z" },
      { id: "bedroom-2-wiw", label: "BEDROOM 2 WIW", sceneId: "12-bedroom-02-wiw", path: "M663.6 601.3L715.7 601.3L706.1 629.6L702.1 669.3L656.8 655.7Z" },
      { id: "bedroom-2-washroom", label: "BEDROOM 2 WASHROOM", sceneId: "14-bedroom-02-washroom", path: "M651.1 658.0L699.3 669.3L689.1 734.6L635.2 734.6Z" },
      { id: "bedroom-1", label: "BEDROOM 1", sceneId: "4-master-bedroom-01", path: "M819.5 598.4L909.0 598.4L907.3 736.3L805.3 736.3Z" },
      { id: "bedroom-1-wiw", label: "BEDROOM 1 WIW", sceneId: "5-bedroom-01-wiw", path: "M910.2 601.3L959.5 601.3L959.5 655.2L910.2 655.2Z" },
      { id: "bedroom-1-washroom", label: "BEDROOM 1 WASHROOM", sceneId: "6-bedroom-01-washroom", path: "M910.2 655.7L959.5 655.7L958.3 735.1L907.3 735.1Z" },
      { id: "bedrooms-balcony", label: "BEDROOMS BALCONY", sceneId: "8-bedrooms-balcony", path: "M694.7 740.2L898.8 740.2L896.0 788.5L684.5 788.5Z" },
      // shortcut: tour-4bhk/data.js has no utility scenes, so these areas only highlight on hover.
      { id: "utility-room", label: "UTILITY ROOM", path: "M1168.1 431.1L1241.8 431.1L1213.4 485.0L1227.6 517.3L1158.5 517.3Z" },
      { id: "utility-toilet", label: "UTILITY WASHROOM", path: "M1258.8 459.5L1324.0 459.5L1301.3 517.3L1227.6 517.3L1213.4 487.8Z" },
    ],
  },
};

// Figma frame 1575x677; area offsets align Frame58_*_area.svg to Frame 58.
export const TYPICAL_W = 1575;
export const TYPICAL_H = 677;
export const TYPICAL_PLAN: PlanSpec = {
  title: "Typical Floor Plan",
  name: "Typical",
  route: "",
  src: "images/typical-floor-plan.webp",
  img: { left: 30, top: 6, width: 1515, height: 665 },
  spots: [
    { id: "4bhk", label: "4 BHK", tour: "tour4bhk", offset: { x: 47, y: 291 }, path: "M0 0H89V53H147V36H214V103H362V73H470V126H362V329H0Z" },
    { id: "3bhk1", label: "3 BHK 1", tour: "tour", offset: { x: 409, y: 364 }, path: "M110 0H171V56H274V72H330V108H378V250H112V182H0V53H110Z" },
    { id: "2bhk", label: "2 BHK", tour: "tour2bhk", offset: { x: 544, y: 109 }, path: "M0 8H68V0H243V198H174V170H131V196H67V130H0Z" },
  ],
};

const pct = (v: number, total: number) => `${(v / total) * 100}%`;

export default function FloorPlan({
  plan,
  w = MODAL_W,
  h = MODAL_H,
  onSelect,
  active,
}: {
  plan: PlanSpec;
  w?: number;
  h?: number;
  onSelect: (spot: PlanSpot) => void;
  /** Spot for the route the visitor is on; drawn as active. */
  active?: (spot: PlanSpot) => boolean;
}) {
  const vb = plan.svgViewBox ?? { x: 0, y: 0, w, h };
  const svgBox = plan.svgViewBox
    ? {
        left: pct(plan.img.left, w),
        top: pct(plan.img.top, h),
        width: pct(plan.img.width, w),
        height: pct(plan.img.height, h),
      }
    : { left: "0%", top: "0%", width: "100%", height: "100%" };

  return (
    <div className={styles.planCanvas}>
      <img
        src={plan.src}
        alt={plan.title}
        className={styles.planImage}
        style={{
          left: pct(plan.img.left, w),
          top: pct(plan.img.top, h),
          width: pct(plan.img.width, w),
          height: pct(plan.img.height, h),
        }}
        draggable={false}
      />
      <svg
        className={styles.planSvg}
        style={svgBox}
        viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        preserveAspectRatio="none"
        fill="none"
      >
        {plan.spots.map((spot) => {
          const selectable = Boolean(spot.sceneId || spot.tour);
          const area = (
            <path
              key={spot.offset ? undefined : spot.id}
              d={spot.path}
              fill="black"
              fillOpacity={0.56}
              className={styles.planArea}
              role={selectable ? "button" : undefined}
              tabIndex={selectable ? 0 : undefined}
              aria-label={spot.label}
              aria-disabled={!selectable || undefined}
              data-active={active?.(spot) || undefined}
              data-no-scene={!selectable || undefined}
              onClick={selectable ? () => onSelect(spot) : undefined}
              onKeyDown={
                selectable
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelect(spot);
                      }
                    }
                  : undefined
              }
            />
          );
          return spot.offset ? (
            <g key={spot.id} transform={`translate(${spot.offset.x} ${spot.offset.y})`}>
              {area}
            </g>
          ) : (
            area
          );
        })}
      </svg>
    </div>
  );
}
