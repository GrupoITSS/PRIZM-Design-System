import { cn } from "../../lib/cn";
import { buttonVariants } from "../button";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Ellipsis } from "../icons";
import * as React from "react";
import { Popover } from "../popover";
import { Select } from "../select";
import { Separator } from "../separator";
import {
  paginationBarNavStyles,
  paginationContainerStyles,
  paginationNavCompactStyles,
  paginationNavCompactWideStyles,
  paginationNavTextStyles,
  paginationNavTextWideStyles,
  paginationFirstLastStyles,
  paginationNarrowEllipsisStyles,
  paginationNarrowItemStyles,
  paginationBarStyles,
  paginationEllipsisVariants,
  paginationPageSizeStyles,
  paginationSummaryStyles,
  paginationListVariants,
  paginationNavVariants,
  paginationPageVariants,
  type PaginationSize,
} from "./pagination.styles";
import type { PaginationProps, PaginationRange } from "./pagination.types";

/** Returns array of page numbers and 'ellipsis' for rendering. */
function getPageItems(
  totalPages: number,
  page: number,
  siblingCount: number,
): (number | "ellipsis")[] {
  if (totalPages <= 0) return [];
  // Janela de tamanho fixo (GIES-2088): primeira, última, a atual com as vizinhas e duas
  // reticências somam 2 * siblingCount + 5 itens. Perto das pontas, a janela cresce para o lado
  // sem reticências, e a barra não muda de largura ao navegar.
  const slots = 2 * siblingCount + 5;
  if (totalPages <= slots) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const current = Math.min(Math.max(page, 1), totalPages);
  const edge = slots - 2; // números seguidos quando só há uma reticência
  const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i);
  if (current <= edge - siblingCount) {
    return [...range(1, edge), "ellipsis", totalPages];
  }
  if (current >= totalPages - edge + siblingCount + 1) {
    return [1, "ellipsis", ...range(totalPages - edge + 1, totalPages)];
  }
  return [
    1,
    "ellipsis",
    ...range(current - siblingCount, current + siblingCount),
    "ellipsis",
    totalPages,
  ];
}

const isSmall = (size: PaginationSize) => size === "sm" || size === "icon-sm";

type Nav = "first" | "previous" | "next" | "last";

/**
 * Reticências clicáveis (30/11/2026): abre um Popover só com as páginas que a janela esconde
 * daquele lado. A da esquerda lista as páginas antes da atual; a da direita, as depois dela.
 * Escolher uma página fecha o painel e leva o foco para a página atual.
 */
function PaginationMore({
  pages,
  renderPage,
  buttonClassName,
  onSelect,
}: {
  pages: number[];
  renderPage: (p: number) => React.ReactNode;
  buttonClassName: string;
  onSelect: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  const pickedRef = React.useRef(false);
  const from = pages[0];
  const to = pages[pages.length - 1];
  const range = from === to ? `página ${from}` : `páginas ${from} a ${to}`;
  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      size="auto"
      padding="sm"
      trigger={
        <button type="button" aria-label={`Mais páginas: ${range}`} className={buttonClassName}>
          <Ellipsis aria-hidden="true" />
        </button>
      }
      contentProps={{
        "aria-label": `Páginas escondidas: ${range}`,
        // Depois de escolher, o foco vai para a página atual (feito pelo Pagination), não para o gatilho.
        onCloseAutoFocus: (e) => {
          if (pickedRef.current) e.preventDefault();
          pickedRef.current = false;
        },
      }}
      content={
        <ul
          className="grid max-h-56 list-none gap-1 overflow-y-auto p-1"
          // Até 5 colunas: com menos páginas escondidas, o painel fica na largura do conteúdo.
          style={{ gridTemplateColumns: `repeat(${Math.min(pages.length, 5)}, minmax(0, 1fr))` }}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("button, a")) {
              pickedRef.current = true;
              onSelect();
              setOpen(false);
            }
          }}
        >
          {pages.map((p) => (
            <li key={p}>{renderPage(p)}</li>
          ))}
        </ul>
      }
    />
  );
}

