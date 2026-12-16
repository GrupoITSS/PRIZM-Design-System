import { describe, expect, it } from "vitest";
import { popoverContentBase } from "../popover/popover.styles";
import { hoverCardContentStyles } from "./hover-card.styles";
import map from "./hover-card.tokens.json";

// Figma token → Tailwind: "color/popover" → "popover", "spacing/4" → "4", "radius/md" → "md".
const step = (token: string) => token.split("/")[1];
const cls = (s: string) => s.split(/\s+/).filter(Boolean);
const c = map.parts.container;

describe("HoverCard × mapa de tokens (hover-card.tokens.json)", () => {
  it("painel: fundo, texto, borda, raio, sombra, padding e largura", () => {
    const k = cls(hoverCardContentStyles);
    expect(k).toContain(`bg-${step(c.background)}`);
    expect(k).toContain(`text-${step(c.text)}`);
    expect(k).toContain("border");
    expect(k).toContain(`border-${step(c.border)}`);
    expect(k).toContain(`rounded-${step(c.radius)}`);
    expect(k).toContain(`shadow-${step(c.shadow)}`);
    expect(k).toContain(`p-${step(c.padding)}`);
    expect(k).toContain(c.width);
  });

  it("segue o Popover: todas as classes da base, menos a origem da animação", () => {
    const k = cls(hoverCardContentStyles);
    for (const x of cls(popoverContentBase)) {
      if (x.startsWith("origin-")) continue;
      expect(k).toContain(x);
    }
    expect(k).toContain("origin-[var(--radix-hover-card-content-transform-origin)]");
  });
});
