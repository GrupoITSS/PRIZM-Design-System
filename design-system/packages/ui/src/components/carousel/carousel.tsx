import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "../icons";

import { cn } from "../../lib/cn";
import { Button } from "../button";
import {
  carouselAreaStyles,
  carouselBodyStyles,
  carouselContentStyles,
  carouselCounterStyles,
  carouselIndicatorDotStyles,
  carouselIndicatorsStyles,
  carouselIndicatorStyles,
  carouselItemStyles,
  carouselNextButtonStyles,
  carouselPreviousButtonStyles,
  carouselRootStyles,
  carouselViewportStyles,
} from "./carousel.styles";
import type {
  CarouselContextValue,
  CarouselItemConfig,
  CarouselOptions,
  CarouselProps,
} from "./carousel.types";

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel(): CarouselContextValue {
  const context = React.use(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }

  return context;
}

const PREVIOUS = '[data-slot="carousel-previous"]';
const NEXT = '[data-slot="carousel-next"]';
const INDICATOR = '[data-slot="carousel-indicator"]';

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Com movimento reduzido no sistema, o Embla troca de slide sem animação (duration 0). */
function withReducedMotion(opts: CarouselOptions): CarouselOptions {
  // Some environments (jsdom) have no matchMedia, and Embla calls it for any breakpoint.
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return opts;
  return { ...opts, breakpoints: { [REDUCED_MOTION]: { duration: 0 }, ...opts?.breakpoints } };
}

/**
 * Carousel — componente de carrossel do design system PRIZM.
 *
 * Construído em cima de `embla-carousel-react`, espelhando o componente
 * Carousel oficial do shadcn/ui.
 *
 * **Uso recomendado (API por props):**
 *
 * ```tsx
 * <Carousel
 *   aria-label="Destaques"
 *   items={[
 *     { content: "Slide 1" },
 *     { content: "Slide 2" },
 *   ]}
 * />
 * ```
 *
 * **API por composição (escape hatch):**
 *
 * ```tsx
 * <Carousel aria-label="Destaques">
 *   <CarouselContent>
 *     <CarouselItem>Slide 1</CarouselItem>
 *     <CarouselItem>Slide 2</CarouselItem>
 *   </CarouselContent>
 *   <CarouselPrevious />
 *   <CarouselNext />
 * </Carousel>
 * ```
 *
 * Para casos avançados, use `opts`, `plugins` e `setApi` para acessar a API do Embla.
 *
 * @see https://ui.shadcn.com/docs/components/carousel
 * @see https://www.embla-carousel.com/
 */
