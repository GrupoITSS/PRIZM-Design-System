# @grupoitss/prizm-ui

## 1.0.1

### Patch Changes

- 6c3f12d: ImageCropper e Dropzone: correções no recorte de imagem e no aviso de arquivo recusado.

  - A área de recorte acompanha a largura do contêiner. Antes, a retangular podia ficar maior que o espaço quando a tela mudava de tamanho. A parte escolhida da imagem se mantém.
  - O arquivo sai igual ao que aparece na tela também quando o Dialog já abre com a imagem. Antes, a medida era feita durante a animação de abertura e a área saía maior que a mostrada.
  - `getCroppedImage` gera o arquivo de uma imagem de outro endereço quando o servidor libera o CORS. Antes, podia falhar porque o navegador reaproveitava a cópia já baixada sem CORS. Quando o servidor não libera, a mensagem do erro diz o que fazer.
  - Dropzone: com `invalid`, a mensagem em `description` é anunciada ao leitor de tela (`role="alert"`), também quando a recusa se repete.
  - O movimento e o zoom passam a ser do próprio componente. A dependência `react-easy-crop` sai do pacote; as props não mudam.

  A composição PhotoUpload, no Storybook, também mudou: dois cliques em Aplicar salvam uma vez só, e cancelar durante o recorte não salva. Se você copiou o código da 1.0.0, copie de novo.

## 1.0.0

### Major Changes

- ddffbca: Primeira versão estável: todos os componentes do pacote estão documentados no Figma, no Storybook e no CMS. A partir daqui, uma mudança que quebra o uso sobe a versão major.

  **Removidos:** `SearchPopover`, `AlertMessage` e `PhotoUpload`, com os caminhos `@grupoitss/prizm-ui/search-popover`, `/alert-message` e `/photo-upload`. A dependência `tailwind-variants` sai do pacote: se o seu app usa, instale-a direto.

  **SearchPopover → `Combobox`.** O Combobox já traz a lista de sugestões, o teclado e o anúncio ao leitor de tela. Para resultados que vêm do servidor, use `filter={null}`, `filteredItems` e `onInputValueChange`, como na story "Busca de membros".

  **AlertMessage → `Alert`.**

  | AlertMessage                              | Alert                               |
  | ----------------------------------------- | ----------------------------------- |
  | `kind="error"`                            | `variant="destructive"`             |
  | `kind="warning"`, `"success"` ou `"info"` | `variant` com o mesmo nome          |
  | sem `kind`                                | `variant="info"`                    |
  | `message`                                 | `title`                             |
  | `items`                                   | uma lista (`<ul>`) em `description` |
  | ícone automático                          | passe em `icon`                     |
  | `showIcon={false}`                        | não passe `icon`                    |
  | `canDismiss`                              | não tinha efeito: remova            |

  O Alert interrompe o leitor de tela só em `destructive` e `warning`; `info` e `success` são anunciados sem interromper. Para manter o anterior, passe `role="alert"`.

  **NavigationMenu: `selected` e `onSelect` saem do item do painel.** Navegação leva a páginas: passe `href`. Para escolher um valor, use `Select` ou `Combobox`.

  **Table e DataTable: `center` sai do alinhamento** (`align` e `cellAlign`). Use `left`, o padrão, ou `right` para números.

  **PhotoUpload → composição.** Ele deixa de ser componente: copie o código da story Compositions/PhotoUpload, que usa `Avatar`, `Button`, `Dialog`, `Dropzone` e o novo `ImageCropper`. `getCroppedImg` vira `getCroppedImage`, que devolve o arquivo (`Blob`) em vez de um endereço.

### Minor Changes

- 5e2b34a: **Carousel: novas props, vertical que rola e acessibilidade (WCAG 2.2 AA)**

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

- 7616a1a: Chart documentado (mapa de tokens com teste, links na story e tag `documentado`). Novos tipos `pie`, `radar` e `radial` e as props `stacked`, `stackOffset`, `horizontal`, `curve`, `gradient`, `showDots`, `dotColors`, `showLabels`, `labelFormatter`, `activeIndex`, `donut`, `centerLabel`, `gridType` e `filled`. O tooltip passa a usar `color/tooltip` e `color/tooltip-foreground` (nome a 70%, valor a 100%). Acessibilidade: `accessibilityLayer` passa a ser `true` por padrão, anel de foco de 3px com `ring` no gráfico, e as props `ariaLabel` (obrigatória) e `description`, ligada por `aria-describedby`. Quebra: quem usa `<Chart>` precisa passar `ariaLabel`.
- f7095ce: Dropzone: tamanho `sm`, limite de tamanho do arquivo e correção do arraste.

  - `size="sm"`: faixa baixa para formulários e janelas, com o ícone à esquerda e a descrição dentro da área.
  - `maxSize`: tamanho máximo de cada arquivo, em bytes.
  - `onInvalidFiles` recebe um segundo argumento, com o motivo de cada recusa: `type`, `size` ou `count`. Quem usa só o primeiro não precisa mudar nada.
  - **Correção:** sem `multiple`, arrastar vários arquivos entregava todos em `onFilesChange`. Agora entrega só o primeiro aceito, e os outros vão para `onInvalidFiles` com o motivo `count`.
  - **Mudança visual:** a área ocupa toda a largura do contêiner, nos dois tamanhos (antes, até 672px). Para limitar, passe `className="max-w-2xl"`.

- a48e151: Componentes passam a usar os estilos de texto do Core (DS-112): `text-body-*`, `text-label-*` e `text-label-md-strong` no lugar de `text-xs`, `text-sm` e `text-base` com `font-*` solto. Na maior parte, o visual não muda. Mudanças visuais decididas:

  - Rótulo de formulário (Label, Checkbox, Radio Group, Switch, Field): `label-sm`, com 24 px de altura mínima, a mesma com e sem o botão de info. O Field vertical passa de `gap-3` para `gap-2.5`, a descrição do Field fica colada ao rótulo (`gap-0`) e a do Radio Group a `gap-0.5`.
  - Badge: `label-xs` nos tamanhos `sm` e `md` e `label-sm` no `lg`, com peso 500 no lugar de 600.
  - Títulos de Dialog, Sheet e Drawer: `text-lg font-semibold`, sem `leading-none` e `tracking-tight` (estilo `heading/2xs`, 18/28). O título do Empty segue o mesmo estilo.
  - Rótulos de DropdownMenu, ContextMenu e Menubar: `label-sm`, com peso 500 no lugar de 600.
  - CardTitle: `label-md-strong` (16/24/600), sem `leading-none` e `tracking-tight`. Legenda do Field (`FieldLegend`): `label-md`.
  - Descrição do Empty: `body-sm`, sem `/relaxed`.

  Os mapas `*.tokens.json` trocam `fontSize` e `fontWeight` por `textStyle`, com o nome do estilo do Core.

- 4629ce8: `ImageCropper`: componente novo para recortar imagem com zoom, para foto de perfil e logo (`@grupoitss/prizm-ui/image-cropper`).

  - Área redonda ou retangular (`shape`), com a proporção em `aspect` e o zoom máximo em `maxZoom`.
  - `onAreaChange` informa a área escolhida, e `getCroppedImage` gera o arquivo em PNG ou JPEG, na largura pedida.
  - Move-se a imagem arrastando, com as setas do teclado ou com um clique no ponto que vai para o centro.

  É a peça de recorte do antigo PhotoUpload, que saiu do pacote nesta versão. O campo completo agora é a composição PhotoUpload, no Storybook, com o código para copiar.

- de7bad5: MaskedInput: máscara pelo nome, máscara de data e correções ao editar, colar e usar no celular.

  **Novo**

  - `mask` aceita o nome da máscara: `"cpf"`, `"cnpj"`, `"phone"`, `"cep"`, `"date"` e `"digits"`. O `MaskTypeEnum` e o `maskMappings` ficam obsoletos, mas continuam funcionando.
  - Máscara de data (`dd/mm/aaaa`), que aceita também o formato da API (`2026-12-22`).
  - `formatFieldValue` e `stripFieldValue` aceitam os mesmos nomes.

  **Correções**

  - O cursor fica onde a pessoa está editando; antes pulava para o fim e o próximo número entrava no lugar errado.
  - Com o campo cheio, a tecla a mais é ignorada; antes empurrava o último dígito para fora.
  - Telefone colado ou vindo da API com `+55`, ou com zero antes do DDD, sai certo. O `stripFieldValue` e o `splitPhoneBr` também tiram o `55`.
  - `value` e `defaultValue` aparecem formatados desde o início.
  - O celular abre o teclado numérico (no CNPJ, o normal, porque ele aceita letras).
  - No escuro, o fundo é o mesmo do `Input`.

  **Migração: a prop `error` saiu**

  A mensagem de erro fica no `Field`, como no `Input`:

  ```diff
  - <MaskedInput mask={MaskTypeEnum.CPF} error="CPF inválido." />
  + <Field data-invalid>
  +   <FieldLabel htmlFor="cpf">CPF</FieldLabel>
  +   <MaskedInput id="cpf" mask="cpf" aria-invalid aria-describedby="cpf-erro" />
  +   <FieldError id="cpf-erro">CPF inválido.</FieldError>
  + </Field>
  ```

  O componente não cria mais uma `div` em volta do campo.

- 8ecef57: ScrollArea: a raiz passa a trazer `rounded-md border` (borda de 1px em `color/border` e `radius/md`), como no Figma. Antes, borda e raio vinham só do `className`. Quem já passa `rounded-md border` não vê mudança, e `rounded-*` ou `border-0` no `className` continuam sobrescrevendo.

  **Mudança visual:** um ScrollArea usado sem borda nem raio no `className` passa a ter os dois. Para manter o visual anterior, passe `border-0 rounded-none`.

- d37b9ae: Slider alinhado ao Figma e à acessibilidade (decisões de 21/12): tamanho único (polegar de 16px, trilho de 6px, a prop `size` sai), trilho em `bg-muted`, hover com halo em `color/accent`, disabled com `opacity-50` no Slider inteiro e tooltip do valor também com o foco do teclado. Acessibilidade: área de toque de 24px no polegar, `aria-labelledby` repassado ao polegar, nomes "mínimo" e "máximo" no range (ou `thumbLabels`), aviso no console sem nome, `aria-disabled` no polegar e texto de ajuda ligado por `aria-describedby` com `aria-invalid`.

### Patch Changes

- 1572a01: AspectRatio documentado (DS-114): mapa com as 17 proporções do Figma e teste que as confere contra `ASPECT_RATIO_PRESETS`; story em pt-BR com os links do Figma, a story "Com raio" e a tag `documentado`. Sem mudança de comportamento.
- d8edf7f: ButtonGroup: nova story "Escolher arquivo" e três testes para a composição do botão que abre o seletor de arquivos com um campo somente leitura mostrando o nome. O `Button` entra como `<label>` (`asChild`) com o `<input type="file">` dentro, escondido só visualmente, e o anel de foco aparece no rótulo. Sem mudança de API nem de visual nos componentes.
- 88cd2fa: Mapa de tokens do Chart atualizado depois que o Donut (traço em `color/card`), o Radial e o Radar (texto em `color/foreground`) foram religados no Figma. Não muda o comportamento do componente.
- c445410: Chart: voltam os eixos X e Y de bar, line e area, as barras de `horizontal` e o nome da categoria no título do tooltip. O anel de foco aparece no foco por teclado, o quadrado de cor do tooltip volta a ter a cor da série, a legenda e o tooltip do `radial` mostram o nome de cada item, e o eixo do `radar` usa `color/muted-foreground`. O valor de `showLabels` não é mais cortado no topo.
- f88f7e3: O `cn` reconhece os utilitários de texto com o sufixo `-strong` (como `text-label-md-strong`) como tamanho de fonte. Antes, o tailwind-merge os lia como cor de texto e descartava a cor do componente quando vinham juntos.
- ceda62e: ContextMenu segue o DropdownMenu: ícone do item em `muted-foreground` (e `accent-foreground` no destaque), item destrutivo por `variant="destructive"` também na composição (`ContextMenuItem`), com o fundo de destaque em `accent`; gatilho do submenu aberto em `accent`; submenu com `shadow-lg`; borda em `border` explícita; origem da animação corrigida. Na API por props, a descrição é ligada por `aria-describedby` e o atalho fica com `aria-hidden`. A seção de rádio chamava `onValueChange` duas vezes por escolha; agora chama uma. `contextMenuItemDestructiveStyles` fica obsoleta.

  O rótulo perde a cor própria (`text-foreground`) e fica na cor do menu, como no DropdownMenu. Mapa de tokens (`context-menu.tokens.json`) com teste.

- 344fdef: Dropzone e FileItem: acessibilidade (WCAG 2.2 AA), alinhamento ao Figma e mapa de tokens.

  - Dropzone: o anel de foco aparece quando o campo de arquivo recebe o foco (antes ficava no `label`, que nunca recebe foco). `aria-invalid` e `aria-describedby` passam para o campo. O spinner de envio volta a ser anunciado (`role="status"`). O estado inválido sem `description` avisa no console, em desenvolvimento. Alinhado ao Figma: texto secundário sem opacidade (antes `/70`, de 3,48:1 a 4,30:1), borda do desabilitado em `input` inteira, e texto e ícone do inválido em `destructive`.
  - FileItem: o status usa `text-foreground` (aguardando e processando), `text-success-strong` (processado) e `text-destructive` (erro), e é anunciado com `role="status"`. Cada tipo de arquivo tem fundo sólido e ícone em `background`: PDF `destructive`, Word `info`, PowerPoint `chart-1`, Excel `success`, imagem e outros `primary`. O ícone fica oculto para leitor de tela. O botão de remover passa a se chamar "Remover <arquivo>", com o anel de foco do Button (3px, com offset). O hover do item clicável é `accent/50`, igual ao Item.
  - FileList: com `scrollable`, a lista vira região com nome ("Lista de arquivos"), entra no Tab e tem anel de foco. A borda `border-4` foi removida.
  - Rastreabilidade: mapas `dropzone.tokens.json` e `file-item.tokens.json`, com teste que confere o mapa contra as classes, links do Figma e a tag `documentado` nas stories.

- 980b07a: Dropzone e FileItem passam a apontar para o artigo no CMS: link no mapa de tokens (`sources.article`) e na descrição das stories.
- 58c0ea1: Mapas de tokens de Icon e Spinner atualizados depois de religar os ícones do Figma ao `stroke-width/*` do tamanho (DS-119): Icon ganha os tamanhos 28 e 32px e a regra para 8, 14 e 15px; o `xl` do Spinner usa `stroke-width/2-67`. Saem as divergências resolvidas.
- 3113dc7: Mapas de tokens de Icon e Spinner atualizados com a decisão DS-119: o Core ganhou `stroke-width/2-33` e `stroke-width/2-67`, e a lacuna do seletor de traço no Figma (`stroke-width` e `border-width` com o mesmo escopo) ficou registrada.
- 0a9ea21: HoverCard segue o Popover: o painel passa de 256 para 288 px (`w-72`, o Popover `md`), com borda `border-border` explícita e a origem da animação corrigida (`origin-[var(...)]`). A mesma correção da origem vale para o Popover. `hoverCardContentStyles` e o tipo `HoverCardProps` passam a ser exportados. Mapa de tokens (`hover-card.tokens.json`) com teste de paridade com o Popover.
- ce52480: Item interativo: o fundo do hover passa de `accent/80` para `accent/50`. Com `accent/80`, o hover de um Button `ghost` ou `outline` dentro do Item (accent cheio) quase não se distinguia do fundo do Item no tema claro (1,02:1). Com `accent/50` a diferença sobe para 1,05 a 1,08:1 no claro e cerca de 1,5:1 no escuro.
- ce9fd8e: Menubar e NavigationMenu com as medidas do Figma.

  - Menubar: a barra passa a ter a altura do `control-height-md` da marca, 36 px, ou 32 px no Digitrol (antes, 40 px fixos em `h-10`), e o gatilho, `py-1` (28 px; antes, `py-1.5`, 32 px).
  - NavigationMenu: o gatilho e o título do cartão do mega menu ficam em `text-label-sm`, Medium (antes, `text-body-sm`, Regular). O item de lista e a descrição não mudam.

- f0b41e5: Menubar: a lista de cada menu segue o Dropdown Menu (DS-114).

  - Item, rótulo, separador, atalho e gatilho de submenu com as mesmas classes do Dropdown Menu: ícone em `muted-foreground`, separador em `border` (antes `muted`), submenu aberto com fundo `accent` e texto na cor do menu.
  - Item destrutivo por `variant: "destructive"` (novo), como no Dropdown Menu.
  - Borda da barra, da lista e do submenu em `border-border`; submenu com `shadow-lg`; origem da animação com `var()`, que o Tailwind 4 não lia.
  - Atalho, ✓, ● e a seta do submenu com `aria-hidden`: o atalho sai do nome acessível do item.
  - Tipos e classes exportados no índice do componente (`MenubarProps`, `MenubarItemVariant`, `menubarItemStyles`…).

