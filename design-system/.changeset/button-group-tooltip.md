---
"@grupoitss/prizm-ui": patch
---

`ButtonGroup`: os cantos, a borda e o foco alcançam o botão dentro de um envoltório, como o `<span>` que o `Tooltip` pede no botão desativado, e o `ButtonGroupSeparator` segue a variante desse botão (pedido 15 do CMS). O separador vertical passa a esticar na altura do grupo: com `h-full`, ficava com 1px de altura e só o vão entre os botões aparecia. Story "Com Tooltip".
