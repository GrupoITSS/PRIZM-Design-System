---
"@grupoitss/prizm-tokens": major
---

**A vertical PAS passa ao roxo da marca e o tema PAS · CMS deixa de existir** (DS-94, decisão de 19/11/2026).

**Escala nova:** `color.pas.purple.50` a `950`, do guia de marca PAS (100 a 900, com o 500 `#7835f8` como cor da marca). O 50 (`#f3ecff`) e o 950 (`#280946`) são derivados, porque o guia não os tem.

**Tokens do `pas/base` que saem do azul e vão ao roxo** (o neutro continua o `gray`):

| Token | Claro | Escuro |
|---|---|---|
| `primary` (e o `ring`, que o segue) | purple 500 | purple 500 |
| `primary-weak` | purple 50 | purple 950 |
| `primary-strong` | purple 800 | purple 300 |
| `decoration-subtle` / `-soft` / `-muted` | purple 100 / 200 / 300 | purple 950 / 900 / 800 |
| `decoration` / `-strong` / `-bold` | purple 500 / 700 / 900 | purple 600 / 400 / 300 |
| `sidebar-primary` | purple 500 (era `gray` 900) | purple 500 (era `blue` 700) |
| `sidebar-primary-foreground` | white (era `gray` 50) | white (era `gray` 50) |

**Contraste:** texto branco sobre o purple 500 a 5,73:1 (AA passa; AAA não). O botão contra a página fica a 5,73:1 no claro e a 3,51:1 no escuro. O anel de foco, que segue o primário, passa dos 3:1 nos dois modos.

**Quebra:** o tema `PAS · CMS` (`data-brand="pas" data-product="cms"`) e o set `pas/cms` saem. O CMS usa o tema `PAS`, já com o roxo. Somem `dist/css/pas/cms.css`, `@grupoitss/prizm-tokens/ts/pas-cms` e a pasta `ios/pas-cms` (`PrizmPasCms*`).

**Como migrar:** trocar `data-product="cms"` (e o import `ts/pas-cms`, ou `PrizmPasCms*` no iOS) pelo tema PAS. O violet 900 do CMS no claro (`#4c1d95`) vira o purple 500 (`#7835f8`), mais claro e mais vivo.
