import "@testing-library/jest-dom/vitest";
import * as React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// O Embla mede o layout, que o jsdom não tem. O mock guarda a posição e avisa os ouvintes, como o real.
const embla = vi.hoisted(() => {
  const state = { index: 0, count: 3, loop: false, opts: undefined as unknown };
  const listeners = new Map<string, Set<(api: unknown) => void>>();
  const go = (index: number) => {
    if (index < 0 || index >= state.count) return;
    state.index = index;
    listeners.get("select")?.forEach((fn) => fn(api));
  };
  const api = {
    canScrollPrev: () => state.loop || state.index > 0,
    canScrollNext: () => state.loop || state.index < state.count - 1,
    scrollSnapList: () => Array.from({ length: state.count }, (_, i) => i),
    selectedScrollSnap: () => state.index,
    on: (name: string, fn: (api: unknown) => void) => {
      if (!listeners.has(name)) listeners.set(name, new Set());
      listeners.get(name)?.add(fn);
    },
    off: (name: string, fn: (api: unknown) => void) => listeners.get(name)?.delete(fn),
    scrollPrev: vi.fn(() => go(state.index - 1)),
    scrollNext: vi.fn(() => go(state.index + 1)),
    scrollTo: vi.fn((i: number) => go(i)),
  };
  return { state, api, listeners };
});

vi.mock("embla-carousel-react", () => ({
  default: (opts: unknown) => {
    embla.state.opts = opts;
    return [() => undefined, embla.api] as const;
  },
}));

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./carousel";

const items = [1, 2, 3].map((n) => ({ id: n, content: <div>Conteúdo {n}</div> }));
const prev = () => screen.queryByRole("button", { name: "Slide anterior" });
const next = () => screen.queryByRole("button", { name: "Próximo slide" });

const mockWarn = () => vi.spyOn(console, "warn").mockImplementation(() => undefined);
let warn: ReturnType<typeof mockWarn>;
beforeEach(() => {
  Object.assign(embla.state, { index: 0, count: 3, loop: false });
  embla.listeners.clear();
  vi.clearAllMocks();
  warn = mockWarn();
});
afterEach(() => warn.mockRestore());

describe("Carousel - estrutura e nomes", () => {
  it("monta a região com nome e um slide nomeado por item", () => {
    render(<Carousel aria-label="Destaques" items={items} />);
    expect(screen.getByRole("region", { name: "Destaques" })).toHaveAttribute(
      "aria-roledescription",
      "carrossel",
    );
    expect(screen.getAllByRole("group").map((s) => s.getAttribute("aria-label"))).toEqual([
      "1 de 3",
      "2 de 3",
      "3 de 3",
    ]);
  });

  it("showControls={false} tira as setas", () => {
    embla.state.index = 1;
    render(<Carousel aria-label="Destaques" items={items} showControls={false} showIndicators />);
    expect(prev()).toBeNull();
    expect(next()).toBeNull();
  });

  it("a ref aponta para a raiz", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Carousel ref={ref} aria-label="Destaques" items={items} />);
    expect(ref.current).toBe(screen.getByRole("region"));
  });

  it("composição: usa as mesmas regras de setas, slides e anúncio", () => {
    render(
      <Carousel aria-label="Destaques" slidesPerView={2} controlsPosition="inside">
        <CarouselContent>
          <CarouselItem>A</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>,
    );
    expect(prev()).toBeNull();
    expect(next()).toHaveClass("right-2", "bg-background");
    expect(screen.getByText("A")).toHaveClass("basis-1/2");
    expect(screen.getByText("Slide 1 de 3")).toHaveClass("sr-only");
  });
});

