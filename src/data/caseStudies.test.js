import { describe, expect, it } from "vitest";
import { caseStudies } from "./caseStudies";
import { projects } from "./projects";

const flatten = (v) =>
  typeof v === "string"
    ? [v]
    : Array.isArray(v)
      ? v.flatMap(flatten)
      : v && typeof v === "object"
        ? Object.values(v).flatMap(flatten)
        : [];

describe("case studies", () => {
  const study = caseStudies.kaifinn;
  const text = flatten(study).join("\n");

  it("has every section of the agreed format", () => {
    expect(study.title).toBeTruthy();
    expect(study.oneLiner).toBeTruthy();
    expect(study.role).toBeTruthy();
    expect(study.dates).toBeTruthy();
    expect(study.problem).toBeTruthy();
    expect(study.stack.length).toBeGreaterThan(0);
    expect(study.architecture.caption).toBeTruthy();
    expect(study.challenges.length).toBeGreaterThanOrEqual(2);
    expect(study.challenges.length).toBeLessThanOrEqual(3);
    study.challenges.forEach((c) => {
      expect(c.decision).toBeTruthy();
      expect(c.tradeoff).toBeTruthy();
      expect(c.result).toBeTruthy();
    });
    expect(study.results.length).toBeGreaterThan(0);
    expect(study.links.live).toBe("https://kaifinn.com");
  });

  it("never exposes private repo links, internal hosts, IPs or secrets", () => {
    expect(text).not.toMatch(/github\.com\/[^\s]*kaifinn-web/i);
    expect(text).not.toMatch(/kaifin\.me/i);
    expect(text).not.toMatch(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/);
    expect(text).not.toMatch(/sentry_key|dsn=|ingest\.|token|password/i);
  });

  it("is linked from a project card that exists", () => {
    const card = projects.find((p) => p.caseStudy === "kaifinn");
    expect(card).toBeDefined();
    expect(card.github).toBeUndefined();
  });
});
