import * as React from "react";
import { cn } from "../../lib/cn";
import { Button } from "../button";
import { ZoomIn, ZoomOut } from "../icons";
import { Slider } from "../slider";
import {
  CROP_MARGIN,
  imageCropperAreaStyles,
  imageCropperImageStyles,
  imageCropperStageStyles,
  imageCropperStyles,
  imageCropperZoomStyles,
} from "./image-cropper.styles";
import type { ImageCropperLabels, ImageCropperProps } from "./image-cropper.types";
import {
  clampCenter,
  fitCropSize,
  type Point,
  type Size,
  toArea,
  visibleSize,
} from "./image-cropper.utils";

const DEFAULT_LABELS: ImageCropperLabels = {
  area: "Área de recorte",
  instructions: "Use as setas para mover a imagem.",
  zoom: "Zoom",
  zoomOut: "Diminuir zoom",
  zoomIn: "Aumentar zoom",
};

/** Zoom step of the buttons, in percentage points. */
const ZOOM_STEP = 20;
/** Pixels moved by each arrow key; with Shift, a fifth of it. */
const KEYBOARD_STEP = 10;
/** Zoom of each wheel pixel, in percentage points: one notch (100px) is worth a button click. */
const WHEEL_SPEED = 0.2;
/** Up to this movement, in px, pressing and releasing is a click and not a drag. */
const CLICK_TOLERANCE = 4;

interface View {
  /** Point of the original image in the middle of the crop area. Null: the middle of the image. */
  center: Point | null;
  /** In %: 100 is the size in which the image just covers the crop area. */
  zoom: number;
}

const ORIGIN: Point = { x: 0, y: 0 };

const ARROWS: Partial<Record<string, Point>> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

/**
 * Point of the event, in px from the center of the stage. It undoes the scale of an element above,
 * like the Dialog while it opens.
 */
function toStage(stage: HTMLElement, event: { clientX: number; clientY: number }): Point {
  const box = stage.getBoundingClientRect();
  const scale = stage.offsetWidth ? box.width / stage.offsetWidth : 1;
  return {
    x: (event.clientX - (box.left + box.width / 2)) / (scale || 1),
    y: (event.clientY - (box.top + box.height / 2)) / (scale || 1),
  };
}

/**
 * ImageCropper — recorte de imagem com zoom, para foto de perfil e logo.
 *
 * Mostra a imagem com a área de recorte por cima e informa a área escolhida em `onAreaChange`. O
 * arquivo só é gerado quando quem usa chama `getCroppedImage`, por exemplo no botão Aplicar.
 *
 * Move-se a imagem arrastando, com as setas do teclado ou clicando no ponto que deve ir para o
 * centro. O zoom é pelo slider, pelos botões, pela roda do mouse ou pela pinça.
 *
 * @example
 * const [area, setArea] = useState<ImageCropArea>();
 * <ImageCropper image={url} onAreaChange={setArea} />
 * // no botão Aplicar
 * const arquivo = await getCroppedImage(url, area, { width: 512 });
 */
function ImageCropper({ image, aspect = 1, ...props }: ImageCropperProps & { ref?: React.Ref<HTMLDivElement> }) {
  // A new image starts over: position and zoom of the previous one make no sense.
  return <ImageCropperContent key={image} image={image} aspect={aspect > 0 ? aspect : 1} {...props} />;
}

