import * as React from "react";
import Cropper from "react-easy-crop";
import { cn } from "../../lib/cn";
import { Button } from "../button";
import { ZoomIn, ZoomOut } from "../icons";
import { Slider } from "../slider";
import {
  CROP_MARGIN,
  imageCropperAreaStyles,
  imageCropperContainerStyles,
  imageCropperImageStyles,
  imageCropperStageStyles,
  imageCropperStyles,
  imageCropperZoomStyles,
} from "./image-cropper.styles";
import type { ImageCropperLabels, ImageCropperProps } from "./image-cropper.types";
import { clampPosition, coverScale, fitCropSize, type Point, type Size } from "./image-cropper.utils";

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
/** One notch of the mouse wheel zooms as much as the buttons. */
const WHEEL_SPEED = 0.4;
/** Up to this movement, in px, pressing and releasing is a click and not a drag. */
const CLICK_TOLERANCE = 4;

const ORIGIN: Point = { x: 0, y: 0 };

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
  const pressRef = React.useRef<Point | null>(null);
  const [stage, setStage] = React.useState<Size | null>(null);
  const [media, setMedia] = React.useState<Size | null>(null);
  const [position, setPosition] = React.useState<Point>(ORIGIN);
  // In %: 100 is the size in which the image just covers the crop area.
  const [zoom, setZoom] = React.useState(100);

  const maxPercent = Math.max(Math.round(maxZoom * 100), 100);

  React.useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      setStage({ width: element.clientWidth, height: element.clientHeight });
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);

  const cropSize = React.useMemo(
    () => (stage ? fitCropSize(stage, aspect, CROP_MARGIN) : undefined),
    [stage, aspect],
  );
  const baseScale = media && cropSize ? coverScale(media, cropSize) : 1;
  const scale = (baseScale * zoom) / 100;

  const changeZoom = (value: number) => {
    setZoom(Math.min(Math.max(value, 100), maxPercent));
  };

  // Moving without dragging (WCAG 2.5.7): the clicked point goes to the center.
  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const press = pressRef.current;
    pressRef.current = null;
    if (disabled || !press || !media || !cropSize) return;
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > CLICK_TOLERANCE) return;
    const box = event.currentTarget.getBoundingClientRect();
    const target = {
      x: position.x - (event.clientX - (box.left + box.width / 2)),
      y: position.y - (event.clientY - (box.top + box.height / 2)),
    };
    setPosition(clampPosition(target, media, cropSize, scale));
  };

  const areaProps = {
    "data-slot": "image-cropper-area",
    role: "application",
    "aria-label": text.area,
    "aria-describedby": instructionsId,
    "aria-disabled": disabled || undefined,
    tabIndex: disabled ? -1 : 0,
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
        onPointerDown={(event) => {
          pressRef.current =
            event.isPrimary && event.button === 0 ? { x: event.clientX, y: event.clientY } : null;
        }}
        onPointerCancel={() => {
          pressRef.current = null;
        }}
        onPointerUp={handlePointerUp}
      >
        {cropSize && (
          <Cropper
            image={image}
            crop={position}
            zoom={scale}
            minZoom={baseScale}
            maxZoom={(baseScale * maxPercent) / 100}
            cropSize={cropSize}
            cropShape={shape === "circle" ? "round" : "rect"}
            showGrid={false}
            keyboardStep={KEYBOARD_STEP}
            zoomWithScroll={!disabled}
            zoomSpeed={WHEEL_SPEED * baseScale}
            onCropChange={setPosition}
            onZoomChange={(value) => {
              changeZoom((value / baseScale) * 100);
            }}
            onCropAreaChange={(_, area) => {
              onAreaChange?.(area);
            }}
            setMediaSize={({ width, height }) => {
              setMedia((current) =>
                current?.width === width && current.height === height ? current : { width, height },
              );
            }}
            // The library styles would come in a <style> tag, with fixed colors.
            disableAutomaticStylesInjection
            classes={{
              containerClassName: imageCropperContainerStyles,
              mediaClassName: imageCropperImageStyles,
              cropAreaClassName: cn(imageCropperAreaStyles, shape === "circle" && "rounded-full"),
            }}
            mediaProps={{ onError: onImageError, draggable: false }}
            cropperProps={areaProps}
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
            changeZoom(zoom - ZOOM_STEP);
          }}
        >
          <ZoomOut />
        </Button>
        <Slider
          aria-label={text.zoom}
          min={100}
          max={maxPercent}
          value={Math.round(zoom)}
          onValueChange={changeZoom}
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
            changeZoom(zoom + ZOOM_STEP);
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
