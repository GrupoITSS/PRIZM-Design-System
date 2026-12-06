---
"@grupoitss/prizm-ui": minor
---

`Tree` (pedido 9 do CMS, parte dos itens do portal):

- `TreeItem` `description`: segunda linha abaixo do nome (por exemplo, o código do artigo), lida como descrição do item.
- `TreeItem` `tooltip`: a dica do Tooltip do Prizm na linha.
- `Tree` `highlight`: realça no rótulo o trecho que casa com a busca, sem diferenciar maiúscula nem acento (`primary-weak`/`primary-strong`). A árvore não filtra.
- `Tree` `scrollToSelected`: rola até o item escolhido quando ele muda ou quando a pasta dele abre.
- Exportado `splitHighlight`. Story "Portal: busca, código e dica".
