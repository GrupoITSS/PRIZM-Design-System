# @grupoitss/prizm-tokens

## 6.4.0

### Minor Changes

- 21b9c0f: Novos estilos de texto `label-md` (16/24, peso 500) e `label-md-strong` (16/24, peso 600), iguais em todas as marcas e plataformas, com os utilitários `text-label-md` e `text-label-md-strong` no preset do Tailwind. O `label-md` cobre a legenda de grupo de campos (`FieldLegend`) e valores em destaque, que usavam `text-base font-medium` sem estilo na escala; o `label-md-strong` cobre o título de card (`text-base font-semibold`). No Figma, são o `style/label/md` e o `style/label/md-strong` do Core (DS-112).

### Patch Changes

- 7f73b0a: Gráficos: cada série mantém o mesmo tom no claro e no escuro.

  - `chart-1` escuro: `blue.700` → `orange.500` (laranja nos dois modos). Sobre o fundo escuro, de 2,95:1 a 3,00:1 para 7,06:1 a 7,18:1.
  - `chart-3` escuro: `amber.500` → `cyan.500` (ciano nos dois modos), 8,15:1 a 8,29:1.
  - `chart-4` escuro: `purple.500` → `amber.400`, igual ao claro. O roxo já é a cor de marca de duas marcas.
  - `chart-5` claro: `amber.500` → `rose.600` (rosa nos dois modos). Sobre o fundo claro, 4,31:1 a 4,70:1.

## 6.3.0

### Minor Changes

- 45c1fa3: **Novo estilo de texto `body-lg` (18 / 28 / 400).** Texto de leitura em destaque, como introduções e parágrafos de abertura. Mesmo valor em todas as marcas e plataformas, no mesmo formato de `body-md`: `--prizm-body-lg-font-size` e seus pares, `--prizm-style-body-lg-*` e o utilitário `text-body-lg` no preset do Tailwind.

  Criado à mão no `tokens.json`. Para não sumir no próximo sync, é preciso criar também o estilo de texto `body/lg` no Tokens Studio e no Figma.

## 6.2.0

### Minor Changes

- 3954c41: **Tokens de texto de corpo e unidade de espaçamento (pedido 18 do CMS).**

  - Seis estilos de texto compostos, iguais em todas as marcas e plataformas: `body-md` (16/24/400), `body-sm` (14/20/400), `body-xs` (12/16/400), `label-sm` (14/20/500), `label-xs` (12/16/500) e `code-sm` (mono 12/16/400). Em `css/platforms/*.css` como `--prizm-body-sm-font-size` e seus pares (entrelinha, peso, espaçamento entre letras, família), e como `--prizm-style-body-sm-*`.
  - No preset do Tailwind, utilitários `text-body-md`, `text-body-sm`, `text-body-xs`, `text-label-sm`, `text-label-xs` e `text-code-sm`, que aplicam tamanho, entrelinha, peso e espaçamento. A família não vai junto: use `text-code-sm font-mono`.
  - Token `spacing-unit` (`--prizm-spacing-unit`, 4px) em `css/foundations.css`. O `@grupoitss/prizm-ui/styles.css` aponta o `--spacing` do Tailwind para ele, então `p-4`, `gap-2` e `h-8` passam a sair como `calc(var(--prizm-spacing-unit) * n)`, com os mesmos valores de antes.
  - Documentação no README do pacote: quando usar `page-padding`, `section-gap`, `section-padding-y` e `container-padding-x`, e a lista de passos recomendados da escala.

  Os tokens foram criados à mão no `tokens.json`, como os de movimento. Para não sumirem no próximo sync, é preciso criá-los também no Tokens Studio e no Figma (estilos de texto `body/*`, `label/*`, `code/sm` e a variável `spacing-unit`).

## 6.1.0

### Minor Changes

- fa31521: Tokens de movimento (pedido 21 do CMS): `motion/duration/fast` (150ms), `base` (200ms) e `slow` (300ms), e `motion/easing/out`, `in` e `in-out`, iguais em todas as marcas, em `css/foundations.css` (`--prizm-motion-*`). No preset do Tailwind, viram `duration-fast`, `duration-base`, `duration-slow` e `ease-out`, `ease-in`, `ease-in-out` (com os mesmos valores das curvas do Tailwind).

