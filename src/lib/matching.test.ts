import { describe, expect, it } from "vitest";
import { hintFor, matchAnswer, normalizeAnswer } from "./matching";

describe("answer matching", () => {
  it("normalises ordinals and punctuation", () => {
    expect(normalizeAnswer("5th Metatarsal")).toBe("5 metatarsal");
    expect(normalizeAnswer("fifth metatarsal")).toBe("5 metatarsal");
    expect(normalizeAnswer("Cuneiforms – medial")).toBe("cuneiforms medial");
  });

  it("accepts source spellings and aliases", () => {
    expect(matchAnswer("interphalageal joint", "Interphalangeal joint", ["interphalageal joint", "IP joint"]).kind).toBe("exact");
    expect(matchAnswer("IP joint", "Interphalangeal joint", ["IP joint"]).kind).toBe("exact");
    expect(matchAnswer("calcaneus", "Calcaneum", ["calcaneus"]).kind).toBe("exact");
    expect(matchAnswer("trochlea", "Trochlear", ["trochlea"]).kind).toBe("exact");
    expect(matchAnswer("lesser trochanter", "Lesser tuberosity", ["lesser trochanter"]).kind).toBe("exact");
    expect(matchAnswer("MCP joint", "Metacarpophalangeal joint", ["MCP joint"]).kind).toBe("exact");
  });

  it("accepts a close typo and reports the exact term", () => {
    const result = matchAnswer("naviculr", "Navicular");
    expect(result.kind).toBe("close");
    expect(result.exactTerm).toBe("Navicular");
  });

  it("rejects an unrelated answer", () => {
    expect(matchAnswer("femur", "Navicular").kind).toBe("wrong");
  });

  it("builds a progressive hint", () => {
    expect(hintFor("Tibial plateau", 1)).toBe("T····· p······");
  });
});
