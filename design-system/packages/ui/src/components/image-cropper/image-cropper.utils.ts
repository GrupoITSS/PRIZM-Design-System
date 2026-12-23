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

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Part of the image inside the crop area, in pixels of the original image. At 100%, it is the
 * largest one with the given aspect. It does not depend on the size of the stage: the selected area
 * is the same when the screen changes width or the Dialog is still opening.
 */
export function visibleSize(image: Size, aspect: number, zoom: number): Size {
  const width = Math.min(image.width, image.height * aspect) / (zoom / 100);
  return { width, height: width / aspect };
}

/** Keeps the image covering the whole crop area. `center` is a point of the original image. */
export function clampCenter(center: Point, image: Size, visible: Size): Point {
  return {
    x: clamp(center.x, visible.width / 2, image.width - visible.width / 2),
    y: clamp(center.y, visible.height / 2, image.height - visible.height / 2),
  };
}

/** Selected area in whole pixels, always inside the image. */
export function toArea(center: Point, image: Size, visible: Size): ImageCropArea {
  const width = clamp(Math.round(visible.width), 1, image.width);
  const height = clamp(Math.round(visible.height), 1, image.height);
  return {
    x: clamp(Math.round(center.x - visible.width / 2), 0, image.width - width),
    y: clamp(Math.round(center.y - visible.height / 2), 0, image.height - height),
    width,
    height,
  };
}

function loadImage(src: string, crossOrigin: "anonymous" | null = null): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = crossOrigin;
    image.onload = () => {
      resolve(image);
    };
    image.onerror = () => {
      reject(new Error("getCroppedImage: não foi possível carregar a imagem."));
    };
    image.src = src;
  });
}

/** `blob:` and `data:` never need CORS. Everything else is http(s), also when `src` is a path. */
function isHttp(src: string): boolean {
  return /^https?:$/.test(new URL(src, document.baseURI).protocol);
}

/**
 * Loads the image in a way that the browser lets the canvas be read. It always asks for CORS, also
 * on the same site, because the address may redirect to another one (a CDN). The image on the screen
 * was loaded without asking, and the browser may reuse that copy and refuse it even when the server
 * allows CORS: in that case, it downloads the image again.
 */
async function loadForCanvas(src: string): Promise<HTMLImageElement> {
  if (!isHttp(src)) return loadImage(src);
  try {
    return await loadImage(src, "anonymous");
  } catch {
    let url: string | undefined;
    try {
      const response = await fetch(src, { mode: "cors", cache: "reload" });
      if (!response.ok) throw new Error(String(response.status));
      url = URL.createObjectURL(await response.blob());
      return await loadImage(url);
    } catch {
      throw new Error(
        "getCroppedImage: não foi possível ler a imagem. Se ela vem de outro endereço, libere o CORS no servidor ou use o arquivo local (blob:).",
      );
    } finally {
      if (url) URL.revokeObjectURL(url);
    }
  }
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
  const image = await loadForCanvas(src);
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
