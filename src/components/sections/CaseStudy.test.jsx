import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CaseStudy from "./CaseStudy";
import Projects from "./Projects";
import { caseStudies } from "../../data/caseStudies";

describe("CaseStudy", () => {
  it("renders every section and shows no unresolved [CONFIRM] markers", () => {
    render(<CaseStudy study={caseStudies.kaifinn} onClose={() => {}} />);
    expect(screen.getByRole("dialog", { name: "Kaifinn" })).toBeInTheDocument();
    [
      "Problem",
      "My role",
      "Stack",
      "Features",
      "Architecture",
      "Challenges and trade-offs",
      "Results",
      "Links",
    ].forEach((h) => expect(screen.getByText(h)).toBeInTheDocument());
    expect(
      screen.getByRole("img", { name: /architecture/i }),
    ).toBeInTheDocument();
    expect(screen.queryAllByTestId("confirm-marker")).toHaveLength(0);
    expect(screen.getByRole("dialog").textContent).not.toMatch(/CONFIRM/);
    expect(screen.getByRole("link", { name: /live site/i })).toHaveAttribute(
      "href",
      "https://kaifinn.com",
    );
  });

  it("links the title to the live site in a new tab", () => {
    render(<CaseStudy study={caseStudies.kaifinn} onClose={() => {}} />);
    const link = screen.getByRole("link", { name: "Kaifinn" });
    expect(link).toHaveAttribute("href", "https://kaifinn.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("steps through the feature screenshots", async () => {
    render(<CaseStudy study={caseStudies.kaifinn} onClose={() => {}} />);
    const total = caseStudies.kaifinn.features.length;
    expect(screen.getByText(`1 / ${total}`)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Next feature" }));
    expect(screen.getByText(`2 / ${total}`)).toBeInTheDocument();
    await userEvent.click(
      screen.getByRole("button", { name: "Previous feature" }),
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Previous feature" }),
    );
    expect(screen.getByText(`${total} / ${total}`)).toBeInTheDocument();
  });

  it("closes on Escape", async () => {
    const onClose = vi.fn();
    render(<CaseStudy study={caseStudies.kaifinn} onClose={onClose} />);
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalled();
  });
});

describe("Projects case study button", () => {
  it("links the Kaifinn card title to kaifinn.com in a new tab", () => {
    window.location.hash = "";
    render(<Projects />);
    const link = screen.getByRole("link", { name: "Kaifinn" });
    expect(link).toHaveAttribute("href", "https://kaifinn.com");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("opens and closes the Kaifinn case study", async () => {
    window.location.hash = "";
    render(<Projects />);
    await userEvent.click(screen.getByRole("button", { name: /case study/i }));
    expect(screen.getByRole("dialog", { name: "Kaifinn" })).toBeInTheDocument();
    await userEvent.click(
      screen.getByRole("button", { name: /close case study/i }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
