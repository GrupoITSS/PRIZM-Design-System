import type { GetCroppedImageOptions, ImageCropArea } from "./image-cropper.types";

export interface Size {
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

/** Largest area with the given aspect that fits the stage, leaving `margin` on every side. */
export function fitCropSize(stage: Size, aspect: number, margin: number): Size {
  const maxWidth = Math.max(stage.width - margin * 2, 1);
  const maxHeight = Math.max(stage.height - margin * 2, 1);
  const width = Math.min(maxWidth, maxHeight * aspect);
  return { width, height: width / aspect };
}

/** Scale in which the image just covers the crop area: the 100% of the zoom. */
export function coverScale(media: Size, crop: Size): number {
  if (!media.width || !media.height) return 1;
  return Math.max(crop.width / media.width, crop.height / media.height);
}

/** Keeps the image covering the whole crop area. */
export function clampPosition(position: Point, media: Size, crop: Size, scale: number): Point {
  const limit = (mediaSide: number, cropSide: number) =>
    Math.max((mediaSide * scale - cropSide) / 2, 0);
  const clamp = (value: number, max: number) => Math.min(Math.max(value, -max), max);
  return {
    x: clamp(position.x, limit(media.width, crop.width)),
    y: clamp(position.y, limit(media.height, crop.height)),
  };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    // Without CORS, the browser blocks reading the canvas of an image from another address.
    if (/^https?:/.test(src)) image.crossOrigin = "anonymous";
    image.onload = () => {
      resolve(image);
    };
    image.onerror = () => {
      reject(new Error("getCroppedImage: não foi possível carregar a imagem."));
    };
    image.src = src;
  });
}

/**
 * Cuts the selected area of the image and returns the file.
 *
 * @example
 * const blob = await getCroppedImage(image, area, { width: 512, type: "image/jpeg" });
 */
export async function getCroppedImage(
  src: string,
  area: ImageCropArea,
  { width, type = "image/png", quality = 0.9 }: GetCroppedImageOptions = {},
): Promise<Blob> {
  const image = await loadImage(src);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(Math.round(width ?? area.width), 1);
  canvas.height = Math.max(Math.round((canvas.width * area.height) / area.width), 1);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("getCroppedImage: o navegador não criou o canvas.");

  context.imageSmoothingQuality = "high";
  if (type === "image/jpeg") {
    // JPEG has no transparency: without this, the transparent part would be black.
    context.fillStyle = "white";
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(
    image,
    area.x,
    area.y,
    area.width,
    area.height,
    0,
    0,
    canvas.width,
    canvas.height,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("getCroppedImage: o navegador não gerou o arquivo."));
      },
      type,
      quality,
    );
  });
}
