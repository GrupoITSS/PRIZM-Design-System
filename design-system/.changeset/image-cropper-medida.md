---
"@grupoitss/prizm-ui": patch
---

ImageCropper: três correções no recorte.

- A área de recorte acompanha a largura do contêiner. Antes, a retangular podia ficar maior que o espaço quando a tela mudava de tamanho. A parte escolhida da imagem se mantém.
- O arquivo sai igual ao que aparece na tela também quando o Dialog já abre com a imagem. Antes, a medida era feita durante a animação de abertura e a área saía maior que a mostrada.
- O movimento e o zoom passam a ser do próprio componente. A dependência `react-easy-crop` sai do pacote; as props não mudam.

A composição PhotoUpload, no Storybook, também mudou: dois cliques em Aplicar salvam uma vez só, e cancelar durante o recorte não salva. Se você copiou o código da 1.0.0, copie de novo.