## 6.0.0

### Major Changes

- ddba761: **O Docnix passa à escala roxa do guia da marca, com o `#4b009d` como primário, e ao raio padrão do Prizm.**

  **Escala:** `color.docnix.purple.100` a `900` são os degraus do guia (o primário `#4b009d` é o 600) e o `950` é o 1000 do guia (`#0f001f`). O 50 (`#f6f2fa`) é derivado: 5% do primário sobre branco. A escala anterior era um roxo acinzentado, derivado e não medido; a nova é bem mais saturada e mais escura.

  **Tokens do `docnix/base`:**

  | Token                                                                           | Claro                                                   | Escuro                 |
  | ------------------------------------------------------------------------------- | ------------------------------------------------------- | ---------------------- |
  | `primary` (e o `ring`, que o segue)                                             | purple 600 (era 950)                                    | purple 500 (era 600)   |
  | `primary-weak` / `-strong`                                                      | purple 50 / 800                                         | purple 700 / 300       |
  | `decoration-subtle` / `-soft` / `-muted`                                        | purple 100 / 200 / 300                                  | purple 700 / 600 / 500 |
  | `decoration` / `-strong` / `-bold`                                              | purple 500 / 700 / 900                                  | purple 400 / 300 / 200 |
  | `sidebar`                                                                       | purple 700 (era 950)                                    | purple 900 (era 950)   |
  | `sidebar-primary` (item ativo)                                                  | purple 800 (era 700)                                    | purple 800 (era 700)   |
  | `sidebar-border`                                                                | purple 600 (era 900)                                    | purple 800 (era 900)   |
  | `sidebar-foreground`, `sidebar-primary-foreground`, `sidebar-accent-foreground` | purple-neutral 50 (eram `white`, `green.200` e `white`) | purple-neutral 50      |
  | `sidebar-muted-foreground`                                                      | purple-neutral 300 (era 400)                            | purple-neutral 400     |
  | `sidebar-ring`                                                                  | purple 400 (era o `purple.800` do Tailwind)             | purple 400             |

  No escuro, os degraus de `primary-weak` e `decoration-*` descem dois passos na escala porque o 950 e o 900 do guia são quase pretos (1,02:1 e 1,06:1 contra a página) e os fundos suaves deixariam de aparecer.

  **Raio:** o `docnix/base` deixa de sobrescrever o raio e passa a usar as foundations (xs 2, sm 6, md 8, lg 10, xl 14, 2xl 16, 3xl 24, 4xl 32). Antes era mais quadrado (1, 2, 4, 6, 8, 10, 14, 20). Os botões do Docnix passam de 4px para 8px, como no site e no app.

  **Contraste:** texto branco sobre o primário a 11,76:1 no claro e a 7,54:1 no escuro (purple 500). O anel de foco, que segue o primário, fica a 2,63:1 contra a página escura, abaixo dos 3:1: exceção do time, decidida em 04/12/2026 (a alternativa avaliada foi o purple 400, a 4,66:1). Texto da sidebar a 13,42:1 (claro) e 17,79:1 (escuro).

  **Quem é afetado:** quem usa o Docnix. Tudo o que é roxo, a sidebar e os raios mudam de aparência.

