import type * as React from "react";
import type { PaginationVariantProps } from "./pagination.styles";

/** Faixa mostrada na página atual. `count` = itens da página (`end - start + 1`). */
export interface PaginationRange {
  start: number;
  end: number;
  count: number;
  total: number;
}

export interface PaginationProps
  extends Omit<React.ComponentProps<"nav">, "children">, PaginationVariantProps {
  /**
   * Current page (1-based).
   */
  page: number;
  /**
   * Total number of pages.
   */
  totalPages: number;
  /**
   * Called when the user selects a page (SPA). If omitted and `getHref` is also omitted, buttons still render but do nothing.
   */
  onPageChange?: (page: number) => void;
  /**
   * If provided, page links render as `<a href={getHref(page)}>` for SSR/navigation. When set, `onPageChange` is still called on click if provided (caller can preventDefault and use client-side logic).
   * @example (page) => `?page=${page}`
   */
  getHref?: (page: number) => string;
  /**
   * Mostra a navegação (setas e números). Some sozinha com uma página só, mesmo com `true`.
   * @default true
   */
  showNav?: boolean;
  /**
   * Show the Previous / Next buttons. Anterior some na primeira página e Próxima na última.
   * @default true
   */
  showPrevNext?: boolean;
  /**
   * Show the First / Last buttons (icons ChevronsLeft / ChevronsRight). Primeira some na primeira
   * página e Última na última.
   * @default false
   */
  showFirstLast?: boolean;
  /**
   * When true, only the arrows are shown, as icons (no page numbers). Useful for data tables with a rows-per-page selector.
   * @default false
   */
  iconsOnly?: boolean;
  /**
   * Show the chevron icons on Previous, Next, First and Last. With `false`, they show only the text.
   * Ignored in `iconsOnly` and in the `icon` / `icon-sm` sizes, where the arrows are icon only.
   * @default true
   */
  showIcons?: boolean;
  /**
   * Number of page numbers to show on each side of the current page (before ellipsis).
   * @default 1
   */
  siblingCount?: number;
  /**
   * Text of the Previous button. Hidden in `iconsOnly` and in the icon sizes (the button keeps its aria-label).
   * @default "Anterior"
   */
  prevLabel?: React.ReactNode;
  /**
   * Text of the Next button.
   * @default "Próxima"
   */
  nextLabel?: React.ReactNode;
  /**
   * Text of the First button.
   * @default "Primeira"
   */
  firstLabel?: React.ReactNode;
  /**
   * Text of the Last button.
   * @default "Última"
   */
  lastLabel?: React.ReactNode;
  /**
   * Accessible name of the navigation landmark.
   * @default "Paginação"
   */
  "aria-label"?: string;
  /**
   * Linhas por página. Com `onPageSizeChange`, aparece o seletor "Linhas por página".
   */
  pageSize?: number;
  /**
   * Opções do seletor de linhas por página.
   * @default [10, 25, 50, 100]
   */
  pageSizeOptions?: number[];
  /**
   * Chamado ao trocar as linhas por página. Volte para a página 1 ao receber.
   */
  onPageSizeChange?: (pageSize: number) => void;
  /**
   * Total de itens encontrados. Com `pageSize`, mostra "Mostrando 10 de 23" no grupo da esquerda:
   * quantos itens a página atual mostra, do total. Com 3 itens, "Mostrando 3 de 3".
   */
  totalItems?: number;
  /**
   * Rótulo do seletor.
   * @default "Linhas por página"
   */
  pageSizeLabel?: string;
  /**
   * Texto do total. Recebe a faixa da página (`start`, `end`), o `count` de itens dela e o `total`.
   * @default ({ count, total }) => `Mostrando ${count} de ${total}`
   * @example ({ start, end, total }) => `Mostrando ${start}–${end} de ${total}`
   */
  formatTotal?: (range: PaginationRange) => React.ReactNode;
}
