import { describe, expect, it } from "vitest";
import {
  contextMenuCheckboxItemStyles,
  contextMenuContentStyles,
  contextMenuItemDescriptionStyles,
  contextMenuItemStyles,
  contextMenuLabelStyles,
  contextMenuRadioItemStyles,
  contextMenuSeparatorStyles,
  contextMenuShortcutStyles,
  contextMenuSubContentStyles,
  contextMenuSubTriggerStyles,
} from "./context-menu.styles";
import map from "./context-menu.tokens.json";
import { textStyleClass, fontWeightClass } from "../../lib/text-style";

// Figma token → Tailwind: "color/popover" → "popover", "spacing/1-5" → "1.5", "radius/md" → "md",
// "text/sm" → "sm", "border-width/1" → "" (border), "height/px" → "px".
const step = (token: string) => {
  const v = token.split("/")[1];
  return /^\d+-\d+$/.test(v) ? v.replace("-", ".") : v;
};
const cls = (s: string) => s.split(/\s+/);
const p = map.parts;
const s = map.states;

describe("ContextMenu × mapa de tokens (context-menu.tokens.json)", () => {
  it("conteúdo e subconteúdo: fundo, texto, borda, raio, espaço e sombra", () => {
    for (const styles of [contextMenuContentStyles, contextMenuSubContentStyles]) {
      const c = cls(styles);
      expect(c).toContain(`bg-${step(p.content.background)}`);
      expect(c).toContain(`text-${step(p.content.text)}`);
      expect(c).toContain(`border-${step(p.content.border)}`);
      expect(c).toContain("border");
      expect(c).toContain(`rounded-${step(p.content.radius)}`);
      expect(c).toContain(`p-${step(p.content.padding)}`);
    }
    expect(cls(contextMenuContentStyles)).toContain(`shadow-${step(p.content.shadow)}`);
    expect(cls(contextMenuSubContentStyles)).toContain(`shadow-${step(p.content.shadowSubContent)}`);
  });

  it("item: tamanho do texto, espaço, raio, ícone e destaque", () => {
    const c = cls(contextMenuItemStyles);
    expect(c).toContain(textStyleClass(p.item.textStyle));
    expect(c).toContain(`px-${step(p.item.paddingX)}`);
    expect(c).toContain(`py-${step(p.item.paddingY)}`);
    expect(c).toContain(`gap-${step(p.item.gap)}`);
    expect(c).toContain(`rounded-${step(p.item.radius)}`);
    expect(c).toContain(`[&_svg]:size-${step(p.item.iconSize)}`);
    expect(c).toContain(`[&_svg:not([class*='text-'])]:text-${step(p.item.icon)}`);
    expect(c).toContain(`focus:bg-${step(s.highlighted.background)}`);
    expect(c).toContain(`focus:text-${step(s.highlighted.text)}`);
    expect(c).toContain(`focus:[&_svg:not([class*='text-'])]:text-${step(s.highlighted.icon)}`);
    expect(c).toContain(
      `focus:[&_.text-muted-foreground]:text-${step(s.highlighted.secondaryText)}`,
    );
  });

  it("estados: desabilitado, destrutivo e destrutivo em destaque", () => {
    for (const styles of [
      contextMenuItemStyles,
      contextMenuCheckboxItemStyles,
      contextMenuRadioItemStyles,
    ]) {
      const c = cls(styles);
      expect(c).toContain(`data-[disabled]:opacity-${step(s.disabled.opacity)}`);
      expect(c).toContain(`data-[disabled]:pointer-events-${s.disabled.pointerEvents}`);
    }
    const c = cls(contextMenuItemStyles);
    expect(c).toContain(`data-[variant=destructive]:text-${step(s.destructive.text)}`);
    expect(c).toContain(
      `data-[variant=destructive]:focus:text-${step(s.destructiveHighlighted.text)}`,
    );
    expect(c).toContain("data-[variant=destructive]:[&_svg]:text-current!");
  });

  it("checkbox e radio: recuo e destaque", () => {
    for (const styles of [contextMenuCheckboxItemStyles, contextMenuRadioItemStyles]) {
      const c = cls(styles);
      expect(c).toContain(`pl-${step(p.inset.paddingLeft)}`);
      expect(c).toContain(`focus:bg-${step(s.highlighted.background)}`);
    }
  });

  it("rótulo, separador, atalho e descrição", () => {
    const l = cls(contextMenuLabelStyles);
    expect(l).toContain(fontWeightClass(p.label));
    expect(l).toContain(`px-${step(p.label.paddingX)}`);
    expect(l).toContain(`py-${step(p.label.paddingY)}`);
    // O texto do rótulo é o do menu (popover-foreground): nenhuma cor própria.
    expect(l.some((x) => x.startsWith("text-") && x !== "text-label-sm")).toBe(false);
    expect(cls(contextMenuSeparatorStyles)).toContain(`bg-${step(p.separator.color)}`);
    expect(cls(contextMenuSeparatorStyles)).toContain(`h-${step(p.separator.height)}`);
    for (const [styles, part] of [
      [contextMenuShortcutStyles, p.shortcut],
      [contextMenuItemDescriptionStyles, p.description],
    ] as const) {
      expect(cls(styles)).toContain(`text-${step(part.text)}`);
      expect(cls(styles)).toContain(textStyleClass(part.textStyle));
    }
  });

  it("submenu aberto: SubTrigger com o fundo do Active=Yes", () => {
    expect(cls(contextMenuSubTriggerStyles)).toContain(
      `data-[state=open]:bg-${step(s.subTriggerOpen.background)}`,
    );
    // Texto na cor do menu, como no Figma: nenhuma classe de texto para o estado aberto.
    expect(contextMenuSubTriggerStyles).not.toContain("data-[state=open]:text-");
  });
});
