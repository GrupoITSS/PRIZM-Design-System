import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// O jsdom não tem layout: o mock deixa o carrossel no meio, com as duas setas à vista.
vi.mock("embla-carousel-react", () => {
  const api = {
    canScrollPrev: () => true,
    canScrollNext: () => true,
    scrollSnapList: () => [0, 1, 2],
    selectedScrollSnap: () => 1,
    on: vi.fn(),
    off: vi.fn(),
  };
  return { default: () => [() => undefined, api] as const };
});

import { Carousel } from "./carousel";
import map from "./carousel.tokens.json";
import type { CarouselProps } from "./carousel.types";

// Nome de token do Figma → sufixo da classe: "color/muted" → "muted", "spacing/4" → "4".
const suffix = (token: string) => token.split("/")[1];

const draw = (props: CarouselProps = {}) => {
  const { container } = render(
    <Carousel
      aria-label="Destaques"
      items={[{ content: "A" }, { content: "B" }, { content: "C" }]}
      showIndicators
      showCounter
      {...props}
    />,
  );
  const part = (slot: string) => container.querySelector(`[data-slot="carousel-${slot}"]`);
  return { container, part };
};

const { arrow, indicator, counter, slides } = map.parts;
const { focus, arrowHover, arrowPressed, indicatorActive } = map.states;

describe("Carousel × mapa de tokens (carousel.tokens.json)", () => {
  it.each(["previous", "next"])("seta %s: cores, tamanho, raio e sombra do mapa", (slot) => {
    const el = draw().part(slot);
    expect(el).toHaveClass(
      `bg-${suffix(arrow.background)}`,
      `text-${suffix(arrow.text)}`,
      `border-${suffix(arrow.border)}`,
      `size-control-height-${suffix(arrow.size)}`,
      `rounded-${suffix(arrow.radius)}`,
      `shadow-${suffix(arrow.shadow)}`,
    );
    expect(el).toHaveClass(`[&_svg]:size-${suffix(arrow.icon)}`);
  });

  it("seta: hover, pressed e foco do mapa", () => {
    expect(draw().part("next")).toHaveClass(
      `hover:bg-${suffix(arrowHover.background)}`,
      `hover:text-${suffix(arrowHover.text)}`,
      `active:opacity-${suffix(arrowPressed.opacity)}`,
      `focus-visible:ring-[${focus.ringWidth}px]`,
      `focus-visible:ring-${suffix(focus.ring)}`,
      `focus-visible:ring-offset-${focus.ringOffsetWidth}`,
      `focus-visible:ring-offset-${suffix(focus.ringOffset)}`,
    );
  });

  it("Controls: distância da seta, e fundo opaco dentro do slide", () => {
    const { Outside, Inside } = map.variants.Controls;
    expect(draw().part("next")).toHaveClass(`ml-${suffix(Outside.distance)}`);
    expect(draw().part("previous")).toHaveClass(`mr-${suffix(Outside.distance)}`);
    const inside = draw({ controlsPosition: "inside" }).part("next");
    expect(inside).toHaveClass(`right-${suffix(Inside.distance)}`);
    expect(inside).toHaveClass(`bg-${suffix(Inside.background)}`);
    expect(inside).not.toHaveClass(`bg-${suffix(arrow.background)}`);
  });

  it("Controls na vertical: as mesmas distâncias", () => {
    const { Outside, Inside } = map.variants.Controls;
    const outside = draw({ orientation: "vertical" });
    expect(outside.part("previous")).toHaveClass(`mb-${suffix(Outside.distance)}`);
    expect(outside.part("next")).toHaveClass(`mt-${suffix(Outside.distance)}`);
    const inside = draw({ orientation: "vertical", controlsPosition: "inside" });
    expect(inside.part("next")).toHaveClass(`bottom-${suffix(Inside.distance)}`);
  });

  it.each([1, 2, 3] as const)("Slides=%s: largura do slide", (n) => {
    expect(draw({ slidesPerView: n }).part("item")).toHaveClass(map.variants.Slides[n]);
  });

  it("espaço entre slides nas duas orientações", () => {
    const gap = suffix(slides.gap);
    const h = draw();
    expect(h.part("item")).toHaveClass(`pl-${gap}`);
    expect(h.part("content")).toHaveClass(`-ml-${gap}`);
    const v = draw({ orientation: "vertical" });
    expect(v.part("item")).toHaveClass(`pt-${gap}`);
    expect(v.part("content")).toHaveClass(`-mt-${gap}`);
  });

  it("indicador: área, ponto, cores e foco do mapa", () => {
    const { container, part } = draw();
    const [idle, active] = [...container.querySelectorAll('[data-slot="carousel-indicator"]')];
    expect(idle).toHaveClass(`size-control-height-${suffix(indicator.area)}`);
    const dot = idle.firstElementChild;
    expect(dot).toHaveClass(
      `size-${suffix(indicator.dot)}`,
      `rounded-${suffix(indicator.radius)}`,
      `bg-${suffix(indicator.background)}`,
      `border-${suffix(indicator.border)}`,
      `group-focus-visible/indicator:ring-[${focus.ringWidth}px]`,
      `group-focus-visible/indicator:ring-${suffix(focus.ring)}`,
      `group-focus-visible/indicator:ring-offset-${suffix(focus.ringOffset)}`,
    );
    expect(active).toHaveAttribute(indicatorActive.attribute, "true");
    expect(active.firstElementChild).toHaveClass(`bg-${suffix(indicatorActive.background)}`);
    expect(part("indicators")).toHaveClass(`mt-${suffix(indicator.gap)}`);
  });

  it("contador: estilo de texto e cor do mapa", () => {
    expect(draw().part("counter")).toHaveClass(
      `text-${counter.textStyle.replace("/", "-")}`,
      `text-${suffix(counter.text)}`,
      `mt-${suffix(counter.gap)}`,
    );
  });

  it("todos os tokens são do Core, sem sobra do kit", () => {
    const tokens = JSON.stringify([map.parts, map.states]).match(/"[a-z-]+\/[a-z0-9-]+"/g) ?? [];
    expect(tokens.length).toBeGreaterThan(15);
    for (const t of tokens)
      expect(t).toMatch(
        /^"(color|spacing|radius|control-height|border-width|width|opacity|shadow|body)\//,
      );
  });
});
