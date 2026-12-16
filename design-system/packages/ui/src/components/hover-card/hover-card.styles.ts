/**
 * PRIZM HoverCard: o painel segue o Popover (decisão de 15/12/2026, DS-114). Mesmas classes de
 * `popoverContentBase`, na largura do Popover `md` (`w-72`) e com o padding `default` (`p-4`).
 * Só a variável da origem da animação muda, porque é a do HoverCard do Radix.
 */
export const hoverCardContentStyles =
  "z-50 w-72 rounded-md border border-border bg-popover p-4 text-popover-foreground shadow-md outline-none " +
  "data-[state=open]:animate-in data-[state=closed]:animate-out " +
  "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 " +
  "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 " +
  "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 " +
  "data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 " +
  "origin-[var(--radix-hover-card-content-transform-origin)]";
