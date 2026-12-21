import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import { createElement } from "react";
import { beforeAll, describe, expect, it } from "vitest";
import { Slider } from "./slider";
import {
  sliderRootVariants,
  sliderThumbVariants,
  sliderTrackVariants,
} from "./slider.styles";
import map from "./slider.tokens.json";

// Nome de token do Figma → sufixo da classe do Tailwind: "color/muted" → "muted",
// "radius/full" → "full", "width/4" → "4", "opacity/50" → "50".
const color = (token: string) => token.replace(/^color\//, "");
const suffix = (token: string) => token.split("/")[1];

const thumb = sliderThumbVariants().split(" ");
const track = sliderTrackVariants().split(" ");
const root = sliderRootVariants().split(" ");

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.setPointerCapture = () => {};
  Element.prototype.releasePointerCapture = () => {};
});

const renderSlider = (props: Record<string, unknown> = {}) =>
  render(createElement(Slider, { "aria-label": "volume", defaultValue: 40, ...props })).container;

describe("Slider × mapa de tokens (slider.tokens.json)", () => {
  it("cobre as 4 variantes do set Slider", () => {
    expect(Object.keys(map.variants).sort()).toEqual([
      "Range=No, State=Default",
      "Range=No, State=Disabled",
      "Range=Yes, State=Default",
      "Range=Yes, State=Disabled",
    ]);
  });

  it("cobre os 5 estados do polegar", () => {
    expect(Object.keys(map.states).sort()).toEqual([
      "active",
      "default",
      "disabled",
      "focus",
      "hover",
    ]);
  });

  it("trilho: cor, altura de 6px e raio do mapa", () => {
    for (const v of Object.values(map.variants)) {
      expect(v.track).toBe(map.parts.track.background);
      expect(v.radius).toBe(map.parts.track.radius);
    }
    expect(track).toContain(`bg-${color(map.parts.track.background)}`);
    expect(track).toContain(`rounded-${suffix(map.parts.track.radius)}`);
    expect(map.parts.track.heightPx).toBe(6);
    expect(track).toContain("h-1.5");
  });

  it("faixa: cor do mapa", () => {
    const container = renderSlider();
    const range = container.querySelector('[data-slot="slider"] > span > span');
    expect(range).toHaveClass(`bg-${color(map.parts.range.background)}`);
  });

  it("raiz: tamanho único de 16px, como o polegar", () => {
    expect(map.parts.thumb.sizePx).toBe(16);
    expect(root).toContain("h-4");
  });

  it("polegar: fundo, borda, tamanho, raio e sombra do mapa", () => {
    expect(thumb).toContain(`bg-${color(map.parts.thumb.background)}`);
    expect(thumb).toContain(`border-${color(map.parts.thumb.border)}`);
    expect(thumb).toContain(`h-${suffix(map.parts.thumb.height)}`);
    expect(thumb).toContain(`w-${suffix(map.parts.thumb.width)}`);
    expect(thumb).toContain(`rounded-${suffix(map.parts.thumb.radius)}`);
    expect(thumb).toContain(`shadow-${suffix(map.parts.thumb.shadow)}`);
  });

  it("hover: halo de 4px em color/accent", () => {
    expect(map.states.hover.haloSpread).toBe(4);
    expect(thumb).toContain("hover:ring-4");
    expect(thumb).toContain(`hover:ring-${color(map.states.hover.halo)}`);
  });

  it("foco: anel de 2px em color/ring, com vão de 2px, só com o teclado", () => {
    const { ring, ringWidth, ringOffsetWidth } = map.states.focus;
    expect(thumb).toContain(`focus-visible:ring-${ringWidth}`);
    expect(thumb).toContain(`focus-visible:ring-${color(ring)}`);
    expect(thumb).toContain(`focus-visible:ring-offset-${ringOffsetWidth}`);
    expect(thumb).toContain("focus-visible:outline-none");
  });

  it("disabled: opacity/50 no Slider inteiro", () => {
    const container = renderSlider({ disabled: true });
    expect(container.firstElementChild).toHaveClass(
      `opacity-${suffix(map.states.disabled.opacity)}`,
    );
  });

  it("rótulos: estilo label/sm em color/foreground, com espaço de spacing/2", () => {
    const container = renderSlider();
    const label = container.querySelector("span.text-label-sm");
    expect(label).toHaveClass(`text-${map.parts.labels.textStyle.replace("/", "-")}`);
    expect(label).toHaveClass(`text-${color(map.parts.labels.text)}`);
    expect(container.querySelector(".gap-2")).not.toBeNull();
    expect(suffix(map.parts.labels.gap)).toBe("2");
  });

  it("texto de ajuda: estilo body/sm em color/destructive, com espaço de spacing/1", () => {
    const container = renderSlider({ helperText: "Erro" });
    const helper = container.querySelector("p");
    expect(helper).toHaveClass(`text-${map.parts.helperText.textStyle.replace("/", "-")}`);
    expect(helper).toHaveClass(`text-${color(map.parts.helperText.text)}`);
    expect(container.firstElementChild).toHaveClass(`gap-${suffix(map.parts.helperText.gap)}`);
  });

  it("tooltip: fundo, texto, estilo, raio e sombra do mapa", () => {
    const container = renderSlider();
    const tip = container.querySelector('[data-slot="slider-thumb-tooltip"]');
    const t = map.parts.tooltip;
    expect(tip).toHaveClass(`bg-${color(t.background)}`);
    expect(tip).toHaveClass(`text-${color(t.text)}`);
    expect(tip).toHaveClass(`text-${t.textStyle.replace("/", "-")}`);
    expect(tip).toHaveClass(`rounded-${suffix(t.radius)}`);
    expect(tip).toHaveClass(`shadow-${suffix(t.shadow)}`);
  });

  it("divergências abertas continuam abertas: borda de 2px e borda da tooltip", () => {
    const abertas = map.divergences.map((d) => d.where);
    expect(abertas).toContain("Borda do polegar");
    expect(thumb).toContain("border-2");
    expect(abertas).toContain("Borda da tooltip");
    const tip = renderSlider().querySelector('[data-slot="slider-thumb-tooltip"]');
    expect(tip).toHaveClass("border-sidebar-border");
    expect(map.divergences.every((d) => d.status === "aberta")).toBe(true);
  });
});
