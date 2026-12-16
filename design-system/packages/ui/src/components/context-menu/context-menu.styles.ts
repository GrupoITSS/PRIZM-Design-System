/**
 * PRIZM ContextMenu — estilos base usando tokens de `@grupoitss/prizm-tokens`.
 *
 * Baseado no Context Menu do shadcn/ui com ajustes para o design system.
 *
 * @see https://ui.shadcn.com/docs/components/context-menu
 */

export const contextMenuContentStyles =
  "z-50 max-h-[var(--radix-context-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md custom-scroll data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[var(--radix-context-menu-content-transform-origin)]";

export const contextMenuSubContentStyles =
  "z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[var(--radix-context-menu-content-transform-origin)]";

export const contextMenuItemStyles =
  "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-body-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-muted-foreground focus:[&_svg:not([class*='text-'])]:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:[&_svg]:text-current!";

/**
 * @deprecated Use `variant="destructive"` no `ContextMenuItem` (ou `variant` no item da API por
 * props). Mantido para quem importa a classe; o visual vem de `contextMenuItemStyles`.
 */
export const contextMenuItemDestructiveStyles = "text-destructive focus:text-destructive";

export const contextMenuSubTriggerStyles = "data-[state=open]:bg-accent";

export const contextMenuItemDescriptionStyles = "text-body-xs text-muted-foreground";

export const contextMenuCheckboxItemStyles =
  "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-body-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

export const contextMenuRadioItemStyles =
  "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-body-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

export const contextMenuLabelStyles = "px-2 py-1.5 text-label-sm";

export const contextMenuSeparatorStyles = "-mx-1 my-1 h-px bg-border";

export const contextMenuShortcutStyles = "ml-auto text-body-xs tracking-widest text-muted-foreground";
