# `@grupoitss/prizm-tokens`

Design tokens do design system, gerados com [Style Dictionary](https://styledictionary.com) a partir do export do Tokens Studio (Figma). A arquitetura (árvore de herança dos sets) está descrita em [`arquitetura.md`](arquitetura.md), nesta pasta.

## Instalação

**Web:** o pacote é publicado no feed `pas-npm` do Azure Artifacts (projeto PAS), o mesmo do `@pas/ui`. No `.npmrc` do projeto que consome, ao lado da linha do `@pas`, acrescente:

```
@grupoitss:registry=https://pkgs.dev.azure.com/grupoitss/PAS/_packaging/pas-npm/npm/registry/
```

e instale com `npm install @grupoitss/prizm-tokens`. Não precisa de token novo: quem já instala o `@pas/ui` usa a mesma autenticação do feed. Se o install responder `404 Not Found - @grupoitss/prizm-tokens`, falta essa linha no `.npmrc`.

**Android e iOS:** cada versão publicada tem um [GitHub Release](https://github.com/GrupoITSS/PRIZM-Design-System/releases) com `prizm-tokens-android-<versão>.zip` e `prizm-tokens-ios-<versão>.zip`. Dentro, uma pasta por tema (ex.: `android/docnix/`). Veja [Android](#android-androidtema) e [iOS](#ios-iostema).

**Versões:** a cada sync do Figma que entra na `main`, a versão sobe sozinha: **major** se algum token deixou de existir, **minor** se entrou token novo, **patch** se só mudaram valores. Política completa: [versionamento](../../../docs/versionamento.md). A publicação acontece quando a PR "versão dos pacotes" é mergeada.

| Import | O que é |
|---|---|
| `@grupoitss/prizm-tokens/css` | Todas as camadas de CSS (`dist/css/index.css`) |
| `@grupoitss/prizm-tokens/css/<arquivo>` | Uma camada só (ex.: `css/foundations.css`) |
| `@grupoitss/prizm-tokens/tailwind` | Preset do Tailwind |
| `@grupoitss/prizm-tokens/ts/vars` | Tokens como `var(--...)` |
| `@grupoitss/prizm-tokens/ts/<tema>` | Valores resolvidos de um tema (ex.: `ts/docnix`) |

## Fonte

`src/tokens-studio/tokens.json` — export do Tokens Studio no formato DTCG (`$value`/`$type`), com os sets nomeados pela árvore de herança. Quem vem depois sobrescreve:

| Set | Conteúdo |
|---|---|
| `global/primitives` | Valores crus. **Nunca vai para a saída**; só resolve valores |
| `global/foundations` | Padrões comuns a todas as marcas |
| `<marca>/base` | Tema da marca |
| `<marca>/<produto>` | **Só** o que o produto sobrescreve da base |
| `themes/light`, `themes/dark` | `color.<papel>` → `{palette.<papel>.light\|dark}` |
| `platforms/desktop`, `platforms/mobile` | Espaçamentos e estilos de texto por plataforma |

Marcas e produtos hoje:

- `pas/base` (o CMS usa o mesmo tema do PAS desde 04/12/2026, quando o `pas/cms` foi extinto);
- `itss/base` + `itss/afipe` + `itss/digitrol` (a base tem o que é comum aos dois; cada produto, o que difere);
- `docnix/base` (os produtos não sobrescrevem nada, então não têm set);
- `tchello/base` herda o `pas/base` até ter dados próprios (o tema Tchello habilita `pas/base` e `tchello/base`).

Os temas do Tokens Studio (`$themes`) combinam três grupos: **Theme** (PAS, Tchello, Docnix, ITSS · AFIPE, ITSS · Digitrol), **Mode** (Light, Dark) e **Platform** (Desktop, Mobile). Até 07/10 os grupos se chamavam Marca · Produto e Plataforma; o build aceitou os dois nomes até 14/10 e agora só lê os nomes em inglês. O build lê marcas, produtos, modos e plataformas dos nomes dos sets e dos temas, sem nada fixo no código.

Sombras e tipografias compostas (que o Figma não exporta como variáveis) são tokens do Tokens Studio, junto dos seus átomos: `style.shadow.*` nos sets de marca e `style.heading.*` nos de plataforma.

## Comandos

- `pnpm build` — gera os arquivos em `dist/`
- `pnpm dev` — gera e observa `src/tokens-studio`, refazendo o build a cada alteração
- `pnpm test` — gera e roda o teste de aceite (`build.test.mjs`): cada combinação marca · produto × modo × plataforma, aplicando as camadas do CSS em cascata, tem de dar os mesmos valores que o export achatado do Tokens Studio; e nenhum produto pode repetir um valor da base. O check "Validar tokens" roda o mesmo teste em toda PR.

## Saída (`dist/`)

| Pasta | Formato | Valores |
|---|---|---|
| `css/` | Variáveis CSS, uma camada por set | Referências `var(--...)`, trocadas em tempo real por marca, produto, modo e plataforma |
| `tailwind/` | Preset do Tailwind | Apontam para as variáveis CSS |
| `ts/` | ES modules + `.d.ts` | `vars.js` aponta para as variáveis CSS; `<tema>/` tem os valores resolvidos |
| `android/` | Resources XML | Resolvidos por tema de marca, em `dp`/`sp` |
| `ios/` | Swift (SwiftUI) | Resolvidos por tema de marca, em `CGFloat` e `Color` |

Nas saídas nativas, 1px do Figma = 1dp (Android) = 1pt (iOS). Sombras (valores compostos) só existem nas saídas web. Primitivos não vão para nenhuma saída.

### CSS

A saída espelha a árvore: cada arquivo tem só os tokens do seu set.

| Arquivo | Seletor |
|---|---|
| `css/foundations.css` | `:root` |
| `css/<marca>/base.css` | `[data-brand="<marca>"]` |
| `css/<marca>/<produto>.css` | `[data-brand="<marca>"][data-product="<produto>"]` |
| `css/themes/light.css`, `css/themes/dark.css` | `[data-mode="light"]`, `[data-mode="dark"]` |
| `css/platforms/desktop.css`, `css/platforms/mobile.css` | `[data-platform="desktop"]`, `[data-platform="mobile"]` |
| `css/index.css` | `@import` de todos, na ordem da cadeia |
| `tailwind/preset.cjs` | Preset do Tailwind apontando para as variáveis CSS |

Referências viram `var(--...)`, exceto as que apontam para primitivos (saem resolvidas). Sombras são escritas campo a campo (`var(--prizm-shadow-xs-1-offset-x) var(--prizm-shadow-xs-1-offset-y) …`), para continuarem certas quando uma camada sobrescreve um átomo.

**Prefixo `prizm`:** vai onde o nome é compartilhado com o app inteiro, para os tokens nunca colidirem com os nomes do app, do Tailwind ou de outras bibliotecas (uma colisão de variável CSS não dá erro: só troca o valor em silêncio).

| Saída | Com prefixo | Sem prefixo |
|---|---|---|
| CSS | `--prizm-color-primary` | |
| Android | `prizm_color_primary`, nos arquivos `prizm_colors.xml`, `prizm_tokens.xml`, `prizm_platform.xml` | |
| iOS | os enums: `PrizmDocnixLight` | as propriedades: `colorPrimary` (já isoladas pelo enum) |
| TypeScript | | tudo: `colorPrimary`, `ts/<tema>`; `ts/vars` só tem o prefixo no valor (`var(--prizm-color-primary)`) |
| Tailwind | | as classes (`bg-primary`, `rounded-md`): é o que mantém os componentes compatíveis com o shadcn |

O nome no Figma não muda (`color/primary` → `--prizm-color-primary`, `prizm_color_primary`). Quem usa Tailwind não escreve o prefixo, porque o preset já aponta para ele. Para trocá-lo, altere `PREFIX` no `build.mjs` (é uma versão major).

### Movimento

Duração e curva, iguais em todas as marcas, em `css/foundations.css`:

| Token | Valor | Tailwind | Uso |
|---|---|---|---|
| `motion/duration/fast` | 150ms | `duration-fast` | Microinterações: hover, foco, troca de estado de um controle |
| `motion/duration/base` | 200ms | `duration-base` | Superfícies pequenas: popover, tooltip, menu, toast |
| `motion/duration/slow` | 300ms | `duration-slow` | Superfícies grandes e troca de vista: dialog, sheet, drawer |
| `motion/easing/out` | `cubic-bezier(0, 0, 0.2, 1)` | `ease-out` | Entrada |
| `motion/easing/in` | `cubic-bezier(0.4, 0, 1, 1)` | `ease-in` | Saída |
| `motion/easing/in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | `ease-in-out` | Movimento dentro da tela |

As curvas têm os nomes e os valores das do Tailwind: `ease-out` continua igual, agora pelo token. Fora do Tailwind, use a variável (`transition: opacity var(--prizm-motion-duration-base) var(--prizm-motion-easing-out)`). Com `prefers-reduced-motion`, quem anima decide o que tirar; os tokens não mudam.

### Texto de corpo (`body`, `label`, `code`)

Nove estilos de texto compostos (tamanho, entrelinha, peso e espaçamento entre letras), iguais em todas as marcas, plataformas e modos. Ficam nos sets `platforms/*`, junto dos `heading-*`, e a família vem da fonte do tema.

| Token | Valor | Uso |
|---|---|---|
| `body-lg` | 18 / 28 / 400 | Texto de leitura em destaque: introduções e parágrafos de abertura |
| `body-md` | 16 / 24 / 400 | Texto de leitura e parágrafos maiores |
| `body-sm` | 14 / 20 / 400 | Texto padrão da interface: linhas de tabela, descrições, menus |
| `body-xs` | 12 / 16 / 400 | Metadados: datas, autor, contadores, dicas |
| `label-md` | 16 / 24 / 500 | Legenda de grupo de campos (`FieldLegend`), valor em destaque |
| `label-md-strong` | 16 / 24 / 600 | Título de card e rótulos de 16 px em semibold |
| `label-sm` | 14 / 20 / 500 | Rótulos, títulos de item, botões |
| `label-xs` | 12 / 16 / 500 | Rótulos pequenos, cabeçalho de seção da barra lateral, selos |
| `code-sm` | mono 12 / 16 / 400 | Código, prefixo de token, IDs |

No CSS: `--prizm-body-sm-font-size`, `--prizm-body-sm-line-height`, `--prizm-body-sm-font-weight`, `--prizm-body-sm-letter-spacing` e `--prizm-body-sm-font-family`. No preset do Tailwind, cada um vira um utilitário que aplica tamanho, entrelinha, peso e espaçamento: `text-body-sm`, `text-label-xs`, `text-code-sm`. A família não vai no utilitário (o Tailwind não a aceita no `fontSize`): use `text-code-sm font-mono`.

Não há `caption` (seria o `body-xs` com `muted-foreground`, e cor não entra no token de tipografia).

### Espaçamento

A escala numérica do Tailwind (`p-4`, `gap-2`, `h-8`…) é a escala oficial para espaço interno de componentes e telas. A base é o token `spacing-unit` (`--prizm-spacing-unit`, 4px, igual em todas as marcas). O `@grupoitss/prizm-ui/styles.css` já liga o Tailwind a ele (`--spacing: var(--prizm-spacing-unit)`), então os usos existentes passam a vir do token sem trocar uma linha. Quem não usa o `styles.css` põe no próprio CSS, depois do Tailwind:

```css
@theme inline {
  --spacing: var(--prizm-spacing-unit);
}
```

Passos recomendados: 0.5, 1, 1.5, 2, 3, 4, 6, 8, 10, 12 e 16. Os ímpares (5, 7, 9, 14, 20, 28) ficam fora da escala.

Para espaço de **composição**, use os semânticos: `page-padding` (respiro da página), `section-gap` (espaço entre blocos de uma tela), `section-padding-y` (padding vertical de seção) e `container-padding-x`. Dentro de componente (ícone e texto, campos), use a escala numérica.

### TypeScript (`ts/`)

- `vars.js` — cada token como referência à variável CSS (`colorPrimary = 'var(--prizm-color-primary)'`). É o que usar em estilos inline e CSS-in-JS, porque continua seguindo o tema ativo.
- `<tema>/index.js` — valores resolvidos de um tema de marca (`pas`, `tchello`, `docnix`, `itss-afipe`, `itss-digitrol`), separados em camadas: `light` e `dark` (tudo o que o tema mostra naquele modo) e `desktop` e `mobile` (só os tokens de plataforma). Útil onde CSS não chega (canvas, gráficos, e-mail).

```ts
import { colorPrimary } from '@grupoitss/prizm-tokens/ts/vars';
import { light, desktop } from '@grupoitss/prizm-tokens/ts/pas';

const theme = { ...light, ...desktop };
```

### Android (`android/<tema>/`)

Baixe o `prizm-tokens-android-<versão>.zip` do release e copie a pasta do tema (ex.: `android/docnix/`) para `res/`. Os arquivos têm o prefixo `prizm_`, então não sobrescrevem o `colors.xml` do app. O Android escolhe o arquivo sozinho pelos qualificadores:

| Pasta | Quando vale | Conteúdo |
|---|---|---|
| `values/` | Sempre (padrão) | `prizm_colors.xml` (modo claro), `prizm_tokens.xml` (fontes, radius...), `prizm_platform.xml` (mobile) |
| `values-night/` | Dark mode do sistema | `prizm_colors.xml` do modo escuro |
| `values-w768dp/` | Largura ≥ breakpoint `md` | `prizm_platform.xml` de desktop |

Tamanhos de texto saem em `sp` (seguem o tamanho de fonte do usuário); os demais, em `dp`. Uso: `@color/prizm_color_primary`, `@dimen/prizm_radius_md`. O breakpoint vem do token `breakpoint.md`.

### iOS (`ios/<tema>/`)

Baixe o `prizm-tokens-ios-<versão>.zip` do release e adicione os arquivos da pasta do tema (ex.: `ios/docnix/`) ao projeto. Um `public enum` por camada, com `Color` do SwiftUI e `CGFloat`: `PrizmPasCmsLight`, `PrizmPasCmsDark`, `PrizmPasCmsMobile`, `PrizmPasCmsDesktop`.

```swift
Text("Olá")
    .foregroundStyle(colorScheme == .dark ? PrizmPasDark.colorPrimary : PrizmPasLight.colorPrimary)
    .padding(PrizmPasMobile.containerPaddingX)
```

## Uso na web

Importe o CSS (tudo com `index.css`, ou só as camadas que a aplicação usa) e marque o `<html>`:

```html
<html data-brand="pas" data-product="cms" data-mode="dark" data-platform="desktop">
```

- `data-brand` escolhe a marca e `data-product` o produto (opcional: sem ele, vale a base da marca; produtos sem set próprio, como os do Docnix, não precisam dele).
- `data-mode` e `data-platform` escolhem modo e plataforma. A troca é por cascata, como os modos do Figma.
- Coloque todos os atributos **no mesmo elemento** (o `<html>`): as cores do modo apontam para a palette da marca, e uma variável CSS é resolvida no elemento em que é declarada.

Os comentários de `build.mjs` documentam as regras das camadas, as referências quebradas e os avisos do Style Dictionary.