- 0afe7f1: **A vertical PAS passa ao roxo da marca e o tema PAS · CMS deixa de existir** (DS-94, decisão de 19/11/2026).

  **Escala nova:** `color.pas.purple.50` a `950`, do guia de marca PAS (100 a 900, com o 500 `#7835f8` como cor da marca). O 50 (`#f3ecff`) e o 950 (`#280946`) são derivados, porque o guia não os tem.

  **Tokens do `pas/base` que saem do azul e vão ao roxo** (o neutro continua o `gray`):

  | Token                                    | Claro                       | Escuro                      |
  | ---------------------------------------- | --------------------------- | --------------------------- |
  | `primary` (e o `ring`, que o segue)      | purple 500                  | purple 500                  |
  | `primary-weak`                           | purple 50                   | purple 950                  |
  | `primary-strong`                         | purple 800                  | purple 300                  |
  | `decoration-subtle` / `-soft` / `-muted` | purple 100 / 200 / 300      | purple 950 / 900 / 800      |
  | `decoration` / `-strong` / `-bold`       | purple 500 / 700 / 900      | purple 600 / 400 / 300      |
  | `sidebar-primary`                        | purple 500 (era `gray` 900) | purple 500 (era `blue` 700) |
  | `sidebar-primary-foreground`             | white (era `gray` 50)       | white (era `gray` 50)       |

  **Contraste:** texto branco sobre o purple 500 a 5,73:1 (AA passa; AAA não). O botão contra a página fica a 5,73:1 no claro e a 3,51:1 no escuro. O anel de foco, que segue o primário, passa dos 3:1 nos dois modos.

  **Quebra:** o tema `PAS · CMS` (`data-brand="pas" data-product="cms"`) e o set `pas/cms` saem. O CMS usa o tema `PAS`, já com o roxo. Somem `dist/css/pas/cms.css`, `@grupoitss/prizm-tokens/ts/pas-cms` e a pasta `ios/pas-cms` (`PrizmPasCms*`).

  **Como migrar:** trocar `data-product="cms"` (e o import `ts/pas-cms`, ou `PrizmPasCms*` no iOS) pelo tema PAS. O violet 900 do CMS no claro (`#4c1d95`) vira o purple 500 (`#7835f8`), mais claro e mais vivo.

- 7502977: **Tooltip pelos neutros de cada marca**, com o escuro invertido (decisão da revisão de componentes de 12/11/2026).

  O `color.tooltip` e o `color.tooltip-foreground` saem da Foundations e passam a usar a escala neutra de cada marca (`palette.neutral.*`):

  | Modo   | `tooltip`              | `tooltip-foreground` |
  | ------ | ---------------------- | -------------------- |
  | Claro  | neutral 800            | neutral 50           |
  | Escuro | neutral 50 (invertido) | neutral 900          |

  **Mudança visual:**
  - **Claro:** a PAS e o Tchello não mudam (o neutral 800 deles é o `gray.800`). O Docnix passa ao roxo neutro (`#262338`), e a ITSS (AFIPE, Digitrol) ao cinza neutro (`#262626`).
  - **Escuro:** o balão inverte, fundo claro com texto escuro, em todas as marcas. Antes ele ficava em `gray.800`, quase igual ao fundo (1,3:1) e idêntico ao popover.
  - **Contraste do texto:** de 14,05:1 a 17,21:1 nas 6 combinações de tema, no claro e no escuro.

  **Quem é afetado:** só quem usa direto as variáveis `--prizm-foundations-tooltip-light`, `--prizm-foundations-tooltip-dark`, `--prizm-foundations-tooltip-foreground-light` ou `--prizm-foundations-tooltip-foreground-dark`, que deixam de existir. **Não é afetado:** quem usa `--prizm-color-tooltip`, `--prizm-color-tooltip-foreground` ou as classes `bg-tooltip` e `text-tooltip-foreground` (é o caso do Tooltip do `@grupoitss/prizm-ui`).

  **Como migrar:** trocar `--prizm-foundations-tooltip-*` por `--prizm-color-tooltip` ou `--prizm-color-tooltip-foreground`.

### Minor Changes

- 57ca433: Densidade das composições por marca (DS-86): tokens `page-padding` e `section-gap`.

  - `--prizm-page-padding`: respiro da área de conteúdo (PageContainer). 32px em PAS, PAS · CMS e Tchello; 16px em Docnix, AFIPE e Digitrol.
  - `--prizm-section-gap`: espaço entre PageHeader, PageSections e colunas. 24px em PAS, PAS · CMS e Tchello; 16px em Docnix, AFIPE e Digitrol.
  - No Tailwind, entram na escala de espaçamento: `p-page-padding`, `gap-section-gap`.
  - No celular (abaixo de 640px), a página usa 16px em todas as marcas: a regra fica com quem monta a tela (`p-4 sm:p-page-padding`).

### Patch Changes

- 7969b7e: `header-height` passa de 64px para 48px em PAS, PAS · CMS, Docnix e Tchello (`foundations.header-height` = `height.12`), como o header consolidado e a Sidebar, que já supõe 48px (`--header-height: 3rem`). AFIPE (44px) e Digitrol (56px) não mudam.

## 5.2.0

### Minor Changes

