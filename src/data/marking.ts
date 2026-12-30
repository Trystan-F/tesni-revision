import {
  CLAVICLE_Y,
  CM,
  MAL_CM,
  MCL_CM,
  place,
  ribY,
  spaceY,
  STERNAL_ANGLE_Y,
  vertebraY,
} from "./chestGeometry";
import { FISSURE_SOURCE, fissureFacts } from "./sourceChoices";

export type MarkingGroup = "heart" | "right-lung" | "left-lung" | "pleura";
export type ChestView = "anterior" | "posterior";

export interface MarkingPoint {
  id: string;
  group: MarkingGroup;
  order: number;
  title: string;
  landmark: string;
  view: ChestView;
  x: number;
  y: number;
}

export interface MarkingOutline {
  id: string;
  group: MarkingGroup;
  view: ChestView;
  pointIds: string[];
}

export interface MarkingTrack {
  id: MarkingGroup;
  title: string;
  intro: string;
  steps: string[];
}

const fissures = fissureFacts();

export const MARKING_TRACKS: MarkingTrack[] = [
  {
    id: "heart",
    title: "Heart",
    intro: "Find the sternal angle, which will lead to finding the 2nd rib. Join up all the points for the outline of the heart.",
    steps: [
      "Find the sternal angle, which will lead to finding the 2nd rib.",
      "Upper limit: lower border of left 2nd costal cartilage, 3 cm left of the midline.",
      "Upper limit: upper border of right 3rd costal cartilage, 3 cm right of the midline.",
      "Lower limit: lower border of right 6th costal cartilage, 3 cm right of the midline.",
      "Lower limit: 5th left intercostal space, 9 cm left of the midline.",
      "The apex beat can be observed or marked in the 5th left intercostal space, 9 cm left of the midline.",
      "Join up all the above points for the outline of the heart.",
    ],
  },
  {
    id: "right-lung",
    title: "Right lung",
    intro: "Mark the apex, borders and both fissures. The horizontal fissure is on the right side only.",
    steps: [
      "Apex: 2.5 cm above the medial end of the right clavicle.",
      "Anterior border: runs downwards and medially to the 6th or 7th chondro-sternal junction.",
      "Inferior border: from the 6th or 7th chondro-sternal junction, downwards and laterally to the 8th rib in the mid-axillary line.",
      "Inferior border: then left and slightly upwards to cut the 10th rib in line with the inferior angle of the scapula.",
      "Inferior border: continues medially to about 1.75 cm lateral to the spinous process of T10.",
      "Posterior border: from 1.75 cm lateral to the spinous process of T10, vertically upwards to the level of C7, where it reaches the apex.",
      `Oblique fissure: ${fissures.oblique}`,
      `Horizontal fissure: ${fissures.horizontal}`,
    ],
  },
  {
    id: "left-lung",
    title: "Left lung",
    intro: "The left anterior border has a cardiac notch. The inferior border lies at a slightly lower level than on the right.",
    steps: [
      "Apex: 2.5 cm above the medial end of the left clavicle.",
      "Anterior border: runs downwards and medially to the 4th chondro-sternal junction.",
      "Anterior border: then laterally for 2.5 cm along the border of the 4th costal cartilage.",
      "Anterior border: then downwards and medially to cut the 6th costal cartilage, where it ends.",
      "Inferior border: from the 6th costal cartilage, downwards and laterally to the 8th rib in the mid-axillary line.",
      "Inferior border: then left and slightly upwards to cut the 10th rib in line with the inferior angle of the scapula.",
      "Inferior border: continues medially to about 1.75 cm lateral to the spinous process of T10. This border lies at a slightly lower level on the left side.",
      "Posterior border: from 1.75 cm lateral to the spinous process of T10, vertically upwards to the level of C7, where it reaches the apex.",
      `Oblique fissure: ${fissures.oblique}`,
    ],
  },
  {
    id: "pleura",
    title: "Pleura",
    intro: "The pleura follow the line of the lungs except inferiorly.",
    steps: [
      "The pleura follow the line of the lungs except for inferiorly.",
      "Anteriorly from the 6th costal cartilage, travelling inferiorly, to meet the 10th rib at the mid-axillary line.",
      "Then transversely to T12.",
    ],
  },
];

function point(
  id: string,
  group: MarkingGroup,
  order: number,
  title: string,
  landmark: string,
  view: ChestView,
  x: number,
  y: number,
): MarkingPoint {
  return { id, group, order, title, landmark, view, x, y };
}

