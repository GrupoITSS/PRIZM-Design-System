---
"@grupoitss/prizm-ui": minor
---

`Tree`: arrastar e soltar (pedido 9 do CMS), com o `@dnd-kit/core`, dependência nova do pacote.

- `onMove({ id, targetId, position })`: perto da borda de cima solta antes, da de baixo depois, e no meio de uma pasta, dentro; `targetId: null` é a raiz, pela zona "Mover para a raiz" (`rootDropLabel`) que aparece no fim enquanto se arrasta. A árvore não muda sozinha: quem usa move o dado.
- Regras: não solta no próprio item nem dentro de um descendente, e `inside` só em pasta; `canDrop` acrescenta as do produto. Destino válido em `primary`, inválido em `destructive`.
- A pasta fechada abre depois de 600ms com o item sobre ela. O item arrastado fica a 50%, e o nome dele segue o ponteiro.
- `TreeItem draggable={false}` tira o arrastar (por exemplo, sem permissão); o item continua recebendo outros.
- Teclado: Ctrl+X (Cmd+X) no item, Ctrl+V (Cmd+V) no destino (dentro da pasta ou depois do item), Esc cancela, com aviso para leitor de tela em pt-BR.

Story "Arrastar e soltar".
