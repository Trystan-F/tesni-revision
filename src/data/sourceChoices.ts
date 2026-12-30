/**
 * Switchable source facts.
 * Tesni is still choosing between sheets, so change only these constants
 * when the preferred source is decided. The rest of the app reads them.
 */
export type FissureSource = "marking-sheet" | "workbook";
export type ForearmNerveSource = "booklet" | "course-notes";

/** Current choice: dedicated heart and lung marking sheet. */
export const FISSURE_SOURCE: FissureSource = "marking-sheet";

/** Current choice: course nerve notes. */
export const FOREARM_NERVE_SOURCE: ForearmNerveSource = "course-notes";

export const FISSURE_FACTS = {
  "marking-sheet": {
    oblique:
      "From T4 posterior, moves down and lateral, crosses the 5th intercostal space at the mid-axillary line and continues along the contour of the 6th rib.",
    horizontal:
      "From the costal cartilage of the 4th rib, crosses the 5th rib at the mid-axillary line to join the oblique fissure.",
    obliqueStart: "From T4 posterior",
    obliqueMal: "Crosses the 5th intercostal space at the mid-axillary line",
    horizontalAnterior: "Costal cartilage of the 4th rib",
    horizontalMal: "Crosses the 5th rib at the mid-axillary line",
  },
  workbook: {
    oblique:
      "From a point 2 cm lateral to the spine of T3, crossing the mid-axillary line at the 5th rib, to the inferior border of the lung at the costal cartilage of the 6th rib, 7 cm from the midline.",
    horizontal:
      "From the 5th rib in the mid-axillary line to the 4th costal cartilage and on to the midline of the sternum. It essentially runs along the lower border of the 4th rib.",
    obliqueStart: "2 cm lateral to the spine of T3",
    obliqueMal: "Crosses the mid-axillary line at the 5th rib",
    horizontalAnterior: "4th costal cartilage, along the lower border of the 4th rib",
    horizontalMal: "5th rib in the mid-axillary line",
  },
} as const;

export const FOREARM_INNERVATION = {
  booklet: {
    ecrb: "Radial nerve",
    ecu: "Radial nerve",
    ed: "Radial nerve",
    ei: "Radial nerve",
    edm: "Radial nerve",
    epl: "Radial nerve",
    epb: "Radial nerve",
    apl: "Radial nerve",
    fpl: "Median nerve",
    fdp: "Median and ulnar nerves",
  },
  "course-notes": {
    ecrb: "Posterior interosseous nerve",
    ecu: "Posterior interosseous nerve",
    ed: "Posterior interosseous nerve",
    ei: "Posterior interosseous nerve",
    edm: "Posterior interosseous nerve",
    epl: "Posterior interosseous nerve",
    epb: "Posterior interosseous nerve",
    apl: "Posterior interosseous nerve",
    fpl: "Anterior interosseous nerve",
    fdp: "Anterior interosseous nerve (lateral half) and ulnar nerve (medial part)",
  },
} as const;

export function fissureFacts() {
  return FISSURE_FACTS[FISSURE_SOURCE];
}

export function forearmInnervation(id: keyof (typeof FOREARM_INNERVATION)["booklet"]): string {
  return FOREARM_INNERVATION[FOREARM_NERVE_SOURCE][id];
}
