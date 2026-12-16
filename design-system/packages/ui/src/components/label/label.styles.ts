import { cva, type VariantProps } from "class-variance-authority";

export const labelVariants = cva(
  "inline-flex min-h-6 items-center text-label-sm text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
);

export type LabelVariantProps = VariantProps<typeof labelVariants>;
