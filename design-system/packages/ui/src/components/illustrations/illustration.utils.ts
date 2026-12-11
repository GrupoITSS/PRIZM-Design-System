import type { SVGProps } from "react";

export type IllustrationProps = SVGProps<SVGSVGElement>;

/**
 * Ilustração é decorativa por padrão: sai com `aria-hidden`. Se quem usa passa
 * `aria-label`, `aria-labelledby`, `title` ou `role`, ela passa a ser lida.
 */
export const decorativeProps = (props: IllustrationProps) => {
  const labelled = Object.keys(props).some(
    (key) => key.startsWith("aria-") || key === "role" || key === "title",
  );
  return labelled ? {} : ({ "aria-hidden": true } as const);
};
