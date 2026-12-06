---
"@grupoitss/prizm-ui": patch
---

Correções pedidas pelo CMS (GIES-1723):

- `BreadcrumbLink` com `asChild` volta a funcionar: usava o namespace `Slot` do `radix-ui` no lugar de `Slot.Root`, e o React falhava com "Element type is invalid" (pedido 14).
- `Toggle` e `ToggleGroupItem` mostram o estado ligado também por `aria-pressed` e `aria-checked`. Dentro de um `Tooltip`, que escreve `data-state` no gatilho, o ligado sumia (pedido 16).
- Toast: a descrição cinza vale só no toast neutro (`toast()`) e no de carregamento. O Sonner aplica `classNames.default` a todos os toasts, e sucesso, erro, aviso e info saíam com a descrição cinza (pedido 17).
- `Sidebar`: o Tooltip de um item visitado com a barra aberta não abre mais ao recolher (pedido 19). Nova prop `rootClassName`, para a classe do elemento de fora (`[data-slot=sidebar]`), como `print:hidden`; o `className` continua no contêiner.
