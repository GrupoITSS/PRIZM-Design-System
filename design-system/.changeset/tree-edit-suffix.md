---
"@grupoitss/prizm-ui": minor
---

**Tree: `editSuffix` no `TreeItem` (pedido 17 do CMS).** Texto fixo mostrado logo depois do campo enquanto `editing` está ligado, como a extensão de um arquivo (`editSuffix=".pdf"`). A pessoa vê que a extensão não muda e não precisa digitá-la.

- Não faz parte do valor do campo: o `onRename` continua recebendo só o que foi digitado.
- É lido junto com o campo (`aria-describedby`) e não recebe o foco do teclado.
- Herda a cor da linha, para não cair abaixo de 4,5:1 em hover ou escolhida no escuro.
- Com `editSuffix`, passe em `label` só o nome, sem a extensão, enquanto `editing` está ligado.
- Novo export: `treeItemEditSuffixStyles`. Story "Renomear com extensão fixa".
