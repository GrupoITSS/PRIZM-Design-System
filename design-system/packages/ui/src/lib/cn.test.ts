import { describe, expect, it } from "vitest";
import { cn } from "./cn";

// DS-113: os utilitários de texto do preset (text-body-*, text-label-*,
// text-code-*) são tamanho de fonte, não cor. Antes, o tailwind-merge os lia
// como cor e descartava a cor de texto (ou o tamanho) quando vinham juntos.
describe("cn · utilitários de texto do preset", () => {
  it.each([
    ["text-body-lg", "text-foreground"],
    ["text-body-md", "text-muted-foreground"],
    ["text-body-sm", "text-muted-foreground"],
    ["text-body-xs", "text-destructive"],
    ["text-label-sm", "text-primary-foreground"],
    ["text-label-xs", "text-primary-foreground"],
    ["text-label-md", "text-card-foreground"],
    ["text-label-md-strong", "text-card-foreground"],
    ["text-code-sm", "text-foreground"],
  ])("mantém %s junto da cor %s, nas duas ordens", (size, color) => {
    expect(cn(size, color)).toBe(`${size} ${color}`);
    expect(cn(color, size)).toBe(`${color} ${size}`);
  });

  it.each([
    ["text-body-sm", "text-xs"],
    ["text-xs", "text-body-sm"],
    ["text-label-sm", "text-sm"],
    ["text-sm", "text-label-sm"],
    ["text-code-sm", "text-xs"],
    ["text-body-lg", "text-body-sm"],
    ["text-label-xs", "text-body-md"],
    ["text-label-md-strong", "text-base"],
    ["text-label-md", "text-label-md-strong"],
  ])("entre %s e %s, vence o último", (first, last) => {
    expect(cn(first, last)).toBe(last);
  });

  it("className passado por fora troca o tamanho e mantém a cor do componente", () => {
    expect(cn("text-sm font-medium text-foreground", "text-label-xs")).toBe(
      "font-medium text-foreground text-label-xs",
    );
  });

  it("text-code-sm convive com font-mono", () => {
    expect(cn("text-code-sm font-mono text-foreground")).toBe("text-code-sm font-mono text-foreground");
  });

  it("continua resolvendo as cores de texto entre si", () => {
    expect(cn("text-muted-foreground", "text-primary")).toBe("text-primary");
  });

  it("continua resolvendo control-height com a escala de altura", () => {
    expect(cn("h-control-height-md", "h-10")).toBe("h-10");
  });
});
