---
"@grupoitss/prizm-ui": minor
---

`Tree` (pedido 9 do CMS, carga sob demanda e criação):

- `Tree` `onExpand`: avisa a pasta que acabou de abrir, para carregar os filhos sob demanda.
- `TreeItem` `loading` (e `loadingLabel`): com a pasta aberta, "Carregando…" no lugar dos filhos, fora da navegação da árvore, com `aria-busy` no item.
- `TreeItem` `error`, `onRetry` (e `retryLabel`): a mensagem de erro da carga e o botão de tentar de novo.
- `editing` num item que existe abre o campo com o nome, selecionado, para renomear; sair sem mudar cancela. Numa linha nova (`label=""`), o campo continua começando vazio.

Stories "Carga sob demanda" e "Criar e renomear".
