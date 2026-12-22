import { describe, expect, it } from "vitest";
import {
  navigationMenuCardStyles,
  navigationMenuCardTitleLinkStyles,
  navigationMenuContentInlineStyles,
  navigationMenuListItemStyles,
  navigationMenuSubLinkStyles,
  navigationMenuTriggerVariants,
  navigationMenuViewportStyles,
} from "./navigation-menu.styles";
import map from "./navigation-menu.tokens.json";
import { textStyleClass } from "../../lib/text-style";

// Figma token → Tailwind: "color/popover" → "popover", "radius/md" → "md", "spacing/4" → "4".
const step = (token: string) => token.split("/")[1];
const cls = (s: string) => s.split(/\s+/).filter(Boolean);
const p = map.parts;
const s = map.states;

describe("NavigationMenu × mapa de tokens (navigation-menu.tokens.json)", () => {
  it("gatilho: altura da marca, espaço, raio, hover e anel de foco do Prizm", () => {
    const k = cls(navigationMenuTriggerVariants());
    expect(k).toContain(`h-control-height-${step(p.trigger.height)}`);
    expect(k).toContain(`px-${step(p.trigger.paddingX)}`);
    expect(k).toContain(`rounded-${step(p.trigger.radius)}`);
    expect(k).toContain(`bg-${step(p.trigger.background)}`);
    expect(k).toContain(`hover:bg-${step(s.triggerHover.background)}`);
    expect(k).toContain("focus-visible:ring-[3px]");
    expect(k).toContain(`focus-visible:ring-${step(s.triggerFocus.ring)}`);
    expect(k).toContain(`focus-visible:ring-offset-${step(s.triggerFocus.ringOffset)}`);
    // o foco não é mais só uma troca de fundo
    expect(k.some((x) => x.startsWith("focus:bg-"))).toBe(false);
  });

  it("texto: gatilho e título do cartão em label/sm (Medium), item de lista em body/sm", () => {
    expect(cls(navigationMenuTriggerVariants())).toContain(textStyleClass(p.trigger.textStyle));
    expect(cls(navigationMenuCardTitleLinkStyles)).toContain(textStyleClass(p.card.titleTextStyle));
    expect(cls(navigationMenuListItemStyles)).toContain(textStyleClass(p.listItem.textStyle));
  });

  it("painel (inline e viewport): contêiner do Popover", () => {
    for (const styles of [navigationMenuContentInlineStyles, navigationMenuViewportStyles]) {
      const k = cls(styles);
      expect(k).toContain(`bg-${step(p.panel.background)}`);
      expect(k).toContain(`text-${step(p.panel.text)}`);
      expect(k).toContain("border");
      expect(k).toContain(`border-${step(p.panel.border)}`);
      expect(k).toContain(`rounded-${step(p.panel.radius)}`);
      expect(k).toContain(`shadow-${step(p.panel.shadow)}`);
    }
  });

  it("item de lista e cartão: raio e destaque do item do DropdownMenu", () => {
    const item = cls(navigationMenuListItemStyles);
    expect(item).toContain(`rounded-${step(p.listItem.radius)}`);
    expect(item).toContain(`focus:bg-${step(s.itemHighlighted.background)}`);
    expect(item).toContain(`disabled:opacity-${step(s.itemDisabled.opacity)}`);
    const card = cls(navigationMenuCardStyles);
    expect(card).toContain(`rounded-${step(p.card.radius)}`);
    expect(card).toContain(`p-${step(p.card.padding)}`);
    expect(card).toContain(`hover:bg-${step(s.itemHighlighted.background)}`);
  });

  it("subitem do cartão: texto, hover e anel de foco do Prizm", () => {
    const k = cls(navigationMenuSubLinkStyles);
    expect(k).toContain(`text-${step(p.subLink.text)}`);
    expect(k).toContain(`text-body-${step(p.subLink.fontSize)}`);
    expect(k).toContain(`hover:text-${step(p.subLink.hoverText)}`);
    expect(k).toContain(`focus-visible:ring-${step(s.triggerFocus.ring)}`);
  });
});
