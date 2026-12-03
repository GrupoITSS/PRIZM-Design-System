---
"@grupoitss/prizm-ui": minor
---

Resizable: nova prop `resizeTargetMinimumSize` no `ResizablePanels`, com `{ coarse, fine }` em px. É o tamanho mínimo da área que aceita o arraste da alça, centrada na linha de 1px: `fine` para mouse e `coarse` para toque. O padrão do Prizm é `{ fine: 10, coarse: 24 }`: o mouse segue o padrão da `react-resizable-panels` (10), e o toque sobe de 20 para 24, para cumprir o alvo mínimo da WCAG 2.5.8. A área extra é invisível e só vale em telas de toque. Equivale ao `hitAreaMargins` da `react-resizable-panels` 2.x, mas a medida é o tamanho total da área, e não a margem de cada lado.