/** Opções do seletor de linhas por página (decisão de 30/11/2026, GIES-2088). */
export const DEFAULT_PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

/** "Mostrando 10 de 23": quantos itens a página atual mostra, do total encontrado (30/11/2026). */
const defaultFormatTotal = ({ count, total }: PaginationRange) => `Mostrando ${count} de ${total}`;

const NAV_ARIA: Record<Nav, string> = {
  first: "Ir para a primeira página",
  previous: "Ir para a página anterior",
  next: "Ir para a próxima página",
  last: "Ir para a última página",
};

/**
 * Pagination do design system PRIZM. API 100% baseada em props: informe a página atual, o total de
 * páginas e `onPageChange` ou `getHref`. Os itens são o Button do Prizm (ghost; outline na atual).
 *
 * - `size`: `default` | `sm` | `icon` | `icon-sm`. Em `icon` e `icon-sm`, números quadrados e setas só com ícone.
 * - `iconsOnly`: só as setas, com ícone (tabelas). `showIcons={false}`: setas só com texto.
 * - A página atual tem `aria-current="page"` e não é desabilitada. Nas pontas a seta some:
 *   Anterior e Primeira na primeira página, Próxima e Última na última. Com uma página só, some a
 *   navegação inteira (o resumo, se houver, continua). Se a seta que sumiu tinha o foco, ele vai
 *   para a página atual.
 * - As reticências abrem um Popover só com as páginas que a janela esconde daquele lado: a da
 *   esquerda lista as anteriores à atual, a da direita, as posteriores. Sem `onPageChange` e sem
 *   `getHref`, ficam como ícone, sem ação.
 * - Resumo: "Mostrando 10 de 23" = itens da página atual do total encontrado.
 *
 * @see [Pagination — shadcn/ui](https://ui.shadcn.com/docs/components/pagination) — Documentação de referência.
 */
