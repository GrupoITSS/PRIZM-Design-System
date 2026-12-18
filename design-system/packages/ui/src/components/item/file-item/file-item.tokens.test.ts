import { render } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { FileItem } from "./file-item";
import {
  fileIconColorVariants,
  fileItemMetaTextStyles,
  fileItemNameStyles,
  fileStatusVariants,
} from "./file-item.styles";
import map from "./file-item.tokens.json";
import { textStyleClass } from "../../../lib/text-style";

// Figma token name -> Tailwind class suffix: "color/card" -> "card", "spacing/2-5" -> "2.5".
const color = (token: string) => token.replace(/^color\//, "");
const step = (token: string) => token.split("/")[1].replace("-", ".");
const pct = (opacity: number) => `/${String(Math.round(opacity * 100))}`;

const file = { id: "f1", name: "report.pdf", mimeType: "application/pdf" };

describe("FileItem × mapa de tokens (file-item.tokens.json)", () => {
  it("cobre os status do código", () => {
    expect(Object.keys(map.status)).toEqual(["WAITING", "PROCESSING", "PROCESSED", "ERROR", "UNKNOWN"]);
  });

  it("contêiner: fundo, borda, raio, padding e gap do mapa estão nas classes", () => {
    const { container } = render(createElement(FileItem, { file }));
    const c = (container.firstElementChild?.className ?? "").split(" ");
    const m = map.container;
    expect(c).toContain(`bg-${color(m.background)}`);
    expect(c).toContain("border");
    expect(c).toContain(`border-${color(m.border)}`);
    expect(c).toContain(`rounded-${step(m.radius)}`);
    expect(c).toContain(`px-${step(m.paddingX)}`);
    expect(c).toContain(`py-${step(m.paddingY)}`);
    expect(c).toContain(`gap-${step(m.gap)}`);
  });

  it("hover do item clicável: accent na opacidade do mapa (igual ao Item)", () => {
    const { container } = render(createElement(FileItem, { file, interactive: true }));
    const h = map.states.hover;
    expect(container.firstElementChild?.className).toContain(
      `hover:bg-${color(h.background)}${pct(h.backgroundOpacity)}`,
    );
  });

  for (const [status, s] of Object.entries(map.status)) {
    it(`status ${status}: a cor do mapa está nas classes`, () => {
      const c = fileStatusVariants({ status: status as never }).split(" ");
      expect(c).toContain(`text-${color(s.text)}`);
    });
  }

  it("nome e meta: cor e estilo de texto do mapa", () => {
    expect(fileItemMetaTextStyles.split(" ")).toContain(`text-${color(map.parts.meta.color)}`);
    expect(fileItemMetaTextStyles.split(" ")).toContain(textStyleClass(map.parts.meta.textStyle));
    expect(fileItemNameStyles).toContain("text-ellipsis");
  });

  it("os tipos de arquivo do mapa são os seis do Figma", () => {
    expect(Object.keys(map.types)).toEqual(["PDF", "Word", "PowerPoint", "Excel", "Image", "Other"]);
  });

  for (const [type, t] of Object.entries(map.types)) {
    it(`tipo ${type}: fundo sólido e ícone do mapa estão nas classes de iconColor "${t.iconColor}"`, () => {
      const c = fileIconColorVariants({ color: t.iconColor as never }).split(" ");
      expect(c).toContain(`bg-${color(t.background)}`);
      expect(c).toContain(`text-${color(t.icon)}`);
    });
  }

  it("as divergências estão registradas com o que o Figma tem e o que o código tem", () => {
    for (const d of map.divergences) {
      expect(d.where).toBeTruthy();
      expect(d.figma).toBeTruthy();
      expect(d.code).toBeTruthy();
    }
  });
});
