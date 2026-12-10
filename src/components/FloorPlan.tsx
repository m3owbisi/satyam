import { Fragment } from "react";
import styles from "./Overlay.module.css";

export type TourKey = "tour" | "tour2bhk" | "tour4bhk";

export interface PlanSpot {
  id: string;
  label: string;
  sceneId?: string;
  /** Typical-plan spots open this unit plan instead of a scene. */
  tour?: TourKey;
  /** Center of the 16px dot in Figma's 762x636 modal coordinates. */
  dotX: number;
  dotY: number;
  /** Center of the label pill in Figma's 762x636 modal coordinates. */
  labelCx: number;
  labelCy: number;
}

export interface PlanSpec {
  title: string;
  /** Caption under the unit plan. */
  name: string;
  /** Route-relative URL (same form as Units' links) so Next's client router keeps fullscreen alive. */
  route: string;
  src: string;
  /** Image box inside the 762x636 modal in Figma coordinates. */
  img: { left: number; top: number; width: number; height: number };
  spots: PlanSpot[];
}

const MODAL_W = 762;
const MODAL_H = 636;

export const FLOOR_PLANS: Record<TourKey, PlanSpec> = {
  tour2bhk: {
    title: "2 BHK Floor & Unit Plan",
    name: "2 BHK",
    route: "../2bhk/",
    src: "images/plan-2bhk.webp",
    img: { left: -95.5, top: 0, width: 954, height: 636 },
    spots: [
      { id: "foyer", label: "FOYER", sceneId: "7-foyer", dotX: 156, dotY: 199, labelCx: 163.5, labelCy: 172 },
      { id: "living-room", label: "LIVING ROOM", sceneId: "8-livingroom", dotX: 172, dotY: 397, labelCx: 171.5, labelCy: 370 },
      { id: "living-balcony", label: "LIVING BALCONY", sceneId: "5-balcony", dotX: 164, dotY: 515, labelCx: 162.5, labelCy: 491 },
      { id: "kitchen", label: "KITCHEN", sceneId: "3-kitchen", dotX: 313, dotY: 432, labelCx: 312.5, labelCy: 408 },
      { id: "common-washroom", label: "COMMON WASHROOM", sceneId: "2-common-washroom", dotX: 410, dotY: 183, labelCx: 445, labelCy: 150 },
      { id: "bedroom-2-washroom", label: "BEDROOM 2 WASHROOM", sceneId: "4-washroom-2", dotX: 495, dotY: 235, labelCx: 521.5, labelCy: 208 },
      { id: "bedroom-1", label: "BEDROOM 1", sceneId: "0-bedroom-1", dotX: 464, dotY: 432, labelCx: 452.5, labelCy: 405 },
      { id: "bedroom-2", label: "BEDROOM 2", sceneId: "1-bedroom-2", dotX: 622, dotY: 389, labelCx: 621.5, labelCy: 348 },
      { id: "bedroom-2-balcony", label: "BEDROOM 2 BALCONY", sceneId: "6-bedroom-2-balcony", dotX: 622, dotY: 515, labelCx: 629.5, labelCy: 480 },
    ],
  },
  tour: {
    title: "3 BHK 1 Floor & Unit Plan",
    name: "3 BHK 1",
    route: "../3bhk1/",
    src: "images/plan-3bhk.webp",
    img: { left: -31, top: 38.5, width: 838, height: 558 },
    spots: [
      { id: "bedroom-1-balcony", label: "BEDROOM 1 BALCONY", sceneId: "5-master-bedroom-balcony", dotX: 95, dotY: 385, labelCx: 95.5, labelCy: 359 },
      { id: "bedroom-1", label: "BEDROOM 1", sceneId: "1-master-bedroom-", dotX: 111, dotY: 305, labelCx: 111.5, labelCy: 279 },
      { id: "walk-in-wardrobe", label: "WALK IN WARDROBE", sceneId: "7-master-wiw", dotX: 200, dotY: 294, labelCx: 216.5, labelCy: 272 },
      { id: "bedroom-1-washroom", label: "BEDROOM 1 WASHROOM", sceneId: "2-master-bedroom-washroom", dotX: 192, dotY: 369, labelCx: 241.5, labelCy: 348 },
      { id: "living-room", label: "LIVING ROOM", sceneId: "0-living", dotX: 280, dotY: 286, labelCx: 280, labelCy: 260 },
      { id: "foyer", label: "FOYER", sceneId: "8-foyer", dotX: 280, dotY: 197, labelCx: 280.5, labelCy: 171 },
      { id: "dining", label: "DINING", sceneId: "9-dining", dotX: 388, dotY: 262, labelCx: 373.5, labelCy: 236 },
      { id: "living-balcony", label: "LIVING BALCONY", sceneId: "4-balcony", dotX: 380, dotY: 496, labelCx: 380.5, labelCy: 470 },
      { id: "kitchen", label: "KITCHEN", sceneId: "10-kitchen", dotX: 404, dotY: 385, labelCx: 404.5, labelCy: 359 },
      { id: "common-washroom", label: "COMMON WASHROOM", sceneId: "0-common-washroom", dotX: 464, dotY: 270, labelCx: 472, labelCy: 247 },
      { id: "bedroom-2", label: "BEDROOM 2", sceneId: "2-bedroom-02", dotX: 528, dotY: 417, labelCx: 528.5, labelCy: 391 },
      { id: "bedroom-3-washroom", label: "BEDROOM 3 WASHROOM", sceneId: "1-master-bedroom-02-washroom", dotX: 574, dotY: 278, labelCx: 576.5, labelCy: 258 },
      { id: "bedroom-3", label: "BEDROOM 3", sceneId: "3-master-bedroom-02", dotX: 661, dotY: 417, labelCx: 661.5, labelCy: 391 },
      { id: "bedrooms-balcony", label: "BEDROOMS BALCONY", sceneId: "6-bedrooms-balcony", dotX: 600, dotY: 504, labelCx: 603.5, labelCy: 478 },
    ],
  },
  tour4bhk: {
    title: "4 BHK Floor & Unit Plan",
    name: "4 BHK",
    route: "../4bhk/",
    src: "images/plan-4bhk.webp",
    img: { left: 0, top: 64, width: 762, height: 508 },
    spots: [
      { id: "living-balcony", label: "LIVING BALCONY", sceneId: "2-living-balcony", dotX: 487, dotY: 483, labelCx: 487.5, labelCy: 457 },
      { id: "living-room", label: "LIVING ROOM", sceneId: "1-living-room", dotX: 531, dotY: 383, labelCx: 531, labelCy: 357 },
      // shortcut: tour-4bhk/data.js has no foyer scene, so this dot only previews the label on hover.
      { id: "foyer", label: "FOYER", dotX: 547, dotY: 272, labelCx: 547.5, labelCy: 246 },
      { id: "dining", label: "DINING", sceneId: "0-dining-room", dotX: 424, dotY: 272, labelCx: 409.5, labelCy: 246 },
      { id: "bedroom-1-washroom", label: "BEDROOM 1 WASHROOM", sceneId: "6-bedroom-01-washroom", dotX: 337, dotY: 418, labelCx: 388.5, labelCy: 394 },
      { id: "bedroom-1", label: "BEDROOM 1", sceneId: "4-master-bedroom-01", dotX: 281, dotY: 424, labelCx: 281.5, labelCy: 398 },
      { id: "bedroom-1-wiw", label: "BEDROOM 1 WIW", sceneId: "5-bedroom-01-wiw", dotX: 337, dotY: 375, labelCx: 375, labelCy: 349 },
      { id: "bedrooms-balcony", label: "BEDROOMS BALCONY", sceneId: "8-bedrooms-balcony", dotX: 207, dotY: 499, labelCx: 210.5, labelCy: 473 },
      { id: "bedroom-2", label: "BEDROOM 2", sceneId: "10-master-bedroom-02", dotX: 161, dotY: 408, labelCx: 161.5, labelCy: 382 },
      { id: "bedroom-2-washroom", label: "BEDROOM 2 WASHROOM", sceneId: "14-bedroom-02-washroom", dotX: 93, dotY: 413, labelCx: 128.5, labelCy: 392 },
      { id: "bedroom-2-wiw", label: "BEDROOM 2 WIW", sceneId: "12-bedroom-02-wiw", dotX: 106, dotY: 370, labelCx: 109, labelCy: 344 },
      { id: "kitchen", label: "KITCHEN", sceneId: "3-kitchen", dotX: 337, dotY: 256, labelCx: 337.5, labelCy: 282 },
      { id: "bedroom-3", label: "BEDROOM 3", sceneId: "11-bedroom03", dotX: 240, dotY: 248, labelCx: 240.5, labelCy: 222 },
      { id: "bedroom-4", label: "BEDROOM 4", sceneId: "9-bedroom-04", dotX: 153, dotY: 203, labelCx: 153.5, labelCy: 177 },
      { id: "bedroom-4-washroom", label: "BEDROOM 4 WASHROOM", sceneId: "15-bedroom-04-washroom", dotX: 131, dotY: 272, labelCx: 162.5, labelCy: 246 },
      { id: "common-washroom", label: "COMMON WASHROOM", sceneId: "13-common-washroom", dotX: 115, dotY: 314, labelCx: 156, labelCy: 293 },
    ],
  },
};

