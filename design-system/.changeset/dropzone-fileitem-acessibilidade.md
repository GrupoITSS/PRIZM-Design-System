---
"@grupoitss/prizm-ui": patch
---

Dropzone e FileItem: acessibilidade (WCAG 2.2 AA), alinhamento ao Figma e mapa de tokens.

- Dropzone: o anel de foco aparece quando o campo de arquivo recebe o foco (antes ficava no `label`, que nunca recebe foco). `aria-invalid` e `aria-describedby` passam para o campo. O spinner de envio volta a ser anunciado (`role="status"`). O estado inválido sem `description` avisa no console, em desenvolvimento. Alinhado ao Figma: texto secundário sem opacidade (antes `/70`, de 3,48:1 a 4,30:1), borda do desabilitado em `input` inteira, e texto e ícone do inválido em `destructive`.
- FileItem: o status usa `text-foreground` (aguardando e processando), `text-success-strong` (processado) e `text-destructive` (erro), e é anunciado com `role="status"`. Cada tipo de arquivo tem fundo sólido e ícone em `background`: PDF `destructive`, Word `info`, PowerPoint `chart-1`, Excel `success`, imagem e outros `primary`. O ícone fica oculto para leitor de tela. O botão de remover passa a se chamar "Remover <arquivo>", com o anel de foco do Button (3px, com offset). O hover do item clicável é `accent/50`, igual ao Item.
- FileList: com `scrollable`, a lista vira região com nome ("Lista de arquivos"), entra no Tab e tem anel de foco. A borda `border-4` foi removida.
- Rastreabilidade: mapas `dropzone.tokens.json` e `file-item.tokens.json`, com teste que confere o mapa contra as classes, links do Figma e a tag `documentado` nas stories.
