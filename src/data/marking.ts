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

export interface MarkingTrack {
  id: MarkingGroup;
  title: string;
  intro: string;
  steps: string[];
}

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
      "Oblique fissure: from T4 posterior, moves down and lateral, crosses the 5th intercostal space at the mid-axillary line and continues along the contour of the 6th rib.",
      "Horizontal fissure: from the costal cartilage of the 4th rib, crosses the 5th rib at the mid-axillary line to join the oblique fissure.",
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
      "Oblique fissure: from T4 posterior, moves down and lateral, crosses the 5th intercostal space at the mid-axillary line and continues along the contour of the 6th rib.",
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

export const markingPoints: MarkingPoint[] = [
  { id: "h-ul", group: "heart", order: 1, title: "Heart upper left", landmark: "Lower border of left 2nd costal cartilage, 3 cm left of the midline", view: "anterior", x: 56, y: 28 },
  { id: "h-ur", group: "heart", order: 2, title: "Heart upper right", landmark: "Upper border of right 3rd costal cartilage, 3 cm right of the midline", view: "anterior", x: 42, y: 33 },
  { id: "h-lr", group: "heart", order: 3, title: "Heart lower right", landmark: "Lower border of right 6th costal cartilage, 3 cm right of the midline", view: "anterior", x: 42, y: 54 },
  { id: "h-apex", group: "heart", order: 4, title: "Apex beat", landmark: "5th left intercostal space, 9 cm left of the midline", view: "anterior", x: 70, y: 48 },
  { id: "rl-apex", group: "right-lung", order: 1, title: "Right lung apex", landmark: "2.5 cm above the medial end of the right clavicle", view: "anterior", x: 38, y: 16 },
  { id: "rl-ant", group: "right-lung", order: 2, title: "Right anterior border", landmark: "6th or 7th chondro-sternal junction", view: "anterior", x: 46, y: 54 },
  { id: "rl-inf-mal", group: "right-lung", order: 3, title: "Right inferior border, mid-axillary", landmark: "8th rib in the mid-axillary line", view: "anterior", x: 22, y: 60 },
  { id: "rl-horiz", group: "right-lung", order: 4, title: "Horizontal fissure, anterior", landmark: "Costal cartilage of the 4th rib", view: "anterior", x: 44, y: 38 },
  { id: "rl-horiz-mal", group: "right-lung", order: 5, title: "Horizontal fissure, mid-axillary", landmark: "Crosses the 5th rib at the mid-axillary line", view: "anterior", x: 24, y: 42 },
  { id: "rl-obl-mal", group: "right-lung", order: 6, title: "Right oblique fissure, mid-axillary", landmark: "Crosses the 5th intercostal space at the mid-axillary line", view: "anterior", x: 24, y: 50 },
  { id: "rl-t10", group: "right-lung", order: 7, title: "Right posterior start", landmark: "About 1.75 cm lateral to the spinous process of T10", view: "posterior", x: 46, y: 72 },
  { id: "rl-c7", group: "right-lung", order: 8, title: "Right posterior apex level", landmark: "Level of C7, where the posterior border reaches the apex", view: "posterior", x: 46, y: 14 },
  { id: "rl-obl-t4", group: "right-lung", order: 9, title: "Right oblique fissure start", landmark: "From T4 posterior", view: "posterior", x: 44, y: 32 },
  { id: "rl-inf-scap", group: "right-lung", order: 10, title: "Right inferior border, scapula", landmark: "10th rib in line with the inferior angle of the scapula", view: "posterior", x: 28, y: 66 },
  { id: "ll-apex", group: "left-lung", order: 1, title: "Left lung apex", landmark: "2.5 cm above the medial end of the left clavicle", view: "anterior", x: 62, y: 16 },
  { id: "ll-ant-4", group: "left-lung", order: 2, title: "Left anterior border", landmark: "4th chondro-sternal junction", view: "anterior", x: 54, y: 38 },
  { id: "ll-notch", group: "left-lung", order: 3, title: "Cardiac notch", landmark: "Laterally 2.5 cm along the border of the 4th costal cartilage", view: "anterior", x: 62, y: 42 },
  { id: "ll-ant-6", group: "left-lung", order: 4, title: "Left anterior border end", landmark: "Cuts the 6th costal cartilage, where the anterior border ends", view: "anterior", x: 56, y: 54 },
  { id: "ll-inf-mal", group: "left-lung", order: 5, title: "Left inferior border, mid-axillary", landmark: "8th rib in the mid-axillary line", view: "anterior", x: 78, y: 60 },
  { id: "ll-obl-mal", group: "left-lung", order: 6, title: "Left oblique fissure, mid-axillary", landmark: "Crosses the 5th intercostal space at the mid-axillary line", view: "anterior", x: 76, y: 48 },
  { id: "ll-t10", group: "left-lung", order: 7, title: "Left posterior start", landmark: "About 1.75 cm lateral to the spinous process of T10", view: "posterior", x: 54, y: 74 },
  { id: "ll-c7", group: "left-lung", order: 8, title: "Left posterior apex level", landmark: "Level of C7, where the posterior border reaches the apex", view: "posterior", x: 54, y: 14 },
  { id: "ll-obl-t4", group: "left-lung", order: 9, title: "Left oblique fissure start", landmark: "From T4 posterior", view: "posterior", x: 56, y: 32 },
  { id: "ll-inf-scap", group: "left-lung", order: 10, title: "Left inferior border, scapula", landmark: "10th rib in line with the inferior angle of the scapula", view: "posterior", x: 72, y: 68 },
  { id: "pl-6", group: "pleura", order: 1, title: "Pleura anterior start", landmark: "Anteriorly from the 6th costal cartilage", view: "anterior", x: 46, y: 52 },
  { id: "pl-10", group: "pleura", order: 2, title: "Pleura mid-axillary", landmark: "10th rib at the mid-axillary line", view: "anterior", x: 22, y: 70 },
  { id: "pl-t12", group: "pleura", order: 3, title: "Pleura posterior", landmark: "Then transversely to T12", view: "posterior", x: 50, y: 82 },
];

export function pointsForGroup(group: MarkingGroup | "all"): MarkingPoint[] {
  const pool = group === "all" ? markingPoints : markingPoints.filter((item) => item.group === group);
  return [...pool].sort((a, b) => a.order - b.order);
}

export function trackById(id: string): MarkingTrack | undefined {
  return MARKING_TRACKS.find((item) => item.id === id);
}
