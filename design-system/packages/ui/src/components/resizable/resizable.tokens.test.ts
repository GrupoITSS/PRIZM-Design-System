import { describe, expect, it } from "vitest";
import {
  resizableGroupClasses,
  resizableHandleClasses,
} from "./resizable.styles";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import map from "./resizable.tokens.json";

// Figma token name → Tailwind class suffix: "color/border" → "border".
const color = (token: string) => token.replace(/^color\//, "");

const handle = resizableHandleClasses.split(" ");
const group = resizableGroupClasses.split(" ");

describe("Resizable × mapa de tokens (resizable.tokens.json)", () => {
  it("cobre as duas orientações do código", () => {
    expect(Object.keys(map.orientations).sort()).toEqual([
      "horizontal",
      "vertical",
    ]);
  });

  it("default: a linha da alça usa a cor do mapa", () => {
    expect(handle).toContain(`bg-${color(map.states.default.handle)}`);
  });

  it("orientação: a linha tem 1px na largura (horizontal) e na altura (vertical)", () => {
    expect(handle).toContain(map.orientations.horizontal.handleLine);
    expect(handle).toContain(
      `data-[panel-group-direction=vertical]:${map.orientations.vertical.handleLine}`,
    );
    expect(group).toContain("data-[panel-group-direction=vertical]:flex-col");
  });

  it("foco: anel e offset do mapa estão nas classes", () => {
    const s = map.states.focus;
    expect(handle).toContain(`focus-visible:ring-${color(s.ring)}`);
    expect(handle).toContain(`focus-visible:ring-${s.ringWidth}`);
    expect(handle).toContain(`focus-visible:ring-offset-${s.ringOffsetWidth}`);
  });

  it("grip: o raio do mapa está no código", () => {
    const source = readFileSync(
      join(process.cwd(), "src/components/resizable/resizable.tsx"),
      "utf8",
    );
    const radius = map.states.default.grip.radius.replace("radius/", "");
    expect(source).toContain(`rounded-${radius} border bg-border`);
  });

  it("o grupo não tem fundo, borda nem raio", () => {
    expect(group.some((c) => /^(bg|border|rounded)/.test(c))).toBe(false);
  });

  it("divergências abertas têm onde, figma, code e status", () => {
    for (const d of map.divergences) {
      expect(d.where && d.figma && d.code && d.status).toBeTruthy();
    }
  });
});
