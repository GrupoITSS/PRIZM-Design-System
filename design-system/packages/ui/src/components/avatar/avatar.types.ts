import type * as React from "react";
import type { Avatar as RadixAvatar } from "radix-ui";
import type { AvatarShape, AvatarStatus, AvatarVariantProps } from "./avatar.styles";

export interface AvatarProps
  extends
    Omit<React.ComponentPropsWithoutRef<typeof RadixAvatar.Root>, "className">,
    AvatarVariantProps {
  className?: string;
  /**
   * Formato do avatar. `square` usa `radius/md` (o raio de controle) na imagem e nas iniciais; o
   * badge de status continua redondo, no canto. O +N do AvatarGroupCount não muda.
   * @default "circle"
   */
  shape?: AvatarShape;
  /**
   * Image URL to display. The component preloads the URL and only renders the
   * image after a successful load; until then (or on failure) `fallback` is shown.
   */
  src?: string;
  /**
   * Nome da pessoa. Com o avatar sozinho, passe o nome; com o nome escrito ao lado, passe `""`
   * (decorativo). Com `alt`, as iniciais ficam ocultas do leitor de tela e ele lê o `alt`.
   * Com `src` e sem `alt`, há um aviso no console em desenvolvimento.
   * @example "John Doe"
   */
  alt?: string;
  /**
   * Fallback content (e.g. initials like "JD"). **Required when using simplified API** (src/fallback props).
   * Displayed when `src` is not provided or fails to load. Omit when using composition (children).
   * @example "JD"
   */
  fallback?: string;
  /**
   * Status da pessoa. Sem `status`, não há badge; com ele, o badge aparece no canto inferior
   * direito, com o texto do status oculto para o leitor de tela. Funciona na API simplificada e
   * na composição.
   */
  status?: AvatarStatus;
}

export interface AvatarImageProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixAvatar.Image>,
  "className"
> {
  className?: string;
}

export interface AvatarFallbackProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixAvatar.Fallback>,
  "className"
> {
  className?: string;
}

export interface AvatarBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Cor e texto oculto do status. Padrão `online`. */
  status?: AvatarStatus;
}

export type AvatarGroupProps = React.HTMLAttributes<HTMLDivElement>;

/** Use `aria-label` para dar contexto ao +N (ex.: "Mais 3 pessoas"). */
export interface AvatarGroupCountProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Quantos ficaram de fora. Mostra "+N"; acima de `max`, mostra "max+" (ex.: "99+").
   * Sem `count`, o contador mostra os `children`.
   */
  count?: number;
  /** Teto do número mostrado. Padrão 99. */
  max?: number;
}

export type { AvatarShape, AvatarStatus };
