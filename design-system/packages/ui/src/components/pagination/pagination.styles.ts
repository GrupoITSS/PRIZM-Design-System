import { cva, type VariantProps } from "class-variance-authority";

/**
 * PRIZM Pagination — the items are the Prizm Button (`buttonVariants`): ghost for pages and
 * arrows, outline for the current page (decisions of 03/11/2026). Focus, hover, pressed and
 * disabled come from the Button. These styles only add what the Button doesn't have.
 */

export const paginationNavVariants = cva("mx-auto flex w-full justify-center", {
  variants: {},
  defaultVariants: {},
});

export const paginationListVariants = cva("flex flex-row items-center gap-1", {
  variants: {},
  defaultVariants: {},
});

/**
 * Pagination size, as in Figma (Size = default · sm · icon · icon-sm). `icon` and `icon-sm`
 * make everything square: page numbers and arrows (icon only).
 */
export const paginationSizes = ["default", "sm", "icon", "icon-sm"] as const;
export type PaginationSize = (typeof paginationSizes)[number];

/** Page number: never narrower than tall (`min-w-control-height-*`); square in icon sizes. */
export const paginationPageVariants = cva("", {
  variants: {
    size: {
      default: "min-w-control-height-md",
      sm: "min-w-control-height-sm",
      icon: "",
      "icon-sm": "",
    },
  },
  defaultVariants: { size: "default" },
});

/** Ellipsis sem ação (sem onPageChange e sem getHref): a altura de controle da marca, ícone em muted-foreground. Com ação, é um botão ghost que abre o Popover. */
export const paginationEllipsisVariants = cva(
  "flex shrink-0 items-center justify-center text-muted-foreground [&_svg]:pointer-events-none",
  {
    variants: {
      size: {
        default: "size-control-height-md [&_svg]:size-4",
        sm: "size-control-height-sm [&_svg]:size-3.5",
        icon: "size-control-height-md [&_svg]:size-4",
        "icon-sm": "size-control-height-sm [&_svg]:size-3.5",
      },
    },
    defaultVariants: { size: "default" },
  },
);

/** Public API: only size is exposed. */
export type PaginationVariantProps = { size?: VariantProps<typeof paginationPageVariants>["size"] };

/** Barra com o seletor de linhas por página e o total (GIES-2088). */
export const paginationBarStyles = "flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2";

/** Grupo da esquerda: "Linhas por página", o seletor, o separador e o total. */
export const paginationSummaryStyles =
  "flex flex-wrap items-center gap-x-3 gap-y-2 text-body-sm text-muted-foreground";

/** O seletor fica do tamanho do número. */
export const paginationPageSizeStyles = "w-auto min-w-16";

/** Na barra, a navegação vai para a direita. */
export const paginationBarNavStyles = "mx-0 w-auto justify-end";

/**
 * Tela estreita: a barra (ou o nav, sem a barra) é um contêiner, e as setas olham a largura dele,
 * não a da janela. Abaixo de 32rem (40rem com Primeira e Última), Anterior e Próxima ficam só com
 * o ícone, quadradas. A janela de páginas não muda.
 */
export const paginationContainerStyles = "@container/pagination";
export const paginationNavTextStyles = "hidden @lg/pagination:inline";
export const paginationNavTextWideStyles = "hidden @2xl/pagination:inline";
export const paginationNavCompactStyles =
  "@max-lg/pagination:aspect-square @max-lg/pagination:px-0";
export const paginationNavCompactWideStyles =
  "@max-2xl/pagination:aspect-square @max-2xl/pagination:px-0";

/**
 * Contêiner abaixo de 28rem: Primeira e Última saem (a janela já mostra a página 1 e a última).
 * Abaixo de 24rem: números, setas e reticências descem para `control-height-sm`, quadrados.
 */
export const paginationFirstLastStyles = "hidden @md/pagination:block";
export const paginationNarrowItemStyles =
  "@max-sm/pagination:h-control-height-sm @max-sm/pagination:min-w-control-height-sm @max-sm/pagination:px-0";
export const paginationNarrowEllipsisStyles = "@max-sm/pagination:size-control-height-sm";
