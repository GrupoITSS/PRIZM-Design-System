/**
 * PRIZM Carousel — wrapper for Embla carousel.
 * Uses tokens from @grupoitss/prizm-tokens (border-border, bg-background, etc.) via Tailwind classes.
 *
 * Base layout classes são simples o suficiente para não exigir CVA,
 * mas ficam aqui centralizadas para manter consistência com outros componentes.
 */
import type {
  CarouselControlsPosition,
  CarouselOrientation,
  CarouselSlidesPerView,
} from "./carousel.types";

/** Anel do Button (color/ring, com vão de 2px em color/ring-offset). */
const focusRing =
  "focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ring-offset";

// Na vertical, a altura vem do pai (h-full em cadeia) ou de uma altura em contentClassName:
// sem altura definida, os slides aparecem todos de uma vez e não há o que rolar.
export const carouselRootStyles = (orientation: CarouselOrientation): string =>
  [
    "relative rounded-xl outline-none",
    focusRing,
    orientation === "vertical" ? "flex h-full flex-col" : "",
  ].join(" ");

export const carouselBodyStyles = (orientation: CarouselOrientation): string =>
  orientation === "vertical" ? "flex min-h-0 flex-1 items-center gap-2" : "";

/** Área dos slides: as setas se centralizam nela, e não na raiz, que inclui indicadores e contador. */
export const carouselAreaStyles = (orientation: CarouselOrientation): string =>
  orientation === "vertical" ? "relative h-full min-w-0 flex-1" : "relative";

export const carouselViewportStyles = (orientation: CarouselOrientation): string =>
  orientation === "vertical" ? "h-full overflow-hidden" : "overflow-hidden";

export const carouselContentStyles = (orientation: CarouselOrientation): string =>
  ["flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 h-full flex-col"].join(" ");

const slidesPerViewStyles: Record<CarouselSlidesPerView, string> = {
  1: "basis-full",
  2: "basis-1/2",
  3: "basis-1/3",
};

export const carouselItemStyles = (
  orientation: CarouselOrientation,
  slidesPerView: CarouselSlidesPerView = 1,
): string =>
  [
    "min-w-0 shrink-0 grow-0",
    slidesPerViewStyles[slidesPerView],
    orientation === "horizontal" ? "pl-4" : "min-h-0 pt-4",
  ].join(" ");

// Dentro do slide, o fundo é color/background: o color/input-background do Button outline é
// branco a 4% no escuro, e a seta sumiria sobre uma imagem.
const controlBase = (position: CarouselControlsPosition): string =>
  position === "inside" ? "absolute rounded-full bg-background" : "absolute rounded-full";

export const carouselPreviousButtonStyles = (
  orientation: CarouselOrientation,
  position: CarouselControlsPosition = "outside",
): string => {
  const inside = position === "inside";
  return [
    controlBase(position),
    orientation === "horizontal"
      ? `top-1/2 -translate-y-1/2 ${inside ? "left-2" : "right-full mr-4"}`
      : `left-1/2 -translate-x-1/2 ${inside ? "top-2" : "bottom-full mb-4"}`,
  ].join(" ");
};

export const carouselNextButtonStyles = (
  orientation: CarouselOrientation,
  position: CarouselControlsPosition = "outside",
): string => {
  const inside = position === "inside";
  return [
    controlBase(position),
    orientation === "horizontal"
      ? `top-1/2 -translate-y-1/2 ${inside ? "right-2" : "left-full ml-4"}`
      : `left-1/2 -translate-x-1/2 ${inside ? "bottom-2" : "top-full mt-4"}`,
  ].join(" ");
};

/** Na vertical, os indicadores ficam à direita: embaixo está a seta. */
export const carouselIndicatorsStyles = (orientation: CarouselOrientation): string =>
  orientation === "vertical" ? "flex flex-col justify-center" : "mt-2 flex justify-center";

/** Área clicável de 24px (WCAG 2.5.8) em volta do ponto de 8px. */
export const carouselIndicatorStyles =
  "group/indicator flex size-control-height-xs shrink-0 cursor-pointer items-center justify-center rounded-full outline-none";

export const carouselIndicatorDotStyles = (active: boolean): string =>
  [
    "size-2 rounded-full border border-border",
    active ? "bg-primary" : "bg-muted",
    "group-focus-visible/indicator:ring-[3px] group-focus-visible/indicator:ring-ring group-focus-visible/indicator:ring-offset-2 group-focus-visible/indicator:ring-offset-ring-offset",
  ].join(" ");

/** Na vertical com setas do lado de fora, o contador desce para depois da seta de baixo. */
export const carouselCounterStyles = (belowControl: boolean): string =>
  ["text-center text-body-sm text-muted-foreground", belowControl ? "mt-14" : "mt-2"].join(" ");
