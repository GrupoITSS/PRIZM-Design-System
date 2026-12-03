---
"@grupoitss/prizm-ui": patch
---

Camadas (pedido do CMS, GIES-1723): Popover, DatePicker e Select passam de `z-[200]` e `z-[300]` para `z-50`, a mesma camada do Dialog, do DropdownMenu e do Tooltip. Antes, um diálogo ou menu aberto de dentro de um popover ficava atrás dele. Na mesma camada vale a ordem no DOM; o Sonner continua por cima (`z-[9999]`). Política documentada na story do Popover, com teste de menu e diálogo abertos de dentro de um popover. **Atenção:** quem dependia do `z-[200]` para ficar acima de outro elemento fixo (cabeçalho, sidebar com `z-index` alto) deve rever.
