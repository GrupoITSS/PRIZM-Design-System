import { describe, expect, it } from "vitest";
import {
  treeErrorStyles,
  treeGroupStyles,
  treeItemActionStyles,
  treeItemDescriptionStyles,
  treeItemHighlightStyles,
  treeItemRowStyles,
  treeStyles,
} from "./tree.styles";
import map from "./tree.tokens.json";
import { textStyleClass, fontWeightClass } from "../../lib/text-style";

// Figma token → Tailwind: "color/accent" → "accent", "spacing/2" → "2", "radius/md" → "md",
// "height/8" → "8", "text/sm" → "sm", "font-weight/medium" → "medium".
const step = (token: string) => token.split("/").slice(1).join("/");
const cls = (s: string) => s.split(/\s+/);
const p = map.parts;
const s = map.states;
const SIDEBAR = "in-data-[sidebar=sidebar]";
const FOCUS = "[:focus-visible>&]";

describe("Tree × mapa de tokens (tree.tokens.json)", () => {
  it("linha: altura, padding, espaço, raio e texto", () => {
    const c = cls(treeItemRowStyles);
    expect(c).toContain(`h-${step(p.row.height)}`);
    expect(c).toContain(`px-${step(p.row.paddingX)}`);
    expect(c).toContain(`gap-${step(p.row.gap)}`);
    expect(c).toContain(`rounded-${step(p.row.radius)}`);
    expect(cls(treeStyles)).toContain(textStyleClass(p.row.textStyle));
  });

  it("padrão: texto em foreground", () => {
    expect(cls(treeItemRowStyles)).toContain(`text-${step(s.default.text)}`);
  });

  it("hover: fundo e texto", () => {
    const c = cls(treeItemRowStyles);
    expect(c).toContain(`hover:bg-${step(s.hover.background)}`);
    expect(c).toContain(`hover:text-${step(s.hover.text)}`);
  });

  it("escolhido: fundo, texto e peso", () => {
    const c = cls(treeItemRowStyles);
    expect(c).toContain(`data-[selected=true]:bg-${step(s.selected.background)}`);
    expect(c).toContain(`data-[selected=true]:text-${step(s.selected.text)}`);
    expect(c).toContain(fontWeightClass(s.selected, "data-[selected=true]:"));
  });

  it("foco: anel ring de 3px com offset ring-offset de 2px e a linha acima das outras", () => {
    const c = cls(treeItemRowStyles);
    expect(c).toContain(`${FOCUS}:ring-[${s.focus.ringWidth}px]`);
    expect(c).toContain(`${FOCUS}:ring-${step(s.focus.ring)}`);
    expect(c).toContain(`${FOCUS}:ring-offset-${s.focus.ringOffsetWidth}`);
    expect(c).toContain(`${FOCUS}:ring-offset-${step(s.focus.ringOffset)}`);
    expect(c).toContain(`${FOCUS}:z-${s.focus.zIndex}`);
  });

  it("subnível: guia, padding e espaço entre linhas", () => {
    const c = cls(treeGroupStyles);
    expect(c).toContain(`border-${step(p.group.border)}`);
    expect(c).toContain("border-l");
    expect(c).toContain(`pl-${step(p.group.paddingLeft)}`);
    expect(c).toContain(`pt-${step(p.group.paddingTop)}`);
    expect(c).toContain(`gap-${step(p.group.gap)}`);
    expect(c).toContain("ml-3.5");
    expect(cls(treeStyles)).toContain(`gap-${step(p.tree.gap)}`);
  });

  it("dentro da Sidebar: cores sidebar-*", () => {
    const c = cls(treeItemRowStyles);
    const sb = map.sidebar;
    expect(c).toContain(`${SIDEBAR}:text-${step(sb.text)}`);
    expect(c).toContain(`${SIDEBAR}:hover:bg-${step(sb.hoverBackground)}`);
    expect(c).toContain(`${SIDEBAR}:hover:text-${step(sb.hoverText)}`);
    expect(c).toContain(`${SIDEBAR}:data-[selected=true]:bg-${step(sb.selectedBackground)}`);
    expect(c).toContain(`${SIDEBAR}:data-[selected=true]:text-${step(sb.selectedText)}`);
    expect(cls(treeGroupStyles)).toContain(`${SIDEBAR}:border-${step(sb.border)}`);
  });

  it("segunda linha: xs em muted-foreground; cor do texto da linha em hover e escolhida; sidebar-muted-foreground na Sidebar", () => {
    const c = cls(treeItemDescriptionStyles);
    expect(c).toContain(textStyleClass(p.description.textStyle));
    expect(c).toContain(`text-${step(p.description.text)}`);
    // Contraste (07/12): muted-foreground sobre accent fica em 4,06–4,13:1 no escuro.
    expect(c).toContain("group-hover/tree-row:text-current!");
    expect(c).toContain("group-data-[selected=true]/tree-row:text-current!");
    expect(c).toContain(`${SIDEBAR}:text-${step(p.description.textInSidebar)}`);
  });

  it("realce da busca, erro e ações em hover", () => {
    const h = cls(treeItemHighlightStyles);
    expect(h).toContain(`bg-${step(p.highlight.background)}`);
    expect(h).toContain(`text-${step(p.highlight.text)}`);
    expect(h).toContain(`rounded-${step(p.highlight.radius)}`);
    expect(cls(treeErrorStyles)).toContain(`text-${step(p.status.errorText)}`);
    expect(treeItemActionStyles).toContain("hover:bg-[color-mix(in_srgb,var(--prizm-color-accent),var(--prizm-color-foreground)_10%)]");
  });

  it("divergências abertas estão registradas", () => {
    expect(map.divergences.length).toBeGreaterThan(0);
    for (const d of map.divergences) expect(d.status).toBeTruthy();
  });
});