- 5e73a65: NavigationMenu alinhado à família: o gatilho tem a altura do `control-height` da marca (antes, `h-10` fixo) e o anel de foco do Prizm, como o Button `ghost` (antes, o foco era só uma troca de fundo); o painel, inline ou no viewport, tem o contêiner do Popover (`border-border`, `shadow-md`; o viewport usava `shadow-lg`); o item de lista e o cartão do mega menu ficam com `rounded-sm`, como o item do DropdownMenu. `navigationMenuCardStyles` e `navigationMenuCardHighlightStyles` passam a existir no arquivo de estilos. Mapa de tokens com teste.

  Subitens (`children`) do cartão do mega menu viram links de verdade: com subitens, o cartão deixa de ser um link só, o título vira o link principal e cada subitem é um link com foco do teclado (antes, texto sublinhado sem link).

- 071fac5: ScrollArea: `aria-label` e `aria-labelledby` agora nomeiam a viewport, que é o elemento que recebe o foco por teclado, e ligam `role="region"`; antes iam para a raiz. Sem nome, a viewport segue sem role. A barra perde a borda transparente e passa a ter 2px de padding: o polegar fica com 6px, como no Figma. Stories em pt-BR, com a tag `documentado` e uma story com conteúdo focável. JSDoc do componente com blocos de código corrigidos.
- 0cd3be7: Slider documentado: mapa de tokens extraído do Figma (`slider.tokens.json`, 4 variantes e 5 estados do polegar) e teste que o confere contra as classes do código, com as divergências abertas; story com os links do Figma e do artigo e a tag `documentado`. Sem mudança de comportamento.
- 14fa790: Switch: o mapa de tokens passa a registrar o Box em todos os tamanhos (sm, default e lg) e a posição do controle (Start e End, pela ordem dos filhos do Field). Dois testes conferem as duas coisas e duas stories novas as mostram: "Posição do controle" e "Em cartão, por tamanho". Sem mudança de visual nem de API.
- 58a1afd: Tabs: o mapa de tokens passa a registrar a cor do ícone (inativa `muted-foreground`, ativa igual ao texto da aba) e um teste confere que o ícone herda a cor da aba. Nova story "Com ícone". Sem mudança de visual.

## 0.7.0

### Minor Changes

- 4b91cde: Empty: nova mídia `mediaVariant="illustration"`, uma área de 200 × 200 sem fundo para uma ilustração (`<img>` ou `<svg>` passado em `icon`). Corresponde ao `Empty / Media › Variant=illustration` do Figma. O pacote não traz as ilustrações; quem usa passa a sua.
- 243d03a: Novo `@grupoitss/prizm-ui/illustrations`, com as 9 ilustrações Sandy (VectorJuice) do `Empty / Media` do Figma: `MicrositeDevelopmentIllustration`, `NondisclosureAgreementIllustration`, `ResponsiveWebDesignIllustration`, `LowCodeDevelopmentIllustration`, `CompanyBrandingIllustration`, `LandingPageCreationIllustration`, `ExperienceDesignIllustration`, `CooperationIllustration` e `WebsiteAnalysisIllustration`. São 200 × 200 e decorativas por padrão (`aria-hidden`); com `aria-label`, `title` ou `role` passam a ser lidas. Uso: `<Empty mediaVariant="illustration" icon={<CooperationIllustration />} />`.
- d9b0ad2: Label: nova prop `info` (e `infoLabel`). Com ela, o Label mostra um botão de ícone (Info) ao lado do texto, com Tooltip no hover e no foco. O botão fica fora do `<label>`, tem `type="button"` e nome acessível próprio ("Informações sobre {rótulo}"). O `FieldLabel` herda a prop. Sem `info`, nada muda.
- 0bdd23e: Pagination: Anterior e Primeira somem na primeira página, e Próxima e Última na última (antes ficavam com `aria-disabled`). Com uma página só, a navegação inteira some e fica apenas o resumo; sem resumo, o componente não renderiza nada. Se a seta que tinha o foco desaparece, o foco vai para a página atual. O texto do resumo passa a mostrar quantos itens a página atual tem, do total encontrado ("Mostrando 10 de 23", e "Mostrando 3 de 3" com uma página). `formatTotal` agora recebe `{ start, end, count, total }`. Nova prop `showNav` (padrão `true`) liga e desliga a navegação, como "Show Nav" no Figma. No DataTable com `pagination`, o texto muda do mesmo jeito. As reticências viram um botão que abre um Popover só com as páginas escondidas daquele lado: a da esquerda lista as anteriores à atual, a da direita, as posteriores. Escolher uma página fecha o painel e leva o foco para a página atual. Sem `onPageChange` e sem `getHref`, ficam só como ícone.

### Patch Changes

- c35319a: `cn` reconhece os utilitários de texto do preset (`text-body-*`, `text-label-*` e `text-code-sm`) como tamanho de fonte (DS-113). Antes, o tailwind-merge os lia como cor: `cn("text-body-sm text-muted-foreground")` virava `"text-muted-foreground"`, e `cn("text-body-sm text-xs")` mantinha os dois. Agora a cor fica junto do tamanho, e entre dois tamanhos vence o último. Quem passa `className="text-label-sm"` para um componente do Prizm deixa de apagar a cor de texto dele.
- 8789987: Combobox: a lista volta a receber clique dentro de um Dialog modal. O Dialog desliga o ponteiro do resto da página (`pointer-events: none` no body) e a lista, que abre fora do painel, herdava esse bloqueio.
- de5d77d: Pagination: o painel das reticências usa até 5 colunas e fica na largura do conteúdo quando há poucas páginas escondidas (antes ficava sempre com a largura de 5 colunas).

## 0.6.0

### Minor Changes

- a267eb5: **AppHeader: portal público, estados do launcher, textos traduzíveis e botão da IA com estado (pedido 16).**

  - `user` agora é opcional. Sem ele, o header não mostra avatar nem menu da conta (nem `companies` e `accountMenu`, que moram nesse menu). Novo encaixe `trailingSlot`, no fim da zona da conta, para o botão "Entrar" do portal. O separador só aparece quando há o que separar.
  - `solutionsLoading`, `solutionsError` e `onRetrySolutions`: o painel do seletor de solução mostra "Carregando soluções…" (`role="status"`) ou o erro (`role="alert"`) com "Tentar novamente". As soluções que já existem continuam na lista, e "Nenhuma solução encontrada." não aparece nesses dois estados. `AppLauncher` ganhou `loading`, `error`, `onRetry` e `labels`.
  - `labels` (parcial): troca qualquer texto do header e do painel. Os padrões seguem em português. Os textos com nome usam `{name}` e `{company}`. `helpLabel` e `skipLinkLabel` continuam valendo e têm precedência sobre `labels.help` e `labels.skipLink`.
  - `aiAction.open`: quando definido, o botão da IA ganha `aria-expanded` e o fundo de aberto. Sem `open`, nada muda.
  - Novas exportações: `appHeaderDefaultLabels`, `resolveAppHeaderLabels`, `fillAppHeaderLabel`, `appLauncherStatusStyles`, `appLauncherErrorStyles`, `appHeaderAiOpenStyles` e o tipo `AppHeaderLabels`.

  Sem quebra: quem já passa `user` e não usa as novas props tem o mesmo header de antes.

- 126c520: **Dialog: `size="full"` removido e `fullscreen` com `height="fill"` na altura da tela (pedido 13 do CMS, ponto a verificar).**

  - **Removido:** `size="full"`, que tirava só o limite de largura e deixava a folga de 16px de cada lado. Saem também `full` de `dialogSizes` e do tipo `DialogSize`, e a entrada do `dialog.tokens.json`. O CMS já não usava; o Figma tinha uma variante só no celular, que não tem equivalente no código.
    - Quem usava `size="full"` e quer a tela inteira passa `size="fullscreen"`.
    - Quem quer a largura da tela menos 32px, como antes, passa `className="max-w-none"`.
  - **Corrigido:** `size="fullscreen"` com `height="fill"` ficava 32px mais baixo que a tela. O `fill` (`h-[calc(100dvh-2rem)]` ) vinha depois do `h-dvh` do `fullscreen` e vencia no `cn`. Agora a combinação resolve para `h-dvh`. No `fullscreen`, o `fill` não muda nada e pode ser omitido; a documentação da prop diz isso.
  - Testes: `fullscreen` com `fill` mantém `h-dvh`, e `dialogSizes` não traz mais o `full`.

- 71a701c: **Icons: `History` e `ImageOff` (pedido 11 do CMS).** Entram em `@grupoitss/prizm-ui/icons` com o nome do Lucide e no `icons.tokens.json`, ligados aos componentes `Icon / History` e `Icon / ImageOff` da página Icons do Figma. Com eles, o CMS deixa de importar o `lucide-react` direto.
- 13fdfc7: **Tree: abrir e recolher animam a altura (pedido 15 do CMS).**

  - O grupo de filhos abre e fecha pela altura (`grid-template-rows`, de 0 a 1 `fr`), com os tokens de movimento do DS: `duration-base` (200ms), `ease-out` ao abrir e `ease-in` ao fechar. A seta também usa `duration-base`, no lugar do `duration-200` solto.
  - Com `prefers-reduced-motion`, abre e fecha sem animação, e a seta sem transição.
  - Ao fechar, o grupo fica no DOM até a transição acabar (ou 350ms, se o `transitionend` não vier) e sai. Enquanto isso, ele tem `inert` e `data-state="closed"`: os filhos que estão saindo não recebem foco nem entram na navegação por setas.
  - Uma pasta que já nasce aberta (`defaultExpanded`) não anima. O arrastar e soltar e a abertura automática por pairar (600ms) seguem como antes.
  - **Atenção:** a lista de filhos passa a ficar dentro de dois `div` (`data-slot="tree-group-wrapper"` e `"tree-group-clip"`), e a pasta fechada mantém os filhos no DOM por cerca de 200ms. Quem selecionava `li > ul` direto, ou testava que os filhos somem logo depois de fechar, deve ajustar (por exemplo, com `waitFor`).
  - Novos exports: `treeGroupWrapperStyles` e `treeGroupClipStyles`.

- bca212e: **Tree: `editSuffix` no `TreeItem` (pedido 17 do CMS).** Texto fixo mostrado logo depois do campo enquanto `editing` está ligado, como a extensão de um arquivo (`editSuffix=".pdf"`). A pessoa vê que a extensão não muda e não precisa digitá-la.

  - Não faz parte do valor do campo: o `onRename` continua recebendo só o que foi digitado.
  - É lido junto com o campo (`aria-describedby`) e não recebe o foco do teclado.
  - Herda a cor da linha, para não cair abaixo de 4,5:1 em hover ou escolhida no escuro.
  - Com `editSuffix`, passe em `label` só o nome, sem a extensão, enquanto `editing` está ligado.
  - Novo export: `treeItemEditSuffixStyles`. Story "Renomear com extensão fixa".

### Patch Changes

- 3954c41: **Tokens de texto de corpo e unidade de espaçamento (pedido 18 do CMS).**

  - Seis estilos de texto compostos, iguais em todas as marcas e plataformas: `body-md` (16/24/400), `body-sm` (14/20/400), `body-xs` (12/16/400), `label-sm` (14/20/500), `label-xs` (12/16/500) e `code-sm` (mono 12/16/400). Em `css/platforms/*.css` como `--prizm-body-sm-font-size` e seus pares (entrelinha, peso, espaçamento entre letras, família), e como `--prizm-style-body-sm-*`.
  - No preset do Tailwind, utilitários `text-body-md`, `text-body-sm`, `text-body-xs`, `text-label-sm`, `text-label-xs` e `text-code-sm`, que aplicam tamanho, entrelinha, peso e espaçamento. A família não vai junto: use `text-code-sm font-mono`.
  - Token `spacing-unit` (`--prizm-spacing-unit`, 4px) em `css/foundations.css`. O `@grupoitss/prizm-ui/styles.css` aponta o `--spacing` do Tailwind para ele, então `p-4`, `gap-2` e `h-8` passam a sair como `calc(var(--prizm-spacing-unit) * n)`, com os mesmos valores de antes.
  - Documentação no README do pacote: quando usar `page-padding`, `section-gap`, `section-padding-y` e `container-padding-x`, e a lista de passos recomendados da escala.

  Os tokens foram criados à mão no `tokens.json`, como os de movimento. Para não sumirem no próximo sync, é preciso criá-los também no Tokens Studio e no Figma (estilos de texto `body/*`, `label/*`, `code/sm` e a variável `spacing-unit`).

- f40d390: **Tree: contraste da segunda linha (`description`).**

  - Na linha em hover ou escolhida, a descrição passa a usar a cor do texto da linha (`accent-foreground`). Em `muted-foreground` sobre o `accent`, ela ficava em 4,06–4,13:1 no escuro de todas as marcas; texto de 12px pede 4,5:1. Agora fica em 9,86:1 ou mais.
  - Dentro da Sidebar, a descrição usa `sidebar-muted-foreground`. Com o `muted-foreground` da página, ficava em 1,78:1 na sidebar do Docnix claro e em 1,80:1 na do Digitrol claro. Agora fica em 5,53:1 ou mais.

- 9ae2126: **Tree: exporta `TreeMove` e `TreeDropPosition`.** São os tipos do argumento de `onMove` e `canDrop`, que já estavam nas props mas não saíam de `@grupoitss/prizm-ui/tree` nem da raiz. Só `export type`; nada muda em tempo de execução. Quem escrevia `Parameters<NonNullable<TreeProps["onMove"]>>[0]` pode importar o tipo.

## 0.5.0

### Minor Changes

- e452e14: **AppHeader: o header de todas as soluções vira componente (DS-102).**

  - Novo `AppHeader` em `@grupoitss/prizm-ui/app-header`, com três zonas: logo e seletor de solução, busca opcional (`search`) e conta (`aiAction`, encaixe `actions`, `onHelp` e o usuário). Altura em `header-height` (48px no PAS, Docnix e Tchello; 44px no AFIPE; 56px no Digitrol). O padding esquerdo de 8px põe o centro do logo a 24px da borda, na coluna dos ícones da sidebar recolhida.
  - Novo `AppLauncher`: o seletor de solução abre um diálogo "Soluções" com busca e a grade de soluções (Item com `href`; "Saiba mais" separado, em nova aba; selo "Quero conhecer!" nas não contratadas; `aria-current` na atual). Abaixo de md, abre num Sheet.
  - Seletor de empresa no menu do usuário (`companies`, `currentCompanyId`, `onCompanyChange`), com busca acima de 7 empresas. Conteúdo extra do menu em `accountMenu`.
  - Acessibilidade: `<header>` como banner, link "Pular para o conteúdo" como primeiro foco, logo com nome "Início · <organização>", ajuda em Button ghost icon-sm com nome. Abaixo de md, a ação de IA fica só com o ícone (mantém o nome), nome e empresa saem e fica o avatar, e a busca some.

- 53c2481: `Breadcrumb`: item que é uma ação, sem navegação. Novo `BreadcrumbButton` (um `<button type="button">` com o visual do `BreadcrumbLink`) e `onClick` nos `items`: com `onClick` e sem `href`, o item vira o botão (pedido 14 do CMS). Story "Item que é ação".
- 612306d: `Dialog` (pedido 13 do CMS):

  - `size="fullscreen"`: cobre a tela inteira, sem a folga de 16px, sem raio e sem borda.
  - `height`: `auto` (padrão) segue o conteúdo; `fill` ocupa a tela menos 32px, e o `DialogBody` rola. Também na API simplificada.
  - `variant="plain"` no `DialogContent`: sem o cartão (fundo, borda, padding e sombra), para o visualizador de imagem; o botão fechar ganha fundo `color/background`.
  - Com `modal={false}`, o `DialogContent` põe um overlay que não bloqueia os cliques da página (o Radix não renderiza o `Dialog.Overlay` fora do modo modal).

  Stories "Tela cheia", "Altura que ocupa a tela", "Visualizador de imagem" e "Não modal".

