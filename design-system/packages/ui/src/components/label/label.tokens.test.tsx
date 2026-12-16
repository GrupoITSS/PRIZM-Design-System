import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Label } from "./label";
import { labelVariants } from "./label.styles";
import map from "./label.tokens.json";
import { textStyleClass, fontWeightClass } from "../../lib/text-style";

// Figma token name → Tailwind class suffix: "color/foreground" → "foreground",
// "opacity/70" → "70", "spacing/0-5" → "0.5".
const color = (token: string) => token.replace(/^color\//, "");
const suffix = (token: string) => token.split("/")[1];

const classes = labelVariants().split(" ");

describe("Label × mapa de tokens (label.tokens.json)", () => {
  it("texto: cor e tamanho do mapa", () => {
    expect(classes).toContain(`text-${color(map.states.default.color)}`);
    expect(classes).toContain(textStyleClass(map.parts.text.textStyle));
  });

  it("disabled: opacidade do mapa", () => {
    expect(classes).toContain(`peer-disabled:opacity-${suffix(map.states.disabled.opacity)}`);
  });

  it("asterisco: cor e distância do mapa", () => {
    render(<Label required>Nome</Label>);
    const asterisco = screen.getByText("*");
    expect(asterisco).toHaveClass(`text-${color(map.states.required.asterisk)}`);
    expect(asterisco).toHaveClass(`ml-${suffix(map.parts.asterisk.gap).replace("-", ".")}`);
  });

  it("peso: o do mapa", () => {
    expect(classes).toContain(fontWeightClass(map.parts.text));
  });

  it("botão de informação: Button ghost icon-xs, a spacing/0-5 do texto", () => {
    render(<Label info="Ajuda">Nome</Label>);
    const grupo = document.querySelector("[data-slot=label-group]");
    expect(grupo).toHaveClass(`gap-${suffix(map.parts.infoButton.gap).replace("-", ".")}`);
    const botao = screen.getByRole("button", { name: "Informações sobre Nome" });
    expect(botao).toHaveClass("size-control-height-xs"); // icon-xs
    expect(botao).toHaveClass("hover:bg-accent"); // ghost
    expect(map.parts.infoButton.variant).toBe("ghost");
    expect(map.parts.infoButton.size).toBe("icon-xs");
  });

  it("divergência com o Figma registrada: ajuda no disabled", () => {
    expect(map.divergences.map((d) => d.item)).toEqual(["Disabled com informação"]);
  });
});