- 498c671: **Accent do escuro em neutral 700**

  - **Tokens**: `palette/accent/dark` passa de `neutral.800` para `neutral.700` nas marcas PAS, Docnix e ITSS (e nos produtos que herdam delas). Antes, accent e popover eram o mesmo cinza no escuro (1,00:1), e o item em destaque de Select, DropdownMenu, Command e afins não aparecia na lista (WCAG 2.4.7). Agora fica em 1,42–1,46:1 sobre o popover e 1,89–1,95:1 sobre o background. O claro não muda.
  - **UI**: `muted-foreground` sobre o novo accent fica em 4,06–4,13:1, abaixo de 4,5:1. No item em destaque de ContextMenu, DropdownMenu, Menubar, NavigationMenu e Command, o texto com `text-muted-foreground` (descrição, atalho) passa a `accent-foreground` (9,86–10,03:1).

- 63e189f: **Checkbox: decisões de 30/10/2026**

  - **Tokens: novo `color/input-strong`** (`neutral.500` no claro, branco a 40% no escuro), para controles que só têm o contorno para identificar. Tem de 3,73 a 4,83:1 contra a página (WCAG 1.4.11). `color/input` não muda.
  - **Borda sem marcar em `input-strong`.** Com `color/input`, a caixa ficava entre 1,16 e 1,55:1.
  - **Erro visível.** `aria-invalid` agora pinta a borda de `destructive`, também com a caixa marcada ou indeterminada. Antes, o erro não aparecia na caixa.
  - **Fundo em `input-background`,** como os campos. Muda o visual no modo escuro.
  - **Raio em `rounded-xs`** (antes 4px fixo): 2px no PAS e no ITSS, 1px no Docnix.
  - **Alvo de ponteiro de 24px** nos dois tamanhos, sem mudar o layout (WCAG 2.5.8).
  - **Anel com `ring-offset-ring-offset`,** como o Button.

- 66ad395: **Novos tokens `color/decoration-*`: decoração por marca (DS-67)**

  - **Tokens**: seis intensidades para ilustração e fundo decorativo, `color/decoration-subtle`, `-soft`, `-muted`, `decoration`, `-strong` e `-bold` (classes `bg-decoration-*`, `border-decoration-*` etc.). Cada marca tem a sua paleta: PAS e Tchello em blue, PAS · CMS em violet, Docnix em docnix purple, ITSS · AFIPE em afipe petrol e ITSS · Digitrol em cyan.
  - **Claro e escuro**: os degraus são escolhidos por contraste, não por número, para o peso visual ser parecido nos dois modos (o 500 espelhado no escuro ficaria bem mais forte). Por isso são 6 intensidades, não 11.
  - **Uso**: só ilustração, capa, skeleton decorativo e fundo de marca; nunca em componente, texto ou estado. Não há `decoration-neutral`. O decoration da Digitrol é ciano; a `digitrol.navy` continua em uso na sidebar da Digitrol.
  - **Estrutura**: pontes `palette/decoration-*` por marca (`pas/base`, `pas/cms`, `docnix/base`, `itss/afipe`, `itss/digitrol`) e semânticos em `themes/light` e `themes/dark`. Não há mudança em componentes.

- f8386dd: **Novo token `color/overlay` para o fundo atrás de modal, sheet e drawer**

  - **Tokens**: `color/overlay` (classe `bg-overlay`), `black-alpha/80` (quase preto a 80%) no claro e no escuro. O `color/alpha-*` não muda.
  - **UI**: Dialog e AlertDialog saem de `bg-alpha-80` (que no claro virava branco a 80% e clareava a tela) e Sheet e Drawer saem de `bg-black/80` (valor fixo) para `bg-overlay`. Os quatro passam a escurecer a tela atrás nos dois modos, com o mesmo token. Este changeset substitui o `alert-dialog-overlay` quanto ao claro. O desfoque do Dialog e do AlertDialog continua.
  - **Cor**: o preto do token é `#0a0a0a` (o do `black-alpha`), não `#000`, o que no overlay não se distingue a olho.

## 5.1.0

### Minor Changes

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

