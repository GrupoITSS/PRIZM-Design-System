/** PRIZM ImageCropper: colors, radius and spacing from the design tokens. */
export const imageCropperStyles = "flex w-full flex-col gap-3";

export const imageCropperStageStyles = [
  "relative h-64 w-full cursor-move touch-none select-none overflow-hidden rounded-lg bg-muted",
  // The arrows act on the crop area; the ring goes around the stage, like State=Focus in Figma.
  "has-[[data-slot=image-cropper-area]:focus-visible]:ring-2 has-[[data-slot=image-cropper-area]:focus-visible]:ring-ring has-[[data-slot=image-cropper-area]:focus-visible]:ring-offset-2 has-[[data-slot=image-cropper-area]:focus-visible]:ring-offset-ring-offset",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
].join(" ");

/** The top left corner starts at the center of the stage; the component moves it from there. */
export const imageCropperImageStyles =
  "absolute left-1/2 top-1/2 max-w-none select-none will-change-transform";

/**
 * Two lines around the area (background inside, foreground outside), so that it stands out from any
 * image. The shadow covers what is left out.
 */
export const imageCropperAreaStyles =
  "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-background outline outline-1 outline-foreground shadow-[0_0_0_9999px_var(--prizm-color-overlay)]";

export const imageCropperZoomStyles = "flex w-full items-center gap-2";

/** Space between the crop area and the stage, in px (spacing/4). */
export const CROP_MARGIN = 16;
