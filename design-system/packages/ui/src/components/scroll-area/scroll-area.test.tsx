import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScrollArea } from "./scroll-area";
import { scrollBarClasses } from "./scroll-area.styles";

describe("ScrollArea", () => {
  it("renderiza a área com rolagem vertical por padrão", () => {
    const { container } = render(
      <ScrollArea>
        <div data-slot="scroll-area-content">Conteúdo</div>
      </ScrollArea>,
    );

    const viewport = container.querySelector("[data-radix-scroll-area-viewport]");

    expect(viewport).toBeInTheDocument();
    expect(viewport).toHaveStyle("overflow-y: scroll");
    expect(viewport).toHaveStyle("overflow-x: hidden");
  });

  it("traz borda e raio `radius/md` por padrão na raiz", () => {
    const { container } = render(
      <ScrollArea className="h-40 w-40">
        <div data-slot="scroll-area-content">Conteúdo</div>
      </ScrollArea>,
    );

    const root = container.querySelector("[data-slot=scroll-area]");

    expect(root).toHaveClass("rounded-md", "border");
    expect(root).toHaveClass("h-40", "w-40");
  });

  it("deixa o `className` trocar o raio e tirar a borda", () => {
    const { container } = render(
      <ScrollArea className="rounded-lg border-0">
        <div data-slot="scroll-area-content">Conteúdo</div>
      </ScrollArea>,
    );

    const root = container.querySelector("[data-slot=scroll-area]");

    expect(root).toHaveClass("rounded-lg", "border-0");
    expect(root).not.toHaveClass("rounded-md");
    expect(root).not.toHaveClass("border");
  });

  it("monta a barra horizontal quando `horizontal` é true", () => {
    const { container } = render(
      <ScrollArea horizontal>
        <div data-slot="scroll-area-content" style={{ width: 600 }}>
          Conteúdo largo
        </div>
      </ScrollArea>,
    );

    const viewport = container.querySelector("[data-radix-scroll-area-viewport]");

    expect(viewport).toBeInTheDocument();
    expect(viewport).toHaveStyle("overflow-x: scroll");
  });

  describe("nome da região rolável", () => {
    it("sem nome, a viewport não recebe role nem aria-label", () => {
      const { container } = render(
        <ScrollArea>
          <div data-slot="scroll-area-content">Conteúdo</div>
        </ScrollArea>,
      );

      const viewport = container.querySelector("[data-radix-scroll-area-viewport]");

      expect(viewport).not.toHaveAttribute("role");
      expect(viewport).not.toHaveAttribute("aria-label");
      expect(screen.queryByRole("region")).not.toBeInTheDocument();
    });

    it("com aria-label, o nome e o role ficam na viewport e não na raiz", () => {
      const { container } = render(
        <ScrollArea aria-label="Versões publicadas">
          <div data-slot="scroll-area-content">Conteúdo</div>
        </ScrollArea>,
      );

      const viewport = container.querySelector("[data-radix-scroll-area-viewport]");
      const root = container.querySelector("[data-slot=scroll-area]");

      expect(screen.getByRole("region", { name: "Versões publicadas" })).toBe(viewport);
      expect(root).not.toHaveAttribute("aria-label");
    });

    it("com aria-labelledby, a viewport é nomeada pelo elemento indicado", () => {
      const { container } = render(
        <>
          <h2 id="titulo-versoes">Versões</h2>
          <ScrollArea aria-labelledby="titulo-versoes">
            <div data-slot="scroll-area-content">Conteúdo</div>
          </ScrollArea>
        </>,
      );

      const viewport = container.querySelector("[data-radix-scroll-area-viewport]");

      expect(screen.getByRole("region", { name: "Versões" })).toBe(viewport);
    });
  });

  describe("barra de rolagem", () => {
    it("tem 10px de espessura com 2px de padding, o que deixa o polegar com 6px", () => {
      const vertical = scrollBarClasses({ orientation: "vertical" });
      const horizontal = scrollBarClasses({ orientation: "horizontal" });

      expect(vertical).toContain("w-2.5");
      expect(vertical).toContain("p-[2px]");
      expect(horizontal).toContain("h-2.5");
      expect(horizontal).toContain("p-[2px]");
    });

    it("não usa borda transparente na barra, que tiraria 1px do polegar", () => {
      expect(scrollBarClasses({ orientation: "vertical" })).not.toContain("border-l");
      expect(scrollBarClasses({ orientation: "horizontal" })).not.toContain("border-t");
    });
  });
});