- 0e4172b: **Input: paridade com o Figma e pendências de acessibilidade do critério WCAG 2.2 AA (decisões de 21/10)**

  - **Tokens: `color.input` sobe para o degrau 500 no claro e branco a 40% no escuro** (antes `neutral.200` e branco a 15%). A borda era a única coisa que separava o campo da página (o fundo do campo é igual ao da página, 1,00 a 1,07:1) e ficava entre 1,16:1 e 1,47:1 (1.4.11). Agora fica entre 3,62:1 e 4,83:1 contra `background`, `card`, `popover` e `muted`, nas 5 marcas e no Tchello. Muda todos os componentes com `border-input`: Input, Textarea, Select, Combobox, InputGroup, InputOTP, DatePicker, MaskedInput, Calendar, Checkbox, RadioGroup, Dropzone, Pagination, Toggle e o outline do Button.
  - **Input: estado de erro.** `aria-invalid` passa a pintar a borda de `destructive`; no foco a borda continua `destructive` e o anel continua `ring`. Antes o campo inválido ficava igual ao Default.
  - **Input: foco e disabled iguais em todos os tamanhos.** As regras que estavam só no `md` vão para a base: anel de 2px em `ring` com a borda transparente, disabled em `bg-muted` sem sombra e sem opacidade. O anel `ring/30` dos outros tamanhos ficava entre 1,28:1 e 1,84:1.
  - **Input: botão de senha no teclado e com alvo de 24px.** Sai o `tabIndex={-1}`, que deixava mostrar e ocultar a senha só com ponteiro (2.1.1), e o botão passa de 16 × 16px para 24 × 24px (2.5.8).
  - **Quebra:** os tamanhos do Input passam a ser `sm`, `md` e `lg`, todos em `control-height`. O antigo `default` vira `lg`, e o antigo `lg` (48px fixo, fora do Core) sai. Para migrar: `size="default"` → `size="lg"`; `size="lg"` → `size="lg"` (fica com a altura de controle da marca). Vale também para `InputGroup` e `InputGroupInput`.

### Patch Changes

- 0bf0d15: **Digitrol claro: superfícies weak um degrau acima do fundo**

  - **Tokens:** no ITSS · Digitrol claro, `success-weak`, `warning-weak`, `info-weak` e `primary-weak` passam ao degrau 200 (`green.200`, `amber.200`, `sky.200`, `cyan.200`). O fundo do Digitrol é `neutral.100`, e o degrau 50 empatava com ele (1,02 a 1,05:1). O 100 também não resolvia: nesses tons ele é tão claro quanto o fundo (1,01 a 1,05:1). No 200 a superfície fica entre 1,11 e 1,22:1, na faixa do `destructive-weak` (red.100, 1,12:1) e do `neutral.200` (1,16:1).
  - O texto `-strong` sobre essas superfícies continua acima de 4,5:1 (5,69 a 5,88:1). O modo escuro e as outras marcas não mudam.

## 5.0.0

### Major Changes

- 583adaa: Tokens sincronizados do Figma desde 4.0.0: +24 adicionados · ~12 alterados · −30 removidos.

  Tokens que deixaram de existir: foundations.tertiary.light, foundations.tertiary.dark, foundations.tertiary-foreground.light, foundations.tertiary-foreground.dark, palette.tertiary.light, palette.tertiary.dark, palette.tertiary-foreground.light, palette.tertiary-foreground.dark, palette.brand-color.light, palette.brand-color.dark, color.tertiary, color.tertiary-foreground.
  Temas ($themes) alterados.

## 4.0.0

### Major Changes

- 10793fc: **Prefixo `prizm` também no Android e no iOS**, onde o nome é compartilhado com o app inteiro (o CSS já o tinha desde a 3.0.0).

  - **Android:** os recursos passam a `prizm_color_primary`, `prizm_radius_md`, `prizm_font_sans`… e os arquivos a `prizm_colors.xml`, `prizm_tokens.xml` e `prizm_platform.xml`. Antes, copiar a pasta para `res/` sobrescrevia o `colors.xml` do app. Uso: `@color/prizm_color_primary`.
  - **iOS:** os enums passam a `PrizmDocnixLight`, `PrizmDocnixDark`, `PrizmDocnixMobile` e `PrizmDocnixDesktop` (e os arquivos `.swift` com o mesmo nome). As propriedades não mudam (`colorPrimary`).

  Não mudam: o CSS, o preset do Tailwind, o TypeScript (`ts/<tema>` e `ts/vars`) e os valores de qualquer token.

