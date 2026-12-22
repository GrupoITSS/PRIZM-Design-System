---
"@grupoitss/prizm-ui": minor
---

`ImageCropper`: componente novo para recortar imagem com zoom, para foto de perfil e logo (`@grupoitss/prizm-ui/image-cropper`).

- Área redonda ou retangular (`shape`), com a proporção em `aspect` e o zoom máximo em `maxZoom`.
- `onAreaChange` informa a área escolhida, e `getCroppedImage` gera o arquivo em PNG ou JPEG, na largura pedida.
- Move-se a imagem arrastando, com as setas do teclado ou com um clique no ponto que vai para o centro.

É a peça de recorte do antigo PhotoUpload, que saiu do pacote nesta versão. O campo completo agora é a composição PhotoUpload, no Storybook, com o código para copiar.
