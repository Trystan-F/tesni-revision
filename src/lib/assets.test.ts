import { describe, expect, it } from "vitest";
import { assetUrl } from "./assets";

describe("assetUrl", () => {
  it("prefixes public files with the Vite base URL", () => {
    expect(assetUrl("/scans/image2.png")).toBe(`${import.meta.env.BASE_URL}scans/image2.png`);
    expect(assetUrl("scans/image28.png")).toBe(`${import.meta.env.BASE_URL}scans/image28.png`);
  });
});
