---
"@grupoitss/prizm-ui": minor
---

**Tree: abrir e recolher animam a altura (pedido 15 do CMS).**

- O grupo de filhos abre e fecha pela altura (`grid-template-rows`, de 0 a 1 `fr`), com os tokens de movimento do DS: `duration-base` (200ms), `ease-out` ao abrir e `ease-in` ao fechar. A seta também usa `duration-base`, no lugar do `duration-200` solto.
- Com `prefers-reduced-motion`, abre e fecha sem animação, e a seta sem transição.
- Ao fechar, o grupo fica no DOM até a transição acabar (ou 350ms, se o `transitionend` não vier) e sai. Enquanto isso, ele tem `inert` e `data-state="closed"`: os filhos que estão saindo não recebem foco nem entram na navegação por setas.
- Uma pasta que já nasce aberta (`defaultExpanded`) não anima. O arrastar e soltar e a abertura automática por pairar (600ms) seguem como antes.
- **Atenção:** a lista de filhos passa a ficar dentro de dois `div` (`data-slot="tree-group-wrapper"` e `"tree-group-clip"`), e a pasta fechada mantém os filhos no DOM por cerca de 200ms. Quem selecionava `li > ul` direto, ou testava que os filhos somem logo depois de fechar, deve ajustar (por exemplo, com `waitFor`).
- Novos exports: `treeGroupWrapperStyles` e `treeGroupClipStyles`.
