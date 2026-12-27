export type SectionId = "lower-limb" | "upper-limb" | "trunk" | "brain";

export type Modality = "X-ray" | "MRI" | "CT";

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ScanLabel {
  id: string;
  answer: string;
  aliases: string[];
  note?: string;
  boxes: Box[];
  markers?: Box[];
}

export interface Scan {
  id: string;
  section: SectionId;
  modality: Modality;
  view: string;
  title: string;
  imagePath: string;
  width: number;
  height: number;
  labels: ScanLabel[];
}

export interface LabelStat {
  attempts: number;
  correct: number;
  streak: number;
  lastSeen: number;
}

export type StatsMap = Record<string, LabelStat>;

export const SECTIONS: { id: SectionId; title: string; blurb: string }[] = [
  { id: "lower-limb", title: "Lower limb", blurb: "Foot, ankle, knee and hip" },
  { id: "upper-limb", title: "Upper limb", blurb: "Shoulder, elbow, wrist and hand" },
  { id: "trunk", title: "Trunk", blurb: "Spine and chest" },
  { id: "brain", title: "Brain", blurb: "MRI and CT" },
];
