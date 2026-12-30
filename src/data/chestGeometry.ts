import type { ChestView } from "./marking";

export const CHEST_VIEWBOX = { width: 400, height: 500 };
export const MIDLINE_X = 200;
export const CM = 8;

export type Side = "left" | "right";
export type Border = "upper" | "centre" | "lower";

export function sideSign(view: ChestView, side: Side): number {
  if (view === "anterior") return side === "right" ? -1 : 1;
  return side === "right" ? 1 : -1;
}

export function xFromMidline(view: ChestView, side: Side, cm: number): number {
  return MIDLINE_X + sideSign(view, side) * cm * CM;
}

/** Rib centre at the sternum or spine, before lateral slope. */
export function ribAnchorY(view: ChestView, rib: number): number {
  if (view === "anterior") return 108 + (rib - 1) * 28;
  return 118 + (rib - 1) * 26;
}

export function ribY(view: ChestView, rib: number, lateralCm: number, border: Border = "centre"): number {
  const slope = view === "anterior" ? 0.7 : 0.35;
  const centre = ribAnchorY(view, rib) + lateralCm * slope;
  if (border === "upper") return centre - 5;
  if (border === "lower") return centre + 5;
  return centre;
}

export function spaceY(view: ChestView, space: number, lateralCm: number): number {
  return (ribY(view, space, lateralCm) + ribY(view, space + 1, lateralCm)) / 2;
}

export function vertebraY(level: "C7" | number): number {
  if (level === "C7") return 78;
  return 96 + (level - 1) * 26;
}

export const CLAVICLE_Y = 86;
export const STERNAL_ANGLE_Y = ribAnchorY("anterior", 2);
export const MAL_CM = 16;
export const MCL_CM = 9;

export function place(
  view: ChestView,
  side: Side,
  lateralCm: number,
  y: number,
): { x: number; y: number } {
  return { x: xFromMidline(view, side, lateralCm), y };
}
