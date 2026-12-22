---
"@grupoitss/prizm-ui": major
---

Primeira versão estável: todos os componentes do pacote estão documentados no Figma, no Storybook e no CMS. A partir daqui, uma mudança que quebra o uso sobe a versão major.

**Removidos:** `SearchPopover`, `AlertMessage` e `PhotoUpload`, com os caminhos `@grupoitss/prizm-ui/search-popover`, `/alert-message` e `/photo-upload`. A dependência `tailwind-variants` sai do pacote: se o seu app usa, instale-a direto.

**SearchPopover → `Combobox`.** O Combobox já traz a lista de sugestões, o teclado e o anúncio ao leitor de tela. Para resultados que vêm do servidor, use `filter={null}`, `filteredItems` e `onInputValueChange`, como na story "Busca de membros".

**AlertMessage → `Alert`.**

| AlertMessage | Alert |
| --- | --- |
| `kind="error"` | `variant="destructive"` |
| `kind="warning"`, `"success"` ou `"info"` | `variant` com o mesmo nome |
| sem `kind` | `variant="info"` |
| `message` | `title` |
| `items` | uma lista (`<ul>`) em `description` |
| ícone automático | passe em `icon` |
| `showIcon={false}` | não passe `icon` |
| `canDismiss` | não tinha efeito: remova |

O Alert interrompe o leitor de tela só em `destructive` e `warning`; `info` e `success` são anunciados sem interromper. Para manter o anterior, passe `role="alert"`.

**NavigationMenu: `selected` e `onSelect` saem do item do painel.** Navegação leva a páginas: passe `href`. Para escolher um valor, use `Select` ou `Combobox`.

**Table e DataTable: `center` sai do alinhamento** (`align` e `cellAlign`). Use `left`, o padrão, ou `right` para números.

**PhotoUpload → composição.** Ele deixa de ser componente: copie o código da story Compositions/PhotoUpload, que usa `Avatar`, `Button`, `Dialog`, `Dropzone` e o novo `ImageCropper`. `getCroppedImg` vira `getCroppedImage`, que devolve o arquivo (`Blob`) em vez de um endereço.
