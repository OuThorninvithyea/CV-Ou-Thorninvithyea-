import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Experience from "./Experience";

describe("Experience", () => {
  it("links the OTRES entry to the internship certificate in a new tab", () => {
    render(<Experience />);
    const link = screen.getByRole("link", { name: /internship certificate/i });
    expect(link).toHaveAttribute(
      "href",
      "https://drive.google.com/file/d/1ktqc4nV565BGD3Ts31VcV9Ap_5ck0HwM/view",
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });
});
