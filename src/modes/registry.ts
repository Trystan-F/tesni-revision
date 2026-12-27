export interface RevisionMode {
  id: string;
  title: string;
  description: string;
  path: string;
  available: boolean;
}

/** Add a mode here, then give it a route in App.tsx. */
export const revisionModes: RevisionMode[] = [
  {
    id: "image-labelling",
    title: "Image labelling",
    description: "Name the masked landmarks on the HCT358 scans.",
    path: "/",
    available: true,
  },
  {
    id: "flashcards",
    title: "Flashcards",
    description: "Coming later.",
    path: "/flashcards",
    available: false,
  },
  {
    id: "multiple-choice",
    title: "Multiple choice",
    description: "Coming later.",
    path: "/multiple-choice",
    available: false,
  },
  {
    id: "case-studies",
    title: "Case studies",
    description: "Coming later.",
    path: "/case-studies",
    available: false,
  },
];