function ImageCropperContent({
  image,
  shape = "circle",
  aspect = 1,
  maxZoom = 3,
  disabled = false,
  onAreaChange,
  onImageError,
  labels,
  className,
  ref,
  ...props
}: ImageCropperProps & { ref?: React.Ref<HTMLDivElement> }) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const instructionsId = React.useId();
  const stageRef = React.useRef<HTMLDivElement>(null);
  const imageRef = React.useRef<HTMLImageElement>(null);
  const [stage, setStage] = React.useState<Size | null>(null);
  /** Size of the original image, known when it loads. */
  const [natural, setNatural] = React.useState<Size | null>(null);
  const [view, setView] = React.useState<View>({ center: null, zoom: 100 });
  /** Fingers or mouse on the stage, by `pointerId`, in px from the center of the crop area. */
  const pointersRef = React.useRef(new Map<number, Point>());
  /** Where the press started; null when it became a drag or a pinch. */
  const pressRef = React.useRef<Point | null>(null);

  const maxPercent = Math.max(Math.round(maxZoom * 100), 100);

  const readImage = (element: HTMLImageElement) => {
    const { naturalWidth: width, naturalHeight: height } = element;
    if (width && height) setNatural({ width, height });
    else onImageError?.();
  };

  React.useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      // With server HTML, the image may load before React listens to `onLoad`.
      const loaded = imageRef.current;
      if (loaded?.complete && loaded.naturalWidth && loaded.naturalHeight) {
        const size = { width: loaded.naturalWidth, height: loaded.naturalHeight };
        setNatural((current) => current ?? size);
      }
      setStage({ width: element.clientWidth, height: element.clientHeight });
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);

  const cropSize = React.useMemo(
    () => (stage ? fitCropSize(stage, aspect, CROP_MARGIN) : null),
    [stage, aspect],
  );

  /** Center and visible part for a view, already inside the limits. */
  const resolve = React.useCallback(
    (image: Size, { center, zoom }: View) => {
      const visible = visibleSize(image, aspect, zoom);
      const middle = { x: image.width / 2, y: image.height / 2 };
      return { visible, center: clampCenter(center ?? middle, image, visible) };
    },
    [aspect],
  );

  /**
   * Moves by `delta` (px on the screen) and changes the zoom by `zoomBy`, keeping under `anchor`
   * the point of the image that was there.
   */
  const change = React.useCallback(
    (delta: Point, zoomBy: (zoom: number) => number = (zoom) => zoom, anchor: Point = ORIGIN) => {
      if (disabled || !natural || !cropSize) return;
      setView((current) => {
        const before = resolve(natural, current);
        const zoom = Math.min(Math.max(zoomBy(current.zoom), 100), maxPercent);
        const visible = visibleSize(natural, aspect, zoom);
        const perPixelBefore = before.visible.width / cropSize.width;
        const perPixel = visible.width / cropSize.width;
        const center = {
          x: before.center.x + (anchor.x - delta.x) * perPixelBefore - anchor.x * perPixel,
          y: before.center.y + (anchor.y - delta.y) * perPixelBefore - anchor.y * perPixel,
        };
        return { center: clampCenter(center, natural, visible), zoom };
      });
    },
    [aspect, cropSize, disabled, maxPercent, natural, resolve],
  );

  // React registers the wheel as passive, and the page would scroll along.
  React.useEffect(() => {
    const element = stageRef.current;
    if (!element || disabled) return;
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const pixels = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * 16 : event.deltaY;
      // On a trackpad, the pinch arrives as wheel with Ctrl and small steps.
      const speed = event.ctrlKey ? 1 : WHEEL_SPEED;
      change(ORIGIN, (zoom) => zoom - pixels * speed, toStage(element, event));
    };
    element.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      element.removeEventListener("wheel", handleWheel);
    };
  }, [change, disabled]);

  const area = React.useMemo(() => {
    if (!natural) return null;
    const { center, visible } = resolve(natural, view);
    return toArea(center, natural, visible);
  }, [natural, resolve, view]);

  const onAreaChangeRef = React.useRef(onAreaChange);
  React.useEffect(() => {
    onAreaChangeRef.current = onAreaChange;
  });
  React.useEffect(() => {
    if (area) onAreaChangeRef.current?.(area);
  }, [area]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || event.button !== 0) return;
    const point = toStage(event.currentTarget, event);
    event.currentTarget.setPointerCapture(event.pointerId);
    pointersRef.current.set(event.pointerId, point);
    pressRef.current = pointersRef.current.size === 1 ? point : null;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const pointers = pointersRef.current;
    const last = pointers.get(event.pointerId);
    if (!last) return;
    const point = toStage(event.currentTarget, event);
    const press = pressRef.current;
    // Still a click: it only starts to move after the tolerance.
    if (press && Math.hypot(point.x - press.x, point.y - press.y) <= CLICK_TOLERANCE) return;
    pressRef.current = null;
    pointers.set(event.pointerId, point);

    const other = [...pointers].find(([id]) => id !== event.pointerId)?.[1];
    if (!other) {
      change({ x: point.x - last.x, y: point.y - last.y });
      return;
    }
    const before = Math.hypot(last.x - other.x, last.y - other.y);
    const after = Math.hypot(point.x - other.x, point.y - other.y);
    const middle = { x: (point.x + other.x) / 2, y: (point.y + other.y) / 2 };
    change({ x: (point.x - last.x) / 2, y: (point.y - last.y) / 2 }, (zoom) => (before ? (zoom * after) / before : zoom), middle);
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(event.pointerId);
    const press = pressRef.current;
    pressRef.current = null;
    // Moving without dragging (WCAG 2.5.7): the clicked point goes to the center.
    if (press && event.type === "pointerup") change({ x: -press.x, y: -press.y });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const direction = ARROWS[event.key];
    if (!direction) return;
    event.preventDefault();
    const step = event.shiftKey ? KEYBOARD_STEP / 5 : KEYBOARD_STEP;
    change({ x: direction.x * step, y: direction.y * step });
  };

  const imageStyle = (): React.CSSProperties => {
    if (!natural || !cropSize) return { visibility: "hidden" };
    const { center, visible } = resolve(natural, view);
    const scale = cropSize.width / visible.width;
    return {
      width: natural.width * scale,
      height: natural.height * scale,
      transform: `translate(${String(-center.x * scale)}px, ${String(-center.y * scale)}px)`,
    };
  };

  return (
    <div
      ref={ref}
      data-slot="image-cropper"
      data-shape={shape}
      className={cn(imageCropperStyles, className)}
      {...props}
    >
      <div
        ref={stageRef}
        data-slot="image-cropper-stage"
        data-disabled={disabled ? "" : undefined}
        className={imageCropperStageStyles}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        <img
          ref={imageRef}
          src={image}
          alt=""
          draggable={false}
          className={imageCropperImageStyles}
          style={imageStyle()}
          onLoad={(event) => {
            readImage(event.currentTarget);
          }}
          onError={onImageError}
        />
        {cropSize && (
          <div
            data-slot="image-cropper-area"
            role="application"
            aria-label={text.area}
            aria-describedby={instructionsId}
            aria-disabled={disabled || undefined}
            tabIndex={disabled ? -1 : 0}
            className={cn(imageCropperAreaStyles, shape === "circle" && "rounded-full")}
            style={cropSize}
            onKeyDown={handleKeyDown}
          />
        )}
      </div>
      <span id={instructionsId} className="sr-only">
        {text.instructions}
      </span>

      <div data-slot="image-cropper-zoom" className={imageCropperZoomStyles}>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={text.zoomOut}
          disabled={disabled}
          onClick={() => {
            change(ORIGIN, (zoom) => zoom - ZOOM_STEP);
          }}
        >
          <ZoomOut />
        </Button>
        <Slider
          aria-label={text.zoom}
          min={100}
          max={maxPercent}
          value={Math.round(view.zoom)}
          onValueChange={(value) => {
            change(ORIGIN, () => value);
          }}
          showLabels={false}
          formatValue={(value) => `${String(value)}%`}
          disabled={disabled}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={text.zoomIn}
          disabled={disabled}
          onClick={() => {
            change(ORIGIN, (zoom) => zoom + ZOOM_STEP);
          }}
        >
          <ZoomIn />
        </Button>
      </div>
    </div>
  );
}

ImageCropper.displayName = "ImageCropper";

export { ImageCropper };
