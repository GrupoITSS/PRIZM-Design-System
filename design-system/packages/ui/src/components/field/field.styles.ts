import { cva, type VariantProps } from "class-variance-authority";

/**
 * PRIZM Field — estilos base usando tokens de `@grupoitss/prizm-tokens`.
 * Responsável apenas pela orientação/layout do wrapper `Field`.
 */
export const fieldVariants = cva(
  "group/field flex w-full",
  {
    variants: {
      orientation: {
        vertical: ["flex-col gap-2.5 [&>*]:w-full [&>.sr-only]:w-auto"],
        horizontal: [
          "flex-row items-center gap-3",
          "[&>[data-slot=field-label]]:flex-auto",
          "has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px has-[>[data-slot=field-content]]:items-start",
        ],
        responsive: [
          "@md/field-group:flex-row @md/field-group:items-center @md/field-group:gap-3 @md/field-group:[&>*]:w-auto flex-col gap-2.5 [&>*]:w-full [&>.sr-only]:w-auto",
          "@md/field-group:[&>[data-slot=field-label]]:flex-auto",
          "@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[role=checkbox],[role=radio]]:mt-px",
        ],
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  },
);

export type FieldVariantProps = VariantProps<typeof fieldVariants>;
