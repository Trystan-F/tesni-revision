export interface RevisionMode {
  id: string;
  title: string;
  description: string;
  path: string;
  available: boolean;
}

export const revisionModes: RevisionMode[] = [
  {
    id: "image-labelling",
    title: "Image labelling",
    description: "Name the masked landmarks on the HCT358 scans.",
    path: "/imaging",
    available: true,
  },
  {
    id: "diagrams",
    title: "Physiological diagrams",
    description: "7-minute diagram stations with study and exam views.",
    path: "/diagrams",
    available: true,
  },
  {
    id: "flashcards",
    title: "Flashcards",
    description: "Goniometry, muscle length, ligaments and palpation.",
    path: "/flashcards",
    available: true,
  },
  {
    id: "matching",
    title: "Matching",
    description: "Myotomes, reflexes, UMNL vs LMNL and Oxford grades.",
    path: "/matching",
    available: true,
  },
  {
    id: "quiz",
    title: "Multiple choice",
    description: "Official nerve-integrity quiz and topic banks.",
    path: "/quiz",
    available: true,
  },
  {
    id: "pathologies",
    title: "Pathologies",
    description: "Eight exam conditions and adaptation prompts.",
    path: "/pathologies",
    available: true,
  },
];
