/**
 * Linha destacada (DS-99): rótulo que o leitor de tela anuncia quando linhas novas entram em
 * `highlightedRows`. Texto padrão: "Registro criado" ou "N registros criados".
 */
export type TableHighlightLabel = string | ((count: number) => string);

export function resolveHighlightLabel(label: TableHighlightLabel | undefined, count: number) {
  if (count <= 0) return "";
  if (typeof label === "function") return label(count);
  if (label !== undefined) return label;
  return count === 1 ? "Registro criado" : `${count} registros criados`;
}

/** Nome da animação do destaque (em styles.css); `onHighlightEnd` só dispara por ela. */
export const HIGHLIGHT_ANIMATION = "prizm-row-highlight";