const heartUL = place("anterior", "left", 3, ribY("anterior", 2, 3, "lower"));
const heartUR = place("anterior", "right", 3, ribY("anterior", 3, 3, "upper"));
const heartLR = place("anterior", "right", 3, ribY("anterior", 6, 3, "lower"));
const heartApex = place("anterior", "left", 9, spaceY("anterior", 5, 9));
const rightApex = place("anterior", "right", 2.2, CLAVICLE_Y - 2.5 * CM);
const leftApex = place("anterior", "left", 2.2, CLAVICLE_Y - 2.5 * CM);
const rightAnt = {
  x: place("anterior", "right", 0, 0).x,
  y: (ribY("anterior", 6, 0) + ribY("anterior", 7, 0)) / 2,
};
const leftAnt4 = { x: place("anterior", "left", 0, 0).x, y: ribY("anterior", 4, 0) };
const leftNotch = place("anterior", "left", 2.5, ribY("anterior", 4, 2.5, "lower"));
const leftAnt6 = place("anterior", "left", 1.2, ribY("anterior", 6, 1.2));
const rightMal8 = place("anterior", "right", MAL_CM, ribY("anterior", 8, MAL_CM));
const leftMal8 = place("anterior", "left", MAL_CM, ribY("anterior", 8, MAL_CM));
const horizAnt = place("anterior", "right", 4, ribY("anterior", 4, 4));
const horizMal =
  FISSURE_SOURCE === "marking-sheet"
    ? place("anterior", "right", MAL_CM, ribY("anterior", 5, MAL_CM))
    : place("anterior", "right", MAL_CM, ribY("anterior", 5, MAL_CM));
const oblMalRight =
  FISSURE_SOURCE === "marking-sheet"
    ? place("anterior", "right", MAL_CM, spaceY("anterior", 5, MAL_CM))
    : place("anterior", "right", MAL_CM, ribY("anterior", 5, MAL_CM));
const oblMalLeft =
  FISSURE_SOURCE === "marking-sheet"
    ? place("anterior", "left", MAL_CM, spaceY("anterior", 5, MAL_CM))
    : place("anterior", "left", MAL_CM, ribY("anterior", 5, MAL_CM));
const rightT10 = place("posterior", "right", 1.75, vertebraY(10));
const leftT10 = place("posterior", "left", 1.75, vertebraY(10));
const rightC7 = place("posterior", "right", 1.75, vertebraY("C7"));
const leftC7 = place("posterior", "left", 1.75, vertebraY("C7"));
const rightOblStart =
  FISSURE_SOURCE === "marking-sheet"
    ? place("posterior", "right", 1.2, vertebraY(4))
    : place("posterior", "right", 2, vertebraY(3));
const leftOblStart =
  FISSURE_SOURCE === "marking-sheet"
    ? place("posterior", "left", 1.2, vertebraY(4))
    : place("posterior", "left", 2, vertebraY(3));
const rightScap10 = place("posterior", "right", 8.5, ribY("posterior", 10, 8.5));
const leftScap10 = place("posterior", "left", 8.5, ribY("posterior", 10, 8.5));
const pleura6 = place("anterior", "right", 1.5, ribY("anterior", 6, 1.5));
const pleura10 = place("anterior", "right", MAL_CM, ribY("anterior", 10, MAL_CM));
const pleuraT12 = { x: 200, y: vertebraY(12) };

