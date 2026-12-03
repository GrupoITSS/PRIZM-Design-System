---
"@grupoitss/prizm-ui": minor
---

Avatar: nova prop `shape` (`"circle"` padrão, `"square"`). Com `"square"`, a raiz, a imagem e as iniciais usam `radius/md` (o raio de controle: 8px nas marcas padrão, 4px no Docnix), em todos os tamanhos. O badge de status continua redondo, no canto, e o contador +N do `AvatarGroupCount` não muda. A raiz ganha `data-shape`. Exportado o tipo `AvatarShape`. No Figma, propriedade Shape (Circle, Square) no Avatar. Sem `shape`, nada muda.

As iniciais do fallback ficam menores no `xs` (8px) e no `sm` (10px), porque `text-xs` estourava o círculo de 20px.
