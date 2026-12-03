---
"@grupoitss/prizm-ui": minor
---

Resizable: nova prop `resizeTargetMinimumSize` no `ResizablePanels`, com `{ coarse, fine }` em px. É o tamanho mínimo da área que aceita o arraste da alça, centrada na linha de 1px: `fine` para mouse (padrão da biblioteca: 10) e `coarse` para toque (padrão: 20). Sem a prop, nada muda. Equivale ao `hitAreaMargins` da `react-resizable-panels` 2.x, mas a medida é o tamanho total da área, e não a margem de cada lado.
