---
"@grupoitss/prizm-ui": patch
---

Dropzone e FileItem: correções de acessibilidade (WCAG 2.2 AA).

- Dropzone: o anel de foco aparece quando o campo de arquivo recebe o foco (antes ficava no `label`, que nunca recebe foco). `aria-invalid` e `aria-describedby` passam para o campo. O spinner de envio volta a ser anunciado (`role="status"`). O texto secundário passa de `/70` para `/90` (de 3,48:1 a 4,30:1 para 5,57:1 ou mais) e, no estado inválido, o texto usa `destructive-strong`. O estado inválido sem `description` avisa no console, em desenvolvimento.
- FileItem: o status usa `text-foreground` (aguardando e processando), `text-success` e `text-destructive`, e é anunciado com `role="status"`. O ícone do tipo de arquivo fica oculto para leitor de tela. O botão de remover passa a se chamar "Remover <arquivo>", com o anel de foco do Button (3px, com offset). O hover do item clicável é `accent/50`, igual ao Item.
- FileList: com `scrollable`, a lista vira região com nome ("Lista de arquivos"), entra no Tab e tem anel de foco. A borda `border-4` foi removida.

Rastreabilidade: mapas de tokens `dropzone.tokens.json` e `file-item.tokens.json`, com teste que confere o mapa contra as classes, e links do Figma e a tag `documentado` nas stories.
