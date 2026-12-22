import { describe, expect, it } from "vitest";
import {
  menubarCheckboxItemStyles,
  menubarContentStyles,
  menubarItemStyles,
  menubarLabelStyles,
  menubarRadioItemStyles,
  menubarRootStyles,
  menubarSeparatorStyles,
  menubarShortcutStyles,
  menubarSubContentStyles,
  menubarSubTriggerStyles,
  menubarTriggerStyles,
} from "./menubar.styles";
import {
  dropdownMenuItemStyles,
  dropdownMenuLabelStyles,
  dropdownMenuSeparatorStyles,
  dropdownMenuShortcutStyles,
} from "../dropdown-menu/dropdown-menu.styles";
import map from "./menubar.tokens.json";
import { textStyleClass, fontWeightClass } from "../../lib/text-style";

// Figma token → Tailwind: "color/popover" → "popover", "spacing/1-5" → "1.5", "radius/md" → "md".
const step = (token: string) => {
  const v = token.split("/")[1];
  return /^\d+-\d+$/.test(v) ? v.replace("-", ".") : v;
};
const cls = (s: string) => s.split(/\s+/);
const p = map.parts;
const s = map.states;

describe("Menubar × mapa de tokens (menubar.tokens.json)", () => {
  it("barra: fundo, borda, raio, espaço e altura", () => {
    const c = cls(menubarRootStyles);
    expect(c).toContain(`bg-${step(p.bar.background)}`);
    expect(c).toContain("border");
    expect(c).toContain(`border-${step(p.bar.border)}`);
    expect(c).toContain(`rounded-${step(p.bar.radius)}`);
    expect(c).toContain(`p-${step(p.bar.padding)}`);
    expect(c).toContain(`h-control-height-${step(p.bar.height)}`);
  });

  it("gatilho da barra: texto, espaço, raio e destaque sem anel", () => {
    const c = cls(menubarTriggerStyles);
    expect(c).toContain(textStyleClass(p.trigger.textStyle));
    expect(c).toContain(`px-${step(p.trigger.paddingX)}`);
    expect(c).toContain(`py-${step(p.trigger.paddingY)}`);
    expect(c).toContain(`rounded-${step(p.trigger.radius)}`);
    expect(c).toContain(`focus:bg-${step(s.triggerActive.background)}`);
    expect(c).toContain(`data-[state=open]:bg-${step(s.triggerActive.background)}`);
    expect(menubarTriggerStyles).not.toContain("focus-visible:ring");
  });

  it("conteúdo e subconteúdo: fundo, texto, borda, raio, espaço, sombra e origem", () => {
    for (const styles of [menubarContentStyles, menubarSubContentStyles]) {
      const c = cls(styles);
      expect(c).toContain(`bg-${step(p.content.background)}`);
      expect(c).toContain(`text-${step(p.content.text)}`);
      expect(c).toContain(`border-${step(p.content.border)}`);
      expect(c).toContain(`rounded-${step(p.content.radius)}`);
      expect(c).toContain(`p-${step(p.content.padding)}`);
      // Tailwind 4 só lê a origem com var().
      expect(c).toContain("origin-[var(--radix-menubar-content-transform-origin)]");
    }
    expect(cls(menubarContentStyles)).toContain(`shadow-${step(p.content.shadow)}`);
    expect(cls(menubarSubContentStyles)).toContain(`shadow-${step(p.content.shadowSubContent)}`);
  });

  it("item: as mesmas classes do item do DropdownMenu", () => {
    expect(menubarItemStyles).toBe(dropdownMenuItemStyles);
    const c = cls(menubarItemStyles);
    expect(c).toContain(textStyleClass(p.item.textStyle));
    expect(c).toContain(`gap-${step(p.item.gap)}`);
    expect(c).toContain(`rounded-${step(p.item.radius)}`);
    expect(c).toContain(`[&_svg]:size-${step(p.item.iconSize)}`);
    expect(c).toContain(`[&_svg:not([class*='text-'])]:text-${step(p.item.icon)}`);
    expect(c).toContain(`focus:bg-${step(s.highlighted.background)}`);
    expect(c).toContain(
      `focus:[&_.text-muted-foreground]:text-${step(s.highlighted.secondaryText)}`,
    );
    expect(c).toContain(`data-[variant=destructive]:text-${step(s.destructive.text)}`);
    expect(c).toContain(
      `data-[variant=destructive]:focus:text-${step(s.destructiveHighlighted.text)}`,
    );
  });

  it("desabilitado em item, checkbox e radio; recuo de checkbox e radio", () => {
    for (const styles of [menubarItemStyles, menubarCheckboxItemStyles, menubarRadioItemStyles]) {
      const c = cls(styles);
      expect(c).toContain(`data-[disabled]:opacity-${step(s.disabled.opacity)}`);
      expect(c).toContain(`data-[disabled]:pointer-events-${s.disabled.pointerEvents}`);
    }
    for (const styles of [menubarCheckboxItemStyles, menubarRadioItemStyles]) {
      expect(cls(styles)).toContain(`pl-${step(p.inset.paddingLeft)}`);
    }
  });

  it("rótulo, separador e atalho iguais aos do DropdownMenu", () => {
    expect(menubarLabelStyles).toBe(dropdownMenuLabelStyles);
    expect(menubarSeparatorStyles).toBe(dropdownMenuSeparatorStyles);
    expect(menubarShortcutStyles).toBe(dropdownMenuShortcutStyles);
    expect(cls(menubarLabelStyles)).toContain(fontWeightClass(p.label));
    expect(cls(menubarSeparatorStyles)).toContain(`bg-${step(p.separator.color)}`);
    expect(cls(menubarShortcutStyles)).toContain(`text-${step(p.shortcut.text)}`);
  });

  it("submenu aberto: fundo accent, texto na cor do menu", () => {
    expect(cls(menubarSubTriggerStyles)).toContain(
      `data-[state=open]:bg-${step(s.subTriggerOpen.background)}`,
    );
    expect(menubarSubTriggerStyles).not.toContain("data-[state=open]:text-");
  });
});
