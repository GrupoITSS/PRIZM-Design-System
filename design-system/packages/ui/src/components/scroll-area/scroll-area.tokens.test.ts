import { describe, expect, it } from "vitest";
import {
  scrollAreaRootClasses,
  scrollBarClasses,
  scrollBarThumbClasses,
} from "./scroll-area.styles";
import map from "./scroll-area.tokens.json";

// Nome de token do Figma → sufixo da classe do Tailwind: "color/border" → "border",
// "radius/full" → "full".
const color = (token: string) => token.replace(/^color\//, "");
const suffix = (token: string) => token.split("/")[1];

const root = scrollAreaRootClasses.split(" ");
const thumb = scrollBarThumbClasses.split(" ");
const bar = (orientation: "vertical" | "horizontal") =>
  scrollBarClasses({ orientation }).split(" ");

describe("ScrollArea × mapa de tokens (scroll-area.tokens.json)", () => {
  it("cobre as 3 variantes do Figma", () => {
    expect(Object.keys(map.variants).sort()).toEqual(["Both", "Horizontal", "Vertical"]);
  });

  it("raiz: fundo e texto do mapa", () => {
    for (const v of Object.values(map.variants)) {
      expect(root).toContain(`bg-${color(v.background)}`);
      expect(root).toContain(`text-${color(v.text)}`);
    }
  });

  it("raiz: borda de 1px e raio do mapa", () => {
    for (const v of Object.values(map.variants)) {
      expect(v.border).toBe(map.parts.root.border);
      expect(v.radius).toBe(map.parts.root.radius);
    }
    expect(map.parts.root.borderWidth).toBe(1);
    expect(root).toContain("border");
    expect(root).toContain(`rounded-${suffix(map.parts.root.radius)}`);
  });

  it("polegar: cor e raio do mapa", () => {
    expect(thumb).toContain(`bg-${color(map.parts.thumb.background)}`);
    expect(thumb).toContain(`rounded-${suffix(map.parts.thumb.radius)}`);
    for (const v of Object.values(map.variants)) {
      expect(color(v.thumb)).toBe(color(map.parts.thumb.background));
    }
  });

  it("barra: 10px com 2px de padding, nos dois sentidos", () => {
    const { thickness, padding } = map.parts.scrollbar;
    expect(thickness).toBe(10);
    expect(bar("vertical")).toContain("w-2.5");
    expect(bar("horizontal")).toContain("h-2.5");
    for (const o of ["vertical", "horizontal"] as const) {
      expect(bar(o)).toContain(`p-[${padding}px]`);
    }
  });

  it("polegar de 6px: barra de 10px menos 2 × 2px de padding", () => {
    const { thickness, padding } = map.parts.scrollbar;
    expect(thickness - 2 * padding).toBe(map.parts.thumb.thickness);
  });

  it("barras escondidas pelo estado data-state=hidden", () => {
    expect(bar("vertical")).toContain("data-[state=hidden]:opacity-0");
    expect(bar("horizontal")).toContain("data-[state=hidden]:opacity-0");
  });

  it("não há hover nem anel próprio no mapa nem nas classes", () => {
    expect(map.states.hover.note).toMatch(/Sem hover/);
    const todas = [...root, ...thumb, ...bar("vertical"), ...bar("horizontal")];
    expect(todas.some((c) => c.includes("hover:"))).toBe(false);
    expect(todas.some((c) => c.includes("ring"))).toBe(false);
  });
});
