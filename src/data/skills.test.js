import { describe, expect, it } from "vitest";
import { skillCategories } from "./skills";

describe("skills data", () => {
  const all = skillCategories.flatMap((c) => c.skills);

  it("stays short, between 10 and 12 skills", () => {
    expect(all.length).toBeGreaterThanOrEqual(10);
    expect(all.length).toBeLessThanOrEqual(12);
  });

  it("has no duplicates", () => {
    expect(new Set(all).size).toBe(all.length);
  });
});
