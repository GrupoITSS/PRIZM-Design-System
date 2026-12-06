import type * as React from "react";

export interface BreadcrumbItemData {
  /**
   * Label exibido no item do breadcrumb.
   *
   * @example "Settings"
   */
  label: React.ReactNode;
  /**
   * URL de navegação. Quando presente e o item não for o atual,
   * o componente renderiza um link (`<a href="..." />`). Um item do meio
   * sem `href` vira texto simples.
   */
  href?: string;
  /**
   * Ação do item, sem navegação (por exemplo, focar uma pasta na árvore). Com `onClick` e sem
   * `href`, o item vira um botão (`BreadcrumbButton`). Com `href`, vale o link.
   */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /**
   * Ícone opcional exibido antes do label.
   */
  icon?: React.ReactNode;
  /**
   * Indica se este item representa a página atual.
   * Quando nenhum item é marcado, o último é o atual. Só um item recebe
   * `aria-current`: o primeiro marcado.
   *
   * @default false
   */
  isCurrent?: boolean;
}

export type BreadcrumbProps = React.ComponentPropsWithoutRef<"nav"> & {
  /**
   * API simplificada: lista de itens para montar o breadcrumb sem
   * precisar de subcomponentes.
   *
   * Quando `items` é fornecido, `children` é ignorado.
   */
  items?: BreadcrumbItemData[];
  /**
   * Separador entre os itens do breadcrumb.
   *
   * @default <ChevronRight />
   */
  separator?: React.ReactNode;
};

export type BreadcrumbListProps = React.ComponentPropsWithoutRef<"ol">;

export type BreadcrumbItemProps = React.ComponentPropsWithoutRef<"li">;

export type BreadcrumbLinkProps = React.ComponentPropsWithoutRef<"a"> & {
  /**
   * Permite compor com outro componente (ex.: Next.js Link) usando Slot.
   *
   * @example
   *   <BreadcrumbLink asChild>
   *     <Link href="/settings">Settings</Link>
   *   </BreadcrumbLink>
   */
  asChild?: boolean;
};

/** Item que é uma ação, sem `href`. Tem o mesmo visual do `BreadcrumbLink`. */
export type BreadcrumbButtonProps = React.ComponentPropsWithoutRef<"button">;

export type BreadcrumbPageProps = React.ComponentPropsWithoutRef<"span">;

export type BreadcrumbSeparatorProps = React.ComponentPropsWithoutRef<"li">;

/** Botão das reticências. O nome padrão é "Mais páginas". */
export type BreadcrumbEllipsisProps = React.ComponentPropsWithoutRef<"button">;
