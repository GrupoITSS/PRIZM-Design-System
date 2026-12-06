import { cn } from "../../lib/cn";
import { Slot } from "radix-ui";
import * as React from "react";
import { ItemBadges } from "./badge-item";
import { useItemBadges } from "./item.hooks";
import {
  itemActionsStyles,
  itemContentStyles,
  itemDescriptionStyles,
  itemFooterStyles,
  itemHeaderStyles,
  itemMediaVariants,
  itemMetaStyles,
  itemButtonStyles,
  itemSeparateRootStyles,
  itemTargetStyles,
  itemTitleStyles,
  itemTitleTextStyles,
  itemVariants,
} from "./item.styles";
import type { ItemProps } from "./item.types";
import { mergeRelForBlankTarget } from "./item.utils";

// ---------------------------------------------------------------------------
// Item
// ---------------------------------------------------------------------------

/**
 * Item — A versatile row for displaying media, title, description and actions.
 * Designed to be **props-based** (no subcomponents needed).
 */
const Item = ({
  className,
  classes,
  variant = "default",
  size = "default",
  interactive = false,
  separateActions = false,
  wrap = false,
  asChild = false,
  title,
  description,
  header,
  footer,
  media,
  mediaVariant = "default",
  meta,
  actions: actionsProp,
  badges,
  badgesRemovable = true,
  onBadgesChange,
  onBadgeRemove,
  href,
  target,
  rel,
  linkComponent,
  onClick,
  "aria-current": ariaCurrent,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
  ref,
  ...props
}: ItemProps & { ref?: React.Ref<HTMLElement> }) => {
  // Interactive without href is a real <button> (06/11/2026): before it was a div the keyboard
  // never reached (WCAG 2.1.1, 4.1.2). Inside a button only phrasing content is valid, so the
  // inner parts become spans.
  const clickable = interactive || href != null;
  // Corpo clicável com actions fora (03/12/2026): a raiz é um div e o corpo é o botão ou link.
  const separate = separateActions && clickable && actionsProp != null && !asChild;
  const asButton = interactive && !href && !asChild && !separate;
  // Link do roteador (pedido 20 do CMS): o componente de link entra no lugar do <a>.
  const Link = linkComponent ?? "a";
  const Comp = asChild ? Slot.Root : separate ? "div" : href ? Link : asButton ? "button" : "div";
  const inBody = asButton || separate;
  const Part = inBody ? "span" : "div";
  const Desc = inBody ? "span" : "p";
  const computedRel = mergeRelForBlankTarget(target, rel);
  const hasDescription = description != null;
  const actions = actionsProp;
  // A decorative icon (e.g. a chevron) in actions is fine; a control is not.
  const actionsRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    if (process.env.NODE_ENV === "production" || !clickable || separate) return;
    const control = actionsRef.current?.querySelector(
      "button, a[href], input, select, textarea, [tabindex]",
    );
    if (control) {
      console.warn(
        "Item: controle em actions dentro de um Item clicável (href ou interactive) é um controle dentro de outro. Tire o botão ou o clique do Item, ou use separateActions.",
      );
    }
  });
  const { hasBadges, handleRemoveBadge } = useItemBadges(badges, onBadgesChange, onBadgeRemove);

  // Fora do corpo (header, actions, footer) as partes são div, mesmo no modo separado.
  const Outer = asButton ? "span" : "div";

  const mediaNode = media != null && (
    <Part
      data-slot="item-media"
      data-variant={mediaVariant}
      className={cn(
        itemMediaVariants({ variant: mediaVariant }),
        hasDescription ? "self-start translate-y-0.5" : undefined,
        classes?.media,
      )}
    >
      {media}
    </Part>
  );

  const contentNode = (
    <Part data-slot="item-content" className={cn(itemContentStyles, classes?.content)}>
      <Part data-slot="item-title" className={cn(itemTitleStyles, classes?.title)}>
        {typeof title === "string" || typeof title === "number" ? (
          <span className={itemTitleTextStyles}>{title}</span>
        ) : (
          title
        )}
      </Part>
      {hasDescription && (
        <Desc
          data-slot="item-description"
          className={cn(itemDescriptionStyles, classes?.description)}
        >
          {description}
        </Desc>
      )}
    </Part>
  );

  const metaNode = meta != null && (
    <Part data-slot="item-meta" className={cn(itemMetaStyles, classes?.meta)}>
      {meta}
    </Part>
  );

  const Target = href ? Link : "button";

  return (
    <Comp
      ref={ref}
      data-slot="item"
      data-variant={variant}
      data-size={size}
      data-interactive={interactive ? "" : undefined}
      data-wrap={wrap ? "" : undefined}
      data-has-description={hasDescription ? "" : undefined}
      className={cn(
        itemVariants({ variant, size }),
        separate
          ? itemSeparateRootStyles
          : interactive
            ? "hover:bg-accent/80 cursor-pointer"
            : undefined,
        asButton ? itemButtonStyles : undefined,
        classes?.root,
        className,
      )}
      {...(href && !separate
        ? {
            href,
            target,
            rel: computedRel,
          }
        : null)}
      {...(asButton ? { type: "button" as const } : null)}
      {...(separate
        ? null
        : {
            onClick,
            "aria-current": ariaCurrent,
            "aria-label": ariaLabel,
            "aria-labelledby": ariaLabelledby,
            "aria-describedby": ariaDescribedby,
          })}
      {...props}
    >
      {header != null && (
        <Outer data-slot="item-header" className={cn(itemHeaderStyles, classes?.header)}>
          {header}
        </Outer>
      )}

      {separate ? (
        <Target
          data-slot="item-target"
          className={itemTargetStyles}
          {...(href ? { href, target, rel: computedRel } : { type: "button" as const })}
          onClick={onClick}
          aria-current={ariaCurrent}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-describedby={ariaDescribedby}
        >
          {mediaNode}
          {contentNode}
          {metaNode}
        </Target>
      ) : (
        <>
          {mediaNode}
          {contentNode}
          {metaNode}
        </>
      )}

      {actions != null && (
        <Outer
          ref={actionsRef as React.Ref<HTMLDivElement & HTMLSpanElement>}
          data-slot="item-actions"
          className={cn(itemActionsStyles, classes?.actions)}
        >
          {actions}
        </Outer>
      )}

      {hasBadges && (
        <ItemBadges
          badges={badges!}
          badgesRemovable={badgesRemovable}
          onRemove={handleRemoveBadge}
          className={classes?.badges}
          badgeClassName={classes?.badge}
        />
      )}

      {footer != null && (
        <Outer data-slot="item-footer" className={cn(itemFooterStyles, classes?.footer)}>
          {footer}
        </Outer>
      )}
    </Comp>
  );
};

Item.displayName = "Item";

export { FileItem, FileList } from "./file-item";
export { Item };
