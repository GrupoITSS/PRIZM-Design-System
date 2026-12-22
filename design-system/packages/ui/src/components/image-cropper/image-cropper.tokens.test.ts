import { describe, expect, it } from "vitest";
import {
  CROP_MARGIN,
  imageCropperAreaStyles,
  imageCropperStageStyles,
  imageCropperStyles,
  imageCropperZoomStyles,
} from "./image-cropper.styles";
import map from "./image-cropper.tokens.json";

// Nome do token no Figma → sufixo da classe: "color/muted" → "muted", "radius/lg" → "lg".
const suffix = (token: string) => token.split("/")[1];
const classes = (styles: string) => styles.split(" ");

describe("ImageCropper × mapa de tokens (image-cropper.tokens.json)", () => {
  it("espaços entre as partes", () => {
    expect(classes(imageCropperStyles)).toContain(`gap-${suffix(map.container.gap)}`);
    expect(classes(imageCropperZoomStyles)).toContain(`gap-${suffix(map.zoom.gap)}`);
    expect(CROP_MARGIN).toBe(Number(suffix(map.area.margin)) * 4);
  });

  it("palco: fundo, raio, altura e opacidade do desabilitado", () => {
    const c = classes(imageCropperStageStyles);
    expect(c).toContain(`bg-${suffix(map.stage.background)}`);
    expect(c).toContain(`rounded-${suffix(map.stage.radius)}`);
    expect(c).toContain(`h-${String(parseInt(map.stage.height) / 4)}`);
    expect(c).toContain(`data-[disabled]:opacity-${String(map.states.disabled.opacity * 100)}`);
  });

  it("área: as duas linhas e o véu", () => {
    const c = classes(imageCropperAreaStyles);
    const { innerLine, outerLine, overlay } = map.area;
    expect(c).toContain(`border-${suffix(innerLine.color)}`);
    expect(c).toContain(`border-${String(parseInt(innerLine.width))}`);
    expect(c).toContain(`outline-${suffix(outerLine.color)}`);
    expect(c).toContain(`outline-${String(parseInt(outerLine.width))}`);
    expect(c).toContain(`shadow-[0_0_0_9999px_var(--prizm-color-${suffix(overlay)})]`);
  });

  it("foco: o anel vem da área de recorte e fica em volta do palco", () => {
    const f = map.states.focus;
    const p = "has-[[data-slot=image-cropper-area]:focus-visible]";
    expect(classes(imageCropperStageStyles)).toEqual(
      expect.arrayContaining([
        `${p}:ring-${String(f.ringWidth)}`,
        `${p}:ring-${suffix(f.ring)}`,
        `${p}:ring-offset-${String(f.ringOffsetWidth)}`,
        `${p}:ring-offset-${suffix(f.ringOffset)}`,
      ]),
    );
  });
});
