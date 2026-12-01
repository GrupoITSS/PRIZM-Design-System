---
"@grupoitss/prizm-ui": minor
---

Tree: componente novo de árvore, com as decisões de 01/12/2026 (DS-96).

- **Novo componente:** `Tree`, `TreeItem` e `TreeItemAction` em `@grupoitss/prizm-ui/tree`. A árvore de pastas e itens deixa de depender das peças da Sidebar (como no Menu de pastas) e pode entrar na coluna lateral do PageContainer. Busca e "adicionar" ficam com a composição TreeNavigation.
- **Padrão tree do WAI-ARIA:** `role="tree"`, `treeitem` e `group`, com `aria-level`, `aria-expanded` e `aria-selected`. Uma parada de Tab; setas, Home, End, primeira letra, Enter e Espaço. O nome do item vem só do rótulo, sem os filhos.
- **Ações da linha:** `TreeItemAction` (Button ghost icon-xs, 24 × 24px) fica fora do Tab; Shift+F10 ou a tecla de menu abre a ação marcada com `menu`. As ações aparecem em hover, foco e no item escolhido.
- **Visual:** linha de 32px em todos os níveis, hover e escolhido em `accent` (escolhido com peso medium), recuo de 14px com guia em `border`. Dentro da Sidebar, as cores `sidebar-*`. Foco com o anel do Prizm e a linha em foco acima das outras, para o anel não ficar coberto.
- **Linha nova:** `editing` mostra o campo do nome; Enter salva (`onRename`), Esc cancela (`onCancelEdit`).
- **Exceção registrada:** o escolhido se distingue só pelo fundo (`accent` a 1,09–1,95:1 do `background`), como a Sidebar; o estado também vai em `aria-selected`.
