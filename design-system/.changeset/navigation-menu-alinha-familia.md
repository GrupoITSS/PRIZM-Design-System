---
"@grupoitss/prizm-ui": patch
---

NavigationMenu alinhado à família: o gatilho tem a altura do `control-height` da marca (antes, `h-10` fixo) e o anel de foco do Prizm, como o Button `ghost` (antes, o foco era só uma troca de fundo); o painel, inline ou no viewport, tem o contêiner do Popover (`border-border`, `shadow-md`; o viewport usava `shadow-lg`); o item de lista e o cartão do mega menu ficam com `rounded-sm`, como o item do DropdownMenu. `navigationMenuCardStyles` e `navigationMenuCardHighlightStyles` passam a existir no arquivo de estilos. Mapa de tokens com teste.

Subitens (`children`) do cartão do mega menu viram links de verdade: com subitens, o cartão deixa de ser um link só, o título vira o link principal e cada subitem é um link com foco do teclado (antes, texto sublinhado sem link). `selected` e `onSelect` no item do painel ficam obsoletos, com aviso no console em desenvolvimento: para escolher um valor, use Select ou Combobox. Saem na próxima versão major.
