import { cva, type VariantProps } from "class-variance-authority";

/**
 * PRIZM ButtonGroup — estilos base usando tokens de @grupoitss/prizm-tokens.
 * Agrupa botões com bordas compartilhadas e suporte a orientação horizontal/vertical.
 *
 * @see https://ui.shadcn.com/docs/components/radix/button-group
 */
const buttonGroupBase =
  "flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 [&>*]:focus-visible:relative [&>*]:focus-visible:z-10 [&>*>[data-slot=button]]:focus-visible:relative [&>*>[data-slot=button]]:focus-visible:z-10 [&>span:has(>[data-slot=button])]:inline-flex [&>[data-slot=input-with-icon]]:flex-1 [&>*:has(>input:focus-visible)]:z-10 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1";

export const buttonGroupVariants = cva(buttonGroupBase, {
  variants: {
    orientation: {
      // O mesmo vale para o botão dentro de um envoltório (o <span> que o Tooltip pede no botão
      // desativado): o filho direto não é o botão (pedido 15 do CMS, 06/12/2026).
      horizontal: [
        "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none",
        "[&>*:not(:first-child)>[data-slot=button]]:rounded-l-none [&>*:not(:first-child)>[data-slot=button]]:border-l-0 [&>*:not(:last-child)>[data-slot=button]]:rounded-r-none",
        // Input com ícone: o campo vem dentro de um div[data-slot=input-with-icon] (pedido 18).
        "[&>*:not(:first-child)>input]:rounded-l-none [&>*:not(:first-child)>input]:border-l-0 [&>*:not(:last-child)>input]:rounded-r-none",
      ].join(" "),
      vertical: [
        "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none",
        "[&>*:not(:first-child)>[data-slot=button]]:rounded-t-none [&>*:not(:first-child)>[data-slot=button]]:border-t-0 [&>*:not(:last-child)>[data-slot=button]]:rounded-b-none",
        "[&>*:not(:first-child)>input]:rounded-t-none [&>*:not(:first-child)>input]:border-t-0 [&>*:not(:last-child)>input]:rounded-b-none",
      ].join(" "),
    },
  },
  defaultVariants: {
    orientation: "horizontal",
  },
});

export type ButtonGroupVariantProps = VariantProps<typeof buttonGroupVariants>;

/** Classes para o texto/label dentro do grupo (ButtonGroupText). */
export const buttonGroupTextClass =
  "bg-muted shadow-xs flex items-center gap-2 rounded-md border px-4 text-sm font-medium [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none";

/**
 * Classes para o separador dentro do grupo (ButtonGroupSeparator). A cor segue a variante do
 * botão anterior, pelo `data-variant` que o Button põe (B3, 17/11/2026): `primary-foreground` a
 * 20% sobre os fundos cheios (default e destructive) e `border` nos outros (secondary). Com o
 * botão dentro de um envoltório (o `<span>` do Tooltip), vale a variante do botão de dentro. No
 * Outline, o grupo não usa separador: a borda já separa.
 */
export const buttonGroupSeparatorClass = [
  "bg-border [[data-variant=default]+&]:bg-primary-foreground/20 [[data-variant=destructive]+&]:bg-primary-foreground/20 relative !m-0 self-stretch min-w-px min-h-px",
  // O Separator vertical vem com h-full, que num grupo sem altura definida não estica: a linha
  // ficava com 1px de altura e só o vão aparecia. Com altura auto, o self-stretch vale.
  "data-[orientation=vertical]:h-auto",
  // Botão dentro de um envoltório (o <span> do Tooltip): a variante vem do botão de dentro.
  "[*:has(>[data-variant=default])+&]:bg-primary-foreground/20 [*:has(>[data-variant=destructive])+&]:bg-primary-foreground/20",
].join(" ");
