/**
 * PRIZM Table — styles use design tokens from @grupoitss/prizm-tokens.
 * Compatible with light/dark mode via :root and .dark CSS variables.
 *
 * Decisions of 06/11/2026 (Leonardo), as in Figma and in the current shadcn:
 * header 40px with 8px on the sides, in `foreground`, no wrapping; cell with 8px and wrapping
 * (product descriptions are long). Before, from pas-ui (older shadcn): 48px, 16px and 16px,
 * with the header in `muted-foreground`. DataTable keeps its own sizes, by className.
 */

export const tableWrapper = "relative w-full overflow-auto";
/**
 * Moldura opcional (`bordered`): a mesma do card do DataTable (`radius/2xl`, `color/border`,
 * `color/background`). A última linha do corpo perde a borda de baixo, que a moldura já desenha
 * (pedido 22 do CMS, 06/12/2026).
 */
export const tableWrapperBordered =
  "rounded-2xl border border-border bg-background [&_tbody>tr:last-child]:border-b-0";
export const tableBase = "w-full caption-bottom text-body-sm border-collapse";
export const tableHeader = "[&_tr]:border-b border-border";
export const tableBody = "[&_tr:last-child]:border-0";
export const tableFooter = "border-t border-border bg-muted/50 font-medium [&>tr]:last:border-b-0";
/**
 * Linha. Hover em `muted` a 50%. Linha selecionada (checkbox, DataTable) e linha pai aberta (com as
 * sub-linhas à mostra) em `accent`, também no hover (decisão de 18/11/2026). No Figma, Table / Cell
 * State=Selected.
 *
 * Linha destacada (DS-99, `data-highlighted`): `accent` por 2s e some em 1s, uma vez, com a
 * animação `prizm-row-highlight` (styles.css). Com prefers-reduced-motion, fica os mesmos 2s e some
 * sem transição. O destaque pode ser tirado a qualquer hora; o estado de selecionada e de aberta
 * já usa `accent`.
 */
export const tableRowHighlighted =
  "data-[highlighted=true]:animate-[prizm-row-highlight_3s_ease-out] motion-reduce:data-[highlighted=true]:[animation-timing-function:steps(1,start)]";
export const tableRow =
  "border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-accent data-[state=selected]:hover:bg-accent data-[expanded=true]:bg-accent data-[expanded=true]:hover:bg-accent " +
  tableRowHighlighted;
export const tableHead =
  "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]";
export const tableCell =
  "p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]";
export const tableCaption = "mt-4 text-body-sm text-muted-foreground";

/**
 * Botão de ordenar no cabeçalho (Table e DataTable, decisão de 17/11/2026). Ocupa o padding da
 * célula para o texto não mudar de lugar. No Figma, Table / Head com Show Sort e Sort Icon.
 */
export const tableSortButton =
  "-mx-2 inline-flex h-8 items-center gap-1 rounded-md px-2 font-medium text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0";

export const alignLeft = "text-left";
export const alignRight = "text-right";
export const alignCenter = "text-center";

/**
 * Linhas que expandem (decisão de 16/11/2026): coluna de 48px (`w-12`) com o Button ghost icon-sm
 * (32px) e o padding da célula (8px dos lados). A sub-linha recua a primeira coluna de dados para
 * 40px: o padding da célula (`spacing/2`) mais o recuo (`spacing/6`) e o espaço (`spacing/2`),
 * como a booleana Sub-row da Table / Cell no Figma.
 */
export const tableExpandHead = "w-12";
export const tableExpandCell = "w-12";
export const tableSubRowIndent = "pl-10";

/**
 * Decisões de 17/11/2026 (teste da tela da Proposta):
 * - uma densidade só: linha de 52px (`h-13`, com `p-2`), com a borda de 1px; é altura mínima,
 *   conteúdo maior cresce;
 * - texto cortado numa linha por padrão, com Tooltip quando corta; `wrap` na coluna quebra;
 * - números à direita com algarismos de largura fixa (`tabular-nums`), para os valores alinharem.
 */
export const tableCellMinHeight = "h-13";
export const tableCellTruncate = "max-w-0";
export const tableCellText = "block truncate";
export const tableCellNumeric = "tabular-nums";
