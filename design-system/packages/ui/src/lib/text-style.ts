/**
 * Tradução dos estilos de texto do Core (o `textStyle` dos mapas `*.tokens.json`) para as classes
 * do código. Usada pelos testes de mapa de tokens (DS-112).
 *
 * - `body/*`, `label/*` e `code/*` viram o utilitário do preset: `label/sm` → `text-label-sm`.
 *   O utilitário já leva tamanho, entrelinha, peso e espaçamento entre letras.
 * - `heading/*` não tem utilitário no preset: vira o tamanho do Tailwind mais `font-semibold`
 *   ou `font-bold`, com os mesmos valores do estilo (heading/2xs = 18/28/600 = `text-lg font-semibold`).
 */
const HEADING: Record<string, [string, string]> = {
  "heading/2xs": ["text-lg", "font-semibold"],
  "heading/xs": ["text-xl", "font-semibold"],
  "heading/sm": ["text-2xl", "font-bold"],
  "heading/md": ["text-3xl", "font-bold"],
  "heading/lg": ["text-4xl", "font-bold"],
  "heading/xl": ["text-5xl", "font-bold"],
};

/** Classe de tamanho do estilo, com o prefixo de variante opcional (`md:`, `data-[…]:`). */
export function textStyleClass(style: string, prefix = ""): string {
  const heading = HEADING[style];
  if (heading) return `${prefix}${heading[0]}`;
  if (!/^(body|label|code)\//.test(style)) throw new Error(`textStyle desconhecido: ${style}`);
  return `${prefix}text-${style.replace("/", "-")}`;
}

/**
 * Classe que carrega o peso de uma parte do mapa: o `fontWeight` de estado, quando o mapa tem um
 * (`font-weight/medium` → `font-medium`); senão, a do estilo (o utilitário já leva o peso; no
 * heading, `font-semibold`/`font-bold`).
 */
export function fontWeightClass(part: { fontWeight?: string; textStyle?: string }, prefix = ""): string {
  if (part.fontWeight) return `${prefix}font-${part.fontWeight.split("/").pop()}`;
  if (!part.textStyle) throw new Error("parte sem fontWeight nem textStyle");
  const heading = HEADING[part.textStyle];
  return heading ? `${prefix}${heading[1]}` : textStyleClass(part.textStyle, prefix);
}
