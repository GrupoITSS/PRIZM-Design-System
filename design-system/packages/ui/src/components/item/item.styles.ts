import { cva, type VariantProps } from "class-variance-authority";

/**
 * PRIZM Item — a versatile row container (media + content + actions).
 * Styles use design tokens from @grupoitss/prizm-tokens and support light/dark themes.
 *
 * Decisions of 06/11/2026 (Leonardo): variants default, outline and muted, as in Figma (badges and
 * file left the variant: badges is the `badges` prop, FileItem sets its own surface). Focus with
 * the Button ring (3px `ring`, 2px `ring-offset`): `ring/50` passed 3:1 in 1 of 12 themes.
 *
 * @see https://ui.shadcn.com/docs/components/item
 */
export const itemVariants = cva(
  [
    "group/item",
    "flex flex-wrap items-center space-between",
    "rounded-md border border-transparent",
    "text-body-sm outline-none transition-colors duration-100",
    "focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ring-offset",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-border bg-transparent",
        muted: "bg-muted/50",
      },
      size: {
        default: "gap-4 p-4",
        sm: "gap-2.5 px-4 py-3",
        xs: "gap-2 px-3 py-2 text-body-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ItemVariantProps = VariantProps<typeof itemVariants>;

/** Interactive Item without href renders as a <button>: reset the native button look. */
export const itemButtonStyles = "w-full cursor-pointer text-left font-[inherit]";

export const itemMediaVariants = cva(
  ["flex shrink-0 items-center justify-center gap-2", "[&_svg]:pointer-events-none"].join(" "),
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "bg-muted size-8 rounded-sm border [&_svg:not([class*='size-'])]:size-4",
        image: "size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type ItemMediaVariantProps = VariantProps<typeof itemMediaVariants>;

export const itemHeaderStyles = "flex basis-full items-center justify-between gap-2 ";
export const itemFooterStyles = "flex basis-full items-center justify-between gap-2";
// min-w-0 (03/12/2026, pedido do CMS): sem ele o conteúdo nunca encolhe abaixo do texto e a linha
// principal quebra. Com `wrap`, volta o comportamento antigo.
export const itemContentStyles =
  "flex min-w-0 flex-1 space-between flex-col gap-1 group-data-[wrap]/item:min-w-auto [&+[data-slot=item-meta]]:flex-none";
// Title and description follow the Item size: text/sm, and text/xs in size xs (Figma, 06/11/2026).
export const itemTitleStyles =
  "flex w-full min-w-0 items-center gap-2 text-label-sm leading-snug group-data-[size=xs]/item:text-label-xs";
/** Texto simples do título: trunca com reticências (text-overflow não vale para texto solto num flex). */
export const itemTitleTextStyles =
  "min-w-0 truncate group-data-[wrap]/item:overflow-visible group-data-[wrap]/item:whitespace-normal";
export const itemDescriptionStyles = [
  "text-muted-foreground line-clamp-2 text-balance text-body-sm leading-normal group-data-[size=xs]/item:text-body-xs",
  "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
].join(" ");
export const itemMetaStyles = "flex flex-none flex-col text-center";
export const itemActionsStyles = "flex flex-none items-center gap-2";

/**
 * Corpo clicável com `actions` fora (03/12/2026, pedido do CMS): a linha é um div com hover; o corpo
 * (media, conteúdo e meta) é o botão ou link principal. O anel de foco da linha aparece quando o
 * corpo tem foco, e o corpo não tem anel próprio.
 */
export const itemSeparateRootStyles = [
  "hover:bg-accent/50",
  "has-[[data-slot=item-target]:focus-visible]:ring-[3px]",
  "has-[[data-slot=item-target]:focus-visible]:ring-ring",
  "has-[[data-slot=item-target]:focus-visible]:ring-offset-2",
  "has-[[data-slot=item-target]:focus-visible]:ring-offset-ring-offset",
].join(" ");
export const itemTargetStyles = [
  "flex min-w-0 flex-1 cursor-pointer items-center text-left font-[inherit] outline-none",
  "group-data-[size=default]/item:gap-4 group-data-[size=sm]/item:gap-2.5 group-data-[size=xs]/item:gap-2",
  "group-data-[wrap]/item:min-w-auto",
].join(" ");
