---
"@grupoitss/prizm-ui": patch
---

Combobox: a lista volta a receber clique dentro de um Dialog modal. O Dialog desliga o ponteiro do resto da página (`pointer-events: none` no body) e a lista, que abre fora do painel, herdava esse bloqueio.
