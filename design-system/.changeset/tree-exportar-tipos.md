---
"@grupoitss/prizm-ui": patch
---

**Tree: exporta `TreeMove` e `TreeDropPosition`.** São os tipos do argumento de `onMove` e `canDrop`, que já estavam nas props mas não saíam de `@grupoitss/prizm-ui/tree` nem da raiz. Só `export type`; nada muda em tempo de execução. Quem escrevia `Parameters<NonNullable<TreeProps["onMove"]>>[0]` pode importar o tipo.
