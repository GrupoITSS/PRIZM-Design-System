---
"@grupoitss/prizm-ui": minor
---

Pagination: Anterior e Primeira somem na primeira página, e Próxima e Última na última (antes ficavam com `aria-disabled`). Com uma página só, a navegação inteira some e fica apenas o resumo; sem resumo, o componente não renderiza nada. Se a seta que tinha o foco desaparece, o foco vai para a página atual. O texto do resumo passa a mostrar quantos itens a página atual tem, do total encontrado ("Mostrando 10 de 23", e "Mostrando 3 de 3" com uma página). `formatTotal` agora recebe `{ start, end, count, total }`. Nova prop `showNav` (padrão `true`) liga e desliga a navegação, como "Show Nav" no Figma. No DataTable com `pagination`, o texto muda do mesmo jeito. As reticências viram um botão que abre um Popover só com as páginas escondidas daquele lado: a da esquerda lista as anteriores à atual, a da direita, as posteriores. Escolher uma página fecha o painel e leva o foco para a página atual. Sem `onPageChange` e sem `getHref`, ficam só como ícone.
