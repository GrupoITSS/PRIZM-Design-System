---
"@grupoitss/prizm-ui": patch
---

O `cn` reconhece os utilitários de texto com o sufixo `-strong` (como `text-label-md-strong`) como tamanho de fonte. Antes, o tailwind-merge os lia como cor de texto e descartava a cor do componente quando vinham juntos.
