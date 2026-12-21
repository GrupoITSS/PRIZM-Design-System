---
"@grupoitss/prizm-ui": patch
---

ScrollArea: `aria-label` e `aria-labelledby` agora nomeiam a viewport, que é o elemento que recebe o foco por teclado, e ligam `role="region"`; antes iam para a raiz. Sem nome, a viewport segue sem role. A barra perde a borda transparente e passa a ter 2px de padding: o polegar fica com 6px, como no Figma. Stories em pt-BR, com a tag `documentado` e uma story com conteúdo focável. JSDoc do componente com blocos de código corrigidos.