function Pagination({
  page,
  totalPages,
  onPageChange,
  getHref,
  showNav = true,
  showPrevNext = true,
  showFirstLast = false,
  iconsOnly = false,
  showIcons = true,
  siblingCount = 1,
  prevLabel = "Anterior",
  nextLabel = "Próxima",
  firstLabel = "Primeira",
  lastLabel = "Última",
  size: sizeProp,
  className,
  "aria-label": ariaLabel = "Paginação",
  pageSize: rowsPerPage,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  onPageSizeChange,
  totalItems,
  pageSizeLabel = "Linhas por página",
  formatTotal = defaultFormatTotal,
  ...navProps
}: PaginationProps) {
  const size: PaginationSize = sizeProp ?? "default";
  // Uma página só: nada que sugira trocar de página (nem setas, nem números, nem reticências).
  const hasPages = totalPages > 1;
  const navVisible = showNav && hasPages;
  const pageItems = iconsOnly || !navVisible ? [] : getPageItems(totalPages, page, siblingCount);
  const isFirst = page <= 1;
  const isLast = page >= totalPages;
  // Arrows are icon only in iconsOnly and in the icon sizes (Figma: Size = icon · icon-sm).
  const arrowsIconOnly = iconsOnly || size === "icon" || size === "icon-sm";
  const arrowSize = arrowsIconOnly
    ? isSmall(size)
      ? "icon-sm"
      : "icon"
    : isSmall(size)
      ? "sm"
      : "default";
  const pageSize = size;

  // Combinações inválidas (decisão de 03/11): avisos só em desenvolvimento.
  const vazio = iconsOnly && !showPrevNext;
  const inerte = !onPageChange && !getHref;
  React.useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    if (vazio) {
      console.warn(
        "Pagination: iconsOnly com showPrevNext={false} não mostra nada. Deixe as setas, ou não renderize o Pagination.",
      );
    }
    if (inerte) {
      console.warn("Pagination: sem onPageChange e sem getHref, os botões não fazem nada.");
    }
  }, [vazio, inerte]);

  const navRef = React.useRef<HTMLElement>(null);
  // Anterior e Próxima somem nas pontas. Se o foco estava na seta que sumiu, ele vai para a página
  // atual (ou para a seta que sobrou, em iconsOnly), em vez de cair no início da página (WCAG 2.4.3).
  const refocusRef = React.useRef<Nav | "page" | null>(null);
  React.useEffect(() => {
    const kind = refocusRef.current;
    if (!kind) return;
    refocusRef.current = null;
    const root = navRef.current;
    if (!root || root.contains(document.activeElement)) return;
    const opposite = kind === "next" || kind === "last" ? "previous" : "next";
    (
      root.querySelector<HTMLElement>("[aria-current=page]") ??
      root.querySelector<HTMLElement>(`[data-nav=${opposite}]`)
    )?.focus();
  }, [page]);

  const go = (target: number, kind?: Nav) => (e: React.MouseEvent) => {
    if (target === page || target < 1 || target > totalPages) {
      e.preventDefault();
      return;
    }
    if (getHref && !onPageChange) return; // plain navigation via href
    e.preventDefault();
    if (kind && (target === 1 || target === totalPages)) refocusRef.current = kind;
    onPageChange?.(target);
  };

  const renderPage = (p: number) => {
    const isActive = p === page;
    const className = cn(
      buttonVariants({ variant: isActive ? "outline" : "ghost", size: pageSize }),
      paginationPageVariants({ size: pageSize }),
      !arrowsIconOnly && paginationNarrowItemStyles,
    );
    const href = getHref?.(p);
    if (href != null) {
      return (
        <a
          href={href}
          aria-current={isActive ? "page" : undefined}
          className={className}
          onClick={go(p)}
        >
          {p}
        </a>
      );
    }
    return (
      <button
        type="button"
        aria-current={isActive ? "page" : undefined}
        className={className}
        onClick={go(p)}
      >
        {p}
      </button>
    );
  };

  const renderNav = (kind: Nav) => {
    const target =
      kind === "first"
        ? 1
        : kind === "previous"
          ? page - 1
          : kind === "next"
            ? page + 1
            : totalPages;
    const Icon = {
      first: ChevronsLeft,
      previous: ChevronLeft,
      next: ChevronRight,
      last: ChevronsRight,
    }[kind];
    const label = { first: firstLabel, previous: prevLabel, next: nextLabel, last: lastLabel }[
      kind
    ];
    const iconAtStart = kind === "first" || kind === "previous";
    const icon = arrowsIconOnly || showIcons ? <Icon aria-hidden="true" /> : null;
    // Sem espaço (contêiner estreito), o texto some e a seta fica só com o ícone, quadrada.
    // O nome continua no aria-label. Com Primeira e Última, o limite é maior.
    const text = arrowsIconOnly ? null : (
      <span className={showFirstLast ? paginationNavTextWideStyles : paginationNavTextStyles}>
        {label}
      </span>
    );
    const content = iconAtStart ? (
      <>
        {icon}
        {text}
      </>
    ) : (
      <>
        {text}
        {icon}
      </>
    );
    const className = cn(
      buttonVariants({ variant: "ghost", size: arrowSize }),
      !arrowsIconOnly &&
        (showFirstLast ? paginationNavCompactWideStyles : paginationNavCompactStyles),
    );
    const href = getHref?.(target);
    if (href != null) {
      return (
        <a
          href={href}
          data-nav={kind}
          aria-label={NAV_ARIA[kind]}
          className={className}
          onClick={go(target, kind)}
        >
          {content}
        </a>
      );
    }
    return (
      <button
        type="button"
        data-nav={kind}
        aria-label={NAV_ARIA[kind]}
        className={className}
        onClick={go(target, kind)}
      >
        {content}
      </button>
    );
  };

  const showPageSize = onPageSizeChange != null && rowsPerPage != null;
  const showTotal = totalItems != null && rowsPerPage != null;
  const options = pageSizeOptions.includes(rowsPerPage ?? -1)
    ? pageSizeOptions
    : [...pageSizeOptions, rowsPerPage ?? 0].filter(Boolean).sort((a, b) => a - b);
  const start = showTotal && totalItems > 0 ? (page - 1) * (rowsPerPage ?? 0) + 1 : 0;
  const end = showTotal ? Math.min(page * (rowsPerPage ?? 0), totalItems ?? 0) : 0;
  const count = Math.max(0, end - start + (start > 0 ? 1 : 0));

  const nav = (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className={cn(
        paginationNavVariants(),
        showPageSize || showTotal
          ? paginationBarNavStyles
          : cn(!arrowsIconOnly && paginationContainerStyles, className),
      )}
      {...navProps}
    >
      <ul className={cn(paginationListVariants(), !arrowsIconOnly && "@max-sm/pagination:gap-0")}>
        {showFirstLast && !isFirst && (
          <li className={arrowsIconOnly ? undefined : paginationFirstLastStyles}>
            {renderNav("first")}
          </li>
        )}
        {showPrevNext && !isFirst && <li>{renderNav("previous")}</li>}

        {pageItems.map((item, i) => {
          if (item !== "ellipsis") return <li key={item}>{renderPage(item)}</li>;
          // Páginas que esta reticência esconde: entre o número antes dela e o número depois.
          const before = pageItems[i - 1];
          const after = pageItems[i + 1];
          const hidden =
            typeof before === "number" && typeof after === "number"
              ? Array.from({ length: after - before - 1 }, (_, k) => before + 1 + k)
              : [];
          return (
            // eslint-disable-next-line @eslint-react/no-array-index-key -- positional list, items have no stable id
            <li key={`ellipsis-${i}`}>
              {hidden.length > 0 && !inerte ? (
                <PaginationMore
                  pages={hidden}
                  renderPage={renderPage}
                  onSelect={() => {
                    refocusRef.current = "page";
                  }}
                  buttonClassName={cn(
                    buttonVariants({ variant: "ghost", size: pageSize }),
                    paginationPageVariants({ size: pageSize }),
                    !arrowsIconOnly && paginationNarrowItemStyles,
                    "text-muted-foreground [&_svg]:size-4",
                  )}
                />
              ) : (
                <span
                  className={cn(
                    paginationEllipsisVariants({ size }),
                    !arrowsIconOnly && paginationNarrowEllipsisStyles,
                  )}
                >
                  <Ellipsis aria-hidden="true" />
                  <span className="sr-only">Mais páginas</span>
                </span>
              )}
            </li>
          );
        })}

        {showPrevNext && !isLast && <li>{renderNav("next")}</li>}
        {showFirstLast && !isLast && (
          <li className={arrowsIconOnly ? undefined : paginationFirstLastStyles}>
            {renderNav("last")}
          </li>
        )}
      </ul>
    </nav>
  );

  if (!showPageSize && !showTotal) return navVisible ? nav : null;

  // Barra (GIES-2088): à esquerda, "Linhas por página" e o total num grupo, com um separador entre
  // os dois; à direita, a navegação. Na mesma linha; em tela estreita, quebra.
  return (
    <div
      data-slot="pagination-bar"
      className={cn(paginationBarStyles, paginationContainerStyles, className)}
    >
      <div data-slot="pagination-summary" className={paginationSummaryStyles}>
        {showPageSize ? (
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="whitespace-nowrap">
              {pageSizeLabel}
            </span>
            <Select
              size="sm"
              aria-label={pageSizeLabel}
              className={paginationPageSizeStyles}
              value={String(rowsPerPage)}
              onChange={(v) => {
                const next = Number(v);
                if (v != null && next !== rowsPerPage) onPageSizeChange?.(next);
              }}
              options={options.map((o) => ({
                value: String(o),
                label: String(o),
              }))}
            />
          </div>
        ) : null}
        {showPageSize && showTotal ? (
          <Separator orientation="vertical" className="h-4 @max-sm/pagination:hidden" />
        ) : null}
        {showTotal ? (
          <span role="status" data-slot="pagination-total" className="whitespace-nowrap">
            {formatTotal({ start, end, count, total: totalItems ?? 0 })}
          </span>
        ) : null}
      </div>
      {navVisible ? nav : null}
    </div>
  );
}

Pagination.displayName = "Pagination";

export { Pagination };
