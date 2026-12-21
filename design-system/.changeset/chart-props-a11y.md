---
"@grupoitss/prizm-ui": minor
---

Chart documentado (mapa de tokens com teste, links na story e tag `documentado`). Novos tipos `pie`, `radar` e `radial` e as props `stacked`, `stackOffset`, `horizontal`, `curve`, `gradient`, `showDots`, `dotColors`, `showLabels`, `labelFormatter`, `activeIndex`, `donut`, `centerLabel`, `gridType` e `filled`. O tooltip passa a usar `color/tooltip` e `color/tooltip-foreground` (nome a 70%, valor a 100%). Acessibilidade: `accessibilityLayer` passa a ser `true` por padrão, anel de foco de 3px com `ring` no gráfico, e as props `ariaLabel` (obrigatória) e `description`, ligada por `aria-describedby`. Quebra: quem usa `<Chart>` precisa passar `ariaLabel`.