- 1ffb8c1: Ícones: entram 70 ícones do Lucide em `@grupoitss/prizm-ui/icons`, de editor de texto e tabela (alinhamento, títulos, listas, sobrescrito, mesclar e dividir células etc.) e de interface e arquivos (`Headset`, `FileArchive`, `FolderPlus`, `Printer`, `Video` etc.). Todos com o nome atual do Lucide; os nomes antigos continuam fora (`AlignLeft` é `TextAlignStart`, `CheckSquare` é `SquareCheckBig`). Cada ícone tem o componente correspondente na página Icons do Figma, registrado em `icons.tokens.json`.
- cf8bb2b: `Item`: nova prop `linkComponent`, usada no lugar do `<a>` quando há `href` (por exemplo, o `Link` do Next ou do React Router). Media, título, descrição e meta continuam montados pelo Item; vale também com `separateActions`, no corpo clicável (pedido 20 do CMS). Story "Com link do roteador".
- 8bedf1e: `Table` e `TableRoot`: nova prop `bordered`, com a moldura do card do DataTable (borda `color/border`, cantos `radius/2xl`, fundo `color/background`) no contêiner de rolagem. A última linha do corpo perde a borda de baixo, que a moldura já desenha. Dispensa o `Card` em volta (pedido 22 do CMS). Story "Com moldura".
- 6d4f810: `Tree`: arrastar e soltar (pedido 9 do CMS), com o `@dnd-kit/core`, dependência nova do pacote.

  - `onMove({ id, targetId, position })`: perto da borda de cima solta antes, da de baixo depois, e no meio de uma pasta, dentro; `targetId: null` é a raiz, pela zona "Mover para a raiz" (`rootDropLabel`) que aparece no fim enquanto se arrasta. A árvore não muda sozinha: quem usa move o dado.
  - Regras: não solta no próprio item nem dentro de um descendente, e `inside` só em pasta; `canDrop` acrescenta as do produto. Destino válido em `primary`, inválido em `destructive`.
  - A pasta fechada abre depois de 600ms com o item sobre ela. O item arrastado fica a 50%, e o nome dele segue o ponteiro.
  - `TreeItem draggable={false}` tira o arrastar (por exemplo, sem permissão); o item continua recebendo outros.
  - Teclado: Ctrl+X (Cmd+X) no item, Ctrl+V (Cmd+V) no destino (dentro da pasta ou depois do item), Esc cancela, com aviso para leitor de tela em pt-BR.

  Story "Arrastar e soltar".

- c6e1d9f: `Tree` (pedido 9 do CMS, carga sob demanda e criação):

  - `Tree` `onExpand`: avisa a pasta que acabou de abrir, para carregar os filhos sob demanda.
  - `TreeItem` `loading` (e `loadingLabel`): com a pasta aberta, "Carregando…" no lugar dos filhos, fora da navegação da árvore, com `aria-busy` no item.
  - `TreeItem` `error`, `onRetry` (e `retryLabel`): a mensagem de erro da carga e o botão de tentar de novo.
  - `editing` num item que existe abre o campo com o nome, selecionado, para renomear; sair sem mudar cancela. Numa linha nova (`label=""`), o campo continua começando vazio.

  Stories "Carga sob demanda" e "Criar e renomear".

- a9a1dc1: `Tree` (pedido 9 do CMS, parte dos itens do portal):

  - `TreeItem` `description`: segunda linha abaixo do nome (por exemplo, o código do artigo), lida como descrição do item.
  - `TreeItem` `tooltip`: a dica do Tooltip do Prizm na linha.
  - `Tree` `highlight`: realça no rótulo o trecho que casa com a busca, sem diferenciar maiúscula nem acento (`primary-weak`/`primary-strong`). A árvore não filtra.
  - `Tree` `scrollToSelected`: rola até o item escolhido quando ele muda ou quando a pasta dele abre.
  - Exportado `splitHighlight`. Story "Portal: busca, código e dica".

### Patch Changes

- e50352a: `ButtonGroup`: o `Input` com `startIcon` (que vem dentro de um `div[data-slot=input-with-icon]`) entra no grupo como o campo simples, com cantos, borda, foco e `flex-1` (pedido 18 do CMS). Story "Com campo e ícone".
- dee29a5: `ButtonGroup`: os cantos, a borda e o foco alcançam o botão dentro de um envoltório, como o `<span>` que o `Tooltip` pede no botão desativado, e o `ButtonGroupSeparator` segue a variante desse botão (pedido 15 do CMS). O separador vertical passa a esticar na altura do grupo: com `h-full`, ficava com 1px de altura e só o vão entre os botões aparecia. Story "Com Tooltip".
- 3699bd7: Hover dos botões de ação da linha na `Tree` (`TreeItemAction`) e na `Sidebar` (`SidebarMenuAction`): o `accent` com um véu de 10% do `foreground`. Antes, o hover era o mesmo `accent` da linha em hover e da linha escolhida, e o botão sumia. Decisão de 06/12/2026.
- a1d3d49: Correções pedidas pelo CMS (GIES-1723):

  - `BreadcrumbLink` com `asChild` volta a funcionar: usava o namespace `Slot` do `radix-ui` no lugar de `Slot.Root`, e o React falhava com "Element type is invalid" (pedido 14).
  - `Toggle` e `ToggleGroupItem` mostram o estado ligado também por `aria-pressed` e `aria-checked`. Dentro de um `Tooltip`, que escreve `data-state` no gatilho, o ligado sumia (pedido 16).
  - Toast: a descrição cinza vale só no toast neutro (`toast()`) e no de carregamento. O Sonner aplica `classNames.default` a todos os toasts, e sucesso, erro, aviso e info saíam com a descrição cinza (pedido 17).
  - `Sidebar`: o Tooltip de um item visitado com a barra aberta não abre mais ao recolher (pedido 19). Nova prop `rootClassName`, para a classe do elemento de fora (`[data-slot=sidebar]`), como `print:hidden`; o `className` continua no contêiner.

- 8629626: `Sidebar`: no celular, a gaveta e o overlay começam abaixo do header global (`headerHeight` do `SidebarProvider`), como a Sidebar no desktop: nada fica por cima do header.

## 0.4.0

### Minor Changes

- bdbb8bd: AlertDialog (API por props), pedido do time do CMS:

  - `onAction` pode devolver uma Promise. Enquanto ela roda, a ação fica em `loading` (com `actionLoadingText`, opcional), Cancelar fica desabilitado e o Esc não fecha. O modal fecha quando a Promise resolve; se rejeitar, fica aberto para tentar de novo. Funciona com `open` controlado e com `defaultOpen`. Sem Promise, nada muda.
  - Nova prop `actionVariant` (`"default"` padrão, `"destructive"`). Com `"destructive"`, a ação usa o Button destrutivo e a mídia fica em `color/destructive-weak` com o ícone em `color/destructive`. `AlertDialogMedia` ganhou `variant` para a composição. O foco ao abrir continua em Cancelar.
  - A largura continua em `max-width/lg` (512px). Para texto longo ou conteúdo, use o Dialog com `size`.

- f0df621: Avatar: nova prop `shape` (`"circle"` padrão, `"square"`). Com `"square"`, a raiz, a imagem e as iniciais usam `radius/md` (o raio de controle: 8px nas marcas padrão, 4px no Docnix), em todos os tamanhos. O badge de status continua redondo, no canto, e o contador +N do `AvatarGroupCount` não muda. A raiz ganha `data-shape`. Exportado o tipo `AvatarShape`. No Figma, propriedade Shape (Circle, Square) no Avatar. Sem `shape`, nada muda.

  As iniciais do fallback ficam menores no `xs` (8px) e no `sm` (10px), porque `text-xs` estourava o círculo de 20px.

- af5ae49: Breadcrumb: foco, nomes e página atual, com as decisões de 18/11/2026.

  - **Foco:** o link, o gatilho de item com menu e as reticências ganham o anel do Prizm (3px em `ring`, com 2px de espaço em `ring-offset`), como o Button. Antes, o link só tinha o contorno do navegador.
  - **Nomes em pt-BR:** a navegação passa a se chamar "Trilha de navegação" (antes, "breadcrumb"). O `aria-label` continua aceitando outro nome.
  - **Reticências:** `BreadcrumbEllipsis` passa a ser um botão com o nome "Mais páginas", para abrir as páginas escondidas num `DropdownMenu` (`<DropdownMenuTrigger asChild><BreadcrumbEllipsis /></DropdownMenuTrigger>`). Antes, era um `span` decorativo, e o "More" nunca era lido. O hover fica em `accent`, como o Button ghost. Quem usava as reticências só como enfeite, sem menu, deve montar o menu ou tirar as reticências.
  - **Página atual:** `BreadcrumbPage` fica só com `aria-current="page"`, sem `role="link"` e `aria-disabled`. O leitor de tela deixa de anunciar "link, indisponível".
  - **Uma página atual só:** na prop `items`, só um item recebe `aria-current`, o primeiro com `isCurrent` ou, sem nenhum, o último. Um item do meio sem `href` vira texto simples (`data-slot="breadcrumb-text"`). Antes, os dois casos anunciavam duas páginas atuais.
  - **Ícone do item:** os ícones dentro do link, da página atual e do texto ficam com 16px.
  - **Novo export:** `breadcrumbTextStyles`.

- c88aad1: ButtonGroup: acessibilidade e separador, com as decisões de 17 e 18/11/2026.

  - **Nome do grupo:** sem `aria-label` nem `aria-labelledby`, o grupo avisa no console em desenvolvimento.
  - **Botão só de ícone na lista `buttons`:** cada item aceita `aria-label`, repassado ao Button.
  - **Separador automático:** `separatorBetween` passa a ter o padrão `"auto"`, que põe o separador quando nenhum botão é `outline`. Antes, o padrão era `false`. Para manter o comportamento antigo, passe `separatorBetween={false}`.
  - **Cor do separador:** segue a variante do botão anterior. Fica em `primary-foreground` a 20% depois de `default` e `destructive`, e em `border` nos outros. Antes, era sempre `primary-foreground` a 20%, e sumia sobre o `secondary`.

- d18953c: Collapsible: nova prop `triggerIconPosition` (`"end"` padrão, `"start"`). Com `"start"`, o ícone vem antes do texto e gira 90° aberto; exportado `collapsibleIconStartStyles` para a composição. No Figma, `Icon Position` no gatilho. `CollapsibleToggle` fica obsoleto (`@deprecated`): use o gatilho com texto e o chevron no início. Stories Icon Start, Order Details e Category Header com o gatilho de texto (GIES-2084).
- abe9349: DataTable: decisões de 18/11/2026 (documentação, etapas 1 a 4).

  - Sub-linhas: `getSubRows` e `getExpandLabel`, um nível, com o botão, a coluna de 48px e o recuo da Table. A linha pai aberta fica em `accent`. Usa o mesmo estado de linhas abertas do detalhe (`defaultExpandedRows`, `expandedRows`, `onExpandedRowsChange`); com `renderRowDetail` junto, ficam as sub-linhas e sai um aviso no console.
  - `filters` com `type`: `search` (com `columnId`, a tabela filtra; com `onChange`, o produto filtra, com espera entre teclas), `select` (o padrão) e `status`. Selects e status à esquerda, a busca depois deles.
  - `pagination` com dois modos: sem `onPageChange`, a tabela pagina `data` (`perPage`, 10 por padrão); com `onPageChange`, o produto pagina. Contagem, `footer` e paginação na mesma faixa do rodapé.
  - `@deprecated`, com aviso no console em desenvolvimento: `showFilter`, `filterColumn`, `filterPlaceholder`, `toolbarFilters`, `showPagination`, `showSelectedCount`, `getRowClassName`, `selectionBar.color` e o componente `DataTableWithFilters`.
  - `selectionBar.entityName` aceita singular e plural: `{ one: "proposta selecionada", other: "propostas selecionadas" }`.
  - Contagem da seleção e do rodapé em `role="status"`, para o leitor de tela anunciar.
  - Contagem da linha de grupo num Badge secondary `sm` (número), como no Figma.
  - Vazio e erro com `py-20`, como no Figma (antes `py-8`).
  - Menu de colunas com o título "Colunas visíveis" (antes "Mostrar colunas").

- 2b6b3fb: DataTable: decisões do teste de tela da Proposta (17/11/2026).

  - Visual da Table: cabeçalho com 40px, 8px dos lados e em `foreground` (antes, a 40%); linha com 52px de altura mínima e célula com 8px (antes, 16px dos lados). Texto simples corta numa linha, com Tooltip quando corta; `meta.prizm.wrap` quebra. Coluna à direita com `tabular-nums`.
  - Ordenação: `DataTableColumnHeader` no cabeçalho, `aria-sort` na célula, `sorting`, `defaultSorting`, `onSortingChange` e `manualSorting`.
  - Linha clicável pelo teclado: com `onRowClick`, a linha recebe foco e abre com Enter ou Espaço.
  - Textos padrão em português: "Nenhum resultado.", "Filtrar...", "Colunas", "Mostrar colunas". Quebra para quem dependia dos textos em inglês.
  - `groupBy`, `renderGroupLabel` e grupos que recolhem (`collapsibleGroups`, `defaultCollapsedGroups`, `collapsedGroups`, `onCollapsedGroupsChange`), `toolbarActions`, `summaryRow`, `renderRowDetail` (com `defaultExpandedRows`, `expandedRows`, `onExpandedRowsChange` e `getDetailLabel`).
  - `DataTableEditableCell`: Input `sm` na célula, com nome, estado inválido e mensagem.
  - Carregando com linhas de Skeleton (`loadingRows`) no lugar do Spinner; `error`, `onRetry` e `retryLabel`.
  - `stickyHeader`, `stickyFirstColumn` e `stickyLastColumn`.
  - `aria-label` dá nome à tabela.

- ec04091: Dialog (DS-77): cabeçalho e rodapé fixos, e só o corpo rola. Novo `DialogBody` (na API por props, o `body` e o `confirmInput` já vão dentro dele). Nova prop `footerLeading`, para a ação destrutiva à esquerda do rodapé. Dialog, AlertDialog e Sheet passam a usar o fundo `color/card` (branco no claro), com o texto em `color/card-foreground`.
- 9780806: Drawer: os quatro lados funcionam, o foco entra no painel e `dismissible={false}` fecha pelo `DrawerClose`.

  - `side` top, right e left ganham estilo próprio (antes abriam fora da tela): painel preso à borda, raio `radius/lg` e borda só do lado de dentro, laterais em 3/4 da tela até 384px, topo e base até 85% da altura.
  - Fundo `color/card` e texto `color/card-foreground`, como Sheet e Dialog (antes `color/background`).
  - `autoFocus` passa a ser `true` por padrão: ao abrir, o foco vai para dentro do painel (WCAG 2.4.3).
  - Com `dismissible={false}`, o `DrawerClose` fecha (o vaul ignorava o fechamento e prendia o usuário, WCAG 2.1.2).
  - A alça fica fora da árvore de acessibilidade (`aria-hidden`), com 100 × 8px; embaixo no top e vertical nas laterais.
  - Stories em `Primários/Drawer`, em pt-BR, com a tag `documentado`.

- e08d1e3: Field (DS-89): nova prop `required`. O `FieldLabel` mostra o asterisco sozinho e os controles dentro do Field (Input, Textarea, Select, Checkbox, RadioGroup, Switch, InputOTP, Combobox, InputGroup e MaskedInput) recebem `aria-required`. Não liga a validação nativa do navegador: para isso, o controle segue com o próprio `required`. O `required` do `FieldLabel` e o `aria-required` do controle, quando passados, ganham do Field. O DatePicker fica de fora: o gatilho é um `button`, onde `aria-required` não é válido. Novo hook `useFieldRequired`. O Field ganha `data-required`.
- ce34a63: Item: nova prop `separateActions`. Com `interactive` ou `href` e `actions`, o corpo (media, título, descrição e meta) vira o botão ou link principal e as `actions` ficam fora dele, sem controle dentro de controle. Hover e foco são os do Item interativo (o anel aparece na linha quando o corpo tem foco), e `onClick` e `aria-current` vão para o corpo. Sem a prop, nada muda.

  Item: a linha principal (media, conteúdo, meta e actions) não quebra mais por padrão. O conteúdo tem `min-w-0`, o título em texto trunca com reticências, e `meta` e `actions` mantêm o tamanho. Título que não é texto (um elemento) não é embrulhado: passe um elemento que trunque. A nova prop `wrap` devolve o comportamento anterior. Quem dependia da quebra e tem linhas estreitas deve rever.

- dc3f927: Pagination: seletor "Linhas por página" (`pageSize`, `pageSizeOptions` com 10, 25, 50 e 100, `onPageSizeChange`) e total "Mostrando 1–10 de 23" (`totalItems`, `formatTotal`), num grupo à esquerda, com a navegação à direita. Janela de páginas com tamanho fixo (7 itens com `siblingCount=1`), sem a barra mudar de largura ao navegar. DataTable: o rodapé usa o Pagination, com `perPageOptions` e `onPerPageChange` em `pagination` (GIES-2088).

  Tela estreita: a barra quebra em duas linhas e as setas olham a largura do contêiner (`@container/pagination`). Abaixo de 32rem (40rem com Primeira e Última), Anterior e Próxima ficam só com o ícone, com o nome mantido no `aria-label`; abaixo de 28rem, Primeira e Última saem; abaixo de 24rem, os itens descem para `control-height-sm`. Story "Tela estreita".

