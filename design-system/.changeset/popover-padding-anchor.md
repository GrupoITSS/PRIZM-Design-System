---
"@grupoitss/prizm-ui": minor
---

Popover (pedidos do CMS, GIES-1723, e DS-98): composição `PopoverTrigger`, `PopoverAnchor` e `PopoverContent` como escape hatch (a API por props continua a padrão); prop `padding` (`default`, `none`, `sm`) para listas sem padding; `size="auto"` com a largura do conteúdo; `anchor` para ancorar o painel em outro elemento (o `trigger` passa a ser opcional); `triggerTooltip` para dica no gatilho; `onInteractOutside` para manter o painel aberto quando há menu ou diálogo aberto de dentro dele. O `size="sm"` continua com `p-1`.
