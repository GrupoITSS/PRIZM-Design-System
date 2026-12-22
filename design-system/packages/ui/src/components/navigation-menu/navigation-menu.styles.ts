import { cva, type VariantProps } from "class-variance-authority";

/**
 * Estilos base do NavigationMenu PRIZM.
 * Classes adaptadas do componente original shadcn/ui,
 * utilizando tokens utilitários (bg-*, text-*, border-*, etc.).
 */

export const navigationMenuRootStyles =
  "relative z-10 flex max-w-max flex-1 items-center justify-center";

export const navigationMenuListStyles =
  "group flex flex-1 list-none items-center justify-center space-x-1";

export const navigationMenuContentStyles =
  "left-0 top-0 w-full data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 md:absolute md:w-auto";

/** Painel posicionado sob o trigger (sem viewport compartilhado). */
export const navigationMenuContentInlineStyles =
  "absolute left-0 top-full z-50 mt-1.5 w-auto min-w-[12rem] overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95";

export const navigationMenuListItemStyles =
  "relative flex w-full cursor-default select-none items-center rounded-sm py-2 pl-2 pr-8 text-left text-body-sm text-foreground outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground disabled:pointer-events-none disabled:opacity-50";

/** Cartão do painel em grade (mega menu): mesmo destaque e raio do item de lista. */
export const navigationMenuCardStyles =
  "block select-none space-y-1 rounded-sm p-3 leading-none no-underline outline-none transition-colors hover:bg-accent focus:bg-accent hover:[&_.text-muted-foreground]:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground";

export const navigationMenuCardHighlightStyles =
  "bg-accent/40 hover:bg-accent/60 focus:bg-accent/60 hover:[&_.text-muted-foreground]:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground";

/**
 * Cartão com subitens (P2, 16/12/2026): o cartão deixa de ser um link só. O título é o link
 * principal e cada subitem é um link próprio, todos com foco do teclado.
 */
export const navigationMenuCardGroupStyles = "block space-y-1 rounded-sm p-3 leading-none";

export const navigationMenuCardTitleLinkStyles =
  "rounded-sm text-label-sm leading-none text-popover-foreground outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ring-offset";

export const navigationMenuSubLinkStyles =
  "rounded-sm text-body-xs text-muted-foreground underline-offset-2 outline-none hover:text-popover-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ring-offset";

export const navigationMenuViewportWrapperStyles = "absolute left-0 top-full flex justify-center";

export const navigationMenuViewportStyles =
  "origin-top-center relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 md:w-[var(--radix-navigation-menu-viewport-width)]";

export const navigationMenuIndicatorStyles =
  "top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in";

export const navigationMenuIndicatorInnerStyles =
  "relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md";

/**
 * CVA para o gatilho (trigger) do NavigationMenu. Altura pelo `control-height` da marca e anel de
 * foco do Prizm, como o Button `ghost` (decisão de 16/12/2026, DS-114).
 */
export const navigationMenuTriggerVariants = cva(
  "group inline-flex h-control-height-md w-max items-center justify-center rounded-md bg-background px-4 py-2 text-label-sm transition-colors hover:bg-accent hover:text-accent-foreground hover:[&_.text-muted-foreground]:text-accent-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ring-offset disabled:pointer-events-none disabled:opacity-50 data-[state=open]:text-accent-foreground data-[state=open]:[&_.text-muted-foreground]:text-accent-foreground data-[state=open]:bg-accent/50 data-[state=open]:hover:bg-accent",
);

export type NavigationMenuTriggerVariantProps = VariantProps<typeof navigationMenuTriggerVariants>;
