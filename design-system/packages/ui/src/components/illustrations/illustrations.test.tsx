import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import * as illustrations from "./index";

const components = Object.entries(illustrations).filter(([name]) => name.endsWith("Illustration"));

describe("Ilustrações", () => {
  it("exporta as 9 ilustrações Sandy", () => {
    expect(components).toHaveLength(9);
  });

  it.each(components)("%s: svg de 200 × 200, decorativa por padrão", (_name, Illustration) => {
    const { container } = render(<Illustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "200");
    expect(svg).toHaveAttribute("height", "200");
    expect(svg).toHaveAttribute("viewBox", "0 0 200 200");
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("com aria-label deixa de ser decorativa", () => {
    const { container } = render(<illustrations.CooperationIllustration aria-label="Equipe trabalhando junta" role="img" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toHaveAttribute("aria-hidden");
    expect(svg).toHaveAttribute("aria-label", "Equipe trabalhando junta");
  });

  it("aceita className e tamanho", () => {
    const { container } = render(<illustrations.CooperationIllustration className="size-full" width={120} height={120} />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("size-full");
    expect(svg).toHaveAttribute("width", "120");
  });
});
