import { beforeEach, describe, expect, it } from "vitest";
import {
  clearRevealedIds,
  creditOverride,
  firstUnrevealedIndex,
  isMastered,
  loadRevealedIds,
  loadStats,
  masteryPercent,
  recordAttempt,
  restoreRevealedSet,
  saveRevealedIds,
  statKey,
} from "./storage";

const SCAN = "brain-mri-axial";
const OTHER = "foot-ap";
const LABELS = ["frontal-lobe", "parietal-lobe", "primary-motor-cortex"];

beforeEach(() => {
  localStorage.clear();
});

describe("stats persistence", () => {
  it("restores mastery stats after a simulated reload", () => {
    let stats = recordAttempt({}, SCAN, "frontal-lobe", true);
    stats = recordAttempt(stats, SCAN, "frontal-lobe", true);
    stats = creditOverride(stats, SCAN, "parietal-lobe");

    const restored = loadStats();
    expect(restored[statKey(SCAN, "frontal-lobe")]).toMatchObject({
      attempts: 2,
      correct: 2,
      streak: 2,
    });
    expect(isMastered(restored[statKey(SCAN, "frontal-lobe")])).toBe(true);
    expect(restored[statKey(SCAN, "parietal-lobe")]?.correct).toBe(1);
    expect(masteryPercent(restored, SCAN, LABELS)).toBe(33);
  });

  it("keeps drill and study attempts in the same persisted stats map", () => {
    recordAttempt({}, SCAN, "frontal-lobe", false);
    const afterReload = loadStats();
    const continued = recordAttempt(afterReload, SCAN, "frontal-lobe", true);
    expect(loadStats()[statKey(SCAN, "frontal-lobe")]).toMatchObject({
      attempts: 2,
      correct: 1,
      streak: 1,
    });
    expect(continued[statKey(SCAN, "frontal-lobe")]?.attempts).toBe(2);
  });
});

describe("scan progress persistence", () => {
  it("restores completed labels after a simulated reload", () => {
    saveRevealedIds(SCAN, ["frontal-lobe", "parietal-lobe"]);

    const restored = restoreRevealedSet(SCAN, LABELS);
    expect([...restored]).toEqual(["frontal-lobe", "parietal-lobe"]);
    expect(firstUnrevealedIndex(LABELS, restored)).toBe(2);
  });

  it("ignores stored ids that are no longer on the scan", () => {
    saveRevealedIds(SCAN, ["frontal-lobe", "removed-label"]);
    expect([...restoreRevealedSet(SCAN, LABELS)]).toEqual(["frontal-lobe"]);
  });

  it("keeps each scan's completed labels independent", () => {
    saveRevealedIds(SCAN, ["frontal-lobe"]);
    saveRevealedIds(OTHER, ["distal-phalanges"]);

    expect(loadRevealedIds(SCAN)).toEqual(["frontal-lobe"]);
    expect(loadRevealedIds(OTHER)).toEqual(["distal-phalanges"]);
  });

  it("clears only the reset scan and leaves mastery stats in place", () => {
    saveRevealedIds(SCAN, ["frontal-lobe", "parietal-lobe"]);
    saveRevealedIds(OTHER, ["distal-phalanges"]);
    recordAttempt({}, SCAN, "frontal-lobe", true);

    clearRevealedIds(SCAN);

    expect(loadRevealedIds(SCAN)).toEqual([]);
    expect(restoreRevealedSet(SCAN, LABELS).size).toBe(0);
    expect(loadRevealedIds(OTHER)).toEqual(["distal-phalanges"]);
    expect(loadStats()[statKey(SCAN, "frontal-lobe")]?.correct).toBe(1);
  });

  it("does not treat a fresh empty session as saved progress", () => {
    expect(loadRevealedIds(SCAN)).toEqual([]);
    expect(restoreRevealedSet(SCAN, LABELS).size).toBe(0);
    expect(localStorage.getItem("hct358-imaging-progress-v1")).toBeNull();
  });
});
