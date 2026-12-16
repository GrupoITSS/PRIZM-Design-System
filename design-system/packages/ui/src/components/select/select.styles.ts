import { cva, type VariantProps } from "class-variance-authority";

/**
 * PRIZM Select — estilos base usando tokens de `@grupoitss/prizm-tokens`.
 * Compatível com tema claro/escuro via variáveis CSS.
 *
 * Tamanhos, foco, erro e disabled iguais aos do Input (decisões de 21/10/2026): sm, md e lg em
 * `control-height`; anel de 2px em `ring` com a borda transparente; disabled com opacidade 50% (26/10/2026).
 *
 * Baseado no componente Select do shadcn/ui (Radix).
 */
const selectTriggerBase =
  "flex w-full items-center gap-2 justify-between rounded-md border border-input bg-input-background px-3 py-2 text-left font-normal text-foreground shadow-xs ring-offset-background data-[placeholder]:text-muted-foreground hover:bg-input-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent data-[state=open]:bg-input-background data-[state=open]:ring-2 data-[state=open]:ring-ring data-[state=open]:border-transparent aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive aria-invalid:data-[state=open]:border-destructive disabled:cursor-not-allowed disabled:opacity-50 [&>span]:min-w-0 [&>span]:flex-1 [&>span]:truncate [&>span]:text-left";

export const selectTriggerVariants = cva(selectTriggerBase, {
  variants: {
    size: {
      sm: "h-control-height-sm text-body-xs",
      /** Cockpit sheets/forms (PAS-2115 / PAS-2346). */
      md: "h-control-height-md text-body-sm",
      lg: "h-control-height-lg text-body-md md:text-body-sm",
    },
    /**
     * `default` tem borda e fundo de campo. `ghost` não tem borda nem fundo, usa a largura do
     * conteúdo e destaca só no hover e com a lista aberta (seletor de versão, barra de ferramentas).
     */
    variant: {
      default: "",
      ghost:
        "w-fit border-transparent bg-transparent shadow-none hover:bg-accent hover:text-accent-foreground data-[state=open]:bg-accent",
    },
  },
  defaultVariants: {
    size: "md",
    variant: "default",
  },
});

export type SelectTriggerVariantProps = VariantProps<
  typeof selectTriggerVariants
>;

/** Estilos do chevron do trigger: cor fixa, com ou sem valor (como o Figma, 26/10/2026). */
export const selectTriggerIconStyles = "size-4 text-muted-foreground";

/** Estilos do conteúdo do dropdown do Select (portal). */
export const selectContentStyles =
  "mt-2 data-[side=top]:mt-0 data-[side=top]:mb-2 relative z-50 max-h-[min(24rem,var(--radix-select-content-available-height))] min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-select-content-transform-origin]";

/** Estilos do viewport interno do Select (lista de opções). */
export const selectViewportStyles =
  "p-1 w-full min-w-[var(--radix-select-trigger-width)] max-h-[inherit] overflow-y-auto";

/** Estilos do item de opção do Select. */
export const selectItemStyles =
  "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-body-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

/** Estilos do label de grupo no dropdown (`Select.Label`). */
export const selectLabelStyles =
  "px-2 py-1.5 text-label-xs text-muted-foreground";

/** Estilos do separador de opções. */
export const selectSeparatorStyles = "-mx-1 my-1 h-px bg-border";

/** Estilos dos botões de scroll (quando a lista é longa). */
export const selectScrollButtonStyles =
  "flex cursor-default items-center justify-center py-1 text-muted-foreground";

/** Estilos do container do footer fixo do Select. */
export const selectFooterStyles = "p-1 pt-0";

/** Separador entre a lista de opções e o footer do Select. */
export const selectFooterSeparatorStyles = "mx-1 mb-1 h-px shrink-0 bg-border";

/** Estilos do item de ação no footer do Select. */
export const selectFooterItemStyles =
  "relative flex w-full cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-body-sm text-foreground outline-none transition-colors hover:bg-accent hover:text-accent-foreground";

/** Cabeçalho fixo da lista (título de seção), acima das opções. Par do footer. */
export const selectHeaderStyles = "p-1 pb-0";

/** Separador entre o cabeçalho e a lista de opções. */
export const selectHeaderSeparatorStyles = "mx-1 mt-1 h-px shrink-0 bg-border";
