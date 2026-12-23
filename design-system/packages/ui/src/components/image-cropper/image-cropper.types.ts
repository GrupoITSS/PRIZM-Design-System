import type * as React from "react";

/** Selected area, in pixels of the original image. */
export interface ImageCropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Texts read by screen readers. Pass them to translate the component. */
export interface ImageCropperLabels {
  /** Name of the crop area. @default "Área de recorte" */
  area: string;
  /** How to move the image, read with the area name. @default "Use as setas para mover a imagem." */
  instructions: string;
  /** Name of the zoom slider. @default "Zoom" */
  zoom: string;
  /** Name of the button that zooms out. @default "Diminuir zoom" */
  zoomOut: string;
  /** Name of the button that zooms in. @default "Aumentar zoom" */
  zoomIn: string;
}

export interface ImageCropperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /**
   * URL of the image: `blob:`, `data:` or an address. An image from another address appears even
   * without CORS, but `getCroppedImage` can only generate the file when the server allows it.
   * A new image resets position and zoom.
   */
  image: string;
  /**
   * Shape of the crop area, like Shape in Figma. It changes only what the person sees: the
   * result is always a rectangle, and the Avatar rounds it.
   * @default "circle"
   */
  shape?: "circle" | "rectangle";
  /**
   * Width ÷ height of the crop area. With `shape="circle"`, use 1.
   * @default 1
   */
  aspect?: number;
  /**
   * Maximum zoom, in times the size in which the image just covers the crop area.
   * @default 3
   */
  maxZoom?: number;
  /** Blocks moving and zooming, for example while the image is being saved. @default false */
  disabled?: boolean;
  /**
   * Called with the selected area whenever it changes, also when the image loads. Keep it and pass
   * it to `getCroppedImage` when the person confirms.
   */
  onAreaChange?: (area: ImageCropArea) => void;
  /** Called when the image does not load (corrupted file or invalid address). */
  onImageError?: () => void;
  /** Texts read by screen readers. Any text left out keeps the default, in Portuguese. */
  labels?: Partial<ImageCropperLabels>;
}

export interface GetCroppedImageOptions {
  /**
   * Width of the result, in pixels; the height follows the area. Without it, the result has the
   * size of the area in the original image.
   */
  width?: number;
  /**
   * File type of the result. PNG keeps transparency (logos); JPEG makes smaller photos and gets a
   * white background.
   * @default "image/png"
   */
  type?: "image/png" | "image/jpeg";
  /** JPEG quality, from 0 to 1. @default 0.9 */
  quality?: number;
}