- 21d0272: Popover (pedidos do CMS, GIES-1723, e DS-98): composição `PopoverTrigger`, `PopoverAnchor` e `PopoverContent` como escape hatch (a API por props continua a padrão); prop `padding` (`default`, `none`, `sm`) para listas sem padding; `size="auto"` com a largura do conteúdo; `anchor` para ancorar o painel em outro elemento (o `trigger` passa a ser opcional); `triggerTooltip` para dica no gatilho; `onInteractOutside` para manter o painel aberto quando há menu ou diálogo aberto de dentro dele. O `size="sm"` continua com `p-1`.
- a5926d0: Progress: documentação (decisões de 24/11/2026).

  - `status` ganha `default` (padrão, na primária). `info` continua aceito como apelido obsoleto de `default`.
  - Chegar a 100% não troca mais o status para `success`: o status é o que o produto passar.
  - O indicador de `warning` passa a `warning-strong` (o `warning` ficava abaixo de 3:1 no claro). O trilho segue no tom a 20%.
  - Aviso no console, em desenvolvimento, quando a barra não tem `aria-label` nem `aria-labelledby`.
  - Exporta `progressStatuses` e o tipo `ProgressStatus`. Sai a classe sem uso `data-[status=complete]`.
  - Stories em pt-BR; o rótulo do Field nomeia a barra por `aria-labelledby`.

- 9429f8b: Resizable: nova prop `resizeTargetMinimumSize` no `ResizablePanels`, com `{ coarse, fine }` em px. É o tamanho mínimo da área que aceita o arraste da alça, centrada na linha de 1px: `fine` para mouse e `coarse` para toque. O padrão do Prizm é `{ fine: 10, coarse: 24 }`: o mouse segue o padrão da `react-resizable-panels` (10), e o toque sobe de 20 para 24, para cumprir o alvo mínimo da WCAG 2.5.8. A área extra é invisível e só vale em telas de toque. Equivale ao `hitAreaMargins` da `react-resizable-panels` 2.x, mas a medida é o tamanho total da área, e não a margem de cada lado.
- a35d133: Resizable: pedido 8 do CMS (GIES-1723). `ResizablePanels` ganha `autoSaveId` (salva o tamanho dos painéis em `localStorage` e o restaura na próxima visita) e `storage` (troca onde salva: `sessionStorage` ou qualquer objeto com `getItem` e `setItem`). Os painéis precisam de `id` fixo; sem `id`, o índice vira o id.

  Resizable: novos `ResizablePanel` e `ResizableHandle` para compor por `children`, útil para conteúdo grande e com estado. `panels` continua funcionando, e as duas formas não se misturam (com `panels`, os `children` são ignorados). A alça tem nome acessível padrão ("Redimensionar painéis"); passe `aria-label` quando houver mais de uma. Novas props `defaultLayout` e `onLayoutChanged`.

  Resizable: **correção de tamanho.** Na `react-resizable-panels` 4, número solto em `defaultSize`, `minSize`, `maxSize` e `collapsedSize` é pixel, e o componente repassava os números como estavam: `defaultSize={30}` virava 30px, embora a documentação dissesse porcentagem. Agora número é porcentagem (30 é 30%), como documentado. String com unidade passa direto (`"240px"`). Quem passava números esperando pixel deve trocar por `"240px"`.

- e9d3ff7: Select (pedido 5 do CMS, GIES-1723): `renderValue` para o conteúdo do gatilho; `endContent` na opção (selo depois do rótulo); `header` no topo da lista, par do `footer`; `variant="ghost"` (gatilho sem borda e sem fundo, com a largura do conteúdo); `showIcon={false}` para esconder a seta; e `side` para a lista abrir para cima, para baixo ou para os lados. O gatilho passa a resolver a opção também no modo não controlado (`defaultValue`).
- 01d6a9d: Sheet: `size` ganha `5xl` (`max-width/5xl`, 1024px), o painel largo do "Resumo da proposta" do Pricing. Vale em todos os lados; em `top` e `bottom` fica centralizado. O Figma só desenha a variante em Desktop, `left` e `right`. O mapa de tokens passa a refletir o Figma de 24/11/2026: no Figma, o Title Adornment é uma troca de instância e o Header Actions são duas trocas (Action 1 e Action 2, cada uma com seu Show). A API do código não muda: `titleAdornment` e `headerActions` (até 2 botões `ghost` `icon-sm`).
- 52c9356: Sheet: `size`, cabeçalho completo, rodapé fixo e botão fechar do Prizm, com as decisões de 21/11/2026.

  - **`size`:** `sm` (384px, padrão nas laterais), `md`, `lg`, `xl`, `2xl` e `full`, na escala `max-width/*` do Core, a mesma do Dialog. `full` é o padrão em `top` e `bottom` (a largura da tela, como antes); com `size` menor, o painel de topo e de base fica centralizado. Nas laterais, `full` vale como `2xl`. No celular, as laterais ocupam 75% da tela.
  - **Cabeçalho:** a prop `titleAdornment` (status ao lado do título) e a `eyebrow` e a `headerActions`, que deixam de ser exclusivas do `layout="panel"`.
  - **Rodapé:** fixo embaixo, com a nova prop `footerLeading` à esquerda das ações. No celular, a ação principal fica em cima. Só o corpo rola.
  - **Botão fechar:** passa a ser o `Button` ghost `icon-sm` do Prizm, com o anel de foco do Button e alvo de 32px (antes, 16px, com `focus:ring-2`). O nome padrão continua "Close". Sem `title`, o painel se chama "Painel" (`sr-only`; antes, "Sheet").
  - **Removidos:** as props `layout` e `icon`. O layout `panel` vira o único: fundo `bg-background`, cabeçalho e rodapé fixos, rodapé com linha em cima. Quem usava `layout="panel"` passa `size` no lugar da largura de 550px. As constantes `SHEET_PANEL_WIDTH_PX`, `sheetPanelWidthClass` e `sheetPanelWidthClasses` ficam marcadas como `@deprecated`.
  - **Overlay:** já usa só `color/overlay`, sem desfoque.
  - Teste de teclado e nomes em `sheet.a11y.test.tsx`. Story movida para `Primários/Sheet`, com a tag `documentado`.

- 1da80ca: Sonner (Toaster): tons no padrão do Alert (fundo `-weak`, borda e ícone no tom, texto `-strong`), pelas variáveis do Sonner, com `richColors` ligado por padrão; info com os tokens `info` (antes `primary`); texto em `text-sm` (14px); ação com o Button `outline` `sm`; anel de foco do Prizm no toast e na ação; botão fechar desligado por padrão e com 24px quando ligado. Story renomeada para Primários/Sonner. Quem passava `richColors={false}` ou dependia do fundo cheio dos tipos vê a mudança visual.
- f93cda3: Sonner: o botão fechar (`closeButton`) passa a ser o Button `ghost` `icon-sm` do Prizm, no fim da linha, depois da ação, centralizado na altura (DS-69, decisão de 24/11/2026). Antes, ele ficava no canto superior esquerdo, fora do fluxo, redondo e com 24px. Continua desligado por padrão. Nova story "Com botão fechar".
- 7211a28: Table: decisões do teste de tela da Proposta (17/11/2026).

  - Uma densidade só: linha de 52px (`h-13`), como altura mínima, com a borda da linha.
  - Texto cortado numa linha por padrão, com Tooltip do texto inteiro só quando corta. `wrap: true` na coluna quebra a linha.
  - Coluna com `align: "right"` usa `tabular-nums`.
  - `isRowSelected` marca a linha com `data-state="selected"`.
  - Exporta `tableCellMinHeight`, `tableCellTruncate`, `tableCellText` e `tableCellNumeric`.

