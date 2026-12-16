---
"@grupoitss/prizm-ui": patch
---

Item interativo: o fundo do hover passa de `accent/80` para `accent/50`. Com `accent/80`, o hover de um Button `ghost` ou `outline` dentro do Item (accent cheio) quase não se distinguia do fundo do Item no tema claro (1,02:1). Com `accent/50` a diferença sobe para 1,05 a 1,08:1 no claro e cerca de 1,5:1 no escuro.