export const markingPoints: MarkingPoint[] = [
  point("h-sa", "heart", 1, "Sternal angle", "Find the sternal angle, which leads to the 2nd rib", "anterior", 200, STERNAL_ANGLE_Y),
  point("h-ul", "heart", 2, "Heart upper left", "Lower border of left 2nd costal cartilage, 3 cm left of the midline", "anterior", heartUL.x, heartUL.y),
  point("h-ur", "heart", 3, "Heart upper right", "Upper border of right 3rd costal cartilage, 3 cm right of the midline", "anterior", heartUR.x, heartUR.y),
  point("h-lr", "heart", 4, "Heart lower right", "Lower border of right 6th costal cartilage, 3 cm right of the midline", "anterior", heartLR.x, heartLR.y),
  point("h-apex", "heart", 5, "Apex beat", "5th left intercostal space, 9 cm left of the midline", "anterior", heartApex.x, heartApex.y),
  point("rl-apex", "right-lung", 1, "Right lung apex", "2.5 cm above the medial end of the right clavicle", "anterior", rightApex.x, rightApex.y),
  point("rl-ant", "right-lung", 2, "Right anterior border", "6th or 7th chondro-sternal junction", "anterior", rightAnt.x, rightAnt.y),
  point("rl-inf-mal", "right-lung", 3, "Right inferior border, mid-axillary", "8th rib in the mid-axillary line", "anterior", rightMal8.x, rightMal8.y),
  point("rl-horiz", "right-lung", 4, "Horizontal fissure, anterior", fissures.horizontalAnterior, "anterior", horizAnt.x, horizAnt.y),
  point("rl-horiz-mal", "right-lung", 5, "Horizontal fissure, mid-axillary", fissures.horizontalMal, "anterior", horizMal.x, horizMal.y),
  point("rl-obl-mal", "right-lung", 6, "Right oblique fissure, mid-axillary", fissures.obliqueMal, "anterior", oblMalRight.x, oblMalRight.y),
  point("rl-t10", "right-lung", 7, "Right posterior start", "About 1.75 cm lateral to the spinous process of T10", "posterior", rightT10.x, rightT10.y),
  point("rl-c7", "right-lung", 8, "Right posterior apex level", "Level of C7, where the posterior border reaches the apex", "posterior", rightC7.x, rightC7.y),
  point("rl-obl-start", "right-lung", 9, "Right oblique fissure start", fissures.obliqueStart, "posterior", rightOblStart.x, rightOblStart.y),
  point("rl-inf-scap", "right-lung", 10, "Right inferior border, scapula", "10th rib in line with the inferior angle of the scapula", "posterior", rightScap10.x, rightScap10.y),
  point("ll-apex", "left-lung", 1, "Left lung apex", "2.5 cm above the medial end of the left clavicle", "anterior", leftApex.x, leftApex.y),
  point("ll-ant-4", "left-lung", 2, "Left anterior border", "4th chondro-sternal junction", "anterior", leftAnt4.x, leftAnt4.y),
  point("ll-notch", "left-lung", 3, "Cardiac notch", "Laterally 2.5 cm along the border of the 4th costal cartilage", "anterior", leftNotch.x, leftNotch.y),
  point("ll-ant-6", "left-lung", 4, "Left anterior border end", "Cuts the 6th costal cartilage, where the anterior border ends", "anterior", leftAnt6.x, leftAnt6.y),
  point("ll-inf-mal", "left-lung", 5, "Left inferior border, mid-axillary", "8th rib in the mid-axillary line. Slightly lower on the left.", "anterior", leftMal8.x, leftMal8.y),
  point("ll-obl-mal", "left-lung", 6, "Left oblique fissure, mid-axillary", fissures.obliqueMal, "anterior", oblMalLeft.x, oblMalLeft.y),
  point("ll-t10", "left-lung", 7, "Left posterior start", "About 1.75 cm lateral to the spinous process of T10. Slightly lower on the left.", "posterior", leftT10.x, leftT10.y),
  point("ll-c7", "left-lung", 8, "Left posterior apex level", "Level of C7, where the posterior border reaches the apex", "posterior", leftC7.x, leftC7.y),
  point("ll-obl-start", "left-lung", 9, "Left oblique fissure start", fissures.obliqueStart, "posterior", leftOblStart.x, leftOblStart.y),
  point("ll-inf-scap", "left-lung", 10, "Left inferior border, scapula", "10th rib in line with the inferior angle of the scapula. Slightly lower on the left.", "posterior", leftScap10.x, leftScap10.y),
  point("pl-6", "pleura", 1, "Pleura anterior start", "Anteriorly from the 6th costal cartilage", "anterior", pleura6.x, pleura6.y),
  point("pl-10", "pleura", 2, "Pleura mid-axillary", "10th rib at the mid-axillary line", "anterior", pleura10.x, pleura10.y),
  point("pl-t12", "pleura", 3, "Pleura posterior", "Then transversely to T12", "posterior", pleuraT12.x, pleuraT12.y),
];

export const markingOutlines: MarkingOutline[] = [
  { id: "heart-outline", group: "heart", view: "anterior", pointIds: ["h-ul", "h-ur", "h-lr", "h-apex", "h-ul"] },
  { id: "rl-ant-line", group: "right-lung", view: "anterior", pointIds: ["rl-apex", "rl-ant"] },
  { id: "rl-inf-ant", group: "right-lung", view: "anterior", pointIds: ["rl-ant", "rl-inf-mal"] },
  { id: "rl-horiz-line", group: "right-lung", view: "anterior", pointIds: ["rl-horiz", "rl-horiz-mal"] },
  { id: "rl-obl-ant", group: "right-lung", view: "anterior", pointIds: ["rl-obl-mal"] },
  { id: "rl-post-line", group: "right-lung", view: "posterior", pointIds: ["rl-t10", "rl-c7"] },
  { id: "rl-inf-post", group: "right-lung", view: "posterior", pointIds: ["rl-inf-scap", "rl-t10"] },
  { id: "rl-obl-post", group: "right-lung", view: "posterior", pointIds: ["rl-obl-start"] },
  { id: "ll-ant-line", group: "left-lung", view: "anterior", pointIds: ["ll-apex", "ll-ant-4", "ll-notch", "ll-ant-6"] },
  { id: "ll-inf-ant", group: "left-lung", view: "anterior", pointIds: ["ll-ant-6", "ll-inf-mal"] },
  { id: "ll-post-line", group: "left-lung", view: "posterior", pointIds: ["ll-t10", "ll-c7"] },
  { id: "ll-inf-post", group: "left-lung", view: "posterior", pointIds: ["ll-inf-scap", "ll-t10"] },
  { id: "pl-ant", group: "pleura", view: "anterior", pointIds: ["pl-6", "pl-10"] },
  { id: "pl-post", group: "pleura", view: "posterior", pointIds: ["pl-t12"] },
];

export function pointsForGroup(group: MarkingGroup | "all"): MarkingPoint[] {
  const pool = group === "all" ? markingPoints : markingPoints.filter((item) => item.group === group);
  return [...pool].sort((a, b) => a.order - b.order);
}

export function trackById(id: string): MarkingTrack | undefined {
  return MARKING_TRACKS.find((item) => item.id === id);
}

export function outlinesFor(group: MarkingGroup | "all", view: ChestView): MarkingOutline[] {
  return markingOutlines.filter((item) => item.view === view && (group === "all" || item.group === group));
}

export { MCL_CM };
