import { cva } from "class-variance-authority";

/**
 * PRIZM Slider — controle de valor contínuo com suporte a tema e tokens.
 *
 * Tamanho único (polegar de 16px, trilho de 6px), como no Figma.
 * Usa tokens de `@grupoitss/prizm-tokens` para cores (`bg-muted`, `bg-primary`, etc.)
 * e funciona em modo claro/escuro via variáveis CSS.
 *
 * @see https://ui.shadcn.com/docs/components/slider
 */
export const sliderRootVariants = cva(
  "relative flex h-4 w-full touch-none select-none items-center disabled:cursor-not-allowed data-[disabled]:cursor-not-allowed",
);

export const sliderTrackVariants = cva(
  "relative h-1.5 w-full grow overflow-hidden rounded-full bg-muted",
);

export const sliderThumbVariants = cva(
  "group/thumb relative block h-4 w-4 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors shadow-sm " +
    // Hover: halo de 4px em color/accent no lugar da sombra (D3).
    "hover:shadow-none hover:ring-4 hover:ring-accent " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 " +
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 " +
    "data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed " +
    // Área de toque de 24 × 24px (WCAG 2.5.8), sem mudar o visual.
    "after:absolute after:left-1/2 after:top-1/2 after:size-6 after:-translate-x-1/2 after:-translate-y-1/2 after:content-['']",
);
