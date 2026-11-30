---
"@grupoitss/prizm-ui": minor
---

Pagination: seletor "Linhas por página" (`pageSize`, `pageSizeOptions` com 10, 25, 50 e 100, `onPageSizeChange`) e total "Mostrando 1–10 de 23" (`totalItems`, `formatTotal`), num grupo à esquerda, com a navegação à direita. Janela de páginas com tamanho fixo (7 itens com `siblingCount=1`), sem a barra mudar de largura ao navegar. DataTable: o rodapé usa o Pagination, com `perPageOptions` e `onPerPageChange` em `pagination` (GIES-2088).

Tela estreita: a barra quebra em duas linhas e as setas olham a largura do contêiner (`@container/pagination`). Abaixo de 32rem (40rem com Primeira e Última), Anterior e Próxima ficam só com o ícone, com o nome mantido no `aria-label`; abaixo de 28rem, Primeira e Última saem; abaixo de 24rem, os itens descem para `control-height-sm`. Story "Tela estreita".
