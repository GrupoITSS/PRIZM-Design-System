import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge only knows Tailwind's default scales. The tokens preset adds
// spacing keys (h-control-height-md, size-control-height-sm…), so they're
// declared here; otherwise `h-control-height-md h-10` would keep both.
// It also adds font sizes for the text styles (text-body-sm, text-label-xs,
// text-code-sm…). Unknown, tailwind-merge reads them as a text color: then
// `text-body-sm text-muted-foreground` loses one of the two, and
// `text-body-sm text-xs` keeps both.
const TEXT_STYLE_SIZE = /^(body|label|code)-[a-z0-9]+(-strong)?$/;

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: [(value: string) => value.startsWith("control-height-")],
      text: [(value: string) => TEXT_STYLE_SIZE.test(value)],
    },
  },
});

/**
 * Joins class names and resolves Tailwind conflicts, so a `className` passed
 * to a component overrides its own classes (e.g. `px-8` replaces `px-4`).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