describe("Carousel - setas nas pontas", () => {
  it("só aparece a seta que pode agir", () => {
    render(<Carousel aria-label="Destaques" items={items} />);
    expect(prev()).toBeNull();
    fireEvent.click(next()!);
    expect(prev()).toBeInTheDocument();
    expect(next()).toBeInTheDocument();
    fireEvent.click(next()!);
    expect(next()).toBeNull();
    expect(prev()).toBeInTheDocument();
  });

  it("o foco vai para a seta oposta quando a focada some, nas duas pontas (WCAG 2.4.3)", () => {
    render(<Carousel aria-label="Destaques" items={items} />);
    next()!.focus();
    fireEvent.click(next()!);
    expect(next()).toHaveFocus();
    fireEvent.click(next()!);
    expect(prev()).toHaveFocus();
    fireEvent.click(prev()!);
    fireEvent.click(prev()!);
    expect(next()).toHaveFocus();
  });

  it("não puxa o foco de outro lugar", () => {
    render(
      <>
        <button type="button">Fora</button>
        <Carousel aria-label="Destaques" items={items} />
      </>,
    );
    screen.getByText("Fora").focus();
    act(() => embla.api.scrollTo(2));
    expect(screen.getByText("Fora")).toHaveFocus();
  });

  it("com loop, as duas ficam sempre", () => {
    embla.state.loop = true;
    render(<Carousel aria-label="Destaques" items={items} opts={{ loop: true }} />);
    expect(prev()).toBeInTheDocument();
    expect(next()).toBeInTheDocument();
  });
});

describe("Carousel - teclado", () => {
  it("não captura as setas dentro de um campo do slide", () => {
    render(
      <Carousel
        aria-label="Destaques"
        items={[{ content: <input aria-label="Nome" /> }, { content: "B" }]}
      />,
    );
    // fireEvent devolve false quando o evento foi cancelado.
    expect(fireEvent.keyDown(screen.getByLabelText("Nome"), { key: "ArrowRight" })).toBe(true);
    expect(embla.api.scrollNext).not.toHaveBeenCalled();
  });

  it("responde nas setas e nos indicadores, na horizontal com esquerda e direita", () => {
    render(<Carousel aria-label="Destaques" items={items} showIndicators />);
    fireEvent.keyDown(next()!, { key: "ArrowDown" });
    expect(embla.api.scrollNext).not.toHaveBeenCalled();
    fireEvent.keyDown(next()!, { key: "ArrowRight" });
    expect(embla.state.index).toBe(1);
    fireEvent.keyDown(screen.getByRole("button", { name: "Ir para slide 2" }), {
      key: "ArrowLeft",
    });
    expect(embla.state.index).toBe(0);
  });

  it("na vertical usa cima e baixo", () => {
    render(<Carousel aria-label="Destaques" items={items} orientation="vertical" />);
    fireEvent.keyDown(next()!, { key: "ArrowRight" });
    expect(embla.state.index).toBe(0);
    fireEvent.keyDown(next()!, { key: "ArrowDown" });
    expect(embla.state.index).toBe(1);
  });

  it("não captura atalhos com modificador (Alt + seta volta a página)", () => {
    render(<Carousel aria-label="Destaques" items={items} />);
    fireEvent.keyDown(next()!, { key: "ArrowRight", altKey: true });
    expect(embla.api.scrollNext).not.toHaveBeenCalled();
  });

  it("sem setas e sem indicadores, a região recebe foco e responde", () => {
    render(<Carousel aria-label="Destaques" items={items} showControls={false} />);
    const region = screen.getByRole("region");
    expect(region).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(embla.state.index).toBe(1);
  });

  it("chama o onKeyDown de quem usa", () => {
    const onKeyDown = vi.fn((e: React.KeyboardEvent) => e.preventDefault());
    render(<Carousel aria-label="Destaques" items={items} onKeyDown={onKeyDown} />);
    fireEvent.keyDown(next()!, { key: "ArrowRight" });
    expect(onKeyDown).toHaveBeenCalledOnce();
    expect(embla.api.scrollNext).not.toHaveBeenCalled();
  });
});

