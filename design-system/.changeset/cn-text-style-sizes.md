---
"@grupoitss/prizm-ui": patch
---

`cn` reconhece os utilitários de texto do preset (`text-body-*`, `text-label-*` e `text-code-sm`) como tamanho de fonte (DS-113). Antes, o tailwind-merge os lia como cor: `cn("text-body-sm text-muted-foreground")` virava `"text-muted-foreground"`, e `cn("text-body-sm text-xs")` mantinha os dois. Agora a cor fica junto do tamanho, e entre dois tamanhos vence o último. Quem passa `className="text-label-sm"` para um componente do Prizm deixa de apagar a cor de texto dele.
