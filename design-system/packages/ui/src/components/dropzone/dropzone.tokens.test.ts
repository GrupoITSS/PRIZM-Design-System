import { describe, expect, it } from "vitest";
import {
  dropzoneDescriptionStyles,
  dropzoneIconWrapperSmStyles,
  dropzoneIconWrapperStyles,
  dropzoneInnerPrimaryTextStyles,
  dropzoneInnerSecondaryTextStyles,
  dropzoneTextSmStyles,
  dropzoneVariants,
} from "./dropzone.styles";
import map from "./dropzone.tokens.json";
import { textStyleClass } from "../../lib/text-style";

// Figma token name -> Tailwind class suffix: "color/muted-foreground" -> "muted-foreground", "spacing/9" -> "9".
const color = (token: string) => token.replace(/^color\//, "");
const step = (token: string) => token.split("/")[1].replace("-", ".");
const pct = (opacity: number) => (opacity === 1 ? "" : `/${String(Math.round(opacity * 100))}`);

const classesOf = (state: string) => dropzoneVariants({ state: state as never }).split(" ");

describe("Dropzone × mapa de tokens (dropzone.tokens.json)", () => {
  it("cobre os estados do código", () => {
    expect(Object.keys(map.states).filter((s) => s !== "focus")).toEqual([
      "default",
      "hover",
      "active",
      "loading",
      "invalid",
      "disabled",
    ]);
  });

  it("contêiner: borda tracejada, raio, padding e gap do mapa estão nas classes", () => {
    const c = classesOf("idle");
    expect(c).toContain("border-dashed");
    expect(c).toContain(`border-${color(map.container.border)}`);
    expect(c).toContain(`rounded-${step(map.container.radius)}`);
    expect(c).toContain(`p-${step(map.container.padding)}`);
    expect(c).toContain(`gap-${step(map.container.gap)}`);
  });

  it("tamanhos: raio, espaçamento e ícone do mapa, e os dois sem largura máxima", () => {
    const d = dropzoneVariants({ size: "default" }).split(" ");
    const sm = dropzoneVariants({ size: "sm" }).split(" ");
    const { default: md, sm: s } = map.sizes;
    expect(d).toEqual(
      expect.arrayContaining([`rounded-${step(md.radius)}`, `p-${step(md.padding)}`, "min-h-40"]),
    );
    expect(sm).toEqual(
      expect.arrayContaining([
        `rounded-${step(s.radius)}`,
        `px-${step(s.paddingX)}`,
        `py-${step(s.paddingY)}`,
        `gap-${step(s.gap)}`,
      ]),
    );
    expect(sm).not.toContain("min-h-40");
    expect(dropzoneTextSmStyles.split(" ")).toContain(`gap-${step(s.textGap)}`);
    expect(dropzoneIconWrapperSmStyles.split(" ")).toContain("size-6");
    expect([...d, ...sm].some((c) => c.startsWith("max-w-"))).toBe(false);
  });

  it("default: fundo do mapa com a opacidade da camada", () => {
    const s = map.states.default;
    expect(classesOf("idle")).toContain(`bg-${color(s.background)}${pct(s.backgroundOpacity)}`);
  });

  it("hover: fundo do mapa", () => {
    const s = map.states.hover;
    expect(classesOf("idle")).toContain(`hover:bg-${color(s.background)}${pct(s.backgroundOpacity)}`);
  });

  for (const [state, key] of [
    ["active", "active"],
    ["loading", "loading"],
  ] as const) {
    it(`${state}: fundo do mapa com a opacidade da camada`, () => {
      const s = map.states[key];
      expect(classesOf(state)).toContain(`bg-${color(s.background)}${pct(s.backgroundOpacity)}`);
    });
  }

  it("invalid: fundo e borda do mapa", () => {
    const s = map.states.invalid;
    const c = classesOf("invalid");
    expect(c).toContain(`bg-${color(s.background)}${pct(s.backgroundOpacity)}`);
    expect(c).toContain(`border-${color(s.border)}`);
  });

  it("disabled: borda, opacidade e fundo do mapa", () => {
    const s = map.states.disabled;
    const c = classesOf("disabled");
    expect(c).toContain(`border-${color(s.border)}`);
    expect(c).toContain(`opacity-${String(Math.round(s.opacity * 100))}`);
    expect(c).toContain(`bg-${color(s.background)}${pct(s.backgroundOpacity)}`);
  });

  it("foco: o anel vem do campo de arquivo (has-[:focus-visible]) com a largura e o espaço do mapa", () => {
    const f = map.states.focus;
    const c = classesOf("idle");
    expect(c).toContain(`has-[:focus-visible]:ring-${String(f.ringWidth)}`);
    expect(c).toContain(`has-[:focus-visible]:ring-${color(f.ring)}`);
    expect(c).toContain(`has-[:focus-visible]:ring-offset-${String(f.ringOffsetWidth)}`);
    expect(c).toContain(`has-[:focus-visible]:ring-offset-${color(f.ringOffset)}`);
    expect(c).toContain(`data-[state=invalid]:has-[:focus-visible]:ring-${color(f.invalidRing)}`);
    expect(c.some((x) => /^focus-visible:ring/.test(x))).toBe(false);
  });

  it("textos: cor, opacidade e estilo de texto do mapa; no inválido, a cor forte", () => {
    const primary = dropzoneInnerPrimaryTextStyles.split(" ");
    const secondary = dropzoneInnerSecondaryTextStyles.split(" ");
    const description = dropzoneDescriptionStyles.split(" ");
    expect(primary).toContain(`text-${color(map.parts.primaryText.color)}`);
    expect(primary).toContain(textStyleClass(map.parts.primaryText.textStyle));
    expect(primary).toContain(`group-data-[state=invalid]:text-${color(map.parts.primaryText.invalidColor)}`);
    expect(secondary).toContain(`text-${color(map.parts.secondaryText.color)}`);
    expect(secondary.some((x) => /^text-muted-foreground\//.test(x))).toBe(false);
    expect(secondary).toContain(
      `group-data-[state=invalid]:text-${color(map.parts.secondaryText.invalidColor)}`,
    );
    expect(description).toContain(
      `text-${color(map.parts.description.color)}${pct(map.parts.description.opacity)}`,
    );
    expect(description).toContain(textStyleClass(map.parts.description.textStyle));
  });

  it("ícone: cor do mapa, e a cor forte no inválido", () => {
    const c = dropzoneIconWrapperStyles.split(" ");
    expect(c).toContain(`text-${color(map.parts.icon.color)}`);
    expect(c).toContain(`size-14`);
    expect(c).toContain(`group-data-[state=invalid]:text-${color(map.parts.icon.invalidColor)}`);
    expect(c).toContain(`group-data-[state=loading]:text-${color(map.parts.icon.loadingColor)}`);
  });

  it("as divergências abertas estão registradas com o que o Figma tem e o que o código tem", () => {
    for (const d of map.divergences) {
      expect(d.where).toBeTruthy();
      expect(d.figma).toBeTruthy();
      expect(d.code).toBeTruthy();
    }
  });
});