describe("Carousel - indicadores e contador", () => {
  it("o indicador atual tem aria-current, e a área é de control-height-xs (24px)", () => {
    render(<Carousel aria-label="Destaques" items={items} showIndicators />);
    const dot = (n: number) => screen.getByRole("button", { name: `Ir para slide ${n}` });
    expect(dot(1)).toHaveAttribute("aria-current", "true");
    expect(dot(1)).toHaveClass("size-control-height-xs");
    fireEvent.click(dot(3));
    expect(dot(3)).toHaveAttribute("aria-current", "true");
    expect(dot(1)).not.toHaveAttribute("aria-current");
  });

  it("anuncia a troca de slide, visível só com showCounter", () => {
    const { rerender } = render(<Carousel aria-label="Destaques" items={items} />);
    const status = screen.getByText("Slide 1 de 3");
    expect(status).toHaveAttribute("aria-live", "polite");
    expect(status).toHaveClass("sr-only");
    act(() => embla.api.scrollNext());
    expect(status.textContent).toBe("Slide 2 de 3");
    rerender(<Carousel aria-label="Destaques" items={items} showCounter />);
    expect(status).not.toHaveClass("sr-only");
  });

  it("com autoplay, não anuncia cada troca", () => {
    const plugin = { name: "autoplay", options: {}, init: () => {}, destroy: () => {} };
    render(<Carousel aria-label="Destaques" items={items} plugins={[plugin]} />);
    expect(screen.getByText("Slide 1 de 3")).toHaveAttribute("aria-live", "off");
  });
});

describe("Carousel - layout e movimento", () => {
  it.each([
    [1, "basis-full"],
    [2, "basis-1/2"],
    [3, "basis-1/3"],
  ] as const)("slidesPerView={%s} usa %s", (n, basis) => {
    render(<Carousel aria-label="Destaques" items={items} slidesPerView={n} />);
    expect(screen.getAllByRole("group")[0]).toHaveClass(basis);
  });

  it("com mais de um slide por vez, alinha no início, e opts.align vale por cima", () => {
    const { rerender } = render(
      <Carousel aria-label="Destaques" items={items} slidesPerView={2} />,
    );
    expect(embla.state.opts).toMatchObject({ align: "start" });
    rerender(
      <Carousel aria-label="Destaques" items={items} slidesPerView={2} opts={{ align: "end" }} />,
    );
    expect(embla.state.opts).toMatchObject({ align: "end" });
  });

  it("basis-* no item vale sobre slidesPerView", () => {
    render(
      <Carousel aria-label="Destaques" slidesPerView={2} items={[{ className: "basis-2/3" }]} />,
    );
    const slide = screen.getAllByRole("group")[0];
    expect(slide).toHaveClass("basis-2/3");
    expect(slide).not.toHaveClass("basis-1/2");
  });

  it("as setas se posicionam pela área dos slides, sem os indicadores", () => {
    render(<Carousel aria-label="Destaques" items={items} showIndicators />);
    const dots = screen.getByRole("group", { name: "Escolher slide" });
    expect(next()!.parentElement).toHaveClass("relative");
    expect(next()!.parentElement?.contains(dots)).toBe(false);
  });

  it("com movimento reduzido, o Embla troca sem animação", () => {
    vi.stubGlobal("matchMedia", vi.fn());
    render(<Carousel aria-label="Destaques" items={items} />);
    expect(embla.state.opts).toMatchObject({
      breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
    });
    vi.unstubAllGlobals();
  });
});

describe("Carousel - avisos em desenvolvimento", () => {
  const avisos = () => warn.mock.calls.map((c) => String(c[0]));

  it("uso certo não avisa", () => {
    render(<Carousel aria-label="Destaques" items={items} />);
    expect(avisos()).toEqual([]);
  });
  it("sem nome", () => {
    render(<Carousel items={items} />);
    expect(avisos()[0]).toMatch(/sem nome acessível/);
  });
  it("só com arraste", () => {
    render(<Carousel aria-label="Destaques" items={items} showControls={false} />);
    expect(avisos()[0]).toMatch(/deixa só o arraste/);
  });
  it("vertical sem altura", () => {
    embla.state.count = 1;
    render(<Carousel aria-label="Destaques" items={items} orientation="vertical" />);
    expect(avisos()[0]).toMatch(/sem altura/);
  });
});
