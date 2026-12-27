import raw from "./scans.json";
import { assetUrl } from "../lib/assets";
import type { Scan } from "./types";

export const scans = (raw as Scan[]).map((scan) => ({
  ...scan,
  imagePath: assetUrl(scan.imagePath),
}));

export function scanById(id: string): Scan | undefined {
  return scans.find((scan) => scan.id === id);
}

export function scansInSection(section: string | null): Scan[] {
  if (!section || section === "all") return scans;
  return scans.filter((scan) => scan.section === section);
}
