---
"@grupoitss/prizm-ui": patch
---

HoverCard segue o Popover: o painel passa de 256 para 288 px (`w-72`, o Popover `md`), com borda `border-border` explícita e a origem da animação corrigida (`origin-[var(...)]`). A mesma correção da origem vale para o Popover. `hoverCardContentStyles` e o tipo `HoverCardProps` passam a ser exportados. Mapa de tokens (`hover-card.tokens.json`) com teste de paridade com o Popover.
