---
"@grupoitss/prizm-ui": minor
---

Table e DataTable: linha nova destacada (DS-99). `highlightedRows` marca as linhas com `data-highlighted` e o fundo `color/accent`, que some sozinho em 3s (2s fixo, 1s de saída). A criação é anunciada em um `role="status"` (`highlightedLabel`), e `onHighlightEnd` avisa o fim da animação. A primitiva `TableRow` aceita `highlighted`. Com movimento reduzido, o fundo sai sem transição.
