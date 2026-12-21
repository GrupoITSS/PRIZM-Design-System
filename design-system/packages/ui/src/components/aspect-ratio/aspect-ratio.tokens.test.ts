import { describe, expect, it } from "vitest";
import { aspectRatioRootStyles } from "./aspect-ratio.styles";
import { ASPECT_RATIO_PRESETS } from "./aspect-ratio.types";
import map from "./aspect-ratio.tokens.json";

describe("AspectRatio × mapa (aspect-ratio.tokens.json)", () => {
  it("as proporções do Figma (propriedade Ratio) são as mesmas do código", () => {
    expect([...map.ratios].sort()).toEqual(Object.keys(ASPECT_RATIO_PRESETS).sort());
  });

  it("cada nome corresponde ao valor numérico da proporção", () => {
    for (const name of map.ratios) {
      const [w, h] = name.split(":").map(Number);
      expect(ASPECT_RATIO_PRESETS[name as keyof typeof ASPECT_RATIO_PRESETS]).toBeCloseTo(w / h, 3);
    }
  });

  it("o componente não liga tokens: sem cor, borda, raio nem espaçamento", () => {
    expect(aspectRatioRootStyles.split(/\s+/).sort()).toEqual(["overflow-hidden", "relative", "w-full"]);
  });
});
