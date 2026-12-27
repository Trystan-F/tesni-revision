import { describe, expect, it } from "vitest";
import { scans } from "./scans";

describe("scan dataset", () => {
  it("contains all 27 source scans", () => {
    expect(scans).toHaveLength(27);
    expect(scans.map((scan) => scan.imagePath)).toEqual(
      Array.from(
        { length: 27 },
        (_, index) => `${import.meta.env.BASE_URL}scans/image${index + 2}.png`,
      ),
    );
  });

  it("keeps every label box inside the image", () => {
    for (const scan of scans) {
      expect(scan.labels.length).toBeGreaterThan(0);
      for (const label of scan.labels) {
        expect(label.answer.length).toBeGreaterThan(0);
        expect(label.boxes.length).toBeGreaterThan(0);
        for (const box of label.boxes) {
          expect(box.x).toBeGreaterThanOrEqual(0);
          expect(box.y).toBeGreaterThanOrEqual(0);
          expect(box.x + box.width).toBeLessThanOrEqual(100.01);
          expect(box.y + box.height).toBeLessThanOrEqual(100.01);
        }
      }
    }
  });

  it("records the required source quirks", () => {
    const foot = scans.find((scan) => scan.id === "foot-ap")!;
    const ip = foot.labels.find((label) => label.answer === "Interphalangeal joint")!;
    expect(ip.aliases.map((alias) => alias.toLowerCase())).toEqual(
      expect.arrayContaining(["interphalageal joint", "ip joint"]),
    );

    const hip = scans.find((scan) => scan.id === "hip-lateral")!;
    const lesser = hip.labels.find((label) => label.id.includes("lesser"))!;
    expect(lesser.aliases.map((alias) => alias.toLowerCase())).toEqual(
      expect.arrayContaining(["lesser trochanter", "lesser tuberosity"]),
    );
    expect(lesser.note).toBeTruthy();

    const ct = scans.find((scan) => scan.id === "brain-ct-sagittal")!;
    expect(ct.labels.filter((label) => label.answer === "Cerebrum").length).toBeGreaterThanOrEqual(1);
  });
});
