---
"@grupoitss/prizm-ui": minor
---

Slider alinhado ao Figma e à acessibilidade (decisões de 21/12): tamanho único (polegar de 16px, trilho de 6px, a prop `size` sai), trilho em `bg-muted`, hover com halo em `color/accent`, disabled com `opacity-50` no Slider inteiro e tooltip do valor também com o foco do teclado. Acessibilidade: área de toque de 24px no polegar, `aria-labelledby` repassado ao polegar, nomes "mínimo" e "máximo" no range (ou `thumbLabels`), aviso no console sem nome, `aria-disabled` no polegar e texto de ajuda ligado por `aria-describedby` com `aria-invalid`.