## 3.0.0

### Major Changes

- 583adaa: **Todas as variáveis CSS passam a ter o prefixo `--prizm-`** (`--color-primary` → `--prizm-color-primary`, `--radius-md` → `--prizm-radius-md`, `--control-height-md` → `--prizm-control-height-md`…). Vale para os arquivos de CSS, para o preset do Tailwind e para o `ts/vars` (que mantém os nomes de export: `colorPrimary`). O prefixo evita colisão com as variáveis do Tailwind (`--font-sans`, `--radius-md`…) e com as do próprio app. Quem usa as classes do Tailwind (`bg-primary`) não precisa mudar nada; quem escreve `var(--...)` à mão precisa acrescentar o prefixo. Os valores por tema em TypeScript, o Android e o iOS mantêm os nomes simples.

  Tokens sincronizados do Figma desde 1.0.0: +113 adicionados · ~34 alterados · −10 removidos.

  Tokens que deixaram de existir: foundations.warning-moderate.light, foundations.warning-moderate.dark, palette.warning-moderate.light, palette.warning-moderate.dark, color.warning-moderate.
  Temas ($themes) alterados.

## 1.0.0

### Major Changes

- Tokens sincronizados do Figma desde 0.3.0: +10 adicionados · ~20 alterados · −0 removidos · sets: +0 / −11.

  Tokens que deixaram de existir: shadow.xs, shadow.sm, shadow.md, shadow.lg, shadow.2xs, shadow.xl, shadow.2xl, inset-shadow.2xs, inset-shadow.xs, inset-shadow.sm, drop-shadow.xs, drop-shadow.sm, drop-shadow.md, drop-shadow.lg, drop-shadow.xl, drop-shadow.2xl, fontWeights.inter-0, fontSize.0, fontSize.1, fontSize.2, fontSize.3, letterSpacing.0, paragraphSpacing.0, heading.xl, heading.lg, heading.md, heading.sm, textCase.none, textDecoration.none, paragraphIndent.0, color.black, color.white, color.transparent, color.slate.50, color.slate.100, color.slate.200, color.slate.300, color.slate.400, color.slate.500, color.slate.600, color.slate.700, color.slate.800, color.slate.900, color.slate.950, color.gray.50, color.gray.100, color.gray.200, color.gray.300, color.gray.400, color.gray.500, color.gray.600, color.gray.700, color.gray.800, color.gray.900, color.gray.950, color.zinc.50, color.zinc.100, color.zinc.200, color.zinc.300, color.zinc.400, color.zinc.500, color.zinc.600, color.zinc.700, color.zinc.800, color.zinc.900, color.zinc.950, color.neutral.50, color.neutral.100, color.neutral.200, color.neutral.300, color.neutral.400, color.neutral.500, color.neutral.600, color.neutral.700, color.neutral.800, color.neutral.900, color.neutral.950, color.stone.50, color.stone.100, color.stone.200, color.stone.300, color.stone.400, color.stone.500, color.stone.600, color.stone.700, color.stone.800, color.stone.900, color.stone.950, color.red.50, color.red.100, color.red.200, color.red.300, color.red.400, color.red.500, color.red.600, color.red.700, color.red.800, color.red.900, color.red.950, color.orange.50, color.orange.100, color.orange.200, color.orange.300, color.orange.400, color.orange.500, color.orange.600, color.orange.700, color.orange.800, color.orange.900, color.orange.950, color.amber.50, color.amber.100, color.amber.200, color.amber.300, color.amber.400, color.amber.500, color.amber.600, color.amber.700, color.amber.800, color.amber.900, color.amber.950, color.yellow.50, color.yellow.100, color.yellow.200, color.yellow.300, color.yellow.400, color.yellow.500, color.yellow.600, color.yellow.700, color.yellow.800, color.yellow.900, color.yellow.950, color.lime.50, color.lime.100, color.lime.200, color.lime.300, color.lime.400, color.lime.500, color.lime.600, color.lime.700, color.lime.800, color.lime.900, color.lime.950, color.green.50, color.green.100, color.green.200, color.green.300, color.green.400, color.green.500, color.green.600, color.green.700, color.green.800, color.green.900, color.green.950, color.emerald.50, color.emerald.100, color.emerald.200, color.emerald.300, color.emerald.400, color.emerald.500, color.emerald.600, color.emerald.700, color.emerald.800, color.emerald.900, color.emerald.950, color.teal.50, color.teal.100, color.teal.200, color.teal.300, color.teal.400, color.teal.500, color.teal.600, color.teal.700, color.teal.800, color.teal.900, color.teal.950, color.cyan.50, color.cyan.100, color.cyan.200, color.cyan.300, color.cyan.400, color.cyan.500, color.cyan.600, color.cyan.700, color.cyan.800, color.cyan.900, color.cyan.950, color.sky.50, color.sky.100, color.sky.200, color.sky.300, color.sky.400, color.sky.500, color.sky.600, color.sky.700, color.sky.800, color.sky.900, color.sky.950, color.blue.50, color.blue.100, color.blue.200, color.blue.300, color.blue.400, color.blue.500, color.blue.600, color.blue.700, color.blue.800, color.blue.900, color.blue.950, color.indigo.50, color.indigo.100, color.indigo.200, color.indigo.300, color.indigo.400, color.indigo.500, color.indigo.600, color.indigo.700, color.indigo.800, color.indigo.900, color.indigo.950, color.violet.50, color.violet.100, color.violet.200, color.violet.300, color.violet.400, color.violet.500, color.violet.600, color.violet.700, color.violet.800, color.violet.900, color.violet.950, color.purple.50, color.purple.100, color.purple.200, color.purple.300, color.purple.400, color.purple.500, color.purple.600, color.purple.700, color.purple.800, color.purple.900, color.purple.950, color.fuchsia.50, color.fuchsia.100, color.fuchsia.200, color.fuchsia.300, color.fuchsia.400, color.fuchsia.500, color.fuchsia.600, color.fuchsia.700, color.fuchsia.800, color.fuchsia.900, color.fuchsia.950, color.pink.50, color.pink.100, color.pink.200, color.pink.300, color.pink.400, color.pink.500, color.pink.600, color.pink.700, color.pink.800, color.pink.900, color.pink.950, color.rose.50, color.rose.100, color.rose.200, color.rose.300, color.rose.400, color.rose.500, color.rose.600, color.rose.700, color.rose.800, color.rose.900, color.rose.950, color.white-alpha.4, color.white-alpha.5, color.white-alpha.10, color.white-alpha.15, color.white-alpha.20, color.white-alpha.30, color.white-alpha.40, color.white-alpha.50, color.white-alpha.60, color.white-alpha.70, color.white-alpha.80, color.white-alpha.90, color.white-alpha.95, color.black-alpha.5, color.black-alpha.10, color.black-alpha.20, color.black-alpha.30, color.black-alpha.40, color.black-alpha.50, color.black-alpha.60, color.black-alpha.70, color.black-alpha.80, color.black-alpha.90, color.black-alpha.95, color.afipe.petrol.200, color.afipe.petrol.600, color.afipe.petrol.900, color.digitrol.navy.200, color.digitrol.navy.900, color.digitrol.navy.950, color.docnix.purple.50, color.docnix.purple.100, color.docnix.purple.200, color.docnix.purple.300, color.docnix.purple.400, color.docnix.purple.500, color.docnix.purple.600, color.docnix.purple.700, color.docnix.purple.800, color.docnix.purple.900, color.docnix.purple.950, color.docnix.cyan.200, color.docnix.cyan.500, color.docnix.green.200, color.docnix.red.600, color.docnix.purple-neutral.50, color.docnix.purple-neutral.100, color.docnix.purple-neutral.200, color.docnix.purple-neutral.300, color.docnix.purple-neutral.400, color.docnix.purple-neutral.500, color.docnix.purple-neutral.600, color.docnix.purple-neutral.700, color.docnix.purple-neutral.800, color.docnix.purple-neutral.900, color.docnix.purple-neutral.950, font.serif, font.serif 2, spacing.0, spacing.1, spacing.2, spacing.3, spacing.4, spacing.5, spacing.6, spacing.7, spacing.8, spacing.9, spacing.10, spacing.11, spacing.12, spacing.14, spacing.16, spacing.20, spacing.24, spacing.28, spacing.32, spacing.36, spacing.40, spacing.44, spacing.48, spacing.52, spacing.56, spacing.60, spacing.64, spacing.72, spacing.80, spacing.96, spacing.px, spacing.0-5, spacing.1-5, spacing.2-5, spacing.3-5, width.0, width.1, width.2, width.3, width.4, width.5, width.6, width.7, width.8, width.9, width.10, width.11, width.12, width.14, width.16, width.20, width.24, width.28, width.32, width.36, width.44, width.48, width.52, width.56, width.64, width.72, width.80, width.96, width.px, width.0-5, width.1-5, width.2-5, width.3-5, min-width.px, min-width.3xs, min-width.2xs, min-width.xs, min-width.sm, min-width.md, min-width.lg, min-width.xl, min-width.2xl, min-width.3xl, min-width.4xl, min-width.5xl, min-width.6xl, min-width.7xl, max-width.none, max-width.px, max-width.3xs, max-width.2xs, max-width.xs, max-width.sm, max-width.md, max-width.lg, max-width.xl, max-width.2xl, max-width.3xl, max-width.4xl, max-width.5xl, max-width.6xl, max-width.7xl, height.0, height.1, height.2, height.3, height.4, height.5, height.6, height.7, height.8, height.9, height.10, height.11, height.12, height.14, height.16, height.20, height.24, height.28, height.32, height.36, height.44, height.48, height.52, height.56, height.64, height.72, height.80, height.96, height.px, height.0-5, height.1-5, height.2-5, height.3-5, breakpoint.sm, breakpoint.md, breakpoint.lg, breakpoint.xl, breakpoint.2xl, border-width.0, border-width.1, border-width.2, border-width.3, border-width.4, border-width.5, border-width.6, border-width.7, border-width.8, stroke-width.0, stroke-width.1, stroke-width.2, stroke-width.3, stroke-width.4, stroke-width.5, stroke-width.6, stroke-width.7, stroke-width.8, stroke-width.1-33, stroke-width.1-5, stroke-width.1-67, opacity.0, opacity.5, opacity.10, opacity.15, opacity.20, opacity.25, opacity.30, opacity.35, opacity.40, opacity.45, opacity.50, opacity.55, opacity.60, opacity.65, opacity.70, opacity.75, opacity.80, opacity.85, opacity.90, opacity.95, opacity.100, leading.1, leading.2, leading.3, leading.4, leading.5, leading.6, leading.7, leading.8, leading.9, leading.10, leading.11, leading.12, leading.13, leading.14, leading.15, leading.16, leading.17, leading.18, leading.19, leading.20, container.3xs, container.2xs, container.xs, container.sm, container.md, container.lg, container.xl, container.2xl, container.3xl, container.4xl, container.5xl, container.6xl, container.7xl, text.xs.font-size, text.xs.line-height, text.sm.font-size, text.sm.line-height, text.base.font-size, text.base.line-height, text.lg.font-size, text.lg.line-height, text.xl.font-size, text.xl.line-height, text.2xl.font-size, text.2xl.line-height, text.3xl.font-size, text.3xl.line-height, text.4xl.font-size, text.4xl.line-height, text.5xl.font-size, text.5xl.line-height, text.6xl.font-size, text.6xl.line-height, text.7xl.font-size, text.7xl.line-height, text.8xl.font-size, text.8xl.line-height, text.9xl.font-size, text.9xl.line-height, font-weight.thin, font-weight.extralight, font-weight.light, font-weight.normal, font-weight.medium, font-weight.semibold, font-weight.bold, font-weight.extrabold, font-weight.black, blur.xs, blur.sm, blur.md, blur.lg, blur.xl, blur.2xl, blur.3xl, heading.xl.font-family, heading.lg.font-family, heading.md.font-family, heading.sm.font-family.

## 0.3.0

### Minor Changes

- Tokens sincronizados do Figma desde 0.2.0: sets: +11 / −0.

  Temas ($themes) alterados.

## 0.2.0

### Minor Changes

- Tokens sincronizados do Figma desde 0.1.0: nenhum valor alterado.

  Temas ($themes) alterados.

## 0.1.0

### Minor Changes

- e33ea60: Primeira publicação no GitHub Packages. Tokens em CSS, preset do Tailwind, TypeScript, Android e iOS; componente Button.