- 71068e8: Table e DataTable: linha nova destacada (DS-99). `highlightedRows` marca as linhas com `data-highlighted` e o fundo `color/accent`, que some sozinho em 3s (2s fixo, 1s de saída). A criação é anunciada em um `role="status"` (`highlightedLabel`), e `onHighlightEnd` avisa o fim da animação. A primitiva `TableRow` aceita `highlighted`. Com movimento reduzido, o fundo sai sem transição.
- 4c75773: Table: linhas que expandem. `getSubRows` dá sub-linhas (um nível) às linhas, com um botão de expandir (Button ghost icon-sm, `aria-expanded`, `aria-controls`) numa coluna à esquerda; as sub-linhas usam as mesmas colunas, com a primeira coluna de dados recuada (`pl-10`). Estado com `defaultExpanded` (lista de chaves ou `true`) ou controlado com `expanded` e `onExpandedChange`; nome do botão por `getExpandLabel` (padrão "Expandir"/"Recolher" + a primeira coluna). O `render` da coluna ganha um terceiro argumento, `{ depth, subRows, isExpanded }`, para a linha pai mostrar a soma das sub-linhas. No rodapé, a primeira célula ocupa a coluna de expandir. Sem `getSubRows`, nada muda. Novos exports: `TableRowMeta`, `tableExpandHead`, `tableExpandCell` e `tableSubRowIndent`.
- de26ed9: Table: decisões de 17/11/2026 (etapa 1 da documentação).

  - Ordenação: `sortable` e `sortValue` na coluna; `defaultSort`, `sort`, `onSortChange` e `manualSort` na Table. O cabeçalho vira botão, com `aria-sort`, como no DataTable.
  - Vazio com o Empty, numa linha da largura toda, com "Nenhum resultado." por padrão. Antes, só o texto, e nada sem `emptyMessage`.
  - Linha selecionada (checkbox, na primitiva `TableRow`) e linha pai aberta (`data-expanded`) em `accent`, também no hover (decisão de 18/11/2026). Sai a linha em destaque (`isRowSelected`, do PR #211, que não saiu).
  - Exporta `TableSort` e `tableSortButton`, usados também pelo DataTable.
  - O ícone de ordenar fica na cor do texto do cabeçalho (`foreground`), com ou sem ordem, na Table e no `DataTableColumnHeader` (decisão de 17/11/2026).

- d55169a: Table e DataTable: saem as APIs `@deprecated`, já que nenhum produto usa a biblioteca ainda (decisão de 18/11/2026).

  - Sai o `DataTableWithFilters`: use `<DataTable filters={…} showColumnVisibility />`. O tipo `DataTableSelectFilter` passa a sair do DataTable.
  - Saem do DataTable `showFilter`, `filterColumn`, `filterPlaceholder` e `toolbarFilters` (use `filters` com `type`), `showPagination` (use `pagination={{ perPage: 10 }}`), `showSelectedCount` (a barra de seleção já mostra a contagem), `getRowClassName` e `selectionBar.color`. `selectionBar.entityName` aceita só `{ one, other }`.
  - Saem os `table-parts`: `TableWrapper`, `TableElement` e os `*Part` (`TableHeadPart`, `TableCellPart`…). Use as primitivas (`TableRoot`, `TableHead`, `TableCell`…).

- 752890e: Table e DataTable (DS-81): nova prop `sortType` (`default`, `text`, `number`) na coluna (`TableColumn`) e no `DataTableColumnHeader`. Ela escolhe o ícone de ordenação: setas, A–Z/Z–A ou 0–1/1–0. Novos ícones exportados: `ArrowDownAZ`, `ArrowDownZA`, `ArrowDown01`, `ArrowDown10`. O `align="center"` (e o `cellAlign: "center"` do DataTable) fica obsoleto: o padrão é `left` e o Figma passa a ter só `Align=Left | Right`. Segue funcionando para não quebrar usos, e sai numa major.
- 0043454: Tabs (documentação de 17/11/2026): foco visível no `underline`, que não tinha nenhum (WCAG 2.4.7): as duas variantes usam o anel do Prizm (`ring` de 3px com `ring-offset` de 2px), também no painel. Novos exports `TabsList`, `TabsTrigger` e `TabsContent`, para compor como no shadcn; a API por `items` usa as mesmas partes. Novo `items[].badge` (e `badge` no `TabsTrigger`): número ou texto vira um Badge `shape="number"` depois do rótulo e entra no nome da aba ("Pendentes 3"). Hover em `foreground` também no `pills`. O `pills` segue o shadcn atual e o Figma: lista com 36px (`h-9`, `p-[3px]`, `rounded-lg`) e aba com `px-2 py-1 rounded-md` (antes `h-10`, `p-1`, `px-3 py-1.5` e `rounded-sm`).

  **Quebra:** a prop `orientation` saiu: não tinha estilo vertical, e nenhum produto usa abas verticais. Quem passava `orientation="horizontal"` pode só apagar a prop.

- 2dd267a: Tabs: aba ativa do `pills` na cor primária (DS-92, decisão de 23/11/2026).

  - **Aba ativa:** fundo `primary` e texto `primary-foreground`, com a sombra de antes. Antes, era `background` sobre o `muted` da lista, quase invisível (1,09 a 1,37:1). Agora o fundo passa 3:1 em 8 dos 12 temas, e o texto passa 4,5:1 em todos.
  - **Hover:** o texto da aba ativa continua em `primary-foreground`. Só a inativa escurece.
  - **Badge numérico:** na aba ativa, inverte para fundo `primary-foreground` e texto `primary`, como o "Sobre primary" do Figma.
  - O `underline` não muda.

- c9ae032: Toggle e ToggleGroup: decisões da documentação de 23/11/2026 (DS-91).

  **Toggle**

  - **Tamanhos:** altura e largura mínima em `control-height` sm, md e lg, como o Button (antes, `h-9`, `h-10` e `h-11`). O texto fica em `text-sm` nos três; o Toggle só de ícone fica quadrado.
  - **Ligado:** fundo `primary` e texto `primary-foreground` (antes, `accent`, quase igual ao fundo). No hover, o véu preto de 10% do Button.
  - **Foco:** anel do Prizm (3px em `ring`, com 2px de espaço em `ring-offset`).
  - **Outline:** fundo `input-background` e `shadow-xs`, como o Button Outline; borda `primary` quando ligado.
  - **Nome:** Toggle só de ícone sem `aria-label` avisa no console em desenvolvimento.

  **ToggleGroup**

  - **Itens colados por padrão:** `spacing` passa a ter padrão 0, com a borda compartilhada e os cantos só nas pontas. Antes, o padrão era 1 (`gap-1`). Para os itens separados, passe `spacing={1}` ou mais.
  - **Variante padrão `outline`:** antes, `default`, sem borda.
  - **Largura:** a raiz deixa de ocupar a largura toda com os itens centralizados; fica do tamanho dos itens. Nova prop `fullWidth` para ocupar a largura, com os itens dividindo o espaço.
  - **`required`:** com `type="single"`, o item ligado não desliga, e o grupo nunca fica sem valor. Use em filtro.
  - **Nome:** os itens aceitam `"aria-label"`, como os do ButtonGroup (`ariaLabel` continua como alias). Item com ícone e sem `label` deixa de mostrar o `value` ao lado do ícone. Grupo sem nome e item só de ícone sem nome avisam no console em desenvolvimento.
  - **Composição:** novo `ToggleGroupItem`, que recebe a variante, o tamanho e o espaçamento do grupo.
  - **Novos exports:** `ToggleGroupItem`, `getToggleGroupItemClasses` e o tipo `ToggleGroupItemProps`.

- 5c7c291: Tree: componente novo de árvore, com as decisões de 01/12/2026 (DS-96).

  - **Novo componente:** `Tree`, `TreeItem` e `TreeItemAction` em `@grupoitss/prizm-ui/tree`. A árvore de pastas e itens deixa de depender das peças da Sidebar (como no Menu de pastas) e pode entrar na coluna lateral do PageContainer. Busca e "adicionar" ficam com a composição TreeNavigation.
  - **Padrão tree do WAI-ARIA:** `role="tree"`, `treeitem` e `group`, com `aria-level`, `aria-expanded` e `aria-selected`. Uma parada de Tab; setas, Home, End, primeira letra, Enter e Espaço. O nome do item vem só do rótulo, sem os filhos.
  - **Ações da linha:** `TreeItemAction` (Button ghost icon-xs, 24 × 24px) fica fora do Tab; Shift+F10 ou a tecla de menu abre a ação marcada com `menu`. As ações aparecem em hover, foco e no item escolhido.
  - **Visual:** linha de 32px em todos os níveis, hover e escolhido em `accent` (escolhido com peso medium), recuo de 14px com guia em `border`. Dentro da Sidebar, as cores `sidebar-*`. Foco com o anel do Prizm e a linha em foco acima das outras, para o anel não ficar coberto.
  - **Linha nova:** `editing` mostra o campo do nome; Enter salva (`onRename`), Esc cancela (`onCancelEdit`).
  - **Exceção registrada:** o escolhido se distingue só pelo fundo (`accent` a 1,09–1,95:1 do `background`), como a Sidebar; o estado também vai em `aria-selected`.

### Patch Changes

- ef95ef6: Calendar: o dia com conteúdo extra (um `<span>` dentro do `CalendarDayButton`, como o preço) fica em coluna, com o número em cima e o texto em `text-xs` a 70% embaixo; no dia escolhido, o texto fica a 100%, para passar de 4,5:1 sobre `primary`. O dia comum continua com 32px. Story "Dia com conteúdo extra" com a célula de 48px (DS-72).
- 7862f28: Camadas (pedido do CMS, GIES-1723): Popover, DatePicker e Select passam de `z-[200]` e `z-[300]` para `z-50`, a mesma camada do Dialog, do DropdownMenu e do Tooltip. Antes, um diálogo ou menu aberto de dentro de um popover ficava atrás dele. Na mesma camada vale a ordem no DOM; o Sonner continua por cima (`z-[9999]`). Política documentada na story do Popover, com teste de menu e diálogo abertos de dentro de um popover. **Atenção:** quem dependia do `z-[200]` para ficar acima de outro elemento fixo (cabeçalho, sidebar com `z-index` alto) deve rever.
- c51dafb: Collapsible: anatomia igual ao shadcn (Root, Trigger e Content). O mapa de tokens deixa de citar o slot Leading, que não existe no código, e a story Category Header aponta para a composição Item + Collapsible. Sem mudança de API (GIES-2084).
- 235f967: DataTable: mapa de tokens aponta para a Data Table / Group Cell no Figma, que substitui a Data Table / Group Row (removida do Figma) e a variante Content=Groups. A linha de grupo vira um tipo de célula no slot Cells de cada coluna. Divergência registrada: o Figma não tem colSpan, e o rótulo fica na largura da primeira coluna. A variante Content=Selection também saiu do Data Table: a barra de seleção é a booleana Show Selection Bar, e a coluna de checkbox e as linhas marcadas vêm da Table. A propriedade Content saiu do Data Table (o Detail também): as variantes ficam só com State.
- bf6bb01: DataTable: mapa de tokens extraído de novo do Figma em 18/11/2026, com contêiner, cartão, barra de ferramentas, barra de seleção, vazio e rodapé, conferido por `data-table.tokens.test.tsx`. Story com os links do componente e da documentação no Figma e do artigo, e a tag `documentado`.
- 863cd0f: Field: sai a classe `data-[invalid=true]:text-destructive` do contêiner, herdada do shadcn. Com erro, só o `FieldError` fica em `color/destructive`; o rótulo, a descrição e qualquer texto sem cor própria não mudam (DS-90). Teste novo.
- 9156329: Dialog e AlertDialog: o fundo atrás do modal usa só `color/overlay`, sem desfoque.

  - **Antes:** `bg-overlay` com `backdrop-blur-[0.125rem]` (2px). O desfoque veio em 03/11/2026, antes do token de overlay (04/11); com o token, já não faz falta.
  - **Agora:** `bg-overlay` puro, igual ao Sheet, ao Drawer e ao Figma. O `dialogOverlayStyles` e o `alertDialogOverlayStyles` perdem a classe `backdrop-blur-[0.125rem]`. Quem sobrescrevia o overlay por `className` não é afetado.
  - Mapas de tokens e testes do Dialog e do AlertDialog atualizados: agora conferem que não há desfoque.

- 059f9e4: Itens de lista flutuante com `rounded-sm` (`radius/sm`), como o Select, o DropdownMenu, o ContextMenu, o Menubar e o Command: o item do Combobox (era `rounded-md`, agora igual ao Figma) e o item de ação do `footer` do Select (era `rounded-md`). Sem mudança de API.
- f858ec0: Sheet: o nome padrão do botão fechar (`closeLabel`) passa de "Close" para "Fechar", como no Dialog. Testes que buscam o botão por "Close" precisam mudar.
- 1d5c6dc: Sheet: espaço interno de 16px (`spacing/4`) em todas as partes. O cabeçalho passa de 24px para 16px em cima e nas laterais (a direita segue com 48px, para o botão fechar), o corpo de 24px para 16px nas laterais e o rodapé de 24px para 16px nas laterais e embaixo.
- 93c78d2: Table e DataTable: com movimento reduzido, a linha nova destacada agora some aos 2s, como documentado. Antes, o fundo ficava até os 3s.

## 0.3.0

### Minor Changes

- 30ab520: **Accordion: decisões de 05/11/2026**

  - **Hover e pressed**: fundo `bg-accent`, com texto e chevron em `accent-foreground`, no lugar do sublinhado. Para o fundo ter respiro, o título ganha `px-2` e `rounded-md`, e o conteúdo, `px-2`, para os dois continuarem alinhados.
  - **Foco**: anel do Prizm, `ring-2 ring-ring` com `ring-offset-2 ring-offset-ring-offset`, só no foco por teclado. Antes, sem estilo, aparecia o contorno do navegador.
  - **Disabled**: o item inteiro fica a 50% (`data-[disabled]:opacity-50`) e o título sem clique (`pointer-events-none`), como o Button. Antes, `disabled` funcionava sem mudança visual.
  - **Título**: `text-sm` (antes herdava o tamanho da página), `text-left`, para o título longo não sair centralizado, e `gap-4` até o chevron, como no shadcn, para o título longo não encostar nele.
  - **Conteúdo**: `text-foreground` (era `text-muted-foreground`), como no Figma e no shadcn, e `pt-1`, para o anel de foco não cobrir a primeira linha.

- 82f0924: Alert: prop `actionPosition` (`right`, padrão, ou `bottom`). Em `bottom`, a ação fica numa linha própria abaixo do texto, a 8px, alinhada à esquerda do texto, e o texto ocupa a largura toda: serve para containers estreitos, como um card de 312px. Igual a Action position no Figma. Sem `action`, não muda nada. Novos exports: `alertMainVariants`, `alertBodyVariants`, `alertActionPositions` e o tipo `AlertActionPosition`.
- 8b0929b: Alert: prop `action`, para um botão no aviso (um Button Outline sm do Prizm). Fica à direita do texto, centralizado, a 16px; num Alert estreito, desce para baixo do texto. Sem `action`, a estrutura do Alert não muda. Novos exports: `alertMainStyles`, `alertBodyStyles` e `alertActionStyles`.
- 53d796c: **AlertDialog: mídia, celular e tokens**

  - **Mídia**: nova prop `icon` e novo subcomponente `AlertDialogMedia` (como no shadcn): quadrado de 64px em `bg-muted`, `rounded-md`, ícone de 32px. Fica acima do título no celular e à esquerda do título e da descrição a partir de 640px. É decorativa (`aria-hidden`); o nome do diálogo continua sendo o título.
  - **Celular**: a caixa tem cantos `rounded-lg` em qualquer largura e 16px de margem até a borda da tela (`max-w-[calc(100%-2rem)]`). Antes, abaixo de 640px, ela encostava nas bordas e perdia o raio. Os botões empilhados ganham `gap-2` (antes, sem espaço entre eles).
  - **Tokens**: título e descrição usam `text-foreground` e `text-muted-foreground`. Saem as variáveis `--alert-dialog-title` e `--alert-dialog-desc`, sem uso no repositório. Contraste medido nas 5 marcas, claro e escuro: título 18,16:1 e descrição 7,17:1 no pior caso.
  - **Quebra:** quem sobrescrevia `--alert-dialog-title` ou `--alert-dialog-desc` passa a usar `className` em `AlertDialogTitle` e `AlertDialogDescription`.

- 3639d33: **Alert e Empty: decisões de 29/10/2026**

  - **Alert: tons no padrão de aviso.** `destructive`, `warning` e `success` passam de texto colorido sobre `bg-card` para fundo `<tom>-weak`, borda e ícone no tom e título e descrição em `<tom>-strong`. O texto warning tinha 2,15:1 nas 5 marcas no claro, e o destructive 3,84:1 no Docnix escuro; agora o pior caso é 5,69:1 (warning no Digitrol claro).
  - **Alert: nova variante `info`**, no mesmo padrão (`info-weak`, `info`, `info-strong`). Cobre o `kind="info"` do AlertMessage.
  - **Alert: `default` neutro.** Fundo `card`, borda `border`, ícone e título `foreground`, descrição `muted-foreground`.
  - **Alert: espaçamento 12/16** (`py-3 px-4`, antes `p-4`), como no Figma e no shadcn atual. O título ganha `text-sm` e `leading-5`, e o ícone fica alinhado à primeira linha.
  - **Alert: papel pela variante (WCAG 4.1.3).** `destructive` e `warning` usam `role="alert"`, que interrompe o leitor de tela; `default`, `success` e `info` usam `role="status"`. A prop `role` sobrescreve.
  - **Alert: `AlertTitle` vira `div`** (antes `h5`), para não entrar na estrutura de títulos da página (WCAG 1.3.1).
  - **AlertMessage marcado como `@deprecated`.** Use o Alert: `info` → `info`, `warning` → `warning`, `error` → `destructive`, `success` → `success`.
  - **Empty: `role="status"` por padrão (WCAG 4.1.3).** Uma busca sem resultado ou uma tabela vazia passam a ser anunciadas sem interromper a leitura. A prop `role` sobrescreve.
  - **Empty: link da descrição no padrão do Link do Button.** Sempre sublinhado, e no hover o sublinhado passa a 2px. Sai o hover em `text-primary`, que tinha 3,53:1 a 4,06:1 no escuro.

  **Quebra:** quem buscava o Alert por `getByRole("alert")` nas variantes `default`, `success` ou `info` passa a usar `getByRole("status")`, ou passa `role="alert"`. Quem estilizava `h5` dentro do Alert usa `[data-slot=alert-title]`.

- a1232a2: **Avatar: decisões de 04/11/2026**

  - **Tamanho padrão `md`** (32 px), como no shadcn e no Figma. Antes era `xl` (48 px).
  - **Sem borda**: sai `border border-border` da raiz.
  - **Iniciais por tamanho**: `text-xs` em `xs` e `sm`, `text-sm` de `md` para cima.
  - **Prop `status`** (`online`, `away`, `busy`, `offline`), opcional, nas duas APIs: sem ela, não há badge; com ela, o badge aparece com a cor do status (`bg-success`, `bg-warning`, `bg-destructive`, `bg-muted-foreground`) e o texto oculto em pt-BR (Online, Ausente, Ocupado, Offline). `AvatarBadge` também aceita `status` (padrão `online`).
  - **Badge no tamanho do avatar**: 6, 8, 10, 12 e 14 px. Antes, 10 px fixo.
  - **Contador no tamanho do grupo**: `AvatarGroupCount` acompanha o `size` dos avatares (padrão `md`). Antes, 48 px fixo.
  - **Nome acessível**: aviso no console em desenvolvimento quando há `src` sem `alt`. Com `alt`, as iniciais ficam `aria-hidden` e o leitor de tela lê o `alt`; com `alt=""`, o avatar é decorativo.
  - **Tipos**: `AvatarBadgeProps` e `AvatarGroupCountProps` passam a `HTMLSpanElement`, o elemento que já era desenhado.
  - **Migração:** `<Avatar>` sem `size` passa a ter 32 px. Para manter 48 px, passe `size="xl"`. Quem usava `<AvatarBadge className="bg-…" />` para trocar a cor pode passar `status`.

- 783ee9f: **Badge dentro do Button**

  - **Button** marca `data-variant` (como o shadcn), além de `data-slot="button"`.
  - **Badge** dentro de um Button cheio (`default`, `destructive`) inverte as cores: fundo na cor do texto do botão e texto na cor do botão. Antes, um Badge `default` (`bg-primary`) sumia sobre o botão primary. Contraste do número: 4,88 a 13,41:1 no default e 4,53 a 5,84:1 no destructive, nas 5 marcas. Em botões neutros (secondary, outline, ghost) o Badge mantém as próprias cores, como no "Fixadas 8" e no "Limpar filtros 3" da AFIPE.

- c9978dd: Badge: `shape="dot"` e `pulse` (DS-66). O dot é um ponto de 8px, sem conteúdo visível, com anel de 2px em `background` para aparecer sobre qualquer superfície. O texto de `children` vai só para o leitor de tela e é obrigatório. Existe em `default`, `destructive`, `success`, `warning` (em `warning-strong`) e `verified`. `pulse` liga um halo para o que está em andamento, que some com redução de movimento.
- 63d6d2b: Badge: `asChild` para o Badge link (DS-63). Com um `<a>` filho, o badge ganha hover (a mesma regra do Button de cada variante) e o anel de foco do Button. O badge comum continua estático. O Badge link não vai dentro de um Button: no trailing, use o badge estático.
- aa64d38: **Badge em formato pill**

  - **UI**: o Badge passa de `rounded-md` para `rounded-full` (`radius/full`) em todas as variantes e tamanhos, como o badge do shadcn. O espaço interno não muda (`px-2`, `py-0.5`). O `shape="number"` já era redondo e continua igual. Decisão de 03/11/2026.
  - **Quebra visual:** todos os usos do Badge mudam de forma, inclusive BadgeItem e as colunas de status da tabela. Para manter o canto de antes num caso específico, passe `className="rounded-md"`.

- 725f02c: **Campos: disabled com opacidade 50%**

  - **Input**, **Select**, **Textarea**, **DatePicker** e **InputGroup** passam a mostrar o disabled com a aparência normal do campo e opacidade 50% (`disabled:opacity-50`), como o Button. Antes, o disabled tinha fundo `bg-muted`, borda transparente e sem sombra (decisão de 21/10/2026, revista em 26/10/2026): o campo desabilitado parecia um botão secondary.
  - **InputGroup**: a caixa inteira fica a 50%. O campo de dentro (`InputGroupInput`, `InputGroupTextarea`) e os complementos não somam outra opacidade; antes, os complementos ficavam a 50% dentro de uma caixa em `bg-muted`.
  - O cursor continua `not-allowed`, e o atributo `disabled` continua no elemento.

- 53b90bd: Card: decisões de 09/11/2026.

  - **Quebra:** sai a prop `size` (`default` | `sm`). O Card tem uma densidade só, como o Figma. Quem usava `size="sm"` passa ao Card padrão.
  - Raio `rounded-xl` (`radius/xl`, 14px), alinhado ao Core (“raio de cartão”). Antes era `rounded-lg`.
  - Título em `text-base font-semibold` (antes `text-2xl`), como o Figma.
  - `CardAction` no canto superior direito do cabeçalho (grade com `has-data-[slot=card-action]`).

- 63e189f: **Checkbox: decisões de 30/10/2026**

  - **Tokens: novo `color/input-strong`** (`neutral.500` no claro, branco a 40% no escuro), para controles que só têm o contorno para identificar. Tem de 3,73 a 4,83:1 contra a página (WCAG 1.4.11). `color/input` não muda.
  - **Borda sem marcar em `input-strong`.** Com `color/input`, a caixa ficava entre 1,16 e 1,55:1.
  - **Erro visível.** `aria-invalid` agora pinta a borda de `destructive`, também com a caixa marcada ou indeterminada. Antes, o erro não aparecia na caixa.
  - **Fundo em `input-background`,** como os campos. Muda o visual no modo escuro.
  - **Raio em `rounded-xs`** (antes 4px fixo): 2px no PAS e no ITSS, 1px no Docnix.
  - **Alvo de ponteiro de 24px** nos dois tamanhos, sem mudar o layout (WCAG 2.5.8).
  - **Anel com `ring-offset-ring-offset`,** como o Button.

- bfd442a: **Collapsible: decisões de 06/11/2026, alinhadas ao Accordion**

  - **Gatilho**: o mesmo título do Accordion. `w-full`, `px-2 py-4`, `gap-4` até o ícone, `rounded-md`, `text-sm` à esquerda. Antes, `px-4 py-2` e largura do conteúdo.
  - **Hover e pressed**: fundo `bg-accent`, com texto e ícone em `accent-foreground`, com classes de `hover:` e `active:`. Antes, `bg-muted/50`.
  - **Foco**: fundo e offset em `ring-offset` (`focus-visible:bg-ring-offset`, `ring-offset-ring-offset`), como no Figma. Era `ring-offset-background`; o valor é o mesmo hoje.
  - **Ícone**: o `triggerIcon` gira 180° com o painel aberto e fica com `aria-hidden`. Quem passava a classe `group-data-[state=open]/collapsible:rotate-180` no ícone deve tirá-la, senão ele gira duas vezes.
  - **Composição com `asChild`**: o gatilho não soma mais as classes dele às do filho; o Button do Prizm fica com o estilo dele. Antes, `px-4 py-2` e o hover do gatilho iam parar no Button.
  - **Quebra**: sai a variante `ghost`, com `triggerVariant` no `Collapsible` e `variant` no `CollapsibleTrigger`. Para um gatilho sem hover, use a composição com o Button `ghost`. `collapsibleTriggerVariants` continua exportado, sem variantes (obsoleto); use `collapsibleTriggerStyles`.

- f4930cf: **Collapsible: novo `CollapsibleToggle`**

  Gatilho só com ícone para a composição: o Button ghost icon-sm do Prizm com ChevronRight, que gira 90° com o painel aberto. Para cabeçalhos com outras ações ao lado (caso do Catálogo do Pricing): só ele abre e fecha, e as outras ações continuam independentes. Nome padrão "Mostrar ou ocultar"; passe o nome do que abre em `aria-label`. Com `disabled` no `Collapsible`, o toggle também fica desabilitado.

- 0fdbd2c: **Combobox: foco, erro, disabled, size e nomes em pt-BR**

  - **Combobox** passa a mostrar o foco como o Input: anel de 2px em `ring`, borda transparente. Antes, o Default não tinha indicador (o InputGroup por children zerava o anel) e o Multiple usava `ring-3 ring-ring/50` (1,66:1 no PAS · CMS escuro).
  - **Combobox**: `disabled` deixa a caixa inteira a 50% e o `disabled` nativo no input. Antes só marcava `data-disabled`, e o campo continuava no Tab.
  - **Combobox**: `aria-invalid` e `aria-describedby` na API por props chegam ao input, com borda `destructive`. Antes essas props paravam no Root.
  - **Combobox** ganha `size` (`sm` | `md` | `lg`), o mesmo do Input. Padrão `md`.
  - **Combobox**: padrões em pt-BR (`Selecionar…`, `Nenhum item encontrado.`). O botão do chip passa a se chamar `Remover {valor}`.

  **Quebra:** quem dependia de `placeholder="Select..."` ou `emptyMessage="No items found."` como padrão precisa passar o texto; os botões de ícone e o pt-BR dos padrões são a correção de acessibilidade (3.1.2, 4.1.2).

- bc616a9: **Command: decisões de 03/11/2026**

  - **Textos padrão em pt-BR:** "Digite um comando ou busque…" e "Nenhum resultado encontrado.". Testes que procuram os textos em inglês precisam mudar.
  - **A busca tem nome:** prop `label`, padrão "Buscar comandos", lida pelo leitor de tela.
  - **CommandDialog com descrição** escondida em pt-BR, e o Radix para de avisar no console.
  - **Item de 32px** (antes 40px) e `rounded-sm`, como o Select. O título do grupo fica alinhado ao item (`px-2`).
  - **Ícone de busca em `muted-foreground`,** sem opacidade, e contêiner em `rounded-lg`.
  - **Correção: `CommandDialog` com `trigger` abria vazio.** O `trigger` ativava a API por props do Dialog, que ignorava o Command dos children. Agora o Dialog abre com a busca e a lista.

- a01defe: **DatePicker: erro, calendário nomeado e em pt-BR**

  - **DatePicker** ganha o estado de erro do Input: `aria-invalid`, `aria-describedby` e `aria-label` vão para o botão, com borda `destructive`. Antes, essas props não chegavam ao botão, e o erro não era anunciado.
  - **DatePicker**: o campo não muda no hover, como Input, Select e Textarea. Antes herdava o `hover:bg-accent` do Button outline.
  - **DatePicker**: com o calendário aberto, o botão usa o mesmo anel do foco (2px em `ring`, borda transparente).
  - **DatePicker**: o calendário aberto tem nome, pela prop nova `calendarLabel` (padrão "Escolher data"). Ao abrir, o foco vai para o dia escolhido (ou hoje), e não para o botão de mês anterior.
  - **Calendar**: rótulos em pt-BR por padrão (`locale` do `react-day-picker`), como "Ir para o mês anterior". A prop `locale` continua aceitando outro idioma.
  - **Calendar**: dias fora do mês sem opacidade de 50% (mediam 2,34:1), só com `text-muted-foreground`. O foco do dia e dos seletores de mês e ano usa o anel do sistema (2px em `ring`), no lugar de `ring/50` (mediam 1,53:1).
  - **Popover** ganha a prop opcional `contentProps` (`aria-label`, `aria-labelledby`, `onOpenAutoFocus`, `onCloseAutoFocus`), repassada ao conteúdo do Radix.

- 2b6fadd: **Dialog: decisões de 06/11/2026, alinhadas ao AlertDialog**

  - **Fundo**: `bg-background` com `text-foreground`. Antes, `bg-sidebar`, a cor da barra lateral: no Docnix e no Digitrol, o Dialog saía roxo ou azul-marinho.
  - **Raio**: `rounded-lg` sempre. Antes, `sm:rounded-2xl`, sem raio no celular.
  - **Largura**: 16px de folga no celular (`max-w-[calc(100%-2rem)]`) e 512px a partir de 640px (`sm:max-w-lg`). Antes, encostava nas bordas no celular.
  - **Altura**: até a tela menos 32px (`max-h-[calc(100dvh-2rem)]`), com rolagem por dentro. Antes, o conteúdo longo passava da tela.
  - **Rodapé**: `gap-2` também no celular, com a ação principal em cima. Antes, os botões empilhavam sem espaço.
  - **Botão fechar**: o Button ghost `icon-sm` do Prizm (32px), a 8px do canto, com o foco do Prizm (`dialogCloseStyles`). Antes, um X de 16px com o foco antigo. O nome padrão passa a ser "Fechar" (era "Close"); testes que procuram o botão por "Close" precisam mudar. `dialogCloseButtonStyles` continua exportado para o Sheet e fica obsoleto.
  - **Story**: sai de Compositions/Dialog para Primários/Dialog.

- 42659e7: Dialog: prop `size` (padrão `lg`), a pedido do Pricing. Limita a largura na escala `max-width/*` do Core: `sm` 384px, `md` 448px, `lg` 512px, `xl` 576px, `2xl` 672px, `3xl` 768px, `4xl` 896px e `full`, sem limite. Vale no `Dialog` (API por props) e no `DialogContent`, que sai com `data-size`.

  A largura passa a ser sempre a tela menos 32px, limitada pelo `size`. Antes, entre 544px e 640px de tela o Dialog passava de 512px; agora fica em 512px.

  Novos exports: `dialogContentVariants`, `dialogSizes` e os tipos `DialogSize` e `DialogContentVariantProps`. `dialogContentStyles` não traz mais largura máxima: quem usa só a string precisa somar `max-w-*`.

  O `contentClassName` volta a trocar a largura em telas grandes (o Textarea expandido usa `max-w-6xl`, que o `sm:max-w-lg` anterior travava em 512px).

- b0c0bda: Dialog: prop `titleAdornment`, a pedido do Pricing, para um status ou uma ação ao lado do título (ex.: Switch "Ativo"). Fica na mesma linha do título, a 12px, alinhado ao centro, e quebra de linha quando não cabe. Fica fora do `DialogTitle`, então não entra no nome do Dialog. Na composição, `DialogTitleRow`. Novo export: `dialogTitleRowStyles`.
- 2829f9e: **DropdownMenu: decisões de 04/11/2026**

  - **Item destrutivo**: `variant="destructive"` no `DropdownMenuItem` e `variant: "destructive"` nos `items`. Texto e ícone em `text-destructive`, em repouso e no destaque sobre `bg-accent` (exceção do time: 3,24:1 no Docnix escuro e 2,24 a 4,43:1 sobre `accent`).
  - **Rótulo**: sai `text-muted-foreground`; herda o `text-popover-foreground` do menu, como os itens.
  - **Separador**: `bg-border` (era `bg-muted`). Regra F1: divisores usam `border`.
  - **Atalho**: `text-muted-foreground` (era `opacity-60`), `accent-foreground` no destaque.
  - **Ícone do item**: `text-muted-foreground`, `accent-foreground` no destaque. Ícone com classe `text-*` própria não muda. O chevron do submenu segue o texto.
  - **Desabilitado**: `pointer-events-none` (era `cursor-not-allowed`), em item, checkbox e radio, como o ContextMenu, o Menubar e o shadcn.
  - **Nome acessível (API por props)**: o nome do item é só o rótulo. O atalho fica com `aria-hidden` e a descrição é ligada por `aria-describedby`.
  - **Novos exports**: `dropdownMenuItemDescriptionStyles` e o tipo `DropdownMenuItemVariant`.

- 3234d43: **Icons: sem nomes antigos do Lucide, importação única e ícones próprios acessíveis (22/10/2026)**

  - **Saem os nomes antigos do Lucide** que duplicavam um ícone da lista: `AlertCircle`, `AlertTriangle`, `CheckCircle`, `HelpCircle`, `XCircle`, `MoreHorizontal`, `Loader2` e `Layout`. Fica o nome atual de cada um.
  - **Entram 13 ícones**, que os componentes e as stories já usavam importando `lucide-react` direto: `CircleAlert`, `CircleCheckBig`, `PanelsTopLeft`, `Calendar`, `GripVertical`, `FileImage`, `FileSpreadsheet`, `ArrowUp`, `Maximize2`, `Minimize2`, `Tag`, `Inbox` e `ShieldAlert`. A lista passa a 138 ícones.
  - **Importação única.** Os componentes do prizm-ui importam de `../icons` e as stories de `@grupoitss/prizm-ui/icons`; nenhum arquivo importa `lucide-react` direto (o teste `icons.test.tsx` confere). O Spinner usa `LoaderCircle` como ícone padrão (o mesmo desenho do `Loader2Icon`).
  - **`FileCsv`, `FileDoc` e `FilePdf` saem com `aria-hidden="true"`** quando são decorativos, como os do Lucide (WCAG 1.1.1), e aceitam `size` e `color`. Antes, eram lidos pelo leitor de tela como uma imagem sem nome, e `size` ia parar como atributo inválido no `<svg>`.
  - **Na raiz do pacote**, `Calendar` continua sendo o componente e `Tag` o tipo da tabela. Os ícones com esses nomes saem por `@grupoitss/prizm-ui/icons`.

  **Quebra:** troque o nome antigo pelo atual, no import e no uso.

  | Antes            | Depois               |
  | ---------------- | -------------------- |
  | `AlertCircle`    | `CircleAlert`        |
  | `AlertTriangle`  | `TriangleAlert`      |
  | `CheckCircle`    | `CircleCheckBig`     |
  | `HelpCircle`     | `CircleQuestionMark` |
  | `XCircle`        | `CircleX`            |
  | `MoreHorizontal` | `Ellipsis`           |
  | `Loader2`        | `LoaderCircle`       |
  | `Layout`         | `PanelsTopLeft`      |

  O desenho de cada ícone não muda. Quem importa de `lucide-react` direto não é afetado, mas deve passar a importar de `@grupoitss/prizm-ui/icons`.

- 1e1ce68: InputGroup: estado somente leitura. Quando o campo de dentro tem `readOnly`, a caixa fica em `muted`, sem borda e sem sombra, e o texto em `muted-foreground`, como o Input. O campo continua focável. Não há prop nova: basta passar `readOnly`, pela API simples ou no `InputGroupInput`/`InputGroupTextarea`.
- 51e2147: **Input: estado somente leitura (DS-64, 05/11/2026)**

  - `readOnly` no Input passa a ter visual próprio: fundo `muted`, sem borda e sem sombra, texto `muted-foreground`. Serve para o valor que já foi preenchido e não se edita direto, como no Cockpit e no Assistente.
  - O campo continua focável, com o mesmo anel de 2px em `ring`, e o valor vai junto no formulário.
  - O estilo vale só com o atributo `readonly`: campos `disabled` e `type="file"` não mudam.
  - Telas que já usam `readOnly` no Input passam a ver o fundo cinza.

- bef7534: **InputOTP: escala, erro, foco e leitura da família do campo**

  - **InputOTP** passa a `sm`, `md` e `lg` em `control-height`, com o slot quadrado (`size-control-height-*`), como o Input. Antes eram alturas fixas de 32, 40 e 48px.
  - **Quebra:** `size="default"` sai. Para migrar: `size="default"` → `size="md"` (ou sem `size`, que já é `md`). O `lg` passa de 48px à altura de controle da marca.
  - **InputOTP**: o contêiner usa `bg-input-background` e `shadow-xs`, como o Input (antes `bg-background`, sem sombra).
  - **InputOTP** aceita `aria-invalid` e `aria-labelledby`. O erro mostra só a borda `destructive`; o anel `ring-destructive/20` saiu, e no foco o anel continua `ring`. `invalid` continua como apelido de `aria-invalid`.
  - **InputOTP**: `separator={true}` desenha o traço (`Minus`) em `muted-foreground`, como o Figma e o shadcn. Antes era um ponto (`Dot`).
  - **InputOTP**: o caractere de `placeholder` sai em `muted-foreground`, para não parecer preenchido.
  - **InputOTP**: slots e separadores ficam com `aria-hidden`; o valor, o nome e o estado continuam no input. Antes o leitor de tela repetia o valor, caractere a caractere, e anunciava "separador".
  - **InputOTP**: em desenvolvimento, avisa no console quando o campo não tem nome (sem `FieldLabel` ligado pelo `id`, `aria-label` nem `aria-labelledby`).

- 94350ea: Item: decisões de 06/11/2026.

  - **Quebra:** saem as variantes `badges` e `file`. Para badges, use `variant="outline"` com a prop `badges`. O FileItem segue com o mesmo visual (borda e fundo `card`).
  - **Quebra:** sem `actions`, nenhum botão aparece. O "Manage" padrão da variante `badges` saiu.
  - Com `interactive` e sem `href`, o Item vira `<button type="button">`: o teclado e o leitor de tela chegam nele (antes era um `div` sem foco).
  - Foco com o anel do Button (`ring` de 3px e `ring-offset` de 2px). O `ring/50` passava 3:1 em 1 de 12 temas.
  - Aviso no console quando há um controle em `actions` num Item clicável.
  - Remover badge: rótulo "Remover …" e área de toque de 24px.
  - No `xs`, título e descrição passam a `text-xs`, como no Figma (antes ficavam em `text-sm`).

- 51cb71b: **Kbd: contexto no botão e separador**

  - **Kbd** dentro de um Button segue a regra do Badge (Figma "Contexto"): em botão cheio (`default`, `destructive`) usa a cor do texto do botão com fundo dela a 20%; em botão neutro (secondary, outline, ghost, link, text) mantém `bg-muted` e `text-muted-foreground`. Antes, ele pegava a cor do texto de qualquer botão. No tooltip nada muda.
  - **Kbd** ganha a prop `separator`, para teclas pressionadas juntas: `<Kbd keys={["Ctrl", "Alt", "B"]} separator="+" />`, como o KbdGroup "+ Separated" do Figma. O separador sai em `text-xs`, peso normal, na cor do texto da tecla.
  - Em aberto (decisão de 23/10/2026): em botão cheio, o texto da tecla fica abaixo de 4,5:1 (3,33 a 7,31:1 no primary, 3,47 a 4,23:1 no destructive), como já era antes.

- 339726b: **Pagination com o Button do Prizm, textos em pt-BR e acessibilidade**

  - **Button**: os itens passam a usar o `buttonVariants` do Button: `ghost` nas páginas e nas setas, `outline` na página atual. Foco, hover, pressed e disabled seguem a família. O anel de foco passa de `ring-2` para o anel de 3px do Button, com o espaço de 2px. O fundo do outline passa a `bg-input-background`.
  - **Página atual**: deixa de ser `disabled`. Antes, ficava a 50% de opacidade e saía do Tab. Agora é marcada só por `aria-current="page"`, e clicar nela não chama `onPageChange`. O contorno do outline (`color/input`, de 1,16 a 1,47:1) é mantido como exceção, pelo mesmo acordo da borda dos campos.
  - **Setas nas pontas**: Anterior e Primeira, na primeira página, e Próxima e Última, na última, usam `aria-disabled` em vez de `disabled`. O foco não se perde quando a última página é alcançada.
  - **Reticências**: "Mais páginas" passa a chegar ao leitor de tela. O `aria-hidden` sai do contêiner e fica só no ícone. O tamanho segue `control-height`; antes eram `h-9` e `h-8` fixos.
  - **Textos padrão em pt-BR**: "Anterior", "Próxima", "Primeira", "Última", "Ir para a página anterior", "Ir para a próxima página", "Ir para a primeira página", "Ir para a última página" e "Paginação".
  - **Tamanhos**: `icon` e `icon-sm` deixam os números quadrados e as setas só com ícone, como no Figma. O `icon-sm` saía no tamanho md e foi corrigido.
  - **First e Last**: ganham os ícones `ChevronsLeft` e `ChevronsRight`, novos em `@grupoitss/prizm-ui/icons`, e `aria-label`. Não ficam mais com o estilo de página atual.
  - **Nova prop `showIcons`** (padrão `true`): com `false`, as setas e First/Last ficam só com o texto.
  - **Quebra:** sai o export `paginationLinkVariants`; use `buttonVariants` do Button. Os textos padrão mudam de inglês para pt-BR; quem dependia do inglês passa os rótulos por prop.

- c1688a7: **RadioGroup: decisões de 03/11/2026**

  - **`RadioGroupItem` novo,** para composição com `Field`, `FieldLabel` e `FieldDescription` (cartão, descrição e erro). Sem `items`, o grupo renderiza os `children`. A API por `items` continua igual.
  - **Borda sem marcar em `input-strong`,** de 3,73 a 4,83:1 contra a página. Com `input`, ficava entre 1,16 e 1,47:1.
  - **Marcado:** borda e ponto em `primary`, fundo de campo (`input-background`). Antes, o fundo era `primary` a 10%.
  - **Erro:** `aria-invalid` no grupo ou no item pinta a borda de `destructive`, também marcado.
  - **Ponto de 8px** (antes 10px), alvo de ponteiro de 24px e anel com `ring-offset-ring-offset`, como o Checkbox.
  - **Descrição em `text-sm`** (antes `text-xs`), a 6px do rótulo (antes 4px).
  - **Aviso no console** em desenvolvimento quando o grupo não tem `aria-label` nem `aria-labelledby`.

- 4309bea: **Select: erro, lista aberta, ícone e lista alinhados ao Figma**

  - **Select** ganha o estado de erro do Input: `aria-invalid` (e `aria-describedby`) vão para o trigger, com borda `destructive`; no foco e com a lista aberta, o anel continua `ring`. Antes, `aria-invalid` passado ao Select ficava no Root do Radix e não chegava ao combobox, então o erro não era anunciado.
  - **Select**: com a lista aberta, o trigger usa o mesmo anel do foco (2px em `ring`, borda transparente). Antes era um anel de 3px em `ring/50`.
  - **Select**: o trigger usa `ChevronDown`, como o Figma e o shadcn. Antes era `ChevronsUpDown`, o ícone do Combobox.
  - **Select**: a lista usa `border-border`, como os outros popovers (antes `border-input`, o cinza do campo), e o item usa `rounded-sm` (antes `rounded-md`).

- 6d721ed: Sidebar: componente novo, a partir do shadcn/ui (new-york-v4), com as decisões de 10/11/2026.

  - **Novo:** `@grupoitss/prizm-ui/sidebar`, com `SidebarProvider`, `Sidebar`, `SidebarTrigger`, `SidebarRail`, `SidebarInset`, as peças de grupo e de menu e o hook `useSidebar`.
  - Fica abaixo do header global: `headerHeight` no `SidebarProvider` (S2). Recolhe para uma faixa de ícones de 48px por padrão (`collapsible="icon"`, S4); no celular, abre numa gaveta.
  - Só `variant="sidebar"` (S3). O `SidebarMenuButton` tem os tamanhos `default` (32px) e `lg` (48px); saem `variant="outline"` e `size="sm"` do shadcn (S7).
  - Item ativo em `sidebar-primary`, com `aria-current="page"`; o subitem ativo fica em `sidebar-accent` (S5, P2 e pendência 4). Rótulo do grupo em `text-xs` a 70% (P1).
  - Acessibilidade (WCAG 2.2 AA):
    - anel de foco em `sidebar-foreground` com espaço em `sidebar`, que passa 3:1 nas 12 combinações (10,14 a 19,27:1); o `ring` ficava em 1,00 a 2,75:1 na sidebar colorida do Docnix, do AFIPE escuro e da Digitrol;
    - o conteúdo fica num `<nav>` com nome ("Navegação"); grupo com rótulo vira `role="group"` com `aria-labelledby`;
    - ações com área de toque de 24px no desktop e aviso no console, em desenvolvimento, quando a ação só de ícone não tem nome;
    - textos padrão em pt-BR ("Mostrar ou ocultar a navegação", "Navegação").
  - O atalho Ctrl ou Cmd + B não age com o foco num campo editável (input, textarea, contenteditable), para não roubar o negrito dos editores, e pode ser desligado com `keyboardShortcut={false}`.

- 2ae4990: **Spinner: escala do Figma, speed, nome em português e movimento reduzido**

  - **Spinner** ganha a escala do Figma: `xs` 12px, `sm` 16px, `md` 20px, `lg` 24px e `xl` 32px. O **Dropzone** passa a usar `lg`, sem `className`.
  - **Spinner** ganha a prop `speed` (`slow`, `normal`, `fast`). `degree` continua aceita até a próxima versão, com o mesmo efeito.
  - **Spinner** aplica sempre a velocidade: `normal` passa a ser 600ms por volta, como estava documentado. Antes, o `normal` não era aplicado e o spinner girava em 1s, mais devagar que o `slow` (800ms).
  - **Spinner** tem nome padrão "Carregando", e não mais "Loading" (WCAG 3.1.2). Com `aria-hidden`, não recebe `role` nem nome.
  - **Spinner** gira a 1,5s por volta com `prefers-reduced-motion`, sem parar.

  **Quebra:** `size="lg"` passa de 32px para 24px. Para manter os 32px, use `size="xl"`.

- e13b9a5: **Switch: decisões de 03/11/2026**

  - **`onCheckedChange` novo,** como no Radix e no Checkbox. O `onChange` continua funcionando, marcado como obsoleto.
  - **Erro:** `aria-invalid` pinta a borda de 2px de `destructive`, também ligado. Antes, nada mudava.
  - **Alça sem sombra** (antes `shadow-lg`), como o shadcn e a família.
  - **Anel com `ring-offset-ring-offset`** e alvo de ponteiro de 24px no `sm`.
  - **Aviso no console** em desenvolvimento quando o Switch não tem nome (`FieldLabel` ligado pelo `id` ou `aria-label`).
  - O trilho desligado continua em `input`, por decisão do time: 1,16 a 1,47:1 contra a página, exceção registrada no Critério de acessibilidade.

- 28dbb15: Table: decisões de 06/11/2026.

  - Densidade do Figma e do shadcn atual: cabeçalho com 40px e 8px dos lados, célula com 8px (antes 48px, 16px e 16px). O DataTable mantém as medidas próprias.
  - Cabeçalho em `foreground` (antes `muted-foreground`) e sem quebra de linha; a célula continua quebrando.
  - `data-slot` em todas as peças (`table-container`, `table`, `table-header`, `table-body`, `table-footer`, `table-row`, `table-head`, `table-cell`, `table-caption`), e o `TableRoot` ganha `border-collapse`.
  - `TableWrapper`, `TableElement` e os componentes `*Part` ficam `@deprecated`: use as primitivas (`TableRoot`, `TableHeader`…).
  - Renderizador `hover`: o gatilho vira `<button>`, e o teclado abre o Popover e o HoverCard.
  - Renderizador `text-image`: a imagem fica decorativa (`alt=""`).
  - Links e botões dos renderizadores com o anel de foco do Button.
  - Renderizador `actions`: com uma lista de ações como valor da célula, mostra o `ActionMenu` (antes, mostrava o valor como texto). Abrir o menu não dispara o clique da linha.

- a6f21b7: **Textarea: erro visível e Dialog de edição com nome**

  - **Textarea** ganha o estado de erro do Input e do Select: `aria-invalid` pinta a borda de `destructive`, também no foco (o anel continua `ring`). Antes, `aria-invalid` era repassado, mas a borda não mudava, embora a story `Invalid` dissesse que mudava.
  - **Textarea com `expandable`**: o Dialog de edição ganha título visível, da prop nova `expandTitle` (padrão "Editar texto"), e passa a ter nome para o leitor de tela. O textarea dentro do Dialog não repete mais o `id` do campo e é nomeado pelo título. Antes, o Dialog abria sem nome e havia dois elementos com o mesmo `id`.
  - **Textarea com `expandable`**: o botão passa a se chamar "Expandir campo" (antes "Expandir textarea") e usa o anel de foco padrão, sem `ring-offset-2`.

- b49c4e7: **Tooltip: decisões de 06/11/2026**

  - **Balão**: `bg-tooltip` com texto em `text-tooltip-foreground` (escuro nos dois modos, igual em todas as marcas). Antes, `bg-popover` claro, como o Popover.
  - **Texto**: `text-xs`, peso normal, com quebra equilibrada. Antes, `text-sm`.
  - **Seta**: nova, na cor do balão (`tooltipArrowStyles`).
  - **Sombra e borda**: saem `shadow-md` e `border-sidebar-border`, que não tinha efeito.
  - **Largura máxima**: `max-w-sm`.
  - **Atalho**: o conteúdo ganha `data-slot="tooltip-content"`; o Kbd dentro do balão fica claro sobre o fundo escuro, como já previa o Kbd.
  - **Novo `TooltipProvider`**: em volta de uma região, os Tooltips de dentro usam ele e o atraso curto entre vizinhos (`skipDelayDuration`) funciona. Sem ele, cada Tooltip cria o próprio provider, como antes. Dentro do provider, `delayDuration` no Tooltip vale só para ele.

### Patch Changes

- 498c671: **Accent do escuro em neutral 700**

  - **Tokens**: `palette/accent/dark` passa de `neutral.800` para `neutral.700` nas marcas PAS, Docnix e ITSS (e nos produtos que herdam delas). Antes, accent e popover eram o mesmo cinza no escuro (1,00:1), e o item em destaque de Select, DropdownMenu, Command e afins não aparecia na lista (WCAG 2.4.7). Agora fica em 1,42–1,46:1 sobre o popover e 1,89–1,95:1 sobre o background. O claro não muda.
  - **UI**: `muted-foreground` sobre o novo accent fica em 4,06–4,13:1, abaixo de 4,5:1. No item em destaque de ContextMenu, DropdownMenu, Menubar, NavigationMenu e Command, o texto com `text-muted-foreground` (descrição, atalho) passa a `accent-foreground` (9,86–10,03:1).

- 1764435: **AlertDialog: combinações inválidas da API por props**

  - **`onCancel` no Esc**: antes, só o clique em Cancelar chamava `onCancel`; o Esc fechava o diálogo sem chamá-lo. Agora os dois chamam.
  - **`trigger` exige `title`**: com `trigger`, o TypeScript passa a exigir `title`. Sem ele, o diálogo abria sem nome acessível (WCAG 4.1.2).
  - **Aviso no console**: com `trigger` ou `title`, a API por props monta o diálogo e `children` não é desenhado. Agora há um aviso em desenvolvimento.
  - **Quebra:** `<AlertDialog trigger={…} />` sem `title` deixa de compilar. Passe `title`.

- 383b7f7: **AlertDialog: mídia a 8px do título no celular**

  - No celular, a mídia ficava a 16px do título (`mb-2` na mídia mais o `gap-2` do cabeçalho), contra 8px (`spacing/2`) no Figma. Sai o `mb-2`: fica só o `gap-2`, como no Figma. A partir de 640px, nada muda (mídia ao lado do texto, `gap-x-6`).

- f70f092: **AlertDialog: fundo atrás do modal em `color/alpha-80`, como o Dialog**

  - O fundo atrás do AlertDialog passa de `bg-black/80` (valor fixo) para `bg-alpha-80`, o mesmo token do Dialog, mantendo o desfoque. No claro, o fundo fica branco a 80%; no escuro, quase preto a 80% (`rgba(10, 10, 10, 0.8)`). Antes, no claro, o Dialog clareava a página e o AlertDialog escurecia.

- 7e3ee4c: **Alert e Empty: props sem título e children junto das props (decisões de 30/10/2026)**

  - **`description`, `icon` (e `content`, no Empty) aparecem sem `title`.** O Figma deixa desligar o título (booleana Title / Show Title), mas o código só montava pelas props com `title`: sem ele, `<Alert variant="warning" description="…" />` não mostrava nada, sem aviso. Agora qualquer uma dessas props usa a API por props, sem título vazio.
  - **`children` junto das props entram no fim.** Antes eram descartados sem aviso quando havia `title`: no Alert, um `Button` de ação depois da descrição sumia. Agora aparecem depois da descrição (Alert) ou das ações (Empty). Sem nenhuma prop, continua a composição só com `children`.

- 19e3fbf: **Asterisco de obrigatório igual em todos os rótulos**

  - **Select:** com `label` e `required`, o asterisco passa a vir do `required` do `FieldLabel`. Antes era feito à mão.
  - **FieldLabel:** o asterisco fica a `spacing/0-5` do texto, como no Figma. Antes, o `gap-2` do `FieldLabel` o deixava a cerca de 10px.

- 6e12335: **Avatar: o badge não é mais cortado**

  - A raiz do Avatar tinha `overflow-hidden` com `rounded-full`, e o `AvatarBadge` fica dentro dela: o badge saía cortado em quarto de círculo. A raiz deixa de cortar; a imagem (`AvatarImage`) passa a `rounded-full`, como as iniciais já eram.
  - Quem punha outro conteúdo dentro do Avatar contando com o recorte da raiz precisa arredondar esse conteúdo.

- e9fccca: **Calendar: decisões de 03/11/2026**

  - **Correção: o dia focado voltou a mostrar o foco.** O `ring-0!` do dia apagava o anel, e o teclado andava pela grade sem sinal visível. Agora o dia usa o foco do Button: anel de 3px em `ring`, com offset de 2px em `ring-offset`, também no dia escolhido.
  - **Dias da semana e número da semana em `text-xs`** (antes `text-[0.8rem]`), como no Figma.
  - **Stories em pt-BR,** com a tag `documentado`. A story "Locale: pt-BR" virou "Outro idioma" (en-US), porque o padrão já é pt-BR. Nova story "Tamanho md (48px)".

- e7d1f0a: **Combobox: a caixa do Multiple segue o Default e a família do campo**

  - **Combobox** com `multiple`: a caixa dos chips passa a usar `bg-input-background`, `rounded-md` e `shadow-xs`, como o Default (InputGroup) e o Input. Antes era transparente, com `rounded-lg` e sem sombra.
  - **Combobox** com `multiple`: o texto acompanha o `size` (`text-xs` no `sm`, `text-sm` no `md`, `text-base` e `text-sm` a partir do breakpoint md no `lg`). Antes ficava em `text-sm` em todos os tamanhos.

- e426abd: Combobox: na API por props, a seleção única passa a respeitar `value` e `onValueChange`. Antes, as duas props eram ignoradas sem aviso e o valor não ficava controlado; só o `multiple` e a composição por `children` funcionavam.
- 133f4a5: **DatePicker abre no mês da data escolhida**

  - Antes, o calendário abria sempre no mês de hoje: com uma data de outro mês, o dia escolhido ficava fora da tela e o foco ia para hoje (WCAG 2.4.3, pendência 2 da documentação de 27/10). Agora o calendário abre no mês do `value` (no intervalo, no mês de `value.from`). Quem passa `calendarProps.defaultMonth` continua no controle.

- 5ff4502: DropdownMenu: o SubTrigger fica com o fundo `accent` enquanto o submenu está aberto, como no Figma (Active=Yes). Antes, ele perdia o destaque quando o foco entrava no submenu. Novo export `dropdownMenuSubTriggerStyles`.
- e058ad3: **Label: decisões de 30/10/2026**

  - **`className` agora vence as classes base.** A ordem do `cn` estava invertida. Efeito nos componentes que usam o Label: o `FieldLabel` passa a `leading-snug` e fica mais alto em uma linha; o Dropzone desabilitado passa a `text-muted-foreground`.
  - **Asterisco em `destructive`,** o mesmo vermelho do erro. Tem 4,22:1 no Docnix escuro e 4,43:1 no Digitrol claro, abaixo de 4,5:1: exceção registrada pelo time em 03/11.
  - **Disabled com opacidade 70,** sem mudar o peso.

- 76119c7: **Pagination: avisos de combinação inválida**

  - Em desenvolvimento, o Pagination avisa no console em dois casos: `iconsOnly` com `showPrevNext={false}`, que não mostra nada, e a falta de `onPageChange` e de `getHref`, em que os botões não fazem nada. Decisão de 03/11/2026.

- bd916a2: **Popover: aviso de painel sem nome (04/11/2026)**

  - O conteúdo do Popover é `role="dialog"`. Sem `aria-label` ou `aria-labelledby` em `contentProps`, o Popover avisa no console ao abrir, só em desenvolvimento.
  - O `onOpenAutoFocus` de `contentProps` continua sendo chamado.
  - Os Popover da Table (menu de ações e células) ganharam nome: "Ações" e "Detalhes", ou o título do popover.

- 19e3fbf: **Rótulos em `font-medium` (decisão de 03/11/2026)**

  O peso `font-light` veio da migração do `@pas/ui` e não foi decisão do time. Os rótulos passam a medium, como no Figma (`font-weight/medium`) e no shadcn.

  - Mudam `Label`, `FieldTitle`, `FieldLegend`, o rótulo do Checkbox e o do RadioGroup.
  - Mudança visível: todos os rótulos de formulário ficam mais pesados.
  - O produto precisa carregar o peso 500 da fonte da marca. Sem ele, o navegador simula o negrito.
  - O `FieldTitle` desabilitado não fica mais pesado que o normal: a classe `font-medium` do disabled saiu, porque o peso já é medium.

- 1c30557: **Select: chevron e texto do item como no Figma**

  - **Select**: o chevron do trigger passa a `text-muted-foreground`, sem opacidade, com ou sem valor escolhido. Antes era 60% da cor do texto, e o tom mudava quando havia valor. Novo export: `selectTriggerIconStyles`.
  - **Select**: o item da lista herda `popover-foreground` da lista (antes `text-foreground`). No destaque, continua `accent-foreground`. Os valores são os mesmos hoje: nada muda na tela.

- 6d799f2: **Separator: decisões de 06/11/2026**

  - **Papel do semântico**: com `decorative={false}`, o separador volta a sair com `role="separator"` (e `aria-orientation` no vertical). O componente passava `role` por cima do que o Radix calcula, e o papel sumia.
  - **`data-slot="separator"`**: novo, como no shadcn. Quem passa outro `data-slot` (o ButtonGroup) continua com o seu.

- 7caeef6: **Skeleton: `circle` sempre redondo e pulso que para (decisões de 27/10/2026)**

  - **`shape="circle"` ganha `aspect-square`.** Antes, `pill` e `circle` geravam a mesma classe (`rounded-full`), e o círculo só ficava redondo com altura e largura iguais. Agora basta um tamanho: `<Skeleton shape="circle" className="size-10" />`. Quem já passa `h-10 w-10` não vê diferença.
  - **O pulso roda 2 ciclos (4s) e para com o bloco cheio** (`[animation-iteration-count:2]!` sobre o `animate-pulse`). A WCAG 2.2.2 (nível A) pede um jeito de parar movimento que dura mais de 5s ao lado de outro conteúdo; o bloco cinza continua no lugar até o conteúdo chegar.
  - **Sem `motion-reduce`:** o pulso é igual com reduzir movimento, para deixar claro que está carregando (WCAG 2.3.3 é AAA, fora do critério).

- 989b350: **Button, PhotoUpload e Sonner usam o Spinner**

  - **Button**: o estado `loading` mostra o `<Spinner>`, decorativo (`aria-hidden`), no tamanho do ícone do botão (16px; 12px em `xs` e `icon-xs`). Antes era o ícone `LoaderCircle` com `animate-spin`, a 1s por volta; agora gira a 600ms e mais devagar com `prefers-reduced-motion`.
  - **PhotoUpload**: o `loading` mostra o `<Spinner>` com o nome "Carregando foto" (`role="status"`). Antes o ícone não tinha nome nem papel, e o leitor de tela não anunciava nada.
  - **Sonner**: o toast de carregamento usa o `<Spinner>` (`LoaderCircle`), decorativo, no lugar do ícone `Loader`. É o mesmo ícone dos outros componentes.

- f8386dd: **Novo token `color/overlay` para o fundo atrás de modal, sheet e drawer**

  - **Tokens**: `color/overlay` (classe `bg-overlay`), `black-alpha/80` (quase preto a 80%) no claro e no escuro. O `color/alpha-*` não muda.
  - **UI**: Dialog e AlertDialog saem de `bg-alpha-80` (que no claro virava branco a 80% e clareava a tela) e Sheet e Drawer saem de `bg-black/80` (valor fixo) para `bg-overlay`. Os quatro passam a escurecer a tela atrás nos dois modos, com o mesmo token. Este changeset substitui o `alert-dialog-overlay` quanto ao claro. O desfoque do Dialog e do AlertDialog continua.
  - **Cor**: o preto do token é `#0a0a0a` (o do `black-alpha`), não `#000`, o que no overlay não se distingue a olho.

## 0.2.0

### Minor Changes

- aba0c3a: **Badge: só as variantes do Figma, `verified`, `success`, `warning` e `shape="number"`**

  O Figma é a fonte da verdade: o Badge passa a ter só o que o componente do Figma tem.

  - **Visual:** `rounded-md` (`radius/md`), `font-semibold` e padding `px-2 py-0.5` (`spacing/2` e `spacing/0-5`), como no Figma. Antes era `rounded-full`, `font-normal` e `px-1.5`.
  - **`variant="default"`** usa `color/primary` (`bg-primary text-primary-foreground`). Antes usava `bg-foreground`.
  - **`variant="outline"`** usa os mesmos tokens do outline do Button: `bg-input-background`, `border-input` e `shadow-xs`.
  - **Novo `variant="verified"`**, no tom `info` (`bg-info text-info-foreground`). O ícone de check entra por `startIcon`.
  - **Novo `variant="success"`** (`bg-success text-success-foreground`), criado no Figma em 21/10/2026.
  - **`variant="warning"`** (`bg-warning text-warning-foreground`), criado no Figma em 21/10/2026.
  - **Tamanhos:** `sm` (padrão, 20px), `md` (24px) e `lg` (28px), os mesmos de antes, agora também no Figma (`height/5`, `height/6` e `height/7`).
  - **Nova prop `shape`** (`default` | `number`). `number` é o "Badge Number" do Figma: contador redondo, mínimo de 20px (`min-w-5 rounded-full px-1`), com `tabular-nums`.
  - **Sem estados:** o Badge é estático, como no Figma. Saem as classes de hover de todas as variantes e a transição de cor.
  - **Variantes:** ficam `default`, `secondary`, `outline`, `destructive`, `verified`, `success` e `warning`.
  - **Tabela e coluna de status:** as tags neutras da tabela passam a `variant="outline"`. Os chips de status continuam com `success`, `warning`, `secondary` e `destructive`.
  - **Quebra:** saem as variants `primary`, `info` e `violet` e a prop `appearance` (`outlined` e `text`). O atributo `data-appearance` some. Para as cores que saíram, use `className` com os tokens (`bg-info text-info-foreground`, ou o tom suave `bg-info-weak text-info-strong`). O Default deixa de ser `bg-foreground`, o raio deixa de ser `full` e o hover sai; para o visual antigo, use `variant="default" className="rounded-full bg-foreground text-background"`.

- 840aab2: **Button: pendências de acessibilidade do critério WCAG 2.2 AA (DS-43)**

  - **Link sempre sublinhado.** Contra o texto ao redor, `primary-strong` tem de 1,39:1 a 2,72:1, então a cor sozinha não distingue o link (1.4.1). No hover, o sublinhado engrossa (`decoration-2`).
  - **Anel de foco com espaço de 2px** na cor `ring-offset` (acompanha o background). O `ring` é a cor primária em todas as marcas: sem o espaço, o anel tinha 1:1 contra o botão default e parecia só um botão maior.
  - **Loading mantém o foco.** Passa a usar `aria-disabled` e bloqueia o clique no código, em vez do atributo `disabled`, que mandava o foco para o `<body>` (e ele não voltava). Num botão `submit`, o formulário não é enviado durante o loading. `disabled` continua nativo.
  - **Hover do Secondary visível.** Sobrepõe o `foreground` a 10% (`color-mix`) em vez de `secondary/80`. O secondary é um cinza quase igual ao fundo, e a 80% a mudança era de 1,02 a 1,09:1; agora é de 1,24 a 1,36:1 nas 5 marcas.
  - **Hover do Text no fundo `destructive-weak`** (antes `destructive/10`): texto em tom sobre fundo da página usa `-strong`, e o hover dele é a superfície `-weak` do mesmo tom. `destructive-strong` sobre `destructive-weak`: 6,80 a 8,51:1.
  - **Tokens: `destructive-weak` do ITSS · Digitrol claro passa a `red.100`.** O background do Digitrol já é `neutral.100`, e `red.50` empatava com ele (1,00:1); `red.100` fica 1,12:1, como nas outras marcas sobre branco. Afeta também Alert e Badge destrutivos no Digitrol claro, que ficam um pouco mais visíveis.
  - **Aviso em desenvolvimento** quando um botão de ícone (`icon*`) não tem nome acessível (`aria-label`, `aria-labelledby`, `title`, texto ou `sr-only`).
  - **Combobox:** os botões de limpar, abrir opções e remover chip ganham `aria-label` ("Limpar", "Abrir opções", "Remover").

- 9889acf: **Button: Link legível no escuro, tamanho xs no token e sem a variante warning**

  - **Tokens:** novo `control-height.xs` = 24px em todas as marcas (o Digitrol também: 24px é o alvo mínimo do WCAG 2.2). No ITSS · Digitrol, `secondary` passa para a escala neutral (claro `neutral.200`, escuro `neutral.800`); antes era `gray.100`, que sumia sobre o fundo `neutral.100` (1,01:1).
  - **Tokens:** `muted` e `accent` ganham a camada por marca `palette.muted` / `palette.accent` (como o `secondary`), com os mesmos valores de antes em todas as marcas. Regra: os papéis neutros ficam um degrau acima do `background` da marca. No Digitrol claro, cujo fundo já é `neutral.100`, `muted` e `accent` passam a `neutral.200` — antes eram iguais ao fundo, e superfícies muted e o hover do Ghost sumiam.
  - **Button:** texto na cor de um tom sobre o fundo usa o degrau `-strong`. O Link passa a `text-primary-strong` (com `primary` reprovava no escuro nas 5 marcas, 3,53–4,06:1) e o Text a `text-destructive-strong` (com `destructive` reprovava no Docnix escuro, 4,22:1, e no Digitrol claro, 4,43:1). `xs` e `icon-xs` usam `control-height-xs`.
  - **Kbd:** dentro de um botão ou tooltip, a tecla herda a cor do texto do pai, com fundo dessa cor a 20% (`text-current bg-current/20`). Antes usava `text-background bg-background/20`, herdado do tooltip escuro do shadcn: sumia no tooltip claro do PRIZM (`bg-popover`) e ficava escura sobre o primary no modo escuro.
  - **Quebra:** a variante `warning` sai do Button (warning e success não são cor de botão, decisão de 15/10). Para migrar: ação reversível → `default`; irreversível → `destructive`.

- fc95197: **Select, Textarea, DatePicker e InputGroup: mesma escala e mesmos estados do Input (decisões de 21/10)**

  - **InputGroup: a altura do contêiner segue o Input.** Depois do PR #104, um InputGroup `lg` ficava com o contêiner de 48px (`h-12`) e o campo de 40px dentro. Agora `sm`, `md` e `lg` usam `control-height`, e a regra do `default` sai.
  - **Select, Textarea e DatePicker em `sm`, `md` e `lg`**, como o Input. No Select e no DatePicker a altura vem de `control-height`. O antigo `default` vira `lg`, e o `lg` antigo sai: no Select e no DatePicker era 48px fixo, fora do Core; no Textarea, `min-h-24`.
  - **Foco e disabled iguais em todos os tamanhos.** As regras do `md` vão para a base: anel de 2px em `ring` com a borda transparente, disabled em `bg-muted` sem sombra e sem opacidade. Antes, `sm`, `default` e `lg` usavam `ring/30` (de 1,28:1 a 1,84:1 contra o fundo, abaixo do 3:1) e `opacity-50`.
  - **Select:** o texto do disabled passa de `foreground` a `muted-foreground`, como no Input. O hover deixa de pintar o fundo de `accent` nos tamanhos que não eram `md`.
  - **DatePicker:** `ring-offset-0` anula o espaço de 2px do anel que o Button (gatilho) traz.
  - **Quebra:** `size="default"` sai do Select, do Textarea e do DatePicker. Para migrar: `size="default"` → `size="lg"`; `size="lg"` → `size="lg"` (no Select e no DatePicker, fica com a altura de controle da marca, em vez de 48px).

- cd3a4aa: **58 componentes novos, trazidos do `@pas/ui` (pas-ui, Azure DevOps) com os tokens do PRIZM**

  accordion, alert, alert-dialog, alert-message, aspect-ratio, avatar, badge, breadcrumb, button-group, calendar, card, carousel, chart, checkbox, collapsible, combobox, command, context-menu, date-picker, dialog, drawer, dropdown-menu, dropzone, empty, field, hover-card, icons, input, input-group, input-otp, item, kbd, label, masked-input, menubar, navigation-menu, pagination, photo-upload, popover, progress, radio-group, resizable, scroll-area, search-popover, select, separator, sheet, skeleton, slider, sonner, spinner, switch, table (Table e DataTable), tabs, textarea, toggle, toggle-group e tooltip. Cada um sai pelo próprio caminho (`@grupoitss/prizm-ui/dialog`) e todos pela raiz (`@grupoitss/prizm-ui`).

  - Cores, alturas de controle, raios e sombras vêm dos tokens; hover dos preenchidos a 80%; modo escuro pelos tokens (`data-mode`), sem a variante `dark:`.
  - **Button:** tamanhos `xs` e `icon-xs`, variante `text` (ação destrutiva em texto) e a prop `asChild`. O que já existia não muda.
  - **CSS novo:** `@grupoitss/prizm-ui/styles.css` (animações, cor de borda padrão, `custom-scroll` e o `@source` das classes). Substitui o `@source "../node_modules/@grupoitss/prizm-ui/dist"` no CSS do app.
  - **`react-dom` 19** passa a ser peer dependency (diálogos, menus e popovers usam portal).

  Requer `@grupoitss/prizm-tokens` 5.0.0 ou superior (tokens `primary-weak`, `primary-strong` e os `-weak`/`-strong` de feedback).

- 0e4172b: **Input: paridade com o Figma e pendências de acessibilidade do critério WCAG 2.2 AA (decisões de 21/10)**

  - **Tokens: `color.input` sobe para o degrau 500 no claro e branco a 40% no escuro** (antes `neutral.200` e branco a 15%). A borda era a única coisa que separava o campo da página (o fundo do campo é igual ao da página, 1,00 a 1,07:1) e ficava entre 1,16:1 e 1,47:1 (1.4.11). Agora fica entre 3,62:1 e 4,83:1 contra `background`, `card`, `popover` e `muted`, nas 5 marcas e no Tchello. Muda todos os componentes com `border-input`: Input, Textarea, Select, Combobox, InputGroup, InputOTP, DatePicker, MaskedInput, Calendar, Checkbox, RadioGroup, Dropzone, Pagination, Toggle e o outline do Button.
  - **Input: estado de erro.** `aria-invalid` passa a pintar a borda de `destructive`; no foco a borda continua `destructive` e o anel continua `ring`. Antes o campo inválido ficava igual ao Default.
  - **Input: foco e disabled iguais em todos os tamanhos.** As regras que estavam só no `md` vão para a base: anel de 2px em `ring` com a borda transparente, disabled em `bg-muted` sem sombra e sem opacidade. O anel `ring/30` dos outros tamanhos ficava entre 1,28:1 e 1,84:1.
  - **Input: botão de senha no teclado e com alvo de 24px.** Sai o `tabIndex={-1}`, que deixava mostrar e ocultar a senha só com ponteiro (2.1.1), e o botão passa de 16 × 16px para 24 × 24px (2.5.8).
  - **Quebra:** os tamanhos do Input passam a ser `sm`, `md` e `lg`, todos em `control-height`. O antigo `default` vira `lg`, e o antigo `lg` (48px fixo, fora do Core) sai. Para migrar: `size="default"` → `size="lg"`; `size="lg"` → `size="lg"` (fica com a altura de controle da marca). Vale também para `InputGroup` e `InputGroupInput`.

### Patch Changes

- 00a73be: **InputGroup: foco, erro e disabled como no Input, ordem do Tab e nomes (acessibilidade WCAG 2.2 AA, 22/10/2026)**

  - **Anel de foco igual ao do Input.** O grupo usava `ring-[3px] ring-ring/50` (entre 1,66:1 e 3,00:1 contra o fundo) e, no erro, `ring-destructive/20` (entre 1,16:1 e 1,37:1), abaixo do 3:1 (1.4.11). Agora é `ring-2 ring-ring` com a borda transparente; no erro, a borda fica `destructive` e o anel continua `ring` (entre 3,32:1 e 13,41:1).
  - **Disabled igual ao do Input.** O grupo usava `opacity-50`; agora fica em `bg-muted`, sem sombra e sem opacidade na caixa (os complementos continuam a 50%).
  - **Ordem do Tab segue a tela.** Na API por props, o complemento do início (e o `addonBlockStart`) passa a vir antes do campo no DOM. Antes, um botão no início recebia o foco depois do campo (2.4.3). Na API por children, a ordem continua a do JSX de quem usa.
  - **`aria-invalid` sai do `role="group"`**, onde não é suportado. Continua no campo, e o grupo mantém `data-invalid`.
  - **`InputGroupButton` passa o `size` ao Button**, e o aviso de dev para botão só de ícone sem nome acessível (`icon-xs`, `icon-sm`) passa a disparar.

## 0.1.1

### Patch Changes

- 583adaa: Button: o hover das variantes default, destructive e warning passa a usar 80% de opacidade da cor (era 90%), como a secondary.

## 0.1.0

### Minor Changes

- e33ea60: Primeira publicação no GitHub Packages. Tokens em CSS, preset do Tailwind, TypeScript, Android e iOS; componente Button.
