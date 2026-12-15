---
"@grupoitss/prizm-ui": patch
---

ContextMenu segue o DropdownMenu: ícone do item em `muted-foreground` (e `accent-foreground` no destaque), item destrutivo por `variant="destructive"` também na composição (`ContextMenuItem`), com o fundo de destaque em `accent`; gatilho do submenu aberto em `accent`; submenu com `shadow-lg`; borda em `border` explícita; origem da animação corrigida. Na API por props, a descrição é ligada por `aria-describedby` e o atalho fica com `aria-hidden`. A seção de rádio chamava `onValueChange` duas vezes por escolha; agora chama uma. `contextMenuItemDestructiveStyles` fica obsoleta.

O rótulo perde a cor própria (`text-foreground`) e fica na cor do menu, como no DropdownMenu. Mapa de tokens (`context-menu.tokens.json`) com teste.
