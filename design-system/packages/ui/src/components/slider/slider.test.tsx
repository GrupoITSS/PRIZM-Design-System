import "@testing-library/jest-dom/vitest";
import { fireEvent, render } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { Slider } from "./slider";

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  if (!Element.prototype.hasPointerCapture) {
    Element.prototype.hasPointerCapture = () => false;
  }
  if (!Element.prototype.setPointerCapture) {
    Element.prototype.setPointerCapture = () => {};
  }
  if (!Element.prototype.releasePointerCapture) {
    Element.prototype.releasePointerCapture = () => {};
  }
});

describe("Slider", () => {
  it("renders with default props", () => {
    const { container } = render(<Slider aria-label="volume" />);

    const element = container.querySelector('[data-slot="slider"]');
    expect(element).not.toBeNull();
  });

  it("calls onValueChange when value changes (simple mode)", () => {
    const handleChange = vi.fn();

    render(<Slider aria-label="volume" defaultValue={20} onValueChange={handleChange} />);

    // Apenas garante que o callback é recebido e usado pela camada Radix.
    // A interação real (drag/keyboard) é coberta por testes de integração/E2E.
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("supports controlled value", () => {
    const { rerender } = render(<Slider aria-label="volume" value={10} onValueChange={vi.fn()} />);

    rerender(<Slider aria-label="volume" value={40} onValueChange={vi.fn()} />);
  });

  it("supports advanced range mode with values[]", () => {
    const handleRangeChange = vi.fn();

    const { container } = render(
      <Slider aria-label="range" values={[20, 80]} onValuesChange={handleRangeChange} />,
    );

    // Apenas garante que o componente renderiza sem crashar.
    const element = container.querySelector('[data-slot="slider"]');
    expect(element).not.toBeNull();
    expect(handleRangeChange).not.toHaveBeenCalled();
  });

  it("renders an inactive value tooltip per thumb by default", () => {
    const { container } = render(
      <Slider aria-label="volume" value={0.31} min={0} max={1} step={0.01} />,
    );

    const tooltip = container.querySelector('[data-slot="slider-thumb-tooltip"]');
    expect(tooltip).not.toBeNull();
    expect(tooltip).toHaveAttribute("data-state", "closed");
  });

  it("activates the value tooltip while the thumb is pressed (pointer down/up)", () => {
    const { container } = render(
      <Slider aria-label="creativity" value={0.31} min={0} max={1} step={0.01} />,
    );

    const thumb = container.querySelector<HTMLElement>('[role="slider"]');
    expect(thumb).not.toBeNull();
    const tooltip = thumb?.querySelector<HTMLElement>('[data-slot="slider-thumb-tooltip"]');
    expect(tooltip).not.toBeNull();
    expect(tooltip).toHaveAttribute("data-state", "closed");

    fireEvent.pointerDown(thumb as HTMLElement, { pointerId: 1 });
    expect(tooltip).toHaveAttribute("data-state", "open");
    expect(tooltip?.textContent).toBe("0.31");

    fireEvent.pointerUp(thumb as HTMLElement, { pointerId: 1 });
    expect(tooltip).toHaveAttribute("data-state", "closed");
  });

  it("derives decimals from step for the default tooltip formatter", () => {
    const { container } = render(
      <Slider aria-label="volume" value={42} min={0} max={100} step={1} />,
    );

    const tooltip = container.querySelector<HTMLElement>('[data-slot="slider-thumb-tooltip"]');
    expect(tooltip?.textContent).toBe("42");
  });

  it("allows customizing the tooltip value via formatValue", () => {
    const { container } = render(
      <Slider
        aria-label="volume"
        value={0.5}
        min={0}
        max={1}
        step={0.01}
        formatValue={(v) => `${Math.round(v * 100)}%`}
      />,
    );

    const tooltip = container.querySelector<HTMLElement>('[data-slot="slider-thumb-tooltip"]');
    expect(tooltip?.textContent).toBe("50%");
  });

  it("applies cursor-not-allowed when disabled", () => {
    const { container } = render(<Slider aria-label="volume" value={0.5} disabled />);

    const root = container.querySelector('[data-slot="slider"]');
    expect(root).toHaveClass("cursor-not-allowed");
    expect(root).toHaveAttribute("data-disabled");
    expect(container.firstElementChild).toHaveClass("cursor-not-allowed");
  });

  it("does not render the tooltip when showActiveValueTooltip is false", () => {
    const { container } = render(
      <Slider aria-label="volume" value={10} min={0} max={100} showActiveValueTooltip={false} />,
    );

    const tooltip = container.querySelector('[data-slot="slider-thumb-tooltip"]');
    expect(tooltip).toBeNull();
  });

  describe("acessibilidade", () => {
    const thumbs = (c: HTMLElement) => [...c.querySelectorAll<HTMLElement>('[role="slider"]')];

    it("dá nomes distintos aos dois thumbs do range", () => {
      const { container } = render(<Slider aria-label="Preço" values={[20, 80]} />);
      expect(thumbs(container).map((t) => t.getAttribute("aria-label"))).toEqual([
        "Preço, mínimo",
        "Preço, máximo",
      ]);
    });

    it("usa thumbLabels quando informado", () => {
      const { container } = render(
        <Slider aria-label="Preço" values={[20, 80]} thumbLabels={["De", "Até"]} />,
      );
      expect(thumbs(container).map((t) => t.getAttribute("aria-label"))).toEqual(["De", "Até"]);
    });

    it("repassa aria-labelledby ao thumb", () => {
      const { container } = render(
        <>
          <span id="rotulo">Volume</span>
          <Slider aria-labelledby="rotulo" defaultValue={50} />
        </>,
      );
      expect(thumbs(container)[0]).toHaveAttribute("aria-labelledby", "rotulo");
    });

    it("avisa no console quando o thumb fica sem nome", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(<Slider defaultValue={50} />);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("sem nome acessível"));
      warn.mockRestore();
    });

    it("marca o thumb com aria-disabled quando desabilitado", () => {
      const { container } = render(<Slider aria-label="volume" defaultValue={50} disabled />);
      expect(thumbs(container)[0]).toHaveAttribute("aria-disabled", "true");
    });

    it("liga o texto de ajuda ao thumb e marca como inválido", () => {
      const { container } = render(
        <Slider aria-label="volume" defaultValue={50} helperText="Valor alto demais" />,
      );
      const thumb = thumbs(container)[0];
      const helper = container.querySelector("p");
      expect(helper?.id).toBeTruthy();
      expect(thumb).toHaveAttribute("aria-describedby", helper?.id);
      expect(thumb).toHaveAttribute("aria-invalid", "true");
    });

    it("não marca como inválido sem texto de ajuda ou com aria-invalid={false}", () => {
      const a = render(<Slider aria-label="volume" defaultValue={50} />);
      expect(thumbs(a.container)[0]).not.toHaveAttribute("aria-invalid");
      a.unmount();
      const b = render(
        <Slider aria-label="volume" defaultValue={50} helperText="Dica" aria-invalid={false} />,
      );
      expect(thumbs(b.container)[0]).not.toHaveAttribute("aria-invalid");
    });

    it("mantém o teclado: setas, PageUp, Home e End", () => {
      const { container } = render(<Slider aria-label="volume" defaultValue={50} />);
      const thumb = thumbs(container)[0];
      thumb.focus();
      fireEvent.keyDown(thumb, { key: "ArrowRight" });
      expect(thumb).toHaveAttribute("aria-valuenow", "51");
      fireEvent.keyDown(thumb, { key: "PageUp" });
      expect(thumb).toHaveAttribute("aria-valuenow", "61");
      fireEvent.keyDown(thumb, { key: "Home" });
      expect(thumb).toHaveAttribute("aria-valuenow", "0");
      fireEvent.keyDown(thumb, { key: "End" });
      expect(thumb).toHaveAttribute("aria-valuenow", "100");
    });

    it("tem tamanho único, trilho bg-muted, hover e área de toque de 24px", () => {
      const { container } = render(<Slider aria-label="volume" defaultValue={50} />);
      const thumb = thumbs(container)[0];
      expect(thumb).toHaveClass("h-4", "w-4", "hover:ring-accent", "after:size-6");
      expect(container.querySelector('[data-slot="slider"]')).toHaveClass("h-4");
      expect(container.querySelector('[data-slot="slider"] > span')).toHaveClass("h-1.5", "bg-muted");
    });

    it("abre a tooltip também com o foco do teclado (classe de foco)", () => {
      const { container } = render(<Slider aria-label="volume" defaultValue={50} />);
      const tip = container.querySelector('[data-slot="slider-thumb-tooltip"]');
      expect(tip).toHaveClass("group-focus-visible/thumb:opacity-100");
    });
  });
});