const Carousel = ({
  orientation = "horizontal",
  slidesPerView = 1,
  controlsPosition = "outside",
  opts,
  setApi,
  plugins,
  className,
  children,
  items,
  showControls = true,
  showIndicators = false,
  showCounter = false,
  contentClassName,
  itemClassName,
  onKeyDown,
  ref,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & CarouselProps & { ref?: React.Ref<HTMLDivElement> }) => {
  const [carouselRef, api] = useEmblaCarousel(
    withReducedMotion({
      // Embla centers by default: with 2 slides per view it would stop at half slides.
      ...(slidesPerView > 1 ? { align: "start" as const } : null),
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    }),
    plugins,
  );
  const rootRef = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
  // Which arrow takes the focus after the focused one leaves the screen.
  const focusAfterRef = React.useRef<string | null>(null);

  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [scrollSnapsCount, setScrollSnapsCount] = React.useState(0);

  // Copies the Embla instance's state (an external system) into React state.
  // It runs from Embla's events and once when the instance is ready.
  const onSelect = React.useCallback((emblaApi: CarouselContextValue["api"]) => {
    if (!emblaApi) return;

    // The arrow is removed at the first and last slides (same rule as Pagination). If it has the
    // focus, the focus goes to the opposite arrow instead of dropping to <body>.
    const focused = rootRef.current?.contains(document.activeElement)
      ? document.activeElement
      : null;
    if (focused?.matches(NEXT) && !emblaApi.canScrollNext()) focusAfterRef.current = PREVIOUS;
    else if (focused?.matches(PREVIOUS) && !emblaApi.canScrollPrev()) focusAfterRef.current = NEXT;

    /* eslint-disable @eslint-react/set-state-in-effect */
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setScrollSnapsCount(emblaApi.scrollSnapList().length);
    setCurrentIndex(emblaApi.selectedScrollSnap());
    /* eslint-enable @eslint-react/set-state-in-effect */
  }, []);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;

    // Only from the carousel itself or its controls: inside a slide the arrows belong to the
    // content (the cursor of a text field, a Slider, Tabs).
    const target = event.target as HTMLElement;
    if (target !== event.currentTarget && !target.closest(`${PREVIOUS}, ${NEXT}, ${INDICATOR}`))
      return;

    const horizontal = orientation === "horizontal";
    if (event.key === (horizontal ? "ArrowLeft" : "ArrowUp")) {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === (horizontal ? "ArrowRight" : "ArrowDown")) {
      event.preventDefault();
      scrollNext();
    }
  };

  React.useEffect(() => {
    if (!focusAfterRef.current) return;
    rootRef.current
      ?.querySelector<HTMLElement>(focusAfterRef.current)
      ?.focus({ preventScroll: true });
    focusAfterRef.current = null;
  }, [canScrollPrev, canScrollNext]);

  React.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);

  React.useEffect(() => {
    if (!api) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect -- see onSelect
    onSelect(api);
    api.on("reInit", onSelect);
    api.on("select", onSelect);

    return () => {
      api.off("reInit", onSelect);
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  const resolvedOrientation = orientation || (opts?.axis === "y" ? "vertical" : "horizontal");

  const useSimplifiedAPI = Array.isArray(items) && items.length > 0;
  const slidesCount = items?.length ?? 0;

  // Without arrows and dots, only dragging is left: the carousel itself takes the focus.
  const onlyDrag = useSimplifiedAPI && slidesCount > 1 && !showControls && !showIndicators;
  const named = Boolean(props["aria-label"] ?? props["aria-labelledby"]);
  const noHeight =
    resolvedOrientation === "vertical" && scrollSnapsCount === 1 && slidesCount > slidesPerView;

  React.useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    if (!named) {
      console.warn(
        "Carousel: carrossel sem nome acessível. Passe aria-label ou aria-labelledby com o que ele mostra.",
      );
    }
  }, [named]);

  React.useEffect(() => {
    if (process.env.NODE_ENV === "production" || !onlyDrag) return;
    console.warn(
      "Carousel: showControls={false} sem showIndicators deixa só o arraste. Ligue um dos dois para quem não consegue arrastar.",
    );
  }, [onlyDrag]);

  React.useEffect(() => {
    if (process.env.NODE_ENV === "production" || !noHeight) return;
    console.warn(
      'Carousel: orientation="vertical" sem altura mostra todos os slides de uma vez. Dê altura ao elemento pai ou passe contentClassName (ex.: "h-80").',
    );
  }, [noHeight]);

  const position = `Slide ${currentIndex + 1} de ${scrollSnapsCount}`;
  // With autoplay, announcing every change would talk over the page.
  const autoplay = plugins?.some((plugin) => plugin.name === "autoplay") ?? false;
  const counterVisible = useSimplifiedAPI && showCounter;

  return (
    <CarouselContext
      value={{
        carouselRef,
        api,
        opts,
        orientation: resolvedOrientation,
        slidesPerView,
        controlsPosition,
        items,
        showControls,
        showIndicators,
        showCounter,
        contentClassName,
        itemClassName,
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        ref={rootRef}
        className={cn(carouselRootStyles(resolvedOrientation), className)}
        data-slot="carousel"
        role="region"
        aria-roledescription="carrossel"
        tabIndex={onlyDrag ? 0 : undefined}
        {...props}
        onKeyDown={handleKeyDown}
      >
        {useSimplifiedAPI ? (
          <div className={carouselBodyStyles(resolvedOrientation)}>
            <div className={carouselAreaStyles(resolvedOrientation)}>
              <CarouselContent className={contentClassName}>
                {items?.map((item: CarouselItemConfig, index) => (
                  <CarouselItem
                    // eslint-disable-next-line @eslint-react/no-array-index-key -- positional list, items have no stable id
                    key={item.id ?? index}
                    aria-label={`${index + 1} de ${slidesCount}`}
                    className={cn(itemClassName, item.className)}
                  >
                    {item.content}
                  </CarouselItem>
                ))}
              </CarouselContent>

              {showControls && (
                <>
                  <CarouselPrevious />
                  <CarouselNext />
                </>
              )}
            </div>

            {showIndicators && scrollSnapsCount > 1 && (
              <div
                className={carouselIndicatorsStyles(resolvedOrientation)}
                data-slot="carousel-indicators"
                role="group"
                aria-label="Escolher slide"
              >
                {Array.from({ length: scrollSnapsCount }).map((_, index) => (
                  <button
                    // eslint-disable-next-line @eslint-react/no-array-index-key -- positional list, items have no stable id
                    key={index}
                    type="button"
                    data-slot="carousel-indicator"
                    onClick={() => api?.scrollTo(index)}
                    className={carouselIndicatorStyles}
                    aria-label={`Ir para slide ${index + 1}`}
                    aria-current={index === currentIndex ? "true" : undefined}
                  >
                    <span
                      aria-hidden="true"
                      className={carouselIndicatorDotStyles(index === currentIndex)}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          children
        )}

        {scrollSnapsCount > 1 && (
          <p
            aria-atomic="true"
            aria-live={autoplay ? "off" : "polite"}
            className={
              counterVisible
                ? carouselCounterStyles(
                    resolvedOrientation === "vertical" &&
                      showControls &&
                      controlsPosition === "outside",
                  )
                : "sr-only"
            }
            data-slot="carousel-counter"
          >
            {position}
          </p>
        )}
      </div>
    </CarouselContext>
  );
};
Carousel.displayName = "Carousel";

const CarouselContent = ({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> }) => {
  const { carouselRef, orientation } = useCarousel();

  return (
    <div ref={carouselRef} className={carouselViewportStyles(orientation ?? "horizontal")}>
      <div
        ref={ref}
        data-slot="carousel-content"
        className={cn(carouselContentStyles(orientation ?? "horizontal"), className)}
        {...props}
      />
    </div>
  );
};
CarouselContent.displayName = "CarouselContent";

const CarouselItem = ({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> }) => {
  const { orientation, slidesPerView } = useCarousel();

  return (
    <div
      ref={ref}
      data-slot="carousel-item"
      role="group"
      aria-roledescription="slide"
      className={cn(carouselItemStyles(orientation ?? "horizontal", slidesPerView), className)}
      {...props}
    />
  );
};
CarouselItem.displayName = "CarouselItem";

type CarouselButtonProps = Omit<React.ComponentProps<typeof Button>, "children"> & {
  children?: React.ReactNode;
};

const CarouselPrevious = ({
  className,
  variant = "outline",
  size = "icon-sm",
  ref,
  ...props
}: CarouselButtonProps & { ref?: React.Ref<HTMLButtonElement> }) => {
  const { orientation, controlsPosition, scrollPrev, canScrollPrev } = useCarousel();

  // First slide: no arrow, as in Pagination. With loop, it is always there.
  if (!canScrollPrev) return null;

  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={cn(
        carouselPreviousButtonStyles(orientation ?? "horizontal", controlsPosition),
        className,
      )}
      onClick={scrollPrev}
      {...props}
      data-slot="carousel-previous"
    >
      <ArrowLeft aria-hidden="true" className={orientation === "vertical" ? "rotate-90" : undefined} />
      <span className="sr-only">Slide anterior</span>
    </Button>
  );
};
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = ({
  className,
  variant = "outline",
  size = "icon-sm",
  ref,
  ...props
}: CarouselButtonProps & { ref?: React.Ref<HTMLButtonElement> }) => {
  const { orientation, controlsPosition, scrollNext, canScrollNext } = useCarousel();

  // Last slide: no arrow, as in Pagination. With loop, it is always there.
  if (!canScrollNext) return null;

  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={cn(
        carouselNextButtonStyles(orientation ?? "horizontal", controlsPosition),
        className,
      )}
      onClick={scrollNext}
      {...props}
      data-slot="carousel-next"
    >
      <ArrowRight aria-hidden="true" className={orientation === "vertical" ? "rotate-90" : undefined} />
      <span className="sr-only">Próximo slide</span>
    </Button>
  );
};
CarouselNext.displayName = "CarouselNext";

export { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, useCarousel };
