---
"@grupoitss/prizm-ui": minor
---

**Carousel: novas props, vertical que rola e acessibilidade (WCAG 2.2 AA)**

- **Props novas:** `slidesPerView` (1, 2 ou 3), `controlsPosition` (`outside` ou `inside`, para Card e telas estreitas) e `showCounter` ("Slide 1 de 5").
- **Setas nas pontas:** no primeiro slide aparece só a de avançar e, no último, só a de voltar, como na Pagination. Antes ficavam desligadas, e o foco do teclado se perdia; agora ele passa para a outra seta.
- **Vertical:** o carrossel segue a altura do elemento pai, ou a de `contentClassName`. Antes, mostrava todos os slides de uma vez. As teclas são cima e baixo.
- **Teclado:** as setas do teclado não são mais capturadas dentro dos slides, e o cursor de um campo volta a andar.
- **Indicadores:** área clicável de 24px (antes, 8px), anel de foco do Prizm e `aria-current` no atual. As setas ficam no centro do slide, e não do conjunto com os indicadores.
- **Nomes:** setas em português, "1 de 5" em cada slide e a troca de slide anunciada ao leitor de tela.
- **Tamanho:** as setas usam `control-height/sm`: 32px, e 28px no Digitrol.
- **Movimento reduzido:** sem animação quando o sistema pede.
- **Avisos no console, em desenvolvimento:** falta de `aria-label`, carrossel só com arraste e vertical sem altura.

**Quebra:** quem localiza as setas pelos nomes "Previous slide" e "Next slide", ou espera encontrá-las desligadas nas pontas, precisa ajustar os testes para "Slide anterior" e "Próximo slide".
