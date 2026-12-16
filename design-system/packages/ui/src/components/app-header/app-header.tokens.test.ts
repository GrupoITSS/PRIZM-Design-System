import { describe, expect, it } from "vitest";
import {
  appHeaderAccountStyles,
  appHeaderAnchorStyles,
  appHeaderCompanyStyles,
  appHeaderLogoStyles,
  appHeaderStyles,
  appHeaderUserTextStyles,
  appLauncherTriggerStyles,
} from "./app-header.styles";
import map from "./app-header.tokens.json";
import { textStyleClass } from "../../lib/text-style";

// Figma token → Tailwind: "color/background" → "background", "spacing/2" → "2", "radius/md" → "md",
// "text/xs" → "xs", "font-weight/medium" → "medium".
const step = (token: string) => token.split("/").slice(1).join("/");
const cls = (s: string) => s.split(/\s+/);
const p = map.parts;
const s = map.states;

describe("AppHeader × mapa de tokens (app-header.tokens.json)", () => {
  it("contêiner: altura, fundo, borda inferior, padding e texto", () => {
    const c = cls(appHeaderStyles);
    expect(p.container.height).toBe("header-height");
    expect(c).toContain("h-(--prizm-header-height)");
    expect(c).toContain(`bg-${step(p.container.background)}`);
    expect(c).toContain(`border-${step(p.container.border)}`);
    expect(c).toContain("border-b");
    expect(c).toContain(`pl-${step(p.container.paddingLeft)}`);
    expect(c).toContain(`pr-${step(p.container.paddingRight)}`);
    expect(c).toContain(`md:gap-${step(p.container.gap)}`);
    expect(c).toContain(`text-${step(p.container.text)}`);
  });

  it("zonas: espaço entre as peças no desktop", () => {
    expect(cls(appHeaderAnchorStyles)).toContain(`md:gap-${step(p.anchor.gap)}`);
    expect(cls(appHeaderAccountStyles)).toContain(`md:gap-${step(p.account.gap)}`);
  });

  it("seletor de solução: visual do Select sm", () => {
    const c = cls(appLauncherTriggerStyles);
    expect(c).toContain(`h-${p.solutionTrigger.height.replace("/", "-")}`);
    expect(c).toContain(`bg-${step(p.solutionTrigger.background)}`);
    expect(c).toContain(`border-${step(p.solutionTrigger.border)}`);
    expect(c).toContain(`shadow-${step(p.solutionTrigger.shadow)}`);
    expect(c).toContain(`rounded-${step(p.solutionTrigger.radius)}`);
    expect(c).toContain(`px-${step(p.solutionTrigger.paddingX)}`);
    expect(c).toContain(textStyleClass(p.solutionTrigger.textStyle));
    expect(c).toContain(`hover:bg-${step(s.solutionTriggerHover.background)}`);
    expect(c).toContain(`hover:text-${step(s.solutionTriggerHover.text)}`);
  });

  it("usuário: texto xs, empresa em medium e chevron em muted-foreground", () => {
    expect(cls(appHeaderUserTextStyles)).toContain(textStyleClass(p.user.textStyle));
    const c = cls(appHeaderCompanyStyles);
    expect(c).toContain(`font-${step(p.user.companyWeight)}`);
    expect(c).toContain(`[&_svg]:text-${step(p.user.chevron)}`);
  });

  it("foco: anel ring de 3px com offset ring-offset de 2px no logo e no seletor", () => {
    for (const styles of [appHeaderLogoStyles, appLauncherTriggerStyles]) {
      const c = cls(styles);
      expect(c).toContain(`focus-visible:ring-[${s.focus.ringWidth}px]`);
      expect(c).toContain(`focus-visible:ring-${step(s.focus.ring)}`);
      expect(c).toContain(`focus-visible:ring-offset-${s.focus.ringOffsetWidth}`);
      expect(c).toContain(`focus-visible:ring-offset-${step(s.focus.ringOffset)}`);
    }
  });
});
