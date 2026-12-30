export const EXAM_SCAN_IDS = [
  "foot-ap",
  "foot-lateral",
  "ankle-lateral",
  "ankle-ap",
  "knee-ap",
  "knee-lateral",
  "hip-ap",
  "hip-lateral",
  "shoulder-ap",
  "shoulder-y",
  "elbow-lateral",
  "elbow-ap",
  "wrist-ap",
  "wrist-lateral",
  "hand-ap",
  "cervical-lateral",
  "cervical-ap",
  "thoracic-ap",
  "lumbar-ap",
  "chest-pa",
  "brain-mri-sagittal",
  "brain-mri-coronal",
] as const;

export const EXAM_SCAN_SET = new Set<string>(EXAM_SCAN_IDS);

export function isExamScan(id: string): boolean {
  return EXAM_SCAN_SET.has(id);
}

export interface StationInfo {
  id: string;
  kind: "theory" | "practical" | "synthesis";
  title: string;
  weighting: string;
  blurb: string;
  path: string;
}

export const STATIONS: StationInfo[] = [
  {
    id: "imaging",
    kind: "theory",
    title: "Theory 1 · Radiographic imaging",
    weighting: "30% of theory",
    blurb: "Name the modality, view and masked landmarks, then rehearse structure–function and pathology.",
    path: "/imaging",
  },
  {
    id: "diagrams",
    kind: "theory",
    title: "Theory 3 · Physiological diagrams",
    weighting: "35% of theory",
    blurb: "7-minute station. The examiner names the process; you define it, walk the diagram, then synthesise pathology or ageing.",
    path: "/diagrams",
  },
  {
    id: "palpation",
    kind: "practical",
    title: "Practical 1 · Palpation & anatomy",
    weighting: "30% of practical",
    blurb: "Ligaments, bony landmarks, joint lines, muscle origins and insertions, nerve roots and courses, heart and lung surface markings.",
    path: "/palpation",
  },
  {
    id: "assessment",
    kind: "practical",
    title: "Practical 2 · Assessment skills",
    weighting: "40% of practical",
    blurb: "Goniometry, muscle length, Oxford grades, chest auscultation, breathing pattern and the official quiz.",
    path: "/assessment",
  },
  {
    id: "pathology",
    kind: "synthesis",
    title: "Pathologies & adaptation",
    weighting: "Theory phase 3 · Practical 3",
    blurb: "The eight exam pathologies, with adaptation prompts on findings and functional impact.",
    path: "/pathologies",
  },
];
