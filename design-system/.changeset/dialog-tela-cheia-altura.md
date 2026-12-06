---
"@grupoitss/prizm-ui": minor
---

`Dialog` (pedido 13 do CMS):

- `size="fullscreen"`: cobre a tela inteira, sem a folga de 16px, sem raio e sem borda.
- `height`: `auto` (padrão) segue o conteúdo; `fill` ocupa a tela menos 32px, e o `DialogBody` rola. Também na API simplificada.
- `variant="plain"` no `DialogContent`: sem o cartão (fundo, borda, padding e sombra), para o visualizador de imagem; o botão fechar ganha fundo `color/background`.
- Com `modal={false}`, o `DialogContent` põe um overlay que não bloqueia os cliques da página (o Radix não renderiza o `Dialog.Overlay` fora do modo modal).

Stories "Tela cheia", "Altura que ocupa a tela", "Visualizador de imagem" e "Não modal".
