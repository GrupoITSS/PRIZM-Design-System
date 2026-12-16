import { describe, expect, it } from "vitest";
import {
  drawerContentStyles,
  drawerDescriptionStyles,
  drawerFooterStyles,
  drawerHandleStyles,
  drawerHeaderStyles,
  drawerOverlayStyles,
  drawerTitleStyles,
} from "./drawer.styles";
import map from "./drawer.tokens.json";
import { textStyleClass } from "../../lib/text-style";

// Token do Figma → Tailwind: "color/card" → "card", "spacing/1-5" → "1.5", "text/lg" → "lg",
// "radius/lg" → "lg", "spacing/24" → "24".
const step = (token: string) => {
  const v = token.split("/").slice(1).join("/");
  return /^\d+-\d+$/.test(v) ? v.replace("-", ".") : v;
};
const cls = (s: string) => s.split(/\s+/);
const p = map.parts;
const dir = (side: string, c: string) => `data-[vaul-drawer-direction=${side}]:${c}`;
const handleOn = (side: string, c: string) => `group-data-[vaul-drawer-direction=${side}]/drawer-content:${c}`;

describe("Drawer × mapa de tokens (drawer.tokens.json)", () => {
  it("overlay: color/overlay, sem desfoque", () => {
    const c = cls(drawerOverlayStyles);
    expect(c).toContain(`bg-${step(p.overlay.background)}`);
    expect(c.some((x) => x.includes("backdrop-blur"))).toBe(false);
  });

  it("conteúdo: fundo, texto e cor da borda", () => {
    const c = cls(drawerContentStyles);
    expect(c).toContain(`bg-${step(p.content.background)}`);
    expect(c).toContain(`text-${step(p.content.text)}`);
    expect(c).toContain(`border-${step(p.content.border)}`);
  });

  it("os quatro lados do mapa têm estilo, com borda e raio só do lado de dentro", () => {
    const c = cls(drawerContentStyles);
    const corner = { "top-left": "tl", "top-right": "tr", "bottom-left": "bl", "bottom-right": "br" };
    const pair: Record<string, string> = { top: "t", bottom: "b", left: "l", right: "r" };
    for (const [side, s] of Object.entries(map.sides)) {
      expect(c).toContain(dir(side, `${s.edge}-0`));
      expect(c).toContain(dir(side, `border-${pair[s.innerBorder]}`));
      const [a, b] = s.innerRadius.map((r) => corner[r as keyof typeof corner]);
      // As duas quinas de dentro formam um lado: rounded-t-lg, rounded-b-lg, rounded-l-lg, rounded-r-lg.
      const lado = a[0] === b[0] ? a[0] : a[1];
      expect(c).toContain(dir(side, `rounded-${lado}-${step(p.content.radius)}`));
    }
  });

  it("topo e base: folga spacing/24 da borda oposta; laterais em max-width/sm", () => {
    const c = cls(drawerContentStyles);
    expect(c).toContain(dir("bottom", `mt-${step(map.sides.bottom.gap)}`));
    expect(c).toContain(dir("top", `mb-${step(map.sides.top.gap)}`));
    expect(c).toContain(dir("right", `sm:max-w-${step(map.sides.right.width)}`));
    expect(c).toContain(dir("left", `sm:max-w-${step(map.sides.left.width)}`));
  });

  it("alça: color/muted, height/2, radius/full, 100px; vertical nas laterais", () => {
    const c = cls(drawerHandleStyles);
    expect(c).toEqual(
      expect.arrayContaining([
        `bg-${step(p.handle.background)}`,
        `h-${step(p.handle.thickness)}`,
        `w-[${p.handle.length}]`,
        `rounded-${step(p.handle.radius)}`,
        `mt-${step(p.handle.offset)}`,
      ]),
    );
    expect(c).toContain(handleOn("top", `mb-${step(p.handle.offset)}`));
    for (const side of ["right", "left"]) {
      expect(c).toContain(handleOn(side, `w-${step(p.handle.thickness)}`));
      expect(c).toContain(handleOn(side, `h-[${p.handle.length}]`));
    }
  });

  it("cabeçalho e rodapé: padding e gap", () => {
    expect(cls(drawerHeaderStyles)).toEqual(
      expect.arrayContaining([`p-${step(p.header.padding)}`, `gap-${step(p.header.gap)}`]),
    );
    expect(cls(drawerFooterStyles)).toEqual(
      expect.arrayContaining([`p-${step(p.footer.padding)}`, `gap-${step(p.footer.gap)}`]),
    );
  });

  it("título herda color/card-foreground; descrição em color/muted-foreground", () => {
    const t = cls(drawerTitleStyles);
    expect(t).toEqual(expect.arrayContaining([textStyleClass(p.title.textStyle), "font-semibold"]));
    expect(t.some((x) => /^text-(foreground|card-foreground)$/.test(x))).toBe(false);
    expect(cls(drawerDescriptionStyles)).toEqual(
      expect.arrayContaining([textStyleClass(p.description.textStyle), `text-${step(p.description.text)}`]),
    );
  });
});
