import type { Scan, StatsMap } from "../data/types";
import { emptyStat, statKey } from "./storage";

export interface DrillTarget {
  scan: Scan;
  labelId: string;
}

export function labelWeight(stats: StatsMap, scanId: string, labelId: string, now = Date.now()): number {
  const stat = stats[statKey(scanId, labelId)] ?? emptyStat();
  let weight = 1;
  if (stat.attempts === 0) weight += 5;
  weight += Math.max(0, 3 - stat.streak) * 1.4;
  if (stat.attempts > 0) {
    const missRate = 1 - stat.correct / stat.attempts;
    weight += missRate * 4;
  }
  if (stat.lastSeen) {
    const hours = (now - stat.lastSeen) / 36e5;
    weight += Math.min(3, hours / 6);
  } else {
    weight += 2;
  }
  return weight;
}

export function pickDrillTarget(
  scans: Scan[],
  stats: StatsMap,
  random: () => number = Math.random,
): DrillTarget | null {
  const pool: { scan: Scan; labelId: string; weight: number }[] = [];
  for (const scan of scans) {
    for (const label of scan.labels) {
      pool.push({
        scan,
        labelId: label.id,
        weight: labelWeight(stats, scan.id, label.id),
      });
    }
  }
  if (!pool.length) return null;
  const total = pool.reduce((sum, item) => sum + item.weight, 0);
  let ticket = random() * total;
  for (const item of pool) {
    ticket -= item.weight;
    if (ticket <= 0) return { scan: item.scan, labelId: item.labelId };
  }
  const last = pool[pool.length - 1];
  return { scan: last.scan, labelId: last.labelId };
}
