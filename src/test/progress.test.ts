import { describe, expect, it } from "vitest";
import {
  checkSentence,
  dayKey,
  isStageUnlocked,
  levelInfo,
  nextStreak,
  xpForAnswer,
} from "@/lib/progress";

const meaning =
  "Patience that keeps going. You put up with annoyance or unfair treatment for a long time without exploding.";

describe("Meaningful participation before progression", () => {
  it("keeps stage 2 locked until stage 1 is complete", () => {
    expect(isStageUnlocked([], 1)).toBe(true);
    expect(isStageUnlocked([], 2)).toBe(false);
    expect(isStageUnlocked([1], 2)).toBe(true);
    expect(isStageUnlocked([1], 3)).toBe(false);
  });
  it("demo open-all doesn't require any completions", () => {
    expect(isStageUnlocked([], 9, true)).toBe(true);
    expect(isStageUnlocked([], 9, false)).toBe(false);
  });
});

describe("Reward improvement, never penalize mistakes", () => {
  it("still awards full base XP after wrong tries, never subtracts", () => {
    expect(xpForAnswer(12, 1)).toBe(12);
    expect(xpForAnswer(12, 8)).toBe(12);
    expect(xpForAnswer(12, 0)).toBeGreaterThan(12);
  });
  it("the first earned 100 XP advances the student to level 2", () => {
    expect(levelInfo(99).level).toBe(1);
    expect(levelInfo(100)).toMatchObject({ level: 2, title: "Explorer", into: 0, nextAt: 250 });
  });
});

describe("Daily learning streak", () => {
  it("adds a day only on the next day, not for repeat work on the same day", () => {
    expect(nextStreak("2026-12-18", "2026-12-18", 3)).toBe(3);
    expect(nextStreak("2026-12-18", "2026-12-19", 3)).toBe(4);
    expect(nextStreak("2026-12-18", "2026-12-21", 3)).toBe(1);
    expect(nextStreak(null, "2026-12-18", 0)).toBe(1);
    expect(dayKey(new Date(2026, 11, 18))).toBe("2026-12-18");
  });
});

describe("Original sentences must show a situation, not just contain a word", () => {
  it("accepts a detailed sentence showing longsuffering in a real situation", () => {
    expect(
      checkSentence(
        "Longsuffering",
        [],
        meaning,
        "Even though my little brother interrupted me every evening, I showed longsuffering by answering patiently.",
      ).ok,
    ).toBe(true);
  });
  it("rejects a random bare insertion of the word", () => {
    const r = checkSentence("Longsuffering", [], meaning, "I like longsuffering very much.");
    expect(r.ok).toBe(false);
    expect(r.issues.join(" ")).toContain("who is involved");
  });
  it("rejects a dictionary definition instead of an original sentence", () => {
    const r = checkSentence(
      "Longsuffering",
      [],
      meaning,
      "Longsuffering means being patient when people annoy you for a long time.",
    );
    expect(r.ok).toBe(false);
    expect(r.issues.join(" ")).toContain("Don't define the word");
  });
  it("catches a misspelled vocabulary word and allows a revision", () => {
    const bad = "I showed longsuferring when my brother kept interrupting my homework every night.";
    const good = bad.replace("longsuferring", "longsuffering");
    expect(checkSentence("Longsuffering", [], meaning, bad).spelling).toContain("longsuffering");
    expect(checkSentence("Longsuffering", [], meaning, good).ok).toBe(true);
  });
  it("doesn't accept a sentence without the assigned word", () => {
    expect(
      checkSentence(
        "Temperance",
        [],
        "Self-control over impulses",
        "I did my homework when my brother interrupted me again.",
      ).ok,
    ).toBe(false);
  });
});