// Figma frame 1575x677; dot/label centres taken from the design.
export const TYPICAL_W = 1575;
export const TYPICAL_H = 677;
export const TYPICAL_PLAN: PlanSpec = {
  title: "Typical Floor Plan",
  name: "Typical",
  route: "",
  src: "images/typical-floor-plan.webp",
  img: { left: 30, top: 6, width: 1515, height: 665 },
  spots: [
    { id: "4bhk", label: "4 BHK", tour: "tour4bhk", dotX: 365, dotY: 447, labelCx: 364.5, labelCy: 414 },
    { id: "3bhk1", label: "3 BHK 1", tour: "tour", dotX: 542, dotY: 447, labelCx: 549.5, labelCy: 414 },
    { id: "2bhk", label: "2 BHK", tour: "tour2bhk", dotX: 760, dotY: 234, labelCx: 759.5, labelCy: 206 },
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
  /** Spot for the route the visitor is on; drawn like a hovered dot. */
  active?: (spot: PlanSpot) => boolean;
}) {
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
      {plan.spots.map((spot) => (
        <Fragment key={spot.id}>
          <button
            type="button"
            className={styles.planDot}
            style={{
              left: pct(spot.dotX, w),
              top: pct(spot.dotY, h),
            }}
            aria-label={spot.label}
            aria-disabled={!spot.sceneId && !spot.tour}
            data-active={active?.(spot) || undefined}
            data-no-scene={(!spot.sceneId && !spot.tour) || undefined}
            onClick={() => onSelect(spot)}
          />
          <span
            className={styles.planLabel}
            aria-hidden="true"
            style={{
              left: pct(spot.labelCx, w),
              top: pct(spot.labelCy, h),
            }}
          >
            {spot.label}
          </span>
        </Fragment>
      ))}
    </div>
  );
}
