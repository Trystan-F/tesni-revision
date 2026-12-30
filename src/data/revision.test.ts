import { describe, expect, it } from "vitest";
import { ribY, spaceY, xFromMidline } from "./chestGeometry";
import { markingPoints, MARKING_TRACKS } from "./marking";
import { muscles, MUSCLE_REGIONS } from "./muscles";
import { muscleById } from "./muscles";
import { nerves } from "./nerves";
import { markingQuestions, muscleQuestions, nerveQuestions, skillQuestions } from "./revisionQuiz";
import { skillGuides } from "./skills";
import { markRecall } from "../lib/recall";
import { pickWeighted, practiceWeight } from "../lib/practiceStorage";

describe("new revision datasets", () => {
  it("includes every booklet muscle with the four required fields", () => {
    expect(muscles).toHaveLength(83);
    expect(new Set(muscles.map((item) => item.id)).size).toBe(83);
    for (const item of muscles) {
      expect(item.origin.length).toBeGreaterThan(2);
      expect(item.insertion.length).toBeGreaterThan(2);
      expect(item.action.length).toBeGreaterThan(2);
      expect(item.innervation.length).toBeGreaterThan(2);
    }
    expect(MUSCLE_REGIONS.filter((item) => item.id !== "all")).toHaveLength(14);
  });

  it("covers lower and upper limb nerves used in the palpation station", () => {
    expect(nerves.length).toBeGreaterThanOrEqual(10);
    expect(nerves.filter((item) => item.region === "lower-limb").length).toBeGreaterThanOrEqual(5);
    expect(nerves.filter((item) => item.region === "upper-limb").length).toBeGreaterThanOrEqual(5);
    for (const nerve of nerves) {
      expect(nerve.roots.length).toBeGreaterThan(2);
      expect(nerve.course.length).toBeGreaterThan(1);
      expect(nerve.stationPrompt).toMatch(/nerve roots/i);
    }
  });

  it("lists heart, lung and pleura marking points and ordered tracks", () => {
    expect(markingPoints).toHaveLength(28);
    expect(MARKING_TRACKS).toHaveLength(4);
    expect(MARKING_TRACKS.find((item) => item.id === "heart")?.steps[1]).toContain("3 cm left");
    expect(markingPoints.some((item) => item.landmark.includes("9 cm left"))).toBe(true);
  });

  it("places heart landmarks on the named cartilage borders, spaces and distances", () => {
    const upperLeft = markingPoints.find((item) => item.id === "h-ul");
    const upperRight = markingPoints.find((item) => item.id === "h-ur");
    const lowerRight = markingPoints.find((item) => item.id === "h-lr");
    const apex = markingPoints.find((item) => item.id === "h-apex");
    expect(upperLeft?.x).toBe(xFromMidline("anterior", "left", 3));
    expect(upperRight?.x).toBe(xFromMidline("anterior", "right", 3));
    expect(Math.abs((upperLeft?.x ?? 0) - 200)).toBe(Math.abs((upperRight?.x ?? 0) - 200));
    expect(upperLeft?.y).toBe(ribY("anterior", 2, 3, "lower"));
    expect(lowerRight?.y).toBe(ribY("anterior", 6, 3, "lower"));
    expect((lowerRight?.y ?? 0) - (upperLeft?.y ?? 0)).toBeLessThan(5 * 28);
    expect(apex?.y).toBe(spaceY("anterior", 5, 9));
    expect(apex?.y).toBeGreaterThan(ribY("anterior", 5, 9));
    expect(apex?.y).toBeLessThan(ribY("anterior", 6, 9));
    expect(apex?.x).toBeGreaterThan(200);
  });

  it("uses course-note innervation and keeps radial nerve off PIN questions", () => {
    expect(muscleById("ecrb")?.innervation).toBe("Posterior interosseous nerve");
    expect(muscleById("fpl")?.innervation).toBe("Anterior interosseous nerve");
    expect(muscleById("fdp")?.innervation).toContain("Anterior interosseous nerve");
    expect(muscleById("brachialis")?.innervation).toContain("Musculocutaneous");
    expect(muscleById("ecrl")?.innervation).toBe("Radial nerve");
    const pinQuestion = muscleQuestions.find((item) => item.id === "mq-ecrb-nerve");
    expect(pinQuestion?.options).toContain("Posterior interosseous nerve");
    expect(pinQuestion?.options).not.toContain("Radial nerve");
    const ainQuestion = muscleQuestions.find((item) => item.id === "mq-fpl-nerve");
    expect(ainQuestion?.options).not.toContain("Median nerve");
  });

  it("builds mini quizzes for muscles, marking, nerves and skills", () => {
    expect(muscleQuestions.length).toBe(308);
    expect(markingQuestions.length).toBe(46);
    expect(nerveQuestions.length).toBe(30);
    expect(skillQuestions.length).toBe(10);
    expect(skillGuides).toHaveLength(2);
    for (const question of [...muscleQuestions, ...markingQuestions, ...nerveQuestions, ...skillQuestions]) {
      expect(question.options.length).toBeGreaterThanOrEqual(3);
      expect(question.answers.every((index) => index >= 0 && index < question.options.length)).toBe(true);
    }
  });
});

describe("typed recall and weighting", () => {
  it("accepts partial anatomical wording and aliases", () => {
    expect(markRecall("greater tubercle of humerus", "Greater tubercle of humerus")).toBe("exact");
    expect(markRecall("greater tubercle", "Greater tubercle of humerus")).toBe("close");
    expect(markRecall("L4 L5 S1 S2 S3", "L4, L5, S1, S2, S3", ["L4,5,S1,2,3"])).not.toBe("wrong");
    expect(markRecall("femur", "Greater tubercle of humerus")).toBe("wrong");
    expect(markRecall("PIN", "Posterior interosseous nerve", ["PIN", "posterior interosseous"])).toBe("exact");
    expect(markRecall("AIN", "Anterior interosseous nerve", ["AIN", "anterior interosseous"])).toBe("exact");
  });

  it("weights unseen and missed items above mastered ones", () => {
    expect(practiceWeight(undefined)).toBeGreaterThan(
      practiceWeight({ attempts: 4, correct: 4, streak: 3, lastSeen: Date.now() }),
    );
    const picked = pickWeighted(
      [{ id: "a" }, { id: "b" }],
      (item) => item.id,
      {
        a: { attempts: 5, correct: 5, streak: 4, lastSeen: Date.now() },
        b: { attempts: 3, correct: 0, streak: 0, lastSeen: Date.now() },
      },
      () => 0.99,
    );
    expect(picked?.id).toBe("b");
  });
});
