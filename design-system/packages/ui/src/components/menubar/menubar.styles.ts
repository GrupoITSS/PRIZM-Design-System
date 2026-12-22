/**
 * Estilos base do Menubar PRIZM.
 * As classes abaixo foram adaptadas do componente shadcn/ui original,
 * mantendo tokens utilitários (bg-*, text-*, border-*, etc.).
 */

export const menubarRootStyles =
  "flex h-control-height-md items-center space-x-1 rounded-md border border-border bg-background p-1";

export const menubarTriggerStyles =
  "flex cursor-default select-none items-center rounded-sm px-3 py-1 text-label-sm outline-none focus:bg-accent focus:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground";

/** Gatilho de submenu: o item do DropdownMenu com o fundo accent enquanto o submenu está aberto (texto na cor do menu, como no Figma). */
export const menubarSubTriggerStyles =
  "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-body-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-muted-foreground focus:[&_svg:not([class*='text-'])]:text-accent-foreground data-[state=open]:bg-accent";

export const menubarSubTriggerInsetStyles = "pl-8";

export const menubarSubContentStyles =
  "z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[var(--radix-menubar-content-transform-origin)]";

export const menubarContentStyles =
  "z-50 min-w-[12rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[var(--radix-menubar-content-transform-origin)]";

/** Item da lista: as mesmas classes do item do DropdownMenu (16/12/2026, DS-114). */
export const menubarItemStyles =
  "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-body-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-muted-foreground focus:[&_svg:not([class*='text-'])]:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:[&_svg]:text-current!";

export const menubarItemInsetStyles = "pl-8";

export const menubarCheckboxItemStyles =
  "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-body-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

export const menubarRadioItemStyles =
  "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-body-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground focus:[&_.text-muted-foreground]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

export const menubarLabelStyles = "px-2 py-1.5 text-label-sm";

export const menubarLabelInsetStyles = "pl-8";

export const menubarSeparatorStyles = "-mx-1 my-1 h-px bg-border";

export const menubarShortcutStyles = "ml-auto text-body-xs tracking-widest text-muted-foreground";
