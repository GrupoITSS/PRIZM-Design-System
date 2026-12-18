---
"@grupoitss/prizm-ui": patch
---

Menubar: a lista de cada menu segue o Dropdown Menu (DS-114).

- Item, rótulo, separador, atalho e gatilho de submenu com as mesmas classes do Dropdown Menu: ícone em `muted-foreground`, separador em `border` (antes `muted`), submenu aberto com fundo `accent` e texto na cor do menu.
- Item destrutivo por `variant: "destructive"` (novo), como no Dropdown Menu.
- Borda da barra, da lista e do submenu em `border-border`; submenu com `shadow-lg`; origem da animação com `var()`, que o Tailwind 4 não lia.
- Atalho, ✓, ● e a seta do submenu com `aria-hidden`: o atalho sai do nome acessível do item.
- Tipos e classes exportados no índice do componente (`MenubarProps`, `MenubarItemVariant`, `menubarItemStyles`…).
