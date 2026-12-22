import { cva, type VariantProps } from "class-variance-authority";

/**
 * PRIZM Dropzone — styles use design tokens from @grupoitss/prizm-tokens.
 * Compatible with light/dark mode via :root and .dark CSS variables.
 */

const dropzoneBase =
  "group flex w-full items-center justify-center gap-4 border border-dashed border-muted-foreground bg-input/30 text-body-sm transition-colors cursor-pointer has-[:focus-visible]:outline-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-ring-offset data-[state=invalid]:has-[:focus-visible]:ring-destructive";

export const dropzoneVariants = cva(dropzoneBase, {
  variants: {
    /** `sm`: a low strip for forms and dialogs, with the icon on the left and the description inside. */
    size: {
      default: "min-h-40 flex-col rounded-2xl p-9 text-center",
      sm: "rounded-lg px-4 py-3 text-left",
    },
    state: {
      idle: "hover:bg-muted",
      active: "border-muted-foreground bg-muted/80",
      loading: "border-muted-foreground bg-muted/80 cursor-wait",
      invalid:
        "border-destructive bg-destructive/5 ring-2 ring-destructive/30",
      disabled: "border-input bg-muted/30 text-muted-foreground cursor-not-allowed opacity-60",
    },
  },
  defaultVariants: {
    size: "default",
    state: "idle",
  },
});

export type DropzoneVariantProps = VariantProps<typeof dropzoneVariants>;

export const dropzoneIconWrapperStyles =
  "flex size-14 items-center justify-center text-foreground group-data-[state=loading]:text-muted-foreground group-data-[state=invalid]:text-destructive";

export const dropzoneIconWrapperSmStyles = "size-6 shrink-0";

export const dropzoneInnerInputStyles =
  "flex min-h-9 w-full min-w-0 max-w-xl flex-col items-center justify-center gap-1 rounded-md px-3 text-center text-label-sm sm:flex-row sm:text-left";

export const dropzoneInnerPrimaryTextStyles =
  "text-body-sm text-foreground group-data-[state=invalid]:text-destructive";

export const dropzoneInnerSecondaryTextStyles =
  "text-body-sm text-muted-foreground group-data-[state=invalid]:text-destructive";

export const dropzoneDescriptionStyles = "mt-2 text-body-xs text-muted-foreground/90";

/** `sm`: text column beside the icon. The first line wraps when the area is narrow. */
export const dropzoneTextSmStyles = "flex min-w-0 flex-col gap-1";

export const dropzoneInnerInputSmStyles = "flex min-w-0 flex-wrap gap-x-1";

export const dropzoneInnerPrimaryTextSmStyles = "underline underline-offset-4";

/** Overrides the `mt-2` of the description, which here is inside the text column. */
export const dropzoneDescriptionSmStyles = "mt-0";
