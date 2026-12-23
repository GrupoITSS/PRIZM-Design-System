---
"@grupoitss/prizm-ui": minor
---

Dropzone: tamanho `sm`, limite de tamanho do arquivo e correção do arraste.

- `size="sm"`: faixa baixa para formulários e janelas, com o ícone à esquerda e a descrição dentro da área.
- `maxSize`: tamanho máximo de cada arquivo, em bytes.
- `onInvalidFiles` recebe um segundo argumento, com o motivo de cada recusa: `type`, `size` ou `count`. Quem usa só o primeiro não precisa mudar nada.
- **Correção:** sem `multiple`, arrastar vários arquivos entregava todos em `onFilesChange`. Agora entrega só o primeiro aceito, e os outros vão para `onInvalidFiles` com o motivo `count`.
- **Mudança visual:** a área ocupa toda a largura do contêiner, nos dois tamanhos (antes, até 672px). Para limitar, passe `className="max-w-2xl"`.
