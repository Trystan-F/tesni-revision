import raw from "./scans.json";
import { assetUrl } from "../lib/assets";
import { isExamScan } from "./exam";
import type { Scan } from "./types";

export const scans = (raw as Scan[]).map((scan) => ({
  ...scan,
  imagePath: assetUrl(scan.imagePath),
}));

export function scanById(id: string): Scan | undefined {
  return scans.find((scan) => scan.id === id);
}

export function scansInSection(section: string | null, examOnly = false): Scan[] {
  const pool = examOnly ? scans.filter((scan) => isExamScan(scan.id)) : scans;
  if (!section || section === "all") return pool;
  return pool.filter((scan) => scan.section === section);
}
