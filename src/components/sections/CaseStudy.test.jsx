import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CaseStudy from "./CaseStudy";
import Projects from "./Projects";
import { caseStudies } from "../../data/caseStudies";

describe("CaseStudy", () => {
  it("renders every section and highlights unresolved markers", () => {
    render(<CaseStudy study={caseStudies.kaifinn} onClose={() => {}} />);
    expect(screen.getByRole("dialog", { name: "Kaifinn" })).toBeInTheDocument();
    ["Problem", "My role", "Stack", "Architecture", "Challenges and trade-offs", "Results", "Links"].forEach(
      (h) => expect(screen.getByText(h)).toBeInTheDocument(),
    );
    expect(screen.getByRole("img", { name: /architecture/i })).toBeInTheDocument();
    expect(screen.getAllByTestId("confirm-marker").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /live site/i })).toHaveAttribute(
      "href",
      "https://kaifinn.com",
    );
  });

  it("closes on Escape", async () => {
    const onClose = vi.fn();
    render(<CaseStudy study={caseStudies.kaifinn} onClose={onClose} />);
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalled();
  });
});

describe("Projects case study button", () => {
  it("opens and closes the Kaifinn case study", async () => {
    window.location.hash = "";
    render(<Projects />);
    await userEvent.click(screen.getByRole("button", { name: /case study/i }));
    expect(screen.getByRole("dialog", { name: "Kaifinn" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /close case study/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
