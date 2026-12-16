---
"@grupoitss/prizm-ui": minor
---

Componentes passam a usar os estilos de texto do Core (DS-112): `text-body-*`, `text-label-*` e `text-label-md-strong` no lugar de `text-xs`, `text-sm` e `text-base` com `font-*` solto. Na maior parte, o visual não muda. Mudanças visuais decididas:

- Rótulo de formulário (Label, Checkbox, Radio Group, Switch, Field): `label-sm`, com 24 px de altura mínima, a mesma com e sem o botão de info. O Field vertical passa de `gap-3` para `gap-2.5`, a descrição do Field fica colada ao rótulo (`gap-0`) e a do Radio Group a `gap-0.5`.
- Badge: `label-xs` nos tamanhos `sm` e `md` e `label-sm` no `lg`, com peso 500 no lugar de 600.
- Títulos de Dialog, Sheet e Drawer: `text-lg font-semibold`, sem `leading-none` e `tracking-tight` (estilo `heading/2xs`, 18/28). O título do Empty segue o mesmo estilo.
- Rótulos de DropdownMenu, ContextMenu e Menubar: `label-sm`, com peso 500 no lugar de 600.
- CardTitle: `label-md-strong` (16/24/600), sem `leading-none` e `tracking-tight`. Legenda do Field (`FieldLegend`): `label-md`.
- Descrição do Empty: `body-sm`, sem `/relaxed`.

Os mapas `*.tokens.json` trocam `fontSize` e `fontWeight` por `textStyle`, com o nome do estilo do Core.
