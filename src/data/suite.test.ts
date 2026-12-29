import { describe, expect, it } from "vitest";
import { EXAM_SCAN_IDS, isExamScan } from "./exam";
import { flashcards } from "./practicalData";
import { physioItems } from "./physio";
import { quizQuestions } from "./quizData";
import { hasCustomPractice } from "./scanPractice";
import { scans } from "./scans";

describe("OSCE suite datasets", () => {
  it("marks the 22 examinable scans and keeps all 27", () => {
    expect(scans).toHaveLength(27);
    expect(EXAM_SCAN_IDS).toHaveLength(22);
    expect(scans.filter((scan) => isExamScan(scan.id))).toHaveLength(22);
    expect(isExamScan("hand-lateral")).toBe(false);
    expect(isExamScan("brain-mri-sagittal")).toBe(true);
    expect(EXAM_SCAN_IDS.every((id) => hasCustomPractice(id))).toBe(true);
  });

  it("includes 16 diagrams and 8 concept cards", () => {
    expect(physioItems.filter((item) => item.kind === "diagram")).toHaveLength(16);
    expect(physioItems.filter((item) => item.kind === "concept")).toHaveLength(8);
    for (const item of physioItems.filter((entry) => entry.kind === "diagram")) {
      expect(item.imagePath).toContain("diagrams/");
      expect(item.masks.length).toBeGreaterThan(0);
      expect(item.steps.length).toBeGreaterThan(2);
      expect(item.synthesis.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("covers the practical handbook counts", () => {
    expect(flashcards.filter((card) => card.category === "goniometry")).toHaveLength(21);
    expect(flashcards.filter((card) => card.category === "muscle-length").length).toBeGreaterThanOrEqual(17);
    expect(quizQuestions.filter((question) => question.official)).toHaveLength(7);
  });
});
