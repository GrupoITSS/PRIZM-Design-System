---
"@grupoitss/prizm-ui": minor
---

ScrollArea: a raiz passa a trazer `rounded-md border` (borda de 1px em `color/border` e `radius/md`), como no Figma. Antes, borda e raio vinham só do `className`. Quem já passa `rounded-md border` não vê mudança, e `rounded-*` ou `border-0` no `className` continuam sobrescrevendo.

**Mudança visual:** um ScrollArea usado sem borda nem raio no `className` passa a ter os dois. Para manter o visual anterior, passe `border-0 rounded-none`.
