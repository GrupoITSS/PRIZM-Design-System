import { cva } from "class-variance-authority";

/**
 * PRIZM ScrollArea — estilos base usando tokens de `@grupoitss/prizm-tokens`.
 * Compatível com tema claro/escuro via variáveis CSS.
 *
 * Barra de 10px (w-2.5, h-2.5) com 2px de padding: o polegar fica com 6px, como no Figma.
 *
 * Baseado no componente ScrollArea do shadcn/ui (Radix).
 */
/**
 * Raiz com borda de 1px e `radius/md`, como no Figma. O `className` sobrescreve os dois
 * (`rounded-lg`, `border-0`), porque passa pelo `cn`.
 */
export const scrollAreaRootClasses =
  "relative overflow-hidden rounded-md border bg-background text-foreground";

export const scrollAreaViewportClasses =
  "h-full w-full rounded-[inherit] [&>[data-slot=scroll-area-content]]:h-full [&>[data-slot=scroll-area-content]]:w-full";

export const scrollBarClasses = cva("flex touch-none select-none transition-colors", {
  variants: {
    orientation: {
      vertical: "h-full w-2.5 p-[2px] data-[state=hidden]:opacity-0",
      horizontal: "h-2.5 flex-col p-[2px] data-[state=hidden]:opacity-0",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

export const scrollBarThumbClasses =
  "relative flex-1 rounded-full bg-border before:absolute before:left-1/2 before:top-1/2 before:h-full before:w-full before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:content-['']";
