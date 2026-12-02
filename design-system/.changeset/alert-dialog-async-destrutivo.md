---
"@grupoitss/prizm-ui": minor
---

AlertDialog (API por props), pedido do time do CMS:

- `onAction` pode devolver uma Promise. Enquanto ela roda, a ação fica em `loading` (com `actionLoadingText`, opcional), Cancelar fica desabilitado e o Esc não fecha. O modal fecha quando a Promise resolve; se rejeitar, fica aberto para tentar de novo. Funciona com `open` controlado e com `defaultOpen`. Sem Promise, nada muda.
- Nova prop `actionVariant` (`"default"` padrão, `"destructive"`). Com `"destructive"`, a ação usa o Button destrutivo e a mídia fica em `color/destructive-weak` com o ícone em `color/destructive`. `AlertDialogMedia` ganhou `variant` para a composição. O foco ao abrir continua em Cancelar.
- A largura continua em `max-width/lg` (512px). Para texto longo ou conteúdo, use o Dialog com `size`.
